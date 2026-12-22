import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { propagateEnvelopeRollover } from './periodRollover.service';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { type ISavingsGoal, SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { roundCurrency } from './zeroBasedBudget.service';

export interface RemainingToLiveInput {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedSavings: number;
  spentVariables: number;
}

/**
 * Calcule le « Reste à dépenser » global du cycle :
 * Revenus - Dépenses fixes - Épargne - Dépenses variables saisies.
 */
export function calculateRemainingToLive(input: RemainingToLiveInput): number {
  return roundCurrency(
    input.plannedIncome -
      input.plannedFixedCharges -
      input.plannedSavings -
      input.spentVariables
  );
}

/**
 * Recalcule l'intégralité des agrégats `BudgetPeriod.summary` à partir des postes en base.
 */
export async function recalculatePeriodSummary(
  periodId: string | Types.ObjectId
): Promise<IBudgetPeriod> {
  const periodObjectId =
    typeof periodId === 'string' ? new Types.ObjectId(periodId) : periodId;

  const grouped = await EnvelopeModel.aggregate<{
    _id: string;
    allocatedTotal: number;
    spentTotal: number;
  }>([
    { $match: { budgetPeriodId: periodObjectId } },
    {
      $group: {
        _id: '$pillar',
        allocatedTotal: { $sum: '$allocatedAmount' },
        spentTotal: { $sum: '$spentOrPaidAmount' }
      }
    }
  ]);

  let plannedIncome = 0;
  let plannedFixedCharges = 0;
  let plannedEnvelopes = 0;
  let plannedSavings = 0;
  let spentVariables = 0;

  for (const row of grouped) {
    switch (row._id) {
      case 'income':
        plannedIncome = row.allocatedTotal;
        break;
      case 'fixed_charge':
        plannedFixedCharges = row.allocatedTotal;
        break;
      case 'variable_envelope':
        plannedEnvelopes = row.allocatedTotal;
        spentVariables = row.spentTotal;
        break;
      case 'savings':
        plannedSavings = row.allocatedTotal;
        break;
    }
  }

  plannedIncome = roundCurrency(plannedIncome);
  plannedFixedCharges = roundCurrency(plannedFixedCharges);
  plannedEnvelopes = roundCurrency(plannedEnvelopes);
  plannedSavings = roundCurrency(plannedSavings);
  spentVariables = roundCurrency(spentVariables);

  const zbb = {
    plannedIncome,
    plannedFixedCharges,
    plannedEnvelopes,
    plannedSavings,
    spentVariables,
    remainingToAllocate: roundCurrency(
      plannedIncome - plannedFixedCharges - plannedEnvelopes - plannedSavings
    )
  };
  const remainingToLive = calculateRemainingToLive(zbb);

  const updatedPeriod = await BudgetPeriodModel.findByIdAndUpdate(
    periodId,
    {
      $set: {
        summary: {
          ...zbb,
          remainingToLive
        }
      }
    },
    { new: true }
  );

  if (!updatedPeriod) {
    throw new AppError('Période budgétaire introuvable', 404);
  }

  return updatedPeriod;
}

/**
 * Recalcule l'épargne cumulée (`currentAmount`) d'un objectif d'épargne
 * à partir de son montant initial et de toutes les allocations `savings` liées.
 */
export async function recalculateSavingsGoalCurrentAmount(
  goalId: string | Types.ObjectId
): Promise<ISavingsGoal | null> {
  const goal = await SavingsGoalModel.findById(goalId);
  if (!goal) {
    return null;
  }

  const [agg] = await EnvelopeModel.aggregate<{ totalContributions: number }>([
    {
      $match: {
        budgetId: goal.budgetId,
        pillar: 'savings',
        linkedGoalId: goal._id
      }
    },
    {
      $group: {
        _id: null,
        totalContributions: { $sum: '$allocatedAmount' }
      }
    }
  ]);

  const totalContributions = agg?.totalContributions ?? 0;
  const totalWithdrawals = (goal.withdrawals ?? []).reduce((acc, item) => acc + item.amount, 0);
  goal.currentAmount = Math.max(
    0,
    roundCurrency((goal.initialAmount ?? 0) + totalContributions - totalWithdrawals)
  );
  await goal.save();
  return goal;
}

/**
 * Recalcule `spentOrPaidAmount` d'une enveloppe à partir de ses transactions,
 * propage un éventuel rollover et synchronise un éventuel objectif d'épargne lié,
 * sans recalculer le résumé global de la période.
 */
export async function recalculateEnvelopeOnly(
  envelopeId: string | Types.ObjectId,
  periodId: string | Types.ObjectId
): Promise<{ envelope: IEnvelope; goal?: ISavingsGoal }> {
  const existingEnvelope = await EnvelopeModel.findOne({
    _id: envelopeId,
    budgetPeriodId: periodId
  });

  if (!existingEnvelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const envObjectId =
    typeof envelopeId === 'string' ? new Types.ObjectId(envelopeId) : envelopeId;
  const periodObjectId =
    typeof periodId === 'string' ? new Types.ObjectId(periodId) : periodId;

  const [agg] = await TransactionModel.aggregate<{ rawTotal: number }>([
    {
      $match: {
        envelopeId: envObjectId,
        budgetPeriodId: periodObjectId
      }
    },
    {
      $group: {
        _id: null,
        rawTotal: {
          $sum: {
            $cond: [
              { $eq: ['$type', 'income'] },
              { $multiply: ['$amount', -1] },
              {
                $max: [
                  0,
                  { $subtract: ['$amount', { $ifNull: ['$reimbursedAmount', 0] }] }
                ]
              }
            ]
          }
        }
      }
    }
  ]);

  const rawTotal = agg?.rawTotal ?? 0;

  const roundedTotal = roundCurrency(rawTotal);
  const spentOrPaidAmount =
    existingEnvelope.pillar === 'variable_envelope'
      ? roundedTotal
      : Math.max(0, roundedTotal);
  const updateSet: { spentOrPaidAmount: number; allocatedAmount?: number } = {
    spentOrPaidAmount
  };
  if (existingEnvelope.pillar === 'savings') {
    updateSet.allocatedAmount = spentOrPaidAmount;
  }

  const envelope = await EnvelopeModel.findOneAndUpdate(
    { _id: envelopeId, budgetPeriodId: periodId },
    { $set: updateSet },
    { new: true }
  );

  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  if (envelope.pillar === 'variable_envelope') {
    await propagateEnvelopeRollover(envelope._id);
  }

  const goal = envelope.linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId)
    : null;

  return { envelope, ...(goal ? { goal } : {}) };
}

/**
 * Recalcule `spentOrPaidAmount` d'une enveloppe à partir de ses transactions,
 * met à jour les agrégats de la période (`spentVariables`, `plannedSavings`, `remainingToLive`)
 * et synchronise un éventuel objectif d'épargne lié.
 */
export async function recalculateEnvelopeAndPeriod(
  envelopeId: string | Types.ObjectId,
  periodId: string | Types.ObjectId
): Promise<{ envelope: IEnvelope; period: IBudgetPeriod; goal?: ISavingsGoal }> {
  const { envelope, goal } = await recalculateEnvelopeOnly(envelopeId, periodId);
  const period = await recalculatePeriodSummary(periodId);

  return { envelope, period, ...(goal ? { goal } : {}) };
}

/**
 * Recalcule plusieurs enveloppes puis met à jour le résumé de la période une seule fois
 * (évite les recalculs N+1 lors des opérations groupées comme le fractionnement ou la suppression de groupe).
 */
export async function recalculateEnvelopesAndPeriod(
  envelopeIds: Array<string | Types.ObjectId>,
  periodId: string | Types.ObjectId
): Promise<{ envelopes: IEnvelope[]; period: IBudgetPeriod }> {
  const envelopes: IEnvelope[] = [];
  for (const envId of envelopeIds) {
    const { envelope } = await recalculateEnvelopeOnly(envId, periodId);
    envelopes.push(envelope);
  }

  const period = await recalculatePeriodSummary(periodId);
  return { envelopes, period };
}
