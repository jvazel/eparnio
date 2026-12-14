import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  addBudgetGoalWithdrawal,
  createBudgetGoal,
  deleteBudgetGoal,
  deleteBudgetGoalWithdrawal,
  listBudgetGoals,
  updateBudgetGoal,
  updateBudgetGoalWithdrawal
} from '../services/goal.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

const optionalDeadlineSchema = z.preprocess(
  (value) => (value === '' ? null : value),
  z.coerce.date().nullable().optional()
);

export const goalBudgetParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const goalItemParamsSchema = z.object({
  budgetId: objectIdSchema,
  id: objectIdSchema
});

export const goalWithdrawalParamsSchema = z.object({
  budgetId: objectIdSchema,
  id: objectIdSchema,
  withdrawalId: objectIdSchema
});

export const createWithdrawalBodySchema = z.object({
  amount: z.coerce.number().positive('Le montant du retrait doit être strictement positif'),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé du retrait est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  memberId: objectIdSchema.optional(),
  notes: z.string().trim().max(300, 'Les notes ne doivent pas dépasser 300 caractères').optional()
});

export const updateWithdrawalBodySchema = z.object({
  amount: z.coerce
    .number()
    .positive('Le montant du retrait doit être strictement positif')
    .optional(),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé ne peut pas être vide')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères')
    .optional(),
  date: z.coerce.date().optional(),
  memberId: objectIdSchema.nullable().optional(),
  notes: z
    .string()
    .trim()
    .max(300, 'Les notes ne doivent pas dépasser 300 caractères')
    .nullable()
    .optional()
});

export const createGoalBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Le nom de l’objectif est requis')
    .max(80, 'Le nom ne doit pas dépasser 80 caractères'),
  targetAmount: z.coerce.number().positive('Le montant cible doit être strictement positif'),
  initialAmount: z.coerce.number().min(0, 'Le montant initial doit être positif ou nul').optional(),
  currentAmount: z.coerce.number().min(0, 'Le montant actuel doit être positif ou nul').optional(),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  deadline: optionalDeadlineSchema,
  assetAccountId: objectIdSchema.nullable().optional()
});

export const updateGoalBodySchema = z.object({
  name: z.string().trim().min(1, 'Le nom ne peut pas être vide').max(80).optional(),
  targetAmount: z.coerce
    .number()
    .positive('Le montant cible doit être strictement positif')
    .optional(),
  initialAmount: z.coerce.number().min(0, 'Le montant initial doit être positif ou nul').optional(),
  currentAmount: z.coerce.number().min(0, 'Le montant actuel doit être positif ou nul').optional(),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  deadline: optionalDeadlineSchema,
  assetAccountId: objectIdSchema.nullable().optional(),
  order: z.coerce.number().int().min(0).optional()
});

/**
 * Liste tous les objectifs d'épargne d'un budget, triés par `order`.
 */
export async function listGoals(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof goalBudgetParamsSchema>;
    const goals = await listBudgetGoals(budgetId, req.user?.id);

    res.status(200).json({
      status: 'ok',
      goals
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Crée un nouvel objectif d'épargne pour le budget actif.
 */
export async function createGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof goalBudgetParamsSchema>;
    const payload = req.body as z.infer<typeof createGoalBodySchema>;
    const goal = await createBudgetGoal(budgetId, req.user?.id, payload);

    res.status(201).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour un objectif d'épargne et resynchronise son montant cumulé.
 */
export async function updateGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    const payload = req.body as z.infer<typeof updateGoalBodySchema>;
    const goal = await updateBudgetGoal(budgetId, id, req.user?.id, payload);

    res.status(200).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un objectif d'épargne ainsi que les versements liés et recalcule les périodes affectées.
 */
export async function deleteGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    await deleteBudgetGoal(budgetId, id, req.user?.id);

    res.status(200).json({
      status: 'ok',
      deletedId: id
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Enregistre un retrait / utilisation sur une cagnotte d'épargne sans altérer le Reste à vivre du mois.
 */
export async function addGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    const payload = req.body as z.infer<typeof createWithdrawalBodySchema>;
    const goal = await addBudgetGoalWithdrawal(budgetId, id, req.user?.id, payload);

    res.status(201).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour un retrait existant sur une cagnotte d'épargne et recalcule `currentAmount`.
 */
export async function updateGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id, withdrawalId } = req.params as z.infer<typeof goalWithdrawalParamsSchema>;
    const payload = req.body as z.infer<typeof updateWithdrawalBodySchema>;
    const goal = await updateBudgetGoalWithdrawal(
      budgetId,
      id,
      withdrawalId,
      req.user?.id,
      payload
    );

    res.status(200).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un retrait d'une cagnotte d'épargne et rétablit `currentAmount`.
 */
export async function deleteGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id, withdrawalId } = req.params as z.infer<typeof goalWithdrawalParamsSchema>;
    const goal = await deleteBudgetGoalWithdrawal(budgetId, id, withdrawalId, req.user?.id);

    res.status(200).json({
      status: 'ok',
      deletedId: withdrawalId,
      goal
    });
  } catch (err) {
    next(err);
  }
}
