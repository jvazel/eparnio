import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import type { IBudget } from '../models/Budget.model';
import { TransactionModel, type ITransaction } from '../models/Transaction.model';

export interface ListTransactionsFilterInput {
  budgetPeriodId: Types.ObjectId;
  envelopeId?: string;
  type?: string;
  authorId?: string;
  paidByUserId?: string;
}

/**
 * Vérifie que le membre payeur appartient bien au budget actif et retourne son `ObjectId`.
 */
export function resolveValidPaidByMemberId(
  budget: IBudget,
  requestedUserId: string | undefined,
  fallbackUserId: string
): Types.ObjectId {
  const candidateId = requestedUserId ?? fallbackUserId;
  const isMember = budget.members.some((member) => member.userId.toString() === candidateId);
  if (!isMember) {
    throw new AppError('Le membre payeur n’appartient pas à cet espace budgétaire', 400);
  }
  return new Types.ObjectId(candidateId);
}

/**
 * Construit le filtre MongoDB normalisé pour lister les transactions d'une période.
 */
export function buildTransactionListFilter(
  input: ListTransactionsFilterInput
): Record<string, unknown> {
  const filter: Record<string, unknown> = { budgetPeriodId: input.budgetPeriodId };
  if (input.envelopeId) filter.envelopeId = new Types.ObjectId(input.envelopeId);
  if (input.type) filter.type = input.type;
  if (input.authorId) filter.authorId = new Types.ObjectId(input.authorId);
  if (input.paidByUserId) filter.paidByUserId = new Types.ObjectId(input.paidByUserId);
  return filter;
}

/**
 * Récupère les transactions d'une période triées par date décroissante.
 */
export async function findPeriodTransactions(
  input: ListTransactionsFilterInput
): Promise<ITransaction[]> {
  const filter = buildTransactionListFilter(input);
  return TransactionModel.find(filter).sort({ date: -1, createdAt: -1 });
}
