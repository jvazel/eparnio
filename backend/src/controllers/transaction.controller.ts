import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { emitBudgetActivity } from '../services/realtime.service';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { toTransactionResponse, TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess, assertPeriodAccess } from '../services/budgetAccess.service';
import { computeBalanceReconciliation, importTransactionsBatch } from '../services/csvImport.service';
import {
  recalculateEnvelopeAndPeriod,
  recalculateEnvelopeOnly,
  recalculateEnvelopesAndPeriod
} from '../services/remainingToLive.service';
import {
  findPeriodTransactions,
  resolveValidPaidByMemberId
} from '../services/transaction.service';
import { roundCurrency } from '../services/zeroBasedBudget.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

/**
 * Normalise la liste des tags d'une transaction (retrait des `#`, minuscules, espaces -> tirets, déduplication, max 5).
 */
export function normalizeTags(tags: string[]): string[] {
  return Array.from(
    new Set(
      tags
        .map((t) => t.trim().replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean)
    )
  ).slice(0, 5);
}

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

/**
 * Liste les transactions d'une période budgétaire avec filtrage optionnel par enveloppe, type ou membre.
 */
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

/**
 * Crée une transaction dans une enveloppe, met à jour `spentOrPaidAmount` et recalcule la période.
 */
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

    const envelope = await EnvelopeModel.findOne({
      _id: payload.envelopeId,
      budgetPeriodId: period._id
    });
    if (!envelope) {
      throw new AppError('Enveloppe introuvable sur cette période', 404);
    }

    const authorObjectId = new Types.ObjectId(req.user!.id);
    const paidByObjectId = resolveValidPaidByMemberId(
      budget,
      payload.paidByUserId,
      req.user!.id
    );

    const transaction = await TransactionModel.create({
      budgetId: period.budgetId,
      budgetPeriodId: period._id,
      envelopeId: envelope._id,
      authorId: authorObjectId,
      paidByUserId: paidByObjectId,
      type: payload.type ?? 'expense',
      amount: roundCurrency(payload.amount),
      label: payload.label,
      date: payload.date ?? new Date(),
      ...(payload.notes ? { notes: payload.notes } : {}),
      ...(payload.tags ? { tags: normalizeTags(payload.tags) } : {}),
      ...(payload.reimbursementStatus && payload.reimbursementStatus !== 'none'
        ? {
            reimbursementStatus: payload.reimbursementStatus,
            reimbursementExpectedAmount: roundCurrency(
              payload.reimbursementExpectedAmount ?? payload.amount
            ),
            reimbursedAmount: 0,
            ...(payload.reimbursementFrom ? { reimbursementFrom: payload.reimbursementFrom } : {})
          }
        : {})
    });

    const {
      envelope: updatedEnvelope,
      period: updatedPeriod,
      goal: updatedGoal
    } = await recalculateEnvelopeAndPeriod(envelope._id, period._id);

    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'transaction.created',
      actorUserId: req.user!.id,
      actorName: '',
      summary: `a ajouté ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
      invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
    });

    res.status(201).json({
      status: 'ok',
      transaction: toTransactionResponse(transaction),
      envelope: toEnvelopeResponse(updatedEnvelope),
      period: toBudgetPeriodResponse(updatedPeriod),
      ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour une transaction existante et recalcule `spentOrPaidAmount` et `remainingToLive`.
 */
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

    const transaction = await TransactionModel.findOne({ _id: id, budgetPeriodId: period._id });
    if (!transaction) {
      throw new AppError('Transaction introuvable', 404);
    }

    const previousEnvelopeId = transaction.envelopeId.toString();
    let targetEnvelopeId = previousEnvelopeId;

    if (payload.envelopeId && payload.envelopeId !== previousEnvelopeId) {
      const targetEnvelope = await EnvelopeModel.findOne({
        _id: payload.envelopeId,
        budgetPeriodId: period._id
      });
      if (!targetEnvelope) {
        throw new AppError('Enveloppe cible introuvable sur cette période', 404);
      }
      transaction.envelopeId = targetEnvelope._id;
      targetEnvelopeId = targetEnvelope._id.toString();
    }

    if (payload.amount !== undefined) transaction.amount = roundCurrency(payload.amount);
    if (payload.label !== undefined) transaction.label = payload.label;
    if (payload.date !== undefined) transaction.date = payload.date;
    if (payload.type !== undefined) transaction.type = payload.type;
    if (payload.notes !== undefined) {
      transaction.notes = payload.notes ? payload.notes : undefined;
    }
    if (payload.tags !== undefined) {
      transaction.tags = normalizeTags(payload.tags);
    }
    if (payload.paidByUserId !== undefined) {
      transaction.paidByUserId = resolveValidPaidByMemberId(
        budget,
        payload.paidByUserId,
        req.user!.id
      );
    }
    if (payload.reimbursementStatus !== undefined) {
      transaction.reimbursementStatus = payload.reimbursementStatus;
      if (payload.reimbursementStatus === 'none') {
        transaction.reimbursementExpectedAmount = undefined;
        transaction.reimbursedAmount = 0;
        transaction.reimbursementFrom = undefined;
      } else if (transaction.reimbursementExpectedAmount === undefined) {
        transaction.reimbursementExpectedAmount = transaction.amount;
      }
    }
    if (payload.reimbursementExpectedAmount !== undefined) {
      transaction.reimbursementExpectedAmount =
        payload.reimbursementExpectedAmount === null
          ? undefined
          : roundCurrency(payload.reimbursementExpectedAmount);
    }
    if (payload.reimbursementFrom !== undefined) {
      transaction.reimbursementFrom = payload.reimbursementFrom
        ? payload.reimbursementFrom
        : undefined;
    }

    await transaction.save();

    if (targetEnvelopeId !== previousEnvelopeId) {
      await recalculateEnvelopeOnly(previousEnvelopeId, period._id);
    }

    const {
      envelope: updatedEnvelope,
      period: updatedPeriod,
      goal: updatedGoal
    } = await recalculateEnvelopeAndPeriod(targetEnvelopeId, period._id);

    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'transaction.updated',
      actorUserId: req.user!.id,
      actorName: '',
      summary: `a modifié ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
      invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
    });

    res.status(200).json({
      status: 'ok',
      transaction: toTransactionResponse(transaction),
      envelope: toEnvelopeResponse(updatedEnvelope),
      period: toBudgetPeriodResponse(updatedPeriod),
      ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime une transaction et rétablit les montants sur l'enveloppe et la période.
 */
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

    res.status(201).json({
      status: 'ok',
      ...result
    });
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

    res.status(200).json({
      status: 'ok',
      reconciliation
    });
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

    const transaction = await TransactionModel.findOne({ _id: id, budgetPeriodId: period._id });
    if (!transaction) {
      throw new AppError('Transaction introuvable', 404);
    }

    const scope = req.query.scope === 'group' ? 'group' : 'single';
    const splitGroupId = transaction.splitGroupId;

    if (scope === 'group' && splitGroupId) {
      const groupTxs = await TransactionModel.find({
        budgetPeriodId: period._id,
        splitGroupId
      });
      const touchedEnvelopeIds = Array.from(
        new Set(groupTxs.map((tx) => tx.envelopeId.toString()))
      );
      await TransactionModel.deleteMany({ budgetPeriodId: period._id, splitGroupId });

      const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
        await recalculateEnvelopesAndPeriod(
          touchedEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
          period._id
        );
      const updatedEnvelopes = recalculatedEnvelopes.map((env) => toEnvelopeResponse(env));

      res.status(200).json({
        status: 'ok',
        deletedId: id,
        deletedGroupId: splitGroupId,
        envelopes: updatedEnvelopes,
        period: toBudgetPeriodResponse(latestPeriod)
      });
      return;
    }

    const envelopeId = transaction.envelopeId;
    await transaction.deleteOne();

    if (splitGroupId) {
      const remainingInGroup = await TransactionModel.find({
        budgetPeriodId: period._id,
        splitGroupId
      });
      if (remainingInGroup.length === 1) {
        remainingInGroup[0].splitGroupId = undefined;
        await remainingInGroup[0].save();
      }
    }

    const {
      envelope: updatedEnvelope,
      period: updatedPeriod,
      goal: updatedGoal
    } = await recalculateEnvelopeAndPeriod(envelopeId, period._id);

    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'transaction.deleted',
      actorUserId: req.user!.id,
      actorName: '',
      summary: `a supprimé ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
      invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
    });

    res.status(200).json({
      status: 'ok',
      deletedId: id,
      envelope: toEnvelopeResponse(updatedEnvelope),
      period: toBudgetPeriodResponse(updatedPeriod),
      ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
    });
  } catch (err) {
    next(err);
  }
}


export const transactionSuggestionsParamsSchema = z.object({
  id: objectIdSchema
});

export async function getTransactionSuggestions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof transactionSuggestionsParamsSchema>;
    const { assertBudgetAccess } = await import('../services/budgetAccess.service');
    await assertBudgetAccess(id, req.user?.id, { requireWrite: false });

    const recentTransactions = await TransactionModel.find({
      budgetId: new Types.ObjectId(id),
      type: 'expense'
    })
      .sort({ date: -1, createdAt: -1 })
      .limit(200)
      .select('label amount envelopeId date');

    const envelopeIds = Array.from(new Set(recentTransactions.map((tx) => tx.envelopeId.toString())));
    const envelopes = await EnvelopeModel.find({
      _id: { $in: envelopeIds.map((envId) => new Types.ObjectId(envId)) }
    }).select('name');
    const envelopeNameById = new Map(envelopes.map((env) => [env._id.toString(), env.name]));

    const grouped = new Map<
      string,
      { label: string; envelopeName: string; lastAmount: number; count: number }
    >();

    for (const tx of recentTransactions) {
      const envName = envelopeNameById.get(tx.envelopeId.toString());
      if (!envName) continue;
      const key = tx.label.trim().toLowerCase();
      const existing = grouped.get(key);
      if (!existing) {
        grouped.set(key, {
          label: tx.label.trim(),
          envelopeName: envName,
          lastAmount: tx.amount,
          count: 1
        });
      } else {
        existing.count += 1;
      }
    }

    const suggestions = Array.from(grouped.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);

    res.status(200).json({
      status: 'ok',
      suggestions
    });
  } catch (err) {
    next(err);
  }
}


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

    const uniqueEnvelopeIds = Array.from(new Set(body.parts.map((p) => p.envelopeId)));
    if (uniqueEnvelopeIds.length < 2) {
      throw new AppError('Un fractionnement nécessite au moins 2 enveloppes distinctes', 400);
    }

    const envelopes = await EnvelopeModel.find({
      _id: { $in: uniqueEnvelopeIds.map((id) => new Types.ObjectId(id)) },
      budgetPeriodId: period._id
    });
    if (envelopes.length !== uniqueEnvelopeIds.length) {
      throw new AppError('Enveloppe introuvable dans cette période', 404);
    }

    const memberIds = new Set<string>([budget.ownerId.toString()]);
    for (const m of budget.members) {
      memberIds.add(m.userId.toString());
    }
    const paidByUserId = body.paidByUserId ?? req.user!.id;
    if (!memberIds.has(paidByUserId)) {
      throw new AppError('Le membre sélectionné ne fait pas partie de ce budget', 400);
    }

    const splitGroupId = new Types.ObjectId().toString();
    const txDate = body.date ?? new Date();
    const authorObjectId = new Types.ObjectId(req.user!.id);
    const paidByObjectId = new Types.ObjectId(paidByUserId);

    const createdDocs = await TransactionModel.insertMany(
      body.parts.map((part) => ({
        budgetId: budget._id,
        budgetPeriodId: period._id,
        envelopeId: new Types.ObjectId(part.envelopeId),
        authorId: authorObjectId,
        paidByUserId: paidByObjectId,
        type: 'expense' as const,
        amount: roundCurrency(part.amount),
        label: body.label.trim(),
        date: txDate,
        ...(body.notes ? { notes: body.notes.trim() } : {}),
        splitGroupId
      }))
    );
    const createdTransactions = createdDocs.map((doc) => toTransactionResponse(doc));

    const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
      await recalculateEnvelopesAndPeriod(
        uniqueEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
        period._id
      );
    const updatedEnvelopes = recalculatedEnvelopes.map((env) => toEnvelopeResponse(env));

    res.status(201).json({
      status: 'ok',
      splitGroupId,
      transactions: createdTransactions,
      envelopes: updatedEnvelopes,
      period: toBudgetPeriodResponse(latestPeriod)
    });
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

    const { detectPeriodAnomalies } = await import('../services/anomalyDetection.service');
    const result = await detectPeriodAnomalies({
      budgetId: budget._id,
      periodId: period._id
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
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

    const transaction = await TransactionModel.findOne({ _id: id, budgetPeriodId: period._id });
    if (!transaction) {
      throw new AppError('Transaction introuvable', 404);
    }

    transaction.isAnomalyDismissed = true;
    await transaction.save();

    res.status(200).json({
      status: 'ok',
      transactionId: id,
      isAnomalyDismissed: true
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Enregistre un remboursement total ou partiel sur une transaction et recrédite son enveloppe d'origine.
 */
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

    const transaction = await TransactionModel.findOne({ _id: id, budgetPeriodId: period._id });
    if (!transaction) {
      throw new AppError('Transaction introuvable', 404);
    }

    const expected = roundCurrency(transaction.reimbursementExpectedAmount ?? transaction.amount);
    const alreadyReimbursed = roundCurrency(transaction.reimbursedAmount ?? 0);
    const remainingToReimburse = Math.max(0, roundCurrency(expected - alreadyReimbursed));
    const receivedAmount =
      payload.amount !== undefined ? roundCurrency(payload.amount) : remainingToReimburse || expected;

    const nextReimbursed = Math.min(
      transaction.amount,
      roundCurrency(alreadyReimbursed + receivedAmount)
    );
    transaction.reimbursementExpectedAmount = expected;
    transaction.reimbursedAmount = nextReimbursed;
    transaction.reimbursementStatus = nextReimbursed >= expected ? 'reimbursed' : 'partial';

    await transaction.save();

    const {
      envelope: updatedEnvelope,
      period: updatedPeriod,
      goal: updatedGoal
    } = await recalculateEnvelopeAndPeriod(transaction.envelopeId, period._id);

    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'transaction.updated',
      actorUserId: req.user!.id,
      actorName: '',
      summary: `a enregistré un remboursement sur ${transaction.label} (${receivedAmount.toFixed(2).replace('.', ',')} €)`,
      invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics', 'reimbursements']
    });

    res.status(200).json({
      status: 'ok',
      transaction: toTransactionResponse(transaction),
      envelope: toEnvelopeResponse(updatedEnvelope),
      period: toBudgetPeriodResponse(updatedPeriod),
      ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Liste toutes les transactions en attente de remboursement (expected / partial) sur un budget, tous mois confondus.
 */
export async function listPendingReimbursements(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof pendingReimbursementsParamsSchema>;
    await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: false });

    const pendingTxs = await TransactionModel.find({
      budgetId: new Types.ObjectId(budgetId),
      reimbursementStatus: { $in: ['expected', 'partial'] }
    }).sort({ date: -1 });

    const envelopeIds = Array.from(new Set(pendingTxs.map((tx) => tx.envelopeId.toString())));
    const envelopes = envelopeIds.length
      ? await EnvelopeModel.find({ _id: { $in: envelopeIds } }).select('name icon color')
      : [];
    const envelopeMap = new Map(envelopes.map((env) => [env._id.toString(), env]));

    const items = pendingTxs.map((tx) => {
      const env = envelopeMap.get(tx.envelopeId.toString());
      const expected = roundCurrency(tx.reimbursementExpectedAmount ?? tx.amount);
      const reimbursed = roundCurrency(tx.reimbursedAmount ?? 0);
      const remainingAmount = Math.max(0, roundCurrency(expected - reimbursed));
      return {
        ...toTransactionResponse(tx),
        remainingAmount,
        envelopeName: env?.name ?? '',
        envelopeIcon: env?.icon ?? '💸',
        envelopeColor: env?.color ?? '#3B82F6'
      };
    });

    const totalPending = roundCurrency(
      items.reduce((acc, item) => acc + item.remainingAmount, 0)
    );

    res.status(200).json({
      status: 'ok',
      items,
      totalPending
    });
  } catch (err) {
    next(err);
  }
}
