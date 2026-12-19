# Eparnio — Backend : Core, Config, Modèles & Middlewares

> Export généré automatiquement pour NotebookLM — **31 fichiers**.

## Table des matières

- `backend/.env.example`
- `backend/AGENTS.md`
- `backend/package.json`
- `backend/src/app.ts`
- `backend/src/config/db.ts`
- `backend/src/config/env.ts`
- `backend/src/e2eServer.ts`
- `backend/src/middlewares/auth.middleware.ts`
- `backend/src/middlewares/compression.middleware.ts`
- `backend/src/middlewares/csrf.middleware.ts`
- `backend/src/middlewares/error.middleware.ts`
- `backend/src/middlewares/periodLock.middleware.ts`
- `backend/src/middlewares/rateLimit.middleware.ts`
- `backend/src/middlewares/requestLogger.middleware.ts`
- `backend/src/middlewares/validate.middleware.ts`
- `backend/src/models/AssetAccount.model.ts`
- `backend/src/models/Budget.model.ts`
- `backend/src/models/BudgetActivity.model.ts`
- `backend/src/models/BudgetPeriod.model.ts`
- `backend/src/models/BudgetTemplate.model.ts`
- `backend/src/models/Envelope.model.ts`
- `backend/src/models/PayeeRule.model.ts`
- `backend/src/models/PushSubscription.model.ts`
- `backend/src/models/SavingsGoal.model.ts`
- `backend/src/models/Transaction.model.ts`
- `backend/src/models/User.model.ts`
- `backend/src/server.ts`
- `backend/src/utils/dbTransaction.ts`
- `backend/src/utils/logger.ts`
- `backend/tsconfig.json`
- `backend/vitest.config.ts`

---

## `backend/.env.example`

```dotenv
# --- Serveur & Base de données ---
PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/eparnio
CORS_ORIGIN=http://localhost:5173
JSON_BODY_LIMIT=1mb

# --- Authentification, Sessions JWT & Hachage ---
JWT_SECRET=change-me-in-production-eparnio-secret-key
# Durée de validité de la session utilisateur JWT (ex: 24h, 7d, 12h, 30m)
JWT_EXPIRES_IN=24h
# Coût de hachage Bcrypt (mots de passe, clés de récupération et codes e-mail)
BCRYPT_SALT_ROUNDS=10

# --- Partage d'espaces & Anti-Brute-Force (Rate Limiting) ---
# Durée de validité (en heures) des liens et QR codes d'invitation à un budget partagé
INVITE_CODE_TTL_HOURS=24
# Fenêtre de limitation de débit (en minutes) et plafonds par IP
RATE_LIMIT_WINDOW_MINUTES=15
AUTH_RATE_LIMIT_MAX=20
INVITE_RATE_LIMIT_MAX=15

# --- Réinitialisation de mot de passe par e-mail (SMTP Gmail gratuit) ---
# Créez un Mot de passe d'application Google (Compte Google > Sécurité > Validation en 2 étapes > Mots de passe des applications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=
SMTP_FROM="Eparnio <no-reply@eparnio.app>"
SMTP_TIMEOUT_MS=15000
PASSWORD_RESET_CODE_TTL_MINUTES=15
PASSWORD_RESET_MAX_ATTEMPTS=5

# Web Push (VAPID)
VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=mailto:contact@eparnio.app

# --- Accès restreint en production (optionnel) ---
# Si renseigné, l'inscription (POST /api/auth/register) exige ce code d'accès
REGISTRATION_INVITE_CODE=

# --- Cron externe Notifications Push (optionnel, ex. GitHub Actions / cron-job.org sur Render) ---
# Si renseigné, protège POST /api/notifications/cron/run via l'en-tête X-Cron-Secret
CRON_SECRET=
```

## `backend/AGENTS.md`

```markdown
# Règles Backend — Eparnio (`backend/`)

## Stack Technique
* **Core :** Node.js, Express, TypeScript (`strict: true`), Mongoose (MongoDB).
* **Validation & Sécurité :** Zod, `jsonwebtoken` (JWT), `bcryptjs`, `helmet`, `cors`, `dotenv`.
* **Tests & Couverture :** Vitest, `@vitest/coverage-v8`, Supertest, `mongodb-memory-server`.

## Architecture en Couches Stricte
Respecter impérativement la séparation suivante dans `src/` :
1. **`routes/` :** Déclaration des endpoints Express et application des middlewares (`auth.middleware.ts`, `validate.middleware.ts`). Aucune logique métier ici.
2. **`controllers/` :** Extraction des données validées, appel aux services, renvoi des statuts HTTP appropriés (`200`, `201`, `400`, `401`, `403`, `404`).
3. **`services/` :** Logique métier pure, calculs du Budget Base Zéro, recalcul du Reste à vivre, gestion des cycles et reconductions.
4. **`models/` :** Schémas Mongoose, typage des documents et définition des index MongoDB.

## Sécurité & Validation Obligatoires
* **Validation Zod systématique :** Chaque route recevant un `body`, des `params` ou une `query` doit passer par `validate.middleware.ts` avec un schéma Zod explicite.
* **Contrôle d'accès par Budget :** Toutes les routes protégées utilisent `auth.middleware.ts` (`req.user`). Avant toute lecture ou modification sur un `Budget`, une `BudgetPeriod`, une `Envelope` ou une `Transaction`, vérifier que `req.user.id` est bien membre (`members.userId`) ou propriétaire (`ownerId`) du `Budget` concerné.

## Cohérence des Calculs Financiers (Invariants MongoDB)
* **Recalcul synchrone des agrégats :**
  * Toute création, modification ou suppression d'une `Envelope` (`income`, `fixed_charge`, `variable_envelope`, `savings`) doit recalculer `BudgetPeriod.summary` (`plannedIncome`, `plannedFixedCharges`, `plannedEnvelopes`, `plannedSavings`, `spentVariables`, `remainingToAllocate`, `remainingToLive`).
  * Toute création ou suppression d'une `Transaction` doit mettre à jour le champ `spentOrPaidAmount` de l'enveloppe associée et recalculer `remainingToLive` (`plannedIncome - plannedFixedCharges - plannedSavings - spentVariables`) sur la `BudgetPeriod`.
* **Lien Épargne :**
  * Si une transaction ou un versement cible une enveloppe liée à un `SavingsGoal` (`linkedGoalId`), mettre à jour `currentAmount` (épargne accumulée).
* **Gestion des erreurs :** Passer toutes les erreurs au middleware central `error.middleware.ts` pour retourner des réponses JSON uniformes.

## Tests Automatisés & Couverture Obligatoires
* **Tests unitaires & d'intégration systématiques :** À chaque nouveau service métier (`zeroBasedBudget`, `remainingToLive`, `periodRollover`, `invite`) ou route REST, écrire les tests Vitest + Supertest (`mongodb-memory-server` pour l'isolation complète) dans `src/__tests__/`.
* **Non-régression & Couverture :** Exécuter `npx vitest run --coverage` (ou `npm run test:coverage` à la racine) après chaque modification afin de garantir 0 régression et contrôler la couverture sur les contrôleurs, services et middlewares.
```

## `backend/package.json`

```json
{
  "name": "eparnio-backend",
  "version": "0.22.0",
  "private": true,
  "description": "API REST Node.js + Express + TypeScript + Mongoose pour Eparnio",
  "main": "dist/server.js",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "@simplewebauthn/server": "^14.1.0",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.2",
    "helmet": "^8.0.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^9.13.5",
    "node-cron": "^4.6.0",
    "web-push": "^4.0.0",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.7",
    "@types/node": "^22.10.7",
    "@types/supertest": "^6.0.2",
    "@types/web-push": "^3.6.4",
    "@vitest/coverage-v8": "^2.1.8",
    "mongodb-memory-server": "^11.3.0",
    "supertest": "^7.0.0",
    "tsx": "^4.19.2",
    "typescript": "^5.7.3",
    "vitest": "^2.1.8"
  }
}
```

## `backend/src/app.ts`

```ts
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { env, parseAllowedOrigins } from './config/env';
import { compressionMiddleware } from './middlewares/compression.middleware';
import { csrfOriginProtection } from './middlewares/csrf.middleware';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { apiRateLimiter } from './middlewares/rateLimit.middleware';
import { requestLoggerMiddleware } from './middlewares/requestLogger.middleware';
import { apiRouter } from './routes';

/**
 * Construit et configure l'instance Express (sans démarrage du serveur HTTP).
 */
export function createApp(): Express {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(requestLoggerMiddleware);
  app.use(compressionMiddleware);
  app.use(
    helmet({
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
    })
  );
  const allowedOrigins = parseAllowedOrigins(env.CORS_ORIGIN);
  app.use(
    cors({
      origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
      credentials: true
    })
  );
  app.use('/api/budgets/import/json', express.json({ limit: '10mb' }));
  app.use('/api/budgets/:budgetId/import/json', express.json({ limit: '10mb' }));
  app.use(express.json({ limit: env.JSON_BODY_LIMIT }));

  app.use(
    '/api',
    (req, res, next) => {
      if (req.path === '/health') {
        next();
        return;
      }
      apiRateLimiter(req, res, next);
    },
    csrfOriginProtection,
    apiRouter
  );

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
```

## `backend/src/config/db.ts`

```ts
import mongoose from 'mongoose';
import { env } from './env';

/**
 * Établit la connexion Mongoose vers MongoDB.
 */
export async function connectDB(uri: string = env.MONGO_URI): Promise<typeof mongoose> {
  mongoose.set('strictQuery', true);
  return mongoose.connect(uri);
}

/**
 * Ferme proprement la connexion Mongoose active.
 */
export async function disconnectDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
```

## `backend/src/config/env.ts`

```ts
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const DEV_DEFAULT_JWT_SECRET = 'eparnio-dev-secret-key-change-in-production';

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(4000),
    MONGO_URI: z.string().min(1).default('mongodb://localhost:27017/eparnio'),
    CORS_ORIGIN: z.string().min(1).default('http://localhost:5173'),
    JSON_BODY_LIMIT: z.string().trim().min(1).default('1mb'),
    JWT_SECRET: z
      .string()
      .min(16, 'JWT_SECRET doit contenir au moins 16 caractères')
      .default(DEV_DEFAULT_JWT_SECRET),
    JWT_EXPIRES_IN: z
      .string()
      .trim()
      .regex(/^\d+[smhdw]?$/i, 'Format JWT_EXPIRES_IN invalide (ex: 24h, 7d, 30m)')
      .default('24h'),
    BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(8).max(15).default(10),
    INVITE_CODE_TTL_HOURS: z.coerce.number().int().min(1).max(720).default(24),
    RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().int().min(1).max(1440).default(15),
    AUTH_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(1000).default(20),
    INVITE_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(1000).default(15),
    SMTP_HOST: z.string().trim().min(1).default('smtp.gmail.com'),
    SMTP_PORT: z.coerce.number().int().positive().default(465),
    SMTP_SECURE: z
      .preprocess(
        (val) =>
          val === undefined || val === '' ? true : String(val).trim().toLowerCase() !== 'false',
        z.boolean()
      )
      .default(true),
    SMTP_USER: z.string().trim().default(''),
    SMTP_PASS: z.string().default(''),
    SMTP_FROM: z.string().trim().min(1).default('Eparnio <no-reply@eparnio.app>'),
    SMTP_TIMEOUT_MS: z.coerce.number().int().min(1000).max(120000).default(15000),
    PASSWORD_RESET_CODE_TTL_MINUTES: z.coerce.number().int().min(1).max(60).default(15),
    PASSWORD_RESET_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(20).default(5),
    VAPID_PUBLIC_KEY: z.string().trim().default(''),
    VAPID_PRIVATE_KEY: z.string().trim().default(''),
    VAPID_SUBJECT: z.string().trim().default('mailto:contact@eparnio.app'),
    REGISTRATION_INVITE_CODE: z.string().trim().default(''),
    CRON_SECRET: z.string().trim().default('')
  })
  .superRefine((data, ctx) => {
    if (
      data.NODE_ENV === 'production' &&
      (data.JWT_SECRET === DEV_DEFAULT_JWT_SECRET || data.JWT_SECRET.length < 32)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['JWT_SECRET'],
        message:
          'En production, JWT_SECRET doit être défini explicitement et contenir au moins 32 caractères'
      });
    }
  });

/**
 * Valide et résout les variables d'environnement serveur (avec règles strictes en production).
 */
export function parseEnvConfig(rawEnv: NodeJS.ProcessEnv = process.env) {
  const parsed = envSchema.safeParse(rawEnv);

  if (!parsed.success) {
    console.error('Configuration environnement invalide :', parsed.error.flatten().fieldErrors);
    throw new Error('Variables d’environnement invalides');
  }

  return parsed.data;
}

export const env = parseEnvConfig(process.env);

/**
 * Découpe et normalise la liste d'origines autorisées depuis `CORS_ORIGIN` (séparées par `,`).
 */
export function parseAllowedOrigins(rawCorsOrigin: string = env.CORS_ORIGIN): string[] {
  return rawCorsOrigin
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
    .flatMap((entry) => {
      try {
        return [new URL(entry).origin];
      } catch {
        return [];
      }
    });
}
```

## `backend/src/e2eServer.ts`

```ts
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { createApp } from './app';

async function startE2eServer(): Promise<void> {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'eparnio-e2e-secret-key-at-least-32-chars!!';
  delete process.env.REGISTRATION_INVITE_CODE;

  const port = Number(process.env.PORT) || 4100;
  const mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());

  const app = createApp();
  const server = app.listen(port, '127.0.0.1', () => {
    // eslint-disable-next-line no-console
    console.log(`[e2e-backend] Listening on http://127.0.0.1:${port}`);
  });

  const shutdown = async () => {
    server.close();
    await mongoose.disconnect();
    await mongoServer.stop();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown());
  process.on('SIGTERM', () => void shutdown());
}

void startE2eServer();
```

## `backend/src/middlewares/auth.middleware.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import mongoose, { Types } from 'mongoose';
import { env } from '../config/env';
import { UserModel } from '../models/User.model';
import { AppError } from './error.middleware';

export const ACCESS_COOKIE_NAME = 'eparnio_access_token';
export const REFRESH_COOKIE_NAME = 'eparnio_refresh_token';

const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 jours
const ACCESS_TTL_MS = 24 * 60 * 60 * 1000; // 24 heures

export interface AuthenticatedUser {
  id: string;
  email: string;
  tokenVersion?: number;
}

/**
 * Parse l'en-tête HTTP `Cookie` sans dépendance tierce.
 */
export function parseCookieHeader(cookieHeader?: string): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

/**
 * Génère un refresh token JWT (`HS256`, 30j, `type: 'refresh'`).
 */
export function signRefreshToken(payload: AuthenticatedUser): string {
  return jwt.sign(
    {
      id: payload.id,
      email: payload.email,
      tokenVersion: payload.tokenVersion ?? 0,
      type: 'refresh'
    },
    env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: '30d'
    }
  );
}

/**
 * Vérifie un refresh token JWT (`HS256`, `type === 'refresh'`).
 */
export function verifyRefreshToken(token: string): AuthenticatedUser {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
    if (
      typeof decoded === 'object' &&
      decoded !== null &&
      decoded.type === 'refresh' &&
      typeof decoded.id === 'string' &&
      typeof decoded.email === 'string'
    ) {
      return {
        id: decoded.id,
        email: decoded.email,
        tokenVersion: typeof decoded.tokenVersion === 'number' ? decoded.tokenVersion : 0
      };
    }
    throw new AppError('Refresh token invalide', 401);
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError('Session expirée ou invalide', 401);
  }
}

function getBaseCookieOptions() {
  const isProd = env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: (isProd ? 'none' : 'lax') as 'none' | 'lax'
  };
}

/**
 * Pose les cookies `HttpOnly` d'accès et de rafraîchissement sur la réponse HTTP.
 */
export function setAuthCookies(res: Response, payload: AuthenticatedUser): {
  accessToken: string;
  refreshToken: string;
} {
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const base = getBaseCookieOptions();

  res.cookie(ACCESS_COOKIE_NAME, accessToken, {
    ...base,
    path: '/api',
    maxAge: ACCESS_TTL_MS
  });
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    ...base,
    path: '/api/auth',
    maxAge: REFRESH_TTL_MS
  });

  return { accessToken, refreshToken };
}

/**
 * Efface les cookies `HttpOnly` d'authentification (déconnexion ou suppression de compte).
 */
export function clearAuthCookies(res: Response): void {
  const base = getBaseCookieOptions();
  res.clearCookie(ACCESS_COOKIE_NAME, { ...base, path: '/api' });
  res.clearCookie(REFRESH_COOKIE_NAME, { ...base, path: '/api/auth' });
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

/**
 * Génère un token JWT d'accès pour un utilisateur Eparnio (durée configurée par `JWT_EXPIRES_IN`).
 */
export function signAccessToken(payload: AuthenticatedUser): string {
  return jwt.sign(
    {
      id: payload.id,
      email: payload.email,
      tokenVersion: payload.tokenVersion ?? 0,
      type: 'access'
    },
    env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn']
    }
  );
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (header) {
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new AppError('Format du jeton d’authentification invalide', 401);
    }
    return token;
  }

  const cookies = parseCookieHeader(req.headers.cookie);
  return cookies[ACCESS_COOKIE_NAME] || null;
}

function verifyAccessToken(token: string): AuthenticatedUser {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
    if (
      typeof decoded === 'object' &&
      decoded !== null &&
      decoded.type === 'access' &&
      typeof decoded.id === 'string' &&
      typeof decoded.email === 'string'
    ) {
      return {
        id: decoded.id,
        email: decoded.email,
        tokenVersion: typeof decoded.tokenVersion === 'number' ? decoded.tokenVersion : 0
      };
    }
    throw new AppError('Jeton d’authentification invalide', 401);
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError('Session expirée ou invalide', 401);
  }
}

const TOKEN_VERSION_CACHE_TTL_MS = 45_000;
const TOKEN_VERSION_CACHE_MAX_SIZE = 2_000;

interface TokenVersionCacheEntry {
  tokenVersion: number;
  expiresAt: number;
}

const tokenVersionCache = new Map<string, TokenVersionCacheEntry>();

function getCachedTokenVersion(userId: string): number | null {
  const entry = tokenVersionCache.get(userId);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    tokenVersionCache.delete(userId);
    return null;
  }
  // Rafraîchit la position LRU
  tokenVersionCache.delete(userId);
  tokenVersionCache.set(userId, entry);
  return entry.tokenVersion;
}

function setCachedTokenVersion(userId: string, tokenVersion: number): void {
  if (tokenVersionCache.has(userId)) {
    tokenVersionCache.delete(userId);
  } else if (tokenVersionCache.size >= TOKEN_VERSION_CACHE_MAX_SIZE) {
    const oldestKey = tokenVersionCache.keys().next().value;
    if (oldestKey) tokenVersionCache.delete(oldestKey);
  }
  tokenVersionCache.set(userId, {
    tokenVersion,
    expiresAt: Date.now() + TOKEN_VERSION_CACHE_TTL_MS
  });
}

/**
 * Invalide le cache `tokenVersion` pour un utilisateur donné (ex. changement de mot de passe,
 * révocation de sessions, suppression de compte) ou vide l'intégralité du cache si `userId` est omis.
 */
export function invalidateTokenVersionCache(userId?: string): void {
  if (userId) {
    tokenVersionCache.delete(userId);
  } else {
    tokenVersionCache.clear();
  }
}

async function resolveAuthenticatedUser(token: string): Promise<AuthenticatedUser> {
  const authUser = verifyAccessToken(token);

  if (mongoose.connection.readyState !== 1) {
    if (env.NODE_ENV !== 'test') {
      throw new AppError(
        'Service d’authentification temporairement indisponible. Veuillez réessayer.',
        503
      );
    }
    return authUser;
  }

  if (!Types.ObjectId.isValid(authUser.id)) {
    throw new AppError('Jeton d’authentification invalide', 401);
  }

  const expectedVersion = authUser.tokenVersion ?? 0;
  const cachedVersion = getCachedTokenVersion(authUser.id);
  if (cachedVersion !== null && cachedVersion === expectedVersion) {
    return authUser;
  }

  const dbUser = await UserModel.findById(authUser.id).select('tokenVersion').lean();
  if (!dbUser) {
    tokenVersionCache.delete(authUser.id);
    throw new AppError('Compte introuvable ou supprimé. Veuillez vous reconnecter.', 401);
  }
  const actualVersion = dbUser.tokenVersion ?? 0;
  setCachedTokenVersion(authUser.id, actualVersion);

  if (actualVersion !== expectedVersion) {
    throw new AppError(
      'Session expirée suite à une modification de sécurité. Veuillez vous reconnecter.',
      401
    );
  }

  return authUser;
}

/**
 * Middleware exigeant un JWT valide dans `Authorization: Bearer <token>`.
 */
export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      next(new AppError('Authentification requise', 401));
      return;
    }
    req.user = await resolveAuthenticatedUser(token);
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Middleware optionnel : attache `req.user` si un Bearer JWT est fourni, sinon poursuit sans session.
 */
export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = extractBearerToken(req);
    if (token) {
      req.user = await resolveAuthenticatedUser(token);
    }
    next();
  } catch (err) {
    next(err);
  }
}
```

## `backend/src/middlewares/compression.middleware.ts`

```ts
import zlib from 'node:zlib';
import type { NextFunction, Request, Response } from 'express';

const MIN_COMPRESS_BYTES = 1024;
const COMPRESSIBLE_CONTENT_TYPE = /^(application\/json|text\/(?!event-stream)|application\/javascript)/i;

/**
 * Middleware de compression HTTP Gzip léger (natif Node `zlib`) optimisant
 * les payloads JSON/CSV sur réseau mobile 4G tout en excluant explicitement
 * les flux temps réel SSE (`text/event-stream`) et l'en-tête `x-no-compression`.
 */
export function compressionMiddleware(req: Request, res: Response, next: NextFunction): void {
  const acceptEncoding = req.header('accept-encoding') ?? '';
  if (!/\bgzip\b/i.test(acceptEncoding) || req.header('x-no-compression')) {
    next();
    return;
  }

  const originalJson = res.json.bind(res);
  const originalSend = res.send.bind(res);

  function shouldCompress(payloadByteLength: number): boolean {
    if (res.headersSent || payloadByteLength < MIN_COMPRESS_BYTES) {
      return false;
    }
    if (res.getHeader('Content-Encoding')) {
      return false;
    }
    const contentType = String(res.getHeader('Content-Type') ?? '');
    if (contentType.toLowerCase().includes('text/event-stream')) {
      return false;
    }
    return COMPRESSIBLE_CONTENT_TYPE.test(contentType);
  }

  function sendCompressed(buffer: Buffer, fallback: () => Response): Response {
    zlib.gzip(buffer, (err, compressed) => {
      if (err || res.headersSent) {
        if (!res.headersSent) {
          fallback();
        }
        return;
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Content-Length', String(compressed.byteLength));
      res.end(compressed);
    });
    return res;
  }

  res.json = ((body: unknown): Response => {
    if (!res.getHeader('Content-Type')) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    const serialized = JSON.stringify(body);
    if (serialized === undefined) {
      return originalJson(body);
    }
    const buffer = Buffer.from(serialized, 'utf8');
    if (shouldCompress(buffer.byteLength)) {
      return sendCompressed(buffer, () => originalJson(body));
    }
    return originalJson(body);
  }) as Response['json'];

  res.send = ((body?: unknown): Response => {
    if (typeof body === 'string' || Buffer.isBuffer(body)) {
      const buffer = typeof body === 'string' ? Buffer.from(body, 'utf8') : body;
      if (shouldCompress(buffer.byteLength)) {
        return sendCompressed(buffer, () => originalSend(body));
      }
    }
    return originalSend(body);
  }) as Response['send'];

  next();
}
```

## `backend/src/middlewares/csrf.middleware.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { env, parseAllowedOrigins } from '../config/env';
import { ACCESS_COOKIE_NAME, parseCookieHeader, REFRESH_COOKIE_NAME } from './auth.middleware';
import { AppError } from './error.middleware';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw || raw.trim().length === 0) return null;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return null;
  }
}

/**
 * Protège les requêtes mutantes authentifiées par cookie (`SameSite=None` en production)
 * contre les attaques CSRF en vérifiant strictement les en-têtes `Origin` / `Referer`.
 */
export function csrfOriginProtection(req: Request, _res: Response, next: NextFunction): void {
  if (!MUTATING_METHODS.has(req.method.toUpperCase())) {
    next();
    return;
  }

  // Les requêtes utilisant explicitement Authorization: Bearer ne sont pas vulnérables au CSRF cookie.
  if (req.headers.authorization?.startsWith('Bearer ')) {
    next();
    return;
  }

  const cookies = parseCookieHeader(req.headers.cookie);
  const hasAuthCookie = Boolean(cookies[ACCESS_COOKIE_NAME] || cookies[REFRESH_COOKIE_NAME]);
  if (!hasAuthCookie) {
    next();
    return;
  }

  const allowedOrigins = parseAllowedOrigins(env.CORS_ORIGIN);
  const originHeader = req.headers.origin;
  const refererHeader = req.headers.referer;

  if (typeof originHeader === 'string' && originHeader.trim().length > 0) {
    const normalized = normalizeOrigin(originHeader);
    if (!normalized || !allowedOrigins.includes(normalized)) {
      next(new AppError('Requête cross-site refusée (origine non autorisée)', 403));
      return;
    }
    next();
    return;
  }

  if (typeof refererHeader === 'string' && refererHeader.trim().length > 0) {
    const normalized = normalizeOrigin(refererHeader);
    if (!normalized || !allowedOrigins.includes(normalized)) {
      next(new AppError('Requête cross-site refusée (referer non autorisé)', 403));
      return;
    }
    next();
    return;
  }

  if (env.NODE_ENV === 'production') {
    next(new AppError('Requête mutante par cookie refusée sans en-tête Origin', 403));
    return;
  }

  next();
}
```

## `backend/src/middlewares/error.middleware.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger';

/**
 * Erreur métier ou HTTP applicative transportant un statut HTTP et des détails optionnels.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, statusCode: number = 500, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Middleware capture des routes inexistantes (404).
 */
export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(`Route introuvable : ${req.method} ${req.originalUrl}`, 404));
}

/**
 * Middleware central de gestion des erreurs retournant un format JSON uniforme.
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
      ...(err.details !== undefined ? { details: err.details } : {})
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      status: 'error',
      message: 'Données invalides',
      details: err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message
      }))
    });
    return;
  }

  if (err.name === 'CastError') {
    res.status(400).json({
      status: 'error',
      message: 'Identifiant invalide'
    });
    return;
  }

  if ((err as { code?: unknown }).code === 11000) {
    res.status(409).json({
      status: 'error',
      message: 'Cette ressource existe déjà'
    });
    return;
  }

  logger.error('Erreur serveur non gérée', {
    requestId: req.requestId,
    method: req.method,
    path: req.originalUrl,
    errorName: err.name,
    errorMessage: err.message
  });
  res.status(500).json({
    status: 'error',
    message: 'Erreur interne du serveur'
  });
}
```

## `backend/src/middlewares/periodLock.middleware.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { AppError } from './error.middleware';

/**
 * Empêche toute modification (création/édition/suppression d'enveloppes ou de transactions)
 * sur une période budgétaire déjà clôturée (`closedAt` défini).
 */
export async function requireOpenPeriod(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const periodId = req.params.periodId;
    if (typeof periodId !== 'string' || !mongoose.Types.ObjectId.isValid(periodId)) {
      return next();
    }

    const period = await BudgetPeriodModel.findById(periodId).select('closedAt').lean();
    if (period?.closedAt) {
      return next(
        new AppError(
          'Ce mois est clôturé (lecture seule). Rouvrez-le pour effectuer des modifications.',
          409,
          'PERIOD_CLOSED'
        )
      );
    }

    next();
  } catch (err) {
    next(err);
  }
}
```

## `backend/src/middlewares/rateLimit.middleware.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { AppError } from './error.middleware';

export interface RateLimiterOptions {
  keyPrefix: string;
  windowMs: number;
  maxRequests: number;
  maxEntries?: number;
  message?: string;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const registeredStores = new Set<Map<string, RateLimitBucket>>();

function resolveClientIdentifier(req: Request): string {
  if (env.NODE_ENV === 'test') {
    const testKey = req.headers['x-test-rate-limit-key'];
    if (typeof testKey === 'string' && testKey.trim().length > 0) {
      return testKey.trim();
    }
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

/**
 * Réinitialise l'ensemble des compteurs de limitation de débit en mémoire (utile en tests).
 */
export function resetAllRateLimiters(): void {
  for (const store of registeredStores) {
    store.clear();
  }
}

/**
 * Crée un middleware Express de limitation de débit en mémoire pour contrer le brute-force.
 */
export function createRateLimiter(options: RateLimiterOptions) {
  const store = new Map<string, RateLimitBucket>();
  registeredStores.add(store);

  const defaultMessage =
    options.message ?? 'Trop de tentatives effectuées. Veuillez patienter avant de réessayer.';
  const maxEntries = Math.max(1, options.maxEntries ?? 10_000);

  return function rateLimitMiddleware(req: Request, res: Response, next: NextFunction): void {
    const now = Date.now();
    const clientKey = resolveClientIdentifier(req);
    const bucketKey = `${options.keyPrefix}:${clientKey}`;

    if (store.size >= Math.min(1000, maxEntries)) {
      for (const [key, value] of store.entries()) {
        if (value.resetAt <= now) {
          store.delete(key);
        }
      }
    }

    const existing = store.get(bucketKey);
    if (!existing || existing.resetAt <= now) {
      if (!existing && store.size >= maxEntries) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) {
          store.delete(oldestKey);
        }
      }
      store.set(bucketKey, {
        count: 1,
        resetAt: now + options.windowMs
      });
      next();
      return;
    }

    if (existing.count >= options.maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSeconds));
      next(new AppError(defaultMessage, 429));
      return;
    }

    existing.count += 1;
    next();
  };
}

export const authRateLimiter = createRateLimiter({
  keyPrefix: 'auth',
  windowMs: env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  maxRequests: env.AUTH_RATE_LIMIT_MAX,
  message: 'Trop de tentatives d’authentification. Réessayez dans quelques minutes.'
});

export const inviteJoinRateLimiter = createRateLimiter({
  keyPrefix: 'invite-join',
  windowMs: env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  maxRequests: env.INVITE_RATE_LIMIT_MAX,
  message: 'Trop de tentatives avec des codes d’invitation. Réessayez plus tard.'
});

export const importRateLimiter = createRateLimiter({
  keyPrefix: 'json-import',
  windowMs: env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  maxRequests: 15,
  message: 'Trop de tentatives d’importation de sauvegarde. Réessayez plus tard.'
});

export const apiRateLimiter = createRateLimiter({
  keyPrefix: 'api-global',
  windowMs: env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  maxRequests: 300,
  message: 'Trop de requêtes effectuées. Veuillez patienter quelques instants.'
});
```

## `backend/src/middlewares/requestLogger.middleware.ts`

```ts
import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger';

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}

/**
 * Attache un identifiant unique `X-Request-Id` à chaque requête HTTP
 * et journalise la fin de requête de manière structurée (silencieux en mode test).
 */
export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction): void {
  const incomingId = req.header('x-request-id')?.trim();
  const requestId =
    incomingId && incomingId.length > 0 && incomingId.length <= 128
      ? incomingId
      : crypto.randomUUID();

  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const startedAt = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    const context = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs
    };

    if (res.statusCode >= 500) {
      logger.error('HTTP request failed', context);
    } else if (res.statusCode >= 400) {
      logger.warn('HTTP request client error', context);
    } else {
      logger.info('HTTP request completed', context);
    }
  });

  next();
}
```

## `backend/src/middlewares/validate.middleware.ts`

```ts
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodTypeAny } from 'zod';
import { AppError } from './error.middleware';

export interface RequestValidationSchemas {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
}

type ValidationTarget = keyof RequestValidationSchemas;

/**
 * Valide `req.body`, `req.params` et `req.query` avec Zod avant d'atteindre le contrôleur.
 */
export function validate(schemas: RequestValidationSchemas): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const errors: Array<{ location: ValidationTarget; path: string; message: string }> = [];

    for (const location of ['body', 'params', 'query'] as const) {
      const schema = schemas[location];
      if (!schema) continue;

      const result = schema.safeParse(req[location]);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({ location, path: issue.path.join('.'), message: issue.message });
        }
      } else if (location === 'query') {
        Object.defineProperty(req, 'query', {
          value: result.data,
          writable: true,
          enumerable: true,
          configurable: true
        });
      } else {
        (req as unknown as Record<ValidationTarget, unknown>)[location] = result.data;
      }
    }

    if (errors.length > 0) {
      next(new AppError('Données de requête invalides', 400, errors));
      return;
    }

    next();
  };
}
```

## `backend/src/models/AssetAccount.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type AssetCategory =
  | 'cash'
  | 'investment'
  | 'real_estate'
  | 'crypto'
  | 'liability';

export interface AssetHistoryPoint {
  date: Date;
  balance: number;
}

export type AssetOperationType = 'add' | 'withdraw' | 'set' | 'transfer_in' | 'transfer_out';
export type AssetCounterpartyType = 'external' | 'asset' | 'savings_goal' | 'budget_period';

export interface AssetOperation {
  _id?: Types.ObjectId;
  date: Date;
  type: AssetOperationType;
  amount: number;
  label: string;
  balanceAfter: number;
  counterpartyType: AssetCounterpartyType;
  counterpartyId?: string;
  counterpartyName?: string;
}

export interface IAssetAccount extends Document {
  budgetId: Types.ObjectId;
  name: string;
  category: AssetCategory;
  icon: string;
  color: string;
  currentBalance: number;
  isCheckingAccount?: boolean;
  history: AssetHistoryPoint[];
  operations: AssetOperation[];
  createdAt: Date;
  updatedAt: Date;
}

const assetAccountSchema = new Schema<IAssetAccount>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      enum: ['cash', 'investment', 'real_estate', 'crypto', 'liability'],
      required: true,
      default: 'cash',
    },
    icon: {
      type: String,
      default: '🏦',
      trim: true,
    },
    color: {
      type: String,
      default: '#3B82F6',
      trim: true,
    },
    currentBalance: {
      type: Number,
      required: true,
      default: 0,
    },
    isCheckingAccount: {
      type: Boolean,
      default: false,
    },
    history: [
      {
        date: { type: Date, required: true },
        balance: { type: Number, required: true },
      },
    ],
    operations: [
      {
        date: { type: Date, required: true },
        type: {
          type: String,
          enum: ['add', 'withdraw', 'set', 'transfer_in', 'transfer_out'],
          required: true,
        },
        amount: { type: Number, required: true },
        label: { type: String, required: true, trim: true, maxlength: 120 },
        balanceAfter: { type: Number, required: true },
        counterpartyType: {
          type: String,
          enum: ['external', 'asset', 'savings_goal', 'budget_period'],
          default: 'external',
        },
        counterpartyId: { type: String },
        counterpartyName: { type: String },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const AssetAccountModel = mongoose.model<IAssetAccount>(
  'AssetAccount',
  assetAccountSchema
);
```

## `backend/src/models/Budget.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type BudgetType = 'personal' | 'shared';
export type ContributionMode = 'equal_50_50' | 'income_prorata' | 'custom';
export type BudgetMemberRole = 'owner' | 'editor' | 'viewer';
export type AllocationTargetPreset = 'classic' | 'tight' | 'saver' | 'custom';

export interface IAllocationTarget {
  preset: AllocationTargetPreset;
  fixedPct: number;
  variablePct: number;
  savingsPct: number;
}

export const DEFAULT_ALLOCATION_TARGET: IAllocationTarget = {
  preset: 'classic',
  fixedPct: 50,
  variablePct: 30,
  savingsPct: 20
};

export interface IBudgetMember {
  userId: Types.ObjectId;
  role: BudgetMemberRole;
  color: string;
  declaredMonthlyIncome: number;
  joinedAt: Date;
}

export interface IQuickTemplate {
  _id: mongoose.Types.ObjectId;
  label: string;
  envelopeName: string;
  defaultAmount?: number;
  order: number;
}

export interface IBudget extends Document {
  name: string;
  type: BudgetType;
  ownerId: Types.ObjectId;
  contributionMode: ContributionMode;
  members: IBudgetMember[];
  inviteCode?: string;
  inviteExpiresAt?: Date;
  budgetStartDay: number;
  allocationTarget?: IAllocationTarget;
  quickTemplates: IQuickTemplate[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetMemberProfileInfo {
  displayName?: string;
  avatarEmoji?: string;
  email?: string;
}

export interface BudgetMemberResponse {
  userId: string;
  role: BudgetMemberRole;
  color: string;
  declaredMonthlyIncome: number;
  joinedAt: string;
  displayName?: string;
  avatarEmoji?: string;
  email?: string;
}

export interface BudgetResponse {
  id: string;
  name: string;
  type: BudgetType;
  ownerId: string;
  contributionMode: ContributionMode;
  members: BudgetMemberResponse[];
  inviteCode?: string;
  inviteExpiresAt?: string;
  budgetStartDay: number;
  allocationTarget: IAllocationTarget;
  quickTemplates: Array<{
    id: string;
    label: string;
    envelopeName: string;
    defaultAmount?: number;
    order: number;
  }>;
  createdAt: string;
  updatedAt: string;
}

const budgetMemberSchema = new Schema<IBudgetMember>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      enum: ['owner', 'editor', 'viewer'],
      default: 'editor'
    },
    color: {
      type: String,
      default: '#7C3AED'
    },
    declaredMonthlyIncome: {
      type: Number,
      min: 0,
      default: 0
    },
    joinedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const budgetSchema = new Schema<IBudget>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ['personal', 'shared'],
      default: 'personal'
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    contributionMode: {
      type: String,
      enum: ['equal_50_50', 'income_prorata', 'custom'],
      default: 'equal_50_50'
    },
    members: {
      type: [budgetMemberSchema],
      default: []
    },
    inviteCode: {
      type: String
    },
    quickTemplates: {
      type: [
        new Schema<IQuickTemplate>(
          {
            label: { type: String, required: true, trim: true },
            envelopeName: { type: String, required: true, trim: true },
            defaultAmount: { type: Number, min: 0 },
            order: { type: Number, default: 0 }
          },
          { _id: true }
        )
      ],
      default: []
    },
    inviteExpiresAt: {
      type: Date
    },
    budgetStartDay: {
      type: Number,
      min: 1,
      max: 31,
      default: 1
    },
    allocationTarget: {
      type: new Schema<IAllocationTarget>(
        {
          preset: {
            type: String,
            enum: ['classic', 'tight', 'saver', 'custom'],
            default: 'classic'
          },
          fixedPct: { type: Number, min: 0, max: 100, default: 50 },
          variablePct: { type: Number, min: 0, max: 100, default: 30 },
          savingsPct: { type: Number, min: 0, max: 100, default: 20 }
        },
        { _id: false }
      ),
      default: () => ({ ...DEFAULT_ALLOCATION_TARGET })
    }
  },
  {
    timestamps: true
  }
);

budgetSchema.index({ ownerId: 1 });
budgetSchema.index({ 'members.userId': 1 });
budgetSchema.index({ inviteCode: 1 }, { unique: true, sparse: true });

/**
 * Sérialise un espace budgétaire Mongoose en objet JSON consommable par le frontend.
 */
export function toBudgetResponse(
  budget: IBudget,
  userProfiles?: Map<string, BudgetMemberProfileInfo>
): BudgetResponse {
  return {
    id: budget._id.toString(),
    name: budget.name,
    type: budget.type,
    ownerId: budget.ownerId.toString(),
    contributionMode: budget.contributionMode,
    members: budget.members.map((member) => {
      const uid = member.userId.toString();
      const profile = userProfiles?.get(uid);
      return {
        userId: uid,
        role: member.role,
        color: member.color,
        declaredMonthlyIncome: member.declaredMonthlyIncome,
        joinedAt: member.joinedAt.toISOString(),
        ...(profile?.displayName ? { displayName: profile.displayName } : {}),
        ...(profile?.avatarEmoji ? { avatarEmoji: profile.avatarEmoji } : {}),
        ...(profile?.email ? { email: profile.email } : {})
      };
    }),
    ...(budget.inviteCode ? { inviteCode: budget.inviteCode } : {}),
    ...(budget.inviteExpiresAt ? { inviteExpiresAt: budget.inviteExpiresAt.toISOString() } : {}),
    budgetStartDay: budget.budgetStartDay,
    allocationTarget: budget.allocationTarget
      ? {
          preset: budget.allocationTarget.preset ?? 'classic',
          fixedPct: budget.allocationTarget.fixedPct ?? 50,
          variablePct: budget.allocationTarget.variablePct ?? 30,
          savingsPct: budget.allocationTarget.savingsPct ?? 20
        }
      : { ...DEFAULT_ALLOCATION_TARGET },
    quickTemplates: (budget.quickTemplates ?? []).map((tpl) => ({
      id: tpl._id.toString(),
      label: tpl.label,
      envelopeName: tpl.envelopeName,
      ...(tpl.defaultAmount !== undefined ? { defaultAmount: tpl.defaultAmount } : {}),
      order: tpl.order
    })),
    createdAt: budget.createdAt.toISOString(),
    updatedAt: budget.updatedAt.toISOString()
  };
}

export const BudgetModel = mongoose.model<IBudget>('Budget', budgetSchema);
```

## `backend/src/models/BudgetActivity.model.ts`

```ts
import mongoose, { Schema, type Document, type Types } from 'mongoose';

export type BudgetActivityActionType =
  | 'transaction_added'
  | 'transaction_updated'
  | 'transaction_deleted'
  | 'envelope_created'
  | 'envelope_updated'
  | 'envelope_paid_toggled'
  | 'envelope_rebalanced'
  | 'goal_contributed'
  | 'member_joined'
  | 'other';

export interface BudgetActivityMetadata {
  amount?: number;
  label?: string;
  envelopeName?: string;
  envelopeEmoji?: string;
  targetEnvelopeName?: string;
  isPaid?: boolean;
}

export interface IBudgetActivity extends Document {
  _id: Types.ObjectId;
  budgetId: Types.ObjectId;
  actorUserId: Types.ObjectId;
  actorName: string;
  actionType: BudgetActivityActionType;
  summary: string;
  metadata?: BudgetActivityMetadata;
  createdAt: Date;
}

export interface BudgetActivityResponse {
  id: string;
  budgetId: string;
  actorUserId: string;
  actorName: string;
  actionType: BudgetActivityActionType;
  summary: string;
  metadata?: BudgetActivityMetadata;
  createdAt: string;
}

const NINETY_DAYS_SECONDS = 90 * 24 * 60 * 60;

const budgetActivitySchema = new Schema<IBudgetActivity>(
  {
    budgetId: { type: Schema.Types.ObjectId, ref: 'Budget', required: true },
    actorUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    actorName: { type: String, required: true, trim: true, maxlength: 80 },
    actionType: {
      type: String,
      enum: [
        'transaction_added',
        'transaction_updated',
        'transaction_deleted',
        'envelope_created',
        'envelope_updated',
        'envelope_paid_toggled',
        'envelope_rebalanced',
        'goal_contributed',
        'member_joined',
        'other'
      ],
      default: 'other'
    },
    summary: { type: String, required: true, trim: true, maxlength: 240 },
    metadata: {
      type: Schema.Types.Mixed,
      default: undefined
    },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

budgetActivitySchema.index({ budgetId: 1, createdAt: -1 });
budgetActivitySchema.index({ createdAt: 1 }, { expireAfterSeconds: NINETY_DAYS_SECONDS });

export const BudgetActivityModel = mongoose.model<IBudgetActivity>(
  'BudgetActivity',
  budgetActivitySchema
);

export type BudgetActivityLean = Pick<
  IBudgetActivity,
  '_id' | 'budgetId' | 'actorUserId' | 'actorName' | 'actionType' | 'summary' | 'metadata' | 'createdAt'
>;

export function toBudgetActivityResponse(doc: BudgetActivityLean): BudgetActivityResponse {
  return {
    id: doc._id.toString(),
    budgetId: doc.budgetId.toString(),
    actorUserId: doc.actorUserId.toString(),
    actorName: doc.actorName,
    actionType: doc.actionType,
    summary: doc.summary,
    ...(doc.metadata ? { metadata: doc.metadata } : {}),
    createdAt: doc.createdAt.toISOString()
  };
}
```

## `backend/src/models/BudgetPeriod.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export interface IBudgetPeriodSummary {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
  remainingToLive: number;
}

export interface IBudgetPeriod extends Document {
  budgetId: Types.ObjectId;
  year: number;
  month: number;
  label: string;
  startDate: Date;
  endDate: Date;
  closedAt?: Date;
  summary: IBudgetPeriodSummary;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetPeriodResponse {
  id: string;
  budgetId: string;
  year: number;
  month: number;
  label: string;
  startDate: string;
  endDate: string;
  closedAt?: string;
  summary: IBudgetPeriodSummary;
  createdAt: string;
  updatedAt: string;
}

const summarySchema = new Schema<IBudgetPeriodSummary>(
  {
    plannedIncome: { type: Number, default: 0 },
    plannedFixedCharges: { type: Number, default: 0 },
    plannedEnvelopes: { type: Number, default: 0 },
    plannedSavings: { type: Number, default: 0 },
    spentVariables: { type: Number, default: 0 },
    remainingToAllocate: { type: Number, default: 0 },
    remainingToLive: { type: Number, default: 0 }
  },
  { _id: false }
);

const budgetPeriodSchema = new Schema<IBudgetPeriod>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true
    },
    year: {
      type: Number,
      required: true,
      min: 2000,
      max: 2100
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    label: {
      type: String,
      required: true,
      trim: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    closedAt: {
      type: Date
    },
    summary: {
      type: summarySchema,
      default: () => ({
        plannedIncome: 0,
        plannedFixedCharges: 0,
        plannedEnvelopes: 0,
        plannedSavings: 0,
        spentVariables: 0,
        remainingToAllocate: 0,
        remainingToLive: 0
      })
    }
  },
  {
    timestamps: true
  }
);

budgetPeriodSchema.index({ budgetId: 1, year: 1, month: 1 }, { unique: true });
budgetPeriodSchema.index({ budgetId: 1, startDate: -1 });

/**
 * Sérialise une période budgétaire Mongoose pour la réponse JSON de l'API.
 */
export function toBudgetPeriodResponse(period: IBudgetPeriod): BudgetPeriodResponse {
  return {
    id: period._id.toString(),
    budgetId: period.budgetId.toString(),
    year: period.year,
    month: period.month,
    label: period.label,
    startDate: period.startDate.toISOString(),
    endDate: period.endDate.toISOString(),
    ...(period.closedAt ? { closedAt: period.closedAt.toISOString() } : {}),
    summary: {
      plannedIncome: period.summary.plannedIncome,
      plannedFixedCharges: period.summary.plannedFixedCharges,
      plannedEnvelopes: period.summary.plannedEnvelopes,
      plannedSavings: period.summary.plannedSavings,
      spentVariables: period.summary.spentVariables,
      remainingToAllocate: period.summary.remainingToAllocate,
      remainingToLive: period.summary.remainingToLive
    },
    createdAt: period.createdAt.toISOString(),
    updatedAt: period.updatedAt.toISOString()
  };
}

export const BudgetPeriodModel = mongoose.model<IBudgetPeriod>('BudgetPeriod', budgetPeriodSchema);
```

## `backend/src/models/BudgetTemplate.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';
import type { RolloverMode } from './Envelope.model';

export type TemplateItemPillar = 'variable_envelope' | 'savings';

export interface IBudgetTemplateItem {
  pillar: TemplateItemPillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: Types.ObjectId;
  rolloverEnabled?: boolean;
  rolloverMode?: RolloverMode;
  order: number;
}

export interface IBudgetTemplate extends Document {
  budgetId: Types.ObjectId;
  name: string;
  icon: string;
  color: string;
  description?: string;
  items: IBudgetTemplateItem[];
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetTemplateItemResponse {
  pillar: TemplateItemPillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: string;
  rolloverEnabled?: boolean;
  rolloverMode?: RolloverMode;
  order: number;
}

export interface BudgetTemplateResponse {
  id: string;
  budgetId: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  items: BudgetTemplateItemResponse[];
  totalVariableAmount: number;
  totalSavingsAmount: number;
  totalAllocatedAmount: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

const budgetTemplateItemSchema = new Schema<IBudgetTemplateItem>(
  {
    pillar: {
      type: String,
      enum: ['variable_envelope', 'savings'],
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    icon: {
      type: String,
      default: '💡',
      trim: true,
      maxlength: 16
    },
    color: {
      type: String,
      default: '#38BDF8',
      trim: true,
      maxlength: 32
    },
    allocatedAmount: {
      type: Number,
      required: true,
      min: 0
    },
    linkedGoalId: {
      type: Schema.Types.ObjectId,
      ref: 'SavingsGoal'
    },
    rolloverEnabled: {
      type: Boolean,
      default: false
    },
    rolloverMode: {
      type: String,
      enum: ['positive_only', 'both'],
      default: 'positive_only'
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { _id: false }
);

const budgetTemplateSchema = new Schema<IBudgetTemplate>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },
    icon: {
      type: String,
      default: '🎭',
      trim: true,
      maxlength: 16
    },
    color: {
      type: String,
      default: '#7C3AED',
      trim: true,
      maxlength: 32
    },
    description: {
      type: String,
      trim: true,
      maxlength: 160
    },
    items: {
      type: [budgetTemplateItemSchema],
      default: []
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

budgetTemplateSchema.index({ budgetId: 1, name: 1 });

export const BudgetTemplateModel = mongoose.model<IBudgetTemplate>(
  'BudgetTemplate',
  budgetTemplateSchema
);

function roundCurrency(val: number): number {
  return Math.round(val * 100) / 100;
}

export function toBudgetTemplateResponse(doc: IBudgetTemplate): BudgetTemplateResponse {
  const items: BudgetTemplateItemResponse[] = (doc.items ?? []).map((item, idx) => ({
    pillar: item.pillar,
    name: item.name,
    icon: item.icon,
    color: item.color,
    allocatedAmount: item.allocatedAmount,
    ...(item.linkedGoalId ? { linkedGoalId: item.linkedGoalId.toString() } : {}),
    ...(item.rolloverEnabled !== undefined ? { rolloverEnabled: item.rolloverEnabled } : {}),
    ...(item.rolloverMode ? { rolloverMode: item.rolloverMode } : {}),
    order: item.order ?? idx
  }));

  const totalVariableAmount = roundCurrency(
    items
      .filter((i) => i.pillar === 'variable_envelope')
      .reduce((acc, i) => acc + i.allocatedAmount, 0)
  );
  const totalSavingsAmount = roundCurrency(
    items
      .filter((i) => i.pillar === 'savings')
      .reduce((acc, i) => acc + i.allocatedAmount, 0)
  );

  return {
    id: doc._id.toString(),
    budgetId: doc.budgetId.toString(),
    name: doc.name,
    icon: doc.icon,
    color: doc.color,
    ...(doc.description ? { description: doc.description } : {}),
    items,
    totalVariableAmount,
    totalSavingsAmount,
    totalAllocatedAmount: roundCurrency(totalVariableAmount + totalSavingsAmount),
    createdBy: doc.createdBy.toString(),
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString()
  };
}
```

## `backend/src/models/Envelope.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type EnvelopePillar = 'income' | 'fixed_charge' | 'variable_envelope' | 'savings';
export type RolloverMode = 'positive_only' | 'both';
export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface IEnvelope extends Document {
  budgetId: Types.ObjectId;
  budgetPeriodId: Types.ObjectId;
  pillar: EnvelopePillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled: boolean;
  rolloverMode: RolloverMode;
  rolloverAmount: number;
  previousEnvelopeId?: Types.ObjectId;
  date: Date;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  recurrenceEndDate?: Date;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: Types.ObjectId;
  linkedGoalId?: Types.ObjectId;
  order: number;
  lastDueAlertSentAt?: Date;
  lastThresholdAlertLevel?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface EnvelopeResponse {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  pillar: EnvelopePillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled: boolean;
  rolloverMode: RolloverMode;
  rolloverAmount: number;
  previousEnvelopeId?: string;
  date: string;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  recurrenceEndDate?: string;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: string;
  linkedGoalId?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

const envelopeSchema = new Schema<IEnvelope>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true
    },
    budgetPeriodId: {
      type: Schema.Types.ObjectId,
      ref: 'BudgetPeriod',
      required: true
    },
    pillar: {
      type: String,
      enum: ['income', 'fixed_charge', 'variable_envelope', 'savings'],
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    icon: {
      type: String,
      default: '💡',
      trim: true
    },
    color: {
      type: String,
      default: '#38BDF8',
      trim: true
    },
    allocatedAmount: {
      type: Number,
      required: true,
      min: 0
    },
    spentOrPaidAmount: {
      type: Number,
      default: 0
    },
    rolloverEnabled: {
      type: Boolean,
      default: false
    },
    rolloverMode: {
      type: String,
      enum: ['positive_only', 'both'],
      default: 'positive_only'
    },
    rolloverAmount: {
      type: Number,
      default: 0
    },
    previousEnvelopeId: {
      type: Schema.Types.ObjectId,
      ref: 'Envelope'
    },
    date: {
      type: Date,
      default: Date.now
    },
    isRecurring: {
      type: Boolean,
      default: false
    },
    isSubscription: {
      type: Boolean,
      default: false
    },
    recurrenceFrequency: {
      type: String,
      enum: ['monthly', 'quarterly', 'semiannual', 'yearly'],
      default: 'monthly'
    },
    recurrenceEndDate: {
      type: Date
    },
    recurrenceRemainingCount: {
      type: Number,
      min: 1
    },
    isPaid: {
      type: Boolean,
      default: false
    },
    memberId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    linkedGoalId: {
      type: Schema.Types.ObjectId,
      ref: 'SavingsGoal'
    },
    order: {
      type: Number,
      default: 0
    },
    lastDueAlertSentAt: {
      type: Date,
      required: false
    },
    lastThresholdAlertLevel: {
      type: Number,
      required: false
    }
  },
  {
    timestamps: true
  }
);

envelopeSchema.index({ budgetPeriodId: 1, pillar: 1, order: 1 });
envelopeSchema.index({ budgetId: 1, date: -1 });
envelopeSchema.index({ budgetId: 1, pillar: 1, linkedGoalId: 1 });
envelopeSchema.index({ previousEnvelopeId: 1 }, { sparse: true });

/**
 * Sérialise une enveloppe ou ligne budgétaire Mongoose pour la réponse JSON de l'API.
 */
export function toEnvelopeResponse(envelope: IEnvelope): EnvelopeResponse {
  return {
    id: envelope._id.toString(),
    budgetId: envelope.budgetId.toString(),
    budgetPeriodId: envelope.budgetPeriodId.toString(),
    pillar: envelope.pillar,
    name: envelope.name,
    icon: envelope.icon,
    color: envelope.color,
    allocatedAmount: envelope.allocatedAmount,
    spentOrPaidAmount: envelope.spentOrPaidAmount,
    rolloverEnabled: envelope.rolloverEnabled ?? false,
    rolloverMode: envelope.rolloverMode ?? 'positive_only',
    rolloverAmount: envelope.rolloverAmount ?? 0,
    ...(envelope.previousEnvelopeId
      ? { previousEnvelopeId: envelope.previousEnvelopeId.toString() }
      : {}),
    date: envelope.date.toISOString(),
    isRecurring: envelope.isRecurring,
    isSubscription: envelope.isSubscription ?? false,
    recurrenceFrequency: envelope.recurrenceFrequency ?? 'monthly',
    ...(envelope.recurrenceEndDate
      ? { recurrenceEndDate: envelope.recurrenceEndDate.toISOString() }
      : {}),
    ...(typeof envelope.recurrenceRemainingCount === 'number'
      ? { recurrenceRemainingCount: envelope.recurrenceRemainingCount }
      : {}),
    isPaid: envelope.isPaid,
    ...(envelope.memberId ? { memberId: envelope.memberId.toString() } : {}),
    ...(envelope.linkedGoalId ? { linkedGoalId: envelope.linkedGoalId.toString() } : {}),
    order: envelope.order,
    createdAt: envelope.createdAt.toISOString(),
    updatedAt: envelope.updatedAt.toISOString()
  };
}

export const EnvelopeModel = mongoose.model<IEnvelope>('Envelope', envelopeSchema);
```

## `backend/src/models/PayeeRule.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type PayeeMatchType = 'contains' | 'starts_with' | 'exact';
export type PayeeRuleTransactionType = 'all' | 'expense' | 'income';
export type PayeeAmountCondition = 'any' | 'exact' | 'min' | 'max' | 'between';

export interface IPayeeRule extends Document {
  budgetId: Types.ObjectId;
  pattern: string;
  matchType: PayeeMatchType;
  transactionType: PayeeRuleTransactionType;
  amountCondition: PayeeAmountCondition;
  amountMin?: number;
  amountMax?: number;
  targetEnvelopeName?: string;
  renameLabel?: string;
  addTags: string[];
  autoExcludeFromImport: boolean;
  isActive: boolean;
  order: number;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface PayeeRuleResponse {
  id: string;
  budgetId: string;
  pattern: string;
  matchType: PayeeMatchType;
  transactionType: PayeeRuleTransactionType;
  amountCondition: PayeeAmountCondition;
  amountMin?: number;
  amountMax?: number;
  targetEnvelopeName?: string;
  renameLabel?: string;
  addTags: string[];
  autoExcludeFromImport: boolean;
  isActive: boolean;
  order: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

const payeeRuleSchema = new Schema<IPayeeRule>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true,
      index: true
    },
    pattern: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80
    },
    matchType: {
      type: String,
      enum: ['contains', 'starts_with', 'exact'],
      default: 'contains'
    },
    transactionType: {
      type: String,
      enum: ['all', 'expense', 'income'],
      default: 'all'
    },
    amountCondition: {
      type: String,
      enum: ['any', 'exact', 'min', 'max', 'between'],
      default: 'any'
    },
    amountMin: {
      type: Number,
      min: 0
    },
    amountMax: {
      type: Number,
      min: 0
    },
    targetEnvelopeName: {
      type: String,
      trim: true,
      maxlength: 120
    },
    renameLabel: {
      type: String,
      trim: true,
      maxlength: 80
    },
    addTags: {
      type: [String],
      default: []
    },
    autoExcludeFromImport: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    },
    order: {
      type: Number,
      default: 0
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

payeeRuleSchema.index({ budgetId: 1, order: 1 });

export const PayeeRuleModel = mongoose.model<IPayeeRule>('PayeeRule', payeeRuleSchema);

export function toPayeeRuleResponse(doc: IPayeeRule): PayeeRuleResponse {
  return {
    id: doc._id.toString(),
    budgetId: doc.budgetId.toString(),
    pattern: doc.pattern ?? '',
    matchType: doc.matchType,
    transactionType: doc.transactionType,
    amountCondition: doc.amountCondition ?? 'any',
    ...(doc.amountMin !== undefined ? { amountMin: doc.amountMin } : {}),
    ...(doc.amountMax !== undefined ? { amountMax: doc.amountMax } : {}),
    ...(doc.targetEnvelopeName ? { targetEnvelopeName: doc.targetEnvelopeName } : {}),
    ...(doc.renameLabel ? { renameLabel: doc.renameLabel } : {}),
    addTags: doc.addTags ?? [],
    autoExcludeFromImport: Boolean(doc.autoExcludeFromImport),
    isActive: Boolean(doc.isActive),
    order: doc.order ?? 0,
    createdBy: doc.createdBy.toString(),
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString()
  };
}
```

## `backend/src/models/PushSubscription.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export interface IPushSubscription extends Document {
  userId: Types.ObjectId;
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const pushSubscriptionSchema = new Schema<IPushSubscription>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    endpoint: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    keys: {
      p256dh: { type: String, required: true },
      auth: { type: String, required: true },
    },
    userAgent: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const PushSubscriptionModel = mongoose.model<IPushSubscription>(
  'PushSubscription',
  pushSubscriptionSchema
);
```

## `backend/src/models/SavingsGoal.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export interface ISavingsWithdrawal {
  _id: Types.ObjectId;
  amount: number;
  label: string;
  date: Date;
  memberId?: Types.ObjectId;
  notes?: string;
  createdAt?: Date;
}

export interface SavingsWithdrawalResponse {
  id: string;
  amount: number;
  label: string;
  date: string;
  memberId?: string;
  notes?: string;
  createdAt?: string;
}

export interface ISavingsGoal extends Document {
  budgetId: Types.ObjectId;
  name: string;
  icon: string;
  color: string;
  targetAmount: number;
  initialAmount: number;
  currentAmount: number;
  deadline?: Date;
  assetAccountId?: Types.ObjectId;
  withdrawals: ISavingsWithdrawal[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingsGoalResponse {
  id: string;
  budgetId: string;
  name: string;
  icon: string;
  color: string;
  targetAmount: number;
  initialAmount: number;
  currentAmount: number;
  deadline?: string;
  assetAccountId?: string;
  withdrawals: SavingsWithdrawalResponse[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

const savingsWithdrawalSchema = new Schema<ISavingsWithdrawal>(
  {
    amount: {
      type: Number,
      required: true,
      min: 0.01
    },
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    date: {
      type: Date,
      default: Date.now
    },
    memberId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 300
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const savingsGoalSchema = new Schema<ISavingsGoal>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    icon: {
      type: String,
      default: '🐷',
      trim: true
    },
    color: {
      type: String,
      default: '#16A34A',
      trim: true
    },
    targetAmount: {
      type: Number,
      required: true,
      min: 0
    },
    initialAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    deadline: {
      type: Date
    },
    assetAccountId: {
      type: Schema.Types.ObjectId,
      ref: 'AssetAccount'
    },
    withdrawals: {
      type: [savingsWithdrawalSchema],
      default: []
    },
    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

savingsGoalSchema.index({ budgetId: 1, order: 1, createdAt: 1 });

/**
 * Sérialise un objectif d'épargne Mongoose pour la réponse JSON de l'API.
 */
export function toSavingsGoalResponse(goal: ISavingsGoal): SavingsGoalResponse {
  const sortedWithdrawals = [...(goal.withdrawals ?? [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return {
    id: goal._id.toString(),
    budgetId: goal.budgetId.toString(),
    name: goal.name,
    icon: goal.icon,
    color: goal.color,
    targetAmount: goal.targetAmount,
    initialAmount: goal.initialAmount ?? 0,
    currentAmount: goal.currentAmount,
    ...(goal.deadline ? { deadline: goal.deadline.toISOString() } : {}),
    ...(goal.assetAccountId ? { assetAccountId: String(goal.assetAccountId) } : {}),
    withdrawals: sortedWithdrawals.map((item) => ({
      id: item._id.toString(),
      amount: item.amount,
      label: item.label,
      date: new Date(item.date).toISOString(),
      ...(item.memberId ? { memberId: item.memberId.toString() } : {}),
      ...(item.notes ? { notes: item.notes } : {}),
      ...(item.createdAt ? { createdAt: new Date(item.createdAt).toISOString() } : {})
    })),
    order: goal.order,
    createdAt: goal.createdAt.toISOString(),
    updatedAt: goal.updatedAt.toISOString()
  };
}

export const SavingsGoalModel = mongoose.model<ISavingsGoal>('SavingsGoal', savingsGoalSchema);
```

## `backend/src/models/Transaction.model.ts`

```ts
import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type TransactionType = 'expense' | 'income' | 'transfer';
export type ReimbursementStatus = 'none' | 'expected' | 'partial' | 'reimbursed';

export interface ITransaction extends Document {
  budgetId: Types.ObjectId;
  budgetPeriodId: Types.ObjectId;
  envelopeId: Types.ObjectId;
  authorId: Types.ObjectId;
  paidByUserId: Types.ObjectId;
  type: TransactionType;
  amount: number;
  label: string;
  date: Date;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  isAnomalyDismissed?: boolean;
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursedAmount?: number;
  reimbursementFrom?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionResponse {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  envelopeId: string;
  authorId: string;
  paidByUserId: string;
  type: TransactionType;
  amount: number;
  label: string;
  date: string;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursedAmount?: number;
  reimbursementFrom?: string;
  createdAt: string;
  updatedAt: string;
}

const transactionSchema = new Schema<ITransaction>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true
    },
    budgetPeriodId: {
      type: Schema.Types.ObjectId,
      ref: 'BudgetPeriod',
      required: true
    },
    envelopeId: {
      type: Schema.Types.ObjectId,
      ref: 'Envelope',
      required: true
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    paidByUserId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    type: {
      type: String,
      enum: ['expense', 'income', 'transfer'],
      default: 'expense'
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01
    },
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    date: {
      type: Date,
      default: Date.now
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 300
    },
    tags: {
      type: [String],
      default: []
    },
    splitGroupId: {
      type: String
    },
    isAnomalyDismissed: {
      type: Boolean,
      default: false
    },
    reimbursementStatus: {
      type: String,
      enum: ['none', 'expected', 'partial', 'reimbursed'],
      default: 'none'
    },
    reimbursementExpectedAmount: {
      type: Number,
      min: 0
    },
    reimbursedAmount: {
      type: Number,
      min: 0,
      default: 0
    },
    reimbursementFrom: {
      type: String,
      trim: true,
      maxlength: 80
    }
  },
  {
    timestamps: true
  }
);

transactionSchema.index({ budgetPeriodId: 1, date: -1 });
transactionSchema.index({ envelopeId: 1, date: -1 });
transactionSchema.index({ budgetId: 1, date: -1 });
transactionSchema.index({ budgetId: 1, tags: 1 });
transactionSchema.index({ splitGroupId: 1 }, { sparse: true });
transactionSchema.index(
  { budgetId: 1, reimbursementStatus: 1 },
  { partialFilterExpression: { reimbursementStatus: { $in: ['expected', 'partial', 'reimbursed'] } } }
);

/**
 * Sérialise une transaction Mongoose pour la réponse JSON de l'API.
 */
export function toTransactionResponse(transaction: ITransaction): TransactionResponse {
  return {
    id: transaction._id.toString(),
    budgetId: transaction.budgetId.toString(),
    budgetPeriodId: transaction.budgetPeriodId.toString(),
    envelopeId: transaction.envelopeId.toString(),
    authorId: transaction.authorId.toString(),
    paidByUserId: transaction.paidByUserId.toString(),
    type: transaction.type,
    amount: transaction.amount,
    label: transaction.label,
    date: transaction.date.toISOString(),
    ...(transaction.notes ? { notes: transaction.notes } : {}),
    ...(transaction.tags && transaction.tags.length > 0 ? { tags: transaction.tags } : {}),
    ...(transaction.splitGroupId ? { splitGroupId: transaction.splitGroupId } : {}),
    ...(transaction.reimbursementStatus && transaction.reimbursementStatus !== 'none'
      ? {
          reimbursementStatus: transaction.reimbursementStatus,
          reimbursementExpectedAmount: transaction.reimbursementExpectedAmount ?? transaction.amount,
          reimbursedAmount: transaction.reimbursedAmount ?? 0,
          ...(transaction.reimbursementFrom ? { reimbursementFrom: transaction.reimbursementFrom } : {})
        }
      : {}),
    createdAt: transaction.createdAt.toISOString(),
    updatedAt: transaction.updatedAt.toISOString()
  };
}

export const TransactionModel = mongoose.model<ITransaction>('Transaction', transactionSchema);
```

## `backend/src/models/User.model.ts`

```ts
import mongoose, { type Document, Schema } from 'mongoose';

export type CurrencyCode = 'EUR';
export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'fr' | 'en';
export type DefaultTabId = 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
export type BudgetViewMode = 'essential' | 'advanced';

export const DASHBOARD_WIDGET_IDS = [
  'cash_flow',
  'daily_budget',
  'allocation_donut',
  'zero_based_banner',
  'serenity_score',
  'envelope_breakdown',
  'envelope_recalibration',
  'envelopes_at_risk',
  'pace_projection',
  'trends',
  'anomalies',
  'tags',
  'member_breakdown',
  'shared_activity',
  'weekly_digest',
  'habit_milestones',
  'checking_account',
  'reimbursements',
  'export_actions'
] as const;

export type DashboardWidgetId = (typeof DASHBOARD_WIDGET_IDS)[number];

export const DASHBOARD_SUB_VIEW_IDS = ['calendrier', 'patrimoine'] as const;
export type DashboardSubViewId = (typeof DASHBOARD_SUB_VIEW_IDS)[number];

export const BUDGET_SUB_VIEW_IDS = ['aujourdhui', 'synthese', 'calendrier', 'patrimoine'] as const;
export type BudgetSubViewId = (typeof BUDGET_SUB_VIEW_IDS)[number];

export interface IDashboardLayout {
  order?: DashboardWidgetId[];
  hidden?: DashboardWidgetId[];
  hiddenSubViews?: DashboardSubViewId[];
}

export interface IUserPreferences {
  currency: CurrencyCode;
  budgetStartDay: number;
  theme: ThemeMode;
  defaultTab?: DefaultTabId;
  budgetViewMode?: BudgetViewMode;
  dashboardLayout?: IDashboardLayout;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: LanguageCode;
}

export interface NotificationPreferences {
  dailyReminderEnabled: boolean;
  dailyReminderHour: string;
  upcomingDueAlertEnabled: boolean;
  envelopeThresholdAlertEnabled: boolean;
  envelopeThresholdPercent?: number;
  sharedActivityAlertEnabled?: boolean;
  weeklyDigestEnabled?: boolean;
  weeklyDigestDay?: number;
  weeklyDigestHour?: string;
}

export interface IWebAuthnCredential {
  credentialId: string;
  publicKey: string;
  counter: number;
  transports?: string[];
}

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  notificationPreferences?: NotificationPreferences;
  recoveryKeyHash?: string;
  recoveryKeyHint?: string;
  resetEmailCodeHash?: string;
  resetEmailCodeExpiresAt?: Date;
  resetEmailCodeAttempts: number;
  webauthnCredentials: IWebAuthnCredential[];
  webauthnChallenge?: string;
  webauthnChallengeExpiresAt?: Date;
  tokenVersion: number;
  displayName: string;
  avatarEmoji: string;
  hasCompletedOnboarding: boolean;
  preferences: IUserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserResponse {
  id: string;
  email: string;
  displayName: string;
  avatarEmoji: string;
  recoveryKeyHint?: string;
  hasBiometrics: boolean;
  hasCompletedOnboarding: boolean;
  preferences: IUserPreferences;
  notificationPreferences?: NotificationPreferences;
  createdAt: string;
  updatedAt: string;
}

const userPreferencesSchema = new Schema<IUserPreferences>(
  {
    currency: {
      type: String,
      enum: ['EUR'],
      default: 'EUR'
    },
    budgetStartDay: {
      type: Number,
      min: 1,
      max: 31,
      default: 1
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    defaultTab: {
      type: String,
      enum: ['revenus', 'depenses', 'enveloppes', 'epargne', 'budget'],
      default: 'depenses'
    },
    budgetViewMode: {
      type: String,
      enum: ['essential', 'advanced'],
      default: 'essential'
    },
    dashboardLayout: {
      type: new Schema<IDashboardLayout>(
        {
          order: {
            type: [String],
            enum: DASHBOARD_WIDGET_IDS,
            default: undefined
          },
          hidden: {
            type: [String],
            enum: DASHBOARD_WIDGET_IDS,
            default: undefined
          },
          hiddenSubViews: {
            type: [String],
            enum: DASHBOARD_SUB_VIEW_IDS,
            default: undefined
          }
        },
        { _id: false }
      ),
      default: undefined
    },
    pinnedEnvelopeNames: {
      type: [String],
      default: undefined
    },
    defaultBudgetSubView: {
      type: String,
      enum: BUDGET_SUB_VIEW_IDS,
      default: 'aujourdhui'
    },
    language: {
      type: String,
      enum: ['fr', 'en'],
      default: 'fr'
    }
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    recoveryKeyHash: {
      type: String
    },
    recoveryKeyHint: {
      type: String,
      trim: true
    },
    resetEmailCodeHash: {
      type: String
    },
    resetEmailCodeExpiresAt: {
      type: Date
    },
    resetEmailCodeAttempts: {
      type: Number,
      default: 0
    },
    tokenVersion: {
      type: Number,
      default: 0
    },
    webauthnCredentials: {
      type: [
        {
          credentialId: { type: String, required: true },
          publicKey: { type: String, required: true },
          counter: { type: Number, required: true, default: 0 },
          transports: { type: [String], default: [] }
        }
      ],
      default: []
    },
    webauthnChallenge: {
      type: String,
      required: false
    },
    webauthnChallengeExpiresAt: {
      type: Date,
      required: false
    },
    displayName: {
      type: String,
      required: true,
      trim: true
    },
    avatarEmoji: {
      type: String,
      default: '🧑',
      trim: true
    },
    hasCompletedOnboarding: {
      type: Boolean,
      default: false
    },
    preferences: {
      type: userPreferencesSchema,
      default: () => ({
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light'
      })
    },
    notificationPreferences: {
      type: new Schema(
        {
          dailyReminderEnabled: { type: Boolean, default: false },
          dailyReminderHour: { type: String, default: '20:00' },
          upcomingDueAlertEnabled: { type: Boolean, default: true },
          envelopeThresholdAlertEnabled: { type: Boolean, default: true },
          envelopeThresholdPercent: { type: Number, default: 80 },
          sharedActivityAlertEnabled: { type: Boolean, default: true },
          weeklyDigestEnabled: { type: Boolean, default: false },
          weeklyDigestDay: { type: Number, min: 0, max: 6, default: 0 },
          weeklyDigestHour: { type: String, default: '18:00' }
        },
        { _id: false }
      ),
      default: () => ({
        dailyReminderEnabled: false,
        dailyReminderHour: '20:00',
        upcomingDueAlertEnabled: true,
        envelopeThresholdAlertEnabled: true,
        sharedActivityAlertEnabled: true
      })
    }
  },
  {
    timestamps: true
  }
);

/**
 * Sérialise un utilisateur Mongoose vers la réponse API publique sans jamais exposer `passwordHash`.
 */
export function toUserResponse(user: IUser): UserResponse {
  return {
    id: user._id.toString(),
    email: user.email,
    displayName: user.displayName,
    avatarEmoji: user.avatarEmoji,
    ...(user.recoveryKeyHint ? { recoveryKeyHint: user.recoveryKeyHint } : {}),
    hasCompletedOnboarding: user.hasCompletedOnboarding,
    hasBiometrics: (user.webauthnCredentials?.length ?? 0) > 0,
    preferences: {
      currency: user.preferences.currency,
      budgetStartDay: user.preferences.budgetStartDay,
      theme: user.preferences.theme,
      defaultTab: user.preferences.defaultTab ?? 'depenses',
      budgetViewMode: user.preferences.budgetViewMode ?? 'essential',
      ...(user.preferences.dashboardLayout
        ? {
            dashboardLayout: {
              ...(user.preferences.dashboardLayout.order
                ? { order: user.preferences.dashboardLayout.order }
                : {}),
              ...(user.preferences.dashboardLayout.hidden
                ? { hidden: user.preferences.dashboardLayout.hidden }
                : {}),
              ...(user.preferences.dashboardLayout.hiddenSubViews
                ? { hiddenSubViews: user.preferences.dashboardLayout.hiddenSubViews }
                : {})
            }
          }
        : {}),
      ...(user.preferences.pinnedEnvelopeNames
        ? { pinnedEnvelopeNames: user.preferences.pinnedEnvelopeNames }
        : {}),
      defaultBudgetSubView: user.preferences.defaultBudgetSubView ?? 'aujourdhui',
      language: user.preferences.language ?? 'fr'
    },
    ...(user.notificationPreferences
      ? { notificationPreferences: user.notificationPreferences }
      : {}),
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString()
  };
}

export const UserModel = mongoose.model<IUser>('User', userSchema);
```

## `backend/src/server.ts`

```ts
import { createApp } from './app';
import { connectDB, disconnectDB } from './config/db';
import { env } from './config/env';
import { closeAllRealtimeClients } from './services/realtime.service';
import { logger } from './utils/logger';

async function bootstrap(): Promise<void> {
  await connectDB();
  logger.info('MongoDB connecté avec succès');

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info('Serveur Eparnio API démarré', { port: env.PORT });
  });

  let isShuttingDown = false;
  const shutdown = (signal: NodeJS.Signals): void => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    logger.info('Arrêt propre du serveur Eparnio demandé', { signal });

    closeAllRealtimeClients();

    const forceExitTimer = setTimeout(() => {
      logger.error('Timeout arrêt propre atteint, fermeture forcée');
      process.exit(1);
    }, 10_000);
    forceExitTimer.unref();

    server.close(async () => {
      try {
        await disconnectDB();
        logger.info('Serveur HTTP et connexion MongoDB fermés proprement');
        clearTimeout(forceExitTimer);
        process.exit(0);
      } catch (error: unknown) {
        logger.error('Erreur lors de la fermeture de MongoDB', {
          errorMessage: error instanceof Error ? error.message : String(error)
        });
        clearTimeout(forceExitTimer);
        process.exit(1);
      }
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((error: unknown) => {
  logger.error('Échec du démarrage du serveur Eparnio', {
    errorMessage: error instanceof Error ? error.message : String(error)
  });
  process.exit(1);
});
```

## `backend/src/utils/dbTransaction.ts`

```ts
import mongoose, { type ClientSession } from 'mongoose';

function isStandaloneTransactionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const maybeErr = err as { code?: number; codeName?: string; message?: string };
  if (maybeErr.code === 20 || maybeErr.codeName === 'IllegalOperation') {
    return true;
  }
  if (
    typeof maybeErr.message === 'string' &&
    maybeErr.message.includes('Transaction numbers are only allowed on a replica set member or mongos')
  ) {
    return true;
  }
  return false;
}

/**
 * Exécute une opération critique dans une transaction MongoDB multi-documents
 * (`session.withTransaction`) lorsque le serveur tourne en Replica Set / Atlas,
 * avec repli transparent sans transaction sur une instance standalone locale.
 */
export async function withOptionalTransaction<T>(
  work: (session: ClientSession | undefined) => Promise<T>
): Promise<T> {
  if (mongoose.connection.readyState !== 1) {
    return work(undefined);
  }

  const session = await mongoose.startSession();
  try {
    let result!: T;
    await session.withTransaction(async () => {
      result = await work(session);
    });
    return result;
  } catch (err) {
    if (isStandaloneTransactionError(err)) {
      return work(undefined);
    }
    throw err;
  } finally {
    await session.endSession();
  }
}
```

## `backend/src/utils/logger.ts`

```ts
import { env } from '../config/env';

export type LogLevel = 'info' | 'warn' | 'error';

const SENSITIVE_KEY_PATTERN = /^(authorization|cookie|password|newpassword|currentpassword|token|refreshtoken|jwt|secret)$/i;

/**
 * Masque récursivement les champs sensibles (mots de passe, tokens, en-têtes d'auth)
 * avant toute sérialisation dans les logs structurés.
 */
export function redactSensitiveData(value: unknown, depth = 0): unknown {
  if (depth > 5 || value === null || value === undefined) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveData(item, depth + 1));
  }

  if (typeof value === 'object') {
    const output: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        output[key] = '[REDACTED]';
      } else {
        output[key] = redactSensitiveData(val, depth + 1);
      }
    }
    return output;
  }

  return value;
}

function writeLog(level: LogLevel, message: string, context?: Record<string, unknown>): void {
  if (env.NODE_ENV === 'test') {
    return;
  }

  const sanitizedContext = context
    ? (redactSensitiveData(context) as Record<string, unknown>)
    : undefined;

  if (env.NODE_ENV === 'production') {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(sanitizedContext ?? {})
    };
    const line = JSON.stringify(entry);
    if (level === 'error') {
      console.error(line);
    } else if (level === 'warn') {
      console.warn(line);
    } else {
      console.log(line);
    }
    return;
  }

  const prefix = `[${level.toUpperCase()}] ${message}`;
  if (level === 'error') {
    console.error(prefix, sanitizedContext ?? '');
  } else if (level === 'warn') {
    console.warn(prefix, sanitizedContext ?? '');
  } else {
    console.log(prefix, sanitizedContext ?? '');
  }
}

export const logger = {
  info(message: string, context?: Record<string, unknown>): void {
    writeLog('info', message, context);
  },
  warn(message: string, context?: Record<string, unknown>): void {
    writeLog('warn', message, context);
  },
  error(message: string, context?: Record<string, unknown>): void {
    writeLog('error', message, context);
  }
};
```

## `backend/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "sourceMap": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist", "src/__tests__"]
}
```

## `backend/vitest.config.ts`

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    testTimeout: 30000,
    hookTimeout: 60000,
    include: ['src/__tests__/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['src/__tests__/**', 'src/server.ts', 'src/types/**']
    }
  }
});
```

