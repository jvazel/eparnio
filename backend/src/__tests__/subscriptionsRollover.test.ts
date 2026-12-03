import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';

describe('Reconduction & synchronisation de isSubscription (Étape 95)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await EnvelopeModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('conserve isSubscription=true lors de la reconduction vers le mois suivant et la synchronisation', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'subs@eparnio.fr',
      password: 'Password123!',
      displayName: 'Camille',
    });
    const token = reg.body.token as string;
    const budgetsRes = await request(app)
      .get('/api/budgets')
      .set('Authorization', `Bearer ${token}`);
    const budgetId = (budgetsRes.body.budgets[0].id ?? budgetsRes.body.budgets[0]._id) as string;

    // Créer la période de janvier 2026
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);
    expect(janRes.status).toBe(200);
    const janPeriodId = (janRes.body.period.id ?? janRes.body.period._id) as string;

    // Ajouter un abonnement récurrent (Netflix) et une charge fixe non-abonnement (Loyer)
    const netflixRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Netflix',
        icon: '🍿',
        color: '#EF4444',
        allocatedAmount: 13.49,
        isRecurring: true,
        isSubscription: true,
        recurrenceFrequency: 'monthly',
      });
    expect(netflixRes.status).toBe(201);
    expect(netflixRes.body.envelope.isSubscription).toBe(true);

    const loyerRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        icon: '🏠',
        color: '#8B5CF6',
        allocatedAmount: 900,
        isRecurring: true,
        isSubscription: false,
      });
    expect(loyerRes.status).toBe(201);
    expect(loyerRes.body.envelope.isSubscription).toBe(false);

    // Naviguer vers février 2026 -> reconduction automatique
    const febRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=2`)
      .set('Authorization', `Bearer ${token}`);
    expect(febRes.status).toBe(200);
    const febPeriodId = (febRes.body.period.id ?? febRes.body.period._id) as string;

    const febEnvsRes = await request(app)
      .get(`/api/periods/${febPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`);
    const febNetflix = febEnvsRes.body.envelopes.find((e: { name: string }) => e.name === 'Netflix');
    const febLoyer = febEnvsRes.body.envelopes.find((e: { name: string }) => e.name === 'Loyer');

    expect(febNetflix).toBeDefined();
    expect(febNetflix.isSubscription).toBe(true);
    expect(febLoyer).toBeDefined();
    expect(febLoyer.isSubscription).toBe(false);

    // Ajouter un nouvel abonnement (Spotify) en janvier alors que février existe déjà -> propagation vers février
    const spotifyRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Spotify',
        icon: '🎵',
        color: '#22C55E',
        allocatedAmount: 11.12,
        isRecurring: true,
        isSubscription: true,
      });
    expect(spotifyRes.status).toBe(201);

    const febEnvsAfterSync = await request(app)
      .get(`/api/periods/${febPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`);
    const febSpotify = febEnvsAfterSync.body.envelopes.find(
      (e: { name: string }) => e.name === 'Spotify'
    );
    expect(febSpotify).toBeDefined();
    expect(febSpotify.isSubscription).toBe(true);
  });
});
