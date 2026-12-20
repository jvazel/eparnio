import { describe, expect, it } from 'vitest';
import type { EnvelopeItem } from '../types/budget.types';
import type { PayeeRule } from '../utils/applyPayeeRules';
import {
  normalizeMerchantLabel,
  suggestEnvelope
} from '../utils/smartCategorizer';

function makeEnvelope(id: string, name: string): EnvelopeItem {
  return {
    id,
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name,
    icon: '🛒',
    color: '#7C3AED',
    pillar: 'variable_envelope',
    allocatedAmount: 300,
    spentOrPaidAmount: 0,
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  };
}

const ENVELOPES: EnvelopeItem[] = [
  makeEnvelope('env-courses', 'Courses'),
  makeEnvelope('env-resto', 'Restaurants'),
  makeEnvelope('env-transport', 'Transport'),
  makeEnvelope('env-sante', 'Santé'),
  makeEnvelope('env-custom', 'Miam Perso')
];

describe('normalizeMerchantLabel', () => {
  it('strips accents, dates, numbers, apostrophes, asterisks, and punctuation', () => {
    expect(normalizeMerchantLabel('CB CARREFOUR MARKET 12/05/2026 #42')).toBe(
      'cb carrefour market'
    );
    expect(normalizeMerchantLabel('Boulangerie Été - 75011')).toBe('boulangerie ete');
    expect(normalizeMerchantLabel("UBER*EATS L'ATELIER")).toBe('uber eats l atelier');
  });
});

describe('suggestEnvelope', () => {
  it('prioritizes explicit Payee Rules over history and dictionary', () => {
    const rules: PayeeRule[] = [
      {
        id: 'rule-1',
        budgetId: 'budget-1',
        pattern: 'carrefour',
        matchType: 'contains',
        transactionType: 'expense',
        targetEnvelopeName: 'Restaurants',
        isActive: true,
        addTags: [],
        autoExcludeFromImport: false,
        order: 0
      }
    ];

    const result = suggestEnvelope({
      rawLabel: 'CB CARREFOUR MARKET 12/05',
      envelopes: ENVELOPES,
      rules,
      history: [{ label: 'Carrefour', envelopeId: 'env-transport' }]
    });

    expect(result).toEqual({
      envelopeId: 'env-resto',
      confidence: 1,
      source: 'rule'
    });
  });

  it('uses personal history before dictionary when no rule matches', () => {
    const result = suggestEnvelope({
      rawLabel: 'Chez Luigi 42',
      envelopes: ENVELOPES,
      history: [
        { label: 'Chez Luigi', envelopeId: 'env-custom', type: 'expense' }
      ]
    });

    expect(result).not.toBeNull();
    expect(result?.envelopeId).toBe('env-custom');
    expect(result?.source).toBe('history');
    expect(result?.confidence).toBeGreaterThanOrEqual(0.9);
  });

  it('handles OCR-truncated labels via fuzzy prefix matching', () => {
    const result = suggestEnvelope({
      rawLabel: 'CB CARR 12/05 PARIS',
      envelopes: ENVELOPES
    });

    expect(result).not.toBeNull();
    expect(result?.envelopeId).toBe('env-courses');
    expect(result?.source).toBe('dictionary');
  });

  it('works on cold start with dictionary fallback', () => {
    expect(
      suggestEnvelope({ rawLabel: 'SNCF Voyageurs', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-transport');
    expect(
      suggestEnvelope({ rawLabel: 'Pharmacie du Parc', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-sante');
    expect(
      suggestEnvelope({ rawLabel: 'Uber Eats', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-resto');
  });

  it('returns null for unknown labels and avoids short 3-letter prefix false positives', () => {
    expect(
      suggestEnvelope({ rawLabel: 'ZZZ XYWZ 99', envelopes: ENVELOPES })
    ).toBeNull();
    expect(
      suggestEnvelope({ rawLabel: 'Barbier Central', envelopes: ENVELOPES })
    ).toBeNull();
    expect(
      suggestEnvelope({ rawLabel: '   ', envelopes: ENVELOPES })
    ).toBeNull();
  });

  it('uses frequency-weighted majority voting in personal history', () => {
    const result = suggestEnvelope({
      rawLabel: 'Amazon',
      envelopes: ENVELOPES,
      history: [
        { label: 'Amazon', envelopeId: 'env-custom', type: 'expense' },
        { label: 'Amazon', envelopeId: 'env-courses', type: 'expense' },
        { label: 'Amazon', envelopeId: 'env-courses', type: 'expense' }
      ]
    });

    expect(result?.envelopeId).toBe('env-courses');
    expect(result?.source).toBe('history');
  });

  it('prefers direct envelope name match inside label over generic store dictionary match', () => {
    const envsWithFuel = [...ENVELOPES, makeEnvelope('env-carburant', 'Carburant')];
    const result = suggestEnvelope({
      rawLabel: 'Carrefour - Carburant',
      envelopes: envsWithFuel
    });

    expect(result?.envelopeId).toBe('env-carburant');
  });
});
