import { describe, expect, it } from 'vitest';
import { buildAnnualTrendScenarios } from '../features/budget/whatIfScenarios';
import type { PeriodPredictionsResult } from '../types/prediction.types';

function makePredictions(
  overrides: Partial<PeriodPredictionsResult> = {}
): PeriodPredictionsResult {
  return {
    periodId: 'p1',
    budgetId: 'b1',
    hasEnoughHistory: true,
    completedMonthsCount: 12,
    confidence: 'high',
    landing: {
      daysElapsed: 15,
      daysTotal: 30,
      daysRemaining: 15,
      unpaidFixedChargesRemaining: 200,
      currentRemainingToLive: 900,
      projectedRemainingToLive: 600,
      atRiskEnvelopesCount: 0,
      envelopes: []
    },
    nextMonthCalibration: [
      {
        envelopeId: 'e1',
        name: 'Courses',
        icon: '🛒',
        color: '#22C55E',
        currentAllocated: 400,
        suggestedAllocated: 480,
        delta: 80,
        monthsUsed: 12,
        seasonalAdjusted: true,
        reasonCode: 'seasonal_match',
        confidence: 'high'
      }
    ],
    incomeRange: {
      hasVariableIncome: false,
      monthsUsed: 12,
      conservative: 2400,
      median: 2500,
      optimistic: 2600,
      plannedFixedCharges: 1100,
      coversFixedCharges: true,
      safetyMargin: 1300
    },
    hiddenRecurring: [],
    ...overrides
  };
}

describe('buildAnnualTrendScenarios', () => {
  it('returns an empty list on cold start (< 2 completed months)', () => {
    expect(buildAnnualTrendScenarios(null, 2500)).toEqual([]);
    expect(
      buildAnnualTrendScenarios(makePredictions({ hasEnoughHistory: false }), 2500)
    ).toEqual([]);
  });

  it('builds income drop, seasonal peak, and savings boost scenarios when history is sufficient', () => {
    const scenarios = buildAnnualTrendScenarios(makePredictions(), 2000);
    expect(scenarios.map((s) => s.id)).toEqual([
      'income-drop-15',
      'seasonal-peak',
      'savings-boost'
    ]);

    expect(scenarios[0].incomeDelta).toBe(-300);
    expect(scenarios[1].expenseDelta).toBe(80);
    expect(scenarios[2].savingsDelta).toBeGreaterThanOrEqual(50);
  });

  it('omits seasonal scenario when no seasonal positive delta is detected', () => {
    const scenarios = buildAnnualTrendScenarios(
      makePredictions({ nextMonthCalibration: [] }),
      2000
    );
    expect(scenarios.map((s) => s.id)).toEqual(['income-drop-15', 'savings-boost']);
  });
});
