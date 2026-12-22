import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type RunwayTier = 'critical' | 'fragile' | 'solid' | 'serene';
export type PurchaseVerdict = 'ok' | 'tight' | 'risk';

export interface RunwayResult {
  liquidSavings: number;
  monthlyMinimalCost: number;
  runwayMonths: number;
  tier: RunwayTier;
  nextTargetMonths: number | null;
  amountToNextTarget: number;
}

export interface SafePurchaseResult {
  safeMargin: number;
  flexibleRemaining: number;
  remainingFixed: number;
  remainingVariableProjected: number;
  expectedReimbursementsBeforeEnd: number;
  checkAmount: number | null;
  verdict: PurchaseVerdict;
  projectedRemainingAfterPurchase: number;
  reason: string;
}

export interface ResilienceMetricsResult {
  runway: RunwayResult;
  safePurchase: SafePurchaseResult;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 1. Calcul pur du Runway (« Mois de survie »).
 */
export function computeRunway(params: {
  liquidSavings: number;
  monthlyFixed: number;
  essentialVariablesMonthly: number;
}): RunwayResult {
  const liquidSavings = roundCurrency(Math.max(0, params.liquidSavings));
  const monthlyMinimalCost = roundCurrency(
    Math.max(0, params.monthlyFixed) + Math.max(0, params.essentialVariablesMonthly)
  );

  if (monthlyMinimalCost <= 0) {
    return {
      liquidSavings,
      monthlyMinimalCost: 0,
      runwayMonths: 0,
      tier: liquidSavings > 0 ? 'serene' : 'critical',
      nextTargetMonths: null,
      amountToNextTarget: 0
    };
  }

  const runwayMonths = Math.round((liquidSavings / monthlyMinimalCost) * 10) / 10;

  let tier: RunwayTier;
  let nextTargetMonths: number | null;

  if (runwayMonths < 1) {
    tier = 'critical';
    nextTargetMonths = 1;
  } else if (runwayMonths < 3) {
    tier = 'fragile';
    nextTargetMonths = 3;
  } else if (runwayMonths < 6) {
    tier = 'solid';
    nextTargetMonths = 6;
  } else {
    tier = 'serene';
    nextTargetMonths = null;
  }

  const amountToNextTarget =
    nextTargetMonths !== null
      ? roundCurrency(Math.max(0, nextTargetMonths * monthlyMinimalCost - liquidSavings))
      : 0;

  return {
    liquidSavings,
    monthlyMinimalCost,
    runwayMonths,
    tier,
    nextTargetMonths,
    amountToNextTarget
  };
}

/**
 * 2. Calcul pur de la capacité d'achat en temps réel avant fin de cycle.
 */
export function computeSafePurchaseCapacity(params: {
  currentBalance: number;
  remainingFixed: number;
  remainingVariableProjected: number;
  expectedReimbursementsBeforeEnd: number;
  flexibleRemaining: number;
  amount?: number;
}): SafePurchaseResult {
  const remainingFixed = roundCurrency(Math.max(0, params.remainingFixed));
  const remainingVariableProjected = roundCurrency(Math.max(0, params.remainingVariableProjected));
  const expectedReimbursementsBeforeEnd = roundCurrency(
    Math.max(0, params.expectedReimbursementsBeforeEnd)
  );
  const flexibleRemaining = roundCurrency(Math.max(0, params.flexibleRemaining));

  const safeMargin = roundCurrency(
    params.currentBalance -
      remainingFixed -
      remainingVariableProjected +
      expectedReimbursementsBeforeEnd
  );

  const checkAmount =
    typeof params.amount === 'number' && Number.isFinite(params.amount) && params.amount > 0
      ? roundCurrency(params.amount)
      : null;

  if (checkAmount === null) {
    const verdict: PurchaseVerdict =
      safeMargin > 0 ? 'ok' : safeMargin + flexibleRemaining > 0 ? 'tight' : 'risk';
    return {
      safeMargin,
      flexibleRemaining,
      remainingFixed,
      remainingVariableProjected,
      expectedReimbursementsBeforeEnd,
      checkAmount: null,
      verdict,
      projectedRemainingAfterPurchase: safeMargin,
      reason:
        safeMargin > 0
          ? `Marge sûre disponible : ${safeMargin.toFixed(2)} €`
          : `Marge tendue avant la fin du cycle`
    };
  }

  const projectedRemainingAfterPurchase = roundCurrency(safeMargin - checkAmount);
  let verdict: PurchaseVerdict;
  let reason: string;

  if (checkAmount <= safeMargin) {
    verdict = 'ok';
    reason = `Confortable : il vous resterait ${projectedRemainingAfterPurchase.toFixed(2)} € de marge`;
  } else if (checkAmount <= safeMargin + flexibleRemaining) {
    verdict = 'tight';
    reason = `Possible mais tendu : nécessite de réduire une enveloppe flexible`;
  } else {
    verdict = 'risk';
    const deficit = roundCurrency(checkAmount - (safeMargin + flexibleRemaining));
    reason = `Risque de découvert estimé de ${deficit.toFixed(2)} € avant fin de cycle`;
  }

  return {
    safeMargin,
    flexibleRemaining,
    remainingFixed,
    remainingVariableProjected,
    expectedReimbursementsBeforeEnd,
    checkAmount,
    verdict,
    projectedRemainingAfterPurchase,
    reason
  };
}

export async function getResilienceMetricsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
  checkAmount?: number;
  now?: Date;
}): Promise<ResilienceMetricsResult> {
  const { budgetId, periodId, userId, checkAmount, now = new Date() } = params;
  await assertBudgetAccess(budgetId, userId);

  const budgetObjId = new Types.ObjectId(budgetId);
  const period = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: budgetObjId
  })
    .select('_id startDate endDate summary')
    .lean();

  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  const [envelopes, goals, pendingReimbursements] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: period._id })
      .select('pillar allocatedAmount spentOrPaidAmount isPaid')
      .lean(),
    SavingsGoalModel.find({ budgetId: budgetObjId })
      .select('currentAmount')
      .lean(),
    TransactionModel.find({
      budgetId: budgetObjId,
      reimbursementStatus: { $in: ['expected', 'partial'] }
    })
      .select('amount reimbursedAmount reimbursementExpectedAmount date')
      .lean()
  ]);

  let monthlyFixed = 0;
  let remainingFixed = 0;
  let totalVariableAllocated = 0;
  let totalVariableSpent = 0;
  let flexibleRemaining = 0;

  for (const env of envelopes) {
    if (env.pillar === 'fixed_charge') {
      monthlyFixed += env.allocatedAmount ?? 0;
      if (!env.isPaid) {
        remainingFixed += env.allocatedAmount ?? 0;
      }
    } else if (env.pillar === 'variable_envelope') {
      const alloc = env.allocatedAmount ?? 0;
      const spent = env.spentOrPaidAmount ?? 0;
      totalVariableAllocated += alloc;
      totalVariableSpent += spent;
      flexibleRemaining += Math.max(0, alloc - spent);
    }
  }

  const liquidSavings = goals.reduce((sum, g) => sum + (g.currentAmount ?? 0), 0);
  // Estimation prudente : 50 % des variables allouées considérées comme essentielles
  const essentialVariablesMonthly = roundCurrency(totalVariableAllocated * 0.5);

  const startMs = new Date(period.startDate).getTime();
  const endMs = new Date(period.endDate).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const elapsedDays = Math.max(1, Math.min(totalDays, Math.floor((now.getTime() - startMs) / DAY_MS) + 1));
  const remainingDays = Math.max(0, totalDays - elapsedDays);

  const remainingVariableProjected =
    elapsedDays >= 3 && remainingDays > 0
      ? roundCurrency((totalVariableSpent / elapsedDays) * remainingDays)
      : roundCurrency(Math.max(0, totalVariableAllocated - totalVariableSpent));

  // On ne compte que les remboursements attendus sur la période courante (date <= endDate)
  let expectedReimbursementsBeforeEnd = 0;
  for (const tx of pendingReimbursements) {
    const txTime = new Date(tx.date).getTime();
    if (txTime <= endMs) {
      const expected = tx.reimbursementExpectedAmount ?? tx.amount;
      const pending = Math.max(0, expected - (tx.reimbursedAmount ?? 0));
      expectedReimbursementsBeforeEnd += pending;
    }
  }

  const currentBalance = period.summary?.remainingToLive ?? 0;

  return {
    runway: computeRunway({
      liquidSavings,
      monthlyFixed,
      essentialVariablesMonthly
    }),
    safePurchase: computeSafePurchaseCapacity({
      currentBalance,
      remainingFixed,
      remainingVariableProjected,
      expectedReimbursementsBeforeEnd,
      flexibleRemaining,
      amount: checkAmount
    })
  };
}
