import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { normalizeLabel } from './smartCategorizer.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_NAMES_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

export interface RhythmTransactionInput {
  id: string;
  amount: number;
  reimbursedAmount?: number;
  date: Date;
  envelopeName: string;
  periodId: string;
}

export interface RhythmPeriodInput {
  id: string;
  startDate: Date;
  endDate: Date;
}

export interface PeakDayInsight {
  dayOfWeek: number;
  dayName: string;
  averageAmount: number;
  ratioToAverage: number;
  transactionCount: number;
}

export interface FrontLoadedEnvelopeInsight {
  envelopeName: string;
  earlySharePercent: number;
  cyclesObserved: number;
}

export interface SpendingRhythmResult {
  peakDays: PeakDayInsight[];
  frontLoadedEnvelopes: FrontLoadedEnvelopeInsight[];
}

export interface MonthlyTotalInput {
  year: number;
  month: number;
  totalSpent: number;
}

export interface SeasonalPeakMonth {
  year: number;
  month: number;
  totalSpent: number;
  baselineAmount: number;
  surplusAmount: number;
  seasonalIndex: number;
}

export interface SeasonalityResult {
  hasEnoughHistory: boolean;
  monthsAnalyzed: number;
  baselineMonthly: number;
  peakMonths: SeasonalPeakMonth[];
  suggestedMonthlySinkingFund: number;
  annualSurplusTotal: number;
}

export interface ReimbursementDelayInput {
  reimbursementFrom: string;
  expenseDate: Date;
  reimbursedAt: Date;
}

export interface ReimbursementDelayInsight {
  sourceKey: string;
  sourceLabel: string;
  count: number;
  averageDays: number;
  medianDays: number;
}

export interface BehavioralInsightsResult {
  spendingRhythm: SpendingRhythmResult;
  seasonality: SeasonalityResult;
  reimbursementDelays: ReimbursementDelayInsight[];
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function netAmount(tx: Pick<RhythmTransactionInput, 'amount' | 'reimbursedAmount'>): number {
  return roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));
}

/**
 * 1. Rythme de dépense par jour de la semaine & phase du cycle (J1–J10).
 */
export function computeSpendingRhythm(
  transactions: RhythmTransactionInput[],
  periods: RhythmPeriodInput[]
): SpendingRhythmResult {
  const periodMap = new Map(periods.map((p) => [p.id, p]));

  const dayTotals = new Map<number, { sum: number; count: number }>();
  let globalSum = 0;
  let globalCount = 0;

  // Par enveloppe normalisée et par période : part J1-J10
  const envCycleMap = new Map<
    string,
    { displayName: string; byPeriod: Map<string, { early: number; total: number }> }
  >();

  for (const tx of transactions) {
    const amount = netAmount(tx);
    if (amount <= 0) continue;

    const dow = tx.date.getUTCDay();
    const dEntry = dayTotals.get(dow) ?? { sum: 0, count: 0 };
    dEntry.sum += amount;
    dEntry.count += 1;
    dayTotals.set(dow, dEntry);

    globalSum += amount;
    globalCount += 1;

    const period = periodMap.get(tx.periodId);
    if (period && tx.envelopeName) {
      const envKey = normalizeLabel(tx.envelopeName);
      if (envKey.length >= 2) {
        let envEntry = envCycleMap.get(envKey);
        if (!envEntry) {
          envEntry = { displayName: tx.envelopeName, byPeriod: new Map() };
          envCycleMap.set(envKey, envEntry);
        }
        const cycle = envEntry.byPeriod.get(tx.periodId) ?? { early: 0, total: 0 };
        cycle.total += amount;
        const elapsedDays = Math.floor((tx.date.getTime() - period.startDate.getTime()) / DAY_MS) + 1;
        if (elapsedDays >= 1 && elapsedDays <= 10) {
          cycle.early += amount;
        }
        envEntry.byPeriod.set(tx.periodId, cycle);
      }
    }
  }

  const peakDays: PeakDayInsight[] = [];
  if (globalCount > 0) {
    const overallAvg = globalSum / globalCount;
    for (const [dow, stats] of dayTotals.entries()) {
      if (stats.count < 4) continue;
      const dayAvg = stats.sum / stats.count;
      const ratio = overallAvg > 0 ? dayAvg / overallAvg : 0;
      if (ratio >= 1.6) {
        peakDays.push({
          dayOfWeek: dow,
          dayName: DAY_NAMES_FR[dow] ?? '',
          averageAmount: roundCurrency(dayAvg),
          ratioToAverage: Math.round(ratio * 10) / 10,
          transactionCount: stats.count
        });
      }
    }
    peakDays.sort((a, b) => b.ratioToAverage - a.ratioToAverage);
  }

  const frontLoadedEnvelopes: FrontLoadedEnvelopeInsight[] = [];
  for (const envEntry of envCycleMap.values()) {
    const shares: number[] = [];
    for (const cycle of envEntry.byPeriod.values()) {
      if (cycle.total <= 0) continue;
      const share = cycle.early / cycle.total;
      if (share >= 0.45) {
        shares.push(share);
      }
    }
    if (shares.length >= 2) {
      const avgShare = shares.reduce((s, v) => s + v, 0) / shares.length;
      frontLoadedEnvelopes.push({
        envelopeName: envEntry.displayName,
        earlySharePercent: Math.round(avgShare * 100),
        cyclesObserved: shares.length
      });
    }
  }
  frontLoadedEnvelopes.sort((a, b) => b.earlySharePercent - a.earlySharePercent);

  return { peakDays, frontLoadedEnvelopes };
}

/**
 * 2. Saisonnalité multi-mois & mensualité de lissage (sinking fund).
 */
export function computeSeasonalityAndSinkingFund(
  monthlyTotals: MonthlyTotalInput[]
): SeasonalityResult {
  const valid = monthlyTotals.filter((m) => m.totalSpent > 0);
  if (valid.length < 6) {
    return {
      hasEnoughHistory: false,
      monthsAnalyzed: valid.length,
      baselineMonthly: 0,
      peakMonths: [],
      suggestedMonthlySinkingFund: 0,
      annualSurplusTotal: 0
    };
  }

  const baselineMonthly = roundCurrency(median(valid.map((m) => m.totalSpent)));
  if (baselineMonthly <= 0) {
    return {
      hasEnoughHistory: false,
      monthsAnalyzed: valid.length,
      baselineMonthly: 0,
      peakMonths: [],
      suggestedMonthlySinkingFund: 0,
      annualSurplusTotal: 0
    };
  }

  const peakMonths: SeasonalPeakMonth[] = [];
  for (const m of valid) {
    const index = m.totalSpent / baselineMonthly;
    const surplus = roundCurrency(m.totalSpent - baselineMonthly);
    if (index >= 1.2 && surplus >= 80) {
      peakMonths.push({
        year: m.year,
        month: m.month,
        totalSpent: roundCurrency(m.totalSpent),
        baselineAmount: baselineMonthly,
        surplusAmount: surplus,
        seasonalIndex: Math.round(index * 100) / 100
      });
    }
  }

  const annualSurplusTotal = roundCurrency(
    peakMonths.reduce((sum, p) => sum + p.surplusAmount, 0)
  );
  const suggestedMonthlySinkingFund =
    peakMonths.length > 0 ? roundCurrency(annualSurplusTotal / 12) : 0;

  return {
    hasEnoughHistory: true,
    monthsAnalyzed: valid.length,
    baselineMonthly,
    peakMonths: peakMonths.sort((a, b) => b.surplusAmount - a.surplusAmount),
    suggestedMonthlySinkingFund,
    annualSurplusTotal
  };
}

/**
 * 3. Délai moyen & médian de remboursement par organisme / contact.
 */
export function computeReimbursementDelays(
  reimbursedTransactions: ReimbursementDelayInput[],
  minCount = 2
): ReimbursementDelayInsight[] {
  const grouped = new Map<string, { label: string; delays: number[] }>();

  for (const tx of reimbursedTransactions) {
    const label = tx.reimbursementFrom.trim();
    const key = normalizeLabel(label);
    if (key.length < 2) continue;

    const rawDays = (tx.reimbursedAt.getTime() - tx.expenseDate.getTime()) / DAY_MS;
    const delayDays = Math.max(0, Math.round(rawDays));

    const entry = grouped.get(key) ?? { label, delays: [] };
    entry.delays.push(delayDays);
    grouped.set(key, entry);
  }

  const insights: ReimbursementDelayInsight[] = [];
  for (const [key, entry] of grouped.entries()) {
    if (entry.delays.length < minCount) continue;
    const avg = entry.delays.reduce((s, v) => s + v, 0) / entry.delays.length;
    insights.push({
      sourceKey: key,
      sourceLabel: entry.label,
      count: entry.delays.length,
      averageDays: Math.round(avg),
      medianDays: Math.round(median(entry.delays))
    });
  }

  return insights.sort((a, b) => b.averageDays - a.averageDays);
}

export async function getBehavioralInsightsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
}): Promise<BehavioralInsightsResult> {
  const { budgetId, periodId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const budgetObjId = new Types.ObjectId(budgetId);
  const anchorPeriod = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: budgetObjId
  })
    .select('endDate')
    .lean();

  const periods = await BudgetPeriodModel.find({
    budgetId: budgetObjId,
    ...(anchorPeriod ? { endDate: { $lte: anchorPeriod.endDate } } : {})
  })
    .sort({ endDate: -1 })
    .limit(12)
    .select('_id year month startDate endDate')
    .lean();

  if (periods.length === 0) {
    return {
      spendingRhythm: { peakDays: [], frontLoadedEnvelopes: [] },
      seasonality: computeSeasonalityAndSinkingFund([]),
      reimbursementDelays: []
    };
  }

  const periodIds = periods.map((p) => p._id);
  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: 'variable_envelope'
  })
    .select('_id name')
    .lean();

  const envelopeNameMap = new Map(envelopes.map((e) => [e._id.toString(), e.name]));
  const variableEnvIds = new Set(envelopes.map((e) => e._id.toString()));

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: periodIds },
    type: 'expense'
  })
    .select(
      '_id budgetPeriodId envelopeId amount reimbursedAmount reimbursedAt date reimbursementStatus reimbursementFrom updatedAt'
    )
    .lean();

  const rhythmTxs: RhythmTransactionInput[] = [];
  const totalByPeriod = new Map<string, number>();
  const reimbursedInputs: ReimbursementDelayInput[] = [];

  for (const tx of transactions) {
    const envId = tx.envelopeId.toString();
    const pId = tx.budgetPeriodId.toString();
    const net = roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));

    if (variableEnvIds.has(envId)) {
      rhythmTxs.push({
        id: tx._id.toString(),
        amount: tx.amount,
        reimbursedAmount: tx.reimbursedAmount ?? 0,
        date: new Date(tx.date),
        envelopeName: envelopeNameMap.get(envId) ?? '',
        periodId: pId
      });
      totalByPeriod.set(pId, roundCurrency((totalByPeriod.get(pId) ?? 0) + net));
    }

    if (
      (tx.reimbursementStatus === 'reimbursed' || tx.reimbursementStatus === 'partial') &&
      tx.reimbursementFrom
    ) {
      reimbursedInputs.push({
        reimbursementFrom: tx.reimbursementFrom,
        expenseDate: new Date(tx.date),
        reimbursedAt: new Date(tx.reimbursedAt ?? tx.updatedAt ?? tx.date)
      });
    }
  }

  const rhythmPeriods: RhythmPeriodInput[] = periods.slice(0, 6).map((p) => ({
    id: p._id.toString(),
    startDate: new Date(p.startDate),
    endDate: new Date(p.endDate)
  }));

  const recentPeriodIds = new Set(rhythmPeriods.map((p) => p.id));
  const recentTxs = rhythmTxs.filter((tx) => recentPeriodIds.has(tx.periodId));

  const monthlyTotals: MonthlyTotalInput[] = periods.map((p) => ({
    year: p.year,
    month: p.month,
    totalSpent: totalByPeriod.get(p._id.toString()) ?? 0
  }));

  return {
    spendingRhythm: computeSpendingRhythm(recentTxs, rhythmPeriods),
    seasonality: computeSeasonalityAndSinkingFund(monthlyTotals),
    reimbursementDelays: computeReimbursementDelays(reimbursedInputs)
  };
}
