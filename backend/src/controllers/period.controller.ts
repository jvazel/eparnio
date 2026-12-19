import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { toEnvelopeResponse } from '../models/Envelope.model';
import { toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import { executeEnvelopeSavingsTransfer } from '../services/envelopeSavingsTransfer.service';
import {
  bootstrapBudgetCurrentPeriod,
  createBudgetPeriod,
  findBudgetPeriodOrFail,
  getOrInitCurrentPeriod,
  getOrInitPeriodByMonth,
  reopenBudgetPeriod,
  rolloverBudgetPeriod,
  syncRecurringEnvelopesFromPrevious
} from '../services/period.service';
import { closePeriodAndRollover } from '../services/periodRollover.service';
import { getPeriodPredictions } from '../services/prediction.service';
import {
  applyAutoBalance,
  getAutoBalanceSuggestion
} from '../services/zeroBasedAutoBalance.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const budgetPeriodParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const periodRolloverParamsSchema = z.object({
  budgetId: objectIdSchema,
  periodId: objectIdSchema
});

export const byMonthQuerySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12)
});

export const createPeriodBodySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12)
});

export const bootstrapCurrentPeriodBodySchema = z.object({
  monthlyIncome: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  fixedAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  groceriesAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  leisureAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  savingsAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  locale: z.enum(['fr', 'en']).optional().default('fr'),
  groceriesName: z.string().trim().min(1).max(60).optional(),
  leisureName: z.string().trim().min(1).max(60).optional(),
  customEnvelopes: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        amount: z.coerce.number().finite().min(0).max(1_000_000),
        icon: z.string().trim().min(1).max(12).optional(),
        color: z.string().trim().min(4).max(20).optional()
      })
    )
    .max(6)
    .optional(),
  savingsGoal: z
    .object({
      name: z.string().trim().min(1).max(60),
      icon: z.string().trim().min(1).max(12).optional(),
      color: z.string().trim().min(4).max(20).optional()
    })
    .optional()
});

export const closePeriodBodySchema = z.object({
  envelopeDecisions: z
    .array(
      z
        .object({
          envelopeId: objectIdSchema,
          action: z.enum(['rollover_next_month', 'transfer_to_goal', 'reset_zero']),
          goalId: objectIdSchema.optional()
        })
        .refine((item) => item.action !== 'transfer_to_goal' || Boolean(item.goalId), {
          message: 'Un objectif d’épargne cible est requis pour transférer un surplus'
        })
    )
    .optional(),
  nextMonthAdjustments: z
    .array(
      z.object({
        sourceEnvelopeId: objectIdSchema,
        allocatedAmount: z.coerce.number().min(0, 'Le montant doit être positif ou nul'),
        include: z.boolean().optional()
      })
    )
    .optional()
});

export const envelopeSavingsTransferBodySchema = z.object({
  direction: z.enum(['envelope_to_savings', 'savings_to_envelope']),
  envelopeId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’enveloppe invalide'),
  goalId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’objectif d’épargne invalide'),
  amount: z.coerce
    .number()
    .positive('Le montant du transfert doit être strictement positif')
    .max(1_000_000_000, 'Montant hors limites'),
  label: z.string().trim().max(100, 'Le libellé ne doit pas dépasser 100 caractères').optional()
});

export const applyAutoBalanceBodySchema = z.object({
  targetEnvelopeId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’enveloppe cible invalide'),
  deltaAmount: z
    .number()
    .refine((value) => Number.isFinite(value), 'Montant d’ajustement invalide')
    .refine((value) => Math.abs(value) <= 1_000_000_000, 'Montant d’ajustement hors limites')
});

export async function getCurrentPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);
    const result = await getOrInitCurrentPeriod(budget);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodByMonth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { year, month } = req.query as unknown as z.infer<typeof byMonthQuerySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);
    const result = await getOrInitPeriodByMonth(budget, year, month);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function createPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { year, month } = req.body as z.infer<typeof createPeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const result = await createBudgetPeriod(budget, year, month);
    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function triggerRollover(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const result = await rolloverBudgetPeriod(budget, periodId);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function closePeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const payload = req.body as z.infer<typeof closePeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const sourcePeriod = await findBudgetPeriodOrFail(
      budget._id,
      periodId,
      'Période source introuvable pour cet espace budgétaire'
    );

    const result = await closePeriodAndRollover({
      budget,
      sourcePeriod,
      actorUserId: req.user?.id,
      envelopeDecisions: payload.envelopeDecisions,
      nextMonthAdjustments: payload.nextMonthAdjustments
    });

    res.status(200).json({
      status: 'ok',
      closedPeriod: toBudgetPeriodResponse(result.closedPeriod),
      nextPeriod: toBudgetPeriodResponse(result.nextPeriod),
      nextEnvelopes: result.nextEnvelopes.map(toEnvelopeResponse),
      updatedGoals: result.updatedGoals.map(toSavingsGoalResponse),
      transferredTotal: result.transferredTotal
    });
  } catch (err) {
    next(err);
  }
}

export async function reopenPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const period = await reopenBudgetPeriod(budget, periodId);
    res.status(200).json({ status: 'ok', period });
  } catch (err) {
    next(err);
  }
}

export async function syncRecurringFromPrevious(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as { budgetId: string; periodId: string };
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { addedCount } = await syncRecurringEnvelopesFromPrevious({
      budgetId,
      periodId,
      userId
    });
    res.status(200).json({ status: 'ok', addedCount });
  } catch (err) {
    next(err);
  }
}

export async function getAutoBalanceSuggestionHandler(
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
    const suggestion = await getAutoBalanceSuggestion(periodId, userId);
    res.status(200).json({ status: 'ok', suggestion });
  } catch (err) {
    next(err);
  }
}

export async function envelopeSavingsTransferHandler(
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
    const body = req.body as z.infer<typeof envelopeSavingsTransferBodySchema>;
    const transfer = await executeEnvelopeSavingsTransfer({
      periodId,
      userId,
      direction: body.direction,
      envelopeId: body.envelopeId,
      goalId: body.goalId,
      amount: body.amount,
      label: body.label
    });
    res.status(200).json({ status: 'ok', transfer });
  } catch (err) {
    next(err);
  }
}

export async function applyAutoBalanceHandler(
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
    const { targetEnvelopeId, deltaAmount } = req.body as z.infer<
      typeof applyAutoBalanceBodySchema
    >;
    const result = await applyAutoBalance(periodId, userId, targetEnvelopeId, deltaAmount);
    res.status(200).json({ status: 'ok', result });
  } catch (err) {
    next(err);
  }
}

export async function bootstrapCurrentPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const payload = req.body as z.infer<typeof bootstrapCurrentPeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });

    const result = await bootstrapBudgetCurrentPeriod(budget, payload);
    res.status(result.bootstrapped ? 201 : 200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodPredictionsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const predictions = await getPeriodPredictions(budgetId, periodId, userId);
    res.status(200).json({ status: 'ok', predictions });
  } catch (err) {
    next(err);
  }
}
