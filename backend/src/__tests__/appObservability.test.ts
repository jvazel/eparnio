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
