import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

describe('Étape 160 — API Remboursements & Dépenses avancées', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await TransactionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function setupBudgetWithEnvelope() {
    const res = await request(app).post('/api/auth/register').send({
      email: 'remboursement@eparnio.fr',
      password: 'Password123!',
      displayName: 'Sam',
      budgetStartDay: 1
    });
    const token = res.body.token as string;
    const budgetsRes = await request(app)
      .get('/api/budgets')
      .set('Authorization', `Bearer ${token}`);
    const budgetId = budgetsRes.body.budgets[0].id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        icon: '💵',
        color: '#22C55E',
        allocatedAmount: 2000
      });

    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Sorties',
        icon: '🍽️',
        color: '#3B82F6',
        allocatedAmount: 300
      });
    const envelopeId = envRes.body.envelope.id as string;

    return { token, budgetId, periodId, envelopeId };
  }

  it('crée une dépense avec remboursement attendu, puis recrédite l’enveloppe sur remboursement partiel puis total', async () => {
    const { token, budgetId, periodId, envelopeId } = await setupBudgetWithEnvelope();

    // 1. Dépense avancée de 80 € dont 60 € attendus
    const createRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId,
        amount: 80,
        label: 'Resto amis',
        reimbursementStatus: 'expected',
        reimbursementExpectedAmount: 60,
        reimbursementFrom: 'Alex & Julie'
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.transaction.reimbursementStatus).toBe('expected');
    expect(createRes.body.transaction.reimbursementExpectedAmount).toBe(60);
    expect(createRes.body.transaction.reimbursedAmount).toBe(0);
    expect(createRes.body.envelope.spentOrPaidAmount).toBe(80);
    expect(createRes.body.period.summary.remainingToLive).toBe(1920);

    const txId = createRes.body.transaction.id as string;

    // 2. Liste des remboursements en attente
    const pendingRes = await request(app)
      .get(`/api/budgets/${budgetId}/reimbursements/pending`)
      .set('Authorization', `Bearer ${token}`);

    expect(pendingRes.status).toBe(200);
    expect(pendingRes.body.items).toHaveLength(1);
    expect(pendingRes.body.items[0].remainingAmount).toBe(60);
    expect(pendingRes.body.totalPending).toBe(60);

    // 3. Remboursement partiel de 30 €
    const partialRes = await request(app)
      .post(`/api/periods/${periodId}/transactions/${txId}/reimburse`)
      .set('Authorization', `Bearer ${token}`)
      .send({ amount: 30 });

    expect(partialRes.status).toBe(200);
    expect(partialRes.body.transaction.reimbursementStatus).toBe('partial');
    expect(partialRes.body.transaction.reimbursedAmount).toBe(30);
    expect(partialRes.body.envelope.spentOrPaidAmount).toBe(50);
    expect(partialRes.body.period.summary.remainingToLive).toBe(1950);

    // 4. Remboursement du solde restant (sans montant => solde auto 30 €)
    const finalRes = await request(app)
      .post(`/api/periods/${periodId}/transactions/${txId}/reimburse`)
      .set('Authorization', `Bearer ${token}`)
      .send({});

    expect(finalRes.status).toBe(200);
    expect(finalRes.body.transaction.reimbursementStatus).toBe('reimbursed');
    expect(finalRes.body.transaction.reimbursedAmount).toBe(60);
    expect(finalRes.body.envelope.spentOrPaidAmount).toBe(20);
    expect(finalRes.body.period.summary.remainingToLive).toBe(1980);

    // 5. Plus aucun remboursement en attente
    const afterRes = await request(app)
      .get(`/api/budgets/${budgetId}/reimbursements/pending`)
      .set('Authorization', `Bearer ${token}`);
    expect(afterRes.body.items).toHaveLength(0);
    expect(afterRes.body.totalPending).toBe(0);
  });
});
