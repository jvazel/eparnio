export type WhatIfScenarioType = 'one_off' | 'recurring_expense' | 'recurring_income';

export interface WhatIfForecastScenario {
  type: WhatIfScenarioType;
  amount: number;
}

export interface ForecastBasePoint {
  dateKey: string;
  projectedValue: number;
}

export interface SimulatedForecastPoint extends ForecastBasePoint {
  simulatedValue: number;
}

export interface WhatIfForecastResult {
  points: SimulatedForecastPoint[];
  simulatedMinBalance: number;
  simulatedMinBalanceDate: string;
  simulatedEndBalance: number;
  triggersNewOverdraft: boolean;
}

function parseUtcDate(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
}

function monthsElapsed(startDate: Date, currentDate: Date): number {
  const yearDiff = currentDate.getUTCFullYear() - startDate.getUTCFullYear();
  const monthDiff = currentDate.getUTCMonth() - startDate.getUTCMonth();
  const total = yearDiff * 12 + monthDiff;
  if (total <= 0) return 0;
  return currentDate.getUTCDate() >= startDate.getUTCDate() ? total : Math.max(0, total - 1);
}

/**
 * Applique un scénario « Et si… ? » (achat ponctuel, abonnement/crédit mensuel ou revenu mensuel)
 * sur une série de points de trésorerie multi-mois, sans modifier aucune donnée réelle.
 */
export function applyWhatIfToForecast<T extends ForecastBasePoint>(
  points: T[],
  scenario: WhatIfForecastScenario
): WhatIfForecastResult {
  if (points.length === 0 || !Number.isFinite(scenario.amount) || scenario.amount <= 0) {
    const baseMin = points.reduce(
      (acc, pt) => (pt.projectedValue < acc.val ? { val: pt.projectedValue, date: pt.dateKey } : acc),
      { val: points[0]?.projectedValue ?? 0, date: points[0]?.dateKey ?? '' }
    );
    return {
      points: points.map((pt) => ({ ...pt, simulatedValue: pt.projectedValue })),
      simulatedMinBalance: baseMin.val,
      simulatedMinBalanceDate: baseMin.date,
      simulatedEndBalance: points[points.length - 1]?.projectedValue ?? 0,
      triggersNewOverdraft: false,
    };
  }

  const startDate = parseUtcDate(points[0].dateKey);
  const baseMinBalance = Math.min(...points.map((pt) => pt.projectedValue));

  let simulatedMinBalance = Number.POSITIVE_INFINITY;
  let simulatedMinBalanceDate = points[0].dateKey;

  const simulatedPoints: SimulatedForecastPoint[] = points.map((pt, idx) => {
    let delta = 0;
    if (scenario.type === 'one_off') {
      delta = -scenario.amount;
    } else {
      const currentDate = parseUtcDate(pt.dateKey);
      const count = idx === 0 ? 0 : Math.max(1, monthsElapsed(startDate, currentDate) + (idx > 0 && monthsElapsed(startDate, currentDate) === 0 ? 1 : 0));
      const monthsCount = idx === 0 ? 0 : Math.max(1, monthsElapsed(startDate, currentDate) + 1);
      const effectiveMonths = Math.min(count, monthsCount);
      delta =
        scenario.type === 'recurring_expense'
          ? -scenario.amount * effectiveMonths
          : scenario.amount * effectiveMonths;
    }

    const simulatedValue = Math.round((pt.projectedValue + delta) * 100) / 100;
    if (simulatedValue < simulatedMinBalance) {
      simulatedMinBalance = simulatedValue;
      simulatedMinBalanceDate = pt.dateKey;
    }

    return {
      ...pt,
      simulatedValue,
    };
  });

  const simulatedEndBalance = simulatedPoints[simulatedPoints.length - 1]?.simulatedValue ?? 0;

  return {
    points: simulatedPoints,
    simulatedMinBalance,
    simulatedMinBalanceDate,
    simulatedEndBalance,
    triggersNewOverdraft: baseMinBalance >= 0 && simulatedMinBalance < 0,
  };
}
