import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import type { IBudget } from '../models/Budget.model';
import { toBudgetPeriodResponse, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toSavingsGoalResponse } from '../models/SavingsGoal.model';
import {
  toTransactionResponse,
  TransactionModel,
  type ITransaction,
  type ReimbursementStatus,
  type TransactionType
} from '../models/Transaction.model';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculateEnvelopeAndPeriod,
  recalculateEnvelopeOnly,
  recalculateEnvelopesAndPeriod
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface ListTransactionsFilterInput {
  budgetPeriodId: Types.ObjectId;
  envelopeId?: string;
  type?: string;
  authorId?: string;
  paidByUserId?: string;
}

export interface CreateTransactionInput {
  envelopeId: string;
  amount: number;
  label: string;
  date?: Date;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursementFrom?: string;
}

export interface UpdateTransactionInput {
  envelopeId?: string;
  amount?: number;
  label?: string;
  date?: Date;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string | null;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number | null;
  reimbursementFrom?: string | null;
}

export interface SplitTransactionInput {
  label: string;
  date?: Date;
  paidByUserId?: string;
  notes?: string;
  parts: Array<{ envelopeId: string; amount: number }>;
}

/**
 * Normalise la liste des tags d'une transaction (retrait des `#`, minuscules, espaces -> tirets, déduplication, max 5).
 */
export function normalizeTags(tags: string[]): string[] {
  return Array.from(
    new Set(
      tags
        .map((t) => t.trim().replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean)
    )
  ).slice(0, 5);
}

/**
 * Vérifie que le membre payeur appartient bien au budget actif et retourne son `ObjectId`.
 */
export function resolveValidPaidByMemberId(
  budget: IBudget,
  requestedUserId: string | undefined,
  fallbackUserId: string
): Types.ObjectId {
  const candidateId = requestedUserId ?? fallbackUserId;
  const isMember = budget.members.some((member) => member.userId.toString() === candidateId);
  if (!isMember) {
    throw new AppError('Le membre payeur n’appartient pas à cet espace budgétaire', 400);
  }
  return new Types.ObjectId(candidateId);
}

/**
 * Construit le filtre MongoDB normalisé pour lister les transactions d'une période.
 */
export function buildTransactionListFilter(
  input: ListTransactionsFilterInput
): Record<string, unknown> {
  const filter: Record<string, unknown> = { budgetPeriodId: input.budgetPeriodId };
  if (input.envelopeId) filter.envelopeId = new Types.ObjectId(input.envelopeId);
  if (input.type) filter.type = input.type;
  if (input.authorId) filter.authorId = new Types.ObjectId(input.authorId);
  if (input.paidByUserId) filter.paidByUserId = new Types.ObjectId(input.paidByUserId);
  return filter;
}

/**
 * Récupère les transactions d'une période triées par date décroissante.
 */
export async function findPeriodTransactions(
  input: ListTransactionsFilterInput
): Promise<ITransaction[]> {
  const filter = buildTransactionListFilter(input);
  return TransactionModel.find(filter).sort({ date: -1, createdAt: -1 });
}

/**
 * Crée une transaction dans une enveloppe, recalcule l'enveloppe/période et émet l'activité temps réel.
 */
export async function createPeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  userId: string;
  payload: CreateTransactionInput;
}) {
  const { budget, period, userId, payload } = params;

  const envelope = await EnvelopeModel.findOne({
    _id: payload.envelopeId,
    budgetPeriodId: period._id
  });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable sur cette période', 404);
  }

  const authorObjectId = new Types.ObjectId(userId);
  const paidByObjectId = resolveValidPaidByMemberId(budget, payload.paidByUserId, userId);

  const transaction = await TransactionModel.create({
    budgetId: period.budgetId,
    budgetPeriodId: period._id,
    envelopeId: envelope._id,
    authorId: authorObjectId,
    paidByUserId: paidByObjectId,
    type: payload.type ?? 'expense',
    amount: roundCurrency(payload.amount),
    label: payload.label,
    date: payload.date ?? new Date(),
    ...(payload.notes ? { notes: payload.notes } : {}),
    ...(payload.tags ? { tags: normalizeTags(payload.tags) } : {}),
    ...(payload.reimbursementStatus && payload.reimbursementStatus !== 'none'
      ? {
          reimbursementStatus: payload.reimbursementStatus,
          reimbursementExpectedAmount: roundCurrency(
            payload.reimbursementExpectedAmount ?? payload.amount
          ),
          reimbursedAmount: 0,
          ...(payload.reimbursementFrom ? { reimbursementFrom: payload.reimbursementFrom } : {})
        }
      : {})
  });

  const {
    envelope: updatedEnvelope,
    period: updatedPeriod,
    goal: updatedGoal
  } = await recalculateEnvelopeAndPeriod(envelope._id, period._id);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: 'transaction.created',
    actorUserId: userId,
    actorName: '',
    summary: `a ajouté ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Met à jour une transaction existante, gère un éventuel changement d'enveloppe et recalcule la période.
 */
export async function updatePeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  payload: UpdateTransactionInput;
}) {
  const { budget, period, transactionId, userId, payload } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  const previousEnvelopeId = transaction.envelopeId.toString();
  let targetEnvelopeId = previousEnvelopeId;

  if (payload.envelopeId && payload.envelopeId !== previousEnvelopeId) {
    const targetEnvelope = await EnvelopeModel.findOne({
      _id: payload.envelopeId,
      budgetPeriodId: period._id
    });
    if (!targetEnvelope) {
      throw new AppError('Enveloppe cible introuvable sur cette période', 404);
    }
    transaction.envelopeId = targetEnvelope._id;
    targetEnvelopeId = targetEnvelope._id.toString();
  }

  if (payload.amount !== undefined) transaction.amount = roundCurrency(payload.amount);
  if (payload.label !== undefined) transaction.label = payload.label;
  if (payload.date !== undefined) transaction.date = payload.date;
  if (payload.type !== undefined) transaction.type = payload.type;
  if (payload.notes !== undefined) {
    transaction.notes = payload.notes ? payload.notes : undefined;
  }
  if (payload.tags !== undefined) {
    transaction.tags = normalizeTags(payload.tags);
  }
  if (payload.paidByUserId !== undefined) {
    transaction.paidByUserId = resolveValidPaidByMemberId(budget, payload.paidByUserId, userId);
  }
  if (payload.reimbursementStatus !== undefined) {
    transaction.reimbursementStatus = payload.reimbursementStatus;
    if (payload.reimbursementStatus === 'none') {
      transaction.reimbursementExpectedAmount = undefined;
      transaction.reimbursedAmount = 0;
      transaction.reimbursedAt = undefined;
      transaction.reimbursementFrom = undefined;
    } else {
      if (transaction.reimbursementExpectedAmount === undefined) {
        transaction.reimbursementExpectedAmount = transaction.amount;
      }
      if (
        (payload.reimbursementStatus === 'reimbursed' ||
          payload.reimbursementStatus === 'partial') &&
        !transaction.reimbursedAt
      ) {
        transaction.reimbursedAt = new Date();
      }
    }
  }
  if (payload.reimbursementExpectedAmount !== undefined) {
    transaction.reimbursementExpectedAmount =
      payload.reimbursementExpectedAmount === null
        ? undefined
        : roundCurrency(payload.reimbursementExpectedAmount);
  }
  if (payload.reimbursementFrom !== undefined) {
    transaction.reimbursementFrom = payload.reimbursementFrom
      ? payload.reimbursementFrom
      : undefined;
  }

  await transaction.save();

  if (targetEnvelopeId !== previousEnvelopeId) {
    await recalculateEnvelopeOnly(previousEnvelopeId, period._id);
  }

  const {
    envelope: updatedEnvelope,
    period: updatedPeriod,
    goal: updatedGoal
  } = await recalculateEnvelopeAndPeriod(targetEnvelopeId, period._id);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: 'transaction.updated',
    actorUserId: userId,
    actorName: '',
    summary: `a modifié ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Supprime une transaction (ou tout un groupe fractionné si `scope === 'group'`) et recalcule la période.
 */
export async function deletePeriodTransaction(params: {
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  scope: 'single' | 'group';
}) {
  const { period, transactionId, userId, scope } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  const splitGroupId = transaction.splitGroupId;

  if (scope === 'group' && splitGroupId) {
    const groupTxs = await TransactionModel.find({
      budgetPeriodId: period._id,
      splitGroupId
    });
    const touchedEnvelopeIds = Array.from(new Set(groupTxs.map((tx) => tx.envelopeId.toString())));
    await TransactionModel.deleteMany({ budgetPeriodId: period._id, splitGroupId });

    const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
      await recalculateEnvelopesAndPeriod(
        touchedEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
        period._id
      );

    return {
      deletedId: transactionId,
      deletedGroupId: splitGroupId,
      envelopes: recalculatedEnvelopes.map((env) => toEnvelopeResponse(env)),
      period: toBudgetPeriodResponse(latestPeriod)
    };
  }

  const envelopeId = transaction.envelopeId;
  await transaction.deleteOne();

  if (splitGroupId) {
    const remainingInGroup = await TransactionModel.find({
      budgetPeriodId: period._id,
      splitGroupId
    });
    if (remainingInGroup.length === 1) {
      remainingInGroup[0].splitGroupId = undefined;
      await remainingInGroup[0].save();
    }
  }

  const {
    envelope: updatedEnvelope,
    period: updatedPeriod,
    goal: updatedGoal
  } = await recalculateEnvelopeAndPeriod(envelopeId, period._id);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: 'transaction.deleted',
    actorUserId: userId,
    actorName: '',
    summary: `a supprimé ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    deletedId: transactionId,
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Calcule les suggestions de libellés/enveloppes les plus fréquentes sur un budget.
 */
export async function getBudgetTransactionSuggestions(budgetId: string) {
  const recentTransactions = await TransactionModel.find({
    budgetId: new Types.ObjectId(budgetId),
    type: 'expense'
  })
    .sort({ date: -1, createdAt: -1 })
    .limit(200)
    .select('label amount envelopeId date');

  const envelopeIds = Array.from(
    new Set(recentTransactions.map((tx) => tx.envelopeId.toString()))
  );
  const envelopes = await EnvelopeModel.find({
    _id: { $in: envelopeIds.map((envId) => new Types.ObjectId(envId)) }
  }).select('name');
  const envelopeNameById = new Map(envelopes.map((env) => [env._id.toString(), env.name]));

  const grouped = new Map<
    string,
    { label: string; envelopeName: string; lastAmount: number; count: number }
  >();

  for (const tx of recentTransactions) {
    const envName = envelopeNameById.get(tx.envelopeId.toString());
    if (!envName) continue;
    const key = tx.label.trim().toLowerCase();
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, {
        label: tx.label.trim(),
        envelopeName: envName,
        lastAmount: tx.amount,
        count: 1
      });
    } else {
      existing.count += 1;
    }
  }

  return Array.from(grouped.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);
}

/**
 * Fractionne une dépense en plusieurs transactions liées par `splitGroupId` sur au moins 2 enveloppes.
 */
export async function splitPeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  userId: string;
  body: SplitTransactionInput;
}) {
  const { budget, period, userId, body } = params;

  const uniqueEnvelopeIds = Array.from(new Set(body.parts.map((p) => p.envelopeId)));
  if (uniqueEnvelopeIds.length < 2) {
    throw new AppError('Un fractionnement nécessite au moins 2 enveloppes distinctes', 400);
  }

  const envelopes = await EnvelopeModel.find({
    _id: { $in: uniqueEnvelopeIds.map((id) => new Types.ObjectId(id)) },
    budgetPeriodId: period._id
  });
  if (envelopes.length !== uniqueEnvelopeIds.length) {
    throw new AppError('Enveloppe introuvable dans cette période', 404);
  }

  const memberIds = new Set<string>([budget.ownerId.toString()]);
  for (const m of budget.members) {
    memberIds.add(m.userId.toString());
  }
  const paidByUserId = body.paidByUserId ?? userId;
  if (!memberIds.has(paidByUserId)) {
    throw new AppError('Le membre sélectionné ne fait pas partie de ce budget', 400);
  }

  const splitGroupId = new Types.ObjectId().toString();
  const txDate = body.date ?? new Date();
  const authorObjectId = new Types.ObjectId(userId);
  const paidByObjectId = new Types.ObjectId(paidByUserId);

  const createdDocs = await TransactionModel.insertMany(
    body.parts.map((part) => ({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      envelopeId: new Types.ObjectId(part.envelopeId),
      authorId: authorObjectId,
      paidByUserId: paidByObjectId,
      type: 'expense' as const,
      amount: roundCurrency(part.amount),
      label: body.label.trim(),
      date: txDate,
      ...(body.notes ? { notes: body.notes.trim() } : {}),
      splitGroupId
    }))
  );

  const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
    await recalculateEnvelopesAndPeriod(
      uniqueEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
      period._id
    );

  return {
    splitGroupId,
    transactions: createdDocs.map((doc) => toTransactionResponse(doc)),
    envelopes: recalculatedEnvelopes.map((env) => toEnvelopeResponse(env)),
    period: toBudgetPeriodResponse(latestPeriod)
  };
}

/**
 * Marque l'anomalie d'une transaction comme ignorée.
 */
export async function dismissPeriodTransactionAnomaly(params: {
  periodId: Types.ObjectId;
  transactionId: string;
}) {
  const transaction = await TransactionModel.findOne({
    _id: params.transactionId,
    budgetPeriodId: params.periodId
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  transaction.isAnomalyDismissed = true;
  await transaction.save();

  return {
    transactionId: params.transactionId,
    isAnomalyDismissed: true
  };
}

/**
 * Enregistre un remboursement total ou partiel sur une transaction et recrédite son enveloppe d'origine.
 */
export async function reimbursePeriodTransaction(params: {
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  amount?: number;
}) {
  const { period, transactionId, userId, amount } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  const expected = roundCurrency(transaction.reimbursementExpectedAmount ?? transaction.amount);
  const alreadyReimbursed = roundCurrency(transaction.reimbursedAmount ?? 0);
  const remainingToReimburse = Math.max(0, roundCurrency(expected - alreadyReimbursed));
  const receivedAmount =
    amount !== undefined ? roundCurrency(amount) : remainingToReimburse || expected;

  const nextReimbursed = Math.min(
    transaction.amount,
    roundCurrency(alreadyReimbursed + receivedAmount)
  );
  transaction.reimbursementExpectedAmount = expected;
  transaction.reimbursedAmount = nextReimbursed;
  transaction.reimbursementStatus = nextReimbursed >= expected ? 'reimbursed' : 'partial';
  transaction.reimbursedAt = new Date();

  await transaction.save();

  const {
    envelope: updatedEnvelope,
    period: updatedPeriod,
    goal: updatedGoal
  } = await recalculateEnvelopeAndPeriod(transaction.envelopeId, period._id);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: 'transaction.updated',
    actorUserId: userId,
    actorName: '',
    summary: `a enregistré un remboursement sur ${transaction.label} (${receivedAmount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics', 'reimbursements']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Liste toutes les transactions en attente de remboursement (expected / partial) sur un budget.
 */
export async function getBudgetPendingReimbursements(budgetId: string) {
  const pendingTxs = await TransactionModel.find({
    budgetId: new Types.ObjectId(budgetId),
    reimbursementStatus: { $in: ['expected', 'partial'] }
  }).sort({ date: -1 });

  const envelopeIds = Array.from(new Set(pendingTxs.map((tx) => tx.envelopeId.toString())));
  const envelopes = envelopeIds.length
    ? await EnvelopeModel.find({ _id: { $in: envelopeIds } }).select('name icon color')
    : [];
  const envelopeMap = new Map(envelopes.map((env) => [env._id.toString(), env]));

  const items = pendingTxs.map((tx) => {
    const env = envelopeMap.get(tx.envelopeId.toString());
    const expected = roundCurrency(tx.reimbursementExpectedAmount ?? tx.amount);
    const reimbursed = roundCurrency(tx.reimbursedAmount ?? 0);
    const remainingAmount = Math.max(0, roundCurrency(expected - reimbursed));
    return {
      ...toTransactionResponse(tx),
      remainingAmount,
      envelopeName: env?.name ?? '',
      envelopeIcon: env?.icon ?? '💸',
      envelopeColor: env?.color ?? '#3B82F6'
    };
  });

  const totalPending = roundCurrency(items.reduce((acc, item) => acc + item.remainingAmount, 0));

  return { items, totalPending };
}
