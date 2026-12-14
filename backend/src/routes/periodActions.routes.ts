import { Router } from 'express';
import {
  getPeriodAnalytics,
  getPeriodCalendarHandler,
  periodAnalyticsParamsSchema,
  periodAnalyticsQuerySchema
} from '../controllers/analytics.controller';
import {
  applyBudgetTemplateBodySchema,
  applyBudgetTemplateHandler,
  applyTemplateParamsSchema
} from '../controllers/budgetTemplate.controller';
import {
  applyAutoBalanceBodySchema,
  applyAutoBalanceHandler,
  envelopeSavingsTransferBodySchema,
  envelopeSavingsTransferHandler,
  getAutoBalanceSuggestionHandler
} from '../controllers/period.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const periodActionsRouter = Router({ mergeParams: true });

periodActionsRouter.use(requireAuth);

periodActionsRouter.get(
  '/analytics',
  validate({ params: periodAnalyticsParamsSchema, query: periodAnalyticsQuerySchema }),
  getPeriodAnalytics
);
periodActionsRouter.get(
  '/calendar',
  validate({ params: periodAnalyticsParamsSchema, query: periodAnalyticsQuerySchema }),
  getPeriodCalendarHandler
);
periodActionsRouter.get(
  '/auto-balance/suggestion',
  validate({ params: periodAnalyticsParamsSchema }),
  getAutoBalanceSuggestionHandler
);
periodActionsRouter.post(
  '/auto-balance/apply',
  validate({ params: periodAnalyticsParamsSchema, body: applyAutoBalanceBodySchema }),
  applyAutoBalanceHandler
);
periodActionsRouter.post(
  '/transfers/envelope-savings',
  validate({ params: periodAnalyticsParamsSchema, body: envelopeSavingsTransferBodySchema }),
  envelopeSavingsTransferHandler
);
periodActionsRouter.post(
  '/apply-template',
  validate({ params: applyTemplateParamsSchema, body: applyBudgetTemplateBodySchema }),
  applyBudgetTemplateHandler
);

export { periodActionsRouter };
