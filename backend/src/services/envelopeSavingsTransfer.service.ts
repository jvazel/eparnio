import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { withOptionalTransaction } from '../utils/dbTransaction';
import { assertPeriodAccess } from './budgetAccess.service';
import { syncLinkedAssetAccountForGoalDelta } from './netWorth.service';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type EnvelopeSavingsTransferDirection = 'envelope_to_savings' | 'savings_to_envelope';

export interface EnvelopeSavingsTransferInput {
  periodId: string;
  userId?: string;
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string;
  goalId: string;
  amount: number;
  label?: string;
}

/**
 * Exécute de façon atomique un transfert transverse entre une enveloppe variable
 * et un objectif d'épargne (dans un sens ou dans l'autre), en préservant l'équilibre Base Zéro.
 */
export async function executeEnvelopeSavingsTransfer(input: EnvelopeSavingsTransferInput) {
  const { period, budget } = await assertPeriodAccess(input.periodId, input.userId, {
    requireWrite: true
  });

  if (period.closedAt) {
    throw new AppError('Cette période est clôturée et verrouillée en lecture seule', 423);
  }

  const normalizedAmount = roundCurrency(input.amount);
  if (!Number.isFinite(normalizedAmount) || normalizedAmount <= 0) {
    throw new AppError('Le montant du transfert doit être strictement positif', 400);
  }

  const envelope = await EnvelopeModel.findOne({
    _id: input.envelopeId,
    budgetPeriodId: period._id,
    pillar: 'variable_envelope'
  });
  if (!envelope) {
    throw new AppError('Enveloppe variable introuvable sur cette période', 404);
  }

  const goal = await SavingsGoalModel.findOne({
    _id: input.goalId,
    budgetId: budget._id
  });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable dans ce budget', 404);
  }

  const result = await withOptionalTransaction(async () => {
    if (input.direction === 'envelope_to_savings') {
      const availableRemaining = roundCurrency(
        envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
      );
      const maxTransferable = roundCurrency(
        Math.max(0, Math.min(availableRemaining, envelope.allocatedAmount))
      );

      if (normalizedAmount > maxTransferable) {
        throw new AppError(
          `Montant supérieur au solde disponible dans l’enveloppe (${maxTransferable.toFixed(2)} €)`,
          400
        );
      }

      const transferLabel =
        input.label?.trim() || `Transfert ${envelope.name} → ${goal.name}`;

      envelope.allocatedAmount = roundCurrency(envelope.allocatedAmount - normalizedAmount);
      await envelope.save();

      await EnvelopeModel.create({
        budgetId: budget._id,
        budgetPeriodId: period._id,
        pillar: 'savings',
        name: transferLabel.slice(0, 80),
        icon: goal.icon || '💰',
        color: goal.color || '#22C55E',
        allocatedAmount: normalizedAmount,
        spentOrPaidAmount: normalizedAmount,
        isRecurring: false,
        isPaid: true,
        date: new Date(),
        linkedGoalId: goal._id
      });

      const updatedGoal = (await recalculateSavingsGoalCurrentAmount(goal._id)) ?? goal;
      await syncLinkedAssetAccountForGoalDelta(
        updatedGoal,
        normalizedAmount,
        `Transfert enveloppe : ${envelope.name}`
      );
      const updatedPeriod = (await recalculatePeriodSummary(period._id)) ?? period;

      return {
        envelope,
        goal: updatedGoal,
        period: updatedPeriod,
        transferLabel
      };
    }

    // savings_to_envelope
    const availableGoalAmount = roundCurrency(goal.currentAmount);
    if (normalizedAmount > availableGoalAmount) {
      throw new AppError(
        `Montant supérieur au solde disponible sur l’objectif d’épargne (${availableGoalAmount.toFixed(2)} €)`,
        400
      );
    }

    const transferLabel =
      input.label?.trim() || `Transfert ${goal.name} → ${envelope.name}`;

    goal.withdrawals.push({
      _id: new Types.ObjectId(),
      amount: normalizedAmount,
      label: transferLabel.slice(0, 100),
      date: new Date(),
      createdAt: new Date()
    });
    await goal.save();

    const updatedGoal = (await recalculateSavingsGoalCurrentAmount(goal._id)) ?? goal;
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      -normalizedAmount,
      `Transfert vers enveloppe : ${envelope.name}`
    );

    envelope.allocatedAmount = roundCurrency(envelope.allocatedAmount + normalizedAmount);
    await envelope.save();

    const updatedPeriod = (await recalculatePeriodSummary(period._id)) ?? period;

    return {
      envelope,
      goal: updatedGoal,
      period: updatedPeriod,
      transferLabel
    };
  });

  if (input.userId) {
    emitBudgetActivity({
      budgetId: budget._id.toString(),
      periodId: period._id.toString(),
      actorUserId: input.userId,
      actorName: 'Membre',
      type: 'envelope.updated',
      summary: result.transferLabel,
      invalidateKeys: ['period', 'envelopes', 'goals', 'analytics', 'netWorth']
    });
  }

  return {
    direction: input.direction,
    amount: normalizedAmount,
    envelope: toEnvelopeResponse(result.envelope),
    goal: toSavingsGoalResponse(result.goal),
    period: toBudgetPeriodResponse(result.period)
  };
}
