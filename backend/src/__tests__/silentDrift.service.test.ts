import { describe, expect, it } from 'vitest';
import {
  detectContextualOutliers,
  detectFixedChargePriceDrifts,
  detectLatteEffectClusters,
  levenshteinSimilarity,
  type DriftTransactionInput,
  type FixedChargeHistoryPoint
} from '../services/silentDrift.service';

describe('silentDrift.service', () => {
  it('calcule correctement la similarité de Levenshtein', () => {
    expect(levenshteinSimilarity('boulangerie', 'boulangerie')).toBe(1);
    expect(levenshteinSimilarity('boulangerie', 'boulangere')).toBeGreaterThanOrEqual(0.9);
    expect(levenshteinSimilarity('cafe', 'loyer')).toBeLessThan(0.5);
  });

  it('détecte un cluster Effet Latte avec fautes/variantes et ignore les remboursements', () => {
    const txs: DriftTransactionInput[] = [
      { id: '1', label: 'Boulangerie Paul', amount: 11, date: new Date('2026-11-02'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '2', label: 'Boulangere Gare', amount: 12, date: new Date('2026-11-04'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '3', label: 'Boulangerie Centre', amount: 10, date: new Date('2026-11-06'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '4', label: 'Boulangerie Midi', amount: 12, date: new Date('2026-11-08'), envelopeId: 'e1', envelopeName: 'Courses' },
      // Remboursée intégralement -> ne doit pas compter
      { id: '5', label: 'Boulangerie Pro', amount: 15, reimbursedAmount: 15, date: new Date('2026-11-09'), envelopeId: 'e1', envelopeName: 'Courses' }
    ];

    const clusters = detectLatteEffectClusters(txs);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].count).toBe(4);
    expect(clusters[0].totalAmount).toBe(45);
    expect(clusters[0].projectedAnnual).toBe(540);
  });

  it('détecte une dérive de prix confirmée sur 2 cycles consécutifs', () => {
    const history: FixedChargeHistoryPoint[] = [
      { periodId: 'p1', endDate: new Date('2026-08-01'), envelopeId: 'f1', name: 'Forfait Internet', amount: 29.99, isSubscription: true },
      { periodId: 'p2', endDate: new Date('2026-09-01'), envelopeId: 'f2', name: 'Forfait Internet', amount: 29.99, isSubscription: true },
      { periodId: 'p3', endDate: new Date('2026-10-01'), envelopeId: 'f3', name: 'Forfait Internet', amount: 34.99, isSubscription: true },
      { periodId: 'p4', endDate: new Date('2026-11-01'), envelopeId: 'f4', name: 'Forfait Internet', amount: 34.99, isSubscription: true }
    ];

    const drifts = detectFixedChargePriceDrifts(history);
    expect(drifts).toHaveLength(1);
    expect(drifts[0].baselineAmount).toBe(29.99);
    expect(drifts[0].currentAmount).toBe(34.99);
    expect(drifts[0].delta).toBe(5);
    expect(drifts[0].consecutiveCycles).toBe(2);
    expect(drifts[0].severity).toBe('high');
  });

  it('ignore les charges fixes sans historique suffisant (< 3 cycles)', () => {
    const history: FixedChargeHistoryPoint[] = [
      { periodId: 'p1', endDate: new Date('2026-10-01'), envelopeId: 'f1', name: 'Streaming', amount: 10 },
      { periodId: 'p2', endDate: new Date('2026-11-01'), envelopeId: 'f2', name: 'Streaming', amount: 15 }
    ];
    expect(detectFixedChargePriceDrifts(history)).toHaveLength(0);
  });

  it('détecte un outlier contextuel IQR (y compris fallback quand IQR === 0)', () => {
    const history: DriftTransactionInput[] = [10, 10, 10, 10, 10, 10].map((amount, idx) => ({
      id: `h-${idx}`,
      label: 'Snack',
      amount,
      date: new Date('2026-10-05T12:00:00.000Z'), // lundi (weekday)
      envelopeId: 'e1',
      envelopeName: 'Courses'
    }));

    const current: DriftTransactionInput[] = [
      {
        id: 'c-1',
        label: 'Super U',
        amount: 35,
        date: new Date('2026-11-02T12:00:00.000Z'), // lundi (weekday)
        envelopeId: 'e1',
        envelopeName: 'Courses'
      }
    ];

    const outliers = detectContextualOutliers(current, history);
    expect(outliers).toHaveLength(1);
    expect(outliers[0].transactionId).toBe('c-1');
    expect(outliers[0].context).toBe('weekday');
    expect(outliers[0].ratioToMedian).toBe(3.5);
  });

  it('ne signale pas d’outlier si l’historique contextuel a moins de 6 transactions', () => {
    const history: DriftTransactionInput[] = [10, 12, 11].map((amount, idx) => ({
      id: `h-${idx}`,
      label: 'Snack',
      amount,
      date: new Date('2026-10-05T12:00:00.000Z'),
      envelopeId: 'e1',
      envelopeName: 'Courses'
    }));
    const current: DriftTransactionInput[] = [
      {
        id: 'c-1',
        label: 'Super U',
        amount: 95,
        date: new Date('2026-11-02T12:00:00.000Z'),
        envelopeId: 'e1',
        envelopeName: 'Courses'
      }
    ];
    expect(detectContextualOutliers(current, history)).toHaveLength(0);
  });
});
