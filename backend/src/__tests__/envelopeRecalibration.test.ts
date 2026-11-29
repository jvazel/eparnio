import { describe, expect, it } from 'vitest';
import { computeEnvelopeRecalibrationSuggestions } from '../services/envelopeComparison.service';

describe('Étape 88 — computeEnvelopeRecalibrationSuggestions', () => {
  it('ignore les enveloppes avec moins de 2 mois d’historique ou un écart < 15 % / 15 €', () => {
    const result = computeEnvelopeRecalibrationSuggestions(
      [
        {
          envelopeId: 'e1',
          name: 'Courses',
          icon: '🛒',
          color: '#16A34A',
          currentSpent: 400,
          previousMonthSpent: 410,
          average3mSpent: 410,
          historyMonthsCount: 1,
          deltaVsPrevious: -10,
          deltaVsAverage3m: -10,
          percentVsAverage3m: -2
        },
        {
          envelopeId: 'e2',
          name: 'Sorties',
          icon: '🍿',
          color: '#7C3AED',
          currentSpent: 105,
          previousMonthSpent: 110,
          average3mSpent: 110,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -5,
          percentVsAverage3m: -5
        }
      ],
      [
        { _id: 'e1', allocatedAmount: 300 },
        { _id: 'e2', allocatedAmount: 100 }
      ]
    );

    expect(result).toHaveLength(0);
  });

  it('classe underestimated/overestimated, arrondit à 5 € et limite à 3 suggestions triées', () => {
    const result = computeEnvelopeRecalibrationSuggestions(
      [
        {
          envelopeId: 'e1',
          name: 'Courses',
          icon: '🛒',
          color: '#16A34A',
          currentSpent: 420,
          previousMonthSpent: 410,
          average3mSpent: 412,
          historyMonthsCount: 3,
          deltaVsPrevious: 10,
          deltaVsAverage3m: 8,
          percentVsAverage3m: 2
        },
        {
          envelopeId: 'e2',
          name: 'Shopping',
          icon: '🛍️',
          color: '#EC4899',
          currentSpent: 70,
          previousMonthSpent: 75,
          average3mSpent: 76,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -6,
          percentVsAverage3m: -8
        },
        {
          envelopeId: 'e3',
          name: 'Transports',
          icon: '🚗',
          color: '#06B6D4',
          currentSpent: 160,
          previousMonthSpent: 155,
          average3mSpent: 158,
          historyMonthsCount: 2,
          deltaVsPrevious: 5,
          deltaVsAverage3m: 2,
          percentVsAverage3m: 1
        },
        {
          envelopeId: 'e4',
          name: 'Loisirs',
          icon: '🎮',
          color: '#F59E0B',
          currentSpent: 30,
          previousMonthSpent: 35,
          average3mSpent: 32,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -2,
          percentVsAverage3m: -6
        }
      ],
      [
        { _id: 'e1', allocatedAmount: 300 }, // +110 €
        { _id: 'e2', allocatedAmount: 160 }, // -85 €
        { _id: 'e3', allocatedAmount: 100 }, // +60 €
        { _id: 'e4', allocatedAmount: 80 }   // -50 € (4e, exclue)
      ]
    );

    expect(result).toHaveLength(3);
    expect(result[0].envelopeId).toBe('e1');
    expect(result[0].suggestedAllocated).toBe(410);
    expect(result[0].direction).toBe('underestimated');

    expect(result[1].envelopeId).toBe('e2');
    expect(result[1].suggestedAllocated).toBe(75);
    expect(result[1].direction).toBe('overestimated');

    expect(result[2].envelopeId).toBe('e3');
    expect(result[2].suggestedAllocated).toBe(160);
  });
});
