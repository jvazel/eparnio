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
