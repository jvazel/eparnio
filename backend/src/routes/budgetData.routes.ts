import { Router } from 'express';
import {
  cashFlowForecastParamsSchema,
  cashFlowForecastQuerySchema,
  getCashFlowForecastHandler
} from '../controllers/cashFlowForecast.controller';
import {
  exportBudgetCsv,
  exportBudgetJson,
  exportBudgetParamsSchema,
  exportCsvQuerySchema,
  importBudgetJsonCreateNew,
  importBudgetJsonReplaceExisting,
  previewBudgetJsonImport
} from '../controllers/export.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { importRateLimiter } from '../middlewares/rateLimit.middleware';
import { validate } from '../middlewares/validate.middleware';

const budgetDataRouter = Router();

budgetDataRouter.use(requireAuth);

budgetDataRouter.post('/import/json/preview', importRateLimiter, previewBudgetJsonImport);
budgetDataRouter.post('/import/json', importRateLimiter, importBudgetJsonCreateNew);
budgetDataRouter.post(
  '/:budgetId/import/json',
  importRateLimiter,
  validate({ params: exportBudgetParamsSchema }),
  importBudgetJsonReplaceExisting
);
budgetDataRouter.get(
  '/:budgetId/export/csv',
  validate({ params: exportBudgetParamsSchema, query: exportCsvQuerySchema }),
  exportBudgetCsv
);
budgetDataRouter.get(
  '/:budgetId/export/json',
  validate({ params: exportBudgetParamsSchema }),
  exportBudgetJson
);
budgetDataRouter.get(
  '/:budgetId/cashflow-forecast',
  validate({ params: cashFlowForecastParamsSchema, query: cashFlowForecastQuerySchema }),
  getCashFlowForecastHandler
);

export { budgetDataRouter };
