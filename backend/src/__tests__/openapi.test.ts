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
