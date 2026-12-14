import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import {
  type EnvelopePillar,
  EnvelopeModel,
  toEnvelopeResponse
} from '../models/Envelope.model';
import {
  type ISavingsGoal,
  SavingsGoalModel,
  toSavingsGoalResponse
} from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { computeEnvelopeHistory } from './envelopeHistory.service';
import { computeEnvelopePaceComparison } from './envelopePace.service';
import { computePeriodEnvelopesVariance } from './fixedChargeVariance.service';
import { syncLinkedAssetAccountForGoalDelta } from './netWorth.service';
import {
  propagateEnvelopeRollover,
  propagateRecurringEnvelopeToFuturePeriods
} from './periodRollover.service';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
export type EnvelopeRolloverMode = 'positive_only' | 'both';

export interface CreateEnvelopeInput {
  pillar: EnvelopePillar;
  name: string;
  allocatedAmount: number;
  icon?: string;
  color?: string;
  date?: Date;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: Date | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: EnvelopeRolloverMode;
  memberId?: string;
  linkedGoalId?: string;
}

export interface UpdateEnvelopeInput {
  name?: string;
  allocatedAmount?: number;
  icon?: string;
  color?: string;
  date?: Date;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: Date | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: EnvelopeRolloverMode;
  order?: number;
  memberId?: string | null;
  linkedGoalId?: string | null;
}

export async function listEnvelopesForPeriod(input: {
  periodId: string;
  userId?: string;
  pillar?: EnvelopePillar;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const filter: Record<string, unknown> = { budgetPeriodId: period._id };
  if (input.pillar) {
    filter.pillar = input.pillar;
  }

  const envelopes = await EnvelopeModel.find(filter).sort({ order: 1, createdAt: 1 });
  const { varianceByEnvelopeId } = await computePeriodEnvelopesVariance(
    String(period._id),
    envelopes
  );

  return {
    envelopes: envelopes.map((env) => {
      const base = toEnvelopeResponse(env);
      const variance = varianceByEnvelopeId.get(base.id);
      return variance ? { ...base, variance } : base;
    }),
    period: toBudgetPeriodResponse(period)
  };
}

export async function createEnvelopeForPeriod(input: {
  periodId: string;
  userId?: string;
  payload: CreateEnvelopeInput;
}) {
  const { payload } = input;
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  if (payload.linkedGoalId) {
    const targetGoal = await SavingsGoalModel.findOne({
      _id: payload.linkedGoalId,
      budgetId: period.budgetId
    });
    if (!targetGoal) {
      throw new AppError('Objectif d’épargne introuvable sur ce budget', 404);
    }
  }

  const lastInPillar = await EnvelopeModel.findOne({
    budgetPeriodId: period._id,
    pillar: payload.pillar
  }).sort({ order: -1 });

  const isRecurring = payload.isRecurring ?? false;
  const supportsAdvancedRecurrence = isRecurring && payload.pillar !== 'variable_envelope';

  const envelope = await EnvelopeModel.create({
    budgetId: period.budgetId,
    budgetPeriodId: period._id,
    pillar: payload.pillar,
    name: payload.name,
    allocatedAmount: roundCurrency(payload.allocatedAmount),
    spentOrPaidAmount: 0,
    icon:
      payload.icon ??
      (payload.pillar === 'income' ? '💵' : payload.pillar === 'savings' ? '🐷' : '💡'),
    color: payload.color ?? '#38BDF8',
    date: payload.date ?? new Date(),
    isRecurring,
    isSubscription: payload.pillar === 'fixed_charge' ? (payload.isSubscription ?? false) : false,
    recurrenceFrequency: supportsAdvancedRecurrence
      ? (payload.recurrenceFrequency ?? 'monthly')
      : 'monthly',
    recurrenceEndDate: supportsAdvancedRecurrence
      ? (payload.recurrenceEndDate ?? undefined)
      : undefined,
    recurrenceRemainingCount: supportsAdvancedRecurrence
      ? (payload.recurrenceRemainingCount ?? undefined)
      : undefined,
    isPaid: payload.isPaid ?? false,
    rolloverEnabled:
      payload.pillar === 'variable_envelope' ? (payload.rolloverEnabled ?? false) : false,
    rolloverMode: payload.rolloverMode ?? 'positive_only',
    rolloverAmount: 0,
    memberId: payload.memberId,
    linkedGoalId: payload.linkedGoalId,
    order: (lastInPillar?.order ?? -1) + 1
  });

  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const updatedGoal = envelope.linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId)
    : null;

  if (updatedGoal && envelope.pillar === 'savings' && envelope.allocatedAmount > 0) {
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      envelope.allocatedAmount,
      `Versement épargne : ${envelope.name}`
    );
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: envelope.pillar === 'savings' ? 'goal.contributed' : 'envelope.created',
    actorUserId: input.userId!,
    actorName: '',
    summary: `a ajouté ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'goals', 'analytics']
  });

  return {
    envelope: toEnvelopeResponse(envelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function updateEnvelopeForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  payload: UpdateEnvelopeInput;
}) {
  const { payload } = input;
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const previousGoalId = envelope.linkedGoalId?.toString();
  const previousAllocatedAmount = envelope.allocatedAmount;

  if (payload.linkedGoalId) {
    const targetGoal = await SavingsGoalModel.findOne({
      _id: payload.linkedGoalId,
      budgetId: period.budgetId
    });
    if (!targetGoal) {
      throw new AppError('Objectif d’épargne introuvable sur ce budget', 404);
    }
  }

  if (payload.name !== undefined) envelope.name = payload.name;
  if (payload.allocatedAmount !== undefined) {
    envelope.allocatedAmount = roundCurrency(payload.allocatedAmount);
  }
  if (payload.icon !== undefined) envelope.icon = payload.icon;
  if (payload.color !== undefined) envelope.color = payload.color;
  if (payload.date !== undefined) envelope.date = payload.date;
  if (payload.isRecurring !== undefined) envelope.isRecurring = payload.isRecurring;
  if (envelope.pillar === 'variable_envelope' || !envelope.isRecurring) {
    envelope.recurrenceFrequency = 'monthly';
    envelope.recurrenceEndDate = undefined;
    envelope.recurrenceRemainingCount = undefined;
  } else {
    if (payload.isSubscription !== undefined && envelope.pillar === 'fixed_charge') {
      envelope.isSubscription = payload.isSubscription;
    }
    if (payload.recurrenceFrequency !== undefined) {
      envelope.recurrenceFrequency = payload.recurrenceFrequency;
    }
    if (payload.recurrenceEndDate !== undefined) {
      envelope.recurrenceEndDate = payload.recurrenceEndDate ?? undefined;
    }
    if (payload.recurrenceRemainingCount !== undefined) {
      envelope.recurrenceRemainingCount = payload.recurrenceRemainingCount ?? undefined;
    }
  }
  if (payload.isPaid !== undefined) envelope.isPaid = payload.isPaid;
  if (payload.rolloverEnabled !== undefined) envelope.rolloverEnabled = payload.rolloverEnabled;
  if (payload.rolloverMode !== undefined) envelope.rolloverMode = payload.rolloverMode;
  if (payload.order !== undefined) envelope.order = payload.order;
  if (payload.memberId !== undefined) {
    envelope.memberId = payload.memberId ? new Types.ObjectId(payload.memberId) : undefined;
  }
  if (payload.linkedGoalId !== undefined) {
    envelope.linkedGoalId = payload.linkedGoalId
      ? new Types.ObjectId(payload.linkedGoalId)
      : undefined;
  }

  await envelope.save();
  await propagateEnvelopeRollover(envelope._id);
  const updatedPeriod = await recalculatePeriodSummary(period._id);

  let updatedGoal: ISavingsGoal | null = null;
  const nextGoalId = envelope.linkedGoalId?.toString();
  if (previousGoalId && previousGoalId !== nextGoalId) {
    const prevGoal = await recalculateSavingsGoalCurrentAmount(previousGoalId);
    updatedGoal = prevGoal;
    if (prevGoal && envelope.pillar === 'savings' && previousAllocatedAmount > 0) {
      await syncLinkedAssetAccountForGoalDelta(
        prevGoal,
        -previousAllocatedAmount,
        `Retrait liaison épargne : ${envelope.name}`
      );
    }
  }
  if (envelope.linkedGoalId) {
    updatedGoal = await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId);
    if (updatedGoal && envelope.pillar === 'savings') {
      const delta =
        previousGoalId === nextGoalId
          ? roundCurrency(envelope.allocatedAmount - previousAllocatedAmount)
          : envelope.allocatedAmount;
      if (Math.abs(delta) >= 0.005) {
        await syncLinkedAssetAccountForGoalDelta(
          updatedGoal,
          delta,
          `Ajustement épargne : ${envelope.name}`
        );
      }
    }
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  if (typeof payload.isPaid === 'boolean') {
    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'envelope.paid_toggled',
      actorUserId: input.userId!,
      actorName: '',
      summary: payload.isPaid
        ? `a pointé ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`
        : `a dépointé ${envelope.name}`,
      invalidateKeys: ['period', 'envelopes', 'analytics']
    });
  }

  return {
    envelope: toEnvelopeResponse(envelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function reorderEnvelopesForPeriod(input: {
  periodId: string;
  userId?: string;
  orderedIds: string[];
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const operations = input.orderedIds.map((id, index) => ({
    updateOne: {
      filter: {
        _id: new Types.ObjectId(id),
        budgetPeriodId: period._id
      },
      update: { $set: { order: index } }
    }
  }));

  await EnvelopeModel.bulkWrite(operations);

  const updated = await EnvelopeModel.find({
    budgetPeriodId: period._id,
    _id: { $in: input.orderedIds }
  }).sort({ order: 1, createdAt: 1 });

  return {
    envelopes: updated.map(toEnvelopeResponse)
  };
}

export async function deleteEnvelopeForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  rawIsPaid?: unknown;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const linkedGoalId = envelope.linkedGoalId;

  await TransactionModel.deleteMany({ envelopeId: envelope._id, budgetPeriodId: period._id });
  await envelope.deleteOne();
  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const updatedGoal = linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(linkedGoalId)
    : null;

  if (updatedGoal && envelope.pillar === 'savings' && envelope.allocatedAmount > 0) {
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      -envelope.allocatedAmount,
      `Suppression versement épargne : ${envelope.name}`
    );
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  if (typeof input.rawIsPaid === 'boolean') {
    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'envelope.paid_toggled',
      actorUserId: input.userId!,
      actorName: '',
      summary: input.rawIsPaid
        ? `a pointé ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`
        : `a dépointé ${envelope.name}`,
      invalidateKeys: ['period', 'envelopes', 'analytics']
    });
  }

  return {
    deletedId: input.id,
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function bulkUpdateEnvelopesPaidForPeriod(input: {
  periodId: string;
  userId?: string;
  envelopeIds: string[];
  isPaid: boolean;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const targets = await EnvelopeModel.find({
    budgetPeriodId: period._id,
    pillar: 'fixed_charge',
    _id: { $in: input.envelopeIds }
  });

  if (targets.length === 0) {
    return {
      updatedCount: 0,
      envelopes: [],
      period: toBudgetPeriodResponse(period)
    };
  }

  await Promise.all(
    targets.map((item) => {
      item.isPaid = input.isPaid;
      item.spentOrPaidAmount = input.isPaid ? item.allocatedAmount : 0;
      return item.save();
    })
  );

  const updatedPeriod = await recalculatePeriodSummary(period._id);

  return {
    updatedCount: targets.length,
    envelopes: targets.map(toEnvelopeResponse),
    period: toBudgetPeriodResponse(updatedPeriod)
  };
}

export async function getEnvelopeHistoryForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  months: 6 | 12;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable dans cette période.', 404);
  }

  return computeEnvelopeHistory(period, envelope, input.months);
}

export async function getEnvelopePaceComparisonForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable dans cette période.', 404);
  }

  return computeEnvelopePaceComparison(period, envelope);
}
