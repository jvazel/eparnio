import { describe, expect, it } from 'vitest';
import {
  computeRunway,
  computeSafePurchaseCapacity
} from '../services/resilience.service';

describe('resilience.service', () => {
  it('gère monthlyMinimalCost === 0 sans division par zéro', () => {
    const res = computeRunway({
      liquidSavings: 1500,
      monthlyFixed: 0,
      essentialVariablesMonthly: 0
    });
    expect(res.runwayMonths).toBe(0);
    expect(res.tier).toBe('serene');
    expect(res.amountToNextTarget).toBe(0);
  });

  it('classe correctement les 4 paliers de Runway', () => {
    expect(
      computeRunway({ liquidSavings: 500, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('critical');
    expect(
      computeRunway({ liquidSavings: 2000, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('fragile');
    expect(
      computeRunway({ liquidSavings: 4500, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('solid');
    expect(
      computeRunway({ liquidSavings: 7000, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('serene');
  });

  it('calcule amountToNextTarget correctement', () => {
    const res = computeRunway({
      liquidSavings: 2000,
      monthlyFixed: 800,
      essentialVariablesMonthly: 200
    });
    expect(res.nextTargetMonths).toBe(3);
    expect(res.amountToNextTarget).toBe(1000);
  });

  it('retourne les 3 verdicts d’achat (ok, tight, risk)', () => {
    const base = {
      currentBalance: 500,
      remainingFixed: 200,
      remainingVariableProjected: 150,
      expectedReimbursementsBeforeEnd: 50,
      flexibleRemaining: 100
    };
    // safeMargin = 500 - 200 - 150 + 50 = 200
    expect(computeSafePurchaseCapacity({ ...base, amount: 120 }).verdict).toBe('ok');
    expect(computeSafePurchaseCapacity({ ...base, amount: 250 }).verdict).toBe('tight');
    expect(computeSafePurchaseCapacity({ ...base, amount: 400 }).verdict).toBe('risk');
  });
});
