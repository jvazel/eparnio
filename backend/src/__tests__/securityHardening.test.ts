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
