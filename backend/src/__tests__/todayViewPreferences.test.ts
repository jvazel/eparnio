import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe("Étape 91 — Préférences Vue Aujourd'hui (pinnedEnvelopeNames & defaultBudgetSubView)", () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('persiste pinnedEnvelopeNames (max 3) et defaultBudgetSubView via PATCH /api/auth/me', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'today-view@eparnio.fr',
      password: 'Password123!',
      displayName: 'Nora',
      budgetStartDay: 1
    });

    expect(registerRes.status).toBe(201);
    const token = (registerRes.body.accessToken ?? registerRes.body.token) as string;
    expect(registerRes.body.user.preferences.defaultBudgetSubView).toBe('aujourdhui');

    const patchRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        pinnedEnvelopeNames: ['Courses', 'Sorties', 'Courses'],
        defaultBudgetSubView: 'synthese'
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.user.preferences.pinnedEnvelopeNames).toEqual(['Courses', 'Sorties']);
    expect(patchRes.body.user.preferences.defaultBudgetSubView).toBe('synthese');
  });

  it('rejette plus de 3 enveloppes épinglées ou une sous-vue invalide (400)', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'today-view-invalid@eparnio.fr',
      password: 'Password123!',
      displayName: 'Tom',
      budgetStartDay: 1
    });
    const token = (registerRes.body.accessToken ?? registerRes.body.token) as string;

    const tooManyPinsRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        pinnedEnvelopeNames: ['A', 'B', 'C', 'D']
      });
    expect(tooManyPinsRes.status).toBe(400);

    const invalidSubViewRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        defaultBudgetSubView: 'inconnu'
      });
    expect(invalidSubViewRes.status).toBe(400);
  });
});
