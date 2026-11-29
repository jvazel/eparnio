import { describe, expect, it } from 'vitest';
import { allocationTargetSchema } from '../controllers/budget.controller';
import { computeSerenityScore } from '../services/serenityScore.service';

describe('Étape 87 — allocationTargetSchema & computeSerenityScore', () => {
  it('valide une répartition cible dont la somme vaut 100 % et rejette les autres', () => {
    const valid = allocationTargetSchema.safeParse({
      preset: 'tight',
      fixedPct: 65,
      variablePct: 25,
      savingsPct: 10
    });
    expect(valid.success).toBe(true);

    const invalidSum = allocationTargetSchema.safeParse({
      preset: 'custom',
      fixedPct: 50,
      variablePct: 40,
      savingsPct: 20
    });
    expect(invalidSum.success).toBe(false);

    const invalidBounds = allocationTargetSchema.safeParse({
      preset: 'custom',
      fixedPct: 110,
      variablePct: -10,
      savingsPct: 0
    });
    expect(invalidBounds.success).toBe(false);
  });

  it('retourne un état neutre insufficient_data si les revenus sont à 0 €', () => {
    const result = computeSerenityScore({
      plannedIncome: 0,
      plannedFixedCharges: 0,
      plannedEnvelopes: 0,
      spentVariables: 0,
      plannedSavings: 0,
      remainingToAllocate: 0,
      variableEnvelopes: [],
      emergencyFundAmount: 0
    });

    expect(result.status).toBe('insufficient_data');
    expect(result.score).toBeNull();
    expect(result.level).toBeNull();
    expect(result.tips.length).toBeGreaterThan(0);
  });

  it('calcule un score Serein (100/100) pour un budget équilibré aligné sur sa cible', () => {
    const result = computeSerenityScore({
      plannedIncome: 3000,
      plannedFixedCharges: 1500,
      plannedEnvelopes: 900,
      spentVariables: 750,
      plannedSavings: 600,
      remainingToAllocate: 0,
      variableEnvelopes: [
        { name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 450 },
        { name: 'Sorties', allocatedAmount: 400, spentOrPaidAmount: 300 }
      ],
      allocationTarget: {
        preset: 'classic',
        fixedPct: 50,
        variablePct: 30,
        savingsPct: 20
      },
      emergencyFundAmount: 5000,
      ageOfMoney: {
        ageDays: 35,
        status: 'target_reached',
        sampleSize: 15,
        minSamples: 5
      }
    });

    expect(result.status).toBe('ready');
    expect(result.score).toBe(100);
    expect(result.level).toBe('serein');
    expect(result.pillars).toHaveLength(5);
    expect(result.tips).toHaveLength(0);
  });

  it('re-pondère sur 100 sans pénaliser si ageOfMoney manque encore d’échantillons', () => {
    const result = computeSerenityScore({
      plannedIncome: 2000,
      plannedFixedCharges: 1300,
      plannedEnvelopes: 500,
      spentVariables: 400,
      plannedSavings: 200,
      remainingToAllocate: 0,
      variableEnvelopes: [{ name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 400 }],
      allocationTarget: {
        preset: 'tight',
        fixedPct: 65,
        variablePct: 25,
        savingsPct: 10
      },
      emergencyFundAmount: 4000,
      ageOfMoney: {
        ageDays: null,
        status: 'learning',
        sampleSize: 1,
        minSamples: 5
      }
    });

    expect(result.status).toBe('ready');
    expect(result.score).toBe(100);
    const runwayPillar = result.pillars.find((p) => p.key === 'runway');
    expect(runwayPillar?.maxScore).toBe(10);
  });

  it('génère au plus 2 conseils chiffrés triés par gain potentiel de points', () => {
    const result = computeSerenityScore({
      plannedIncome: 2500,
      plannedFixedCharges: 1500,
      plannedEnvelopes: 600,
      spentVariables: 720,
      plannedSavings: 0,
      remainingToAllocate: 400,
      variableEnvelopes: [
        { name: 'Sorties', allocatedAmount: 200, spentOrPaidAmount: 320 },
        { name: 'Courses', allocatedAmount: 400, spentOrPaidAmount: 400 }
      ],
      allocationTarget: {
        preset: 'classic',
        fixedPct: 50,
        variablePct: 30,
        savingsPct: 20
      },
      emergencyFundAmount: 0
    });

    expect(result.status).toBe('ready');
    expect(result.score).not.toBeNull();
    expect(result.tips.length).toBeLessThanOrEqual(2);
    expect(result.tips[0].potentialGain).toBeGreaterThanOrEqual(result.tips[1].potentialGain);
  });
});
