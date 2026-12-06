import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';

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
    budgetId: res.body.defaultBudget.id as string,
  };
}

describe('Period Lock (Mois clôturé en lecture seule & Réouverture)', () => {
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

  it('bloque les mutations (409 PERIOD_CLOSED) sur un mois clôturé puis les réautorise après /reopen', async () => {
    const { token, budgetId } = await registerUser('lock@eparnio.test', 'Camille');

    const period = await BudgetPeriodModel.create({
      budgetId,
      label: 'Mars 2026',
      year: 2026,
      month: 3,
      startDate: new Date('2026-03-01T00:00:00.000Z'),
      endDate: new Date('2026-03-31T23:59:59.999Z'),
      closedAt: new Date('2026-04-01T10:00:00.000Z'),
      summary: {
        plannedIncome: 2000,
        plannedFixedCharges: 1000,
        plannedEnvelopes: 400,
        plannedSavings: 600,
        spentVariables: 0,
        remainingToAllocate: 0,
        remainingToLive: 400,
      },
    });

    const env = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      allocatedAmount: 400,
      date: new Date('2026-03-01T00:00:00.000Z'),
      isRecurring: false,
      isPaid: false,
    });

    // 1. Création d'enveloppe bloquée (409)
    const blockedEnvRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Internet',
        allocatedAmount: 30,
        date: '2026-03-10T00:00:00.000Z',
      });
    expect(blockedEnvRes.status).toBe(409);

    // 2. Création de transaction bloquée (409)
    const blockedTxRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: env._id.toString(),
        label: 'Boulangerie',
        amount: 5,
        date: '2026-03-12T00:00:00.000Z',
      });
    expect(blockedTxRes.status).toBe(409);

    // 3. Réouverture du mois
    const reopenRes = await request(app)
      .post(`/api/budgets/${budgetId}/periods/${period._id.toString()}/reopen`)
      .set('Authorization', `Bearer ${token}`);
    expect(reopenRes.status).toBe(200);
    expect(reopenRes.body.period.closedAt).toBeUndefined();

    // 4. Création d'enveloppe à nouveau autorisée (201)
    const allowedEnvRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Internet',
        allocatedAmount: 30,
        date: '2026-03-10T00:00:00.000Z',
      });
    expect(allowedEnvRes.status).toBe(201);
  });
});
