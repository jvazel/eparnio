import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 90 — Dashboard modulable (preferences.dashboardLayout)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('persiste, dédoublonne et réinitialise dashboardLayout via PATCH /api/auth/me', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'dashboard-layout@eparnio.fr',
      password: 'Password123!',
      displayName: 'Sam',
      budgetStartDay: 1
    });

    expect(registerRes.status).toBe(201);
    const token = (registerRes.body.accessToken ?? registerRes.body.token) as string;
    expect(registerRes.body.user.preferences.dashboardLayout).toBeUndefined();

    const patchRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        dashboardLayout: {
          order: ['daily_budget', 'cash_flow', 'daily_budget'],
          hidden: ['trends', 'trends', 'anomalies'],
          hiddenSubViews: ['patrimoine', 'patrimoine']
        }
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.user.preferences.dashboardLayout).toEqual({
      order: ['daily_budget', 'cash_flow'],
      hidden: ['trends', 'anomalies'],
      hiddenSubViews: ['patrimoine']
    });

    const meRes = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.preferences.dashboardLayout).toEqual({
      order: ['daily_budget', 'cash_flow'],
      hidden: ['trends', 'anomalies'],
      hiddenSubViews: ['patrimoine']
    });

    const resetRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ dashboardLayout: null });

    expect(resetRes.status).toBe(200);
    expect(resetRes.body.user.preferences.dashboardLayout).toBeUndefined();
  });

  it('rejette un identifiant de widget ou de sous-vue invalide (400)', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'dashboard-invalid@eparnio.fr',
      password: 'Password123!',
      displayName: 'Lina',
      budgetStartDay: 1
    });
    const token = (registerRes.body.accessToken ?? registerRes.body.token) as string;

    const invalidWidgetRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        dashboardLayout: {
          hidden: ['unknown_widget']
        }
      });

    expect(invalidWidgetRes.status).toBe(400);

    const invalidSubViewRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        dashboardLayout: {
          hiddenSubViews: ['synthese']
        }
      });

    expect(invalidSubViewRes.status).toBe(400);
  });
});
