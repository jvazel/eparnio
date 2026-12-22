import { Router } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  createAssetHandler,
  createAssetSchema,
  deleteAssetHandler,
  deleteAssetOperationHandler,
  getNetWorthHandler,
  importGoalsToAssetsHandler,
  recordAssetOperationHandler,
  recordAssetOperationSchema,
  updateAssetHandler,
  updateAssetSchema,
  updateCheckingBalanceHandler,
  updateCheckingBalanceSchema,
} from '../controllers/netWorth.controller';
import {
  getBudgetTrends,
  getBudgetWrappedHandler,
  getTagDetailAnalytics,
  getTagsSummary
} from '../controllers/analytics.controller';
import { getBehavioralInsightsForPeriod } from '../services/behavioralInsights.service';
import { getResilienceMetricsForPeriod } from '../services/resilience.service';
import { computeSilentDriftsForPeriod } from '../services/silentDrift.service';
import { getWeeklyDigestHandler } from '../controllers/weeklyHabit.controller';
import {
  searchBudget,
  searchBudgetParamsSchema
} from '../controllers/search.controller';
import {
  getTransactionSuggestions,
  transactionSuggestionsParamsSchema
} from '../controllers/transaction.controller';
import {
  budgetIdParamsSchema,
  contributionSplitBodySchema,
  createBudget,
  createBudgetSchema,
  createQuickTemplate,
  createQuickTemplateBodySchema,
  deleteBudget,
  deleteQuickTemplate,
  generateInvite,
  getBudgetActivity,
  inviteCodeParamsSchema,
  joinBudget,
  listBudgetActivityQuerySchema,
  listBudgets,
  quickTemplateParamsSchema,
  removeMember,
  removeMemberParamsSchema,
  updateBudget,
  updateBudgetSchema,
  updateContributionSplit
} from '../controllers/budget.controller';
import {
  createBudgetTemplate,
  createBudgetTemplateBodySchema,
  deleteBudgetTemplate,
  listBudgetTemplates,
  templateBudgetParamsSchema,
  templateItemParamsSchema,
  updateBudgetTemplate,
  updateBudgetTemplateBodySchema
} from '../controllers/budgetTemplate.controller';
import {
  categorizeSuggestBodySchema,
  createPayeeRule,
  createPayeeRuleBodySchema,
  deletePayeeRule,
  listPayeeRules,
  listPayeeRuleSuggestionsHandler,
  payeeRuleBudgetParamsSchema,
  payeeRuleItemParamsSchema,
  reorderPayeeRules,
  reorderPayeeRulesBodySchema,
  suggestCategoryHandler,
  updatePayeeRule,
  updatePayeeRuleBodySchema
} from '../controllers/payeeRule.controller';
import {
  realtimeEventsParamsSchema,
  streamBudgetEvents
} from '../controllers/realtime.controller';
import {
  listPendingReimbursements,
  pendingReimbursementsParamsSchema
} from '../controllers/transaction.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { inviteJoinRateLimiter } from '../middlewares/rateLimit.middleware';
import { validate } from '../middlewares/validate.middleware';

const budgetRouter = Router();

budgetRouter.use(requireAuth);

budgetRouter.get('/', listBudgets);
budgetRouter.post('/', validate({ body: createBudgetSchema }), createBudget);
budgetRouter.post(
  '/join/:inviteCode',
  inviteJoinRateLimiter,
  validate({ params: inviteCodeParamsSchema }),
  joinBudget
);
budgetRouter.get(
  '/:id/activity',
  validate({ params: budgetIdParamsSchema, query: listBudgetActivityQuerySchema }),
  getBudgetActivity
);
budgetRouter.post(
  '/:id/invite',
  validate({ params: budgetIdParamsSchema }),
  generateInvite
);
budgetRouter.patch(
  '/:id/contribution-split',
  validate({ params: budgetIdParamsSchema, body: contributionSplitBodySchema }),
  updateContributionSplit
);
budgetRouter.delete(
  '/:id/members/:userId',
  validate({ params: removeMemberParamsSchema }),
  removeMember
);
budgetRouter.patch(
  '/:id',
  validate({ params: budgetIdParamsSchema, body: updateBudgetSchema }),
  updateBudget
);
budgetRouter.delete('/:id', validate({ params: budgetIdParamsSchema }), deleteBudget);

const budgetParamObjectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant de budget invalide');

const budgetIdParamSchema = z.object({
  budgetId: budgetParamObjectIdSchema
});

const budgetAssetParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  assetId: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’actif invalide')
});

const budgetAssetOperationParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  assetId: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’actif invalide'),
  operationId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’opération invalide')
});

const tagDetailAnalyticsParamsSchema = z.object({
  id: budgetParamObjectIdSchema,
  tag: z.string().trim().min(1, 'Le tag est requis').max(64)
});

const budgetPeriodParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  periodId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant de période invalide')
});

budgetRouter.get('/:budgetId/trends', validate({ params: budgetIdParamSchema }), getBudgetTrends);
budgetRouter.get(
  '/:budgetId/periods/:periodId/silent-drifts',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const result = await computeSilentDriftsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/periods/:periodId/behavioral-insights',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const result = await getBehavioralInsightsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/periods/:periodId/resilience',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const rawAmount = req.query.checkAmount;
      const parsedAmount =
        typeof rawAmount === 'string' && rawAmount.trim() !== ''
          ? Number(rawAmount)
          : undefined;
      const result = await getResilienceMetricsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id,
        checkAmount: Number.isFinite(parsedAmount) ? parsedAmount : undefined
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/weekly-digest',
  validate({ params: budgetIdParamSchema }),
  getWeeklyDigestHandler
);
budgetRouter.get(
  '/:budgetId/wrapped',
  validate({ params: budgetIdParamSchema }),
  getBudgetWrappedHandler
);
budgetRouter.get(
  '/:budgetId/net-worth',
  validate({ params: budgetIdParamSchema }),
  getNetWorthHandler
);
budgetRouter.put(
  '/:budgetId/checking-balance',
  validate({ params: budgetIdParamSchema, body: updateCheckingBalanceSchema }),
  updateCheckingBalanceHandler
);
budgetRouter.post(
  '/:budgetId/assets',
  validate({ params: budgetIdParamSchema, body: createAssetSchema }),
  createAssetHandler
);
budgetRouter.patch(
  '/:budgetId/assets/:assetId',
  validate({ params: budgetAssetParamsSchema, body: updateAssetSchema }),
  updateAssetHandler
);
budgetRouter.delete(
  '/:budgetId/assets/:assetId',
  validate({ params: budgetAssetParamsSchema }),
  deleteAssetHandler
);
budgetRouter.post(
  '/:budgetId/assets/import-goals',
  validate({ params: budgetIdParamSchema }),
  importGoalsToAssetsHandler
);
budgetRouter.post(
  '/:budgetId/assets/:assetId/operations',
  validate({ params: budgetAssetParamsSchema, body: recordAssetOperationSchema }),
  recordAssetOperationHandler
);
budgetRouter.delete(
  '/:budgetId/assets/:assetId/operations/:operationId',
  validate({ params: budgetAssetOperationParamsSchema }),
  deleteAssetOperationHandler
);

budgetRouter.get(
  '/:id/search',
  validate({ params: searchBudgetParamsSchema }),
  searchBudget
);
budgetRouter.get(
  '/:id/tags/summary',
  validate({ params: searchBudgetParamsSchema }),
  getTagsSummary
);
budgetRouter.get(
  '/:id/tags/:tag/analytics',
  validate({ params: tagDetailAnalyticsParamsSchema }),
  getTagDetailAnalytics
);

budgetRouter.get(
  '/:id/transactions/suggestions',
  validate({ params: transactionSuggestionsParamsSchema }),
  getTransactionSuggestions
);
budgetRouter.post(
  '/:id/quick-templates',
  validate({ params: budgetIdParamsSchema, body: createQuickTemplateBodySchema }),
  createQuickTemplate
);
budgetRouter.delete(
  '/:id/quick-templates/:templateId',
  validate({ params: quickTemplateParamsSchema }),
  deleteQuickTemplate
);

budgetRouter.get(
  '/:budgetId/events',
  validate({ params: realtimeEventsParamsSchema }),
  streamBudgetEvents
);
budgetRouter.get(
  '/:budgetId/reimbursements/pending',
  validate({ params: pendingReimbursementsParamsSchema }),
  listPendingReimbursements
);
budgetRouter.get(
  '/:budgetId/templates',
  validate({ params: templateBudgetParamsSchema }),
  listBudgetTemplates
);
budgetRouter.post(
  '/:budgetId/templates',
  validate({ params: templateBudgetParamsSchema, body: createBudgetTemplateBodySchema }),
  createBudgetTemplate
);
budgetRouter.patch(
  '/:budgetId/templates/:templateId',
  validate({ params: templateItemParamsSchema, body: updateBudgetTemplateBodySchema }),
  updateBudgetTemplate
);
budgetRouter.delete(
  '/:budgetId/templates/:templateId',
  validate({ params: templateItemParamsSchema }),
  deleteBudgetTemplate
);

budgetRouter.post(
  '/:budgetId/categorize-suggest',
  validate({ params: payeeRuleBudgetParamsSchema, body: categorizeSuggestBodySchema }),
  suggestCategoryHandler
);
budgetRouter.get(
  '/:budgetId/payee-rules/suggestions',
  validate({ params: payeeRuleBudgetParamsSchema }),
  listPayeeRuleSuggestionsHandler
);
budgetRouter.get(
  '/:budgetId/payee-rules',
  validate({ params: payeeRuleBudgetParamsSchema }),
  listPayeeRules
);
budgetRouter.post(
  '/:budgetId/payee-rules',
  validate({ params: payeeRuleBudgetParamsSchema, body: createPayeeRuleBodySchema }),
  createPayeeRule
);
budgetRouter.patch(
  '/:budgetId/payee-rules/reorder',
  validate({ params: payeeRuleBudgetParamsSchema, body: reorderPayeeRulesBodySchema }),
  reorderPayeeRules
);
budgetRouter.patch(
  '/:budgetId/payee-rules/:ruleId',
  validate({ params: payeeRuleItemParamsSchema, body: updatePayeeRuleBodySchema }),
  updatePayeeRule
);
budgetRouter.delete(
  '/:budgetId/payee-rules/:ruleId',
  validate({ params: payeeRuleItemParamsSchema }),
  deletePayeeRule
);

export { budgetRouter };
