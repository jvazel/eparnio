import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_COMPLETED_MONTHS_FOR_HISTORY = 2;
const MAX_HISTORY_PERIODS = 12;

export type PredictionConfidence = 'low' | 'medium' | 'high';

export interface EnvelopeLandingPrediction {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  rolloverAmount: number;
  effectiveBudget: number;
  currentSpent: number;
  projectedSpent: number;
  projectedDelta: number;
  willOverrun: boolean;
  estimatedOverrunDate: string | null;
  confidence: PredictionConfidence;
}

export interface EndOfMonthLanding {
  daysElapsed: number;
  daysTotal: number;
  daysRemaining: number;
  unpaidFixedChargesRemaining: number;
  currentRemainingToLive: number;
  projectedRemainingToLive: number;
  atRiskEnvelopesCount: number;
  envelopes: EnvelopeLandingPrediction[];
}

export interface NextMonthCalibrationItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  suggestedAllocated: number;
  delta: number;
  monthsUsed: number;
  seasonalAdjusted: boolean;
  reasonCode: 'weighted_median' | 'seasonal_match' | 'insufficient_history';
  confidence: PredictionConfidence;
}

export interface IncomeRangePrediction {
  hasVariableIncome: boolean;
  monthsUsed: number;
  conservative: number;
  median: number;
  optimistic: number;
  plannedFixedCharges: number;
  coversFixedCharges: boolean;
  safetyMargin: number;
}

export interface HiddenRecurringCandidate {
  key: string;
  label: string;
  envelopeId: string | null;
  envelopeName: string | null;
  averageAmount: number;
  occurrences: number;
  monthsSpan: number;
  estimatedDayOfMonth: number;
  lastDate: string;
  pillar: 'fixed_charge' | 'variable_envelope';
}

export interface PeriodPredictionsResult {
  periodId: string;
  budgetId: string;
  hasEnoughHistory: boolean;
  completedMonthsCount: number;
  confidence: PredictionConfidence;
  landing: EndOfMonthLanding;
  nextMonthCalibration: NextMonthCalibrationItem[];
  incomeRange: IncomeRangePrediction;
  hiddenRecurring: HiddenRecurringCandidate[];
}

/**
 * Calcule un percentile (p entre 0 et 1) sur un tableau trié croissant.
 */
export function computePercentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return roundCurrency(sorted[0]);
  const index = (sorted.length - 1) * Math.max(0, Math.min(1, p));
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return roundCurrency(sorted[lower]);
  const weight = index - lower;
  return roundCurrency(sorted[lower] * (1 - weight) + sorted[upper] * weight);
}

/**
 * Filtre les valeurs aberrantes (outliers) via la règle IQR (1.5 × IQR)
 * dès lors qu'au moins 4 observations sont disponibles.
 */
export function filterOutliers(values: number[]): number[] {
  if (values.length < 4) {
    return [...values];
  }
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = computePercentile(sorted, 0.25);
  const q3 = computePercentile(sorted, 0.75);
  const iqr = q3 - q1;
  if (iqr === 0) {
    return [...values];
  }
  const minBound = q1 - 1.5 * iqr;
  const maxBound = q3 + 1.5 * iqr;
  const filtered = values.filter((v) => v >= minBound && v <= maxBound);
  return filtered.length > 0 ? filtered : [...values];
}

/**
 * Calcule la médiane pondérée (poids croissants du plus ancien au plus récent).
 */
export function computeWeightedMedian(valuesOldestToNewest: number[]): number {
  if (valuesOldestToNewest.length === 0) return 0;
  if (valuesOldestToNewest.length === 1) return roundCurrency(valuesOldestToNewest[0]);

  const pairs = valuesOldestToNewest.map((value, idx) => ({
    value,
    weight: idx + 1
  }));
  pairs.sort((a, b) => a.value - b.value);

  const totalWeight = pairs.reduce((sum, item) => sum + item.weight, 0);
  const halfWeight = totalWeight / 2;
  let cumulative = 0;
  for (const item of pairs) {
    cumulative += item.weight;
    if (cumulative >= halfWeight) {
      return roundCurrency(item.value);
    }
  }
  return roundCurrency(pairs[pairs.length - 1].value);
}

function resolveConfidence(monthsCount: number): PredictionConfidence {
  if (monthsCount >= 6) return 'high';
  if (monthsCount >= 3) return 'medium';
  return 'low';
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Calcule l'ensemble des prédictions (atterrissage fin de mois, calibrage Base Zéro,
 * fourchette de revenus variables et récurrences cachées) pour une période donnée.
 */
export async function getPeriodPredictions(
  budgetId: string,
  periodId: string,
  userId: string,
  now: Date = new Date()
): Promise<PeriodPredictionsResult> {
  await assertBudgetAccess(budgetId, userId);

  const currentPeriod = await BudgetPeriodModel.findOne({
    _id: periodId,
    budgetId
  }).lean();

  if (!currentPeriod) {
    throw new AppError('Période budgétaire introuvable', 404);
  }

  // Récupérer jusqu'à 12 périodes antérieures (triées de la plus récente à la plus ancienne)
  const previousPeriods = await BudgetPeriodModel.find({
    budgetId,
    endDate: { $lt: currentPeriod.startDate }
  })
    .sort({ endDate: -1 })
    .limit(MAX_HISTORY_PERIODS)
    .lean();

  // Ordre chronologique (plus ancien -> plus récent)
  const historyPeriods = [...previousPeriods].reverse();
  const completedMonthsCount = historyPeriods.length;
  const hasEnoughHistory = completedMonthsCount >= MIN_COMPLETED_MONTHS_FOR_HISTORY;
  const globalConfidence = resolveConfidence(completedMonthsCount);

  const allPeriodIds = [currentPeriod._id, ...historyPeriods.map((p) => p._id)];
  const allEnvelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: allPeriodIds }
  }).lean();

  const envelopesByPeriod = new Map<string, IEnvelope[]>();
  for (const env of allEnvelopes) {
    const key = env.budgetPeriodId.toString();
    const list = envelopesByPeriod.get(key) ?? [];
    list.push(env as IEnvelope);
    envelopesByPeriod.set(key, list);
  }

  const currentEnvelopes = envelopesByPeriod.get(currentPeriod._id.toString()) ?? [];
  const currentVariableEnvelopes = currentEnvelopes.filter((e) => e.pillar === 'variable_envelope');
  const currentFixedCharges = currentEnvelopes.filter((e) => e.pillar === 'fixed_charge');

  // Historique des dépenses nettes par nom normalisé d'enveloppe variable
  const envHistoryByName = new Map<
    string,
    Array<{ year: number; month: number; spent: number }>
  >();

  for (const period of historyPeriods) {
    const pEnvs = envelopesByPeriod.get(period._id.toString()) ?? [];
    for (const env of pEnvs) {
      if (env.pillar !== 'variable_envelope') continue;
      const key = normalizeName(env.name);
      const list = envHistoryByName.get(key) ?? [];
      list.push({
        year: period.year,
        month: period.month,
        spent: roundCurrency(env.spentOrPaidAmount ?? 0)
      });
      envHistoryByName.set(key, list);
    }
  }

  // 1. Atterrissage de fin de mois par enveloppe
  const startMs = new Date(currentPeriod.startDate).getTime();
  const endMs = new Date(currentPeriod.endDate).getTime();
  const daysTotal = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const nowMs = now.getTime();
  const isFinished = nowMs >= endMs;
  const isFuture = nowMs < startMs;
  const daysElapsed = isFuture
    ? 0
    : isFinished
      ? daysTotal
      : Math.max(1, Math.min(daysTotal, Math.floor((nowMs - startMs) / DAY_MS) + 1));
  const daysRemaining = Math.max(0, daysTotal - daysElapsed);
  const progressRatio = daysElapsed / daysTotal;

  const landingEnvelopes: EnvelopeLandingPrediction[] = currentVariableEnvelopes.map((env) => {
    const allocatedAmount = roundCurrency(env.allocatedAmount ?? 0);
    const rolloverAmount = roundCurrency(env.rolloverAmount ?? 0);
    const effectiveBudget = roundCurrency(Math.max(0, allocatedAmount + rolloverAmount));
    const currentSpent = roundCurrency(env.spentOrPaidAmount ?? 0);

    const histEntries = envHistoryByName.get(normalizeName(env.name)) ?? [];
    const recentHistValues = histEntries.slice(-6).map((h) => h.spent);
    const histMedian =
      recentHistValues.length >= 2
        ? computeWeightedMedian(filterOutliers(recentHistValues))
        : null;

    let projectedSpent = currentSpent;
    let blendedDailyRate = 0;

    if (daysRemaining > 0) {
      if (daysElapsed > 0) {
        const currentDailyRate = currentSpent / daysElapsed;
        const histDailyRate = histMedian !== null ? histMedian / daysTotal : null;
        blendedDailyRate =
          histDailyRate !== null
            ? progressRatio * currentDailyRate + (1 - progressRatio) * histDailyRate
            : currentDailyRate;
        projectedSpent = roundCurrency(
          Math.max(currentSpent, currentSpent + blendedDailyRate * daysRemaining)
        );
      } else if (histMedian !== null) {
        blendedDailyRate = histMedian / daysTotal;
        projectedSpent = roundCurrency(histMedian);
      }
    }

    const projectedDelta = roundCurrency(effectiveBudget - projectedSpent);
    const willOverrun = effectiveBudget > 0 && projectedSpent > effectiveBudget;

    let estimatedOverrunDate: string | null = null;
    if (willOverrun) {
      if (currentSpent >= effectiveBudget) {
        estimatedOverrunDate = formatIsoDate(new Date(Math.min(endMs, Math.max(startMs, nowMs))));
      } else if (blendedDailyRate > 0) {
        const daysUntilOverrun = Math.ceil((effectiveBudget - currentSpent) / blendedDailyRate);
        const overrunMs = Math.min(endMs, Math.max(startMs, nowMs) + daysUntilOverrun * DAY_MS);
        estimatedOverrunDate = formatIsoDate(new Date(overrunMs));
      }
    }

    return {
      envelopeId: env._id.toString(),
      name: env.name,
      icon: env.icon ?? '📦',
      color: env.color ?? '#7C3AED',
      allocatedAmount,
      rolloverAmount,
      effectiveBudget,
      currentSpent,
      projectedSpent,
      projectedDelta,
      willOverrun,
      estimatedOverrunDate,
      confidence: resolveConfidence(recentHistValues.length)
    };
  });

  // Trier les enveloppes à risque en premier, puis par dépassement projeté
  landingEnvelopes.sort((a, b) => {
    if (a.willOverrun !== b.willOverrun) return a.willOverrun ? -1 : 1;
    return a.projectedDelta - b.projectedDelta;
  });

  const unpaidFixedChargesRemaining = roundCurrency(
    currentFixedCharges
      .filter((c) => !c.isPaid)
      .reduce((sum, c) => sum + (c.allocatedAmount ?? 0), 0)
  );

  const currentVariableSpentTotal = currentVariableEnvelopes.reduce(
    (sum, e) => sum + (e.spentOrPaidAmount ?? 0),
    0
  );
  const projectedVariableSpentTotal = landingEnvelopes.reduce(
    (sum, e) => sum + e.projectedSpent,
    0
  );
  const additionalProjectedVariableSpent = Math.max(
    0,
    roundCurrency(projectedVariableSpentTotal - currentVariableSpentTotal)
  );

  const currentRemainingToLive = roundCurrency(currentPeriod.summary?.remainingToLive ?? 0);
  const projectedRemainingToLive = roundCurrency(
    currentRemainingToLive - additionalProjectedVariableSpent
  );
  const atRiskEnvelopesCount = landingEnvelopes.filter((e) => e.willOverrun).length;

  // 2. Calibrage Base Zéro du mois suivant
  const nextMonth = currentPeriod.month === 12 ? 1 : currentPeriod.month + 1;

  const nextMonthCalibration: NextMonthCalibrationItem[] = currentVariableEnvelopes.map((env) => {
    const currentAllocated = roundCurrency(env.allocatedAmount ?? 0);
    const histEntries = envHistoryByName.get(normalizeName(env.name)) ?? [];
    const recentEntries = histEntries.slice(-6);
    const monthsUsed = recentEntries.length;

    if (monthsUsed < MIN_COMPLETED_MONTHS_FOR_HISTORY) {
      return {
        envelopeId: env._id.toString(),
        name: env.name,
        icon: env.icon ?? '📦',
        color: env.color ?? '#7C3AED',
        currentAllocated,
        suggestedAllocated: currentAllocated,
        delta: 0,
        monthsUsed,
        seasonalAdjusted: false,
        reasonCode: 'insufficient_history',
        confidence: 'low'
      };
    }

    const filteredValues = filterOutliers(recentEntries.map((e) => e.spent));
    let suggested = computeWeightedMedian(filteredValues);
    let seasonalAdjusted = false;
    let reasonCode: NextMonthCalibrationItem['reasonCode'] = 'weighted_median';

    // Ajustement saisonnier si au moins 12 mois d'historique et correspondance sur le même mois calendaire
    if (completedMonthsCount >= 12) {
      const sameMonthEntry = histEntries.find((e) => e.month === nextMonth);
      if (sameMonthEntry) {
        suggested = roundCurrency(suggested * 0.65 + sameMonthEntry.spent * 0.35);
        seasonalAdjusted = true;
        reasonCode = 'seasonal_match';
      }
    }

    return {
      envelopeId: env._id.toString(),
      name: env.name,
      icon: env.icon ?? '📦',
      color: env.color ?? '#7C3AED',
      currentAllocated,
      suggestedAllocated: suggested,
      delta: roundCurrency(suggested - currentAllocated),
      monthsUsed,
      seasonalAdjusted,
      reasonCode,
      confidence: resolveConfidence(monthsUsed)
    };
  });

  // 3. Fourchette de revenus variables
  const historicalIncomes: number[] = historyPeriods
    .map((p) => roundCurrency(p.summary?.plannedIncome ?? 0))
    .filter((amount) => amount > 0);

  const plannedFixedCharges = roundCurrency(currentPeriod.summary?.plannedFixedCharges ?? 0);
  let conservative = roundCurrency(currentPeriod.summary?.plannedIncome ?? 0);
  let median = conservative;
  let optimistic = conservative;

  if (historicalIncomes.length >= MIN_COMPLETED_MONTHS_FOR_HISTORY) {
    const cleaned = filterOutliers(historicalIncomes).sort((a, b) => a - b);
    conservative =
      cleaned.length >= 4 ? computePercentile(cleaned, 0.2) : roundCurrency(cleaned[0]);
    median = computePercentile(cleaned, 0.5);
    optimistic =
      cleaned.length >= 4
        ? computePercentile(cleaned, 0.8)
        : roundCurrency(cleaned[cleaned.length - 1]);
  }

  const spread = roundCurrency(optimistic - conservative);
  const hasVariableIncome =
    historicalIncomes.length >= MIN_COMPLETED_MONTHS_FOR_HISTORY &&
    spread > Math.max(50, median * 0.05);

  const incomeRange: IncomeRangePrediction = {
    hasVariableIncome,
    monthsUsed: historicalIncomes.length,
    conservative,
    median,
    optimistic,
    plannedFixedCharges,
    coversFixedCharges: conservative >= plannedFixedCharges,
    safetyMargin: roundCurrency(conservative - plannedFixedCharges)
  };

  // 4. Détection des récurrences cachées (sur les 6 dernières périodes + période courante)
  const recentPeriodsForRecurring: IBudgetPeriod[] = [
    ...(historyPeriods.slice(-5) as IBudgetPeriod[]),
    currentPeriod as IBudgetPeriod
  ];
  const recentPeriodIds = recentPeriodsForRecurring.map((p) => p._id);

  const envelopeMap = new Map<string, IEnvelope>();
  for (const env of allEnvelopes) {
    envelopeMap.set(env._id.toString(), env as IEnvelope);
  }

  const recentTransactions = await TransactionModel.find({
    budgetPeriodId: { $in: recentPeriodIds },
    type: 'expense'
  })
    .select('envelopeId budgetPeriodId amount reimbursedAmount label date')
    .lean();

  interface TxGroup {
    label: string;
    amounts: number[];
    periodIds: Set<string>;
    days: number[];
    lastDate: Date;
    envelopeId: string | null;
    envelopeName: string | null;
    pillar: 'fixed_charge' | 'variable_envelope';
  }

  const txGroups = new Map<string, TxGroup>();

  for (const tx of recentTransactions) {
    const env = envelopeMap.get(tx.envelopeId.toString());
    if (!env || env.isRecurring) continue;
    if (env.pillar !== 'fixed_charge' && env.pillar !== 'variable_envelope') continue;

    const netAmount = roundCurrency(Math.max(0, (tx.amount ?? 0) - (tx.reimbursedAmount ?? 0)));
    if (netAmount <= 0) continue;

    const key = normalizeName(tx.label ?? '');
    if (key.length < 2) continue;

    const txDate = new Date(tx.date);
    const existing = txGroups.get(key);
    if (!existing) {
      txGroups.set(key, {
        label: tx.label.trim(),
        amounts: [netAmount],
        periodIds: new Set([tx.budgetPeriodId.toString()]),
        days: [txDate.getUTCDate()],
        lastDate: txDate,
        envelopeId: env._id.toString(),
        envelopeName: env.name,
        pillar: env.pillar
      });
    } else {
      existing.amounts.push(netAmount);
      existing.periodIds.add(tx.budgetPeriodId.toString());
      existing.days.push(txDate.getUTCDate());
      if (txDate.getTime() > existing.lastDate.getTime()) {
        existing.lastDate = txDate;
        existing.label = tx.label.trim();
        existing.envelopeId = env._id.toString();
        existing.envelopeName = env.name;
      }
    }
  }

  const hiddenRecurring: HiddenRecurringCandidate[] = [];
  for (const [key, group] of txGroups.entries()) {
    const distinctMonths = group.periodIds.size;
    if (distinctMonths < 2) continue;
    // Exclure les dépenses trop fréquentes dans un même mois (ex: courses quotidiennes)
    if (group.amounts.length > distinctMonths * 1.5) continue;

    const avg = group.amounts.reduce((s, a) => s + a, 0) / group.amounts.length;
    if (avg <= 0) continue;

    // Vérifier la stabilité du montant (écart max <= 15% de la moyenne)
    const maxDeviation = Math.max(...group.amounts.map((a) => Math.abs(a - avg) / avg));
    if (maxDeviation > 0.15) continue;

    const sortedDays = [...group.days].sort((a, b) => a - b);
    const medianDay = Math.round(computePercentile(sortedDays, 0.5));

    hiddenRecurring.push({
      key,
      label: group.label,
      envelopeId: group.envelopeId,
      envelopeName: group.envelopeName,
      averageAmount: roundCurrency(avg),
      occurrences: group.amounts.length,
      monthsSpan: distinctMonths,
      estimatedDayOfMonth: Math.max(1, Math.min(31, medianDay)),
      lastDate: formatIsoDate(group.lastDate),
      pillar: group.pillar
    });
  }

  hiddenRecurring.sort((a, b) => {
    if (b.occurrences !== a.occurrences) return b.occurrences - a.occurrences;
    return b.averageAmount - a.averageAmount;
  });

  return {
    periodId: currentPeriod._id.toString(),
    budgetId: currentPeriod.budgetId.toString(),
    hasEnoughHistory,
    completedMonthsCount,
    confidence: globalConfidence,
    landing: {
      daysElapsed,
      daysTotal,
      daysRemaining,
      unpaidFixedChargesRemaining,
      currentRemainingToLive,
      projectedRemainingToLive,
      atRiskEnvelopesCount,
      envelopes: landingEnvelopes
    },
    nextMonthCalibration,
    incomeRange,
    hiddenRecurring: hiddenRecurring.slice(0, 6)
  };
}
