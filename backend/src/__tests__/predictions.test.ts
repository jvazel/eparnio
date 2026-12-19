import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import {
  computePercentile,
  computeWeightedMedian,
  filterOutliers,
  getPeriodPredictions
} from '../services/prediction.service';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app).post('/api/auth/register').send({
    email,
    password: 'Password123',
    displayName
  });
  expect(res.status).toBe(201);
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('prediction.service — fonctions statistiques pures', () => {
  it('calcule correctement les percentiles', () => {
    expect(computePercentile([], 0.5)).toBe(0);
    expect(computePercentile([100], 0.5)).toBe(100);
    expect(computePercentile([100, 200, 300, 400], 0.5)).toBe(250);
    expect(computePercentile([100, 200, 300, 400], 0.25)).toBe(175);
  });

  it('filtre les valeurs aberrantes (outliers) avec IQR dès 4 valeurs', () => {
    expect(filterOutliers([300, 310, 900])).toEqual([300, 310, 900]);
    const filtered = filterOutliers([300, 310, 320, 305, 1500]);
    expect(filtered).not.toContain(1500);
    expect(filtered).toHaveLength(4);
  });

  it('calcule la médiane pondérée en favorisant les mois récents', () => {
    expect(computeWeightedMedian([100, 200, 300])).toBe(200);
    // Poids : 100(1), 100(2), 400(3), 400(4) -> total 10, moitié 5 -> 400
    expect(computeWeightedMedian([100, 100, 400, 400])).toBe(400);
  });
});

describe('Module de prédictions (API & intégration MongoDB)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key].deleteMany({});
    }
  });

  it('gère le Cold Start (hasEnoughHistory: false) avec moins de 2 mois complets', async () => {
    const { token, budgetId } = await registerUser('cold@eparnio.test', 'Camille');

    const period = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 5,
      label: 'Mai 2026',
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-31T23:59:59.999Z'),
      summary: {
        plannedIncome: 2000,
        plannedFixedCharges: 800,
        plannedVariables: 500,
        plannedSavings: 200,
        spentVariables: 100,
        remainingToAllocate: 500,
        remainingToLive: 900
      }
    });

    const res = await request(app)
      .get(`/api/budgets/${budgetId}/periods/${period._id.toString()}/predictions`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.predictions.hasEnoughHistory).toBe(false);
    expect(res.body.predictions.completedMonthsCount).toBe(0);
    expect(res.body.predictions.confidence).toBe('low');
  });

  it('calcule atterrissage, calibrage Base Zéro, fourchette revenus et récurrences cachées', async () => {
    const { userId, budgetId } = await registerUser('history@eparnio.test', 'Thomas');

    // Créer 3 périodes passées (janvier, février, mars 2026)
    const pastConfigs = [
      { month: 1, income: 2200, coursesSpent: 360, spotifyDate: '2026-01-12T10:00:00.000Z' },
      { month: 2, income: 2800, coursesSpent: 400, spotifyDate: '2026-02-12T10:00:00.000Z' },
      { month: 3, income: 3400, coursesSpent: 420, spotifyDate: '2026-03-12T10:00:00.000Z' }
    ];

    for (const cfg of pastConfigs) {
      const mStr = String(cfg.month).padStart(2, '0');
      const p = await BudgetPeriodModel.create({
        budgetId,
        year: 2026,
        month: cfg.month,
        label: `Mois ${cfg.month} 2026`,
        startDate: new Date(`2026-${mStr}-01T00:00:00.000Z`),
        endDate: new Date(`2026-${mStr}-28T23:59:59.999Z`),
        summary: {
          plannedIncome: cfg.income,
          plannedFixedCharges: 1000,
          plannedVariables: 500,
          plannedSavings: 200,
          spentVariables: cfg.coursesSpent,
          remainingToAllocate: 0,
          remainingToLive: cfg.income - 1200 - cfg.coursesSpent
        }
      });

      const coursesEnv = await EnvelopeModel.create({
        budgetId,
        budgetPeriodId: p._id,
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400,
        spentOrPaidAmount: cfg.coursesSpent,
        isRecurring: false
      });

      const loisirsEnv = await EnvelopeModel.create({
        budgetId,
        budgetPeriodId: p._id,
        pillar: 'variable_envelope',
        name: 'Loisirs',
        icon: '🎵',
        color: '#7C3AED',
        allocatedAmount: 100,
        spentOrPaidAmount: 15,
        isRecurring: false
      });

      await TransactionModel.create({
        budgetId,
        budgetPeriodId: p._id,
        envelopeId: loisirsEnv._id,
        authorId: userId,
        paidByUserId: userId,
        amount: 20,
        reimbursedAmount: 5, // net = 15 €
        label: 'Spotify Duo',
        type: 'expense',
        date: new Date(cfg.spotifyDate)
      });

      // Vérifier que coursesEnv existe bien
      expect(coursesEnv._id).toBeDefined();
    }

    // Période courante : avril 2026 (au 15 avril)
    const currentPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 4,
      label: 'Avril 2026',
      startDate: new Date('2026-04-01T00:00:00.000Z'),
      endDate: new Date('2026-04-30T23:59:59.999Z'),
      summary: {
        plannedIncome: 2800,
        plannedFixedCharges: 1100,
        plannedVariables: 400,
        plannedSavings: 200,
        spentVariables: 300,
        remainingToAllocate: 0,
        remainingToLive: 1200
      }
    });

    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      allocatedAmount: 900,
      isPaid: false,
      isRecurring: true
    });

    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      allocatedAmount: 350,
      spentOrPaidAmount: 300, // 300 € dépensés à mi-mois -> dépassement projeté !
      isRecurring: false
    });

    const result = await getPeriodPredictions(
      budgetId,
      currentPeriod._id.toString(),
      userId,
      new Date('2026-04-15T12:00:00.000Z')
    );

    expect(result.hasEnoughHistory).toBe(true);
    expect(result.completedMonthsCount).toBe(3);
    expect(result.confidence).toBe('medium');

    // 1. Atterrissage : Courses va dépasser son plafond de 350 €
    expect(result.landing.unpaidFixedChargesRemaining).toBe(900);
    expect(result.landing.atRiskEnvelopesCount).toBe(1);
    const coursesLanding = result.landing.envelopes.find((e) => e.name === 'Courses');
    expect(coursesLanding?.willOverrun).toBe(true);
    expect(coursesLanding?.projectedSpent).toBeGreaterThan(350);
    expect(coursesLanding?.estimatedOverrunDate).not.toBeNull();

    // 2. Calibrage Base Zéro : médiane pondérée de [360, 400, 420] = 400 €
    const coursesCalib = result.nextMonthCalibration.find((c) => c.name === 'Courses');
    expect(coursesCalib?.reasonCode).toBe('weighted_median');
    expect(coursesCalib?.suggestedAllocated).toBe(400);
    expect(coursesCalib?.delta).toBe(50);

    // 3. Revenus variables : [2200, 2800, 3400]
    expect(result.incomeRange.hasVariableIncome).toBe(true);
    expect(result.incomeRange.conservative).toBe(2200);
    expect(result.incomeRange.median).toBe(2800);
    expect(result.incomeRange.optimistic).toBe(3400);
    expect(result.incomeRange.coversFixedCharges).toBe(true);

    // 4. Récurrence cachée : Spotify Duo à 15 € net (après remboursement de 5 €)
    const spotify = result.hiddenRecurring.find((r) => r.label === 'Spotify Duo');
    expect(spotify).toBeDefined();
    expect(spotify?.averageAmount).toBe(15);
    expect(spotify?.occurrences).toBe(3);
    expect(spotify?.estimatedDayOfMonth).toBe(12);
  });
});
