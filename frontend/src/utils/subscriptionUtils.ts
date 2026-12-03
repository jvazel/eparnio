import type { EnvelopeItem, RecurrenceFrequency } from '../types/budget.types';

const SUBSCRIPTION_KEYWORDS = [
  'netflix',
  'spotify',
  'deezer',
  'disney',
  'amazon prime',
  'prime video',
  'canal',
  'apple tv',
  'apple music',
  'apple one',
  'icloud',
  'youtube',
  'crunchyroll',
  'chatgpt',
  'openai',
  'claude',
  'notion',
  'adobe',
  'microsoft 365',
  'google one',
  'dropbox',
  'nordvpn',
  'proton',
  'basic-fit',
  'basic fit',
  'fitness',
  'salle de sport',
  'gym',
  'free mobile',
  'freebox',
  'orange',
  'sosh',
  'sfr',
  'red by sfr',
  'bouygues',
  'b&you',
  'fibre',
  'box internet',
  'forfait',
  'navigo',
  'playstation',
  'xbox',
  'nintendo',
  'abonnement',
  'subscription'
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Détecte localement si un libellé de dépense fixe correspond probablement à un abonnement.
 */
export function isLikelySubscriptionName(name: string): boolean {
  const normalized = normalizeText(name);
  if (normalized.length < 3) return false;
  return SUBSCRIPTION_KEYWORDS.some((kw) => normalized.includes(kw));
}

const ANNUAL_MULTIPLIERS: Record<RecurrenceFrequency, number> = {
  monthly: 12,
  quarterly: 4,
  semiannual: 2,
  yearly: 1
};

export function computeAnnualizedCost(
  amount: number,
  frequency: RecurrenceFrequency = 'monthly'
): number {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const multiplier = ANNUAL_MULTIPLIERS[frequency] ?? 12;
  return Math.round(safeAmount * multiplier * 100) / 100;
}

export function computeMonthlyEquivalentCost(
  amount: number,
  frequency: RecurrenceFrequency = 'monthly'
): number {
  return Math.round((computeAnnualizedCost(amount, frequency) / 12) * 100) / 100;
}

export interface SubscriptionSummaryItem {
  envelope: EnvelopeItem;
  monthlyCost: number;
  annualCost: number;
}

export interface SubscriptionsSummary {
  items: SubscriptionSummaryItem[];
  count: number;
  totalMonthly: number;
  totalAnnual: number;
  incomeSharePercentage: number;
}

export function summarizeSubscriptions(
  fixedCharges: EnvelopeItem[],
  plannedIncome: number
): SubscriptionsSummary {
  const items: SubscriptionSummaryItem[] = fixedCharges
    .filter((item) => item.pillar === 'fixed_charge' && Boolean(item.isSubscription))
    .map((envelope) => {
      const freq = envelope.recurrenceFrequency ?? 'monthly';
      return {
        envelope,
        monthlyCost: computeMonthlyEquivalentCost(envelope.allocatedAmount, freq),
        annualCost: computeAnnualizedCost(envelope.allocatedAmount, freq)
      };
    })
    .sort((a, b) => b.annualCost - a.annualCost);

  const totalAnnual =
    Math.round(items.reduce((sum, item) => sum + item.annualCost, 0) * 100) / 100;
  const totalMonthly =
    Math.round(items.reduce((sum, item) => sum + item.monthlyCost, 0) * 100) / 100;
  const incomeSharePercentage =
    plannedIncome > 0 ? Math.round((totalMonthly / plannedIncome) * 1000) / 10 : 0;

  return {
    items,
    count: items.length,
    totalMonthly,
    totalAnnual,
    incomeSharePercentage
  };
}
