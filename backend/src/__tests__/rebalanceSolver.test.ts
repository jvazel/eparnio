import { describe, expect, it } from 'vitest';
import {
  computeRebalanceSuggestion,
  type RebalanceCandidateInput
} from '../services/rebalanceSolver.service';

const PERIOD_START = new Date('2026-11-01T00:00:00.000Z');
const PERIOD_END = new Date('2026-12-01T00:00:00.000Z');

describe('computeRebalanceSuggestion', () => {
  it('retourne un déficit nul et aucune suggestion si l’enveloppe n’est pas dépassée', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Restaurants',
      pillar: 'variable_envelope',
      allocatedAmount: 100,
      spentOrPaidAmount: 80
    };

    const result = computeRebalanceSuggestion({
      target,
      envelopes: [target],
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(0);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(0);
  });

  it('couvre le déficit en passe 1 avec safeSurplus en excluant fixed_charge et savings', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Restaurants',
      pillar: 'variable_envelope',
      allocatedAmount: 100,
      spentOrPaidAmount: 140
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'fixed',
        name: 'Loyer',
        pillar: 'fixed_charge',
        allocatedAmount: 800,
        spentOrPaidAmount: 0
      },
      {
        id: 'savings',
        name: 'Livret A',
        pillar: 'savings',
        allocatedAmount: 300,
        spentOrPaidAmount: 0
      },
      {
        id: 'loisirs',
        name: 'Loisirs',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 30,
        allocationCategory: 'wants'
      },
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 400,
        spentOrPaidAmount: 200,
        allocationCategory: 'needs'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(40);
    expect(result.coveredAmount).toBe(40);
    expect(result.uncoveredAmount).toBe(0);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(1);
    expect(result.suggestions[0].sourceEnvelopeId).toBe('loisirs');
    expect(result.suggestions[0].tier).toBe('safe');
    expect(result.suggestions[0].amount).toBe(40);
  });

  it('bascule en passe 2 (watch) lorsque safeSurplus est insuffisant', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Imprévus',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 130
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 300,
        spentOrPaidAmount: 200,
        allocationCategory: 'needs'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(80);
    expect(result.coveredAmount).toBe(80);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(1);
    expect(result.suggestions[0].tier).toBe('watch');
    expect(result.suggestions[0].amount).toBe(80);
  });

  it('gère le début de cycle (elapsedDays < 3) sans pic de vélocité artificiel', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Sorties',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 70
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'shopping',
        name: 'Shopping',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 20,
        allocationCategory: 'wants'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-01T10:00:00.000Z')
    });

    expect(result.elapsedDays).toBe(1);
    expect(result.deficitAmount).toBe(20);
    expect(result.coveredAmount).toBe(20);
    expect(result.suggestions[0].tier).toBe('safe');
  });

  it('retourne uncoveredAmount si aucune enveloppe n’a de reste disponible', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Sorties',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 90
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 220
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(40);
    expect(result.coveredAmount).toBe(0);
    expect(result.uncoveredAmount).toBe(40);
    expect(result.isFullyCovered).toBe(false);
    expect(result.suggestions).toHaveLength(0);
  });
});
