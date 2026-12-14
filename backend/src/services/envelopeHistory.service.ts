import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { roundCurrency } from './zeroBasedBudget.service';

const SHORT_MONTH_LABELS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
];

export interface EnvelopeHistoryPoint {
  year: number;
  month: number;
  label: string;
  allocatedAmount: number;
  spentAmount: number;
  isCurrent: boolean;
}

export interface EnvelopeHistoryResult {
  months: 6 | 12;
  monthsWithData: number;
  averageSpent: number;
  minSpent: number;
  maxSpent: number;
  points: EnvelopeHistoryPoint[];
}

/**
 * Calcule l'historique des dépenses et plafonds d'une enveloppe sur les 6 ou 12 derniers mois
 * (jusqu'à la période courante incluse), en rapprochant par nom normalisé.
 */
export async function computeEnvelopeHistory(
  period: Pick<IBudgetPeriod, '_id' | 'budgetId' | 'startDate' | 'year' | 'month'>,
  envelope: Pick<IEnvelope, '_id' | 'pillar' | 'name' | 'allocatedAmount' | 'spentOrPaidAmount'>,
  months: 6 | 12 = 6
): Promise<EnvelopeHistoryResult> {
  const periods = await BudgetPeriodModel.find({
    budgetId: period.budgetId,
    startDate: { $lte: period.startDate }
  })
    .sort({ startDate: -1 })
    .limit(months)
    .select('_id year month startDate')
    .lean();

  const chronologicalPeriods = [...periods].reverse();
  const periodIds = chronologicalPeriods.map((p) => p._id);

  const envelopesInPeriods = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: envelope.pillar
  })
    .select('_id budgetPeriodId name allocatedAmount spentOrPaidAmount')
    .lean();

  const normalizedName = envelope.name.trim().toLowerCase();
  const currentPeriodIdStr = period._id.toString();
  const currentEnvelopeIdStr = envelope._id.toString();

  const envelopesByPeriod = new Map<string, typeof envelopesInPeriods>();
  for (const candidate of envelopesInPeriods) {
    const key = candidate.budgetPeriodId.toString();
    const list = envelopesByPeriod.get(key) ?? [];
    list.push(candidate);
    envelopesByPeriod.set(key, list);
  }

  const points: EnvelopeHistoryPoint[] = [];
  const spentValues: number[] = [];

  for (const p of chronologicalPeriods) {
    const pIdStr = p._id.toString();
    const isCurrent = pIdStr === currentPeriodIdStr;
    const candidates = envelopesByPeriod.get(pIdStr) ?? [];

    const matched = isCurrent
      ? (candidates.find((c) => c._id.toString() === currentEnvelopeIdStr) ??
        candidates.find((c) => c.name.trim().toLowerCase() === normalizedName))
      : candidates.find((c) => c.name.trim().toLowerCase() === normalizedName);

    if (!matched && !isCurrent) {
      continue;
    }

    const allocatedAmount = roundCurrency(
      matched ? (matched.allocatedAmount ?? 0) : (envelope.allocatedAmount ?? 0)
    );
    const spentAmount = roundCurrency(
      matched ? (matched.spentOrPaidAmount ?? 0) : (envelope.spentOrPaidAmount ?? 0)
    );
    const label = SHORT_MONTH_LABELS[(p.month - 1 + 12) % 12] ?? `${p.month}`;

    points.push({
      year: p.year,
      month: p.month,
      label,
      allocatedAmount,
      spentAmount,
      isCurrent
    });
    spentValues.push(spentAmount);
  }

  const monthsWithData = points.length;
  const sumSpent = spentValues.reduce((acc, v) => acc + v, 0);
  const averageSpent = monthsWithData > 0 ? roundCurrency(sumSpent / monthsWithData) : 0;
  const minSpent = monthsWithData > 0 ? roundCurrency(Math.min(...spentValues)) : 0;
  const maxSpent = monthsWithData > 0 ? roundCurrency(Math.max(...spentValues)) : 0;

  return {
    months,
    monthsWithData,
    averageSpent,
    minSpent,
    maxSpent,
    points
  };
}
