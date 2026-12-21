import { describe, expect, it } from 'vitest';
import {
  computeReimbursementDelays,
  computeSeasonalityAndSinkingFund,
  computeSpendingRhythm,
  type RhythmPeriodInput,
  type RhythmTransactionInput
} from '../services/behavioralInsights.service';

describe('behavioralInsights.service', () => {
  it('détecte les jours de pic et les enveloppes front-loaded (J1–J10)', () => {
    const periods: RhythmPeriodInput[] = [
      { id: 'p1', startDate: new Date('2026-10-01'), endDate: new Date('2026-11-01') },
      { id: 'p2', startDate: new Date('2026-11-01'), endDate: new Date('2026-12-01') }
    ];

    const txs: RhythmTransactionInput[] = [
      // 4 samedis à 100€ -> gros pic par rapport aux mardis à 10€
      { id: '1', amount: 100, date: new Date('2026-10-03'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '2', amount: 100, date: new Date('2026-10-10'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '3', amount: 100, date: new Date('2026-11-07'), envelopeName: 'Loisirs', periodId: 'p2' },
      { id: '4', amount: 100, date: new Date('2026-11-14'), envelopeName: 'Loisirs', periodId: 'p2' },
      // Petites dépenses mardi en fin de cycle
      { id: '5', amount: 10, date: new Date('2026-10-20'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '6', amount: 10, date: new Date('2026-10-27'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '7', amount: 10, date: new Date('2026-11-17'), envelopeName: 'Loisirs', periodId: 'p2' },
      { id: '8', amount: 10, date: new Date('2026-11-24'), envelopeName: 'Loisirs', periodId: 'p2' }
    ];

    const rhythm = computeSpendingRhythm(txs, periods);
    expect(rhythm.peakDays.some((d) => d.dayOfWeek === 6 && d.ratioToAverage >= 1.6)).toBe(true);
    expect(rhythm.frontLoadedEnvelopes).toHaveLength(1);
    expect(rhythm.frontLoadedEnvelopes[0].envelopeName).toBe('Loisirs');
    expect(rhythm.frontLoadedEnvelopes[0].earlySharePercent).toBeGreaterThanOrEqual(45);
  });

  it('calcule la saisonnalité et le sinking fund mensuel', () => {
    const monthly = [
      { year: 2026, month: 1, totalSpent: 400 },
      { year: 2026, month: 2, totalSpent: 400 },
      { year: 2026, month: 3, totalSpent: 400 },
      { year: 2026, month: 4, totalSpent: 400 },
      { year: 2026, month: 5, totalSpent: 400 },
      { year: 2026, month: 9, totalSpent: 640 } // +240€ (index 1.6)
    ];

    const res = computeSeasonalityAndSinkingFund(monthly);
    expect(res.hasEnoughHistory).toBe(true);
    expect(res.baselineMonthly).toBe(400);
    expect(res.peakMonths).toHaveLength(1);
    expect(res.annualSurplusTotal).toBe(240);
    expect(res.suggestedMonthlySinkingFund).toBe(20);
  });

  it('retourne hasEnoughHistory=false si moins de 6 mois', () => {
    const res = computeSeasonalityAndSinkingFund([
      { year: 2026, month: 1, totalSpent: 400 },
      { year: 2026, month: 2, totalSpent: 500 }
    ]);
    expect(res.hasEnoughHistory).toBe(false);
    expect(res.suggestedMonthlySinkingFund).toBe(0);
  });

  it('calcule le délai médian de remboursement (min 2 occurrences)', () => {
    const delays = computeReimbursementDelays([
      {
        reimbursementFrom: 'Mutuelle',
        expenseDate: new Date('2026-10-01'),
        reimbursedAt: new Date('2026-10-05')
      },
      {
        reimbursementFrom: 'mutuelle',
        expenseDate: new Date('2026-11-01'),
        reimbursedAt: new Date('2026-11-07')
      },
      {
        reimbursementFrom: 'Ami',
        expenseDate: new Date('2026-11-01'),
        reimbursedAt: new Date('2026-11-15')
      }
    ]);

    expect(delays).toHaveLength(1);
    expect(delays[0].sourceKey).toBe('mutuelle');
    expect(delays[0].medianDays).toBe(5);
    expect(delays[0].count).toBe(2);
  });
});
