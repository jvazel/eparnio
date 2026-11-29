import { QueryClient } from '@tanstack/react-query';
import { describe, expect, it, vi } from 'vitest';
import { roundCurrency, sumCurrency } from '../utils/currency';
import { invalidateBudgetCaches } from '../utils/queryInvalidation';

describe('Fiabilité technique : arrondi monétaire & invalidation centralisée (Étape 84)', () => {
  it('arrondit correctement les cas limites flottants et protège contre NaN/Infinity', () => {
    expect(roundCurrency(0.1 + 0.2)).toBe(0.3);
    expect(roundCurrency(1.005)).toBe(1.01);
    expect(roundCurrency(-12.345)).toBe(-12.34);
    expect(roundCurrency(Number.NaN)).toBe(0);
    expect(roundCurrency(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it('additionne proprement un tableau de montants avec sumCurrency', () => {
    expect(sumCurrency([0.1, 0.2, 19.99, Number.NaN])).toBe(20.29);
    expect(sumCurrency([])).toBe(0);
  });

  it('invalide exactement les clés attendues pour chaque scope', async () => {
    const qc = new QueryClient();
    const spy = vi.spyOn(qc, 'invalidateQueries').mockResolvedValue();

    await invalidateBudgetCaches(qc, 'goals');
    const goalKeys = spy.mock.calls.map((call) => (call[0]?.queryKey as string[])[0]);
    expect(goalKeys).toEqual(['goals', 'period', 'analytics', 'net-worth']);

    spy.mockClear();
    await invalidateBudgetCaches(qc, 'period');
    const periodKeys = spy.mock.calls.map((call) => (call[0]?.queryKey as string[])[0]);
    expect(periodKeys).toContain('envelopes');
    expect(periodKeys).toContain('transactions');
    expect(periodKeys).toContain('analytics');
  });
});
