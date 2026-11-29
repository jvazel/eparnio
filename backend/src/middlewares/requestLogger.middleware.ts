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
