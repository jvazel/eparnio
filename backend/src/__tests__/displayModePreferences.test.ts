import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { UserModel } from '../models/User.model';

describe('Préférence budgetViewMode (Essentiel vs Avancé — Étape 46)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('démarre en mode essential par défaut et valide essential | advanced via PATCH /api/auth/me', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'displaymode@eparnio.fr',
      password: 'Password123!',
      displayName: 'Nina',
    });
    expect(reg.status).toBe(201);
    expect(reg.body.user.preferences.budgetViewMode).toBe('essential');
    const token = reg.body.token as string;

    const patchAdvanced = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ budgetViewMode: 'advanced' });
    expect(patchAdvanced.status).toBe(200);
    expect(patchAdvanced.body.user.preferences.budgetViewMode).toBe('advanced');

    const patchInvalid = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ budgetViewMode: 'expert' });
    expect(patchInvalid.status).toBe(400);
  });
});
