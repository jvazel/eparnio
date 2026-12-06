import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { getCashFlowForecast } from '../services/cashFlowForecast.service';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app).post('/api/auth/register').send({
    email,
    password: 'Password123',
    displayName,
  });
  expect(res.status).toBe(201);
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string,
  };
}

describe('CashFlow Forecast (3 / 6 / 12 mois)', () => {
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

  it('refuse l’accès sans token JWT (401)', async () => {
    const fakeBudgetId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/budgets/${fakeBudgetId}/cashflow-forecast?months=3`);
    expect(res.status).toBe(401);
  });

  it('projette le solde depuis le compte courant avec récurrences mensuelles, trimestrielles et fin de crédit', async () => {
    const { userId, budgetId } = await registerUser('forecast@eparnio.test', 'Léa');

    await AssetAccountModel.create({
      budgetId,
      name: 'Compte Courant',
      category: 'cash',
      icon: '💳',
      color: '#3B82F6',
      currentBalance: 1000,
      isCheckingAccount: true,
    });

    const period = await BudgetPeriodModel.create({
      budgetId,
      label: 'Janvier 2026',
      year: 2026,
      month: 1,
      startDate: new Date('2026-01-01T00:00:00.000Z'),
      endDate: new Date('2026-01-31T23:59:59.999Z'),
      summary: {
        plannedIncome: 2000,
        plannedFixedCharges: 1400,
        plannedEnvelopes: 400,
        plannedSavings: 0,
        spentVariables: 0,
        remainingToAllocate: 200,
        remainingToLive: 600,
      },
    });

    // Salaire mensuel le 28
    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'income',
      name: 'Salaire',
      icon: '💵',
      allocatedAmount: 2000,
      date: new Date('2026-01-28T00:00:00.000Z'),
      isRecurring: true,
      recurrenceFrequency: 'monthly',
      isPaid: false,
    });

    // Loyer mensuel le 5
    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      icon: '🏠',
      allocatedAmount: 1200,
      date: new Date('2026-01-05T00:00:00.000Z'),
      isRecurring: true,
      recurrenceFrequency: 'monthly',
      isPaid: false,
    });

    // Crédit auto qui se termine le 15/03/2026
    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: 'Crédit auto',
      icon: '🚗',
      allocatedAmount: 200,
      date: new Date('2026-01-15T00:00:00.000Z'),
      isRecurring: true,
      recurrenceFrequency: 'monthly',
      recurrenceEndDate: new Date('2026-03-15T00:00:00.000Z'),
      isPaid: false,
    });

    // Assurance trimestrielle de 600 €
    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: 'Assurance trimestrielle',
      icon: '🛡️',
      allocatedAmount: 600,
      date: new Date('2026-01-10T00:00:00.000Z'),
      isRecurring: true,
      recurrenceFrequency: 'quarterly',
      isPaid: false,
    });

    // Enveloppe variable Courses : 400 €/mois
    await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      allocatedAmount: 400,
      date: new Date('2026-01-01T00:00:00.000Z'),
      isRecurring: false,
      isPaid: false,
    });

    const refDate = new Date('2026-01-01T12:00:00.000Z');
    const forecast = await getCashFlowForecast(budgetId, userId, 6, undefined, refDate);

    expect(forecast.balanceSource).toBe('checking_account');
    expect(forecast.startingBalance).toBe(1000);
    expect(forecast.monthlyVariableBudget).toBe(400);
    expect(forecast.points.length).toBeGreaterThan(6);

    // Le 10/01 (après loyer -1200 et assurance -600 avant salaire du 28), le solde passe en négatif
    expect(forecast.minBalance).toBeLessThan(0);
    expect(forecast.overdraftDaysCount).toBeGreaterThan(0);

    // majorEvents doit contenir l'assurance trimestrielle et la fin du crédit auto
    expect(forecast.majorEvents.some((e) => e.kind === 'periodic' && e.label === 'Assurance trimestrielle')).toBe(true);
    expect(forecast.majorEvents.some((e) => e.kind === 'recurrence_end' && e.label === 'Crédit auto')).toBe(true);
  });

  it('utilise le fallback remainingToLive si aucun compte courant n’est configuré et répond via HTTP 200', async () => {
    const { token, budgetId } = await registerUser('fallback@eparnio.test', 'Tom');

    await BudgetPeriodModel.create({
      budgetId,
      label: 'Février 2026',
      year: 2026,
      month: 2,
      startDate: new Date('2026-02-01T00:00:00.000Z'),
      endDate: new Date('2026-02-28T23:59:59.999Z'),
      summary: {
        plannedIncome: 1500,
        plannedFixedCharges: 500,
        plannedEnvelopes: 300,
        plannedSavings: 0,
        spentVariables: 0,
        remainingToAllocate: 700,
        remainingToLive: 850,
      },
    });

    const res = await request(app)
      .get(`/api/budgets/${budgetId}/cashflow-forecast?months=12`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.forecast.balanceSource).toBe('period_fallback');
    expect(res.body.forecast.startingBalance).toBe(850);
    expect(res.body.forecast.months).toBe(12);
  });

  it('estime automatiquement les revenus non récurrents sur les 3 derniers mois et permet un override manuel', async () => {
    const { token, userId, budgetId } = await registerUser('varincome@eparnio.test', 'Sam');

    const monthsData = [
      { year: 2025, month: 11, label: 'Novembre 2025', salary: 2300 },
      { year: 2025, month: 12, label: 'Décembre 2025', salary: 2550 },
      { year: 2026, month: 1, label: 'Janvier 2026', salary: 2400 },
    ];

    for (const m of monthsData) {
      const p = await BudgetPeriodModel.create({
        budgetId,
        label: m.label,
        year: m.year,
        month: m.month,
        startDate: new Date(Date.UTC(m.year, m.month - 1, 1)),
        endDate: new Date(Date.UTC(m.year, m.month, 0, 23, 59, 59)),
        summary: {
          plannedIncome: m.salary,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: m.salary,
          remainingToLive: m.salary,
        },
      });
      await EnvelopeModel.create({
        budgetId,
        budgetPeriodId: p._id,
        pillar: 'income',
        name: 'Salaire variable',
        icon: '💵',
        allocatedAmount: m.salary,
        date: new Date(Date.UTC(m.year, m.month - 1, 1)),
        isRecurring: false,
        isPaid: true,
      });
    }

    const refDate = new Date('2026-01-15T12:00:00.000Z');
    const autoForecast = await getCashFlowForecast(budgetId, userId, 3, undefined, refDate);
    expect(autoForecast.incomeEstimationSource).toBe('average_3m');
    expect(autoForecast.incomeEstimationMonthsCount).toBe(3);
    expect(autoForecast.autoEstimatedNonRecurringIncome).toBe(2416.67);
    expect(autoForecast.estimatedNonRecurringIncome).toBe(2416.67);

    // Override via HTTP query param
    const res = await request(app)
      .get(`/api/budgets/${budgetId}/cashflow-forecast?months=3&estimatedMonthlyIncome=2000`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.forecast.incomeEstimationSource).toBe('custom');
    expect(res.body.forecast.estimatedNonRecurringIncome).toBe(2000);
    expect(res.body.forecast.autoEstimatedNonRecurringIncome).toBe(2416.67);
  });
});
