export type GoalDeadlineStatus = 'ahead' | 'on_track' | 'behind' | null;

export interface GoalForecastInput {
  targetAmount: number;
  currentAmount: number;
  monthlySaved: number;
  deadline?: string;
  /** Versements mensuels récents (jusqu'à 3 derniers mois). Fallback sur monthlySaved si absent. */
  recentMonthlyContributions?: number[];
  /** Montant mensuel simulé (curseur). Si défini, remplace le rythme moyen. */
  simulatedMonthlyAmount?: number;
  referenceDate?: Date;
}

export interface GoalForecastResult {
  status: 'reached' | 'projected' | 'no_pace' | 'no_target';
  remainingAmount: number;
  baseMonthlyPace: number;
  effectiveMonthlyPace: number;
  monthsRemaining: number | null;
  estimatedDateLabel: string | null;
  monthsSavedVsBase: number;
  requiredMonthlyForDeadline: number | null;
  deadlineStatus: GoalDeadlineStatus;
}

const MONTH_SHORT_FR = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.'
];

function formatFutureMonth(referenceDate: Date, monthsToAdd: number): string {
  const date = new Date(
    Date.UTC(referenceDate.getUTCFullYear(), referenceDate.getUTCMonth() + monthsToAdd, 1)
  );
  const monthLabel = MONTH_SHORT_FR[date.getUTCMonth()] ?? '';
  return `${monthLabel} ${date.getUTCFullYear()}`;
}

/**
 * Calcule la projection d'atteinte d'un objectif d'épargne (date estimée, effort mensuel
 * requis pour une échéance, et gain de mois en mode simulation).
 */
export function computeGoalForecast(input: GoalForecastInput): GoalForecastResult {
  const ref = input.referenceDate ?? new Date();
  const target = Math.max(0, input.targetAmount);
  const current = Math.max(0, input.currentAmount);

  if (target <= 0) {
    return {
      status: 'no_target',
      remainingAmount: 0,
      baseMonthlyPace: 0,
      effectiveMonthlyPace: 0,
      monthsRemaining: null,
      estimatedDateLabel: null,
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline: null,
      deadlineStatus: null
    };
  }

  const remainingAmount = Math.max(0, Math.round((target - current) * 100) / 100);

  const validRecent = (input.recentMonthlyContributions ?? []).filter((v) => v > 0);
  const baseMonthlyPace =
    validRecent.length > 0
      ? Math.round((validRecent.reduce((sum, v) => sum + v, 0) / validRecent.length) * 100) / 100
      : Math.max(0, Math.round(input.monthlySaved * 100) / 100);

  const effectiveMonthlyPace =
    input.simulatedMonthlyAmount !== undefined
      ? Math.max(0, Math.round(input.simulatedMonthlyAmount * 100) / 100)
      : baseMonthlyPace;

  if (remainingAmount <= 0) {
    return {
      status: 'reached',
      remainingAmount: 0,
      baseMonthlyPace,
      effectiveMonthlyPace,
      monthsRemaining: 0,
      estimatedDateLabel: 'Objectif atteint',
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline: 0,
      deadlineStatus: 'ahead'
    };
  }

  let requiredMonthlyForDeadline: number | null = null;
  let deadlineStatus: GoalDeadlineStatus = null;
  if (input.deadline) {
    const deadlineDate = new Date(input.deadline);
    if (!Number.isNaN(deadlineDate.getTime())) {
      const monthsUntilDeadline = Math.max(
        1,
        (deadlineDate.getUTCFullYear() - ref.getUTCFullYear()) * 12 +
          (deadlineDate.getUTCMonth() - ref.getUTCMonth())
      );
      requiredMonthlyForDeadline = Math.ceil(remainingAmount / monthsUntilDeadline);
      if (effectiveMonthlyPace >= requiredMonthlyForDeadline * 1.1) {
        deadlineStatus = 'ahead';
      } else if (effectiveMonthlyPace >= requiredMonthlyForDeadline) {
        deadlineStatus = 'on_track';
      } else {
        deadlineStatus = 'behind';
      }
    }
  }

  if (effectiveMonthlyPace <= 0) {
    return {
      status: 'no_pace',
      remainingAmount,
      baseMonthlyPace,
      effectiveMonthlyPace: 0,
      monthsRemaining: null,
      estimatedDateLabel: null,
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline,
      deadlineStatus
    };
  }

  const monthsRemaining = Math.ceil(remainingAmount / effectiveMonthlyPace);
  const baseMonthsRemaining =
    baseMonthlyPace > 0 ? Math.ceil(remainingAmount / baseMonthlyPace) : null;
  const monthsSavedVsBase =
    baseMonthsRemaining !== null ? Math.max(0, baseMonthsRemaining - monthsRemaining) : 0;

  return {
    status: 'projected',
    remainingAmount,
    baseMonthlyPace,
    effectiveMonthlyPace,
    monthsRemaining,
    estimatedDateLabel: formatFutureMonth(ref, monthsRemaining),
    monthsSavedVsBase,
    requiredMonthlyForDeadline,
    deadlineStatus
  };
}
