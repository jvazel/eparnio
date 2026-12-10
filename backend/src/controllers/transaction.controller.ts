import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { toTransactionResponse } from '../models/Transaction.model';
import { detectPeriodAnomalies } from '../services/anomalyDetection.service';
import { assertBudgetAccess, assertPeriodAccess } from '../services/budgetAccess.service';
import { computeBalanceReconciliation, importTransactionsBatch } from '../services/csvImport.service';
import {
  createPeriodTransaction,
  deletePeriodTransaction,
  dismissPeriodTransactionAnomaly,
  findPeriodTransactions,
  getBudgetPendingReimbursements,
  getBudgetTransactionSuggestions,
  normalizeTags,
  reimbursePeriodTransaction,
  splitPeriodTransaction,
  updatePeriodTransaction
} from '../services/transaction.service';

export { normalizeTags };

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

const transactionTypeEnum = z.enum(['expense', 'income', 'transfer']);
const reimbursementStatusEnum = z.enum(['none', 'expected', 'partial', 'reimbursed']);

export const transactionPeriodParamsSchema = z.object({
  periodId: objectIdSchema
});

export const transactionItemParamsSchema = z.object({
  periodId: objectIdSchema,
  id: objectIdSchema
});

export const listTransactionsQuerySchema = z.object({
  envelopeId: objectIdSchema.optional(),
  type: transactionTypeEnum.optional(),
  authorId: objectIdSchema.optional(),
  paidByUserId: objectIdSchema.optional()
});

export const createTransactionBodySchema = z.object({
  envelopeId: objectIdSchema,
  amount: z.coerce.number().positive('Le montant doit être strictement positif'),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  type: transactionTypeEnum.optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z.string().trim().max(300, 'Les notes ne doivent pas dépasser 300 caractères').optional(),
  tags: z.array(z.string().trim().max(32)).max(5).optional(),
  reimbursementStatus: reimbursementStatusEnum.optional(),
  reimbursementExpectedAmount: z.coerce.number().min(0).optional(),
  reimbursementFrom: z.string().trim().max(80).optional()
});

export const updateTransactionBodySchema = z.object({
  envelopeId: objectIdSchema.optional(),
  amount: z.coerce.number().positive('Le montant doit être strictement positif').optional(),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé ne peut pas être vide')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères')
    .optional(),
  date: z.coerce.date().optional(),
  type: transactionTypeEnum.optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z
    .string()
    .trim()
    .max(300, 'Les notes ne doivent pas dépasser 300 caractères')
    .nullable()
    .optional(),
  tags: z.array(z.string().trim().max(32)).max(5).optional(),
  reimbursementStatus: reimbursementStatusEnum.optional(),
  reimbursementExpectedAmount: z.coerce.number().min(0).nullable().optional(),
  reimbursementFrom: z.string().trim().max(80).nullable().optional()
});

export const reimburseTransactionBodySchema = z.object({
  amount: z.coerce.number().positive('Le montant du remboursement doit être strictement positif').optional()
});

export const pendingReimbursementsParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const importTransactionsBodySchema = z.object({
  items: z
    .array(
      z.object({
        envelopeId: objectIdSchema,
        amount: z.coerce.number().positive('Le montant doit être strictement positif'),
        label: z
          .string()
          .trim()
          .min(1, 'Le libellé est requis')
          .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
        date: z.coerce.date(),
        paidByUserId: objectIdSchema.optional(),
        notes: z.string().trim().max(300).optional(),
        tags: z.array(z.string().trim().max(32)).max(5).optional()
      })
    )
    .max(500, 'Maximum 500 transactions par import')
});

export const reconcileBalanceBodySchema = z.object({
  bankBalance: z.coerce.number().finite('Le solde bancaire est invalide')
});

export const transactionSuggestionsParamsSchema = z.object({
  id: objectIdSchema
});

export const splitTransactionBodySchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z.string().trim().max(300).optional(),
  parts: z
    .array(
      z.object({
        envelopeId: objectIdSchema,
        amount: z.coerce.number().positive('Chaque part doit être strictement positive')
      })
    )
    .min(2, 'Un fractionnement nécessite au moins 2 enveloppes')
});

export async function listTransactions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const query = req.query as z.infer<typeof listTransactionsQuerySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id);

    const transactions = await findPeriodTransactions({
      budgetPeriodId: period._id,
      envelopeId: query.envelopeId,
      type: query.type,
      authorId: query.authorId,
      paidByUserId: query.paidByUserId
    });

    res.status(200).json({
      status: 'ok',
      transactions: transactions.map(toTransactionResponse)
    });
  } catch (err) {
    next(err);
  }
}

export async function createTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const payload = req.body as z.infer<typeof createTransactionBodySchema>;
    const { period, budget } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await createPeriodTransaction({
      budget,
      period,
      userId: req.user!.id,
      payload
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function updateTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const payload = req.body as z.infer<typeof updateTransactionBodySchema>;
    const { period, budget } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await updatePeriodTransaction({
      budget,
      period,
      transactionId: id,
      userId: req.user!.id,
      payload
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function importTransactions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const body = req.body as z.infer<typeof importTransactionsBodySchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await importTransactionsBatch({
      budget,
      periodId: period._id,
      userId: req.user!.id,
      items: body.items
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function reconcilePeriodBalance(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const { bankBalance } = req.body as z.infer<typeof reconcileBalanceBodySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: false
    });

    const periodResponse = toBudgetPeriodResponse(period);
    const reconciliation = computeBalanceReconciliation(
      periodResponse.summary.remainingToLive,
      bankBalance
    );

    res.status(200).json({ status: 'ok', reconciliation });
  } catch (err) {
    next(err);
  }
}

export async function deleteTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await deletePeriodTransaction({
      period,
      transactionId: id,
      userId: req.user!.id,
      scope: req.query.scope === 'group' ? 'group' : 'single'
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getTransactionSuggestions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof transactionSuggestionsParamsSchema>;
    await assertBudgetAccess(id, req.user?.id, { requireWrite: false });

    const suggestions = await getBudgetTransactionSuggestions(id);
    res.status(200).json({ status: 'ok', suggestions });
  } catch (err) {
    next(err);
  }
}

export async function splitTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const body = req.body as z.infer<typeof splitTransactionBodySchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await splitPeriodTransaction({
      budget,
      period,
      userId: req.user!.id,
      body
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodAnomalies(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: false
    });

    const result = await detectPeriodAnomalies({
      budgetId: budget._id,
      periodId: period._id
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function dismissTransactionAnomaly(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await dismissPeriodTransactionAnomaly({
      periodId: period._id,
      transactionId: id
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function reimburseTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const payload = req.body as z.infer<typeof reimburseTransactionBodySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await reimbursePeriodTransaction({
      period,
      transactionId: id,
      userId: req.user!.id,
      amount: payload.amount
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function listPendingReimbursements(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof pendingReimbursementsParamsSchema>;
    await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: false });

    const result = await getBudgetPendingReimbursements(budgetId);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}
