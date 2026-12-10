import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 162 — Transferts transverses Enveloppe ↔ Épargne', () => {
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
      await collections[key]?.deleteMany({});
    }
  });

  async function setupUserBudgetPeriod() {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'transfer@eparnio.fr',
      password: 'Password123',
      displayName: 'Camille'
    });
    const token = registerRes.body.token as string;
    const budgetId = registerRes.body.defaultBudget.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    // Revenu 1000 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 1000,
        icon: '💶',
        color: '#22C55E',
        date: '2026-12-01'
      });

    // Enveloppe Courses 400 €
    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400,
        icon: '🛒',
        color: '#3B82F6',
        date: '2026-12-01'
      });
    const envelopeId = envRes.body.envelope.id as string;

    // Objectif Fonds d'urgence 500 €
    const goalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Fonds d’urgence',
        targetAmount: 2000,
        initialAmount: 500,
        icon: '🛡️',
        color: '#10B981'
      });
    const goalId = goalRes.body.goal.id as string;

    return { token, budgetId, periodId, envelopeId, goalId };
  }

  it('transfère un surplus Enveloppe → Épargne en préservant la Base Zéro', async () => {
    const { token, periodId, envelopeId, goalId } = await setupUserBudgetPeriod();

    const res = await request(app)
      .post(`/api/periods/${periodId}/transfers/envelope-savings`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        direction: 'envelope_to_savings',
        envelopeId,
        goalId,
        amount: 75
      });

    expect(res.status).toBe(200);
    expect(res.body.transfer.envelope.allocatedAmount).toBe(325);
    expect(res.body.transfer.goal.currentAmount).toBe(575);
    // Revenu 1000 - Enveloppes 325 - Épargne 75 = 600 (identique à 1000 - 400 avant transfert)
    expect(res.body.transfer.period.summary.remainingToAllocate).toBe(600);
    expect(res.body.transfer.period.summary.plannedEnvelopes).toBe(325);
    expect(res.body.transfer.period.summary.plannedSavings).toBe(75);
  });

  it('refuse un transfert Enveloppe → Épargne supérieur au solde disponible', async () => {
    const { token, periodId, envelopeId, goalId } = await setupUserBudgetPeriod();

    const res = await request(app)
      .post(`/api/periods/${periodId}/transfers/envelope-savings`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        direction: 'envelope_to_savings',
        envelopeId,
        goalId,
        amount: 500
      });

    expect(res.status).toBe(400);
  });

  it('transfère Épargne → Enveloppe (retrait objectif + hausse plafond enveloppe)', async () => {
    const { token, periodId, envelopeId, goalId } = await setupUserBudgetPeriod();

    const res = await request(app)
      .post(`/api/periods/${periodId}/transfers/envelope-savings`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        direction: 'savings_to_envelope',
        envelopeId,
        goalId,
        amount: 120
      });

    expect(res.status).toBe(200);
    expect(res.body.transfer.envelope.allocatedAmount).toBe(520);
    expect(res.body.transfer.goal.currentAmount).toBe(380);
  });

  it('bloque le transfert avec HTTP 423 si la période est clôturée', async () => {
    const { token, budgetId, periodId, envelopeId, goalId } = await setupUserBudgetPeriod();

    await request(app)
      .post(`/api/budgets/${budgetId}/periods/${periodId}/close`)
      .set('Authorization', `Bearer ${token}`)
      .send({});

    const res = await request(app)
      .post(`/api/periods/${periodId}/transfers/envelope-savings`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        direction: 'envelope_to_savings',
        envelopeId,
        goalId,
        amount: 50
      });

    expect(res.status).toBe(423);
  });
});
