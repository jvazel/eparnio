# Eparnio — Backend Tests

> Export généré automatiquement pour NotebookLM — **62 fichiers**.

## Table des matières

- `backend/src/__tests__/accountDeletion.test.ts`
- `backend/src/__tests__/ageOfMoney.test.ts`
- `backend/src/__tests__/analytics.test.ts`
- `backend/src/__tests__/anomalyDetection.test.ts`
- `backend/src/__tests__/appObservability.test.ts`
- `backend/src/__tests__/auth-budget.test.ts`
- `backend/src/__tests__/behavioralInsights.service.test.ts`
- `backend/src/__tests__/budgetActivity.test.ts`
- `backend/src/__tests__/budgetTemplate.test.ts`
- `backend/src/__tests__/bulkPaidEnvelopes.test.ts`
- `backend/src/__tests__/calendar.test.ts`
- `backend/src/__tests__/cashFlowForecast.test.ts`
- `backend/src/__tests__/checkingBalance.test.ts`
- `backend/src/__tests__/csvImport.test.ts`
- `backend/src/__tests__/dashboardLayout.test.ts`
- `backend/src/__tests__/defaultTabPreference.test.ts`
- `backend/src/__tests__/displayModePreferences.test.ts`
- `backend/src/__tests__/envelopeComparison.test.ts`
- `backend/src/__tests__/envelopePace.test.ts`
- `backend/src/__tests__/envelopeRebalance.test.ts`
- `backend/src/__tests__/envelopeRecalibration.test.ts`
- `backend/src/__tests__/envelopeRollover.test.ts`
- `backend/src/__tests__/envelopeSavingsTransfer.test.ts`
- `backend/src/__tests__/export.test.ts`
- `backend/src/__tests__/fixedChargeVariance.test.ts`
- `backend/src/__tests__/goal.test.ts`
- `backend/src/__tests__/goalProjection.test.ts`
- `backend/src/__tests__/health.test.ts`
- `backend/src/__tests__/i18nPreferences.test.ts`
- `backend/src/__tests__/jsonImport.test.ts`
- `backend/src/__tests__/monthClosing.test.ts`
- `backend/src/__tests__/netWorth.test.ts`
- `backend/src/__tests__/notifications.test.ts`
- `backend/src/__tests__/onboardingBootstrap.test.ts`
- `backend/src/__tests__/openapi.test.ts`
- `backend/src/__tests__/payeeRule.test.ts`
- `backend/src/__tests__/period-envelope.test.ts`
- `backend/src/__tests__/periodLock.test.ts`
- `backend/src/__tests__/predictions.test.ts`
- `backend/src/__tests__/quickTemplatesAndSuggestions.test.ts`
- `backend/src/__tests__/realtime.test.ts`
- `backend/src/__tests__/rebalanceSolver.test.ts`
- `backend/src/__tests__/registrationInvite.test.ts`
- `backend/src/__tests__/reimbursements.test.ts`
- `backend/src/__tests__/resilience.service.test.ts`
- `backend/src/__tests__/savingsAssetSync.test.ts`
- `backend/src/__tests__/search.test.ts`
- `backend/src/__tests__/securityHardening.test.ts`
- `backend/src/__tests__/serenityScore.test.ts`
- `backend/src/__tests__/sharedBudgetAndRollover.test.ts`
- `backend/src/__tests__/silentDrift.service.test.ts`
- `backend/src/__tests__/smartCategorizer.service.test.ts`
- `backend/src/__tests__/splitTransaction.test.ts`
- `backend/src/__tests__/step156.unit.test.ts`
- `backend/src/__tests__/subscriptionsRollover.test.ts`
- `backend/src/__tests__/tags.test.ts`
- `backend/src/__tests__/todayViewPreferences.test.ts`
- `backend/src/__tests__/transaction.test.ts`
- `backend/src/__tests__/webauthn.test.ts`
- `backend/src/__tests__/weeklyHabit.test.ts`
- `backend/src/__tests__/wrapped.test.ts`
- `backend/src/__tests__/zeroBasedAutoBalance.test.ts`

---

## `backend/src/__tests__/accountDeletion.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PushSubscriptionModel } from '../models/PushSubscription.model';
import { UserModel } from '../models/User.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app)
    .post('/api/auth/register')
    .set('x-test-rate-limit-key', `del-${email}`)
    .send({ email, password: 'Password123', displayName });
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('Suppression de compte RGPD — DELETE /api/auth/me (Étape 56)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      PushSubscriptionModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('refuse sans JWT (401), mauvais mot de passe (401) ou mauvaise confirmation (400)', async () => {
    const user = await registerUser('del-guard@eparnio.test', 'Alice');

    const unauth = await request(app)
      .delete('/api/auth/me')
      .send({ currentPassword: 'Password123', confirmation: 'SUPPRIMER' });
    expect(unauth.status).toBe(401);

    const badConfirm = await request(app)
      .delete('/api/auth/me')
      .set('Authorization', `Bearer ${user.token}`)
      .send({ currentPassword: 'Password123', confirmation: 'OUI' });
    expect(badConfirm.status).toBe(400);

    const badPass = await request(app)
      .delete('/api/auth/me')
      .set('Authorization', `Bearer ${user.token}`)
      .send({ currentPassword: 'WrongPassword1', confirmation: 'SUPPRIMER' });
    expect(badPass.status).toBe(401);
  });

  it('supprime en cascade le budget personnel et transfère automatiquement la propriété d’un budget partagé', async () => {
    const owner = await registerUser('del-owner@eparnio.test', 'Alice');
    const partner = await registerUser('del-partner@eparnio.test', 'Bob');

    // Créer un budget partagé où Alice est owner et Bob est editor
    const sharedBudget = await BudgetModel.create({
      name: 'Foyer Commun',
      type: 'shared',
      ownerId: new mongoose.Types.ObjectId(owner.userId),
      members: [
        {
          userId: new mongoose.Types.ObjectId(owner.userId),
          role: 'owner',
          color: '#7C3AED',
          declaredMonthlyIncome: 0
        },
        {
          userId: new mongoose.Types.ObjectId(partner.userId),
          role: 'editor',
          color: '#22C55E',
          declaredMonthlyIncome: 0
        }
      ]
    });

    // Ajouter un abonnement Push pour Alice
    await PushSubscriptionModel.create({
      userId: new mongoose.Types.ObjectId(owner.userId),
      endpoint: 'https://push.example.com/alice',
      keys: { p256dh: 'key1', auth: 'auth1' }
    });

    const res = await request(app)
      .delete('/api/auth/me')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ currentPassword: 'Password123', confirmation: 'SUPPRIMER' });

    expect(res.status).toBe(200);
    expect(res.body.summary).toEqual({
      deletedBudgetsCount: 1,
      transferredBudgetsCount: 1,
      leftSharedBudgetsCount: 0
    });

    // Compte Alice, budget perso et push supprimés
    expect(await UserModel.findById(owner.userId)).toBeNull();
    expect(await BudgetModel.findById(owner.budgetId)).toBeNull();
    expect(await PushSubscriptionModel.countDocuments({ userId: owner.userId })).toBe(0);

    // Budget partagé préservé et transféré à Bob (qui devient owner)
    const updatedShared = await BudgetModel.findById(sharedBudget._id);
    expect(updatedShared).not.toBeNull();
    expect(updatedShared?.ownerId.toString()).toBe(partner.userId);
    expect(updatedShared?.members).toHaveLength(1);
    expect(updatedShared?.members[0].userId.toString()).toBe(partner.userId);
    expect(updatedShared?.members[0].role).toBe('owner');
  });
});

```

---

## `backend/src/__tests__/ageOfMoney.test.ts`

```ts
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
import { computeAgeOfMoneyFromFlows } from '../services/ageOfMoney.service';

describe('Service Âge de l’Argent (FIFO)', () => {
  it('retourne le statut learning si moins de 10 sorties ou aucun revenu perçu', () => {
    const noIncome = computeAgeOfMoneyFromFlows(
      [],
      Array.from({ length: 12 }, (_, idx) => ({
        amount: 20,
        date: new Date(Date.UTC(2026, 0, idx + 1))
      }))
    );
    expect(noIncome.ageDays).toBeNull();
    expect(noIncome.status).toBe('learning');
    expect(noIncome.inflowsCount).toBe(0);

    const tooFewOutflows = computeAgeOfMoneyFromFlows(
      [{ amount: 2000, date: new Date(Date.UTC(2026, 0, 1)) }],
      Array.from({ length: 5 }, (_, idx) => ({
        amount: 50,
        date: new Date(Date.UTC(2026, 0, idx + 2))
      }))
    );
    expect(tooFewOutflows.ageDays).toBeNull();
    expect(tooFewOutflows.status).toBe('learning');
    expect(tooFewOutflows.sampleSize).toBe(5);
    expect(tooFewOutflows.minSamples).toBe(10);
  });

  it('calcule correctement la moyenne FIFO sur 1 revenu et 10 dépenses (flux tendu < 15 j)', () => {
    const inflows = [{ amount: 2000, date: new Date(Date.UTC(2026, 0, 1)) }];
    // 10 dépenses de 100 € du 2 au 11 janvier -> âges de 1 à 10 jours -> moyenne = 5.5 -> arrondi 6
    const outflows = Array.from({ length: 10 }, (_, idx) => ({
      amount: 100,
      date: new Date(Date.UTC(2026, 0, idx + 2))
    }));

    const result = computeAgeOfMoneyFromFlows(inflows, outflows);
    expect(result.ageDays).toBe(6);
    expect(result.status).toBe('tight');
    expect(result.sampleSize).toBe(10);
    expect(result.deltaDays).toBeNull();
  });

  it('gère le chevauchement de 2 revenus consécutifs (moyenne pondérée) et le statut target_reached (≥ 30 j)', () => {
    // Revenu 1 : 1 000 € le 1er janvier ; Revenu 2 : 1 000 € le 1er février
    const inflows = [
      { amount: 1000, date: new Date(Date.UTC(2026, 0, 1)) },
      { amount: 1000, date: new Date(Date.UTC(2026, 1, 1)) }
    ];
    // 9 dépenses de 100 € le 15 février (consomment 900 € du 1er janv -> 45 j chacune)
    // 10e dépense de 200 € le 15 février : 100 € du 1er janv (45 j) + 100 € du 1er fév (14 j) -> 29.5 j
    // Moyenne sur les 10 = (9 * 45 + 29.5) / 10 = 43.45 -> 43 j
    const outflows = [
      ...Array.from({ length: 9 }, () => ({
        amount: 100,
        date: new Date(Date.UTC(2026, 1, 15))
      })),
      { amount: 200, date: new Date(Date.UTC(2026, 1, 15)) }
    ];

    const result = computeAgeOfMoneyFromFlows(inflows, outflows);
    expect(result.ageDays).toBe(43);
    expect(result.status).toBe('target_reached');
  });

  it('calcule le deltaDays lorsque au moins 20 sorties existent (fenêtre actuelle vs précédente)', () => {
    const inflows = [{ amount: 5000, date: new Date(Date.UTC(2026, 0, 1)) }];
    // 10 premières sorties à J+10, 10 suivantes à J+25 -> ageDays = 25, deltaDays = +15, status = growing
    const outflows = [
      ...Array.from({ length: 10 }, () => ({
        amount: 50,
        date: new Date(Date.UTC(2026, 0, 11))
      })),
      ...Array.from({ length: 10 }, () => ({
        amount: 50,
        date: new Date(Date.UTC(2026, 0, 26))
      }))
    ];

    const result = computeAgeOfMoneyFromFlows(inflows, outflows);
    expect(result.ageDays).toBe(25);
    expect(result.status).toBe('growing');
    expect(result.deltaDays).toBe(15);
  });
});

describe('API /api/periods/:periodId/analytics — exposition de ageOfMoney', () => {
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

  it('retourne ageOfMoney dans /analytics en ignorant les revenus/charges non pointés', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'age@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alice',
      budgetStartDay: 1
    });
    const token = ownerRes.body.token as string;
    const budgetId = ownerRes.body.defaultBudget.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=2`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    // 1 revenu perçu le 1er février
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3000,
        date: '2026-02-01T12:00:00.000Z',
        isPaid: true
      });

    // 1 revenu NON perçu (doit être ignoré)
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Prime future',
        allocatedAmount: 500,
        date: '2026-01-01T12:00:00.000Z',
        isPaid: false
      });

    // 1 enveloppe variable + 10 dépenses le 21 février (20 jours après le 1er février)
    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 600
      });
    const envelopeId = envRes.body.envelope.id as string;

    for (let i = 0; i < 10; i += 1) {
      await request(app)
        .post(`/api/periods/${periodId}/transactions`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          envelopeId,
          type: 'expense',
          amount: 25,
          label: `Achat ${i + 1}`,
          date: '2026-02-21T12:00:00.000Z'
        });
    }

    const analyticsRes = await request(app)
      .get(`/api/periods/${periodId}/analytics`)
      .set('Authorization', `Bearer ${token}`);

    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.analytics.ageOfMoney).toEqual({
      ageDays: 20,
      status: 'growing',
      sampleSize: 10,
      minSamples: 10,
      inflowsCount: 1,
      deltaDays: null
    });
  });
});

```

---

## `backend/src/__tests__/analytics.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

describe('API Analyses & Budget Quotidien (/api/periods/:periodId/analytics)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await TransactionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('calcule exactement la synthèse Finzee, le budget quotidien (28 j / 39,88 €) et les % Fixe/Variable/Épargne', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'johann@eparnio.fr',
      password: 'Password123!',
      displayName: 'Johann',
      budgetStartDay: 1
    });
    const token = ownerRes.body.token as string;
    const budgetId = ownerRes.body.defaultBudget.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=9`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    // 1. Revenus : 2150,50 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire Johann',
        allocatedAmount: 2150.5,
        icon: '💵',
        color: '#16A34A'
      });

    // 2. Dépenses fixes : 864,99 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer & charges',
        allocatedAmount: 864.99,
        icon: '🏠',
        color: '#4F46E5'
      });

    // 3. Enveloppe variable (plafond 1163,51 € pour équilibrer Base Zéro à 0 €) + 47,00 € dépensés
    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 1163.51,
        icon: '🛒',
        color: '#0EA5E9'
      });
    const coursesEnvelopeId = envRes.body.envelope.id as string;

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        amount: 47,
        label: 'Primeur',
        date: '2025-09-02T12:00:00.000Z'
      });

    // 4. Épargne : 122,00 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'savings',
        name: 'Livret A',
        allocatedAmount: 122,
        icon: '🐷',
        color: '#22C55E'
      });

    // Appel analytics au 3 septembre 2025 (28 jours restants inclus dans septembre 2025)
    const analyticsRes = await request(app)
      .get(
        `/api/periods/${periodId}/analytics?referenceDate=${encodeURIComponent(
          '2025-09-03T12:00:00.000Z'
        )}`
      )
      .set('Authorization', `Bearer ${token}`);

    expect(analyticsRes.status).toBe(200);
    const { analytics } = analyticsRes.body;

    expect(analytics.budgetType).toBe('personal');
    expect(analytics.cashFlow).toEqual({
      plannedIncome: 2150.5,
      plannedFixedCharges: 864.99,
      plannedEnvelopes: 1163.51,
      spentVariables: 47,
      plannedSavings: 122,
      remainingToLive: 1116.51
    });

    expect(analytics.dailyBudget.totalDays).toBe(30);
    expect(analytics.dailyBudget.daysRemaining).toBe(28);
    expect(analytics.dailyBudget.dailyAmount).toBe(39.88);

    expect(analytics.allocation.totalOutflows).toBe(1033.99);
    expect(analytics.allocation.items).toEqual([
      expect.objectContaining({
        key: 'fixed',
        label: 'Fixe',
        color: '#8B5CF6',
        amount: 864.99,
        percentage: 83.7
      }),
      expect.objectContaining({
        key: 'variable',
        label: 'Variable',
        color: '#3B82F6',
        amount: 47,
        percentage: 4.5
      }),
      expect.objectContaining({
        key: 'savings',
        label: 'Épargne',
        color: '#22C55E',
        amount: 122,
        percentage: 11.8
      })
    ]);

    expect(analytics.zeroBased).toEqual({
      plannedIncome: 2150.5,
      totalAllocated: 2150.5,
      remainingToAllocate: 0,
      isBalanced: true
    });

    // Cas limites de dates : avant le début du cycle -> totalDays = 30 ; après la fin -> 0 jours et 0 €
    const beforeCycleRes = await request(app)
      .get(
        `/api/periods/${periodId}/analytics?referenceDate=${encodeURIComponent(
          '2025-08-25T10:00:00.000Z'
        )}`
      )
      .set('Authorization', `Bearer ${token}`);
    expect(beforeCycleRes.status).toBe(200);
    expect(beforeCycleRes.body.analytics.dailyBudget.daysRemaining).toBe(30);

    const afterCycleRes = await request(app)
      .get(
        `/api/periods/${periodId}/analytics?referenceDate=${encodeURIComponent(
          '2025-10-05T10:00:00.000Z'
        )}`
      )
      .set('Authorization', `Bearer ${token}`);
    expect(afterCycleRes.status).toBe(200);
    expect(afterCycleRes.body.analytics.dailyBudget.daysRemaining).toBe(0);
    expect(afterCycleRes.body.analytics.dailyBudget.dailyAmount).toBe(0);
  });

  it('calcule le bilan comparatif par membre en budget partagé et applique le contrôle d’accès', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'alex@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alex',
      avatarEmoji: '🦊',
      budgetStartDay: 1
    });
    const ownerToken = ownerRes.body.token as string;
    const ownerId = ownerRes.body.user.id as string;

    const partnerRes = await request(app).post('/api/auth/register').send({
      email: 'camille@eparnio.fr',
      password: 'Password123!',
      displayName: 'Camille',
      avatarEmoji: '🐼',
      budgetStartDay: 1
    });
    const partnerId = partnerRes.body.user.id as string;

    const outsiderRes = await request(app).post('/api/auth/register').send({
      email: 'outsider@eparnio.fr',
      password: 'Password123!',
      displayName: 'Outsider'
    });
    const outsiderToken = outsiderRes.body.token as string;

    const sharedRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Foyer Alex & Camille', type: 'shared', budgetStartDay: 1 });
    const sharedBudgetId = sharedRes.body.budget.id as string;

    await BudgetModel.findByIdAndUpdate(sharedBudgetId, {
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(partnerId),
          role: 'editor',
          color: '#EC4899',
          declaredMonthlyIncome: 2000,
          joinedAt: new Date()
        }
      }
    });

    const periodRes = await request(app)
      .get(`/api/budgets/${sharedBudgetId}/periods/by-month?year=2026&month=11`)
      .set('Authorization', `Bearer ${ownerToken}`);
    const periodId = periodRes.body.period.id as string;

    // Apports : Alex 2400 €, Camille 1600 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'income',
        name: 'Apport Alex',
        allocatedAmount: 2400,
        memberId: ownerId
      });

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'income',
        name: 'Apport Camille',
        allocatedAmount: 1600,
        memberId: partnerId
      });

    // Charge fixe payée par Alex : 1000 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 1000,
        memberId: ownerId
      });

    // Dépenses variables : Camille paie 250 € de courses (avec remboursement 50 € -> 200 € net), Alex paie 100 €
    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 600
      });
    const coursesId = envRes.body.envelope.id as string;

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        envelopeId: coursesId,
        amount: 250,
        label: 'Supermarché',
        paidByUserId: partnerId
      });

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        envelopeId: coursesId,
        type: 'income',
        amount: 50,
        label: 'Avoir carte',
        paidByUserId: partnerId
      });

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        envelopeId: coursesId,
        amount: 100,
        label: 'Boulangerie',
        paidByUserId: ownerId
      });

    // Épargne commune versée par Camille : 200 € (sans transaction enfant -> via memberId)
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'savings',
        name: 'Projet Vacances',
        allocatedAmount: 200,
        memberId: partnerId
      });

    const res = await request(app)
      .get(`/api/periods/${periodId}/analytics`)
      .set('Authorization', `Bearer ${ownerToken}`);

    expect(res.status).toBe(200);
    const { analytics } = res.body;
    expect(analytics.budgetType).toBe('shared');
    expect(analytics.memberBreakdown).toHaveLength(2);

    const alexRow = analytics.memberBreakdown.find(
      (item: { userId: string }) => item.userId === ownerId
    );
    const camilleRow = analytics.memberBreakdown.find(
      (item: { userId: string }) => item.userId === partnerId
    );

    expect(alexRow).toMatchObject({
      displayName: 'Alex',
      avatarEmoji: '🦊',
      incomeContributed: 2400,
      fixedChargesPaid: 1000,
      variableExpensesPaid: 100,
      savingsContributed: 0,
      expensesPaid: 1100,
      netBalance: 1300,
      incomeSharePercentage: 60,
      expensesSharePercentage: 73.3
    });

    expect(camilleRow).toMatchObject({
      displayName: 'Camille',
      avatarEmoji: '🐼',
      incomeContributed: 1600,
      fixedChargesPaid: 0,
      variableExpensesPaid: 200,
      savingsContributed: 200,
      expensesPaid: 400,
      netBalance: 1200,
      incomeSharePercentage: 40,
      expensesSharePercentage: 26.7
    });

    // Contrôle d'accès & identifiants invalides / absents
    const forbiddenRes = await request(app)
      .get(`/api/periods/${periodId}/analytics`)
      .set('Authorization', `Bearer ${outsiderToken}`);
    expect(forbiddenRes.status).toBe(403);

    const notFoundRes = await request(app)
      .get(`/api/periods/${new mongoose.Types.ObjectId().toString()}/analytics`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(notFoundRes.status).toBe(404);

    const badIdRes = await request(app)
      .get('/api/periods/invalid-id/analytics')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(badIdRes.status).toBe(400);
  });

  it('reflète un remboursement supérieur aux dépenses dans memberBreakdown sans altérer plannedIncome ni le Donut', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'nina@eparnio.fr',
      password: 'Password123!',
      displayName: 'Nina',
      budgetStartDay: 1
    });
    const ownerToken = ownerRes.body.token as string;
    const ownerId = ownerRes.body.user.id as string;

    const partnerRes = await request(app).post('/api/auth/register').send({
      email: 'leo@eparnio.fr',
      password: 'Password123!',
      displayName: 'Léo',
      budgetStartDay: 1
    });
    const partnerId = partnerRes.body.user.id as string;

    const sharedRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Foyer Nina & Léo', type: 'shared', budgetStartDay: 1 });
    const sharedBudgetId = sharedRes.body.budget.id as string;

    await BudgetModel.findByIdAndUpdate(sharedBudgetId, {
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(partnerId),
          role: 'editor',
          color: '#38BDF8',
          declaredMonthlyIncome: 2000,
          joinedAt: new Date()
        }
      }
    });

    const periodRes = await request(app)
      .get(`/api/budgets/${sharedBudgetId}/periods/by-month?year=2026&month=11`)
      .set('Authorization', `Bearer ${ownerToken}`);
    const periodId = periodRes.body.period.id as string;

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'income',
        name: 'Apport Nina',
        allocatedAmount: 2000,
        memberId: ownerId
      });

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Assurance santé',
        allocatedAmount: 100,
        memberId: ownerId
      });

    const santeRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Santé',
        allocatedAmount: 150
      });
    const santeId = santeRes.body.envelope.id as string;

    // Nina dépense 20 € puis reçoit un remboursement mutuelle de 80 € (variable net = -60 €, fixed = 100 € -> expensesPaid = 40 €)
    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        envelopeId: santeId,
        type: 'expense',
        amount: 20,
        label: 'Pharmacie',
        paidByUserId: ownerId
      });

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        envelopeId: santeId,
        type: 'income',
        amount: 80,
        label: 'Remboursement mutuelle',
        paidByUserId: ownerId,
        notes: 'Remboursement optique mois précédent'
      });

    const analyticsRes = await request(app)
      .get(`/api/periods/${periodId}/analytics`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(analyticsRes.status).toBe(200);

    const { analytics } = analyticsRes.body;
    expect(analytics.cashFlow.plannedIncome).toBe(2000);
    expect(analytics.cashFlow.spentVariables).toBe(-60);
    // Donut : variable clamped >= 0
    const variableSlice = analytics.allocation.items.find(
      (item: { key: string }) => item.key === 'variable'
    );
    expect(variableSlice.amount).toBe(0);

    const ninaRow = analytics.memberBreakdown.find(
      (item: { userId: string }) => item.userId === ownerId
    );
    expect(ninaRow).toMatchObject({
      incomeContributed: 2000,
      fixedChargesPaid: 100,
      variableExpensesPaid: -60,
      expensesPaid: 40,
      netBalance: 1960
    });
  });
});

```

---

## `backend/src/__tests__/anomalyDetection.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { computeMedian } from '../services/anomalyDetection.service';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 34 — Détection des Dépenses Atypiques (Backend)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('calcule correctement la médiane', () => {
    expect(computeMedian([])).toBe(0);
    expect(computeMedian([10, 30, 20])).toBe(20);
    expect(computeMedian([10, 20, 30, 40])).toBe(25);
  });

  it('détecte les anomalies sur une période et permet de les acquitter', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'anomalies@eparnio.fr',
      password: 'Password123!',
      displayName: 'Nina',
      budgetStartDay: 1
    });
    const token = (reg.body.accessToken ?? reg.body.token) as string;

    const budgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Budget Perso', type: 'personal' });
    const budgetId = (budgetRes.body.budget?.id ?? budgetRes.body.id) as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = (periodRes.body.period?.id ?? periodRes.body.id) as string;

    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Courses', pillar: 'variable_envelope', allocatedAmount: 300 });
    const envId = (envRes.body.envelope?.id ?? envRes.body.id) as string;

    // 5 petites dépenses normales (~20 €) + 1 grosse dépense atypique (180 € > 50% du budget)
    for (let i = 0; i < 5; i += 1) {
      await request(app)
        .post(`/api/periods/${periodId}/transactions`)
        .set('Authorization', `Bearer ${token}`)
        .send({ envelopeId: envId, amount: 20, label: 'Boulangerie' });
    }

    const bigTxRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: envId, amount: 180, label: 'Épicerie Fine' });
    const bigTxId = bigTxRes.body.transaction.id as string;

    const anomaliesRes = await request(app)
      .get(`/api/periods/${periodId}/transactions/anomalies`)
      .set('Authorization', `Bearer ${token}`);

    expect(anomaliesRes.status).toBe(200);
    expect(anomaliesRes.body.anomalies.length).toBeGreaterThanOrEqual(1);
    expect(anomaliesRes.body.anomalies[0]).toMatchObject({
      transactionId: bigTxId,
      label: 'Épicerie Fine',
      severity: 'warning'
    });
    expect(anomaliesRes.body.envelopeThresholds[envId].warningThreshold).toBe(40);

    // Acquitter l'alerte
    const dismissRes = await request(app)
      .patch(`/api/periods/${periodId}/transactions/${bigTxId}/dismiss-anomaly`)
      .set('Authorization', `Bearer ${token}`);
    expect(dismissRes.status).toBe(200);

    const anomaliesAfter = await request(app)
      .get(`/api/periods/${periodId}/transactions/anomalies`)
      .set('Authorization', `Bearer ${token}`);
    expect(
      anomaliesAfter.body.anomalies.some((a: { transactionId: string }) => a.transactionId === bigTxId)
    ).toBe(false);
  });
});

```

---

## `backend/src/__tests__/appObservability.test.ts`

```ts
import express from 'express';
import request from 'supertest';
import { Types } from 'mongoose';
import { describe, expect, it } from 'vitest';
import { compressionMiddleware } from '../middlewares/compression.middleware';
import { requestLoggerMiddleware } from '../middlewares/requestLogger.middleware';
import type { IBudget } from '../models/Budget.model';
import {
  buildRecoveryKeyHint,
  generateRecoveryKey,
  isValidRegistrationInviteCode,
  normalizeRecoveryKey
} from '../services/auth.service';
import {
  buildTransactionListFilter,
  resolveValidPaidByMemberId
} from '../services/transaction.service';
import { redactSensitiveData } from '../utils/logger';

describe('Observabilité, Compression HTTP & Services extraits (Étape 78)', () => {
  it('attache un X-Request-Id généré ou propagé sur chaque réponse', async () => {
    const app = express();
    app.use(requestLoggerMiddleware);
    app.get('/ping', (_req, res) => res.json({ ok: true }));

    const resAuto = await request(app).get('/ping');
    expect(resAuto.status).toBe(200);
    expect(resAuto.headers['x-request-id']).toBeTruthy();

    const resCustom = await request(app).get('/ping').set('X-Request-Id', 'req-eparnio-123');
    expect(resCustom.headers['x-request-id']).toBe('req-eparnio-123');
  });

  it('compresse en gzip les réponses JSON >= 1024 octets et exclut text/event-stream (SSE)', async () => {
    const app = express();
    app.use(compressionMiddleware);
    app.get('/large-json', (_req, res) => {
      res.json({ items: Array.from({ length: 120 }, (_, i) => ({ id: i, label: `Item ${i}` })) });
    });
    app.get('/sse', (_req, res) => {
      res.setHeader('Content-Type', 'text/event-stream');
      res.send(`data: ${'x'.repeat(2000)}\n\n`);
    });

    const jsonRes = await request(app).get('/large-json').set('Accept-Encoding', 'gzip');
    expect(jsonRes.status).toBe(200);
    expect(jsonRes.headers['content-encoding']).toBe('gzip');
    expect(jsonRes.headers['vary']).toContain('Accept-Encoding');
    expect(jsonRes.body.items).toHaveLength(120);

    const sseRes = await request(app).get('/sse').set('Accept-Encoding', 'gzip');
    expect(sseRes.status).toBe(200);
    expect(sseRes.headers['content-encoding']).toBeUndefined();
  });

  it('masque récursivement les champs sensibles dans le logger structuré', () => {
    const sanitized = redactSensitiveData({
      method: 'POST',
      password: 'Secret123!',
      nested: { authorization: 'Bearer abc', token: 'xyz', ok: true }
    }) as Record<string, unknown>;

    expect(sanitized.password).toBe('[REDACTED]');
    expect((sanitized.nested as Record<string, unknown>).authorization).toBe('[REDACTED]');
    expect((sanitized.nested as Record<string, unknown>).token).toBe('[REDACTED]');
    expect((sanitized.nested as Record<string, unknown>).ok).toBe(true);
  });

  it('valide les helpers extraits de auth.service.ts', () => {
    const key = generateRecoveryKey();
    expect(key).toMatch(/^EPAR-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    expect(normalizeRecoveryKey(` ${key.toLowerCase()} `)).toBe(key.replace(/-/g, ''));
    expect(buildRecoveryKeyHint(key)).toBe(`EPAR-••••-${key.slice(-4)}`);

    expect(isValidRegistrationInviteCode('EPARNIO-2026', 'EPARNIO-2026')).toBe(true);
    expect(isValidRegistrationInviteCode('WRONG', 'EPARNIO-2026')).toBe(false);
    expect(isValidRegistrationInviteCode(undefined, undefined)).toBe(true);
  });

  it('valide les helpers extraits de transaction.service.ts', () => {
    const memberId = new Types.ObjectId();
    const otherId = new Types.ObjectId();
    const fakeBudget = {
      members: [{ userId: memberId, role: 'owner' }]
    } as unknown as IBudget;

    expect(resolveValidPaidByMemberId(fakeBudget, undefined, memberId.toString()).toString()).toBe(
      memberId.toString()
    );
    expect(() =>
      resolveValidPaidByMemberId(fakeBudget, otherId.toString(), memberId.toString())
    ).toThrow('Le membre payeur');

    const periodId = new Types.ObjectId();
    const filter = buildTransactionListFilter({
      budgetPeriodId: periodId,
      envelopeId: memberId.toString(),
      type: 'expense'
    });
    expect(filter.budgetPeriodId).toBe(periodId);
    expect(filter.type).toBe('expense');
    expect((filter.envelopeId as Types.ObjectId).toString()).toBe(memberId.toString());
  });
});

```

---

## `backend/src/__tests__/auth-budget.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import net from 'node:net';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { parseEnvConfig } from '../config/env';
import { signAccessToken } from '../middlewares/auth.middleware';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { sendSmtpMail, setEmailSenderForTests } from '../services/email.service';

describe('API Authentification JWT & Multi-Budgets (/api/auth & /api/budgets)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    setEmailSenderForTests(null);
    resetAllRateLimiters();
    await TransactionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function registerSampleUser(overrides?: {
    email?: string;
    password?: string;
    displayName?: string;
    budgetStartDay?: number;
  }) {
    return request(app)
      .post('/api/auth/register')
      .send({
        email: overrides?.email ?? 'camille@eparnio.fr',
        password: overrides?.password ?? 'MonMotDePasse123!',
        displayName: overrides?.displayName ?? 'Camille',
        avatarEmoji: '👩',
        budgetStartDay: overrides?.budgetStartDay ?? 28
      });
  }

  describe('POST /api/auth/register & POST /api/auth/login', () => {
    it('inscrit un utilisateur, génère une clé de récupération hachée, crée son Budget Perso et exclut les secrets', async () => {
      const res = await registerSampleUser();

      expect(res.status).toBe(201);
      expect(res.body.status).toBe('ok');
      expect(res.body.token).toEqual(expect.any(String));
      expect(res.body.recoveryKey).toMatch(/^EPAR-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
      expect(res.body.user).toMatchObject({
        email: 'camille@eparnio.fr',
        displayName: 'Camille',
        avatarEmoji: '👩',
        recoveryKeyHint: `EPAR-••••-${String(res.body.recoveryKey).slice(-4)}`,
        hasCompletedOnboarding: false,
        preferences: {
          currency: 'EUR',
          budgetStartDay: 28,
          theme: 'light'
        }
      });
      expect(res.body.user.passwordHash).toBeUndefined();
      expect(res.body.user.recoveryKeyHash).toBeUndefined();
      expect(res.body.defaultBudget).toMatchObject({
        name: 'Budget Perso',
        type: 'personal',
        budgetStartDay: 28
      });
      expect(res.body.defaultBudget.members[0].role).toBe('owner');
    });

    it('rejette une inscription avec e-mail existant (409) ou mot de passe faible sans majuscule/minuscule/chiffre (400)', async () => {
      await registerSampleUser();

      const duplicateRes = await registerSampleUser();
      expect(duplicateRes.status).toBe(409);

      const shortPassRes = await request(app).post('/api/auth/register').send({
        email: 'autre1@eparnio.fr',
        password: '123',
        displayName: 'Autre'
      });
      expect(shortPassRes.status).toBe(400);

      const noUpperPassRes = await request(app).post('/api/auth/register').send({
        email: 'autre2@eparnio.fr',
        password: 'password123',
        displayName: 'Autre'
      });
      expect(noUpperPassRes.status).toBe(400);

      const noDigitPassRes = await request(app).post('/api/auth/register').send({
        email: 'autre3@eparnio.fr',
        password: 'PasswordSansChiffre',
        displayName: 'Autre'
      });
      expect(noDigitPassRes.status).toBe(400);
    });

    it('connecte un utilisateur existant et rejette un mauvais mot de passe (401)', async () => {
      await registerSampleUser();

      const okRes = await request(app).post('/api/auth/login').send({
        email: 'camille@eparnio.fr',
        password: 'MonMotDePasse123!'
      });
      expect(okRes.status).toBe(200);
      expect(okRes.body.token).toEqual(expect.any(String));
      expect(okRes.body.user.displayName).toBe('Camille');

      const badPassRes = await request(app).post('/api/auth/login').send({
        email: 'camille@eparnio.fr',
        password: 'MauvaisMotDePasse'
      });
      expect(badPassRes.status).toBe(401);
    });
  });

  describe('GET / PATCH /api/auth/me & PATCH /api/auth/password', () => {
    it('protège /me par JWT puis récupère et met à jour profil, onboarding et jour de paie', async () => {
      const noTokenRes = await request(app).get('/api/auth/me');
      expect(noTokenRes.status).toBe(401);

      const invalidTokenRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.jwt.token');
      expect(invalidTokenRes.status).toBe(401);

      const regRes = await registerSampleUser({ budgetStartDay: 1 });
      const token = regRes.body.token as string;
      const budgetId = regRes.body.defaultBudget.id as string;

      const meRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);
      expect(meRes.status).toBe(200);
      expect(meRes.body.user.email).toBe('camille@eparnio.fr');

      const patchRes = await request(app)
        .patch('/api/auth/me')
        .set('Authorization', `Bearer ${token}`)
        .send({
          displayName: 'Camille M.',
          avatarEmoji: '🦊',
          hasCompletedOnboarding: true,
          budgetStartDay: 25,
          theme: 'dark'
        });

      expect(patchRes.status).toBe(200);
      expect(patchRes.body.user).toMatchObject({
        displayName: 'Camille M.',
        avatarEmoji: '🦊',
        hasCompletedOnboarding: true,
        preferences: {
          budgetStartDay: 25,
          theme: 'dark',
          currency: 'EUR'
        }
      });

      const updatedBudget = await BudgetModel.findById(budgetId);
      expect(updatedBudget?.budgetStartDay).toBe(25);
    });

    it('met à jour le mot de passe en session authentifiée en vérifiant currentPassword', async () => {
      const regRes = await registerSampleUser();
      const token = regRes.body.token as string;

      const missingCurrentRes = await request(app)
        .patch('/api/auth/password')
        .set('Authorization', `Bearer ${token}`)
        .send({ newPassword: 'NouveauPassword456!' });
      expect(missingCurrentRes.status).toBe(400);

      const wrongCurrentRes = await request(app)
        .patch('/api/auth/password')
        .set('Authorization', `Bearer ${token}`)
        .send({
          currentPassword: 'MauvaisPassword',
          newPassword: 'NouveauPassword456!'
        });
      expect(wrongCurrentRes.status).toBe(401);

      const updateOkRes = await request(app)
        .patch('/api/auth/password')
        .set('Authorization', `Bearer ${token}`)
        .send({
          currentPassword: 'MonMotDePasse123!',
          newPassword: 'NouveauPassword456!'
        });
      expect(updateOkRes.status).toBe(200);
      expect(typeof updateOkRes.body.token).toBe('string');

      // L'ancien JWT est révoqué dès le changement de mot de passe (tokenVersion incrémenté)
      const oldTokenMeRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);
      expect(oldTokenMeRes.status).toBe(401);

      // Le nouveau JWT renvoyé reste valide
      const newTokenMeRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${updateOkRes.body.token}`);
      expect(newTokenMeRes.status).toBe(200);

      const loginNewRes = await request(app).post('/api/auth/login').send({
        email: 'camille@eparnio.fr',
        password: 'NouveauPassword456!'
      });
      expect(loginNewRes.status).toBe(200);
    });

    it('exige une clé de récupération valide pour réinitialiser le mot de passe et permet sa régénération', async () => {
      const regRes = await registerSampleUser();
      const firstRecoveryKey = regRes.body.recoveryKey as string;
      const initialToken = regRes.body.token as string;
      expect(firstRecoveryKey).toMatch(/^EPAR-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

      // Sans clé de récupération ni mot de passe actuel -> 401
      const missingProofRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        newPassword: 'NouveauPassword789!'
      });
      expect(missingProofRes.status).toBe(401);

      // Avec une mauvaise clé de récupération -> 401
      const wrongKeyRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        recoveryKey: 'EPAR-0000-0000',
        newPassword: 'NouveauPassword789!'
      });
      expect(wrongKeyRes.status).toBe(401);

      // Mot de passe trop faible -> 400
      const weakPwdRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        recoveryKey: firstRecoveryKey,
        newPassword: 'faible'
      });
      expect(weakPwdRes.status).toBe(400);

      // Avec la clé valide saisie en minuscules et avec espaces -> 200
      const formattedKey = ` ${firstRecoveryKey.toLowerCase()} `;
      const resetRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        recoveryKey: formattedKey,
        newPassword: 'NouveauPassword789!'
      });
      expect(resetRes.status).toBe(200);

      // L'ancien JWT émis avant le reset est révoqué
      const oldJwtAfterReset = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${initialToken}`);
      expect(oldJwtAfterReset.status).toBe(401);

      // Connexion avec le nouveau mot de passe
      const loginRes = await request(app).post('/api/auth/login').send({
        email: 'camille@eparnio.fr',
        password: 'NouveauPassword789!'
      });
      expect(loginRes.status).toBe(200);
      const freshToken = loginRes.body.token as string;

      // Régénération de la clé de récupération via POST /api/auth/recovery-key
      const regenRes = await request(app)
        .post('/api/auth/recovery-key')
        .set('Authorization', `Bearer ${freshToken}`)
        .send();
      expect(regenRes.status).toBe(200);
      const secondRecoveryKey = regenRes.body.recoveryKey as string;
      expect(secondRecoveryKey).toMatch(/^EPAR-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
      expect(secondRecoveryKey).not.toBe(firstRecoveryKey);

      // L'ancienne clé de récupération ne fonctionne plus
      const oldKeyReuseRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        recoveryKey: firstRecoveryKey,
        newPassword: 'EncoreAutrePassword1!'
      });
      expect(oldKeyReuseRes.status).toBe(401);

      // La nouvelle clé de récupération fonctionne
      const newKeyResetRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        recoveryKey: secondRecoveryKey,
        newPassword: 'EncoreAutrePassword1!'
      });
      expect(newKeyResetRes.status).toBe(200);
    });
  });

  describe('CRUD /api/budgets & Contrôle d’accès', () => {
    it('gère la liste, création, renommage et suppression avec vérification propriétaire', async () => {
      const regA = await registerSampleUser({ email: 'alice@eparnio.fr', displayName: 'Alice' });
      const regB = await registerSampleUser({ email: 'bob@eparnio.fr', displayName: 'Bob' });

      const tokenA = regA.body.token as string;
      const tokenB = regB.body.token as string;
      const defaultBudgetAId = regA.body.defaultBudget.id as string;

      // Impossible de supprimer le dernier budget
      const deleteLastRes = await request(app)
        .delete(`/api/budgets/${defaultBudgetAId}`)
        .set('Authorization', `Bearer ${tokenA}`);
      expect(deleteLastRes.status).toBe(400);

      // Création d'un second espace partagé
      const createRes = await request(app)
        .post('/api/budgets')
        .set('Authorization', `Bearer ${tokenA}`)
        .send({
          name: 'Budget Couple',
          type: 'shared',
          budgetStartDay: 27,
          contributionMode: 'income_prorata'
        });
      expect(createRes.status).toBe(201);
      const sharedBudgetId = createRes.body.budget.id as string;
      expect(createRes.body.budget.type).toBe('shared');

      // Liste des budgets de A (2 espaces)
      const listRes = await request(app)
        .get('/api/budgets')
        .set('Authorization', `Bearer ${tokenA}`);
      expect(listRes.status).toBe(200);
      expect(listRes.body.budgets).toHaveLength(2);

      // Un utilisateur tiers B ne peut pas modifier ni supprimer le budget de A
      const forbiddenPatch = await request(app)
        .patch(`/api/budgets/${sharedBudgetId}`)
        .set('Authorization', `Bearer ${tokenB}`)
        .send({ name: 'Piratage' });
      expect(forbiddenPatch.status).toBe(403);

      const forbiddenDelete = await request(app)
        .delete(`/api/budgets/${sharedBudgetId}`)
        .set('Authorization', `Bearer ${tokenB}`);
      expect(forbiddenDelete.status).toBe(403);

      // Renommage autorisé pour A
      const patchOk = await request(app)
        .patch(`/api/budgets/${sharedBudgetId}`)
        .set('Authorization', `Bearer ${tokenA}`)
        .send({ name: 'Budget Foyer', budgetStartDay: 15 });
      expect(patchOk.status).toBe(200);
      expect(patchOk.body.budget.name).toBe('Budget Foyer');
      expect(patchOk.body.budget.budgetStartDay).toBe(15);

      // Suppression autorisée de l'espace secondaire
      const deleteOk = await request(app)
        .delete(`/api/budgets/${sharedBudgetId}`)
        .set('Authorization', `Bearer ${tokenA}`);
      expect(deleteOk.status).toBe(200);

      // JWT portant un userId inexistant retourne 401 sur /me (Étape 58 : révocation stricte)
      const ghostToken = signAccessToken({
        id: new mongoose.Types.ObjectId().toString(),
        email: 'ghost@eparnio.fr'
      });
      const ghostMe = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${ghostToken}`);
      expect(ghostMe.status).toBe(401);
    });
  });

  describe('Étape 8 — Sécurisation : parseEnvConfig, Rate Limiter & Suppression en cascade', () => {
    it('valide JWT_SECRET en production via parseEnvConfig', () => {
      expect(() =>
        parseEnvConfig({
          NODE_ENV: 'production'
        })
      ).toThrow();

      expect(() =>
        parseEnvConfig({
          NODE_ENV: 'production',
          JWT_SECRET: 'eparnio-dev-secret-key-change-in-production'
        })
      ).toThrow();

      expect(() =>
        parseEnvConfig({
          NODE_ENV: 'production',
          JWT_SECRET: 'secret-trop-court'
        })
      ).toThrow();

      const validProd = parseEnvConfig({
        NODE_ENV: 'production',
        JWT_SECRET: 'un-secret-production-aleatoire-de-plus-de-32-caracteres!'
      });
      expect(validProd.NODE_ENV).toBe('production');
      expect(validProd.JWT_SECRET.length).toBeGreaterThanOrEqual(32);
      expect(validProd.JWT_EXPIRES_IN).toBe('24h');
      expect(validProd.BCRYPT_SALT_ROUNDS).toBe(10);
      expect(validProd.INVITE_CODE_TTL_HOURS).toBe(24);
      expect(validProd.RATE_LIMIT_WINDOW_MINUTES).toBe(15);
      expect(validProd.AUTH_RATE_LIMIT_MAX).toBe(20);
      expect(validProd.INVITE_RATE_LIMIT_MAX).toBe(15);
      expect(validProd.SMTP_TIMEOUT_MS).toBe(15000);
      expect(validProd.PASSWORD_RESET_MAX_ATTEMPTS).toBe(5);
      expect(validProd.JSON_BODY_LIMIT).toBe('1mb');

      const customEnv = parseEnvConfig({
        NODE_ENV: 'development',
        JWT_EXPIRES_IN: '7d',
        BCRYPT_SALT_ROUNDS: '12',
        INVITE_CODE_TTL_HOURS: '48',
        RATE_LIMIT_WINDOW_MINUTES: '30',
        AUTH_RATE_LIMIT_MAX: '50',
        INVITE_RATE_LIMIT_MAX: '25',
        SMTP_TIMEOUT_MS: '20000',
        PASSWORD_RESET_MAX_ATTEMPTS: '3',
        JSON_BODY_LIMIT: '2mb'
      });
      expect(customEnv).toMatchObject({
        JWT_EXPIRES_IN: '7d',
        BCRYPT_SALT_ROUNDS: 12,
        INVITE_CODE_TTL_HOURS: 48,
        RATE_LIMIT_WINDOW_MINUTES: 30,
        AUTH_RATE_LIMIT_MAX: 50,
        INVITE_RATE_LIMIT_MAX: 25,
        SMTP_TIMEOUT_MS: 20000,
        PASSWORD_RESET_MAX_ATTEMPTS: 3,
        JSON_BODY_LIMIT: '2mb'
      });

      expect(() =>
        parseEnvConfig({
          NODE_ENV: 'development',
          JWT_EXPIRES_IN: 'invalid-ttl'
        })
      ).toThrow();
    });

    it('applique le rate limiter (429 + Retry-After) après 20 tentatives sur /api/auth/login', async () => {
      await registerSampleUser();

      for (let i = 0; i < 20; i += 1) {
        const res = await request(app)
          .post('/api/auth/login')
          .set('x-test-rate-limit-key', 'brute-login-test')
          .send({
            email: 'camille@eparnio.fr',
            password: 'MauvaisPassword1!'
          });
        expect(res.status).toBe(401);
      }

      const blockedRes = await request(app)
        .post('/api/auth/login')
        .set('x-test-rate-limit-key', 'brute-login-test')
        .send({
          email: 'camille@eparnio.fr',
          password: 'MauvaisPassword1!'
        });
      expect(blockedRes.status).toBe(429);
      expect(blockedRes.headers['retry-after']).toBeDefined();
    });

    it('supprime en cascade périodes, enveloppes, transactions et épargnes lors de DELETE /api/budgets/:id', async () => {
      const regRes = await registerSampleUser();
      const token = regRes.body.token as string;
      const userId = regRes.body.user.id as string;

      const createBudgetRes = await request(app)
        .post('/api/budgets')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Budget À Supprimer', type: 'shared' });
      expect(createBudgetRes.status).toBe(201);
      const targetBudgetId = createBudgetRes.body.budget.id as string;

      const period = await BudgetPeriodModel.create({
        budgetId: targetBudgetId,
        year: 2025,
        month: 12,
        label: 'Décembre 2025',
        startDate: new Date('2025-12-01T00:00:00.000Z'),
        endDate: new Date('2025-12-31T23:59:59.999Z')
      });

      const envelope = await EnvelopeModel.create({
        budgetId: targetBudgetId,
        budgetPeriodId: period._id,
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#3B82F6',
        allocatedAmount: 300,
        spentOrPaidAmount: 50,
        date: new Date('2025-12-10T00:00:00.000Z')
      });

      await TransactionModel.create({
        budgetId: targetBudgetId,
        budgetPeriodId: period._id,
        envelopeId: envelope._id,
        authorId: userId,
        paidByUserId: userId,
        type: 'expense',
        amount: 50,
        label: 'Supermarché'
      });

      await SavingsGoalModel.create({
        budgetId: targetBudgetId,
        name: 'Vacances',
        targetAmount: 2000
      });

      const deleteRes = await request(app)
        .delete(`/api/budgets/${targetBudgetId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(deleteRes.status).toBe(200);

      expect(await BudgetModel.countDocuments({ _id: targetBudgetId })).toBe(0);
      expect(await BudgetPeriodModel.countDocuments({ budgetId: targetBudgetId })).toBe(0);
      expect(await EnvelopeModel.countDocuments({ budgetId: targetBudgetId })).toBe(0);
      expect(await TransactionModel.countDocuments({ budgetId: targetBudgetId })).toBe(0);
      expect(await SavingsGoalModel.countDocuments({ budgetId: targetBudgetId })).toBe(0);
    });

    it('gère le flux complet de code par e-mail (POST /password/forgot, 401/429, 410 expiré, 200 et révocation JWT)', async () => {
      const regRes = await registerSampleUser();
      const initialToken = regRes.body.token as string;

      let sentCode: string | undefined;
      let sentTtl: number | undefined;
      setEmailSenderForTests(async ({ code, ttlMinutes }) => {
        sentCode = code;
        sentTtl = ttlMinutes;
      });

      // Compte inconnu -> 200 neutre sans envoi d'e-mail
      const unknownRes = await request(app)
        .post('/api/auth/password/forgot')
        .send({ email: 'inconnu@eparnio.fr' });
      expect(unknownRes.status).toBe(200);
      expect(sentCode).toBeUndefined();

      // Compte connu -> génère un code à 6 chiffres et l'envoie
      const forgotRes = await request(app)
        .post('/api/auth/password/forgot')
        .send({ email: 'camille@eparnio.fr' });
      expect(forgotRes.status).toBe(200);
      expect(sentCode).toMatch(/^\d{6}$/);
      expect(sentTtl).toBe(15);

      const wrongCode = sentCode === '000000' ? '999999' : '000000';
      for (let attempt = 1; attempt <= 4; attempt += 1) {
        const failRes = await request(app).patch('/api/auth/password').send({
          email: 'camille@eparnio.fr',
          emailCode: wrongCode,
          newPassword: 'EmailResetPassword1!'
        });
        expect(failRes.status).toBe(401);
      }

      // 5e essai erroné -> 429 et invalidation du code
      const lockRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        emailCode: wrongCode,
        newPassword: 'EmailResetPassword1!'
      });
      expect(lockRes.status).toBe(429);

      // Demande un nouveau code puis simule son expiration -> 410
      await request(app).post('/api/auth/password/forgot').send({ email: 'camille@eparnio.fr' });
      const expiredCode = sentCode!;
      await UserModel.updateOne(
        { email: 'camille@eparnio.fr' },
        { resetEmailCodeExpiresAt: new Date(Date.now() - 60_000) }
      );
      const expiredRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        emailCode: expiredCode,
        newPassword: 'EmailResetPassword1!'
      });
      expect(expiredRes.status).toBe(410);

      // Demande un dernier code valide -> réinitialise et révoque l'ancien JWT
      await request(app).post('/api/auth/password/forgot').send({ email: 'camille@eparnio.fr' });
      const validCode = sentCode!;
      const resetOkRes = await request(app).patch('/api/auth/password').send({
        email: 'camille@eparnio.fr',
        emailCode: validCode,
        newPassword: 'EmailResetPassword1!'
      });
      expect(resetOkRes.status).toBe(200);

      const revokedJwtRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${initialToken}`);
      expect(revokedJwtRes.status).toBe(401);

      const loginAfterEmailReset = await request(app).post('/api/auth/login').send({
        email: 'camille@eparnio.fr',
        password: 'EmailResetPassword1!'
      });
      expect(loginAfterEmailReset.status).toBe(200);
    });

    it('envoie un e-mail complet via sendSmtpMail contre un serveur TCP SMTP local', async () => {
      const receivedCommands: string[] = [];
      let receivedBody = '';

      const mockServer = net.createServer((socket) => {
        let buffer = '';
        let inDataMode = false;
        socket.write('220 localhost ESMTP Mock\r\n');

        socket.on('data', (chunk) => {
          buffer += chunk.toString('utf8');

          while (true) {
            if (inDataMode) {
              const endMarker = buffer.indexOf('\r\n.\r\n');
              if (endMarker === -1) break;
              receivedBody = buffer.slice(0, endMarker);
              buffer = buffer.slice(endMarker + 5);
              inDataMode = false;
              socket.write('250 2.0.0 OK queued\r\n');
              continue;
            }

            const crlfIndex = buffer.indexOf('\r\n');
            if (crlfIndex === -1) break;
            const line = buffer.slice(0, crlfIndex);
            buffer = buffer.slice(crlfIndex + 2);
            receivedCommands.push(line);

            const upper = line.toUpperCase();
            if (upper.startsWith('EHLO')) {
              socket.write('250-localhost Hello\r\n250 AUTH PLAIN\r\n');
            } else if (upper.startsWith('AUTH PLAIN')) {
              socket.write('235 2.7.0 Authentication successful\r\n');
            } else if (upper.startsWith('MAIL FROM:')) {
              socket.write('250 2.1.0 OK\r\n');
            } else if (upper.startsWith('RCPT TO:')) {
              socket.write('250 2.1.5 OK\r\n');
            } else if (upper === 'DATA') {
              inDataMode = true;
              socket.write('354 Start mail input\r\n');
            } else if (upper === 'QUIT') {
              socket.write('221 2.0.0 Bye\r\n');
              socket.end();
            } else {
              socket.write('500 Unknown command\r\n');
            }
          }
        });
      });

      await new Promise<void>((resolve) => {
        mockServer.listen(0, '127.0.0.1', () => resolve());
      });

      try {
        const address = mockServer.address();
        if (!address || typeof address === 'string') {
          throw new Error('Port SMTP mock introuvable');
        }

        await sendSmtpMail({
          host: '127.0.0.1',
          port: address.port,
          secure: false,
          user: 'eparnio.contact@gmail.com',
          pass: 'abcd efgh ijkl mnop',
          from: 'Eparnio <no-reply@eparnio.app>',
          to: 'camille@eparnio.fr',
          subject: 'Code de récupération',
          text: 'Code : 123456\n.ligne commençant par un point'
        });

        const expectedAuth = Buffer.from(
          '\u0000eparnio.contact@gmail.com\u0000abcdefghijklmnop',
          'utf8'
        ).toString('base64');
        expect(receivedCommands).toContain(`AUTH PLAIN ${expectedAuth}`);
        expect(receivedCommands).toContain('MAIL FROM:<eparnio.contact@gmail.com>');
        expect(receivedCommands).toContain('RCPT TO:<camille@eparnio.fr>');
        expect(receivedCommands).toContain('DATA');
        expect(receivedCommands).toContain('QUIT');
        expect(receivedBody).toContain('Code : 123456');
        expect(receivedBody).toContain('..ligne commençant par un point');
      } finally {
        await new Promise<void>((resolve) => {
          mockServer.close(() => resolve());
        });
      }
    });
  });
});

```

---

## `backend/src/__tests__/behavioralInsights.service.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  computeReimbursementDelays,
  computeSeasonalityAndSinkingFund,
  computeSpendingRhythm,
  type RhythmPeriodInput,
  type RhythmTransactionInput
} from '../services/behavioralInsights.service';

describe('behavioralInsights.service', () => {
  it('détecte les jours de pic et les enveloppes front-loaded (J1–J10)', () => {
    const periods: RhythmPeriodInput[] = [
      { id: 'p1', startDate: new Date('2026-10-01'), endDate: new Date('2026-11-01') },
      { id: 'p2', startDate: new Date('2026-11-01'), endDate: new Date('2026-12-01') }
    ];

    const txs: RhythmTransactionInput[] = [
      // 4 samedis à 100€ -> gros pic par rapport aux mardis à 10€
      { id: '1', amount: 100, date: new Date('2026-10-03'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '2', amount: 100, date: new Date('2026-10-10'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '3', amount: 100, date: new Date('2026-11-07'), envelopeName: 'Loisirs', periodId: 'p2' },
      { id: '4', amount: 100, date: new Date('2026-11-14'), envelopeName: 'Loisirs', periodId: 'p2' },
      // Petites dépenses mardi en fin de cycle
      { id: '5', amount: 10, date: new Date('2026-10-20'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '6', amount: 10, date: new Date('2026-10-27'), envelopeName: 'Loisirs', periodId: 'p1' },
      { id: '7', amount: 10, date: new Date('2026-11-17'), envelopeName: 'Loisirs', periodId: 'p2' },
      { id: '8', amount: 10, date: new Date('2026-11-24'), envelopeName: 'Loisirs', periodId: 'p2' }
    ];

    const rhythm = computeSpendingRhythm(txs, periods);
    expect(rhythm.peakDays.some((d) => d.dayOfWeek === 6 && d.ratioToAverage >= 1.6)).toBe(true);
    expect(rhythm.frontLoadedEnvelopes).toHaveLength(1);
    expect(rhythm.frontLoadedEnvelopes[0].envelopeName).toBe('Loisirs');
    expect(rhythm.frontLoadedEnvelopes[0].earlySharePercent).toBeGreaterThanOrEqual(45);
  });

  it('calcule la saisonnalité et le sinking fund mensuel', () => {
    const monthly = [
      { year: 2026, month: 1, totalSpent: 400 },
      { year: 2026, month: 2, totalSpent: 400 },
      { year: 2026, month: 3, totalSpent: 400 },
      { year: 2026, month: 4, totalSpent: 400 },
      { year: 2026, month: 5, totalSpent: 400 },
      { year: 2026, month: 9, totalSpent: 640 } // +240€ (index 1.6)
    ];

    const res = computeSeasonalityAndSinkingFund(monthly);
    expect(res.hasEnoughHistory).toBe(true);
    expect(res.baselineMonthly).toBe(400);
    expect(res.peakMonths).toHaveLength(1);
    expect(res.annualSurplusTotal).toBe(240);
    expect(res.suggestedMonthlySinkingFund).toBe(20);
  });

  it('retourne hasEnoughHistory=false si moins de 6 mois', () => {
    const res = computeSeasonalityAndSinkingFund([
      { year: 2026, month: 1, totalSpent: 400 },
      { year: 2026, month: 2, totalSpent: 500 }
    ]);
    expect(res.hasEnoughHistory).toBe(false);
    expect(res.suggestedMonthlySinkingFund).toBe(0);
  });

  it('calcule le délai médian de remboursement (min 2 occurrences)', () => {
    const delays = computeReimbursementDelays([
      {
        reimbursementFrom: 'Mutuelle',
        expenseDate: new Date('2026-10-01'),
        reimbursedAt: new Date('2026-10-05')
      },
      {
        reimbursementFrom: 'mutuelle',
        expenseDate: new Date('2026-11-01'),
        reimbursedAt: new Date('2026-11-07')
      },
      {
        reimbursementFrom: 'Ami',
        expenseDate: new Date('2026-11-01'),
        reimbursedAt: new Date('2026-11-15')
      }
    ]);

    expect(delays).toHaveLength(1);
    expect(delays[0].sourceKey).toBe('mutuelle');
    expect(delays[0].medianDays).toBe(5);
    expect(delays[0].count).toBe(2);
  });
});

```

---

## `backend/src/__tests__/budgetActivity.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { mapEventTypeToActivityAction } from '../services/activity.service';

describe('activity.service — Fil d’activité Budget Commun (Étape 80)', () => {
  it('mappe correctement les types d’événements SSE vers BudgetActivityActionType', () => {
    expect(mapEventTypeToActivityAction('transaction.created')).toBe('transaction_added');
    expect(mapEventTypeToActivityAction('transaction.updated')).toBe('transaction_updated');
    expect(mapEventTypeToActivityAction('transaction.deleted')).toBe('transaction_deleted');
    expect(mapEventTypeToActivityAction('envelope.created')).toBe('envelope_created');
    expect(mapEventTypeToActivityAction('envelope.updated')).toBe('envelope_updated');
    expect(mapEventTypeToActivityAction('envelope.paid_toggled')).toBe('envelope_paid_toggled');
    expect(mapEventTypeToActivityAction('envelope.rebalanced')).toBe('envelope_rebalanced');
    expect(mapEventTypeToActivityAction('goal.contributed')).toBe('goal_contributed');
    expect(mapEventTypeToActivityAction('member.joined')).toBe('member_joined');
    expect(mapEventTypeToActivityAction('unknown.event')).toBe('other');
  });
});

```

---

## `backend/src/__tests__/budgetTemplate.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { BudgetTemplateModel } from '../models/BudgetTemplate.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app)
    .post('/api/auth/register')
    .set('x-test-rate-limit-key', `tpl-${email}`)
    .send({ email, password: 'Password123', displayName });
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('Scénarios & Modèles de Budget (Étape 52)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      BudgetTemplateModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      TransactionModel.deleteMany({}),
      SavingsGoalModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('gère le CRUD complet (manuel + snapshot sourcePeriodId) et refuse les mutations aux viewers (403)', async () => {
    const owner = await registerUser('tpl-owner@eparnio.test', 'Alice');
    const viewer = await registerUser('tpl-viewer@eparnio.test', 'Bob');

    await BudgetModel.findByIdAndUpdate(owner.budgetId, {
      $set: { type: 'shared' },
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(viewer.userId),
          role: 'viewer',
          color: '#3B82F6',
          declaredMonthlyIncome: 0
        }
      }
    });

    const period = await BudgetPeriodModel.create({
      budgetId: owner.budgetId,
      month: 4,
      year: 2026,
      label: 'Avril 2026',
      startDate: new Date('2026-04-01T00:00:00.000Z'),
      endDate: new Date('2026-04-30T23:59:59.999Z')
    });

    await EnvelopeModel.create([
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 2500
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#22C55E',
        allocatedAmount: 400
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'savings',
        name: 'Épargne Vacances',
        icon: '✈️',
        color: '#38BDF8',
        allocatedAmount: 200
      }
    ]);

    // Création par snapshot (exclut income)
    const snapRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/templates`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Mois Normal', icon: '🌿', sourcePeriodId: period._id.toString() });

    expect(snapRes.status).toBe(201);
    expect(snapRes.body.template.items).toHaveLength(2);
    expect(snapRes.body.template.totalVariableAmount).toBe(400);
    expect(snapRes.body.template.totalSavingsAmount).toBe(200);
    expect(snapRes.body.template.totalAllocatedAmount).toBe(600);

    const templateId = snapRes.body.template.id;

    // Viewer peut lire mais pas modifier ni supprimer (403)
    const listRes = await request(app)
      .get(`/api/budgets/${owner.budgetId}/templates`)
      .set('Authorization', `Bearer ${viewer.token}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.templates).toHaveLength(1);

    const patchForbidden = await request(app)
      .patch(`/api/budgets/${owner.budgetId}/templates/${templateId}`)
      .set('Authorization', `Bearer ${viewer.token}`)
      .send({ name: 'Hack' });
    expect(patchForbidden.status).toBe(403);

    // Owner peut modifier et supprimer
    const patchOk = await request(app)
      .patch(`/api/budgets/${owner.budgetId}/templates/${templateId}`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Mois Standard' });
    expect(patchOk.status).toBe(200);
    expect(patchOk.body.template.name).toBe('Mois Standard');

    const delOk = await request(app)
      .delete(`/api/budgets/${owner.budgetId}/templates/${templateId}`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(delOk.status).toBe(200);
  });

  it('prévisualise (dryRun) et applique un scénario : met à 0 € sans supprimer, crée les manquantes, protège revenus/fixes/rollover', async () => {
    const owner = await registerUser('tpl-apply@eparnio.test', 'Claire');

    const goal = await SavingsGoalModel.create({
      budgetId: owner.budgetId,
      name: 'Matelas',
      icon: '🛡️',
      color: '#10B981',
      targetAmount: 5000,
      initialAmount: 1000,
      currentAmount: 1200
    });

    const period = await BudgetPeriodModel.create({
      budgetId: owner.budgetId,
      month: 5,
      year: 2026,
      label: 'Mai 2026',
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-31T23:59:59.999Z')
    });

    const [, , courses, sorties, epargne] = await EnvelopeModel.create([
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 2000
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 800
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400,
        spentOrPaidAmount: 320,
        rolloverEnabled: true,
        rolloverAmount: 50
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'variable_envelope',
        name: 'Sorties',
        allocatedAmount: 200,
        spentOrPaidAmount: 40
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: period._id,
        pillar: 'savings',
        name: 'Matelas',
        allocatedAmount: 200,
        linkedGoalId: goal._id
      }
    ]);

    // Scénario « Mois Serré » : Courses -> 250 € (< 320 € déjà dépensés !), Matelas -> 100 €, + Santé 60 €, Sorties absent (-> 0 €)
    const tplRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/templates`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        name: 'Mois Serré',
        icon: '❄️',
        items: [
          {
            pillar: 'variable_envelope',
            name: 'Courses',
            icon: '🛒',
            color: '#22C55E',
            allocatedAmount: 250
          },
          {
            pillar: 'variable_envelope',
            name: 'Santé',
            icon: '💊',
            color: '#EF4444',
            allocatedAmount: 60
          },
          {
            pillar: 'savings',
            name: 'Matelas',
            icon: '🛡️',
            color: '#10B981',
            allocatedAmount: 100,
            linkedGoalId: goal._id.toString()
          }
        ]
      });
    expect(tplRes.status).toBe(201);
    const templateId = tplRes.body.template.id;

    // 1. Dry-run : zéro écriture en base
    const dryRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/apply-template`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ templateId, dryRun: true });

    expect(dryRes.status).toBe(200);
    expect(dryRes.body.dryRun).toBe(true);
    expect(dryRes.body.warnings.length).toBeGreaterThanOrEqual(2);
    const coursesAfterDry = await EnvelopeModel.findById(courses._id);
    expect(coursesAfterDry?.allocatedAmount).toBe(400); // inchangé

    // 2. Application réelle
    const applyRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/apply-template`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ templateId, dryRun: false });

    expect(applyRes.status).toBe(200);
    expect(applyRes.body.dryRun).toBe(false);

    // Vérifier Courses : allocatedAmount=250, spentOrPaidAmount=320 intact, rolloverAmount=50 intact
    const updatedCourses = await EnvelopeModel.findById(courses._id);
    expect(updatedCourses?.allocatedAmount).toBe(250);
    expect(updatedCourses?.spentOrPaidAmount).toBe(320);
    expect(updatedCourses?.rolloverAmount).toBe(50);

    // Vérifier Sorties : mise à 0 € et NON supprimée
    const updatedSorties = await EnvelopeModel.findById(sorties._id);
    expect(updatedSorties).not.toBeNull();
    expect(updatedSorties?.allocatedAmount).toBe(0);
    expect(updatedSorties?.spentOrPaidAmount).toBe(40);

    // Vérifier Santé : créée
    const createdSante = await EnvelopeModel.findOne({
      budgetPeriodId: period._id,
      name: 'Santé'
    });
    expect(createdSante?.allocatedAmount).toBe(60);

    // Vérifier Matelas : mis à jour à 100 € et objectif recalculé (1000 + 100 = 1100)
    const updatedEpargne = await EnvelopeModel.findById(epargne._id);
    expect(updatedEpargne?.allocatedAmount).toBe(100);
    const updatedGoal = await SavingsGoalModel.findById(goal._id);
    expect(updatedGoal?.currentAmount).toBe(1100);

    // Vérifier le résumé Base Zéro de la période (Revenus 2000 - Fixes 800 - Enveloppes 310 - Épargne 100 = 790)
    const updatedPeriod = await BudgetPeriodModel.findById(period._id);
    expect(updatedPeriod?.summary.plannedIncome).toBe(2000);
    expect(updatedPeriod?.summary.plannedFixedCharges).toBe(800);
    expect(updatedPeriod?.summary.plannedEnvelopes).toBe(310);
    expect(updatedPeriod?.summary.plannedSavings).toBe(100);
    expect(updatedPeriod?.summary.remainingToAllocate).toBe(790);
  });
});

```

---

## `backend/src/__tests__/bulkPaidEnvelopes.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app';
import { EnvelopeModel } from '../models/Envelope.model';

let mongoServer: MongoMemoryServer;
const app = createApp();

describe('Étape 74 — Pointage groupé des charges fixes & Cron Push sécurisé', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    delete process.env.CRON_SECRET;
    await mongoose.connection.db?.dropDatabase();
  });

  it('pointe et dépointe en lot des charges fixes via PATCH /envelopes/bulk-paid', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'bulk@eparnio.test',
      password: 'Password123',
      displayName: 'Bulk'
    });
    const token = reg.body.token as string;
    const budgetId = reg.body.defaultBudget.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    const c1 = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 800,
        date: '2026-11-05',
        isRecurring: true
      });
    const c2 = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Internet',
        allocatedAmount: 40,
        date: '2026-11-06',
        isRecurring: true
      });
    const envVar = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400
      });

    const bulkRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/bulk-paid`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeIds: [c1.body.envelope.id, c2.body.envelope.id, envVar.body.envelope.id],
        isPaid: true
      });

    expect(bulkRes.status).toBe(200);
    // Seules les 2 charges fixes sont mises à jour (l'enveloppe variable est ignorée)
    expect(bulkRes.body.updatedCount).toBe(2);
    expect(bulkRes.body.envelopes.every((e: { isPaid: boolean }) => e.isPaid)).toBe(true);

    const dbC1 = await EnvelopeModel.findById(c1.body.envelope.id);
    expect(dbC1?.isPaid).toBe(true);
    expect(dbC1?.spentOrPaidAmount).toBe(800);

    // Annulation (isPaid: false)
    const undoRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/bulk-paid`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeIds: [c1.body.envelope.id, c2.body.envelope.id],
        isPaid: false
      });

    expect(undoRes.status).toBe(200);
    expect(undoRes.body.updatedCount).toBe(2);
    const dbC1After = await EnvelopeModel.findById(c1.body.envelope.id);
    expect(dbC1After?.isPaid).toBe(false);
    expect(dbC1After?.spentOrPaidAmount).toBe(0);
  });

  it('protège POST /api/notifications/cron/run par CRON_SECRET (503 / 401 / 200)', async () => {
    process.env.CRON_SECRET = '';
    const res503 = await request(app).post('/api/notifications/cron/run');
    expect(res503.status).toBe(503);

    process.env.CRON_SECRET = 'super-secret-cron-token';
    const res401 = await request(app)
      .post('/api/notifications/cron/run')
      .set('X-Cron-Secret', 'wrong-secret');
    expect(res401.status).toBe(401);

    const res200 = await request(app)
      .post('/api/notifications/cron/run')
      .set('X-Cron-Secret', 'super-secret-cron-token');
    expect(res200.status).toBe(200);
    expect(res200.body.status).toBe('ok');
    expect(typeof res200.body.dueAlerts).toBe('number');
    expect(typeof res200.body.thresholdAlerts).toBe('number');
    expect(typeof res200.body.weeklyDigests).toBe('number');
  });
});

```

---

## `backend/src/__tests__/calendar.test.ts`

```ts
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
import { clampDateWithShortMonth, getPeriodCalendar, toUtcDateKey } from '../services/calendar.service';

describe('Vue Calendrier & Trésorerie Prévisionnelle (/api/periods/:periodId/calendar)', () => {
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

  it('gère les fins de mois courtes (29/30/31) et le formatage UTC YYYY-MM-DD', () => {
    const febNonLeap = clampDateWithShortMonth(2025, 1, 31);
    expect(toUtcDateKey(febNonLeap)).toBe('2025-02-28');

    const febLeap = clampDateWithShortMonth(2024, 1, 31);
    expect(toUtcDateKey(febLeap)).toBe('2024-02-29');
  });

  it('rejette une requête non authentifiée (401)', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/periods/${fakeId}/calendar`);
    expect(res.status).toBe(401);
  });

  it('agrège réalisé, à venir, en retard, courbe de trésorerie et échéances périodiques', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'calendar@eparnio.fr',
      password: 'Password123!',
      displayName: 'Camille',
    });
    expect(registerRes.status).toBe(201);
    const token = registerRes.body.token as string;
    const userId = registerRes.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Budget Perso',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const period = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z'),
    });

    // Revenu déjà perçu le 01/11
    await EnvelopeModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      pillar: 'income',
      name: 'Salaire',
      icon: '💵',
      color: '#22C55E',
      allocatedAmount: 3000,
      spentOrPaidAmount: 0,
      isPaid: true,
      date: new Date('2026-11-01T12:00:00.000Z'),
      memberId: userId,
    });

    // Charge fixe en retard (prévue le 05/11, isPaid: false, alors qu'on est le 10/11)
    await EnvelopeModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      pillar: 'fixed_charge',
      name: 'Internet',
      icon: '🌐',
      color: '#8B5CF6',
      allocatedAmount: 40,
      spentOrPaidAmount: 0,
      isPaid: false,
      date: new Date('2026-11-05T12:00:00.000Z'),
    });

    // Charge fixe à venir le 20/11
    await EnvelopeModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      allocatedAmount: 900,
      spentOrPaidAmount: 0,
      isPaid: false,
      date: new Date('2026-11-20T12:00:00.000Z'),
    });

    // Charge trimestrielle récurrente (prochaine échéance dans les 3 mois)
    await EnvelopeModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      pillar: 'fixed_charge',
      name: 'Eau Trimestrielle',
      icon: '💧',
      color: '#38BDF8',
      allocatedAmount: 120,
      spentOrPaidAmount: 0,
      isPaid: true,
      isRecurring: true,
      recurrenceFrequency: 'quarterly',
      date: new Date('2026-11-15T12:00:00.000Z'),
    });

    // Enveloppe variable + transaction le 08/11
    const coursesEnv = await EnvelopeModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 400,
      spentOrPaidAmount: 100,
    });

    await TransactionModel.create({
      budgetPeriodId: period._id,
      budgetId: budget._id,
      envelopeId: coursesEnv._id,
      amount: 100,
      label: 'Supermarché',
      date: new Date('2026-11-08T12:00:00.000Z'),
      authorId: userId,
      paidByUserId: userId,
    });

    const refIso = '2026-11-10T10:00:00.000Z';
    const res = await request(app)
      .get(`/api/periods/${String(period._id)}/calendar?referenceDate=${encodeURIComponent(refIso)}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');

    const cal = res.body.calendar;
    expect(cal.startDateKey).toBe('2026-11-01');
    expect(cal.endDateKey).toBe('2026-11-30');
    expect(cal.todayKey).toBe('2026-11-10');
    expect(cal.days).toHaveLength(30);

    // Vérifier l'échéance en retard du 05/11
    const day05 = cal.days.find((d: { dateKey: string }) => d.dateKey === '2026-11-05');
    expect(day05.events).toHaveLength(1);
    expect(day05.events[0].isOverdue).toBe(true);
    expect(day05.events[0].isPaid).toBe(false);

    // Vérifier la courbe au 10/11 (3000 - 100 = 2900 réalisé, - 40 retard = 2860 projeté)
    const point10 = cal.cashFlowCurve.find((p: { dateKey: string }) => p.dateKey === '2026-11-10');
    expect(point10.realizedBalance).toBe(2900);
    expect(point10.projectedBalance).toBe(2860);

    // Vérifier la courbe au 30/11 (2740 - 900 loyer = 1840 projeté)
    const point30 = cal.cashFlowCurve.find((p: { dateKey: string }) => p.dateKey === '2026-11-30');
    expect(point30.realizedBalance).toBeNull();
    expect(point30.projectedBalance).toBe(1840);

    // Vérifier les échéances périodiques futures (Eau Trimestrielle -> 2027-02-15)
    expect(cal.upcomingPeriodic).toHaveLength(1);
    expect(cal.upcomingPeriodic[0].label).toBe('Eau Trimestrielle');
    expect(cal.upcomingPeriodic[0].nextDateKey).toBe('2027-02-15');
  });

  it('refuse l accès si l utilisateur n est pas membre du budget', async () => {
    const user1 = await UserModel.create({
      email: 'u1@eparnio.fr',
      passwordHash: 'hash',
      displayName: 'U1',
    });
    const user2 = await UserModel.create({
      email: 'u2@eparnio.fr',
      passwordHash: 'hash',
      displayName: 'U2',
    });
    const budget = await BudgetModel.create({
      name: 'Perso U1',
      type: 'personal',
      ownerId: user1._id,
      budgetStartDay: 1,
      members: [{ userId: user1._id, role: 'owner' }],
    });
    const period = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z'),
    });

    await expect(getPeriodCalendar(String(period._id), String(user2._id))).rejects.toThrow();
  });
});

```

---

## `backend/src/__tests__/cashFlowForecast.test.ts`

```ts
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

```

---

## `backend/src/__tests__/checkingBalance.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { UserModel } from '../models/User.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app)
    .post('/api/auth/register')
    .set('x-test-rate-limit-key', `chk-${email}`)
    .send({ email, password: 'Password123', displayName });
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('Compte Courant Principal — PUT /api/budgets/:budgetId/checking-balance (Étape 59)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      AssetAccountModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('crée automatiquement le compte courant au 1er appel, le met à jour au 2e et refuse viewer (403)', async () => {
    const owner = await registerUser('chk-owner@eparnio.test', 'Alice');
    const viewer = await registerUser('chk-viewer@eparnio.test', 'Bob');

    await BudgetModel.findByIdAndUpdate(owner.budgetId, {
      $set: { type: 'shared' },
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(viewer.userId),
          role: 'viewer',
          color: '#3B82F6',
          declaredMonthlyIncome: 0
        }
      }
    });

    // Sans JWT -> 401
    const unauth = await request(app)
      .put(`/api/budgets/${owner.budgetId}/checking-balance`)
      .send({ balance: 1200 });
    expect(unauth.status).toBe(401);

    // Viewer -> 403
    const forbidden = await request(app)
      .put(`/api/budgets/${owner.budgetId}/checking-balance`)
      .set('Authorization', `Bearer ${viewer.token}`)
      .send({ balance: 1200 });
    expect(forbidden.status).toBe(403);

    // 1er appel : création automatique
    const first = await request(app)
      .put(`/api/budgets/${owner.budgetId}/checking-balance`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ balance: 1250.5 });
    expect(first.status).toBe(200);
    expect(first.body.checkingAccount.currentBalance).toBe(1250.5);

    // 2e appel : mise à jour sur le même compte (unicité + historique)
    const second = await request(app)
      .put(`/api/budgets/${owner.budgetId}/checking-balance`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ balance: 1410.25, label: 'Pointage banque' });
    expect(second.status).toBe(200);
    expect(second.body.checkingAccount.id).toBe(first.body.checkingAccount.id);
    expect(second.body.checkingAccount.currentBalance).toBe(1410.25);

    const accounts = await AssetAccountModel.find({ budgetId: owner.budgetId });
    expect(accounts).toHaveLength(1);
    expect(accounts[0].isCheckingAccount).toBe(true);
    expect(accounts[0].history).toHaveLength(2);
    expect(accounts[0].operations).toHaveLength(2);
  });
});

```

---

## `backend/src/__tests__/csvImport.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import {
  buildDeduplicationKey,
  computeBalanceReconciliation,
  normalizeLabel
} from '../services/csvImport.service';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string) {
  const response = await request(app).post('/api/auth/register').send({
    email,
    password: 'Password123!',
    displayName: 'Test',
    budgetStartDay: 1
  });
  return {
    token: (response.body.accessToken ?? response.body.token) as string
  };
}

describe('Étape 30 — Import CSV & Réconciliation de solde (Backend)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });
  it('normalise les libellés et génère une clé de déduplication stable', () => {
    expect(normalizeLabel('  Café   Étoile  ')).toBe('cafe etoile');
    const key1 = buildDeduplicationKey(new Date('2026-11-10T10:00:00Z'), 42.5, 'Carrefour Market');
    const key2 = buildDeduplicationKey(new Date('2026-11-10T22:00:00Z'), 42.5, '  carrefour   market ');
    expect(key1).toBe(key2);
  });

  it('calcule correctement la réconciliation de solde', () => {
    expect(computeBalanceReconciliation(500, 500)).toEqual({
      theoreticalBalance: 500,
      bankBalance: 500,
      difference: 0,
      status: 'balanced',
      suggestedAdjustmentAmount: 0
    });

    expect(computeBalanceReconciliation(500, 450.25)).toEqual({
      theoreticalBalance: 500,
      bankBalance: 450.25,
      difference: -49.75,
      status: 'under',
      suggestedAdjustmentAmount: 49.75
    });

    expect(computeBalanceReconciliation(500, 530)).toEqual({
      theoreticalBalance: 500,
      bankBalance: 530,
      difference: 30,
      status: 'over',
      suggestedAdjustmentAmount: 30
    });
  });

  it('importe un lot de transactions, ignore les doublons et recalcule le reste à vivre', async () => {
    const { token } = await registerUser('csv-import@eparnio.fr');

    const budgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Budget Perso', type: 'personal' });
    const budgetId = (budgetRes.body.budget?.id ?? budgetRes.body.id) as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = (periodRes.body.period?.id ?? periodRes.body.id) as string;

    // Ajouter un revenu de 2000 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Salaire', pillar: 'income', allocatedAmount: 2000 });

    // Créer une enveloppe Courses de 400 €
    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 400,
        icon: '🛒',
        color: '#22C55E'
      });
    expect(envRes.status).toBe(201);
    const envelopeId = (envRes.body.envelope?.id ?? envRes.body.id) as string;

    // Premier import : 2 transactions
    const import1 = await request(app)
      .post(`/api/periods/${periodId}/transactions/import`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [
          { envelopeId, amount: 55.4, label: 'Carrefour City', date: '2026-11-05' },
          { envelopeId, amount: 24.6, label: 'Boulangerie', date: '2026-11-06' }
        ]
      });

    expect(import1.status).toBe(201);
    expect(import1.body.importedCount).toBe(2);
    expect(import1.body.skippedDuplicatesCount).toBe(0);
    expect(import1.body.envelopes[0].spentOrPaidAmount).toBe(80);
    expect(import1.body.period.summary.remainingToLive).toBe(1920);

    // Deuxième import avec 1 doublon et 1 nouvelle opération
    const import2 = await request(app)
      .post(`/api/periods/${periodId}/transactions/import`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [
          { envelopeId, amount: 55.4, label: '  carrefour city ', date: '2026-11-05' },
          { envelopeId, amount: 20, label: 'Pharmacie', date: '2026-11-07' }
        ]
      });

    expect(import2.status).toBe(201);
    expect(import2.body.importedCount).toBe(1);
    expect(import2.body.skippedDuplicatesCount).toBe(1);
    expect(import2.body.envelopes[0].spentOrPaidAmount).toBe(100);
    expect(import2.body.period.summary.remainingToLive).toBe(1900);

    // Réconciliation de solde
    const reconcileRes = await request(app)
      .post(`/api/periods/${periodId}/transactions/reconcile`)
      .set('Authorization', `Bearer ${token}`)
      .send({ bankBalance: 1875 });

    expect(reconcileRes.status).toBe(200);
    expect(reconcileRes.body.reconciliation).toEqual({
      theoreticalBalance: 1900,
      bankBalance: 1875,
      difference: -25,
      status: 'under',
      suggestedAdjustmentAmount: 25
    });
  });
});

```

---

## `backend/src/__tests__/dashboardLayout.test.ts`

```ts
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

```

---

## `backend/src/__tests__/defaultTabPreference.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 31 — Préférence defaultTab (PATCH /api/auth/me)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('met à jour user.preferences.defaultTab via PATCH /api/auth/me', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'default-tab@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alex',
      budgetStartDay: 1
    });

    expect(registerRes.status).toBe(201);
    const token = (registerRes.body.accessToken ?? registerRes.body.token) as string;
    expect(registerRes.body.user.preferences.defaultTab).toBe('depenses');

    const patchRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ defaultTab: 'enveloppes' });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.user.preferences.defaultTab).toBe('enveloppes');
  });
});

```

---

## `backend/src/__tests__/displayModePreferences.test.ts`

```ts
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

```

---

## `backend/src/__tests__/envelopeComparison.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { computeEnvelopeComparisonItem } from '../services/envelopeComparison.service';

describe('Étape 77 — Comparaison par enveloppe (envelopeComparison.service)', () => {
  it('calcule correctement une hausse par rapport à la moyenne sur 3 mois et au mois précédent', () => {
    const res = computeEnvelopeComparisonItem({
      envelopeId: 'env-1',
      name: 'Courses',
      icon: '🛒',
      color: '#22C55E',
      currentSpent: 332,
      previousMonthSpent: 310,
      historySpents: [310, 290, 300] // moyenne = 300
    });

    expect(res.average3mSpent).toBe(300);
    expect(res.deltaVsPrevious).toBe(22);
    expect(res.deltaVsAverage3m).toBe(32);
    expect(res.percentVsAverage3m).toBe(11);
  });

  it('calcule correctement une économie (delta négatif)', () => {
    const res = computeEnvelopeComparisonItem({
      envelopeId: 'env-2',
      name: 'Sorties',
      icon: '🍕',
      color: '#F59E0B',
      currentSpent: 80,
      previousMonthSpent: 100,
      historySpents: [100, 100]
    });

    expect(res.average3mSpent).toBe(100);
    expect(res.deltaVsAverage3m).toBe(-20);
    expect(res.percentVsAverage3m).toBe(-20);
  });

  it('protège la division par 0 lorsque l’historique est à 0 € ou vide', () => {
    const emptyRes = computeEnvelopeComparisonItem({
      envelopeId: 'env-3',
      name: 'Nouvelle',
      icon: '✨',
      color: '#3B82F6',
      currentSpent: 50,
      previousMonthSpent: null,
      historySpents: []
    });
    expect(emptyRes.average3mSpent).toBeNull();
    expect(emptyRes.deltaVsAverage3m).toBeNull();
    expect(emptyRes.percentVsAverage3m).toBeNull();

    const zeroRes = computeEnvelopeComparisonItem({
      envelopeId: 'env-4',
      name: 'Zero',
      icon: '✨',
      color: '#3B82F6',
      currentSpent: 50,
      previousMonthSpent: 0,
      historySpents: [0, 0]
    });
    expect(zeroRes.average3mSpent).toBe(0);
    expect(zeroRes.deltaVsAverage3m).toBe(50);
    expect(zeroRes.percentVsAverage3m).toBeNull();
  });
});

```

---

## `backend/src/__tests__/envelopePace.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { computeEnvelopePaceComparison } from '../services/envelopePace.service';

let mongoServer: MongoMemoryServer;

describe('computeEnvelopePaceComparison', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await mongoose.connection.dropDatabase();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer?.stop();
  });

  it('compare les dépenses cumulées à la même date du cycle (J+11) en tenant compte des remboursements', async () => {
    const budgetId = new mongoose.Types.ObjectId();

    const prevPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z')
    });

    const currentPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 12,
      label: 'Décembre 2026',
      startDate: new Date('2026-12-01T00:00:00.000Z'),
      endDate: new Date('2026-12-31T23:59:59.999Z')
    });

    const prevEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: prevPeriod._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 260
    });

    const currentEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 142,
      previousEnvelopeId: prevEnv._id
    });

    // Dépenses en novembre avant J+11 (100 + 80 - 20 remboursés = 160)
    await TransactionModel.create([
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        amount: 100,
        label: 'Supermarché 1',
        date: new Date('2026-11-03T12:00:00.000Z'),
        type: 'expense'
      },
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        amount: 80,
        reimbursedAmount: 20,
        label: 'Supermarché 2',
        date: new Date('2026-11-10T12:00:00.000Z'),
        type: 'expense'
      },
      // Dépense après J+11 -> ne doit pas être comptée
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        amount: 100,
        label: 'Fin de mois',
        date: new Date('2026-11-25T12:00:00.000Z'),
        type: 'expense'
      }
    ]);

    const result = await computeEnvelopePaceComparison(
      currentPeriod,
      currentEnv,
      new Date('2026-12-11T15:00:00.000Z')
    );

    expect(result.hasComparison).toBe(true);
    expect(result.dayOffset).toBe(11);
    expect(result.isFullPeriod).toBe(false);
    expect(result.currentSpent).toBe(142);
    expect(result.previousSpent).toBe(160);
    expect(result.delta).toBe(-18);
  });

  it('retourne hasComparison: false si aucune enveloppe précédente n’existe', async () => {
    const budgetId = new mongoose.Types.ObjectId();
    const currentPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 12,
      label: 'Décembre 2026',
      startDate: new Date('2026-12-01T00:00:00.000Z'),
      endDate: new Date('2026-12-31T23:59:59.999Z')
    });
    const currentEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'variable_envelope',
      name: 'Nouvelle Enveloppe',
      allocatedAmount: 100,
      spentOrPaidAmount: 25
    });

    const result = await computeEnvelopePaceComparison(
      currentPeriod,
      currentEnv,
      new Date('2026-12-11T15:00:00.000Z')
    );

    expect(result.hasComparison).toBe(false);
  });
});

```

---

## `backend/src/__tests__/envelopeRebalance.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { validateTransferAmounts } from '../services/envelopeRebalance.service';

describe('envelopeRebalance.service — validateTransferAmounts (Étape 79)', () => {
  it('normalise et arrondit correctement un transfert valide mono- ou multi-sources', () => {
    const result = validateTransferAmounts('target-1', [
      { sourceEnvelopeId: 'src-1', amount: 12.345 },
      { sourceEnvelopeId: 'src-2', amount: 8.65 }
    ]);

    expect(result).toEqual([
      { sourceEnvelopeId: 'src-1', amount: 12.35 },
      { sourceEnvelopeId: 'src-2', amount: 8.65 }
    ]);
  });

  it('rejette un tableau de transferts vide', () => {
    expect(() => validateTransferAmounts('target-1', [])).toThrow(
      'Au moins une enveloppe source est requise'
    );
  });

  it('rejette un transfert où source === cible', () => {
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'target-1', amount: 10 }])
    ).toThrow('différentes');
  });

  it('rejette les enveloppes sources en doublon', () => {
    expect(() =>
      validateTransferAmounts('target-1', [
        { sourceEnvelopeId: 'src-1', amount: 10 },
        { sourceEnvelopeId: 'src-1', amount: 5 }
      ])
    ).toThrow('une seule fois');
  });

  it('rejette un montant nul ou négatif', () => {
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'src-1', amount: 0 }])
    ).toThrow('strictement positif');
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'src-1', amount: -15 }])
    ).toThrow('strictement positif');
  });
});

```

---

## `backend/src/__tests__/envelopeRecalibration.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { computeEnvelopeRecalibrationSuggestions } from '../services/envelopeComparison.service';

describe('Étape 88 — computeEnvelopeRecalibrationSuggestions', () => {
  it('ignore les enveloppes avec moins de 2 mois d’historique ou un écart < 15 % / 15 €', () => {
    const result = computeEnvelopeRecalibrationSuggestions(
      [
        {
          envelopeId: 'e1',
          name: 'Courses',
          icon: '🛒',
          color: '#16A34A',
          currentSpent: 400,
          previousMonthSpent: 410,
          average3mSpent: 410,
          historyMonthsCount: 1,
          deltaVsPrevious: -10,
          deltaVsAverage3m: -10,
          percentVsAverage3m: -2
        },
        {
          envelopeId: 'e2',
          name: 'Sorties',
          icon: '🍿',
          color: '#7C3AED',
          currentSpent: 105,
          previousMonthSpent: 110,
          average3mSpent: 110,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -5,
          percentVsAverage3m: -5
        }
      ],
      [
        { _id: 'e1', allocatedAmount: 300 },
        { _id: 'e2', allocatedAmount: 100 }
      ]
    );

    expect(result).toHaveLength(0);
  });

  it('classe underestimated/overestimated, arrondit à 5 € et limite à 3 suggestions triées', () => {
    const result = computeEnvelopeRecalibrationSuggestions(
      [
        {
          envelopeId: 'e1',
          name: 'Courses',
          icon: '🛒',
          color: '#16A34A',
          currentSpent: 420,
          previousMonthSpent: 410,
          average3mSpent: 412,
          historyMonthsCount: 3,
          deltaVsPrevious: 10,
          deltaVsAverage3m: 8,
          percentVsAverage3m: 2
        },
        {
          envelopeId: 'e2',
          name: 'Shopping',
          icon: '🛍️',
          color: '#EC4899',
          currentSpent: 70,
          previousMonthSpent: 75,
          average3mSpent: 76,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -6,
          percentVsAverage3m: -8
        },
        {
          envelopeId: 'e3',
          name: 'Transports',
          icon: '🚗',
          color: '#06B6D4',
          currentSpent: 160,
          previousMonthSpent: 155,
          average3mSpent: 158,
          historyMonthsCount: 2,
          deltaVsPrevious: 5,
          deltaVsAverage3m: 2,
          percentVsAverage3m: 1
        },
        {
          envelopeId: 'e4',
          name: 'Loisirs',
          icon: '🎮',
          color: '#F59E0B',
          currentSpent: 30,
          previousMonthSpent: 35,
          average3mSpent: 32,
          historyMonthsCount: 3,
          deltaVsPrevious: -5,
          deltaVsAverage3m: -2,
          percentVsAverage3m: -6
        }
      ],
      [
        { _id: 'e1', allocatedAmount: 300 }, // +110 €
        { _id: 'e2', allocatedAmount: 160 }, // -85 €
        { _id: 'e3', allocatedAmount: 100 }, // +60 €
        { _id: 'e4', allocatedAmount: 80 }   // -50 € (4e, exclue)
      ]
    );

    expect(result).toHaveLength(3);
    expect(result[0].envelopeId).toBe('e1');
    expect(result[0].suggestedAllocated).toBe(410);
    expect(result[0].direction).toBe('underestimated');

    expect(result[1].envelopeId).toBe('e2');
    expect(result[1].suggestedAllocated).toBe(75);
    expect(result[1].direction).toBe('overestimated');

    expect(result[2].envelopeId).toBe('e3');
    expect(result[2].suggestedAllocated).toBe(160);
  });
});

```

---

## `backend/src/__tests__/envelopeRollover.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { computeEnvelopeRolloverAmount } from '../services/periodRollover.service';

const app = createApp();

describe('Rollover des Enveloppes Variables (Positif & Négatif)', () => {
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await mongoose.connection.dropDatabase();
  });

  it('calcule correctement le montant de report selon rolloverEnabled et rolloverMode', () => {
    expect(
      computeEnvelopeRolloverAmount({
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        rolloverAmount: 0,
        spentOrPaidAmount: 150,
        rolloverEnabled: false,
        rolloverMode: 'positive_only'
      })
    ).toBe(0);

    expect(
      computeEnvelopeRolloverAmount({
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        rolloverAmount: 50,
        spentOrPaidAmount: 180,
        rolloverEnabled: true,
        rolloverMode: 'positive_only'
      })
    ).toBe(70);

    expect(
      computeEnvelopeRolloverAmount({
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        rolloverAmount: 0,
        spentOrPaidAmount: 235,
        rolloverEnabled: true,
        rolloverMode: 'positive_only'
      })
    ).toBe(0);

    expect(
      computeEnvelopeRolloverAmount({
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        rolloverAmount: 0,
        spentOrPaidAmount: 235,
        rolloverEnabled: true,
        rolloverMode: 'both'
      })
    ).toBe(-35);
  });

  it('reporte le solde au mois suivant, préserve Base Zéro et propage les modifications rétroactives', async () => {
    const regRes = await request(app).post('/api/auth/register').send({
      displayName: 'Claire',
      email: 'claire.rollover@eparnio.fr',
      password: 'Password123'
    });
    expect(regRes.status).toBe(201);
    const token = regRes.body.token as string;
    const budgetId = regRes.body.defaultBudget.id as string;

    // Période Janvier 2026
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);
    expect(janRes.status).toBe(200);
    const janPeriodId = janRes.body.period.id as string;

    // Revenu récurrent 1000 €
    await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 1000,
        isRecurring: true
      });

    // Enveloppe Vacances (rollover positive_only) : 200 €
    const vacRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Vacances',
        allocatedAmount: 200,
        rolloverEnabled: true,
        rolloverMode: 'positive_only'
      });
    const vacJanId = vacRes.body.envelope.id as string;

    // Enveloppe Courses (rollover both) : 300 €
    const grocRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 300,
        rolloverEnabled: true,
        rolloverMode: 'both'
      });
    const grocJanId = grocRes.body.envelope.id as string;

    // Dépenses en Janvier : 120 € sur Vacances (reste +80 €), 340 € sur Courses (reste -40 €)
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: vacJanId, label: 'Billet train', amount: 120 });

    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: grocJanId, label: 'Supermarché', amount: 340 });

    // Passage à Février 2026
    const febRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=2`)
      .set('Authorization', `Bearer ${token}`);
    expect(febRes.status).toBe(200);
    const febPeriod = febRes.body.period;

    const febEnvelopes = febRes.body.envelopes as Array<{
      id: string;
      name: string;
      rolloverAmount: number;
      previousEnvelopeId?: string;
    }>;
    const vacFeb = febEnvelopes.find((e) => e.name === 'Vacances');
    const grocFeb = febEnvelopes.find((e) => e.name === 'Courses');

    expect(vacFeb?.rolloverAmount).toBe(80);
    expect(vacFeb?.previousEnvelopeId).toBe(vacJanId);
    expect(grocFeb?.rolloverAmount).toBe(-40);
    expect(grocFeb?.previousEnvelopeId).toBe(grocJanId);

    // Modification rétroactive en Janvier (+30 € sur Vacances -> reste +50 €)
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: vacJanId, label: 'Assurance voyage', amount: 30 });

    const febAfterRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=2`)
      .set('Authorization', `Bearer ${token}`);
    const vacFebAfter = (febAfterRes.body.envelopes as Array<{ name: string; rolloverAmount: number }>).find(
      (e) => e.name === 'Vacances'
    );
    expect(vacFebAfter?.rolloverAmount).toBe(50);
  });
});

```

---

## `backend/src/__tests__/envelopeSavingsTransfer.test.ts`

```ts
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

```

---

## `backend/src/__tests__/export.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { escapeCsvCell, sanitizeDownloadSlug } from '../controllers/export.controller';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

describe('Étape 29 — Export CSV / JSON & Sécurité', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await Promise.all([
      TransactionModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      SavingsGoalModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      UserModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function registerUser(email = 'export@eparnio.fr') {
    const res = await request(app).post('/api/auth/register').send({
      email,
      password: 'Password123!',
      displayName: 'Johann',
      budgetStartDay: 1
    });
    expect(res.status).toBe(201);
    return {
      token: res.body.token as string,
      budgetId: res.body.defaultBudget.id as string
    };
  }

  it('neutralise les formules CSV (=, +, -, @, tab) et assainit le slug de nom de fichier', () => {
    expect(escapeCsvCell('=CMD("calc")')).toBe(`"'=CMD(""calc"")"`);
    expect(escapeCsvCell('+SUM(A1:A2)')).toBe("'+SUM(A1:A2)");
    expect(escapeCsvCell('-10+5')).toBe("'-10+5");
    expect(escapeCsvCell('@IMPORTXML')).toBe("'@IMPORTXML");
    expect(escapeCsvCell('\t=1+1')).toBe("'\t=1+1");
    expect(escapeCsvCell('  +A1')).toBe("'  +A1");
    expect(escapeCsvCell('Courses;Bio')).toBe('"Courses;Bio"');
    expect(escapeCsvCell(null)).toBe('');

    expect(sanitizeDownloadSlug('Budget Foyer / Été 2026!')).toBe('budget-foyer-ete-2026');
    expect(sanitizeDownloadSlug('../../../etc/passwd')).toBe('etc-passwd');
    expect(sanitizeDownloadSlug('***')).toBe('budget');
  });

  it('exporte un CSV UTF-8 BOM sécurisé (filtrable par periodId et year) et une sauvegarde JSON complète', async () => {
    const { token, budgetId } = await registerUser();

    // Période Janvier 2026 et Période Décembre 2025
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);
    const janPeriodId = janRes.body.period.id as string;

    const decRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=12`)
      .set('Authorization', `Bearer ${token}`);
    const decPeriodId = decRes.body.period.id as string;

    // Revenu + charge fixe + enveloppe variable sur Janvier 2026
    await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3000,
        date: '2026-01-05T12:00:00.000Z',
        isPaid: true
      });

    await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 950,
        date: '2026-01-03T12:00:00.000Z',
        isPaid: true
      });

    const envRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400
      });
    const coursesId = envRes.body.envelope.id as string;

    // Transaction avec payload potentiellement malveillant sur libellé et note
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesId,
        label: '=CMD("hack")',
        amount: 45.5,
        date: '2026-01-12T12:00:00.000Z',
        notes: '@evil;note'
      });

    // Remboursement en Janvier 2026
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesId,
        type: 'income',
        label: 'Avoir magasin',
        amount: 10,
        date: '2026-01-14T12:00:00.000Z'
      });

    // Charge fixe sur Décembre 2025 (permet de vérifier le filtre year=2026)
    await request(app)
      .post(`/api/periods/${decPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Charge Décembre 2025',
        allocatedAmount: 120,
        date: '2025-12-10T12:00:00.000Z'
      });

    // Objectif d'épargne avec retrait en Janvier 2026
    const goalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Vacances',
        targetAmount: 2000,
        initialAmount: 500
      });
    const goalId = goalRes.body.goal.id as string;

    await request(app)
      .post(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 100,
        label: 'Acompte billet',
        date: '2026-01-20T12:00:00.000Z'
      });

    // 1. Export CSV filtré par periodId
    const csvPeriodRes = await request(app)
      .get(`/api/budgets/${budgetId}/export/csv?periodId=${janPeriodId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(csvPeriodRes.status).toBe(200);
    expect(csvPeriodRes.headers['content-type']).toContain('text/csv');
    expect(csvPeriodRes.headers['content-disposition']).toContain('attachment; filename="eparnio-');
    expect(csvPeriodRes.headers['x-content-type-options']).toBe('nosniff');

    expect(csvPeriodRes.text.startsWith('\uFEFF')).toBe(true);
    expect(csvPeriodRes.text).toContain('Remboursé (EUR);Coût net (EUR);Statut remboursement;Tags;Abonnement');
    expect(csvPeriodRes.text).toContain('Salaire');
    expect(csvPeriodRes.text).toContain('3000.00');
    expect(csvPeriodRes.text).toContain(`"'=CMD(""hack"")"`);
    expect(csvPeriodRes.text).toContain(`"'@evil;note"`);
    expect(csvPeriodRes.text).toContain('Remboursement');
    expect(csvPeriodRes.text).toContain('Retrait épargne');
    expect(csvPeriodRes.text).toContain('Acompte billet');
    expect(csvPeriodRes.text).not.toContain('Charge Décembre 2025');

    // 2. Export CSV filtré par year=2025
    const csvYearRes = await request(app)
      .get(`/api/budgets/${budgetId}/export/csv?year=2025`)
      .set('Authorization', `Bearer ${token}`);
    expect(csvYearRes.status).toBe(200);
    expect(csvYearRes.text).toContain('Charge Décembre 2025');
    expect(csvYearRes.text).not.toContain('Salaire');

    // 3. Export JSON complet
    const jsonRes = await request(app)
      .get(`/api/budgets/${budgetId}/export/json`)
      .set('Authorization', `Bearer ${token}`);
    expect(jsonRes.status).toBe(200);
    expect(jsonRes.headers['content-type']).toContain('application/json');
    expect(jsonRes.headers['content-disposition']).toContain('eparnio-backup-');
    expect(jsonRes.body.schemaVersion).toBe(2);
    expect(Array.isArray(jsonRes.body.assets)).toBe(true);
    expect(Array.isArray(jsonRes.body.payeeRules)).toBe(true);
    expect(Array.isArray(jsonRes.body.templates)).toBe(true);
    expect(jsonRes.body.budget.id).toBe(budgetId);
    expect(jsonRes.body.periods).toHaveLength(2);
    expect(jsonRes.body.envelopes.length).toBeGreaterThanOrEqual(4);
    expect(jsonRes.body.transactions).toHaveLength(2);
    expect(jsonRes.body.goals).toHaveLength(1);
    expect(jsonRes.body.goals[0].withdrawals).toHaveLength(1);
  });

  it('refuse les exports sans JWT (401) ou sans accès membre (403) et rejette une période inconnue (404)', async () => {
    const owner = await registerUser('owner.exp@eparnio.fr');
    const intruder = await registerUser('intruder.exp@eparnio.fr');

    const unauthCsv = await request(app).get(`/api/budgets/${owner.budgetId}/export/csv`);
    expect(unauthCsv.status).toBe(401);

    const forbiddenCsv = await request(app)
      .get(`/api/budgets/${owner.budgetId}/export/csv`)
      .set('Authorization', `Bearer ${intruder.token}`);
    expect(forbiddenCsv.status).toBe(403);

    const forbiddenJson = await request(app)
      .get(`/api/budgets/${owner.budgetId}/export/json`)
      .set('Authorization', `Bearer ${intruder.token}`);
    expect(forbiddenJson.status).toBe(403);

    const missingPeriodCsv = await request(app)
      .get(
        `/api/budgets/${owner.budgetId}/export/csv?periodId=${new mongoose.Types.ObjectId().toString()}`
      )
      .set('Authorization', `Bearer ${owner.token}`);
    expect(missingPeriodCsv.status).toBe(404);
  });
});

```

---

## `backend/src/__tests__/fixedChargeVariance.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';
import { calculateVariance } from '../services/fixedChargeVariance.service';

describe('Détecteur d écarts & Hausses d abonnements', () => {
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

  it('calcule les hausses, baisses et ignore les écarts < 0.01 €', () => {
    expect(calculateVariance(50, 50.004)).toBeNull();
    expect(calculateVariance(55, 50)).toEqual({
      previousAmount: 50,
      deltaAmount: 5,
      deltaPercent: 10,
    });
    expect(calculateVariance(40, 50)).toEqual({
      previousAmount: 50,
      deltaAmount: -10,
      deltaPercent: -20,
    });
  });

  it('expose variance sur GET /envelopes et fixedChargesVarianceSummary sur GET /analytics', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'variance@eparnio.fr',
      password: 'Password123!',
      displayName: 'Léo',
    });
    const token = reg.body.token as string;
    const userId = reg.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Perso',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const pPrev = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2026,
      month: 10,
      label: 'Octobre 2026',
      startDate: new Date('2026-10-01T00:00:00.000Z'),
      endDate: new Date('2026-10-31T23:59:59.999Z'),
    });

    const pCurr = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z'),
    });

    const prevNetflix = await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: pPrev._id,
      pillar: 'fixed_charge',
      name: 'Netflix',
      icon: '🍿',
      color: '#EF4444',
      allocatedAmount: 13.99,
      spentOrPaidAmount: 0,
    });

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: pCurr._id,
      pillar: 'fixed_charge',
      name: 'Netflix',
      icon: '🍿',
      color: '#EF4444',
      allocatedAmount: 15.99,
      spentOrPaidAmount: 0,
      previousEnvelopeId: prevNetflix._id,
    });

    const envRes = await request(app)
      .get(`/api/periods/${String(pCurr._id)}/envelopes`)
      .set('Authorization', `Bearer ${token}`);
    expect(envRes.status).toBe(200);
    expect(envRes.body.envelopes[0].variance).toEqual({
      previousAmount: 13.99,
      deltaAmount: 2,
      deltaPercent: 14.3,
    });

    const analyticsRes = await request(app)
      .get(`/api/periods/${String(pCurr._id)}/analytics`)
      .set('Authorization', `Bearer ${token}`);
    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.analytics.fixedChargesVarianceSummary.netDelta).toBe(2);
    expect(analyticsRes.body.analytics.fixedChargesVarianceSummary.increasesCount).toBe(1);
  });
});

```

---

## `backend/src/__tests__/goal.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

describe('API Objectifs d’Épargne & Synchronisation (/api/budgets/:budgetId/goals)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await TransactionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function setupUserBudgetAndPeriod() {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'alex@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alex',
      budgetStartDay: 1
    });
    const token = ownerRes.body.token as string;
    const ownerId = ownerRes.body.user.id as string;
    const budgetId = ownerRes.body.defaultBudget.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=12`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    return { token, ownerId, budgetId, periodId };
  }

  it('gère le CRUD complet des objectifs et synchronise currentAmount, plannedSavings et remainingToLive', async () => {
    const { token, budgetId, periodId } = await setupUserBudgetAndPeriod();

    // 1. Base mensuelle : 3000 € de revenu et 1000 € de charges fixes -> 2000 € disponibles
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3000,
        icon: '💵',
        color: '#16A34A'
      });

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 1000,
        icon: '🏠',
        color: '#4F46E5'
      });

    // 2. Créer un objectif Voyage Bali avec 355 € déjà épargnés sur 5000 €
    const createGoalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Voyage Bali',
        targetAmount: 5000,
        initialAmount: 355,
        icon: '✈️',
        color: '#38BDF8',
        deadline: '2026-08-01T00:00:00.000Z'
      });

    expect(createGoalRes.status).toBe(201);
    const goalId = createGoalRes.body.goal.id as string;
    expect(createGoalRes.body.goal.currentAmount).toBe(355);
    expect(createGoalRes.body.goal.initialAmount).toBe(355);

    // 3. Ajouter un versement mensuel récurrent de 150 € relié à l'objectif
    const contribRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'savings',
        name: 'Versement mensuel Bali',
        allocatedAmount: 150,
        icon: '✈️',
        color: '#38BDF8',
        isRecurring: true,
        linkedGoalId: goalId
      });

    expect(contribRes.status).toBe(201);
    const contribEnvelopeId = contribRes.body.envelope.id as string;
    expect(contribRes.body.goal.currentAmount).toBe(505);
    expect(contribRes.body.period.summary.plannedSavings).toBe(150);
    expect(contribRes.body.period.summary.remainingToAllocate).toBe(1850);
    expect(contribRes.body.period.summary.remainingToLive).toBe(1850);

    // 4. Modifier ce versement à 200 € -> currentAmount = 555 €, plannedSavings = 200 €
    const updateContribRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/${contribEnvelopeId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ allocatedAmount: 200 });

    expect(updateContribRes.status).toBe(200);
    expect(updateContribRes.body.goal.currentAmount).toBe(555);
    expect(updateContribRes.body.period.summary.plannedSavings).toBe(200);
    expect(updateContribRes.body.period.summary.remainingToLive).toBe(1800);

    // 5. Versement via transaction d'épargne (sur une 2e enveloppe savings liée)
    const txGoalEnvelopeRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'savings',
        name: 'Prime versée Bali',
        allocatedAmount: 0,
        linkedGoalId: goalId
      });
    const txEnvelopeId = txGoalEnvelopeRes.body.envelope.id as string;

    const addTxRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: txEnvelopeId,
        type: 'transfer',
        amount: 80,
        label: 'Virement ponctuel'
      });

    expect(addTxRes.status).toBe(201);
    expect(addTxRes.body.envelope.allocatedAmount).toBe(80);
    expect(addTxRes.body.goal.currentAmount).toBe(635);
    expect(addTxRes.body.period.summary.plannedSavings).toBe(280);
    expect(addTxRes.body.period.summary.remainingToLive).toBe(1720);

    const txId = addTxRes.body.transaction.id as string;
    const delTxRes = await request(app)
      .delete(`/api/periods/${periodId}/transactions/${txId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(delTxRes.status).toBe(200);
    expect(delTxRes.body.goal.currentAmount).toBe(555);
    expect(delTxRes.body.period.summary.plannedSavings).toBe(200);

    // 6. Vérifier la reconduction du versement récurrent sur Janvier 2026 (+200 € -> 755 €)
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);

    expect(janRes.status).toBe(200);
    expect(janRes.body.period.summary.plannedSavings).toBe(200);

    const listGoalsAfterRollover = await request(app)
      .get(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`);
    expect(listGoalsAfterRollover.body.goals[0].currentAmount).toBe(755);

    // 7. Mettre à jour l'objectif (nom + currentAmount ajusté + deadline supprimée)
    const patchGoalRes = await request(app)
      .patch(`/api/budgets/${budgetId}/goals/${goalId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Grand Voyage Bali',
        targetAmount: 6000,
        currentAmount: 900,
        deadline: null
      });

    expect(patchGoalRes.status).toBe(200);
    expect(patchGoalRes.body.goal.name).toBe('Grand Voyage Bali');
    expect(patchGoalRes.body.goal.currentAmount).toBe(900);
    expect(patchGoalRes.body.goal.deadline).toBeUndefined();

    // 8. Supprimer l'objectif -> supprime en cascade les versements liés et rétablit les périodes
    const deleteGoalRes = await request(app)
      .delete(`/api/budgets/${budgetId}/goals/${goalId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteGoalRes.status).toBe(200);
    expect(deleteGoalRes.body.deletedId).toBe(goalId);

    const decAfterDelete = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=12`)
      .set('Authorization', `Bearer ${token}`);
    expect(decAfterDelete.body.period.summary.plannedSavings).toBe(0);
    expect(decAfterDelete.body.period.summary.remainingToLive).toBe(2000);
  });

  it('rejette les accès non autorisés (403), objectifs inconnus (404) et liaisons inter-budgets', async () => {
    const { token: ownerToken, budgetId, periodId } = await setupUserBudgetAndPeriod();

    // Autre utilisateur indépendant avec son propre budget
    const intruderRes = await request(app).post('/api/auth/register').send({
      email: 'intruder@eparnio.fr',
      password: 'Password123!',
      displayName: 'Intruder'
    });
    const intruderToken = intruderRes.body.token as string;
    const intruderBudgetId = intruderRes.body.defaultBudget.id as string;

    const intruderGoalRes = await request(app)
      .post(`/api/budgets/${intruderBudgetId}/goals`)
      .set('Authorization', `Bearer ${intruderToken}`)
      .send({
        name: 'Objectif Privé',
        targetAmount: 1000
      });
    const intruderGoalId = intruderGoalRes.body.goal.id as string;

    // Accès refusé sur le budget d'autrui
    const forbiddenList = await request(app)
      .get(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${intruderToken}`);
    expect(forbiddenList.status).toBe(403);

    // Création de versement liée à un objectif d'un autre budget -> 404
    const crossGoalContrib = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        pillar: 'savings',
        name: 'Versement croisé',
        allocatedAmount: 50,
        linkedGoalId: intruderGoalId
      });
    expect(crossGoalContrib.status).toBe(404);

    // Patch / Delete d'un objectif inexistant -> 404
    const missingId = new mongoose.Types.ObjectId().toString();
    const notFoundPatch = await request(app)
      .patch(`/api/budgets/${budgetId}/goals/${missingId}`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Test' });
    expect(notFoundPatch.status).toBe(404);

    const notFoundDelete = await request(app)
      .delete(`/api/budgets/${budgetId}/goals/${missingId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(notFoundDelete.status).toBe(404);

    // Un membre viewer ne peut pas créer d'objectif
    const budgetDoc = await BudgetModel.findById(budgetId);
    budgetDoc!.members.push({
      userId: new mongoose.Types.ObjectId(intruderRes.body.user.id as string),
      role: 'viewer',
      color: '#3B82F6',
      declaredMonthlyIncome: 0,
      joinedAt: new Date()
    });
    await budgetDoc!.save();

    const viewerCreate = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${intruderToken}`)
      .send({ name: 'Lecture seule', targetAmount: 500 });
    expect(viewerCreate.status).toBe(403);
  });

  it('gère le CRUD des retraits sur une cagnotte, borne currentAmount >= 0 et n’impacte pas remainingToLive', async () => {
    const { token, ownerId, budgetId, periodId } = await setupUserBudgetAndPeriod();

    // Base mensuelle : 3000 € de revenu et 500 € de charges -> remainingToLive initial = 2500 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ pillar: 'income', name: 'Salaire', allocatedAmount: 3000 });

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ pillar: 'fixed_charge', name: 'Loyer', allocatedAmount: 500 });

    const createGoalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Vacances Japon',
        targetAmount: 3000,
        initialAmount: 800,
        icon: '✈️',
        color: '#38BDF8'
      });
    expect(createGoalRes.status).toBe(201);
    const goalId = createGoalRes.body.goal.id as string;

    // Versement de 200 € en Décembre -> currentAmount = 1000 €, plannedSavings = 200 €, remainingToLive = 2300 €
    const contribRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'savings',
        name: 'Versement Japon',
        allocatedAmount: 200,
        linkedGoalId: goalId
      });
    expect(contribRes.status).toBe(201);
    expect(contribRes.body.goal.currentAmount).toBe(1000);
    expect(contribRes.body.period.summary.remainingToLive).toBe(2300);

    // 1. Retrait de 420 € -> currentAmount = 580 €, mais période inchangée (plannedSavings = 200 €, remainingToLive = 2300 €)
    const addWithdrawRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 420,
        label: 'Billets d’avion',
        date: '2025-12-12T12:00:00.000Z',
        memberId: ownerId,
        notes: 'Vol aller-retour'
      });
    expect(addWithdrawRes.status).toBe(201);
    expect(addWithdrawRes.body.goal.currentAmount).toBe(580);
    expect(addWithdrawRes.body.goal.withdrawals).toHaveLength(1);
    expect(addWithdrawRes.body.goal.withdrawals[0]).toMatchObject({
      amount: 420,
      label: 'Billets d’avion',
      memberId: ownerId,
      notes: 'Vol aller-retour'
    });
    const withdrawalId = addWithdrawRes.body.goal.withdrawals[0].id as string;

    const periodAfterWithdraw = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=12`)
      .set('Authorization', `Bearer ${token}`);
    expect(periodAfterWithdraw.body.period.summary.plannedSavings).toBe(200);
    expect(periodAfterWithdraw.body.period.summary.remainingToAllocate).toBe(2300);
    expect(periodAfterWithdraw.body.period.summary.remainingToLive).toBe(2300);

    // 2. Ajuster currentAmount manuellement à 700 € via PATCH /goals/:id en présence du retrait de 420 €
    // initialAmount attendu : 700 - 200 + 420 = 920 € ; puis currentAmount = 920 + 200 - 420 = 700 €
    const patchGoalCurrentRes = await request(app)
      .patch(`/api/budgets/${budgetId}/goals/${goalId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ currentAmount: 700 });
    expect(patchGoalCurrentRes.status).toBe(200);
    expect(patchGoalCurrentRes.body.goal.initialAmount).toBe(920);
    expect(patchGoalCurrentRes.body.goal.currentAmount).toBe(700);

    // 3. Modifier le retrait à 1500 € (supérieur au solde 1120 € -> currentAmount borné à 0 €) et effacer notes
    const updateWithdrawRes = await request(app)
      .patch(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals/${withdrawalId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 1500,
        label: 'Billets + Hôtel',
        notes: ''
      });
    expect(updateWithdrawRes.status).toBe(200);
    expect(updateWithdrawRes.body.goal.currentAmount).toBe(0);
    expect(updateWithdrawRes.body.goal.withdrawals[0].label).toBe('Billets + Hôtel');
    expect(updateWithdrawRes.body.goal.withdrawals[0].notes).toBeUndefined();

    // 4. Supprimer le retrait -> rétablit currentAmount à 920 + 200 = 1120 €
    const deleteWithdrawRes = await request(app)
      .delete(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals/${withdrawalId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteWithdrawRes.status).toBe(200);
    expect(deleteWithdrawRes.body.deletedId).toBe(withdrawalId);
    expect(deleteWithdrawRes.body.goal.currentAmount).toBe(1120);
    expect(deleteWithdrawRes.body.goal.withdrawals).toHaveLength(0);
  });

  it('applique le contrôle d’accès et la validation sur les retraits d’épargne (400/403/404)', async () => {
    const { token: ownerToken, budgetId } = await setupUserBudgetAndPeriod();

    const createGoalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Matelas', targetAmount: 2000, initialAmount: 500 });
    const goalId = createGoalRes.body.goal.id as string;

    const otherRes = await request(app).post('/api/auth/register').send({
      email: 'stranger@eparnio.fr',
      password: 'Password123!',
      displayName: 'Stranger'
    });
    const otherToken = otherRes.body.token as string;
    const otherUserId = otherRes.body.user.id as string;

    // Membre étranger -> 400
    const badMemberRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ amount: 50, label: 'Test', memberId: otherUserId });
    expect(badMemberRes.status).toBe(400);

    // Utilisateur hors budget -> 403
    const forbiddenRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals`)
      .set('Authorization', `Bearer ${otherToken}`)
      .send({ amount: 50, label: 'Test' });
    expect(forbiddenRes.status).toBe(403);

    // Objectif ou retrait inexistant -> 404
    const missingId = new mongoose.Types.ObjectId().toString();
    const missingGoalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals/${missingId}/withdrawals`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ amount: 50, label: 'Test' });
    expect(missingGoalRes.status).toBe(404);

    const missingWithdrawalPatch = await request(app)
      .patch(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals/${missingId}`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ amount: 30 });
    expect(missingWithdrawalPatch.status).toBe(404);

    const missingWithdrawalDelete = await request(app)
      .delete(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals/${missingId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(missingWithdrawalDelete.status).toBe(404);
  });
});

```

---

## `backend/src/__tests__/goalProjection.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { computeGoalProjection } from '../services/goalProjection.service';

describe('Étape 75 — Projection réelle d’atteinte des objectifs d’épargne (goalProjection.service)', () => {
  it('calcule la date estimée et le nombre de mois selon la moyenne sur 3 mois', () => {
    const res = computeGoalProjection({
      currentAmount: 1000,
      targetAmount: 2200,
      totalContributionsInWindow: 360, // 120 €/mois sur 3 mois
      windowMonthsCount: 3,
      referenceDate: new Date('2026-11-15T00:00:00.000Z')
    });

    expect(res.averageMonthlyContribution3m).toBe(120);
    expect(res.monthsToTarget).toBe(10);
    expect(res.estimatedCompletionDate).toBe('2027-09-01');
  });

  it('retourne null si aucun versement récent n’a été enregistré', () => {
    const res = computeGoalProjection({
      currentAmount: 200,
      targetAmount: 1000,
      totalContributionsInWindow: 0,
      windowMonthsCount: 3,
      referenceDate: new Date('2026-11-15T00:00:00.000Z')
    });

    expect(res.averageMonthlyContribution3m).toBe(0);
    expect(res.monthsToTarget).toBeNull();
    expect(res.estimatedCompletionDate).toBeNull();
  });

  it('retourne monthsToTarget=0 et date null si l’objectif est déjà atteint', () => {
    const res = computeGoalProjection({
      currentAmount: 1500,
      targetAmount: 1000,
      totalContributionsInWindow: 300,
      windowMonthsCount: 3,
      referenceDate: new Date('2026-11-15T00:00:00.000Z')
    });

    expect(res.averageMonthlyContribution3m).toBe(100);
    expect(res.monthsToTarget).toBe(0);
    expect(res.estimatedCompletionDate).toBeNull();
  });

  it('ne dilue pas la moyenne lorsqu’il y a moins de 3 mois d’historique', () => {
    const res = computeGoalProjection({
      currentAmount: 200,
      targetAmount: 800,
      totalContributionsInWindow: 200, // 1 seul mois d'historique -> 200 €/mois
      windowMonthsCount: 1,
      referenceDate: new Date('2026-11-15T00:00:00.000Z')
    });

    expect(res.averageMonthlyContribution3m).toBe(200);
    expect(res.monthsToTarget).toBe(3);
    expect(res.estimatedCompletionDate).toBe('2027-02-01');
  });
});

```

---

## `backend/src/__tests__/health.test.ts`

```ts
import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { z, ZodError } from 'zod';
import { createApp } from '../app';
import { AppError, errorHandler } from '../middlewares/error.middleware';
import { validate } from '../middlewares/validate.middleware';

describe('Socle Backend Eparnio — Santé, Validation & Erreurs', () => {
  const app = createApp();

  it('GET /api/health retourne 200 et le statut ok', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.app).toBe('Eparnio API');
    expect(res.body.timestamp).toEqual(expect.any(String));
  });

  it('POST /api/health/echo valide et retourne le message nettoyé', async () => {
    const res = await request(app).post('/api/health/echo').send({ message: '  Bonjour Eparnio  ' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: 'ok',
      echo: 'Bonjour Eparnio'
    });
  });

  it('POST /api/health/echo rejette un payload invalide avec 400', async () => {
    const res = await request(app).post('/api/health/echo').send({ message: '   ' });

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toBe('Données de requête invalides');
    expect(res.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          location: 'body',
          path: 'message'
        })
      ])
    );
  });

  it('retourne 404 JSON uniforme sur une route inconnue', async () => {
    const res = await request(app).get('/api/route-inexistante');

    expect(res.status).toBe(404);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toContain('Route introuvable');
  });

  it('valide aussi params et query via validate()', async () => {
    const testApp = express();
    testApp.use(express.json());
    testApp.get(
      '/items/:id',
      validate({
        params: z.object({ id: z.string().regex(/^\d+$/, 'ID numérique requis') }),
        query: z.object({ limit: z.coerce.number().int().min(1).max(50).default(10) })
      }),
      (req, res) => {
        res.status(200).json({ id: req.params.id, limit: req.query.limit });
      }
    );
    testApp.use(errorHandler);

    const validRes = await request(testApp).get('/items/42?limit=5');
    expect(validRes.status).toBe(200);
    expect(validRes.body).toEqual({ id: '42', limit: 5 });

    const invalidRes = await request(testApp).get('/items/abc?limit=100');
    expect(invalidRes.status).toBe(400);
    expect(invalidRes.body.details).toHaveLength(2);
  });

  it('errorHandler formate AppError, ZodError et erreurs inattendues 500', async () => {
    const testApp = express();
    testApp.get('/app-err', (_req, _res, next) => next(new AppError('Accès refusé', 403)));
    testApp.get('/zod-err', (_req, _res, next) => {
      try {
        z.object({ amount: z.number().positive() }).parse({ amount: -10 });
      } catch (err) {
        next(err as ZodError);
      }
    });
    testApp.get('/unexpected-err', (_req, _res, next) => next(new Error('Panne critique')));
    testApp.use(errorHandler);

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const appErrRes = await request(testApp).get('/app-err');
    expect(appErrRes.status).toBe(403);
    expect(appErrRes.body).toEqual({ status: 'error', message: 'Accès refusé' });

    const zodErrRes = await request(testApp).get('/zod-err');
    expect(zodErrRes.status).toBe(400);
    expect(zodErrRes.body.message).toBe('Données invalides');

    const unexpectedRes = await request(testApp).get('/unexpected-err');
    expect(unexpectedRes.status).toBe(500);
    expect(unexpectedRes.body).toEqual({
      status: 'error',
      message: 'Erreur interne du serveur'
    });

    consoleSpy.mockRestore();
  });
});

```

---

## `backend/src/__tests__/i18nPreferences.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { buildPasswordResetEmailContent } from '../services/email.service';

describe('Étape 92 — Internationalisation Backend (e-mails FR / EN)', () => {
  it('génère le contenu de réinitialisation en français par défaut et en anglais sur demande', () => {
    const frMail = buildPasswordResetEmailContent({
      displayName: 'Alex',
      code: '123456',
      ttlMinutes: 15,
      language: 'fr'
    });
    expect(frMail.subject).toContain('Code de réinitialisation');
    expect(frMail.text).toContain('Bonjour Alex');
    expect(frMail.text).toContain('123456');

    const enMail = buildPasswordResetEmailContent({
      displayName: 'Alex',
      code: '654321',
      ttlMinutes: 15,
      language: 'en'
    });
    expect(enMail.subject).toContain('password reset code');
    expect(enMail.text).toContain('Hello Alex');
    expect(enMail.text).toContain('654321');
  });
});

```

---

## `backend/src/__tests__/jsonImport.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

const app = createApp();

let mongoServer: MongoMemoryServer;

async function registerAndLogin(email: string, displayName: string) {
  const res = await request(app)
    .post('/api/auth/register')
    .set('x-test-rate-limit-key', `reg-${email}`)
    .send({
      email,
      password: 'Password123',
      displayName
    });
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('JSON Backup Import & Restore (Étape 51)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      TransactionModel.deleteMany({}),
      SavingsGoalModel.deleteMany({}),
      AssetAccountModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('effectue un aller-retour complet (export v2 -> preview -> create_new) avec intégrité de toutes les collections', async () => {
    const owner = await registerAndLogin('owner@eparnio.test', 'Alice');

    // Créer un compte patrimonial
    const asset = await AssetAccountModel.create({
      budgetId: owner.budgetId,
      name: 'Livret A',
      category: 'cash',
      icon: '🏦',
      color: '#3B82F6',
      currentBalance: 1500,
      history: [{ date: new Date('2026-01-01T00:00:00.000Z'), balance: 1500 }],
      operations: [
        {
          date: new Date('2026-01-05T00:00:00.000Z'),
          type: 'add',
          amount: 500,
          label: 'Versement initial',
          balanceAfter: 1500,
          counterpartyType: 'external'
        }
      ]
    });

    // Créer un objectif d'épargne lié au compte patrimonial avec un retrait
    const goal = await SavingsGoalModel.create({
      budgetId: owner.budgetId,
      name: 'Vacances Japon',
      icon: '✈️',
      color: '#10B981',
      targetAmount: 3000,
      initialAmount: 200,
      currentAmount: 350,
      assetAccountId: asset._id,
      withdrawals: [
        {
          amount: 50,
          label: 'Acompte billet',
          date: new Date('2026-01-12T00:00:00.000Z'),
          memberId: new mongoose.Types.ObjectId(owner.userId),
          notes: 'Remboursable'
        }
      ]
    });

    // Créer 2 périodes (Janvier et Février 2026) pour tester le chaînage rollover previousEnvelopeId
    const p1 = await BudgetPeriodModel.create({
      budgetId: owner.budgetId,
      month: 1,
      year: 2026,
      label: 'Janvier 2026',
      startDate: new Date('2026-01-01T00:00:00.000Z'),
      endDate: new Date('2026-01-31T23:59:59.999Z')
    });
    const p2 = await BudgetPeriodModel.create({
      budgetId: owner.budgetId,
      month: 2,
      year: 2026,
      label: 'Février 2026',
      startDate: new Date('2026-02-01T00:00:00.000Z'),
      endDate: new Date('2026-02-28T23:59:59.999Z')
    });

    const incomeEnv = await EnvelopeModel.create({
      budgetId: owner.budgetId,
      budgetPeriodId: p1._id,
      pillar: 'income',
      name: 'Salaire',
      allocatedAmount: 2500,
      isRecurring: true,
      isPaid: true
    });
    const fixedEnv = await EnvelopeModel.create({
      budgetId: owner.budgetId,
      budgetPeriodId: p1._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      allocatedAmount: 900,
      isRecurring: true,
      isPaid: true
    });
    const savingsEnv = await EnvelopeModel.create({
      budgetId: owner.budgetId,
      budgetPeriodId: p1._id,
      pillar: 'savings',
      name: 'Vacances Japon',
      allocatedAmount: 200,
      linkedGoalId: goal._id
    });
    const coursesP1 = await EnvelopeModel.create({
      budgetId: owner.budgetId,
      budgetPeriodId: p1._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 120,
      rolloverEnabled: true,
      rolloverMode: 'positive_only'
    });
    const coursesP2 = await EnvelopeModel.create({
      budgetId: owner.budgetId,
      budgetPeriodId: p2._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 0,
      rolloverEnabled: true,
      rolloverMode: 'positive_only',
      rolloverAmount: 280,
      previousEnvelopeId: coursesP1._id
    });
    expect(incomeEnv._id).toBeDefined();
    expect(fixedEnv._id).toBeDefined();
    expect(savingsEnv._id).toBeDefined();
    expect(coursesP2._id).toBeDefined();

    // Créer une transaction fractionnée (splitGroupId) + tags
    const splitId = new mongoose.Types.ObjectId().toString();
    await TransactionModel.create([
      {
        budgetId: owner.budgetId,
        budgetPeriodId: p1._id,
        envelopeId: coursesP1._id,
        type: 'expense',
        amount: 100,
        label: 'Carrefour',
        date: new Date('2026-01-10T12:00:00.000Z'),
        authorId: owner.userId,
        paidByUserId: owner.userId,
        splitGroupId: splitId,
        tags: ['alimentation']
      },
      {
        budgetId: owner.budgetId,
        budgetPeriodId: p1._id,
        envelopeId: coursesP1._id,
        type: 'expense',
        amount: 20,
        label: 'Boulangerie',
        date: new Date('2026-01-10T12:00:00.000Z'),
        authorId: owner.userId,
        paidByUserId: owner.userId,
        splitGroupId: splitId,
        tags: ['alimentation']
      }
    ]);

    // 1. Export JSON v2
    const exportRes = await request(app)
      .get(`/api/budgets/${owner.budgetId}/export/json`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(exportRes.status).toBe(200);
    expect(exportRes.body.schemaVersion).toBe(2);
    expect(exportRes.body.assets).toHaveLength(1);

    const backupPayload = exportRes.body;

    // 2. Preview (zéro écriture en base)
    const budgetsCountBefore = await BudgetModel.countDocuments();
    const previewRes = await request(app)
      .post('/api/budgets/import/json/preview')
      .set('Authorization', `Bearer ${owner.token}`)
      .send(backupPayload);
    expect(previewRes.status).toBe(200);
    expect(previewRes.body.preview.schemaVersion).toBe(2);
    expect(previewRes.body.preview.periodsCount).toBe(2);
    expect(previewRes.body.preview.envelopesCount).toBe(5);
    expect(previewRes.body.preview.transactionsCount).toBe(2);
    expect(previewRes.body.preview.goalsCount).toBe(1);
    expect(previewRes.body.preview.assetsCount).toBe(1);
    expect(await BudgetModel.countDocuments()).toBe(budgetsCountBefore);

    // 3. Import en mode create_new
    const importRes = await request(app)
      .post('/api/budgets/import/json')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ backup: backupPayload, customName: 'Mon Budget Restauré' });
    expect(importRes.status).toBe(201);
    expect(importRes.body.budget.name).toBe('Mon Budget Restauré');
    expect(importRes.body.budget.id).not.toBe(owner.budgetId);
    expect(importRes.body.summary).toEqual({
      periodsCount: 2,
      envelopesCount: 5,
      transactionsCount: 2,
      goalsCount: 1,
      assetsCount: 1
    });

    const restoredBudgetId = importRes.body.budget.id;

    // Vérifier le remapping des ObjectId et l'intégrité des calculs
    const restoredPeriods = await BudgetPeriodModel.find({ budgetId: restoredBudgetId }).sort({
      month: 1
    });
    expect(restoredPeriods).toHaveLength(2);
    expect(restoredPeriods[0].summary.plannedIncome).toBe(2500);
    expect(restoredPeriods[0].summary.plannedFixedCharges).toBe(900);
    expect(restoredPeriods[0].summary.plannedSavings).toBe(200);
    expect(restoredPeriods[0].summary.spentVariables).toBe(120);
    expect(restoredPeriods[0].summary.remainingToLive).toBe(1280);

    const restoredGoals = await SavingsGoalModel.find({ budgetId: restoredBudgetId });
    expect(restoredGoals).toHaveLength(1);
    expect(restoredGoals[0].currentAmount).toBe(350); // 200 initial + 200 contrib - 50 withdrawal
    expect(restoredGoals[0].assetAccountId).toBeDefined();
    expect(restoredGoals[0].assetAccountId?.toString()).not.toBe(asset._id.toString());

    const restoredEnvelopes = await EnvelopeModel.find({ budgetId: restoredBudgetId });
    const restoredCoursesP2 = restoredEnvelopes.find(
      (e) => e.name === 'Courses' && e.rolloverAmount === 280
    );
    const restoredCoursesP1 = restoredEnvelopes.find(
      (e) => e.name === 'Courses' && e.rolloverAmount === 0
    );
    expect(restoredCoursesP2?.previousEnvelopeId?.toString()).toBe(
      restoredCoursesP1?._id.toString()
    );

    const restoredTxs = await TransactionModel.find({ budgetId: restoredBudgetId });
    expect(restoredTxs).toHaveLength(2);
    expect(restoredTxs[0].splitGroupId).toBeDefined();
    expect(restoredTxs[0].splitGroupId).toBe(restoredTxs[1].splitGroupId);
    expect(restoredTxs[0].splitGroupId).not.toBe(splitId);
  });

  it('supporte la rétrocompatibilité schemaVersion: 1 (sans assets) et rejette les payloads invalides ou injections $', async () => {
    const owner = await registerAndLogin('v1@eparnio.test', 'Bob');

    // Sans JWT -> 401
    const unauthRes = await request(app).post('/api/budgets/import/json/preview').send({});
    expect(unauthRes.status).toBe(401);

    // Version non supportée -> 400
    const badVersion = await request(app)
      .post('/api/budgets/import/json/preview')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        schemaVersion: 99,
        budget: { name: 'Test' },
        periods: [],
        envelopes: [],
        transactions: [],
        goals: []
      });
    expect(badVersion.status).toBe(400);

    // Injection clé MongoDB ($) -> 400
    const injectionRes = await request(app)
      .post('/api/budgets/import/json/preview')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        schemaVersion: 1,
        budget: { name: 'Test', $ne: true },
        periods: [],
        envelopes: [],
        transactions: [],
        goals: []
      });
    expect(injectionRes.status).toBe(400);

    // Rétrocompatibilité v1 sans champ assets -> 201
    const v1Res = await request(app)
      .post('/api/budgets/import/json')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        schemaVersion: 1,
        budget: { name: 'Backup V1', budgetStartDay: 1 },
        periods: [],
        envelopes: [],
        transactions: [],
        goals: []
      });
    expect(v1Res.status).toBe(201);
    expect(v1Res.body.summary.assetsCount).toBe(0);
  });

  it('gère le mode replace_existing (owner autorisé, editor refusé 403)', async () => {
    const owner = await registerAndLogin('rep-owner@eparnio.test', 'Claire');
    const editor = await registerAndLogin('rep-editor@eparnio.test', 'David');

    // Ajouter editor au budget de owner
    await BudgetModel.findByIdAndUpdate(owner.budgetId, {
      $set: { type: 'shared' },
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(editor.userId),
          role: 'editor',
          color: '#10B981',
          declaredMonthlyIncome: 0
        }
      }
    });

    const validBackup = {
      schemaVersion: 2,
      budget: { name: 'Remplacé', budgetStartDay: 5 },
      periods: [
        {
          id: 'p1',
          month: 3,
          year: 2026,
          startDate: '2026-03-05T00:00:00.000Z',
          endDate: '2026-04-04T23:59:59.999Z'
        }
      ],
      envelopes: [],
      transactions: [],
      goals: [],
      assets: []
    };

    // Editor -> 403
    const forbiddenRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/import/json`)
      .set('Authorization', `Bearer ${editor.token}`)
      .send(validBackup);
    expect(forbiddenRes.status).toBe(403);

    // Owner -> 200
    const okRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/import/json`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send(validBackup);
    expect(okRes.status).toBe(200);
    expect(okRes.body.budget.id).toBe(owner.budgetId);
    expect(okRes.body.budget.budgetStartDay).toBe(5);
    expect(okRes.body.summary.periodsCount).toBe(1);
  });
});

```

---

## `backend/src/__tests__/monthClosing.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';

describe('Étape 28 — Rituel de clôture de fin de mois (POST /periods/:periodId/close)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await Promise.all([
      TransactionModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      SavingsGoalModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      UserModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function registerUser(email = 'closing@eparnio.fr') {
    const res = await request(app).post('/api/auth/register').send({
      email,
      password: 'Password123!',
      displayName: 'Camille',
      budgetStartDay: 1
    });
    expect(res.status).toBe(201);
    return {
      token: res.body.token as string,
      budgetId: res.body.defaultBudget.id as string
    };
  }

  it('applique rollover_next_month, transfer_to_goal et reset_zero, ajuste M+1 et bloque une seconde clôture (409)', async () => {
    const { token, budgetId } = await registerUser();

    // Période Janvier 2026
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);
    expect(janRes.status).toBe(200);
    const janPeriodId = janRes.body.period.id as string;

    // Objectif d'épargne Vacances (initial 200 €)
    const goalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Vacances',
        icon: '✈️',
        color: '#3B82F6',
        targetAmount: 2000,
        initialAmount: 200
      });
    expect(goalRes.status).toBe(201);
    const goalId = goalRes.body.goal.id as string;

    // Revenu récurrent 3 000 €
    const salaryRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3000,
        isRecurring: true
      });
    const salaryId = salaryRes.body.envelope.id as string;

    // Charge fixe récurrente Loyer 900 €
    const rentRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 900,
        isRecurring: true
      });
    const rentId = rentRes.body.envelope.id as string;

    // Enveloppe Courses (rolloverEnabled: false) : 300 €, dépensé 210 € -> surplus 90 € (choisi: rollover_next_month)
    const coursesRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 300,
        rolloverEnabled: false
      });
    const coursesId = coursesRes.body.envelope.id as string;
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: coursesId, label: 'Supermarché', amount: 210 });

    // Enveloppe Sorties (rolloverEnabled: false) : 200 €, dépensé 120 € -> surplus 80 € (choisi: transfer_to_goal)
    const sortiesRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Sorties',
        allocatedAmount: 200,
        rolloverEnabled: false
      });
    const sortiesId = sortiesRes.body.envelope.id as string;
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: sortiesId, label: 'Ciné', amount: 120 });

    // Enveloppe Shopping (rolloverEnabled: true) : 150 €, dépensé 100 € -> surplus 50 € (choisi: reset_zero)
    const shoppingRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Shopping',
        allocatedAmount: 150,
        rolloverEnabled: true
      });
    const shoppingId = shoppingRes.body.envelope.id as string;
    await request(app)
      .post(`/api/periods/${janPeriodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId: shoppingId, label: 'Chemise', amount: 100 });

    // Clôture de Janvier 2026
    const closeRes = await request(app)
      .post(`/api/budgets/${budgetId}/periods/${janPeriodId}/close`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeDecisions: [
          { envelopeId: coursesId, action: 'rollover_next_month' },
          { envelopeId: sortiesId, action: 'transfer_to_goal', goalId },
          { envelopeId: shoppingId, action: 'reset_zero' }
        ],
        nextMonthAdjustments: [
          { sourceEnvelopeId: salaryId, allocatedAmount: 3200, include: true },
          { sourceEnvelopeId: rentId, allocatedAmount: 900, include: false },
          { sourceEnvelopeId: coursesId, allocatedAmount: 350, include: true }
        ]
      });

    expect(closeRes.status).toBe(200);
    expect(closeRes.body.closedPeriod.closedAt).toEqual(expect.any(String));
    expect(closeRes.body.closedPeriod.summary.plannedSavings).toBe(80);
    expect(closeRes.body.transferredTotal).toBe(80);

    // Vérification objectif d'épargne mis à jour : 200 initial + 80 surplus = 280 €
    expect(closeRes.body.updatedGoals).toHaveLength(1);
    expect(closeRes.body.updatedGoals[0].currentAmount).toBe(280);

    // Vérification période M+1 (Février 2026)
    expect(closeRes.body.nextPeriod.label).toBe('Février 2026');
    const nextEnvs = closeRes.body.nextEnvelopes as Array<{
      name: string;
      pillar: string;
      allocatedAmount: number;
      rolloverAmount: number;
    }>;

    // Loyer exclu (include: false), Salaire passé à 3200 €
    expect(nextEnvs.find((e) => e.name === 'Loyer')).toBeUndefined();
    expect(nextEnvs.find((e) => e.name === 'Salaire')?.allocatedAmount).toBe(3200);

    // Courses : montant ajusté à 350 € + rolloverAmount 90 € (même si rolloverEnabled était false)
    const nextCourses = nextEnvs.find((e) => e.name === 'Courses');
    expect(nextCourses?.allocatedAmount).toBe(350);
    expect(nextCourses?.rolloverAmount).toBe(90);

    // Sorties : rolloverAmount 0 € car transféré en épargne
    expect(nextEnvs.find((e) => e.name === 'Sorties')?.rolloverAmount).toBe(0);

    // Shopping : rolloverAmount 0 € car remis à zéro (même si rolloverEnabled était true)
    expect(nextEnvs.find((e) => e.name === 'Shopping')?.rolloverAmount).toBe(0);

    // Seconde tentative de clôture -> 409 Conflict
    const retryRes = await request(app)
      .post(`/api/budgets/${budgetId}/periods/${janPeriodId}/close`)
      .set('Authorization', `Bearer ${token}`)
      .send({});
    expect(retryRes.status).toBe(409);
  });

  it('valide les erreurs 400 (transfer_to_goal sans goalId), 404 (goal étranger) et 403 (tiers)', async () => {
    const owner = await registerUser('owner.close@eparnio.fr');
    const intruder = await registerUser('intruder.close@eparnio.fr');

    const periodRes = await request(app)
      .get(`/api/budgets/${owner.budgetId}/periods/by-month?year=2026&month=5`)
      .set('Authorization', `Bearer ${owner.token}`);
    const periodId = periodRes.body.period.id as string;

    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Loisirs',
        allocatedAmount: 100
      });
    const envId = envRes.body.envelope.id as string;

    const intruderGoalRes = await request(app)
      .post(`/api/budgets/${intruder.budgetId}/goals`)
      .set('Authorization', `Bearer ${intruder.token}`)
      .send({
        name: 'Autre objectif',
        targetAmount: 500
      });
    const foreignGoalId = intruderGoalRes.body.goal.id as string;

    // 400 : transfer_to_goal sans goalId
    const missingGoalRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/periods/${periodId}/close`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        envelopeDecisions: [{ envelopeId: envId, action: 'transfer_to_goal' }]
      });
    expect(missingGoalRes.status).toBe(400);

    // 404 : goalId appartenant à un autre budget
    const foreignGoalRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/periods/${periodId}/close`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        envelopeDecisions: [{ envelopeId: envId, action: 'transfer_to_goal', goalId: foreignGoalId }]
      });
    expect(foreignGoalRes.status).toBe(404);

    // 403 : accès tiers refusé
    const forbiddenRes = await request(app)
      .post(`/api/budgets/${owner.budgetId}/periods/${periodId}/close`)
      .set('Authorization', `Bearer ${intruder.token}`)
      .send({});
    expect(forbiddenRes.status).toBe(403);
  });
});

```

---

## `backend/src/__tests__/netWorth.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { UserModel } from '../models/User.model';

describe('Patrimoine Net & Comptes Actifs/Passifs', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await EnvelopeModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await AssetAccountModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('calcule Actifs - Passifs, gère les projets liés (N->1) et l historique', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'networth@eparnio.fr',
      password: 'Password123!',
      displayName: 'Clara',
    });
    const token = reg.body.token as string;
    const userId = reg.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Patrimoine Clara',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const livretRes = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Livret A',
        category: 'cash',
        icon: '🏦',
        currentBalance: 5000,
      });
    expect(livretRes.status).toBe(201);
    const livretId = livretRes.body.asset._id as string;

    await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Crédit Auto',
        category: 'liability',
        icon: '🚗',
        currentBalance: 2000,
      });

    // Lier 2 projets virtuels sur le même Livret A
    await SavingsGoalModel.create({
      budgetId: budget._id,
      name: 'Vacances Italie',
      icon: '🇮🇹',
      targetAmount: 1500,
      currentAmount: 800,
      assetAccountId: livretId,
    });
    await SavingsGoalModel.create({
      budgetId: budget._id,
      name: 'Matelas sécurité',
      icon: '🛡️',
      targetAmount: 5000,
      currentAmount: 4200,
      assetAccountId: livretId,
    });

    const nwRes = await request(app)
      .get(`/api/budgets/${String(budget._id)}/net-worth`)
      .set('Authorization', `Bearer ${token}`);

    expect(nwRes.status).toBe(200);
    expect(nwRes.body.netWorth.totalAssets).toBe(5000);
    expect(nwRes.body.netWorth.totalLiabilities).toBe(2000);
    expect(nwRes.body.netWorth.netWorth).toBe(3000);

    const livret = nwRes.body.netWorth.accounts.find(
      (a: { name: string }) => a.name === 'Livret A'
    );
    expect(livret.linkedGoals).toHaveLength(2);
  });

  it('gère les opérations patrimoniales (asset <-> asset, savings_goal <-> asset, budget_period <-> asset)', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'ops@eparnio.fr',
      password: 'Password123!',
      displayName: 'Léo',
    });
    const token = reg.body.token as string;
    const userId = reg.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Budget Léo',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const livretA = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Livret A', category: 'cash', currentBalance: 2000 });
    const ldds = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'LDDS', category: 'cash', currentBalance: 500 });

    const livretAId = livretA.body.asset._id as string;
    const lddsId = ldds.body.asset._id as string;

    // 1. Transfert asset <-> asset (retrait 300 de Livret A vers LDDS)
    const transferRes = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets/${livretAId}/operations`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        mode: 'withdraw',
        amount: 300,
        label: 'Virement vers LDDS',
        counterpartyType: 'asset',
        counterpartyId: lddsId,
      });
    expect(transferRes.status).toBe(200);

    const nwAfterTransfer = await request(app)
      .get(`/api/budgets/${String(budget._id)}/net-worth`)
      .set('Authorization', `Bearer ${token}`);
    expect(nwAfterTransfer.body.netWorth.netWorth).toBe(2500);
    const updatedLivretA = nwAfterTransfer.body.netWorth.accounts.find(
      (a: { name: string }) => a.name === 'Livret A'
    );
    const updatedLdds = nwAfterTransfer.body.netWorth.accounts.find(
      (a: { name: string }) => a.name === 'LDDS'
    );
    expect(updatedLivretA.currentBalance).toBe(1700);
    expect(updatedLdds.currentBalance).toBe(800);

    // 2. Transfert savings_goal <-> asset
    const goal = await SavingsGoalModel.create({
      budgetId: budget._id,
      name: 'Vacances',
      icon: '🏖️',
      targetAmount: 1000,
      currentAmount: 400,
    });
    const goalOpRes = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets/${livretAId}/operations`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        mode: 'add',
        amount: 150,
        label: 'Transfert depuis projet Vacances',
        counterpartyType: 'savings_goal',
        counterpartyId: String(goal._id),
      });
    expect(goalOpRes.status).toBe(200);
    const refreshedGoal = await SavingsGoalModel.findById(goal._id);
    expect(refreshedGoal?.currentAmount).toBe(250);

    // 3. Transfert budget_period <-> asset
    const periodRes = await request(app)
      .get(`/api/budgets/${String(budget._id)}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = (periodRes.body.period.id ?? periodRes.body.period._id) as string;

    const periodOpRes = await request(app)
      .post(`/api/budgets/${String(budget._id)}/assets/${livretAId}/operations`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        mode: 'add',
        amount: 200,
        label: 'Versement depuis le budget mensuel',
        counterpartyType: 'budget_period',
        periodId,
      });
    expect(periodOpRes.status).toBe(200);
    const periodEnvelopes = await EnvelopeModel.find({ budgetPeriodId: periodId });
    expect(periodEnvelopes.some((e) => e.pillar === 'savings' && e.allocatedAmount === 200)).toBe(true);
  });
});

```

---

## `backend/src/__tests__/notifications.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import webpush from 'web-push';

vi.mock('web-push', () => ({
  default: {
    setVapidDetails: vi.fn(),
    sendNotification: vi.fn(),
  },
}));
import { createApp } from '../app';
import { env } from '../config/env';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PushSubscriptionModel } from '../models/PushSubscription.model';
import { UserModel } from '../models/User.model';
import {
  checkAndSendDueAlerts,
  checkAndSendEnvelopeThresholdAlerts,
  sendPushToUser,
} from '../services/pushNotification.service';

describe('Notifications Push PWA (/api/notifications/*)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await PushSubscriptionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('rejette une requête non authentifiée (401)', async () => {
    const res = await request(app).get('/api/notifications/vapid-public-key');
    expect(res.status).toBe(401);
  });

  it('gère subscribe, preferences et unsubscribe avec JWT', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'push@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alex',
    });
    expect(reg.status).toBe(201);
    const token = reg.body.token as string;

    const subRes = await request(app)
      .post('/api/notifications/subscribe')
      .set('Authorization', `Bearer ${token}`)
      .send({
        endpoint: 'https://fcm.googleapis.com/fcm/send/abc',
        keys: { p256dh: 'key1', auth: 'auth1' },
      });
    expect(subRes.status).toBe(201);
    expect(await PushSubscriptionModel.countDocuments()).toBe(1);

    const prefRes = await request(app)
      .patch('/api/notifications/preferences')
      .set('Authorization', `Bearer ${token}`)
      .send({
        dailyReminderEnabled: true,
        dailyReminderHour: '19:00',
        upcomingDueAlertEnabled: false,
      });
    expect(prefRes.status).toBe(200);
    expect(prefRes.body.notificationPreferences.dailyReminderEnabled).toBe(true);
    expect(prefRes.body.notificationPreferences.dailyReminderHour).toBe('19:00');
    expect(prefRes.body.notificationPreferences.upcomingDueAlertEnabled).toBe(false);

    const unsubRes = await request(app)
      .delete('/api/notifications/unsubscribe')
      .set('Authorization', `Bearer ${token}`)
      .send({ endpoint: 'https://fcm.googleapis.com/fcm/send/abc' });
    expect(unsubRes.status).toBe(200);
    expect(await PushSubscriptionModel.countDocuments()).toBe(0);
  });

  it('nettoie les abonnements expirés (410 Gone) lors de sendPushToUser', async () => {
    const user = await UserModel.create({
      email: 'gone@eparnio.fr',
      passwordHash: 'hash',
      displayName: 'Gone',
    });
    await PushSubscriptionModel.create({
      userId: user._id,
      endpoint: 'https://push.example.com/expired',
      keys: { p256dh: 'k', auth: 'a' },
    });

    // Simuler VAPID configuré via env
    env.VAPID_PUBLIC_KEY = 'BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8';
    env.VAPID_PRIVATE_KEY = 'UUxI4O8-FbRouAevSmBQ6o18hgE4nSG3qwvJTfKc-ls';
    vi.mocked(webpush.sendNotification).mockRejectedValueOnce({ statusCode: 410 });

    const result = await sendPushToUser(String(user._id), {
      title: 'Test',
      body: 'Body',
    });

    expect(result.removed).toBe(1);
    expect(await PushSubscriptionModel.countDocuments({ userId: user._id })).toBe(0);
  });

  it('détecte les échéances à J-2 et les enveloppes >= 80%', async () => {
    const user = await UserModel.create({
      email: 'alerts@eparnio.fr',
      passwordHash: 'hash',
      displayName: 'Alerts',
    });
    await PushSubscriptionModel.create({
      userId: user._id,
      endpoint: 'https://push.example.com/ok',
      keys: { p256dh: 'k', auth: 'a' },
    });

    const budget = await BudgetModel.create({
      name: 'Perso',
      type: 'personal',
      ownerId: user._id,
      budgetStartDay: 1,
      members: [{ userId: user._id, role: 'owner' }],
    });

    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999));

    const period = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: now.getUTCFullYear(),
      month: now.getUTCMonth() + 1,
      label: 'Mois courant',
      startDate: start,
      endDate: end,
    });

    const inTwoDays = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 2, 12, 0, 0)
    );

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      allocatedAmount: 800,
      spentOrPaidAmount: 0,
      isPaid: false,
      date: inTwoDays,
    });

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 200,
      spentOrPaidAmount: 170, // 85%
    });

    const sendSpy = vi.mocked(webpush.sendNotification).mockResolvedValue({} as never);
    sendSpy.mockClear();

    const dueCount = await checkAndSendDueAlerts(now);
    const thresholdCount = await checkAndSendEnvelopeThresholdAlerts();

    expect(dueCount).toBe(1);
    expect(thresholdCount).toBe(1);
    expect(sendSpy).toHaveBeenCalledTimes(2);
  });
});

```

---

## `backend/src/__tests__/onboardingBootstrap.test.ts`

```ts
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

```

---

## `backend/src/__tests__/openapi.test.ts`

```ts
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { buildOpenApiSpec } from '../services/openapi.service';

describe('OpenAPI / Swagger documentation (Zod v4)', () => {
  it('génère une spécification OpenAPI 3.1.0 valide depuis les schémas Zod v4', () => {
    const spec = buildOpenApiSpec('/api') as {
      openapi: string;
      info: { title: string; version: string };
      components: { schemas: Record<string, unknown> };
      paths: Record<string, unknown>;
    };

    expect(spec.openapi).toBe('3.1.0');
    expect(spec.info.title).toBe('Eparnio API');
    expect(spec.components.schemas).toHaveProperty('RegisterRequest');
    expect(spec.components.schemas).toHaveProperty('LoginRequest');
    expect(spec.components.schemas).toHaveProperty('CreateBudgetRequest');
    expect(spec.components.schemas).toHaveProperty('CreateEnvelopeRequest');
    expect(spec.components.schemas).toHaveProperty('CreateTransactionRequest');
    expect(spec.paths).toHaveProperty('/auth/login');
    expect(spec.paths).toHaveProperty('/budgets');
    expect(spec.paths).toHaveProperty('/periods/{periodId}/transactions');
  });

  it('expose GET /api/docs/openapi.json et GET /api/docs', async () => {
    const app = createApp();

    const jsonRes = await request(app).get('/api/docs/openapi.json');
    expect(jsonRes.status).toBe(200);
    expect(jsonRes.body.openapi).toBe('3.1.0');
    expect(jsonRes.body.components.schemas.CreateTransactionRequest).toBeDefined();

    const htmlRes = await request(app).get('/api/docs');
    expect(htmlRes.status).toBe(200);
    expect(htmlRes.headers['content-type']).toContain('text/html');
    expect(htmlRes.text).toContain('SwaggerUIBundle');
    expect(htmlRes.text).toContain('/api/docs/openapi.json');
  });
});

```

---

## `backend/src/__tests__/payeeRule.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { PayeeRuleModel } from '../models/PayeeRule.model';
import { UserModel } from '../models/User.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, displayName: string) {
  const res = await request(app)
    .post('/api/auth/register')
    .set('x-test-rate-limit-key', `rule-${email}`)
    .send({ email, password: 'Password123', displayName });
  return {
    token: res.body.token as string,
    userId: res.body.user.id as string,
    budgetId: res.body.defaultBudget.id as string
  };
}

describe('Règles d’Auto-Catégorisation / Payee Rules (Étape 54)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      PayeeRuleModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('gère le CRUD complet, le réordonnancement, la validation Zod et le contrôle d’accès viewer (403)', async () => {
    const owner = await registerUser('pr-owner@eparnio.test', 'Alice');
    const viewer = await registerUser('pr-viewer@eparnio.test', 'Bob');

    await BudgetModel.findByIdAndUpdate(owner.budgetId, {
      $set: { type: 'shared' },
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(viewer.userId),
          role: 'viewer',
          color: '#3B82F6',
          declaredMonthlyIncome: 0
        }
      }
    });

    // Rejet si aucune action définie -> 400
    const badRule = await request(app)
      .post(`/api/budgets/${owner.budgetId}/payee-rules`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ pattern: 'carrefour' });
    expect(badRule.status).toBe(400);

    // Création règle 1 (Carrefour -> Courses + tag)
    const r1 = await request(app)
      .post(`/api/budgets/${owner.budgetId}/payee-rules`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        pattern: 'CARREFOUR',
        targetEnvelopeName: 'Courses',
        renameLabel: 'Carrefour',
        addTags: ['#Alimentation']
      });
    expect(r1.status).toBe(201);
    expect(r1.body.rule.addTags).toEqual(['alimentation']);

    // Création règle 2 (autoExcludeFromImport)
    const r2 = await request(app)
      .post(`/api/budgets/${owner.budgetId}/payee-rules`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        pattern: 'VIREMENT INTERNE',
        autoExcludeFromImport: true
      });
    expect(r2.status).toBe(201);
    expect(r2.body.rule.autoExcludeFromImport).toBe(true);

    // Viewer peut lister (200) mais pas créer ni réordonner (403)
    const listViewer = await request(app)
      .get(`/api/budgets/${owner.budgetId}/payee-rules`)
      .set('Authorization', `Bearer ${viewer.token}`);
    expect(listViewer.status).toBe(200);
    expect(listViewer.body.rules).toHaveLength(2);

    const forbiddenViewer = await request(app)
      .post(`/api/budgets/${owner.budgetId}/payee-rules`)
      .set('Authorization', `Bearer ${viewer.token}`)
      .send({ pattern: 'TEST', autoExcludeFromImport: true });
    expect(forbiddenViewer.status).toBe(403);

    // Réordonnancement par owner
    const reorderRes = await request(app)
      .patch(`/api/budgets/${owner.budgetId}/payee-rules/reorder`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ orderedIds: [r2.body.rule.id, r1.body.rule.id] });
    expect(reorderRes.status).toBe(200);
    expect(reorderRes.body.rules[0].id).toBe(r2.body.rule.id);

    // Désactivation + suppression
    const patchRes = await request(app)
      .patch(`/api/budgets/${owner.budgetId}/payee-rules/${r1.body.rule.id}`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ isActive: false });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.rule.isActive).toBe(false);

    const delRes = await request(app)
      .delete(`/api/budgets/${owner.budgetId}/payee-rules/${r1.body.rule.id}`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(delRes.status).toBe(200);
  });
});

```

---

## `backend/src/__tests__/period-envelope.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';
import {
  computeCycleBounds,
  computeMonthsDifference,
  computeNextRecurrenceRemainingCount,
  isRolloverCandidate,
  resolveCycleYearMonthForDate
} from '../services/periodRollover.service';
import { calculateRemainingToLive } from '../services/remainingToLive.service';
import { calculateZeroBasedSummary, roundCurrency } from '../services/zeroBasedBudget.service';

describe('Services financiers Base Zéro, Reste à vivre & Cycles', () => {
  it('calcule exactement remainingToAllocate et remainingToLive sans dérive flottante', () => {
    expect(roundCurrency(-0.001)).toBe(0);

    const summary = calculateZeroBasedSummary([
      { pillar: 'income', allocatedAmount: 1500.5, spentOrPaidAmount: 0 },
      { pillar: 'income', allocatedAmount: 2000, spentOrPaidAmount: 0 },
      { pillar: 'fixed_charge', allocatedAmount: 1069.99, spentOrPaidAmount: 0 },
      { pillar: 'variable_envelope', allocatedAmount: 500.51, spentOrPaidAmount: 120 },
      { pillar: 'savings', allocatedAmount: 150, spentOrPaidAmount: 0 }
    ]);

    expect(summary).toEqual({
      plannedIncome: 3500.5,
      plannedFixedCharges: 1069.99,
      plannedEnvelopes: 500.51,
      plannedSavings: 150,
      spentVariables: 120,
      remainingToAllocate: 1780
    });

    const remainingToLive = calculateRemainingToLive(summary);
    // 3500.50 - 1069.99 - 150 - 120 = 2160.51
    expect(remainingToLive).toBe(2160.51);
  });

  it('gère les bornes de cycle budgétaire et fins de mois (31 -> février 28/29)', () => {
    const feb2025 = computeCycleBounds(2025, 2, 31);
    expect(feb2025.label).toBe('Février 2025');
    expect(feb2025.startDate.toISOString()).toBe('2025-01-31T00:00:00.000Z');
    expect(feb2025.endDate.toISOString()).toBe('2025-02-27T23:59:59.999Z');

    const cycleOct29 = resolveCycleYearMonthForDate(new Date('2025-10-29T10:00:00.000Z'), 28);
    expect(cycleOct29).toEqual({ year: 2025, month: 11 });

    const cycleOct10 = resolveCycleYearMonthForDate(new Date('2025-10-10T10:00:00.000Z'), 28);
    expect(cycleOct10).toEqual({ year: 2025, month: 10 });
  });

  it('évalue isRolloverCandidate et computeNextRecurrenceRemainingCount (fréquences, date de fin, mensualités)', () => {
    expect(computeMonthsDifference({ year: 2026, month: 1 }, { year: 2026, month: 4 })).toBe(3);

    expect(
      computeNextRecurrenceRemainingCount(
        { recurrenceFrequency: 'monthly', recurrenceRemainingCount: 3 },
        1
      )
    ).toBe(2);
    expect(
      computeNextRecurrenceRemainingCount(
        { recurrenceFrequency: 'quarterly', recurrenceRemainingCount: 2 },
        3
      )
    ).toBe(1);
    expect(
      computeNextRecurrenceRemainingCount(
        { recurrenceFrequency: 'monthly', recurrenceRemainingCount: 1 },
        1
      )
    ).toBeUndefined();

    const baseQuarterly = {
      pillar: 'fixed_charge' as const,
      isRecurring: true,
      recurrenceFrequency: 'quarterly' as const,
      date: new Date('2026-01-10T12:00:00.000Z')
    };

    expect(
      isRolloverCandidate(baseQuarterly, {
        sourceYear: 2026,
        sourceMonth: 1,
        targetYear: 2026,
        targetMonth: 2
      })
    ).toBe(false);
    expect(
      isRolloverCandidate(baseQuarterly, {
        sourceYear: 2026,
        sourceMonth: 1,
        targetYear: 2026,
        targetMonth: 4
      })
    ).toBe(true);

    const semiannual = {
      pillar: 'fixed_charge' as const,
      isRecurring: true,
      recurrenceFrequency: 'semiannual' as const,
      date: new Date('2026-01-10T12:00:00.000Z')
    };
    expect(
      isRolloverCandidate(semiannual, {
        sourceYear: 2026,
        sourceMonth: 1,
        targetYear: 2026,
        targetMonth: 4
      })
    ).toBe(false);
    expect(
      isRolloverCandidate(semiannual, {
        sourceYear: 2026,
        sourceMonth: 1,
        targetYear: 2026,
        targetMonth: 7
      })
    ).toBe(true);

    const yearly = {
      pillar: 'income' as const,
      isRecurring: true,
      recurrenceFrequency: 'yearly' as const,
      date: new Date('2026-01-10T12:00:00.000Z')
    };
    expect(
      isRolloverCandidate(yearly, {
        sourceYear: 2026,
        sourceMonth: 1,
        targetYear: 2027,
        targetMonth: 1
      })
    ).toBe(true);

    const limitedEndDate = {
      pillar: 'fixed_charge' as const,
      isRecurring: true,
      recurrenceFrequency: 'monthly' as const,
      recurrenceEndDate: new Date('2026-03-10T00:00:00.000Z'),
      date: new Date('2026-01-10T12:00:00.000Z')
    };
    expect(
      isRolloverCandidate(limitedEndDate, {
        sourceYear: 2026,
        sourceMonth: 2,
        targetYear: 2026,
        targetMonth: 3
      })
    ).toBe(true);
    expect(
      isRolloverCandidate(limitedEndDate, {
        sourceYear: 2026,
        sourceMonth: 3,
        targetYear: 2026,
        targetMonth: 4
      })
    ).toBe(false);

    expect(
      isRolloverCandidate(
        {
          pillar: 'fixed_charge',
          isRecurring: true,
          recurrenceFrequency: 'monthly',
          recurrenceRemainingCount: 1,
          date: new Date('2026-03-10T12:00:00.000Z')
        },
        { sourceYear: 2026, sourceMonth: 3, targetYear: 2026, targetMonth: 4 }
      )
    ).toBe(false);
  });
});

describe('API Cycles Budgétaires & Enveloppes (/periods & /envelopes)', () => {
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

  async function setupUserAndBudget(email = 'johann@eparnio.fr') {
    const res = await request(app).post('/api/auth/register').send({
      email,
      password: 'Password123!',
      displayName: 'Johann',
      budgetStartDay: 1
    });
    return {
      token: res.body.token as string,
      budgetId: res.body.defaultBudget.id as string
    };
  }

  it('crée une période /by-month, ajoute/édite/pointe/réordonne/supprime et met à jour Base Zéro', async () => {
    const { token, budgetId } = await setupUserAndBudget();

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2025&month=12`)
      .set('Authorization', `Bearer ${token}`);

    expect(periodRes.status).toBe(200);
    expect(periodRes.body.period.label).toBe('Décembre 2025');
    expect(periodRes.body.period.summary.remainingToAllocate).toBe(0);
    const periodId = periodRes.body.period.id as string;

    // 1. Revenu 3 500 €
    const incRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3500,
        icon: '💵',
        color: '#FCE96A',
        isRecurring: true
      });
    expect(incRes.status).toBe(201);
    expect(incRes.body.period.summary.plannedIncome).toBe(3500);
    expect(incRes.body.period.summary.remainingToAllocate).toBe(3500);
    expect(incRes.body.period.summary.remainingToLive).toBe(3500);
    const incomeId = incRes.body.envelope.id as string;

    // 2. Deux dépenses fixes (Loyer 950 € récurrent, Assurance 120 €)
    const rentRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 950,
        icon: '🏠',
        color: '#38BDF8',
        isRecurring: true
      });
    const rentId = rentRes.body.envelope.id as string;

    const insRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Assurance',
        allocatedAmount: 120,
        icon: '🚗',
        color: '#FB923C',
        isRecurring: false
      });
    const insId = insRes.body.envelope.id as string;

    expect(insRes.body.period.summary).toMatchObject({
      plannedIncome: 3500,
      plannedFixedCharges: 1070,
      remainingToAllocate: 2430,
      remainingToLive: 2430
    });

    // 3. Pointage isPaid sur le Loyer + modification montant
    const patchRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/${rentId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ isPaid: true, allocatedAmount: 1000 });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.envelope.isPaid).toBe(true);
    expect(patchRes.body.period.summary.plannedFixedCharges).toBe(1120);
    expect(patchRes.body.period.summary.remainingToLive).toBe(2380);

    // 4. Réordonnancement Assurance avant Loyer
    const reorderRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/reorder`)
      .set('Authorization', `Bearer ${token}`)
      .send({ orderedIds: [insId, rentId] });
    expect(reorderRes.status).toBe(200);
    expect(reorderRes.body.envelopes[0].id).toBe(insId);
    expect(reorderRes.body.envelopes[1].id).toBe(rentId);

    // 5. Suppression de l'assurance et vérification du recalcul
    const deleteRes = await request(app)
      .delete(`/api/periods/${periodId}/envelopes/${insId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.period.summary.plannedFixedCharges).toBe(1000);
    expect(deleteRes.body.period.summary.remainingToAllocate).toBe(2500);

    // 6. Contrôle d'accès tiers (403)
    const intruder = await setupUserAndBudget('intrus@eparnio.fr');
    const forbiddenRes = await request(app)
      .get(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${intruder.token}`);
    expect(forbiddenRes.status).toBe(403);

    // Nettoyage warning variable inutilisée
    expect(incomeId).toEqual(expect.any(String));
  });

  it('reconduit automatiquement les récurrents et enveloppes variables au changement de mois', async () => {
    const { token, budgetId } = await setupUserAndBudget('rollover@eparnio.fr');

    const decRes = await request(app)
      .post(`/api/budgets/${budgetId}/periods`)
      .set('Authorization', `Bearer ${token}`)
      .send({ year: 2025, month: 12 });
    expect(decRes.status).toBe(201);
    const decPeriodId = decRes.body.period.id as string;

    // Salaire récurrent (pointé payé en décembre)
    await request(app)
      .post(`/api/periods/${decPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 2500,
        isRecurring: true,
        isPaid: true
      });

    // Prime ponctuelle (non récurrente -> ne doit pas être reconduite)
    await request(app)
      .post(`/api/periods/${decPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Prime Noël',
        allocatedAmount: 500,
        isRecurring: false
      });

    // Loyer récurrent + Enveloppe Courses
    await request(app)
      .post(`/api/periods/${decPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 800,
        isRecurring: true,
        isPaid: true
      });

    await request(app)
      .post(`/api/periods/${decPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400
      });

    // Passage au mois suivant (Janvier 2026) via /by-month
    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);

    expect(janRes.status).toBe(200);
    expect(janRes.body.period.label).toBe('Janvier 2026');
    const janEnvelopes = janRes.body.envelopes as Array<{
      name: string;
      pillar: string;
      isPaid: boolean;
      allocatedAmount: number;
    }>;

    // Prime Noël exclue, Salaire + Loyer + Courses reconduits avec isPaid remis à false
    expect(janEnvelopes).toHaveLength(3);
    expect(janEnvelopes.find((e) => e.name === 'Prime Noël')).toBeUndefined();
    expect(janEnvelopes.find((e) => e.name === 'Salaire')?.isPaid).toBe(false);
    expect(janEnvelopes.find((e) => e.name === 'Loyer')?.isPaid).toBe(false);
    expect(janEnvelopes.find((e) => e.name === 'Courses')?.allocatedAmount).toBe(400);

    // Résumé recalculé : 2500 - 800 - 400 = 1300
    expect(janRes.body.period.summary.remainingToAllocate).toBe(1300);

    // Endpoint /current et rollover manuel POST /:periodId/rollover vers Février 2026
    const currentRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    expect(currentRes.status).toBe(200);

    const febRolloverRes = await request(app)
      .post(`/api/budgets/${budgetId}/periods/${janRes.body.period.id}/rollover`)
      .set('Authorization', `Bearer ${token}`);
    expect(febRolloverRes.status).toBe(200);
    expect(febRolloverRes.body.period.label).toBe('Février 2026');
    expect(febRolloverRes.body.envelopes).toHaveLength(3);
  });

  it('reconduit les fréquences trimestrielles/semestrielles/annuelles, décrémente les mensualités et stoppe à échéance', async () => {
    const { token, budgetId } = await setupUserAndBudget('advanced-rec@eparnio.fr');

    const janRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=1`)
      .set('Authorization', `Bearer ${token}`);
    expect(janRes.status).toBe(200);
    const janPeriodId = janRes.body.period.id as string;

    // 1. Paiement en 3x (mensualités restantes : 3 en Jan -> 2 en Fév -> 1 en Mar -> stoppé en Avr)
    const splitRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Paiement 3x',
        allocatedAmount: 100,
        date: '2026-01-05T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'monthly',
        recurrenceRemainingCount: 3
      });
    expect(splitRes.status).toBe(201);
    expect(splitRes.body.envelope.recurrenceRemainingCount).toBe(3);

    // 2. Récurrence avec date de fin inclusive (15 mars 2026)
    const endRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Salle de sport',
        allocatedAmount: 40,
        date: '2026-01-10T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'monthly',
        recurrenceEndDate: '2026-03-15T23:59:59.999Z'
      });
    expect(endRes.status).toBe(201);

    // 3. Charge trimestrielle + charge semestrielle + revenu annuel
    const quartRes = await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Eau trimestrielle',
        allocatedAmount: 150,
        date: '2026-01-12T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'quarterly'
      });
    expect(quartRes.status).toBe(201);

    await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Assurance semestrielle',
        allocatedAmount: 300,
        date: '2026-01-15T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'semiannual'
      });

    await request(app)
      .post(`/api/periods/${janPeriodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Prime annuelle',
        allocatedAmount: 1200,
        date: '2026-01-20T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'yearly'
      });

    // Février 2026 : Paiement 3x (2 restantes) + Salle de sport ; trimestrielle/semestrielle/annuelle absentes
    const febRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=2`)
      .set('Authorization', `Bearer ${token}`);
    const febEnvs = febRes.body.envelopes as Array<{
      name: string;
      recurrenceRemainingCount?: number;
    }>;
    expect(febEnvs.find((e) => e.name === 'Paiement 3x')?.recurrenceRemainingCount).toBe(2);
    expect(febEnvs.find((e) => e.name === 'Salle de sport')).toBeDefined();
    expect(febEnvs.find((e) => e.name === 'Eau trimestrielle')).toBeUndefined();

    // Mars 2026 : Paiement 3x (1 restante) + Salle de sport (10 mars <= 15 mars)
    const marRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=3`)
      .set('Authorization', `Bearer ${token}`);
    const marEnvs = marRes.body.envelopes as Array<{
      id: string;
      name: string;
      recurrenceRemainingCount?: number;
    }>;
    expect(marEnvs.find((e) => e.name === 'Paiement 3x')?.recurrenceRemainingCount).toBe(1);
    expect(marEnvs.find((e) => e.name === 'Salle de sport')).toBeDefined();
    expect(marEnvs.find((e) => e.name === 'Eau trimestrielle')).toBeUndefined();

    // Avril 2026 (navigation séquentielle depuis Mars) :
    // Paiement 3x stoppé, Salle de sport stoppée (10 avril > 15 mars), Eau trimestrielle réapparaît !
    const aprRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=4`)
      .set('Authorization', `Bearer ${token}`);
    const aprEnvs = aprRes.body.envelopes as Array<{ id: string; name: string }>;
    expect(aprEnvs.find((e) => e.name === 'Paiement 3x')).toBeUndefined();
    expect(aprEnvs.find((e) => e.name === 'Salle de sport')).toBeUndefined();
    const eauApr = aprEnvs.find((e) => e.name === 'Eau trimestrielle');
    expect(eauApr).toBeDefined();

    // PATCH réinitialisant les options en passant isRecurring à false
    const stopRes = await request(app)
      .patch(`/api/periods/${aprRes.body.period.id}/envelopes/${eauApr!.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ isRecurring: false });
    expect(stopRes.status).toBe(200);
    expect(stopRes.body.envelope.isRecurring).toBe(false);
    expect(stopRes.body.envelope.recurrenceFrequency).toBe('monthly');

    // Juillet 2026 (M+6) : Assurance semestrielle présente, Eau trimestrielle stoppée en avril donc absente
    const julRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=7`)
      .set('Authorization', `Bearer ${token}`);
    const julEnvs = julRes.body.envelopes as Array<{ name: string }>;
    expect(julEnvs.find((e) => e.name === 'Assurance semestrielle')).toBeDefined();
    expect(julEnvs.find((e) => e.name === 'Eau trimestrielle')).toBeUndefined();

    // Janvier 2027 (M+12) : Prime annuelle reconduite
    const jan27Res = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2027&month=1`)
      .set('Authorization', `Bearer ${token}`);
    const jan27Envs = jan27Res.body.envelopes as Array<{ name: string }>;
    expect(jan27Envs.find((e) => e.name === 'Prime annuelle')).toBeDefined();
  });
});

```

---

## `backend/src/__tests__/periodLock.test.ts`

```ts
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

```

---

## `backend/src/__tests__/predictions.test.ts`

```ts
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

```

---

## `backend/src/__tests__/quickTemplatesAndSuggestions.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 32 — Auto-complétion & Favoris (quickTemplates & suggestions)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('gère le CRUD quickTemplates et retourne les suggestions de transactions du budget', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'templates@eparnio.fr',
      password: 'Password123!',
      displayName: 'Sam',
      budgetStartDay: 1
    });
    const token = (reg.body.accessToken ?? reg.body.token) as string;

    const budgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Budget Perso', type: 'personal' });
    const budgetId = (budgetRes.body.budget?.id ?? budgetRes.body.id) as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = (periodRes.body.period?.id ?? periodRes.body.id) as string;

    const envRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Épicerie Bio', pillar: 'variable_envelope', allocatedAmount: 300 });
    const envelopeId = (envRes.body.envelope?.id ?? envRes.body.id) as string;

    // Créer 2 transactions pour alimenter les suggestions
    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({ envelopeId, amount: 34.5, label: 'Biocoop', date: '2026-11-05' });

    const suggestionsRes = await request(app)
      .get(`/api/budgets/${budgetId}/transactions/suggestions`)
      .set('Authorization', `Bearer ${token}`);

    expect(suggestionsRes.status).toBe(200);
    expect(suggestionsRes.body.suggestions).toHaveLength(1);
    expect(suggestionsRes.body.suggestions[0]).toMatchObject({
      label: 'Biocoop',
      envelopeName: 'Épicerie Bio',
      lastAmount: 34.5,
      count: 1
    });

    // Créer un favori
    const createTplRes = await request(app)
      .post(`/api/budgets/${budgetId}/quick-templates`)
      .set('Authorization', `Bearer ${token}`)
      .send({ label: 'Café matin', envelopeName: 'Épicerie Bio', defaultAmount: 2.5 });

    expect(createTplRes.status).toBe(201);
    expect(createTplRes.body.quickTemplates).toHaveLength(1);
    expect(createTplRes.body.quickTemplates[0]).toMatchObject({
      label: 'Café matin',
      envelopeName: 'epicerie bio',
      defaultAmount: 2.5
    });

    const templateId = createTplRes.body.quickTemplates[0].id as string;

    // Supprimer le favori
    const deleteTplRes = await request(app)
      .delete(`/api/budgets/${budgetId}/quick-templates/${templateId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteTplRes.status).toBe(200);
    expect(deleteTplRes.body.quickTemplates).toHaveLength(0);
  });
});

```

---

## `backend/src/__tests__/realtime.test.ts`

```ts
import type { Response } from 'express';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { UserModel } from '../models/User.model';
import * as pushService from '../services/pushNotification.service';
import {
  disconnectUserFromBudget,
  emitBudgetEvent,
  notifySharedBudgetActivity,
  registerRealtimeClient,
  resetRealtimeClientsForTests
} from '../services/realtime.service';

const app = createApp();
let mongoServer: MongoMemoryServer;

function createMockSseResponse() {
  const chunks: string[] = [];
  const headers: Record<string, string> = {};
  const res = {
    status: vi.fn().mockReturnThis(),
    setHeader: vi.fn((k: string, v: string) => {
      headers[k.toLowerCase()] = v;
    }),
    flushHeaders: vi.fn(),
    write: vi.fn((chunk: string) => {
      chunks.push(chunk);
      return true;
    }),
    end: vi.fn()
  } as unknown as Response;
  return { res, chunks, headers };
}

describe('Synchronisation Temps Réel SSE & Notifications Partagées (Étape 53)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetRealtimeClientsForTests();
    resetAllRateLimiters();
    vi.restoreAllMocks();
    await Promise.all([UserModel.deleteMany({}), BudgetModel.deleteMany({})]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('configure les en-têtes Render/SSE anti-buffering, diffuse par budgetId et déconnecte un membre retiré', () => {
    const clientA = createMockSseResponse();
    const clientB = createMockSseResponse();

    const cleanupA = registerRealtimeClient('budget-1', 'user-a', clientA.res);
    const cleanupB = registerRealtimeClient('budget-2', 'user-b', clientB.res);

    expect(clientA.headers['content-type']).toContain('text/event-stream');
    expect(clientA.headers['cache-control']).toContain('no-transform');
    expect(clientA.headers['x-accel-buffering']).toBe('no');

    const delivered = emitBudgetEvent('budget-1', {
      type: 'transaction:created',
      actorUserId: 'user-x',
      actorName: 'Alex',
      summary: 'Alex a ajouté 38,00 € dans Courses',
      invalidateKeys: ['period', 'envelopes']
    });

    expect(delivered).toBe(1);
    expect(clientA.chunks.some((c) => c.includes('Alex a ajouté 38,00 €'))).toBe(true);
    expect(clientB.chunks.some((c) => c.includes('Alex a ajouté 38,00 €'))).toBe(false);

    const closed = disconnectUserFromBudget('budget-1', 'user-a');
    expect(closed).toBe(1);
    expect(clientA.res.end).toHaveBeenCalledTimes(1);

    cleanupA();
    cleanupB();
  });

  it('protège GET /api/budgets/:budgetId/events (401 sans JWT, 403 non-membre)', async () => {
    const ownerRes = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sse-owner')
      .send({ email: 'sse-owner@eparnio.test', password: 'Password123', displayName: 'Alice' });
    const otherRes = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sse-other')
      .send({ email: 'sse-other@eparnio.test', password: 'Password123', displayName: 'Bob' });

    const budgetId = ownerRes.body.defaultBudget.id as string;

    const unauth = await request(app).get(`/api/budgets/${budgetId}/events`);
    expect(unauth.status).toBe(401);

    const forbidden = await request(app)
      .get(`/api/budgets/${budgetId}/events`)
      .set('Authorization', `Bearer ${otherRes.body.token}`);
    expect(forbidden.status).toBe(403);
  });

  it('envoie les notifications Push d’activité partagée selon sharedActivityAlertEnabled (activé par défaut, exclut l’auteur)', async () => {
    const pushSpy = vi
      .spyOn(pushService, 'sendPushToUser')
      .mockResolvedValue({ sent: 1, removed: 0 });

    const actor = await UserModel.create({
      email: 'actor@eparnio.test',
      passwordHash: 'hash',
      displayName: 'Alex'
    });
    const partnerEnabled = await UserModel.create({
      email: 'partner1@eparnio.test',
      passwordHash: 'hash',
      displayName: 'Sam'
      // notificationPreferences absent -> sharedActivityAlertEnabled par défaut true
    });
    const partnerDisabled = await UserModel.create({
      email: 'partner2@eparnio.test',
      passwordHash: 'hash',
      displayName: 'Léo',
      notificationPreferences: {
        dailyReminderEnabled: false,
        dailyReminderHour: '20:00',
        upcomingDueAlertEnabled: true,
        envelopeThresholdAlertEnabled: true,
        sharedActivityAlertEnabled: false
      }
    });

    const sharedBudget = await BudgetModel.create({
      name: 'Foyer',
      type: 'shared',
      ownerId: actor._id,
      members: [
        { userId: actor._id, role: 'owner', color: '#7C3AED', declaredMonthlyIncome: 0 },
        { userId: partnerEnabled._id, role: 'editor', color: '#22C55E', declaredMonthlyIncome: 0 },
        { userId: partnerDisabled._id, role: 'editor', color: '#3B82F6', declaredMonthlyIncome: 0 }
      ]
    });

    const sent = await notifySharedBudgetActivity({
      budgetId: sharedBudget._id.toString(),
      actorUserId: actor._id.toString(),
      summary: 'Alex a ajouté 38,00 € dans Courses'
    });

    expect(sent).toBe(1);
    expect(pushSpy).toHaveBeenCalledTimes(1);
    expect(pushSpy).toHaveBeenCalledWith(
      partnerEnabled._id.toString(),
      expect.objectContaining({
        title: 'Eparnio · Foyer',
        body: 'Alex a ajouté 38,00 € dans Courses'
      })
    );
  });
});

```

---

## `backend/src/__tests__/rebalanceSolver.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  computeRebalanceSuggestion,
  type RebalanceCandidateInput
} from '../services/rebalanceSolver.service';

const PERIOD_START = new Date('2026-11-01T00:00:00.000Z');
const PERIOD_END = new Date('2026-12-01T00:00:00.000Z');

describe('computeRebalanceSuggestion', () => {
  it('retourne un déficit nul et aucune suggestion si l’enveloppe n’est pas dépassée', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Restaurants',
      pillar: 'variable_envelope',
      allocatedAmount: 100,
      spentOrPaidAmount: 80
    };

    const result = computeRebalanceSuggestion({
      target,
      envelopes: [target],
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(0);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(0);
  });

  it('couvre le déficit en passe 1 avec safeSurplus en excluant fixed_charge et savings', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Restaurants',
      pillar: 'variable_envelope',
      allocatedAmount: 100,
      spentOrPaidAmount: 140
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'fixed',
        name: 'Loyer',
        pillar: 'fixed_charge',
        allocatedAmount: 800,
        spentOrPaidAmount: 0
      },
      {
        id: 'savings',
        name: 'Livret A',
        pillar: 'savings',
        allocatedAmount: 300,
        spentOrPaidAmount: 0
      },
      {
        id: 'loisirs',
        name: 'Loisirs',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 30,
        allocationCategory: 'wants'
      },
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 400,
        spentOrPaidAmount: 200,
        allocationCategory: 'needs'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(40);
    expect(result.coveredAmount).toBe(40);
    expect(result.uncoveredAmount).toBe(0);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(1);
    expect(result.suggestions[0].sourceEnvelopeId).toBe('loisirs');
    expect(result.suggestions[0].tier).toBe('safe');
    expect(result.suggestions[0].amount).toBe(40);
  });

  it('bascule en passe 2 (watch) lorsque safeSurplus est insuffisant', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Imprévus',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 130
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 300,
        spentOrPaidAmount: 200,
        allocationCategory: 'needs'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(80);
    expect(result.coveredAmount).toBe(80);
    expect(result.isFullyCovered).toBe(true);
    expect(result.suggestions).toHaveLength(1);
    expect(result.suggestions[0].tier).toBe('watch');
    expect(result.suggestions[0].amount).toBe(80);
  });

  it('gère le début de cycle (elapsedDays < 3) sans pic de vélocité artificiel', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Sorties',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 70
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'shopping',
        name: 'Shopping',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 20,
        allocationCategory: 'wants'
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-01T10:00:00.000Z')
    });

    expect(result.elapsedDays).toBe(1);
    expect(result.deficitAmount).toBe(20);
    expect(result.coveredAmount).toBe(20);
    expect(result.suggestions[0].tier).toBe('safe');
  });

  it('retourne uncoveredAmount si aucune enveloppe n’a de reste disponible', () => {
    const target: RebalanceCandidateInput = {
      id: 'target',
      name: 'Sorties',
      pillar: 'variable_envelope',
      allocatedAmount: 50,
      spentOrPaidAmount: 90
    };
    const envelopes: RebalanceCandidateInput[] = [
      target,
      {
        id: 'courses',
        name: 'Courses',
        pillar: 'variable_envelope',
        allocatedAmount: 200,
        spentOrPaidAmount: 220
      }
    ];

    const result = computeRebalanceSuggestion({
      target,
      envelopes,
      periodStart: PERIOD_START,
      periodEnd: PERIOD_END,
      now: new Date('2026-11-15T12:00:00.000Z')
    });

    expect(result.deficitAmount).toBe(40);
    expect(result.coveredAmount).toBe(0);
    expect(result.uncoveredAmount).toBe(40);
    expect(result.isFullyCovered).toBe(false);
    expect(result.suggestions).toHaveLength(0);
  });
});

```

---

## `backend/src/__tests__/registrationInvite.test.ts`

```ts
import request from 'supertest';
import { afterEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { env } from '../config/env';

describe('Verrouillage d’inscription (REGISTRATION_INVITE_CODE)', () => {
  const originalInviteCode = env.REGISTRATION_INVITE_CODE;

  afterEach(() => {
    env.REGISTRATION_INVITE_CODE = originalInviteCode;
  });

  it('expose registrationRequiresInviteCode=false par défaut sur GET /api/auth/config', async () => {
    env.REGISTRATION_INVITE_CODE = '';
    const app = createApp();

    const res = await request(app).get('/api/auth/config');
    expect(res.status).toBe(200);
    expect(res.body.registrationRequiresInviteCode).toBe(false);
  });

  it('expose registrationRequiresInviteCode=true et bloque POST /api/auth/register sans code valide', async () => {
    env.REGISTRATION_INVITE_CODE = 'EPARNIO-PRIV-2026';
    const app = createApp();

    const cfgRes = await request(app).get('/api/auth/config');
    expect(cfgRes.status).toBe(200);
    expect(cfgRes.body.registrationRequiresInviteCode).toBe(true);

    const missingCodeRes = await request(app).post('/api/auth/register').send({
      email: 'blocked@eparnio.test',
      password: 'Password123',
      displayName: 'Blocked'
    });
    expect(missingCodeRes.status).toBe(403);

    const wrongCodeRes = await request(app).post('/api/auth/register').send({
      email: 'blocked2@eparnio.test',
      password: 'Password123',
      displayName: 'Blocked',
      inviteCode: 'MAUVAIS-CODE'
    });
    expect(wrongCodeRes.status).toBe(403);
  });
});

```

---

## `backend/src/__tests__/reimbursements.test.ts`

```ts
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

```

---

## `backend/src/__tests__/resilience.service.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  computeRunway,
  computeSafePurchaseCapacity
} from '../services/resilience.service';

describe('resilience.service', () => {
  it('gère monthlyMinimalCost === 0 sans division par zéro', () => {
    const res = computeRunway({
      liquidSavings: 1500,
      monthlyFixed: 0,
      essentialVariablesMonthly: 0
    });
    expect(res.runwayMonths).toBe(0);
    expect(res.tier).toBe('serene');
    expect(res.amountToNextTarget).toBe(0);
  });

  it('classe correctement les 4 paliers de Runway', () => {
    expect(
      computeRunway({ liquidSavings: 500, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('critical');
    expect(
      computeRunway({ liquidSavings: 2000, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('fragile');
    expect(
      computeRunway({ liquidSavings: 4500, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('solid');
    expect(
      computeRunway({ liquidSavings: 7000, monthlyFixed: 800, essentialVariablesMonthly: 200 }).tier
    ).toBe('serene');
  });

  it('calcule amountToNextTarget correctement', () => {
    const res = computeRunway({
      liquidSavings: 2000,
      monthlyFixed: 800,
      essentialVariablesMonthly: 200
    });
    expect(res.nextTargetMonths).toBe(3);
    expect(res.amountToNextTarget).toBe(1000);
  });

  it('retourne les 3 verdicts d’achat (ok, tight, risk)', () => {
    const base = {
      currentBalance: 500,
      remainingFixed: 200,
      remainingVariableProjected: 150,
      expectedReimbursementsBeforeEnd: 50,
      flexibleRemaining: 100
    };
    // safeMargin = 500 - 200 - 150 + 50 = 200
    expect(computeSafePurchaseCapacity({ ...base, amount: 120 }).verdict).toBe('ok');
    expect(computeSafePurchaseCapacity({ ...base, amount: 250 }).verdict).toBe('tight');
    expect(computeSafePurchaseCapacity({ ...base, amount: 400 }).verdict).toBe('risk');
  });
});

```

---

## `backend/src/__tests__/savingsAssetSync.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { UserModel } from '../models/User.model';

describe('Synchronisation Épargne liée <-> Compte Patrimonial (zéro double comptage)', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await AssetAccountModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('met à jour automatiquement le compte patrimonial lié lors des versements, ajustements, retraits et suppressions sans double comptage', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'sync-asset@eparnio.fr',
      password: 'Password123!',
      displayName: 'Johann',
      budgetStartDay: 1
    });
    const token = ownerRes.body.token as string;
    const budgetId = ownerRes.body.defaultBudget.id as string;

    // 1. Créer un compte patrimonial Livret A à 1 000 €
    const assetRes = await request(app)
      .post(`/api/budgets/${budgetId}/assets`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Livret A',
        category: 'cash',
        currentBalance: 1000
      });
    expect(assetRes.status).toBe(201);
    const livretId = (assetRes.body.asset.id ?? assetRes.body.asset._id) as string;

    // 2. Créer un objectif d'épargne lié au Livret A
    const goalRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Vacances Japon',
        targetAmount: 3000,
        assetAccountId: livretId
      });
    expect(goalRes.status).toBe(201);
    const goalId = goalRes.body.goal.id as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=11`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    // 3. Versement de 200 € dans l'épargne -> Livret A passe à 1 200 € et Patrimoine Net = 1 200 € (pas 1 400 €)
    const contribRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'savings',
        name: 'Versement Japon',
        allocatedAmount: 200,
        linkedGoalId: goalId
      });
    expect(contribRes.status).toBe(201);
    expect(contribRes.body.goal.currentAmount).toBe(200);
    const envelopeId = contribRes.body.envelope.id as string;

    let nwRes = await request(app)
      .get(`/api/budgets/${budgetId}/net-worth`)
      .set('Authorization', `Bearer ${token}`);
    expect(nwRes.status).toBe(200);
    expect(nwRes.body.netWorth.totalAssets).toBe(1200);
    expect(nwRes.body.netWorth.netWorth).toBe(1200);
    expect(nwRes.body.netWorth.accounts[0].currentBalance).toBe(1200);

    // 4. Ajustement du versement de 200 € à 350 € (+150 €) -> Livret A passe à 1 350 €
    const updateRes = await request(app)
      .patch(`/api/periods/${periodId}/envelopes/${envelopeId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ allocatedAmount: 350 });
    expect(updateRes.status).toBe(200);

    nwRes = await request(app)
      .get(`/api/budgets/${budgetId}/net-worth`)
      .set('Authorization', `Bearer ${token}`);
    expect(nwRes.body.netWorth.netWorth).toBe(1350);

    // 5. Retrait de 100 € sur la cagnotte -> Livret A passe à 1 250 €
    const withdrawRes = await request(app)
      .post(`/api/budgets/${budgetId}/goals/${goalId}/withdrawals`)
      .set('Authorization', `Bearer ${token}`)
      .send({ amount: 100, label: 'Billet avion' });
    expect(withdrawRes.status).toBe(201);
    expect(withdrawRes.body.goal.currentAmount).toBe(250);

    nwRes = await request(app)
      .get(`/api/budgets/${budgetId}/net-worth`)
      .set('Authorization', `Bearer ${token}`);
    expect(nwRes.body.netWorth.netWorth).toBe(1250);

    // 6. Suppression du versement de 350 € -> Livret A passe à 900 €
    const deleteRes = await request(app)
      .delete(`/api/periods/${periodId}/envelopes/${envelopeId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);

    nwRes = await request(app)
      .get(`/api/budgets/${budgetId}/net-worth`)
      .set('Authorization', `Bearer ${token}`);
    expect(nwRes.body.netWorth.netWorth).toBe(900);
  });
});

```

---

## `backend/src/__tests__/search.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, firstName: string) {
  const res = await request(app).post('/api/auth/register').send({
    email,
    password: 'Password123',
    displayName: firstName,
    budgetStartDay: 1
  });
  const token = res.body.token as string;
  const budgetsRes = await request(app)
    .get('/api/budgets')
    .set('Authorization', `Bearer ${token}`);
  return {
    token,
    userId: res.body.user.id as string,
    budgetId: budgetsRes.body.budgets[0].id as string
  };
}

describe('GET /api/budgets/:id/search', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create({
      instance: { launchTimeout: 30_000 }
    });
    await mongoose.connect(mongoServer.getUri());
  }, 35_000);

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer?.stop();
  });

  beforeEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key].deleteMany({});
    }
  });

  it('retourne 401 sans authentification', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/budgets/${fakeId}/search?q=test`);
    expect(res.status).toBe(401);
  });

  it('retourne 404 si le budget n’appartient pas à l’utilisateur', async () => {
    const user1 = await registerUser('user1@eparnio.fr', 'Alice');
    const user2 = await registerUser('user2@eparnio.fr', 'Bob');

    const res = await request(app)
      .get(`/api/budgets/${user1.budgetId}/search?q=loyer`)
      .set('Authorization', `Bearer ${user2.token}`);

    expect(res.status).toBe(404);
  });

  it('recherche les transactions, notes, montants et enveloppes sur plusieurs mois', async () => {
    const user = await registerUser('search@eparnio.fr', 'Clara');
    const budgetObjectId = new mongoose.Types.ObjectId(user.budgetId);
    const userObjectId = new mongoose.Types.ObjectId(user.userId);

    const periodJuly = await BudgetPeriodModel.create({
      budgetId: budgetObjectId,
      month: 7,
      year: 2026,
      label: 'Juillet 2026',
      startDate: new Date('2026-07-01T00:00:00.000Z'),
      endDate: new Date('2026-07-31T23:59:59.000Z')
    });

    const periodAug = await BudgetPeriodModel.create({
      budgetId: budgetObjectId,
      month: 8,
      year: 2026,
      label: 'Août 2026',
      startDate: new Date('2026-08-01T00:00:00.000Z'),
      endDate: new Date('2026-08-31T23:59:59.000Z')
    });

    const coursesEnv = await EnvelopeModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: periodJuly._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#22C55E',
      allocatedAmount: 400,
      date: new Date('2026-07-01T12:00:00.000Z')
    });

    await EnvelopeModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: periodAug._id,
      pillar: 'fixed_charge',
      name: 'Loyer Appartement',
      icon: '🏠',
      color: '#3B82F6',
      allocatedAmount: 950,
      date: new Date('2026-08-02T12:00:00.000Z')
    });

    await EnvelopeModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: periodAug._id,
      pillar: 'income',
      name: 'Salaire Principal',
      icon: '💵',
      color: '#10B981',
      allocatedAmount: 2500,
      date: new Date('2026-08-01T12:00:00.000Z')
    });

    await TransactionModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: periodJuly._id,
      envelopeId: coursesEnv._id,
      type: 'expense',
      amount: 49.9,
      label: 'Boulangerie & Café',
      notes: 'Ticket avec garantie machine',
      date: new Date('2026-07-15T12:00:00.000Z'),
      authorId: userObjectId,
      paidByUserId: userObjectId
    });

    // Recherche par note
    const noteRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/search?q=garantie&type=notes`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(noteRes.status).toBe(200);
    expect(noteRes.body.items).toHaveLength(1);
    expect(noteRes.body.items[0].title).toBe('Boulangerie & Café');
    expect(noteRes.body.items[0].month).toBe(7);

    // Recherche par montant
    const amountRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/search?q=49,90`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(amountRes.status).toBe(200);
    expect(amountRes.body.items).toHaveLength(1);
    expect(amountRes.body.items[0].amount).toBe(49.9);

    // Filtre fixed_charge
    const fixedRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/search?q=Loyer&type=fixed_charge`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(fixedRes.status).toBe(200);
    expect(fixedRes.body.items).toHaveLength(1);
    expect(fixedRes.body.items[0].kind).toBe('fixed_charge');
    expect(fixedRes.body.items[0].month).toBe(8);
  });
});

```

---

## `backend/src/__tests__/securityHardening.test.ts`

```ts
import jwt from 'jsonwebtoken';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { env, parseAllowedOrigins } from '../config/env';
import { createRateLimiter, resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Durcissement Sécurité Production (Étape 58)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await Promise.all([
      UserModel.deleteMany({}),
      BudgetModel.deleteMany({}),
      BudgetPeriodModel.deleteMany({}),
      EnvelopeModel.deleteMany({}),
      AssetAccountModel.deleteMany({})
    ]);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('rejette immédiatement (401) un JWT valide dès que le compte a été supprimé', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-del')
      .send({ email: 'sec-del@eparnio.test', password: 'Password123', displayName: 'Alice' });

    const token = reg.body.token as string;
    const meBefore = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meBefore.status).toBe(200);

    // Supprimer le compte
    const del = await request(app)
      .delete('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ currentPassword: 'Password123', confirmation: 'SUPPRIMER' });
    expect(del.status).toBe(200);

    // L'ancien JWT doit être immédiatement rejeté en 401
    const meAfter = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meAfter.status).toBe(401);
  });

  it('épingle l’algorithme HS256 et rejette un JWT signé avec un autre algorithme (HS512)', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-alg')
      .send({ email: 'sec-alg@eparnio.test', password: 'Password123', displayName: 'Bob' });

    const hs512Token = jwt.sign(
      { id: reg.body.user.id, email: 'sec-alg@eparnio.test', tokenVersion: 0 },
      env.JWT_SECRET,
      { algorithm: 'HS512', expiresIn: '1h' }
    );

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${hs512Token}`);
    expect(res.status).toBe(401);
  });

  it('isole correctement les clients derrière proxy via trust proxy (X-Forwarded-For)', async () => {
    const res1 = await request(app)
      .get('/api/health')
      .set('X-Forwarded-For', '203.0.113.10');
    const res2 = await request(app)
      .get('/api/health')
      .set('X-Forwarded-For', '203.0.113.20');

    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);
  });

  it('gère la session par cookies HttpOnly (login -> /me sans Bearer -> /refresh -> /logout)', async () => {
    await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-cookie-reg')
      .send({ email: 'sec-cookie@eparnio.test', password: 'Password123', displayName: 'Claire' });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .set('x-test-rate-limit-key', 'sec-cookie-login')
      .send({ email: 'sec-cookie@eparnio.test', password: 'Password123' });

    expect(loginRes.status).toBe(200);
    const setCookies = loginRes.headers['set-cookie'] as unknown as string[];
    expect(Array.isArray(setCookies)).toBe(true);
    expect(setCookies.some((c) => c.startsWith('eparnio_access_token=') && c.includes('HttpOnly'))).toBe(true);
    expect(setCookies.some((c) => c.startsWith('eparnio_refresh_token=') && c.includes('HttpOnly'))).toBe(true);

    const cookieHeader = setCookies.map((c) => c.split(';')[0]).join('; ');

    // /me authentifié uniquement via cookie HttpOnly (sans Authorization: Bearer)
    const meRes = await request(app).get('/api/auth/me').set('Cookie', cookieHeader);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe('sec-cookie@eparnio.test');

    // /refresh avec le cookie HttpOnly refresh
    const refreshRes = await request(app)
      .post('/api/auth/refresh')
      .set('x-test-rate-limit-key', 'sec-cookie-refresh')
      .set('Cookie', cookieHeader);
    expect(refreshRes.status).toBe(200);
    expect(typeof refreshRes.body.token).toBe('string');

    // /logout efface les cookies
    const logoutRes = await request(app).post('/api/auth/logout');
    expect(logoutRes.status).toBe(200);
  });

  it('rejette un refresh token utilisé comme access token Bearer (401)', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-refresh-as-access-reg')
      .send({ email: 'sec-refresh@eparnio.test', password: 'Password123', displayName: 'Nadia' });
    expect(reg.status).toBe(201);

    const loginRes = await request(app)
      .post('/api/auth/login')
      .set('x-test-rate-limit-key', 'sec-refresh-as-access-login')
      .send({ email: 'sec-refresh@eparnio.test', password: 'Password123' });
    expect(loginRes.status).toBe(200);

    const setCookies = loginRes.headers['set-cookie'] as unknown as string[];
    const refreshCookie = setCookies.find((c) => c.startsWith('eparnio_refresh_token='));
    expect(refreshCookie).toBeDefined();
    const refreshToken = refreshCookie!.split(';')[0].split('=')[1];

    const meWithRefresh = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${refreshToken}`);
    expect(meWithRefresh.status).toBe(401);
  });

  it('rejette une origine WebAuthn non autorisée (403)', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-webauthn-origin')
      .send({ email: 'sec-webauthn@eparnio.test', password: 'Password123', displayName: 'Léo' });
    expect(reg.status).toBe(201);

    const res = await request(app)
      .post('/api/auth/webauthn/register/options')
      .set('Authorization', `Bearer ${reg.body.token}`)
      .set('Origin', 'https://evil-phishing.example.com');
    expect(res.status).toBe(403);
  });

  it('bloque les endpoints Web Push non officiels ou internes contre le SSRF (400)', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-push-ssrf')
      .send({ email: 'sec-push@eparnio.test', password: 'Password123', displayName: 'Sam' });
    expect(reg.status).toBe(201);

    const internalRes = await request(app)
      .post('/api/notifications/subscribe')
      .set('Authorization', `Bearer ${reg.body.token}`)
      .send({
        endpoint: 'http://127.0.0.1:4000/api/health',
        keys: { p256dh: 'key1', auth: 'auth1' }
      });
    expect(internalRes.status).toBe(400);

    const arbitraryRes = await request(app)
      .post('/api/notifications/subscribe')
      .set('Authorization', `Bearer ${reg.body.token}`)
      .send({
        endpoint: 'https://evil.example.com/push',
        keys: { p256dh: 'key1', auth: 'auth1' }
      });
    expect(arbitraryRes.status).toBe(400);
  });

  it('bloque une requête mutante par cookie provenant d’une origine cross-site non autorisée (403 CSRF)', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-csrf-reg')
      .send({ email: 'sec-csrf@eparnio.test', password: 'Password123', displayName: 'Mina' });
    expect(reg.status).toBe(201);

    const setCookies = reg.headers['set-cookie'] as unknown as string[];
    expect(Array.isArray(setCookies)).toBe(true);
    const cookieHeader = setCookies.map((c) => c.split(';')[0]).join('; ');

    const csrfRes = await request(app)
      .post('/api/auth/refresh')
      .set('x-test-rate-limit-key', 'sec-csrf-refresh')
      .set('Cookie', cookieHeader)
      .set('Origin', 'https://attacker.example.com');
    expect(csrfRes.status).toBe(403);
  });

  it('empêche un membre viewer de muter le patrimoine NetWorth (403) tout en autorisant la lecture (200)', async () => {
    const ownerReg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-nw-owner')
      .send({ email: 'nw-owner@eparnio.test', password: 'Password123', displayName: 'Owner' });
    const viewerReg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-nw-viewer')
      .send({ email: 'nw-viewer@eparnio.test', password: 'Password123', displayName: 'Viewer' });

    const budgetId = ownerReg.body.defaultBudget.id as string;
    const viewerToken = viewerReg.body.token as string;
    const viewerId = viewerReg.body.user.id as string;

    await BudgetModel.findByIdAndUpdate(budgetId, {
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(viewerId),
          role: 'viewer',
          color: '#10B981',
          declaredMonthlyIncome: 0,
          joinedAt: new Date()
        }
      }
    });

    const readRes = await request(app)
      .get(`/api/budgets/${budgetId}/net-worth`)
      .set('Authorization', `Bearer ${viewerToken}`);
    expect(readRes.status).toBe(200);

    const createRes = await request(app)
      .post(`/api/budgets/${budgetId}/assets`)
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({ name: 'Livret A', category: 'cash', currentBalance: 1000 });
    expect(createRes.status).toBe(403);

    const importRes = await request(app)
      .post(`/api/budgets/${budgetId}/assets/import-goals`)
      .set('Authorization', `Bearer ${viewerToken}`);
    expect(importRes.status).toBe(403);
  });

  it('empêche un membre viewer d’appliquer auto-balance (403) et rejette un payload invalide (400)', async () => {
    const ownerReg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-ab-owner')
      .send({ email: 'ab-owner@eparnio.test', password: 'Password123', displayName: 'Owner' });
    const viewerReg = await request(app)
      .post('/api/auth/register')
      .set('x-test-rate-limit-key', 'sec-ab-viewer')
      .send({ email: 'ab-viewer@eparnio.test', password: 'Password123', displayName: 'Viewer' });

    const budgetId = ownerReg.body.defaultBudget.id as string;
    const ownerToken = ownerReg.body.token as string;
    const viewerToken = viewerReg.body.token as string;
    const viewerId = viewerReg.body.user.id as string;

    await BudgetModel.findByIdAndUpdate(budgetId, {
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(viewerId),
          role: 'viewer',
          color: '#3B82F6',
          declaredMonthlyIncome: 0,
          joinedAt: new Date()
        }
      }
    });

    const period = await BudgetPeriodModel.create({
      budgetId: new mongoose.Types.ObjectId(budgetId),
      year: 2026,
      month: 5,
      label: 'Mai 2026',
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-31T23:59:59.999Z')
    });

    const envelope = await EnvelopeModel.create({
      budgetId: new mongoose.Types.ObjectId(budgetId),
      budgetPeriodId: period._id,
      name: 'Courses',
      pillar: 'variable_envelope',
      allocatedAmount: 300,
      spentOrPaidAmount: 50,
      icon: '🛒',
      color: '#3B82F6',
      date: new Date('2026-05-01T00:00:00.000Z')
    });

    const viewerRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/auto-balance/apply`)
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({ targetEnvelopeId: envelope._id.toString(), deltaAmount: 50 });
    expect(viewerRes.status).toBe(403);

    const invalidPayloadRes = await request(app)
      .post(`/api/periods/${period._id.toString()}/auto-balance/apply`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ targetEnvelopeId: 'not-an-object-id', deltaAmount: 50 });
    expect(invalidPayloadRes.status).toBe(400);
  });

  it('parseAllowedOrigins normalise une liste CORS multi-origines et ignore les entrées invalides', () => {
    const origins = parseAllowedOrigins(
      'https://app.eparnio.fr/path, http://localhost:5173 , not-a-url, https://preview.eparnio.fr/'
    );
    expect(origins).toEqual([
      'https://app.eparnio.fr',
      'http://localhost:5173',
      'https://preview.eparnio.fr'
    ]);
  });

  it('borne strictement le nombre d’entrées du rate limiter en mémoire et bloque en 429', () => {
    const limiter = createRateLimiter({
      keyPrefix: 'bounded-test',
      windowMs: 60_000,
      maxRequests: 2,
      maxEntries: 2
    });

    const invoke = (key: string) => {
      let capturedErr: unknown = null;
      const req = {
        headers: { 'x-test-rate-limit-key': key },
        ip: key,
        socket: { remoteAddress: key }
      } as unknown as Parameters<typeof limiter>[0];
      const res = { setHeader: () => {} } as unknown as Parameters<typeof limiter>[1];
      limiter(req, res, (err?: unknown) => {
        capturedErr = err ?? null;
      });
      return capturedErr as { statusCode?: number } | null;
    };

    expect(invoke('ip-1')).toBeNull();
    expect(invoke('ip-2')).toBeNull();
    // 3e IP distincte -> éviction FIFO de ip-1, pas d'erreur
    expect(invoke('ip-3')).toBeNull();
    // ip-3 dépasse son quota (maxRequests = 2)
    expect(invoke('ip-3')).toBeNull();
    expect(invoke('ip-3')?.statusCode).toBe(429);
  });

  it('rejette (401) un JWT contenant un identifiant ObjectId invalide', async () => {
    const forgedToken = jwt.sign(
      { id: 'not-a-valid-object-id', email: 'fake@eparnio.test', tokenVersion: 0, type: 'access' },
      env.JWT_SECRET,
      { algorithm: 'HS256', expiresIn: '1h' }
    );

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${forgedToken}`);
    expect(res.status).toBe(401);
  });
});

```

---

## `backend/src/__tests__/serenityScore.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { allocationTargetSchema } from '../controllers/budget.controller';
import { computeSerenityScore } from '../services/serenityScore.service';

describe('Étape 87 — allocationTargetSchema & computeSerenityScore', () => {
  it('valide une répartition cible dont la somme vaut 100 % et rejette les autres', () => {
    const valid = allocationTargetSchema.safeParse({
      preset: 'tight',
      fixedPct: 65,
      variablePct: 25,
      savingsPct: 10
    });
    expect(valid.success).toBe(true);

    const invalidSum = allocationTargetSchema.safeParse({
      preset: 'custom',
      fixedPct: 50,
      variablePct: 40,
      savingsPct: 20
    });
    expect(invalidSum.success).toBe(false);

    const invalidBounds = allocationTargetSchema.safeParse({
      preset: 'custom',
      fixedPct: 110,
      variablePct: -10,
      savingsPct: 0
    });
    expect(invalidBounds.success).toBe(false);
  });

  it('retourne un état neutre insufficient_data si les revenus sont à 0 €', () => {
    const result = computeSerenityScore({
      plannedIncome: 0,
      plannedFixedCharges: 0,
      plannedEnvelopes: 0,
      spentVariables: 0,
      plannedSavings: 0,
      remainingToAllocate: 0,
      variableEnvelopes: [],
      emergencyFundAmount: 0
    });

    expect(result.status).toBe('insufficient_data');
    expect(result.score).toBeNull();
    expect(result.level).toBeNull();
    expect(result.tips.length).toBeGreaterThan(0);
  });

  it('calcule un score Serein (100/100) pour un budget équilibré aligné sur sa cible', () => {
    const result = computeSerenityScore({
      plannedIncome: 3000,
      plannedFixedCharges: 1500,
      plannedEnvelopes: 900,
      spentVariables: 750,
      plannedSavings: 600,
      remainingToAllocate: 0,
      variableEnvelopes: [
        { name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 450 },
        { name: 'Sorties', allocatedAmount: 400, spentOrPaidAmount: 300 }
      ],
      allocationTarget: {
        preset: 'classic',
        fixedPct: 50,
        variablePct: 30,
        savingsPct: 20
      },
      emergencyFundAmount: 5000,
      ageOfMoney: {
        ageDays: 35,
        status: 'target_reached',
        sampleSize: 15,
        minSamples: 5
      }
    });

    expect(result.status).toBe('ready');
    expect(result.score).toBe(100);
    expect(result.level).toBe('serein');
    expect(result.pillars).toHaveLength(5);
    expect(result.tips).toHaveLength(0);
  });

  it('re-pondère sur 100 sans pénaliser si ageOfMoney manque encore d’échantillons', () => {
    const result = computeSerenityScore({
      plannedIncome: 2000,
      plannedFixedCharges: 1300,
      plannedEnvelopes: 500,
      spentVariables: 400,
      plannedSavings: 200,
      remainingToAllocate: 0,
      variableEnvelopes: [{ name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 400 }],
      allocationTarget: {
        preset: 'tight',
        fixedPct: 65,
        variablePct: 25,
        savingsPct: 10
      },
      emergencyFundAmount: 4000,
      ageOfMoney: {
        ageDays: null,
        status: 'learning',
        sampleSize: 1,
        minSamples: 5
      }
    });

    expect(result.status).toBe('ready');
    expect(result.score).toBe(100);
    const runwayPillar = result.pillars.find((p) => p.key === 'runway');
    expect(runwayPillar?.maxScore).toBe(10);
  });

  it('génère au plus 2 conseils chiffrés triés par gain potentiel de points', () => {
    const result = computeSerenityScore({
      plannedIncome: 2500,
      plannedFixedCharges: 1500,
      plannedEnvelopes: 600,
      spentVariables: 720,
      plannedSavings: 0,
      remainingToAllocate: 400,
      variableEnvelopes: [
        { name: 'Sorties', allocatedAmount: 200, spentOrPaidAmount: 320 },
        { name: 'Courses', allocatedAmount: 400, spentOrPaidAmount: 400 }
      ],
      allocationTarget: {
        preset: 'classic',
        fixedPct: 50,
        variablePct: 30,
        savingsPct: 20
      },
      emergencyFundAmount: 0
    });

    expect(result.status).toBe('ready');
    expect(result.score).not.toBeNull();
    expect(result.tips.length).toBeLessThanOrEqual(2);
    expect(result.tips[0].potentialGain).toBeGreaterThanOrEqual(result.tips[1].potentialGain);
  });
});

```

---

## `backend/src/__tests__/sharedBudgetAndRollover.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { resetAllRateLimiters } from '../middlewares/rateLimit.middleware';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { calculateContributionSplit } from '../services/invite.service';
import {
  computeCycleBounds,
  daysInUtcMonth,
  resolveCycleYearMonthForDate
} from '../services/periodRollover.service';

describe('Étape 7 — API Partage Complet, Calculateur 50/50 & Prorata, Membres & Reconduction Mensuelle', () => {
  const app = createApp();
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    resetAllRateLimiters();
    await TransactionModel.deleteMany({});
    await EnvelopeModel.deleteMany({});
    await SavingsGoalModel.deleteMany({});
    await BudgetPeriodModel.deleteMany({});
    await BudgetModel.deleteMany({});
    await UserModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  async function registerUser(email: string, displayName: string, budgetStartDay = 1) {
    const res = await request(app).post('/api/auth/register').send({
      email,
      password: 'Password123!',
      displayName,
      avatarEmoji: '🧑',
      budgetStartDay
    });
    return {
      token: res.body.token as string,
      userId: res.body.user.id as string,
      budgetId: res.body.defaultBudget.id as string
    };
  }

  it('génère/régénère un code d’invitation, permet de rejoindre, protège les anciens codes et enrichit les membres', async () => {
    const owner = await registerUser('owner@eparnio.fr', 'Johann');
    const partner = await registerUser('partner@eparnio.fr', 'Claire');
    const outsider = await registerUser('outsider@eparnio.fr', 'Marc');

    const createBudgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Budget Couple', type: 'personal', budgetStartDay: 1 });
    expect(createBudgetRes.status).toBe(201);
    const sharedBudgetId = createBudgetRes.body.budget.id as string;

    // Génération initiale du code
    const inviteRes = await request(app)
      .post(`/api/budgets/${sharedBudgetId}/invite`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(inviteRes.status).toBe(200);
    const firstCode = inviteRes.body.inviteCode as string;
    expect(firstCode).toMatch(/^[A-Z0-9]{8,}$/);
    expect(inviteRes.body.budget.type).toBe('shared');
    expect(typeof inviteRes.body.inviteExpiresAt).toBe('string');
    const ttlRemainingMs =
      new Date(inviteRes.body.inviteExpiresAt as string).getTime() - Date.now();
    expect(ttlRemainingMs).toBeGreaterThan(23 * 60 * 60 * 1000);
    expect(ttlRemainingMs).toBeLessThanOrEqual(24 * 60 * 60 * 1000 + 60_000);

    // Claire rejoint via le code en minuscules avec espaces (normalisation)
    const joinRes = await request(app)
      .post(`/api/budgets/join/${firstCode.toLowerCase()}`)
      .set('Authorization', `Bearer ${partner.token}`);
    expect(joinRes.status).toBe(200);
    expect(joinRes.body.alreadyMember).toBe(false);
    expect(joinRes.body.budget.members).toHaveLength(2);
    const claireMember = joinRes.body.budget.members.find(
      (m: { userId: string }) => m.userId === partner.userId
    );
    expect(claireMember.role).toBe('editor');
    expect(claireMember.displayName).toBe('Claire');
    expect(claireMember.color).not.toBe('#7C3AED');

    // Ré-adhésion idempotente
    const joinAgainRes = await request(app)
      .post(`/api/budgets/join/${firstCode}`)
      .set('Authorization', `Bearer ${partner.token}`);
    expect(joinAgainRes.status).toBe(200);
    expect(joinAgainRes.body.alreadyMember).toBe(true);
    expect(joinAgainRes.body.budget.members).toHaveLength(2);

    // Régénération du code (révoque l'ancien)
    const regenRes = await request(app)
      .post(`/api/budgets/${sharedBudgetId}/invite`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(regenRes.status).toBe(200);
    expect(regenRes.body.inviteCode).not.toBe(firstCode);

    const oldCodeRes = await request(app)
      .post(`/api/budgets/join/${firstCode}`)
      .set('Authorization', `Bearer ${outsider.token}`);
    expect(oldCodeRes.status).toBe(404);

    // GET /api/budgets expose le budget commun avec les noms des deux membres pour Claire
    const listPartnerRes = await request(app)
      .get('/api/budgets')
      .set('Authorization', `Bearer ${partner.token}`);
    expect(listPartnerRes.status).toBe(200);
    const foundShared = listPartnerRes.body.budgets.find(
      (b: { id: string }) => b.id === sharedBudgetId
    );
    expect(foundShared.members.map((m: { displayName: string }) => m.displayName)).toEqual(
      expect.arrayContaining(['Johann', 'Claire'])
    );
  });

  it('calcule les répartitions 50/50 et Prorata (60/40) et met à jour les apports de la période', async () => {
    const zeroFallback = calculateContributionSplit({
      mode: 'income_prorata',
      targetAmount: 1000,
      members: [
        {
          userId: 'u1',
          displayName: 'A',
          avatarEmoji: '🧑',
          color: '#7C3AED',
          role: 'owner',
          declaredMonthlyIncome: 0
        },
        {
          userId: 'u2',
          displayName: 'B',
          avatarEmoji: '👩',
          color: '#EC4899',
          role: 'editor',
          declaredMonthlyIncome: 0
        }
      ]
    });
    expect(zeroFallback.members.map((m) => m.recommendedContribution)).toEqual([500, 500]);

    const owner = await registerUser('johann@eparnio.fr', 'Johann');
    const partner = await registerUser('claire@eparnio.fr', 'Claire');

    const createRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Budget Foyer', type: 'shared', budgetStartDay: 1 });
    const sharedId = createRes.body.budget.id as string;

    const inv = await request(app)
      .post(`/api/budgets/${sharedId}/invite`)
      .set('Authorization', `Bearer ${owner.token}`);
    await request(app)
      .post(`/api/budgets/join/${inv.body.inviteCode}`)
      .set('Authorization', `Bearer ${partner.token}`);

    // Crée une période et 1 500 € de dépenses fixes + enveloppes
    const periodRes = await request(app)
      .get(`/api/budgets/${sharedId}/periods/by-month?year=2026&month=3`)
      .set('Authorization', `Bearer ${owner.token}`);
    const periodId = periodRes.body.period.id as string;

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ pillar: 'fixed_charge', name: 'Loyer commun', allocatedAmount: 1000 });
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ pillar: 'variable_envelope', name: 'Courses communes', allocatedAmount: 500 });

    // 1. Calcul 50/50 avec application sur la période (1 500 € -> 750 € chacun)
    const split50Res = await request(app)
      .patch(`/api/budgets/${sharedId}/contribution-split`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        contributionMode: 'equal_50_50',
        periodId,
        applyToPeriod: true
      });
    expect(split50Res.status).toBe(200);
    expect(split50Res.body.split.targetAmount).toBe(1500);
    expect(split50Res.body.split.members.map((m: { recommendedContribution: number }) => m.recommendedContribution)).toEqual([
      750,
      750
    ]);
    expect(split50Res.body.period.summary.plannedIncome).toBe(1500);
    expect(split50Res.body.period.summary.remainingToAllocate).toBe(0);

    // 2. Calcul Prorata 2400 € / 1600 € -> 60% / 40% soit 900 € / 600 € (met à jour sans dupliquer)
    const prorataRes = await request(app)
      .patch(`/api/budgets/${sharedId}/contribution-split`)
      .set('Authorization', `Bearer ${owner.token}`)
      .send({
        contributionMode: 'income_prorata',
        periodId,
        applyToPeriod: true,
        members: [
          { userId: owner.userId, declaredMonthlyIncome: 2400 },
          { userId: partner.userId, declaredMonthlyIncome: 1600, role: 'viewer' }
        ]
      });
    expect(prorataRes.status).toBe(200);
    expect(prorataRes.body.budget.contributionMode).toBe('income_prorata');
    expect(prorataRes.body.split.totalDeclaredIncome).toBe(4000);
    const johannSplit = prorataRes.body.split.members.find(
      (m: { userId: string }) => m.userId === owner.userId
    );
    const claireSplit = prorataRes.body.split.members.find(
      (m: { userId: string }) => m.userId === partner.userId
    );
    expect(johannSplit.sharePercentage).toBe(60);
    expect(johannSplit.recommendedContribution).toBe(900);
    expect(claireSplit.sharePercentage).toBe(40);
    expect(claireSplit.recommendedContribution).toBe(600);
    expect(prorataRes.body.period.summary.plannedIncome).toBe(1500);

    // Vérifie qu'il n'y a bien que 2 lignes d'apports (pas de doublon) et que Claire est passée en viewer
    const envAfter = await EnvelopeModel.find({ budgetPeriodId: periodId, pillar: 'income' });
    expect(envAfter).toHaveLength(2);

    const viewerBlocked = await request(app)
      .post(`/api/budgets/${sharedId}/invite`)
      .set('Authorization', `Bearer ${partner.token}`);
    expect(viewerBlocked.status).toBe(403);
  });

  it('gère le retrait des membres et le départ volontaire avec contrôle strict des droits', async () => {
    const owner = await registerUser('alice@eparnio.fr', 'Alice');
    const memberB = await registerUser('bob@eparnio.fr', 'Bob');
    const memberC = await registerUser('chloe@eparnio.fr', 'Chloé');

    const createRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Coloc', type: 'shared' });
    const budgetId = createRes.body.budget.id as string;

    const inv = await request(app)
      .post(`/api/budgets/${budgetId}/invite`)
      .set('Authorization', `Bearer ${owner.token}`);
    await request(app)
      .post(`/api/budgets/join/${inv.body.inviteCode}`)
      .set('Authorization', `Bearer ${memberB.token}`);
    await request(app)
      .post(`/api/budgets/join/${inv.body.inviteCode}`)
      .set('Authorization', `Bearer ${memberC.token}`);

    // Un non-propriétaire ne peut pas retirer un autre membre
    const forbiddenRemove = await request(app)
      .delete(`/api/budgets/${budgetId}/members/${memberC.userId}`)
      .set('Authorization', `Bearer ${memberB.token}`);
    expect(forbiddenRemove.status).toBe(403);

    // Le propriétaire ne peut pas être retiré
    const ownerRemoveRes = await request(app)
      .delete(`/api/budgets/${budgetId}/members/${owner.userId}`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(ownerRemoveRes.status).toBe(400);

    // Bob quitte volontairement
    const leaveRes = await request(app)
      .delete(`/api/budgets/${budgetId}/members/${memberB.userId}`)
      .set('Authorization', `Bearer ${memberB.token}`);
    expect(leaveRes.status).toBe(200);
    expect(leaveRes.body.budget.members).toHaveLength(2);

    // Le propriétaire retire Chloé
    const kickRes = await request(app)
      .delete(`/api/budgets/${budgetId}/members/${memberC.userId}`)
      .set('Authorization', `Bearer ${owner.token}`);
    expect(kickRes.status).toBe(200);
    expect(kickRes.body.budget.members).toHaveLength(1);

    // Chloé n'a plus accès aux périodes du budget
    const deniedRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${memberC.token}`);
    expect(deniedRes.status).toBe(403);
  });

  it('reconduit automatiquement les récurrents et enveloppes au mois suivant (by-month & /rollover) sans doublon', async () => {
    expect(daysInUtcMonth(2024, 2)).toBe(29);
    const febBounds = computeCycleBounds(2025, 2, 31);
    expect(febBounds.startDate.toISOString()).toBe('2025-01-31T00:00:00.000Z');
    expect(febBounds.endDate.toISOString()).toBe('2025-02-27T23:59:59.999Z');
    expect(resolveCycleYearMonthForDate(new Date('2025-01-31T10:00:00.000Z'), 31)).toEqual({
      year: 2025,
      month: 2
    });

    const user = await registerUser('rollover@eparnio.fr', 'Thomas', 1);

    const octRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/periods/by-month?year=2025&month=10`)
      .set('Authorization', `Bearer ${user.token}`);
    const octId = octRes.body.period.id as string;

    const goalRes = await request(app)
      .post(`/api/budgets/${user.budgetId}/goals`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({ name: 'Vacances', targetAmount: 2000, initialAmount: 0 });
    const goalId = goalRes.body.goal.id as string;

    // Revenu récurrent + prime ponctuelle
    const salRes = await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 2500,
        isRecurring: true,
        isPaid: true
      });
    expect(salRes.status).toBe(201);

    await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'income',
        name: 'Prime exceptionnelle',
        allocatedAmount: 300,
        isRecurring: false,
        isPaid: true
      });

    // Charge fixe récurrente + achat ponctuel
    await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 900,
        isRecurring: true,
        isPaid: true
      });
    await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Taxe ponctuelle',
        allocatedAmount: 120,
        isRecurring: false,
        isPaid: true
      });

    // Enveloppe variable avec dépense
    const coursesRes = await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400
      });
    const coursesId = coursesRes.body.envelope.id as string;

    await request(app)
      .post(`/api/periods/${octId}/transactions`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        envelopeId: coursesId,
        amount: 145,
        label: 'Supermarché'
      });

    // Épargne récurrente liée au goal
    await request(app)
      .post(`/api/periods/${octId}/envelopes`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        pillar: 'savings',
        name: 'Virement Vacances',
        allocatedAmount: 200,
        isRecurring: true,
        linkedGoalId: goalId
      });

    // Navigation vers Novembre 2025 -> reconduction automatique
    const novRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/periods/by-month?year=2025&month=11`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(novRes.status).toBe(200);
    const novId = novRes.body.period.id as string;
    const novEnvelopes = novRes.body.envelopes as Array<{
      name: string;
      pillar: string;
      isPaid: boolean;
      spentOrPaidAmount: number;
      allocatedAmount: number;
    }>;

    // 4 éléments reconduits : Salaire, Loyer, Courses, Virement Vacances (les 2 non récurrents exclus)
    expect(novEnvelopes).toHaveLength(4);
    expect(novEnvelopes.find((e) => e.name === 'Prime exceptionnelle')).toBeUndefined();
    expect(novEnvelopes.find((e) => e.name === 'Taxe ponctuelle')).toBeUndefined();

    const novSalaire = novEnvelopes.find((e) => e.name === 'Salaire');
    const novLoyer = novEnvelopes.find((e) => e.name === 'Loyer');
    const novCourses = novEnvelopes.find((e) => e.name === 'Courses');
    expect(novSalaire?.isPaid).toBe(false);
    expect(novLoyer?.isPaid).toBe(false);
    expect(novCourses?.allocatedAmount).toBe(400);
    expect(novCourses?.spentOrPaidAmount).toBe(0);

    // Base Zéro en Novembre : 2500 - 900 - 400 - 200 = 1000 €
    expect(novRes.body.period.summary.remainingToAllocate).toBe(1000);

    // Vérifie que l'objectif Vacances cumule Octobre (200) + Novembre (200) = 400 €
    const updatedGoal = await SavingsGoalModel.findById(goalId);
    expect(updatedGoal?.currentAmount).toBe(400);

    // Reconduction explicite via POST /rollover vers Décembre 2025 (2 appels idempotents)
    const decRes1 = await request(app)
      .post(`/api/budgets/${user.budgetId}/periods/${novId}/rollover`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(decRes1.status).toBe(200);
    expect(decRes1.body.period.label).toBe('Décembre 2025');
    expect(decRes1.body.envelopes).toHaveLength(4);

    const decRes2 = await request(app)
      .post(`/api/budgets/${user.budgetId}/periods/${novId}/rollover`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(decRes2.status).toBe(200);
    expect(decRes2.body.envelopes).toHaveLength(4);
  });

  it('rejette avec 410 un code d’invitation expiré et restaure l’accès après régénération (24h)', async () => {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'owner-exp@eparnio.fr',
      password: 'Password123!',
      displayName: 'Owner'
    });
    const guestRes = await request(app).post('/api/auth/register').send({
      email: 'guest-exp@eparnio.fr',
      password: 'Password123!',
      displayName: 'Guest'
    });

    const ownerToken = ownerRes.body.token as string;
    const guestToken = guestRes.body.token as string;

    const createBudgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Budget Expire Test', type: 'shared' });
    expect(createBudgetRes.status).toBe(201);
    const budgetId = createBudgetRes.body.budget.id as string;

    const firstInviteRes = await request(app)
      .post(`/api/budgets/${budgetId}/invite`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(firstInviteRes.status).toBe(200);
    const expiredCode = firstInviteRes.body.inviteCode as string;

    // Simule un code expiré en base (il y a 1 heure)
    await BudgetModel.findByIdAndUpdate(budgetId, {
      inviteExpiresAt: new Date(Date.now() - 60 * 60 * 1000)
    });

    const expiredJoinRes = await request(app)
      .post(`/api/budgets/join/${expiredCode}`)
      .set('Authorization', `Bearer ${guestToken}`);
    expect(expiredJoinRes.status).toBe(410);

    // La régénération réinitialise une fenêtre de 24h et permet de rejoindre
    const regenInviteRes = await request(app)
      .post(`/api/budgets/${budgetId}/invite`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(regenInviteRes.status).toBe(200);
    const freshCode = regenInviteRes.body.inviteCode as string;
    expect(freshCode).not.toBe(expiredCode);
    expect(new Date(regenInviteRes.body.inviteExpiresAt as string).getTime()).toBeGreaterThan(
      Date.now() + 23 * 60 * 60 * 1000
    );

    const validJoinRes = await request(app)
      .post(`/api/budgets/join/${freshCode}`)
      .set('Authorization', `Bearer ${guestToken}`);
    expect(validJoinRes.status).toBe(200);
  });

  it('applique le rate limiter (429) après 15 tentatives sur POST /api/budgets/join/:inviteCode', async () => {
    const guestRes = await request(app).post('/api/auth/register').send({
      email: 'brute-guest@eparnio.fr',
      password: 'Password123!',
      displayName: 'Brute'
    });
    const guestToken = guestRes.body.token as string;

    for (let i = 0; i < 15; i += 1) {
      const attemptRes = await request(app)
        .post('/api/budgets/join/INVALIDE99')
        .set('Authorization', `Bearer ${guestToken}`)
        .set('x-test-rate-limit-key', 'brute-invite-test');
      expect(attemptRes.status).toBe(404);
    }

    const blockedRes = await request(app)
      .post('/api/budgets/join/INVALIDE99')
      .set('Authorization', `Bearer ${guestToken}`)
      .set('x-test-rate-limit-key', 'brute-invite-test');
    expect(blockedRes.status).toBe(429);
    expect(blockedRes.headers['retry-after']).toBeDefined();
  });
});

```

---

## `backend/src/__tests__/silentDrift.service.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  detectContextualOutliers,
  detectFixedChargePriceDrifts,
  detectLatteEffectClusters,
  levenshteinSimilarity,
  type DriftTransactionInput,
  type FixedChargeHistoryPoint
} from '../services/silentDrift.service';

describe('silentDrift.service', () => {
  it('calcule correctement la similarité de Levenshtein', () => {
    expect(levenshteinSimilarity('boulangerie', 'boulangerie')).toBe(1);
    expect(levenshteinSimilarity('boulangerie', 'boulangere')).toBeGreaterThanOrEqual(0.9);
    expect(levenshteinSimilarity('cafe', 'loyer')).toBeLessThan(0.5);
  });

  it('détecte un cluster Effet Latte avec fautes/variantes et ignore les remboursements', () => {
    const txs: DriftTransactionInput[] = [
      { id: '1', label: 'Boulangerie Paul', amount: 11, date: new Date('2026-11-02'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '2', label: 'Boulangere Gare', amount: 12, date: new Date('2026-11-04'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '3', label: 'Boulangerie Centre', amount: 10, date: new Date('2026-11-06'), envelopeId: 'e1', envelopeName: 'Courses' },
      { id: '4', label: 'Boulangerie Midi', amount: 12, date: new Date('2026-11-08'), envelopeId: 'e1', envelopeName: 'Courses' },
      // Remboursée intégralement -> ne doit pas compter
      { id: '5', label: 'Boulangerie Pro', amount: 15, reimbursedAmount: 15, date: new Date('2026-11-09'), envelopeId: 'e1', envelopeName: 'Courses' }
    ];

    const clusters = detectLatteEffectClusters(txs);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].count).toBe(4);
    expect(clusters[0].totalAmount).toBe(45);
    expect(clusters[0].projectedAnnual).toBe(540);
  });

  it('détecte une dérive de prix confirmée sur 2 cycles consécutifs', () => {
    const history: FixedChargeHistoryPoint[] = [
      { periodId: 'p1', endDate: new Date('2026-08-01'), envelopeId: 'f1', name: 'Forfait Internet', amount: 29.99, isSubscription: true },
      { periodId: 'p2', endDate: new Date('2026-09-01'), envelopeId: 'f2', name: 'Forfait Internet', amount: 29.99, isSubscription: true },
      { periodId: 'p3', endDate: new Date('2026-10-01'), envelopeId: 'f3', name: 'Forfait Internet', amount: 34.99, isSubscription: true },
      { periodId: 'p4', endDate: new Date('2026-11-01'), envelopeId: 'f4', name: 'Forfait Internet', amount: 34.99, isSubscription: true }
    ];

    const drifts = detectFixedChargePriceDrifts(history);
    expect(drifts).toHaveLength(1);
    expect(drifts[0].baselineAmount).toBe(29.99);
    expect(drifts[0].currentAmount).toBe(34.99);
    expect(drifts[0].delta).toBe(5);
    expect(drifts[0].consecutiveCycles).toBe(2);
    expect(drifts[0].severity).toBe('high');
  });

  it('ignore les charges fixes sans historique suffisant (< 3 cycles)', () => {
    const history: FixedChargeHistoryPoint[] = [
      { periodId: 'p1', endDate: new Date('2026-10-01'), envelopeId: 'f1', name: 'Streaming', amount: 10 },
      { periodId: 'p2', endDate: new Date('2026-11-01'), envelopeId: 'f2', name: 'Streaming', amount: 15 }
    ];
    expect(detectFixedChargePriceDrifts(history)).toHaveLength(0);
  });

  it('détecte un outlier contextuel IQR (y compris fallback quand IQR === 0)', () => {
    const history: DriftTransactionInput[] = [10, 10, 10, 10, 10, 10].map((amount, idx) => ({
      id: `h-${idx}`,
      label: 'Snack',
      amount,
      date: new Date('2026-10-05T12:00:00.000Z'), // lundi (weekday)
      envelopeId: 'e1',
      envelopeName: 'Courses'
    }));

    const current: DriftTransactionInput[] = [
      {
        id: 'c-1',
        label: 'Super U',
        amount: 35,
        date: new Date('2026-11-02T12:00:00.000Z'), // lundi (weekday)
        envelopeId: 'e1',
        envelopeName: 'Courses'
      }
    ];

    const outliers = detectContextualOutliers(current, history);
    expect(outliers).toHaveLength(1);
    expect(outliers[0].transactionId).toBe('c-1');
    expect(outliers[0].context).toBe('weekday');
    expect(outliers[0].ratioToMedian).toBe(3.5);
  });

  it('ne signale pas d’outlier si l’historique contextuel a moins de 6 transactions', () => {
    const history: DriftTransactionInput[] = [10, 12, 11].map((amount, idx) => ({
      id: `h-${idx}`,
      label: 'Snack',
      amount,
      date: new Date('2026-10-05T12:00:00.000Z'),
      envelopeId: 'e1',
      envelopeName: 'Courses'
    }));
    const current: DriftTransactionInput[] = [
      {
        id: 'c-1',
        label: 'Super U',
        amount: 95,
        date: new Date('2026-11-02T12:00:00.000Z'),
        envelopeId: 'e1',
        envelopeName: 'Courses'
      }
    ];
    expect(detectContextualOutliers(current, history)).toHaveLength(0);
  });
});

```

---

## `backend/src/__tests__/smartCategorizer.service.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  detectRecurringRuleSuggestions,
  normalizeLabel,
  predictEnvelopeWithNaiveBayes,
  type TrainingSample
} from '../services/smartCategorizer.service';

const baseSamples: TrainingSample[] = [
  {
    label: 'Carrefour Market #124',
    amount: 42.5,
    date: new Date('2026-11-03T10:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'Carrefour City',
    amount: 18.2,
    date: new Date('2026-11-06T12:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'Leclerc Drive',
    amount: 65.0,
    date: new Date('2026-11-10T18:00:00.000Z'),
    envelopeId: 'env-courses',
    envelopeName: 'Courses'
  },
  {
    label: 'SNCF TGV Paris',
    amount: 55.0,
    date: new Date('2026-11-04T08:00:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  },
  {
    label: 'Uber Trip',
    amount: 19.0,
    date: new Date('2026-11-08T22:00:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  },
  {
    label: 'SNCF Billet',
    amount: 32.0,
    date: new Date('2026-11-12T07:30:00.000Z'),
    envelopeId: 'env-transport',
    envelopeName: 'Transport'
  }
];

describe('smartCategorizer.service', () => {
  it('normalise les libellés (accents, casse, ponctuation, chiffres isolés)', () => {
    expect(normalizeLabel('CARREFOUR MARKET #124 — École')).toBe('carrefour market ecole');
  });

  it('prédit la bonne enveloppe via Naïve Bayes sur un libellé connu', () => {
    const prediction = predictEnvelopeWithNaiveBayes(
      { label: 'CARREFOUR MARKET', amount: 45, date: '2026-11-16' },
      baseSamples
    );

    expect(prediction).not.toBeNull();
    expect(prediction?.envelopeId).toBe('env-courses');
    expect(prediction?.source).toBe('naive_bayes');
    expect(prediction?.confidence).toBeGreaterThanOrEqual(0.65);
  });

  it('retourne null si la confiance est insuffisante (anti-faux-positif)', () => {
    const prediction = predictEnvelopeWithNaiveBayes(
      { label: 'libelle inconnu xyz', amount: 25, date: '2026-11-15' },
      baseSamples
    );

    expect(prediction).toBeNull();
  });

  it('détecte les motifs répétés sans règle PayeeRule existante', () => {
    const samples: TrainingSample[] = [
      ...baseSamples,
      {
        label: 'Boulangerie Paul',
        amount: 4.5,
        date: new Date('2026-11-02T08:00:00.000Z'),
        envelopeId: 'env-courses',
        envelopeName: 'Courses'
      },
      {
        label: 'Boulangerie Paul',
        amount: 5.2,
        date: new Date('2026-11-05T08:00:00.000Z'),
        envelopeId: 'env-courses',
        envelopeName: 'Courses'
      }
    ];

    const suggestions = detectRecurringRuleSuggestions(samples, [
      { pattern: 'Carrefour', isActive: true }
    ]);

    expect(suggestions.some((s) => s.pattern.toLowerCase().includes('boulangerie'))).toBe(true);
    expect(suggestions.some((s) => s.pattern.toLowerCase().includes('carrefour'))).toBe(false);
  });
});

```

---

## `backend/src/__tests__/splitTransaction.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';

const app = createApp();
let mongoServer: MongoMemoryServer;

describe('Étape 33 — Fractionnement de Ticket (Split Transaction)', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('crée un ticket fractionné, nettoie le splitGroupId orphelin en scope=single et supprime tout en scope=group', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'split@eparnio.fr',
      password: 'Password123!',
      displayName: 'Léo',
      budgetStartDay: 1
    });
    const token = (reg.body.accessToken ?? reg.body.token) as string;

    const budgetRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Budget Perso', type: 'personal' });
    const budgetId = (budgetRes.body.budget?.id ?? budgetRes.body.id) as string;

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/current`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = (periodRes.body.period?.id ?? periodRes.body.id) as string;

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Salaire', pillar: 'income', allocatedAmount: 2000 });

    const env1Res = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Courses', pillar: 'variable_envelope', allocatedAmount: 300 });
    const env1Id = (env1Res.body.envelope?.id ?? env1Res.body.id) as string;

    const env2Res = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Maison', pillar: 'variable_envelope', allocatedAmount: 200 });
    const env2Id = (env2Res.body.envelope?.id ?? env2Res.body.id) as string;

    // 1. Créer un ticket fractionné de 100 € (70 € Courses + 30 € Maison)
    const splitRes = await request(app)
      .post(`/api/periods/${periodId}/transactions/split`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        label: 'Leclerc',
        date: '2026-11-12',
        parts: [
          { envelopeId: env1Id, amount: 70 },
          { envelopeId: env2Id, amount: 30 }
        ]
      });

    expect(splitRes.status).toBe(201);
    expect(splitRes.body.splitGroupId).toBeTruthy();
    expect(splitRes.body.transactions).toHaveLength(2);
    expect(splitRes.body.period.summary.remainingToLive).toBe(1900);

    const tx1Id = splitRes.body.transactions[0].id as string;
    const tx2Id = splitRes.body.transactions[1].id as string;

    // 2. Suppression partielle (?scope=single) -> la 2e transaction perd son splitGroupId
    const delSingleRes = await request(app)
      .delete(`/api/periods/${periodId}/transactions/${tx1Id}?scope=single`)
      .set('Authorization', `Bearer ${token}`);
    expect(delSingleRes.status).toBe(200);
    expect(delSingleRes.body.period.summary.remainingToLive).toBe(1970);

    const listRes = await request(app)
      .get(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`);
    const remainingTx = listRes.body.transactions.find((t: { id: string }) => t.id === tx2Id);
    expect(remainingTx.splitGroupId).toBeUndefined();

    // 3. Créer un autre ticket fractionné et le supprimer entièrement (?scope=group)
    const splitRes2 = await request(app)
      .post(`/api/periods/${periodId}/transactions/split`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        label: 'Ikea',
        parts: [
          { envelopeId: env1Id, amount: 20 },
          { envelopeId: env2Id, amount: 80 }
        ]
      });
    expect(splitRes2.status).toBe(201);
    const groupTxId = splitRes2.body.transactions[0].id as string;

    const delGroupRes = await request(app)
      .delete(`/api/periods/${periodId}/transactions/${groupTxId}?scope=group`)
      .set('Authorization', `Bearer ${token}`);
    expect(delGroupRes.status).toBe(200);
    expect(delGroupRes.body.period.summary.remainingToLive).toBe(1970);
  });
});

```

---

## `backend/src/__tests__/step156.unit.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { normalizeTags } from '../controllers/transaction.controller';
import { invalidateTokenVersionCache } from '../middlewares/auth.middleware';
import { withOptionalTransaction } from '../utils/dbTransaction';

describe('Étape 156 — Tests unitaires Backend (normalizeTags, cache tokenVersion, withOptionalTransaction)', () => {
  describe('normalizeTags', () => {
    it('normalise la casse, retire les # initiaux, remplace les espaces par des tirets et déduplique', () => {
      const result = normalizeTags([
        '  #Vacances Été  ',
        'vacances   été',
        '##Courses Bio',
        '',
        '   ',
        'Resto'
      ]);
      expect(result).toEqual(['vacances-été', 'courses-bio', 'resto']);
    });

    it('limite la liste à 5 tags maximum', () => {
      const result = normalizeTags(['t1', 't2', 't3', 't4', 't5', 't6', 't7']);
      expect(result).toHaveLength(5);
      expect(result).toEqual(['t1', 't2', 't3', 't4', 't5']);
    });
  });

  describe('invalidateTokenVersionCache', () => {
    it('invalide un utilisateur ou tout le cache sans erreur', () => {
      expect(() => invalidateTokenVersionCache('507f1f77bcf86cd799439011')).not.toThrow();
      expect(() => invalidateTokenVersionCache()).not.toThrow();
    });
  });

  describe('withOptionalTransaction', () => {
    it('exécute la fonction de travail sans session lorsque MongoDB n’est pas connecté', async () => {
      let receivedSession: unknown = 'not-called';
      const value = await withOptionalTransaction(async (session) => {
        receivedSession = session;
        return 42;
      });
      expect(value).toBe(42);
      expect(receivedSession).toBeUndefined();
    });
  });
});

```

---

## `backend/src/__tests__/subscriptionsRollover.test.ts`

```ts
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

```

---

## `backend/src/__tests__/tags.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';

const app = createApp();
let mongoServer: MongoMemoryServer;

async function registerUser(email: string, firstName: string) {
  const res = await request(app).post('/api/auth/register').send({
    email,
    password: 'Password123',
    displayName: firstName,
    budgetStartDay: 1
  });
  const token = res.body.token as string;
  const budgetsRes = await request(app)
    .get('/api/budgets')
    .set('Authorization', `Bearer ${token}`);
  return {
    token,
    userId: res.body.user.id as string,
    budgetId: budgetsRes.body.budgets[0].id as string
  };
}

describe('Étape 36 — Tags Transversaux & Suivi Visuel (Backend)', () => {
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

  it('normalise les tags, filtre /search par tag et calcule /tags/summary + /tags/:tag/analytics', async () => {
    const user = await registerUser('tags@eparnio.fr', 'Léa');
    const budgetObjectId = new mongoose.Types.ObjectId(user.budgetId);

    const period = await BudgetPeriodModel.create({
      budgetId: budgetObjectId,
      month: 8,
      year: 2026,
      label: 'Août 2026',
      startDate: new Date('2026-08-01T00:00:00.000Z'),
      endDate: new Date('2026-08-31T23:59:59.000Z')
    });

    const envCourses = await EnvelopeModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#22C55E',
      allocatedAmount: 400,
      date: new Date('2026-08-01T12:00:00.000Z')
    });

    const envTransport = await EnvelopeModel.create({
      budgetId: budgetObjectId,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Transports',
      icon: '🚆',
      color: '#3B82F6',
      allocatedAmount: 200,
      date: new Date('2026-08-01T12:00:00.000Z')
    });

    const tx1 = await request(app)
      .post(`/api/periods/${period._id.toString()}/transactions`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        envelopeId: envCourses._id.toString(),
        amount: 60,
        label: 'Pique-nique plage',
        tags: ['#Vacances Été', 'remboursable']
      });
    expect(tx1.status).toBe(201);
    expect(tx1.body.transaction.tags).toEqual(['vacances-été', 'remboursable']);

    const tx2 = await request(app)
      .post(`/api/periods/${period._id.toString()}/transactions`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        envelopeId: envTransport._id.toString(),
        amount: 40,
        label: 'Billet train',
        tags: ['vacances-été']
      });
    expect(tx2.status).toBe(201);

    const searchRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/search?tag=vacances-été`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.items).toHaveLength(2);

    const summaryRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/tags/summary`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.tags[0]).toEqual({
      tag: 'vacances-été',
      totalAmount: 100,
      count: 2
    });

    const detailRes = await request(app)
      .get(`/api/budgets/${user.budgetId}/tags/${encodeURIComponent('vacances-été')}/analytics`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.analytics.totalAmount).toBe(100);
    expect(detailRes.body.analytics.byEnvelope).toHaveLength(2);
    expect(detailRes.body.analytics.byMonth).toHaveLength(1);
  });
});

```

---

## `backend/src/__tests__/todayViewPreferences.test.ts`

```ts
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

```

---

## `backend/src/__tests__/transaction.test.ts`

```ts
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

describe('API Transactions dans les Enveloppes (/api/periods/:periodId/transactions)', () => {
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

  async function setupPeriodWithEnvelopes() {
    const ownerRes = await request(app).post('/api/auth/register').send({
      email: 'alex@eparnio.fr',
      password: 'Password123!',
      displayName: 'Alex',
      budgetStartDay: 1
    });
    const token = ownerRes.body.token as string;
    const ownerId = ownerRes.body.user.id as string;

    const partnerRes = await request(app).post('/api/auth/register').send({
      email: 'camille@eparnio.fr',
      password: 'Password123!',
      displayName: 'Camille',
      budgetStartDay: 1
    });
    const partnerId = partnerRes.body.user.id as string;

    // Créer un budget commun avec 2 membres pour valider authorId & paidByUserId
    const sharedRes = await request(app)
      .post('/api/budgets')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Budget Commun',
        type: 'shared',
        budgetStartDay: 1
      });
    const budgetId = sharedRes.body.budget.id as string;

    await BudgetModel.findByIdAndUpdate(budgetId, {
      $push: {
        members: {
          userId: new mongoose.Types.ObjectId(partnerId),
          role: 'editor',
          color: '#EC4899',
          declaredMonthlyIncome: 2200,
          joinedAt: new Date()
        }
      }
    });

    const periodRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=11`)
      .set('Authorization', `Bearer ${token}`);
    const periodId = periodRes.body.period.id as string;

    // Revenu 3 000 € + Charge fixe 900 € -> Restant à vivre initial = 2 100 €
    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'income',
        name: 'Salaire',
        allocatedAmount: 3000
      });

    await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 900
      });

    // Deux enveloppes variables : Courses (400 €) et Sorties (150 €)
    const coursesRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400
      });

    const sortiesRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Sorties',
        icon: '🍽️',
        color: '#38BDF8',
        allocatedAmount: 150
      });

    return {
      token,
      ownerId,
      partnerId,
      budgetId,
      periodId,
      coursesEnvelopeId: coursesRes.body.envelope.id as string,
      sortiesEnvelopeId: sortiesRes.body.envelope.id as string
    };
  }

  it('crée, liste, modifie et supprime des transactions en mettant à jour spentOrPaidAmount et remainingToLive', async () => {
    const {
      token,
      ownerId,
      partnerId,
      periodId,
      coursesEnvelopeId,
      sortiesEnvelopeId
    } = await setupPeriodWithEnvelopes();

    // 1. Ajout d'une dépense de 42.80 € dans Courses (payée par Camille)
    const createRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        amount: 42.8,
        label: 'Supermarché',
        date: '2026-11-10T12:00:00.000Z',
        paidByUserId: partnerId,
        notes: 'Courses de la semaine'
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.transaction.authorId).toBe(ownerId);
    expect(createRes.body.transaction.paidByUserId).toBe(partnerId);
    expect(createRes.body.transaction.amount).toBe(42.8);
    expect(createRes.body.envelope.spentOrPaidAmount).toBe(42.8);
    expect(createRes.body.period.summary.spentVariables).toBe(42.8);
    // Reste à vivre : 3000 - 900 - 42.80 = 2057.20
    expect(createRes.body.period.summary.remainingToLive).toBe(2057.2);
    // Base Zéro inchangé : 3000 - 900 - 400 - 150 = 1550
    expect(createRes.body.period.summary.remainingToAllocate).toBe(1550);
    const tx1Id = createRes.body.transaction.id as string;

    // 2. Ajout d'une seconde dépense dans Courses (57.20 €)
    const create2Res = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        amount: 57.2,
        label: 'Boulangerie & Marché'
      });
    expect(create2Res.status).toBe(201);
    expect(create2Res.body.envelope.spentOrPaidAmount).toBe(100);
    expect(create2Res.body.period.summary.remainingToLive).toBe(2000);
    const tx2Id = create2Res.body.transaction.id as string;

    // 3. Liste filtrée par enveloppe et payeur
    const listCoursesRes = await request(app)
      .get(`/api/periods/${periodId}/transactions?envelopeId=${coursesEnvelopeId}&paidByUserId=${partnerId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(listCoursesRes.status).toBe(200);
    expect(listCoursesRes.body.transactions).toHaveLength(1);
    expect(listCoursesRes.body.transactions[0].id).toBe(tx1Id);

    // 4. Modification du montant et réaffectation de tx2 vers Sorties
    const patchRes = await request(app)
      .patch(`/api/periods/${periodId}/transactions/${tx2Id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 30,
        label: 'Apéro',
        envelopeId: sortiesEnvelopeId,
        paidByUserId: ownerId
      });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.transaction.amount).toBe(30);
    expect(patchRes.body.envelope.id).toBe(sortiesEnvelopeId);
    expect(patchRes.body.envelope.spentOrPaidAmount).toBe(30);
    // spentVariables total = 42.80 (Courses) + 30 (Sorties) = 72.80 -> remainingToLive = 2027.20
    expect(patchRes.body.period.summary.spentVariables).toBe(72.8);
    expect(patchRes.body.period.summary.remainingToLive).toBe(2027.2);

    const coursesAfterMove = await EnvelopeModel.findById(coursesEnvelopeId);
    expect(coursesAfterMove?.spentOrPaidAmount).toBe(42.8);

    // 5. Suppression de tx1
    const deleteRes = await request(app)
      .delete(`/api/periods/${periodId}/transactions/${tx1Id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.deletedId).toBe(tx1Id);
    expect(deleteRes.body.envelope.spentOrPaidAmount).toBe(0);
    expect(deleteRes.body.period.summary.spentVariables).toBe(30);
    expect(deleteRes.body.period.summary.remainingToLive).toBe(2070);
  });

  it('rejette un payeur hors budget (400), une enveloppe/transaction absente (404) et nettoie en cascade', async () => {
    const { token, periodId, coursesEnvelopeId } = await setupPeriodWithEnvelopes();
    const fakeId = new mongoose.Types.ObjectId().toString();

    const invalidMemberRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        amount: 20,
        label: 'Test',
        paidByUserId: fakeId
      });
    expect(invalidMemberRes.status).toBe(400);

    const missingEnvRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: fakeId,
        amount: 20,
        label: 'Test'
      });
    expect(missingEnvRes.status).toBe(404);

    await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        amount: 45,
        label: 'Courses bio'
      });

    // Supprimer l'enveloppe doit supprimer sa transaction et rétablir remainingToLive
    const deleteEnvRes = await request(app)
      .delete(`/api/periods/${periodId}/envelopes/${coursesEnvelopeId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteEnvRes.status).toBe(200);
    expect(deleteEnvRes.body.period.summary.spentVariables).toBe(0);
    expect(deleteEnvRes.body.period.summary.remainingToLive).toBe(2100);

    const remainingTxCount = await TransactionModel.countDocuments({
      envelopeId: new mongoose.Types.ObjectId(coursesEnvelopeId)
    });
    expect(remainingTxCount).toBe(0);

    const missingTxRes = await request(app)
      .delete(`/api/periods/${periodId}/transactions/${fakeId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(missingTxRes.status).toBe(404);
  });

  it('gère les remboursements (type: income), la création/modification/effacement de notes et la conversion via PATCH', async () => {
    const { token, partnerId, periodId, coursesEnvelopeId } = await setupPeriodWithEnvelopes();

    // Dépense initiale 100 € avec note
    const expenseRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        type: 'expense',
        amount: 100,
        label: 'Achat vêtements',
        notes: 'Commande #42'
      });
    expect(expenseRes.status).toBe(201);
    expect(expenseRes.body.transaction.notes).toBe('Commande #42');
    expect(expenseRes.body.envelope.spentOrPaidAmount).toBe(100);
    expect(expenseRes.body.period.summary.remainingToLive).toBe(2000);
    expect(expenseRes.body.period.summary.remainingToAllocate).toBe(1550);

    // Remboursement de 35 € -> spentOrPaidAmount = 65 €, remainingToLive = 2035 €, remainingToAllocate inchangé
    const refundRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: coursesEnvelopeId,
        type: 'income',
        amount: 35,
        label: 'Retour article',
        paidByUserId: partnerId,
        notes: 'Avoir en caisse'
      });
    expect(refundRes.status).toBe(201);
    expect(refundRes.body.transaction.type).toBe('income');
    expect(refundRes.body.transaction.notes).toBe('Avoir en caisse');
    expect(refundRes.body.envelope.spentOrPaidAmount).toBe(65);
    expect(refundRes.body.period.summary.spentVariables).toBe(65);
    expect(refundRes.body.period.summary.remainingToLive).toBe(2035);
    expect(refundRes.body.period.summary.remainingToAllocate).toBe(1550);

    const txExpenseId = expenseRes.body.transaction.id as string;

    // Effacement de la note (notes: '') et conversion en remboursement (ou mise à jour de montant)
    const patchNoteClearRes = await request(app)
      .patch(`/api/periods/${periodId}/transactions/${txExpenseId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        notes: ''
      });
    expect(patchNoteClearRes.status).toBe(200);
    expect(patchNoteClearRes.body.transaction.notes).toBeUndefined();

    // Conversion d'une dépense en remboursement via PATCH
    const convertRes = await request(app)
      .patch(`/api/periods/${periodId}/transactions/${txExpenseId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'income',
        notes: 'Passé en avoir'
      });
    expect(convertRes.status).toBe(200);
    expect(convertRes.body.transaction.type).toBe('income');
    expect(convertRes.body.transaction.notes).toBe('Passé en avoir');
    // -100 - 35 = -135 € (crédit net)
    expect(convertRes.body.envelope.spentOrPaidAmount).toBe(-135);
    expect(convertRes.body.period.summary.remainingToLive).toBe(2235);
  });

  it('supporte un remboursement supérieur aux dépenses du mois et propage le rollover vers le mois suivant', async () => {
    const { token, budgetId, periodId } = await setupPeriodWithEnvelopes();

    // Enveloppe Santé avec rollover activé (200 € en Nov 2026)
    const santeRes = await request(app)
      .post(`/api/periods/${periodId}/envelopes`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        pillar: 'variable_envelope',
        name: 'Santé',
        allocatedAmount: 200,
        rolloverEnabled: true,
        rolloverMode: 'positive_only'
      });
    expect(santeRes.status).toBe(201);
    const santeNovId = santeRes.body.envelope.id as string;

    // Créer Décembre 2026 -> rollover initial = 200 €
    const decRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=12`)
      .set('Authorization', `Bearer ${token}`);
    expect(decRes.status).toBe(200);
    const santeDecBefore = (
      decRes.body.envelopes as Array<{ name: string; rolloverAmount: number }>
    ).find((e) => e.name === 'Santé');
    expect(santeDecBefore?.rolloverAmount).toBe(200);

    // Remboursement mutuelle de 50 € en Novembre (aucune dépense préalable -> spentOrPaidAmount = -50)
    const refundRes = await request(app)
      .post(`/api/periods/${periodId}/transactions`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        envelopeId: santeNovId,
        type: 'income',
        amount: 50,
        label: 'Remboursement mutuelle',
        notes: 'Soins octobre'
      });
    expect(refundRes.status).toBe(201);
    expect(refundRes.body.envelope.spentOrPaidAmount).toBe(-50);
    // Remaining to live: 3000 - 900 - (-50) = 2150
    expect(refundRes.body.period.summary.remainingToLive).toBe(2150);

    // Vérifier propagation sur Décembre : 200 - (-50) = 250 € reportés
    const decAfterRes = await request(app)
      .get(`/api/budgets/${budgetId}/periods/by-month?year=2026&month=12`)
      .set('Authorization', `Bearer ${token}`);
    const santeDecAfter = (
      decAfterRes.body.envelopes as Array<{ name: string; rolloverAmount: number }>
    ).find((e) => e.name === 'Santé');
    expect(santeDecAfter?.rolloverAmount).toBe(250);
  });
});

```

---

## `backend/src/__tests__/webauthn.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app';

describe('WebAuthn / Connexion Biométrique', () => {
  let mongoServer: MongoMemoryServer;
  const app = createApp();

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    const collections = await mongoose.connection.db?.collections();
    if (collections) {
      await Promise.all(collections.map((collection) => collection.deleteMany({})));
    }
  });

  it('génère les options d’enregistrement WebAuthn et renvoie des options factices anti-énumération sur login/options', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      email: 'bio@eparnio.fr',
      password: 'Password123',
      displayName: 'Bio User',
      avatarEmoji: '🧑'
    });
    expect(registerRes.status).toBe(201);
    const { token } = registerRes.body as { token: string };

    const optionsRes = await request(app)
      .post('/api/auth/webauthn/register/options')
      .set('Authorization', `Bearer ${token}`)
      .send({});
    expect(optionsRes.status).toBe(200);
    expect(optionsRes.body.options.challenge).toBeTruthy();

    const loginOptsRes = await request(app)
      .post('/api/auth/webauthn/login/options')
      .send({ email: 'bio@eparnio.fr' });
    expect(loginOptsRes.status).toBe(200);
    expect(loginOptsRes.body.options.challenge).toBeTruthy();

    const unknownLoginOptsRes = await request(app)
      .post('/api/auth/webauthn/login/options')
      .send({ email: 'inconnu@eparnio.fr' });
    expect(unknownLoginOptsRes.status).toBe(200);
    expect(unknownLoginOptsRes.body.options.challenge).toBeTruthy();

    const deleteRes = await request(app)
      .delete('/api/auth/webauthn/credentials')
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.user.hasBiometrics).toBe(false);
  });
});

```

---

## `backend/src/__tests__/weeklyHabit.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import {
  computeHabitMilestones,
  computeWeeklyDigest
} from '../services/weeklyHabit.service';

describe('weeklyHabit.service (Étape 64)', () => {
  it('calcule le Point du dimanche avec les charges fixes à 7 jours, le top 2 enveloppes et la note positive', () => {
    const now = new Date('2026-11-15T12:00:00.000Z');
    const digest = computeWeeklyDigest({
      periodId: 'p1',
      periodLabel: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z'),
      remainingToLive: 640,
      remainingToAllocate: 0,
      plannedSavings: 200,
      fixedCharges: [
        {
          id: 'f1',
          name: 'Internet',
          icon: '📱',
          color: '#3B82F6',
          allocatedAmount: 35,
          isPaid: false,
          dueDate: new Date('2026-11-18T00:00:00.000Z')
        },
        {
          id: 'f2',
          name: 'Assurance',
          icon: '🛡️',
          color: '#16A34A',
          allocatedAmount: 55,
          isPaid: false,
          dueDate: new Date('2026-11-28T00:00:00.000Z') // > 7 jours
        },
        {
          id: 'f3',
          name: 'Loyer',
          icon: '🏠',
          color: '#7C3AED',
          allocatedAmount: 800,
          isPaid: true,
          dueDate: new Date('2026-11-16T00:00:00.000Z') // déjà payée
        }
      ],
      variableEnvelopes: [
        {
          id: 'e1',
          name: 'Sorties',
          icon: '🎉',
          color: '#EC4899',
          allocatedAmount: 100,
          spentOrPaidAmount: 90
        },
        {
          id: 'e2',
          name: 'Courses',
          icon: '🛒',
          color: '#16A34A',
          allocatedAmount: 400,
          spentOrPaidAmount: 300
        },
        {
          id: 'e3',
          name: 'Transport',
          icon: '🚌',
          color: '#06B6D4',
          allocatedAmount: 100,
          spentOrPaidAmount: 20
        }
      ],
      now
    });

    expect(digest.upcomingFixedCharges).toHaveLength(1);
    expect(digest.upcomingFixedCharges[0]?.name).toBe('Internet');
    expect(digest.upcomingFixedTotal).toBe(35);
    expect(digest.envelopesToWatch).toHaveLength(2);
    expect(digest.envelopesToWatch[0]?.name).toBe('Sorties');
    expect(digest.rhythmStatus).toBe('watch');
    expect(digest.positiveNote).toContain('200');
  });

  it('calcule les jalons de régularité cumulés sans remise à zéro punitive', () => {
    const milestones = computeHabitMilestones({
      balancedMonthsCount: 3,
      emergencyMonthsCovered: 1.5,
      activeWeeksCount: 5,
      hasSavingsContribution: true,
      reachedGoalsCount: 1,
      ageOfMoneyDays: 32
    });

    const byId = Object.fromEntries(milestones.map((m) => [m.id, m]));
    expect(byId['zb-1']?.unlocked).toBe(true);
    expect(byId['zb-3']?.unlocked).toBe(true);
    expect(byId['zb-6']?.unlocked).toBe(false);
    expect(byId['zb-6']?.progress).toBe(50);
    expect(byId['ef-1']?.unlocked).toBe(true);
    expect(byId['reg-4']?.unlocked).toBe(true);
    expect(byId['sav-goal']?.unlocked).toBe(true);
    expect(byId['aom-30']?.unlocked).toBe(true);
  });
});

```

---

## `backend/src/__tests__/wrapped.test.ts`

```ts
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

describe('Bilan Annuel Eparnio Wrapped (/api/budgets/:budgetId/wrapped)', () => {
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

  it('rejette une requête non authentifiée (401)', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/budgets/${fakeId}/wrapped`);
    expect(res.status).toBe(401);
  });

  it('agrège les statistiques annuelles, availableYears et gère une année vide', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'wrapped@eparnio.fr',
      password: 'Password123!',
      displayName: 'Sam',
    });
    expect(reg.status).toBe(201);
    const token = reg.body.token as string;
    const userId = reg.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Budget Sam',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const p2025 = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2025,
      month: 12,
      label: 'Décembre 2025',
      startDate: new Date('2025-12-01T00:00:00.000Z'),
      endDate: new Date('2025-12-31T23:59:59.999Z'),
      summary: {
        plannedIncome: 2000,
        plannedFixedCharges: 800,
        plannedVariableEnvelopes: 500,
        plannedSavings: 200,
        actualVariableSpent: 400,
        remainingToAllocate: 0,
        remainingToLive: 600,
      },
    });

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: p2025._id,
      pillar: 'income',
      name: 'Salaire',
      icon: '💵',
      color: '#22C55E',
      allocatedAmount: 2000,
      spentOrPaidAmount: 0,
    });

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: p2025._id,
      pillar: 'savings',
      name: 'Livret A',
      icon: '🐷',
      color: '#06B6D4',
      allocatedAmount: 200,
      spentOrPaidAmount: 0,
    });

    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: p2025._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 500,
      spentOrPaidAmount: 400,
    });

    const res2025 = await request(app)
      .get(`/api/budgets/${String(budget._id)}/wrapped?year=2025`)
      .set('Authorization', `Bearer ${token}`);

    expect(res2025.status).toBe(200);
    const w = res2025.body.wrapped;
    expect(w.year).toBe(2025);
    expect(w.availableYears).toEqual([2025]);
    expect(w.macro.totalIncome).toBe(2000);
    expect(w.macro.totalSaved).toBe(200);
    expect(w.macro.savingsRate).toBe(10);
    expect(w.highlights.zeroBasedScore).toBe(1);
    expect(w.highlights.bestMonth.label).toBe('Décembre 2025');
    expect(w.highlights.topEnvelopes[0].name).toBe('Courses');

    // Année vide
    const res2024 = await request(app)
      .get(`/api/budgets/${String(budget._id)}/wrapped?year=2024`)
      .set('Authorization', `Bearer ${token}`);
    expect(res2024.status).toBe(200);
    expect(res2024.body.wrapped.periodsCount).toBe(0);
  });
});

```

---

## `backend/src/__tests__/zeroBasedAutoBalance.test.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';

describe('Assistant d équilibrage Base Zéro en 1 Tap', () => {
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

  it('suggère et applique un équilibrage en cas de surplus ou de déficit', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'autobalance@eparnio.fr',
      password: 'Password123!',
      displayName: 'Nina',
    });
    const token = reg.body.token as string;
    const userId = reg.body.user.id as string;

    const budget = await BudgetModel.create({
      name: 'Perso',
      type: 'personal',
      ownerId: userId,
      budgetStartDay: 1,
      members: [{ userId, role: 'owner' }],
    });

    const period = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z'),
    });

    // Revenu 2000 €
    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'income',
      name: 'Salaire',
      icon: '💵',
      color: '#22C55E',
      allocatedAmount: 2000,
      spentOrPaidAmount: 0,
    });

    // Charge fixe 1000 € (ne doit jamais être modifiée)
    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      allocatedAmount: 1000,
      spentOrPaidAmount: 0,
    });

    // Variable 500 € -> surplus de 500 €
    await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 500,
      spentOrPaidAmount: 0,
    });

    // Épargne 0 €
    const savingsEnv = await EnvelopeModel.create({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'savings',
      name: 'Précaution',
      icon: '🐷',
      color: '#06B6D4',
      allocatedAmount: 0,
      spentOrPaidAmount: 0,
    });

    const sugRes = await request(app)
      .get(`/api/periods/${String(period._id)}/auto-balance/suggestion`)
      .set('Authorization', `Bearer ${token}`);

    expect(sugRes.status).toBe(200);
    expect(['surplus', 'deficit']).toContain(sugRes.body.suggestion.mode);
    expect(sugRes.body.suggestion.recommended).not.toBeNull();

    const rec = sugRes.body.suggestion.recommended;
    const applyRes = await request(app)
      .post(`/api/periods/${String(period._id)}/auto-balance/apply`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        targetEnvelopeId: rec.envelopeId,
        deltaAmount: rec.suggestedDelta,
      });

    expect(applyRes.status).toBe(200);
    expect(applyRes.body.result.summary.remainingToAllocate).toBe(0);
  });
});

```
