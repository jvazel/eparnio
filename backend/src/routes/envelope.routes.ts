import { Router } from 'express';
import {
  bulkUpdateEnvelopesPaid,
  bulkUpdateEnvelopesPaidBodySchema,
  createEnvelope,
  createEnvelopeBodySchema,
  deleteEnvelope,
  envelopeHistoryQuerySchema,
  envelopeItemParamsSchema,
  getEnvelopeHistory,
  getEnvelopePaceComparison,
  getEnvelopeRebalanceSuggestion,
  listEnvelopes,
  listEnvelopesQuerySchema,
  periodParamsSchema,
  reorderEnvelopes,
  reorderEnvelopesBodySchema,
  transferEnvelopeBudgetBodySchema,
  transferEnvelopeBudgetHandler,
  updateEnvelope,
  updateEnvelopeBodySchema
} from '../controllers/envelope.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireOpenPeriod } from '../middlewares/periodLock.middleware';
import { validate } from '../middlewares/validate.middleware';

const envelopeRouter = Router({ mergeParams: true });

envelopeRouter.use(requireAuth);

envelopeRouter.get(
  '/',
  validate({ params: periodParamsSchema, query: listEnvelopesQuerySchema }),
  listEnvelopes
);
envelopeRouter.post(
  '/',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: createEnvelopeBodySchema }),
  createEnvelope
);
envelopeRouter.patch(
  '/reorder',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: reorderEnvelopesBodySchema }),
  reorderEnvelopes
);
envelopeRouter.patch(
  '/bulk-paid',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: bulkUpdateEnvelopesPaidBodySchema }),
  bulkUpdateEnvelopesPaid
);
envelopeRouter.post(
  '/transfer',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: transferEnvelopeBudgetBodySchema }),
  transferEnvelopeBudgetHandler
);
envelopeRouter.get(
  '/:id/pace-comparison',
  validate({ params: envelopeItemParamsSchema }),
  getEnvelopePaceComparison
);
envelopeRouter.get(
  '/:id/rebalance-suggestion',
  validate({ params: envelopeItemParamsSchema }),
  getEnvelopeRebalanceSuggestion
);
envelopeRouter.get(
  '/:id/history',
  validate({ params: envelopeItemParamsSchema, query: envelopeHistoryQuerySchema }),
  getEnvelopeHistory
);
envelopeRouter.patch(
  '/:id',
  requireOpenPeriod,
  validate({ params: envelopeItemParamsSchema, body: updateEnvelopeBodySchema }),
  updateEnvelope
);
envelopeRouter.delete(
  '/:id',
  requireOpenPeriod,
  validate({ params: envelopeItemParamsSchema }),
  deleteEnvelope
);

export { envelopeRouter };
