import { beforeEach, describe, expect, it } from 'vitest';
import type { EnvelopeItem } from '../types/budget.types';
import {
  ENVELOPE_USAGE_STORAGE_KEY,
  recordEnvelopeUsage,
  sortEnvelopesByUsage
} from '../utils/envelopeUsage';

function makeEnvelope(id: string, name: string, budgetId = 'budget-1'): EnvelopeItem {
  return {
    id,
    budgetId,
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name,
    icon: '🛒',
    color: '#7C3AED',
    allocatedAmount: 200,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    date: '2026-04-01',
    order: 0
  };
}

describe('envelopeUsage — Tri des chips par fréquence d’usage', () => {
  beforeEach(() => {
    window.localStorage.removeItem(ENVELOPE_USAGE_STORAGE_KEY);
  });

  it('préserve l’ordre initial lorsqu’aucun usage n’est enregistré', () => {
    const envelopes = [
      makeEnvelope('e1', 'Courses'),
      makeEnvelope('e2', 'Sorties'),
      makeEnvelope('e3', 'Transport'),
      makeEnvelope('e4', 'Santé'),
      makeEnvelope('e5', 'Loisirs')
    ];

    expect(sortEnvelopesByUsage(envelopes).map((e) => e.id)).toEqual([
      'e1',
      'e2',
      'e3',
      'e4',
      'e5'
    ]);
  });

  it('remonte les 4 enveloppes les plus utilisées en tête (avec départage par récence) et conserve l’ordre du reste', () => {
    const envelopes = [
      makeEnvelope('e1', 'Courses'),
      makeEnvelope('e2', 'Sorties'),
      makeEnvelope('e3', 'Transport'),
      makeEnvelope('e4', 'Santé'),
      makeEnvelope('e5', 'Loisirs'),
      makeEnvelope('e6', 'Restaurants')
    ];

    recordEnvelopeUsage(envelopes[5], 1000); // Restaurants: 1
    recordEnvelopeUsage(envelopes[5], 2000); // Restaurants: 2
    recordEnvelopeUsage(envelopes[5], 3000); // Restaurants: 3
    recordEnvelopeUsage(envelopes[2], 1500); // Transport: 1
    recordEnvelopeUsage(envelopes[2], 2500); // Transport: 2
    recordEnvelopeUsage(envelopes[4], 4000); // Loisirs: 1 (plus récent que Santé)
    recordEnvelopeUsage(envelopes[3], 1200); // Santé: 1
    recordEnvelopeUsage(envelopes[1], 1100); // Sorties: 1 (5e utilisée -> reste après le top 4)

    expect(sortEnvelopesByUsage(envelopes).map((e) => e.name)).toEqual([
      'Restaurants',
      'Transport',
      'Loisirs',
      'Santé',
      'Courses',
      'Sorties'
    ]);
  });

  it('isole les statistiques par budgetId et persiste d’un mois à l’autre via le nom', () => {
    recordEnvelopeUsage(makeEnvelope('old-id', 'Restaurants', 'budget-A'), 1000);
    recordEnvelopeUsage(makeEnvelope('other-id', 'Sorties', 'budget-B'), 2000);

    const nextMonthBudgetA = [
      makeEnvelope('new-1', 'Courses', 'budget-A'),
      makeEnvelope('new-2', 'Restaurants', 'budget-A')
    ];

    expect(sortEnvelopesByUsage(nextMonthBudgetA).map((e) => e.name)).toEqual([
      'Restaurants',
      'Courses'
    ]);
  });
});
