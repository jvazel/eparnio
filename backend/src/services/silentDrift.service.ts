import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { normalizeLabel } from './smartCategorizer.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface DriftTransactionInput {
  id: string;
  label: string;
  amount: number;
  reimbursedAmount?: number;
  date: Date;
  envelopeId: string;
  envelopeName: string;
}

export interface FixedChargeHistoryPoint {
  periodId: string;
  endDate: Date;
  envelopeId: string;
  name: string;
  amount: number;
  isSubscription?: boolean;
}

export interface LatteEffectCluster {
  clusterKey: string;
  displayLabel: string;
  count: number;
  averageAmount: number;
  totalAmount: number;
  projectedAnnual: number;
  sampleLabels: string[];
}

export interface FixedChargePriceDrift {
  envelopeId: string;
  name: string;
  baselineAmount: number;
  currentAmount: number;
  delta: number;
  deltaPercent: number;
  consecutiveCycles: number;
  annualImpact: number;
  severity: 'medium' | 'high';
}

export interface ContextualOutlier {
  transactionId: string;
  label: string;
  amount: number;
  envelopeId: string;
  envelopeName: string;
  context: 'weekday' | 'weekend';
  typicalRange: { q1: number; q3: number };
  ratioToMedian: number;
  reason: string;
}

export interface SilentDriftsResult {
  latteClusters: LatteEffectCluster[];
  priceDrifts: FixedChargePriceDrift[];
  contextualOutliers: ContextualOutlier[];
}

function netExpenseAmount(tx: Pick<DriftTransactionInput, 'amount' | 'reimbursedAmount'>): number {
  return roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));
}

function getDayContext(date: Date): 'weekday' | 'weekend' {
  const day = date.getUTCDay();
  return day === 0 || day === 6 ? 'weekend' : 'weekday';
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

/**
 * Similarité normalisée de Levenshtein (0..1).
 */
export function levenshteinSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  if (!a.length || !b.length) return 0;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }

  const maxLen = Math.max(a.length, b.length);
  return 1 - prev[b.length] / maxLen;
}

/**
 * A. Détection de micro-dépenses cumulées (« Effet Latte »).
 */
export function detectLatteEffectClusters(
  transactions: DriftTransactionInput[],
  options?: {
    maxUnitAmount?: number;
    minCount?: number;
    minTotalAmount?: number;
    similarityThreshold?: number;
  }
): LatteEffectCluster[] {
  const maxUnitAmount = options?.maxUnitAmount ?? 20;
  const minCount = options?.minCount ?? 4;
  const minTotalAmount = options?.minTotalAmount ?? 40;
  const similarityThreshold = options?.similarityThreshold ?? 0.78;

  const clusters: Array<{
    key: string;
    firstWord: string;
    displayLabel: string;
    amounts: number[];
    sampleLabels: Set<string>;
  }> = [];

  for (const tx of transactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0 || net > maxUnitAmount) continue;

    const normalized = normalizeLabel(tx.label);
    if (normalized.length < 3) continue;

    const firstWord = normalized.split(' ')[0] ?? normalized;
    if (firstWord.length < 3) continue;

    let target = clusters.find(
      (c) =>
        c.key === normalized ||
        c.firstWord === firstWord ||
        levenshteinSimilarity(c.key, normalized) >= similarityThreshold ||
        levenshteinSimilarity(c.firstWord, firstWord) >= similarityThreshold
    );

    if (!target) {
      target = {
        key: normalized,
        firstWord,
        displayLabel: tx.label.trim().slice(0, 32),
        amounts: [],
        sampleLabels: new Set<string>()
      };
      clusters.push(target);
    }

    target.amounts.push(net);
    if (target.sampleLabels.size < 3) {
      target.sampleLabels.add(tx.label.trim());
    }
  }

  return clusters
    .map((c) => {
      const count = c.amounts.length;
      const totalAmount = roundCurrency(c.amounts.reduce((sum, v) => sum + v, 0));
      const averageAmount = count > 0 ? roundCurrency(totalAmount / count) : 0;
      return {
        clusterKey: c.firstWord,
        displayLabel: c.displayLabel,
        count,
        averageAmount,
        totalAmount,
        projectedAnnual: roundCurrency(totalAmount * 12),
        sampleLabels: Array.from(c.sampleLabels)
      };
    })
    .filter((c) => c.count >= minCount && c.totalAmount >= minTotalAmount)
    .sort((a, b) => b.totalAmount - a.totalAmount);
}

/**
 * B. Détection de dérive de prix sur abonnements et charges fixes.
 */
export function detectFixedChargePriceDrifts(
  periodsHistory: FixedChargeHistoryPoint[],
  options?: {
    minDeltaAmount?: number;
    minDeltaPercent?: number;
  }
): FixedChargePriceDrift[] {
  const minDeltaAmount = options?.minDeltaAmount ?? 1.5;
  const minDeltaPercent = options?.minDeltaPercent ?? 0.03;

  const grouped = new Map<string, FixedChargeHistoryPoint[]>();

  for (const item of periodsHistory) {
    const key = normalizeLabel(item.name);
    if (key.length < 2) continue;
    const list = grouped.get(key) ?? [];
    list.push(item);
    grouped.set(key, list);
  }

  const drifts: FixedChargePriceDrift[] = [];

  for (const items of grouped.values()) {
    // Besoin d'au moins 1 cycle courant + 2 cycles antérieurs
    if (items.length < 3) continue;

    // Tri chronologique décroissant (le plus récent en premier)
    const sorted = [...items].sort((a, b) => b.endDate.getTime() - a.endDate.getTime());
    const current = sorted[0];
    const baselineSlice = sorted.slice(1, 5).map((i) => i.amount);
    const baselineAmount = roundCurrency(median(baselineSlice));

    if (baselineAmount <= 0) continue;

    const delta = roundCurrency(current.amount - baselineAmount);
    const deltaRatio = delta / baselineAmount;

    if (delta < minDeltaAmount || deltaRatio < minDeltaPercent) continue;

    let consecutiveCycles = 0;
    for (const entry of sorted) {
      if (entry.amount - baselineAmount >= minDeltaAmount) {
        consecutiveCycles += 1;
      } else {
        break;
      }
    }

    drifts.push({
      envelopeId: current.envelopeId,
      name: current.name,
      baselineAmount,
      currentAmount: roundCurrency(current.amount),
      delta,
      deltaPercent: roundCurrency(deltaRatio * 100),
      consecutiveCycles,
      annualImpact: roundCurrency(delta * 12),
      severity: consecutiveCycles >= 2 ? 'high' : 'medium'
    });
  }

  return drifts.sort((a, b) => b.delta - a.delta);
}

/**
 * C. Détection d'outliers contextuels (IQR par enveloppe et semaine/week-end).
 */
export function detectContextualOutliers(
  currentTransactions: DriftTransactionInput[],
  historyTransactions: DriftTransactionInput[],
  options?: {
    minHistoryCount?: number;
  }
): ContextualOutlier[] {
  const minHistoryCount = options?.minHistoryCount ?? 6;

  const historyGroups = new Map<string, number[]>();

  for (const tx of historyTransactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0) continue;
    const context = getDayContext(tx.date);
    const key = `${normalizeLabel(tx.envelopeName)}::${context}`;
    const list = historyGroups.get(key) ?? [];
    list.push(net);
    historyGroups.set(key, list);
  }

  const outliers: ContextualOutlier[] = [];

  for (const tx of currentTransactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0) continue;

    const context = getDayContext(tx.date);
    const key = `${normalizeLabel(tx.envelopeName)}::${context}`;
    const group = historyGroups.get(key);
    if (!group || group.length < minHistoryCount) continue;

    const sorted = [...group].sort((a, b) => a - b);
    const q1 = roundCurrency(percentile(sorted, 0.25));
    const q3 = roundCurrency(percentile(sorted, 0.75));
    const iqr = roundCurrency(q3 - q1);
    const med = roundCurrency(median(sorted));
    if (med <= 0) continue;

    const upperFence =
      iqr > 0 ? roundCurrency(q3 + 1.5 * iqr) : roundCurrency(med * 1.8);

    if (net <= upperFence) continue;

    const ratioToMedian = roundCurrency(net / med);
    const contextLabel = context === 'weekend' ? 'le week-end' : 'en semaine';

    outliers.push({
      transactionId: tx.id,
      label: tx.label,
      amount: net,
      envelopeId: tx.envelopeId,
      envelopeName: tx.envelopeName,
      context,
      typicalRange: { q1, q3 },
      ratioToMedian,
      reason: `${ratioToMedian}× supérieur à vos dépenses habituelles ${contextLabel}`
    });
  }

  return outliers.sort((a, b) => b.ratioToMedian - a.ratioToMedian);
}

/**
 * Agrège les 3 analyses de dérive silencieuse pour une période donnée d'un budget.
 */
export async function computeSilentDriftsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
}): Promise<SilentDriftsResult> {
  const { budgetId, periodId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const period = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: new Types.ObjectId(budgetId)
  })
    .select('_id startDate endDate')
    .lean();

  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  const pastPeriods = await BudgetPeriodModel.find({
    budgetId: new Types.ObjectId(budgetId),
    endDate: { $lt: period.startDate }
  })
    .sort({ endDate: -1 })
    .limit(6)
    .select('_id endDate')
    .lean();

  const allPeriodIds = [period._id, ...pastPeriods.map((p) => p._id)];
  const periodEndMap = new Map<string, Date>([
    [period._id.toString(), new Date(period.endDate)],
    ...pastPeriods.map((p) => [p._id.toString(), new Date(p.endDate)] as const)
  ]);

  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: allPeriodIds }
  })
    .select('_id budgetPeriodId name pillar allocatedAmount isSubscription')
    .lean();

  const envelopeNameMap = new Map<string, string>();
  const fixedChargeHistory: FixedChargeHistoryPoint[] = [];

  for (const env of envelopes) {
    const envId = env._id.toString();
    const pId = env.budgetPeriodId.toString();
    envelopeNameMap.set(envId, env.name);

    if (env.pillar === 'fixed_charge' || env.isSubscription) {
      fixedChargeHistory.push({
        periodId: pId,
        endDate: periodEndMap.get(pId) ?? new Date(period.endDate),
        envelopeId: envId,
        name: env.name,
        amount: env.allocatedAmount ?? 0,
        isSubscription: env.isSubscription
      });
    }
  }

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: allPeriodIds },
    type: 'expense'
  })
    .select('_id budgetPeriodId envelopeId label amount reimbursedAmount date')
    .lean();

  const currentTransactions: DriftTransactionInput[] = [];
  const historyTransactions: DriftTransactionInput[] = [];

  for (const tx of transactions) {
    const envId = tx.envelopeId.toString();
    const mapped: DriftTransactionInput = {
      id: tx._id.toString(),
      label: tx.label,
      amount: tx.amount,
      reimbursedAmount: tx.reimbursedAmount ?? 0,
      date: new Date(tx.date),
      envelopeId: envId,
      envelopeName: envelopeNameMap.get(envId) ?? ''
    };
    if (tx.budgetPeriodId.toString() === period._id.toString()) {
      currentTransactions.push(mapped);
    } else {
      historyTransactions.push(mapped);
    }
  }

  return {
    latteClusters: detectLatteEffectClusters(currentTransactions),
    priceDrifts: detectFixedChargePriceDrifts(fixedChargeHistory),
    contextualOutliers: detectContextualOutliers(currentTransactions, historyTransactions)
  };
}
