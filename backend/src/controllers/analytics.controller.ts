import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  computeAllocationBreakdown,
  computeBudgetTagDetailForUser,
  computeBudgetTagsSummaryForUser,
  computeBudgetTrends,
  computeBudgetWrappedForUser,
  computeDailyBudgetMetrics,
  computePeriodAnalytics,
  computePeriodCalendarForUser,
  type AllocationBreakdown,
  type AllocationSlice,
  type DailyBudgetMetrics,
  type MemberBreakdownItem
} from '../services/analytics.service';

export {
  computeAllocationBreakdown,
  computeDailyBudgetMetrics,
  type AllocationBreakdown,
  type AllocationSlice,
  type DailyBudgetMetrics,
  type MemberBreakdownItem
};

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const periodAnalyticsParamsSchema = z.object({
  periodId: objectIdSchema
});

export const periodAnalyticsQuerySchema = z.object({
  referenceDate: z.string().datetime({ offset: true }).optional()
});

const trendsQuerySchema = z.object({
  months: z.coerce.number().int().min(1).max(36).default(6)
});

/**
 * Retourne l'analyse complète d'une période budgétaire pour l'onglet « Budget »
 * (Entrées et sorties d'argent, Budget quotidien, Part des dépenses, Base Zéro et Bilan par membre).
 */
export async function getPeriodAnalytics(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodAnalyticsParamsSchema>;
    const { referenceDate } = req.query as z.infer<typeof periodAnalyticsQuerySchema>;

    const analytics = await computePeriodAnalytics(periodId, req.user?.id, referenceDate);
    res.status(200).json({ status: 'ok', analytics });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/budgets/:budgetId/trends?months=6
 * Retourne l'historique mensuel (Revenus, Fixes, Variables, Épargne) sur N mois.
 */
export async function getBudgetTrends(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const budgetId = String(req.params.budgetId);
    const { months } = trendsQuerySchema.parse(req.query);

    const result = await computeBudgetTrends(budgetId, months);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getTagsSummary(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { id } = req.params as { id: string };
    const tags = await computeBudgetTagsSummaryForUser(id, userId);
    res.status(200).json({ status: 'ok', tags });
  } catch (err) {
    next(err);
  }
}

export async function getTagDetailAnalytics(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { id, tag } = req.params as { id: string; tag: string };
    const analytics = await computeBudgetTagDetailForUser(id, userId, tag);
    res.status(200).json({ status: 'ok', analytics });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodCalendarHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { periodId } = req.params as { periodId: string };
    const referenceDateParam = req.query.referenceDate as string | undefined;
    const calendar = await computePeriodCalendarForUser(periodId, userId, referenceDateParam);
    res.status(200).json({ status: 'ok', calendar });
  } catch (err) {
    next(err);
  }
}

export async function getBudgetWrappedHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { budgetId } = req.params as { budgetId: string };
    const yearParam = req.query.year as string | undefined;
    const wrapped = await computeBudgetWrappedForUser(budgetId, userId, yearParam);
    res.status(200).json({ status: 'ok', wrapped });
  } catch (err) {
    next(err);
  }
}
