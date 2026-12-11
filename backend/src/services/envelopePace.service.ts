import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface EnvelopePaceComparisonResult {
  hasComparison: boolean;
  dayOffset: number;
  isFullPeriod: boolean;
  currentSpent: number;
  previousSpent: number;
  delta: number;
}

/**
 * Calcule la comparaison de rythme de dépense d'une enveloppe par rapport
 * au mois précédent à la même date du cycle (ou sur le cycle complet si la période est passée).
 */
export async function computeEnvelopePaceComparison(
  period: Pick<IBudgetPeriod, '_id' | 'budgetId' | 'startDate' | 'endDate'>,
  envelope: Pick<IEnvelope, '_id' | 'pillar' | 'name' | 'spentOrPaidAmount' | 'previousEnvelopeId'>,
  now: Date = new Date()
): Promise<EnvelopePaceComparisonResult> {
  const startMs = new Date(period.startDate).getTime();
  const endMs = new Date(period.endDate).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const isFullPeriod = now.getTime() >= endMs;
  const elapsedDays = Math.floor((now.getTime() - startMs) / DAY_MS) + 1;
  const dayOffset = isFullPeriod ? totalDays : Math.max(1, Math.min(totalDays, elapsedDays));

  const currentSpent = roundCurrency(envelope.spentOrPaidAmount ?? 0);

  // 1. Retrouver l'enveloppe équivalente sur la période précédente
  let prevEnvelope: Pick<IEnvelope, '_id' | 'budgetPeriodId'> | null = null;
  let prevPeriod: Pick<IBudgetPeriod, '_id' | 'startDate' | 'endDate'> | null = null;

  if (envelope.previousEnvelopeId) {
    const linked = await EnvelopeModel.findById(envelope.previousEnvelopeId)
      .select('_id budgetPeriodId')
      .lean();
    if (linked) {
      prevEnvelope = linked;
      prevPeriod = await BudgetPeriodModel.findById(linked.budgetPeriodId)
        .select('_id startDate endDate')
        .lean();
    }
  }

  if (!prevEnvelope || !prevPeriod) {
    prevPeriod = await BudgetPeriodModel.findOne({
      budgetId: period.budgetId,
      endDate: { $lt: period.startDate }
    })
      .sort({ endDate: -1 })
      .select('_id startDate endDate')
      .lean();

    if (prevPeriod) {
      const normalizedName = envelope.name.trim().toLowerCase();
      const candidates = await EnvelopeModel.find({
        budgetPeriodId: prevPeriod._id,
        pillar: envelope.pillar
      })
        .select('_id budgetPeriodId name')
        .lean();

      const matched = candidates.find(
        (candidate) => candidate.name.trim().toLowerCase() === normalizedName
      );
      if (matched) {
        prevEnvelope = matched;
      }
    }
  }

  if (!prevEnvelope || !prevPeriod) {
    return {
      hasComparison: false,
      dayOffset,
      isFullPeriod,
      currentSpent,
      previousSpent: 0,
      delta: 0
    };
  }

  // 2. Calculer les dépenses nettes cumulées de l'enveloppe M-1 jusqu'à la même date du cycle
  const prevStartMs = new Date(prevPeriod.startDate).getTime();
  const prevEndMs = new Date(prevPeriod.endDate).getTime();
  const cutoffDate = isFullPeriod
    ? new Date(prevEndMs)
    : new Date(Math.min(prevEndMs, prevStartMs + dayOffset * DAY_MS));

  const prevTransactions = await TransactionModel.find({
    envelopeId: prevEnvelope._id,
    date: { $lte: cutoffDate }
  })
    .select('amount type reimbursedAmount')
    .lean();

  let prevNetSpent = 0;
  for (const tx of prevTransactions) {
    if (tx.type === 'income') {
      prevNetSpent -= tx.amount;
    } else if (tx.type === 'expense') {
      prevNetSpent += Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0));
    }
  }

  const previousSpent = roundCurrency(prevNetSpent);
  const delta = roundCurrency(currentSpent - previousSpent);

  if (currentSpent === 0 && previousSpent === 0) {
    return {
      hasComparison: false,
      dayOffset,
      isFullPeriod,
      currentSpent,
      previousSpent,
      delta: 0
    };
  }

  return {
    hasComparison: true,
    dayOffset,
    isFullPeriod,
    currentSpent,
    previousSpent,
    delta
  };
}
