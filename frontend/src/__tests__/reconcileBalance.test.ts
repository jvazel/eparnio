import { beforeEach, describe, expect, it } from 'vitest';
import {
  computeReconciliationGap,
  findReconciliationMatches,
  isRecentlyReconciled,
  loadReconciliationState,
  saveReconciliationState,
  type ReconcileTransactionItem,
  type ReconcileUnpaidItem
} from '../utils/reconcileBalance';

describe('reconcileBalance (Étape 180)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('computes exact reconciliation gap with and without opening balance', () => {
    expect(computeReconciliationGap(1250, 1250)).toBe(0);
    expect(computeReconciliationGap(1235.5, 1250)).toBe(-14.5);
    expect(computeReconciliationGap(1264.5, 1250)).toBe(14.5);
    expect(computeReconciliationGap(1750, 1250, 500)).toBe(0);
    expect(computeReconciliationGap(1735.5, 1250, 500)).toBe(-14.5);
  });

  it('finds exact unpaid fixed charge match when bank balance is lower than estimated', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', icon: '🎵', pillar: 'fixed_charge', amount: 14.5 },
      { id: 'f2', name: 'Internet', icon: '📶', pillar: 'fixed_charge', amount: 39.99 },
      { id: 'i1', name: 'Salaire', icon: '💵', pillar: 'income', amount: 2400 }
    ];

    const matches = findReconciliationMatches(-14.5, unpaid, []);
    expect(matches).toHaveLength(1);
    expect(matches[0].kind).toBe('unpaid_fixed_charge');
    expect(matches[0].items[0].id).toBe('f1');
    expect(matches[0].totalAmount).toBe(14.5);
  });

  it('finds pair of 2 unpaid fixed charges summing to the negative gap', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', pillar: 'fixed_charge', amount: 10.99 },
      { id: 'f2', name: 'Cloud', pillar: 'fixed_charge', amount: 2.99 },
      { id: 'f3', name: 'Salle sport', pillar: 'fixed_charge', amount: 29.9 }
    ];

    const matches = findReconciliationMatches(-13.98, unpaid, []);
    expect(matches).toHaveLength(1);
    expect(matches[0].kind).toBe('unpaid_pair');
    expect(matches[0].items.map((i) => i.id)).toEqual(['f1', 'f2']);
  });

  it('finds unpaid income and matching recent expense when bank balance is higher than estimated', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'i1', name: 'Prime', pillar: 'income', amount: 50 }
    ];
    const recentTx: ReconcileTransactionItem[] = [
      { id: 't1', label: 'Boulangerie', amount: 50, type: 'expense' },
      { id: 't2', label: 'Virement', amount: 50, type: 'income' }
    ];

    const matches = findReconciliationMatches(50, unpaid, recentTx);
    expect(matches.map((m) => m.kind)).toEqual(['unpaid_income', 'recent_transaction']);
    expect(matches[1].items[0].id).toBe('t1');
  });

  it('returns no matches when gap is zero', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', pillar: 'fixed_charge', amount: 14.5 }
    ];
    expect(findReconciliationMatches(0, unpaid, [])).toEqual([]);
  });

  it('persists openingBalance and lastReconciledAt per periodId', () => {
    expect(loadReconciliationState('p1')).toEqual({
      openingBalance: 0,
      lastReconciledAt: null
    });

    const iso = '2026-12-15T12:00:00.000Z';
    saveReconciliationState('p1', { openingBalance: 350.25, lastReconciledAt: iso });
    expect(loadReconciliationState('p1')).toEqual({
      openingBalance: 350.25,
      lastReconciledAt: iso
    });
    expect(loadReconciliationState('p2')).toEqual({
      openingBalance: 0,
      lastReconciledAt: null
    });
  });

  it('detects recently reconciled timestamps within 7 days', () => {
    const now = new Date('2026-12-15T12:00:00.000Z');
    expect(isRecentlyReconciled('2026-12-14T12:00:00.000Z', now)).toBe(true);
    expect(isRecentlyReconciled('2026-12-01T12:00:00.000Z', now)).toBe(false);
    expect(isRecentlyReconciled(null, now)).toBe(false);
  });
});
