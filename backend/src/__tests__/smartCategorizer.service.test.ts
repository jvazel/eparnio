import { describe, expect, it } from 'vitest';
import {
  detectRecurringRuleSuggestions,
  normalizeLabel,
  predictEnvelopeWithNaiveBayes,
  type TrainingSample
} from '../services/smartCategorizer.service';

const baseSamples: TrainingSample[] = [
  {
    label: 'Carrefour Market #124',
    amount: 42.5,
    date: new Date('2026-11-03T10:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'Carrefour City',
    amount: 18.2,
    date: new Date('2026-11-06T12:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'Leclerc Drive',
    amount: 65.0,
    date: new Date('2026-11-10T18:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'SNCF TGV Paris',
    amount: 55.0,
    date: new Date('2026-11-04T08:00:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  },
  {
    label: 'Uber Trip',
    amount: 19.0,
    date: new Date('2026-11-08T22:00:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  },
  {
    label: 'SNCF Billet',
    amount: 32.0,
    date: new Date('2026-11-12T07:30:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  }
];

describe('smartCategorizer.service', () => {
  it('normalise les libellés (accents, casse, ponctuation, chiffres isolés)', () => {
    expect(normalizeLabel('CARREFOUR MARKET #124 — École')).toBe('carrefour market ecole');
  });

  it('prédit la bonne enveloppe via Naïve Bayes sur un libellé connu', () => {
    const prediction = predictEnvelopeWithNaiveBayes(
      { label: 'CARREFOUR MARKET', amount: 45, date: '2026-11-16' },
      baseSamples
    );

    expect(prediction).not.toBeNull();
    expect(prediction?.envelopeId).toBe('env-courses');
    expect(prediction?.source).toBe('naive_bayes');
    expect(prediction?.confidence).toBeGreaterThanOrEqual(0.65);
  });

  it('retourne null si la confiance est insuffisante (anti-faux-positif)', () => {
    const prediction = predictEnvelopeWithNaiveBayes(
      { label: 'libelle inconnu xyz', amount: 25, date: '2026-11-15' },
      baseSamples
    );

    expect(prediction).toBeNull();
  });

  it('détecte les motifs répétés sans règle PayeeRule existante', () => {
    const samples: TrainingSample[] = [
      ...baseSamples,
      {
        label: 'Boulangerie Paul',
        amount: 4.5,
        date: new Date('2026-11-02T08:00:00.000Z'),
        envelopeId: 'env-courses',
        envelopeName: 'Courses'
      },
      {
        label: 'Boulangerie Paul',
        amount: 5.2,
        date: new Date('2026-11-05T08:00:00.000Z'),
        envelopeId: 'env-courses',
        envelopeName: 'Courses'
      }
    ];

    const suggestions = detectRecurringRuleSuggestions(samples, [
      { pattern: 'Carrefour', isActive: true }
    ]);

    expect(suggestions.some((s) => s.pattern.toLowerCase().includes('boulangerie'))).toBe(true);
    expect(suggestions.some((s) => s.pattern.toLowerCase().includes('carrefour'))).toBe(false);
  });
});
