import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import {
  getCashFlowForecast,
  type ForecastHorizonMonths,
} from '../services/cashFlowForecast.service';

export const cashFlowForecastParamsSchema = z.object({
  budgetId: z.string().regex(/^[a-f\d]{24}$/i, 'Identifiant de budget invalide'),
});

export const cashFlowForecastQuerySchema = z.object({
  months: z
    .enum(['3', '6', '12'])
    .optional()
    .default('3')
    .transform((v) => Number(v) as ForecastHorizonMonths),
  accountId: z
    .string()
    .regex(/^[a-f\d]{24}$/i, 'Identifiant de compte invalide')
    .optional(),
  estimatedMonthlyIncome: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, 'Revenu mensuel estimé invalide')
    .optional(),
});

export async function getCashFlowForecastHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof cashFlowForecastParamsSchema>;
    const rawMonths = Number(req.query.months ?? 3);
    const months = (rawMonths === 6 || rawMonths === 12 ? rawMonths : 3) as ForecastHorizonMonths;
    const accountId =
      typeof req.query.accountId === 'string' && req.query.accountId.length > 0
        ? req.query.accountId
        : undefined;
    const rawEst = req.query.estimatedMonthlyIncome;
    const estimatedMonthlyIncome =
      typeof rawEst === 'string' && rawEst.length > 0 && Number.isFinite(Number(rawEst))
        ? Number(rawEst)
        : undefined;
    const forecast = await getCashFlowForecast(
      budgetId,
      req.user!.id,
      months,
      accountId,
      new Date(),
      estimatedMonthlyIncome
    );
    res.status(200).json({ status: 'ok', forecast });
  } catch (err) {
    next(err);
  }
}
