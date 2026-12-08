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
