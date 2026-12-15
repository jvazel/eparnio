import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { UserModel } from '../models/User.model';

describe('POST /api/budgets/:budgetId/periods/current/bootstrap (Étape 100)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;
  let token: string;
  let budgetId: string;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer?.stop();
  });

  beforeEach(async () => {
    await Promise.all([
      EnvelopeModel.deleteMany({}),
      SavingsGoalModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      UserModel.deleteMany({})
    ]);
    const reg = await request(app).post('/api/auth/register').send({
      email: 'newbie@eparnio.app',
      password: 'Password123!',
      displayName: 'Camille'
    });
    expect(reg.status).toBe(201);
    token = reg.body.token as string;
    const budgetsRes = await request(app)
      .get('/api/budgets')
      .set('Authorization', `Bearer ${token}`);
    budgetId = budgetsRes.body.budgets[0].id as string;
  });

  it('refuse sans authentification (401)', async () => {
    const res = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .send({ monthlyIncome: 2000 });
    expect(res.status).toBe(401);
  });

  it('pré-remplit atomiquement le premier mois équilibré à 0 € avec objectif épargne', async () => {
    const res = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        monthlyIncome: 2000,
        fixedAmount: 800,
        groceriesAmount: 400,
        leisureAmount: 300,
        savingsAmount: 500
      });

    expect(res.status).toBe(201);
    expect(res.body.bootstrapped).toBe(true);
    expect(res.body.envelopes).toHaveLength(5);
    expect(res.body.goal).toBeDefined();
    expect(res.body.goal.name).toBe('Épargne de précaution');
    expect(res.body.period.summary.plannedIncome).toBe(2000);
    expect(res.body.period.summary.plannedFixedCharges).toBe(800);
    expect(res.body.period.summary.plannedEnvelopes).toBe(700);
    expect(res.body.period.summary.plannedSavings).toBe(500);
    expect(res.body.period.summary.remainingToAllocate).toBe(0);
  });

  it('est idempotent si la période contient déjà des enveloppes', async () => {
    const first = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        monthlyIncome: 2000,
        fixedAmount: 800,
        groceriesAmount: 400,
        leisureAmount: 300,
        savingsAmount: 500
      });
    expect(first.status).toBe(201);

    const second = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        monthlyIncome: 3000,
        fixedAmount: 1000,
        groceriesAmount: 500,
        leisureAmount: 500,
        savingsAmount: 1000
      });
    expect(second.status).toBe(200);
    expect(second.body.bootstrapped).toBe(false);
    expect(second.body.envelopes).toHaveLength(5);
  });

  it('rejette les montants négatifs (400)', async () => {
    const res = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        monthlyIncome: -100
      });
    expect(res.status).toBe(400);
  });

  it('supporte la locale anglaise, les enveloppes personnalisées et un objectif d’épargne choisi', async () => {
    const res = await request(app)
      .post(`/api/budgets/${budgetId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        monthlyIncome: 2500,
        fixedAmount: 900,
        groceriesAmount: 450,
        leisureAmount: 250,
        savingsAmount: 600,
        locale: 'en',
        groceriesName: 'Supermarket',
        customEnvelopes: [
          { name: 'Transport', amount: 300, icon: '🚌', color: '#06B6D4' }
        ],
        savingsGoal: {
          name: 'Vacation',
          icon: '✈️',
          color: '#0EA5E9'
        }
      });

    expect(res.status).toBe(201);
    expect(res.body.bootstrapped).toBe(true);
    expect(res.body.envelopes).toHaveLength(6);
    const names = (res.body.envelopes as Array<{ name: string }>).map((e) => e.name);
    expect(names).toContain('Salary');
    expect(names).toContain('Fixed charges');
    expect(names).toContain('Supermarket');
    expect(names).toContain('Leisure');
    expect(names).toContain('Transport');
    expect(names).toContain('Vacation');
    expect(res.body.goal.name).toBe('Vacation');
    expect(res.body.goal.icon).toBe('✈️');
    expect(res.body.period.summary.remainingToAllocate).toBe(0);
  });

  it('rejette un identifiant de budget invalide (400)', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app)
      .post(`/api/budgets/${fakeId}/periods/current/bootstrap`)
      .set('Authorization', `Bearer ${token}`)
      .send({ monthlyIncome: 2000 });
    expect(res.status).toBe(404);
  });
});
