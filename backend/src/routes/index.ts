import { Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { env } from '../config/env';
import { validate } from '../middlewares/validate.middleware';
import { authRouter } from './auth.routes';
import { budgetRouter } from './budget.routes';
import { budgetDataRouter } from './budgetData.routes';
import { docsRouter } from './docs.routes';
import { envelopeRouter } from './envelope.routes';
import { goalRouter } from './goal.routes';
import { notificationRouter } from './notification.routes';
import { periodRouter } from './period.routes';
import { periodActionsRouter } from './periodActions.routes';
import { transactionRouter } from './transaction.routes';

const apiRouter = Router();

const echoBodySchema = z.object({
  message: z.string().trim().min(1, 'Le message est requis')
});

apiRouter.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'Eparnio API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

if (env.NODE_ENV !== 'production') {
  apiRouter.post('/health/echo', validate({ body: echoBodySchema }), (req, res) => {
    const { message } = req.body as z.infer<typeof echoBodySchema>;
    res.status(200).json({
      status: 'ok',
      echo: message
    });
  });
  apiRouter.use('/docs', docsRouter);
}

apiRouter.use('/auth', authRouter);
apiRouter.use('/budgets', budgetDataRouter);
apiRouter.use('/budgets', budgetRouter);
apiRouter.use('/budgets/:budgetId/goals', goalRouter);
apiRouter.use('/notifications', notificationRouter);
apiRouter.use('/budgets/:budgetId/periods', periodRouter);
apiRouter.use('/periods/:periodId/envelopes', envelopeRouter);
apiRouter.use('/periods/:periodId/transactions', transactionRouter);
apiRouter.use('/periods/:periodId', periodActionsRouter);

export { apiRouter };
