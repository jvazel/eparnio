import { Types } from 'mongoose';
import { BudgetModel } from '../models/Budget.model';
import { UserModel } from '../models/User.model';
import {
  BudgetActivityModel,
  toBudgetActivityResponse,
  type BudgetActivityActionType,
  type BudgetActivityMetadata,
  type BudgetActivityResponse
} from '../models/BudgetActivity.model';
import { assertBudgetAccess } from './budgetAccess.service';

export interface RecordBudgetActivityInput {
  budgetId: string;
  actorUserId: string;
  actorName: string;
  actionType: BudgetActivityActionType;
  summary: string;
  metadata?: BudgetActivityMetadata;
}

export interface ListBudgetActivityResult {
  items: BudgetActivityResponse[];
  hasMore: boolean;
  nextCursor: string | null;
}

/**
 * Mappe un type d'événement SSE (`transaction.created`, `envelope.updated`, etc.)
 * vers un `BudgetActivityActionType` normalisé.
 */
export function mapEventTypeToActivityAction(eventType: string): BudgetActivityActionType {
  switch (eventType) {
    case 'transaction.created':
      return 'transaction_added';
    case 'transaction.updated':
      return 'transaction_updated';
    case 'transaction.deleted':
      return 'transaction_deleted';
    case 'envelope.created':
      return 'envelope_created';
    case 'envelope.updated':
      return 'envelope_updated';
    case 'envelope.paid_toggled':
      return 'envelope_paid_toggled';
    case 'envelope.rebalanced':
      return 'envelope_rebalanced';
    case 'goal.contributed':
    case 'goal.updated':
      return 'goal_contributed';
    case 'member.joined':
      return 'member_joined';
    default:
      return 'other';
  }
}

/**
 * Enregistre de manière non-bloquante une activité dans le fil d'un budget commun (`type === 'shared'`).
 * Ne fait jamais échouer la mutation appelante en cas d'erreur de persistance.
 */
export async function recordBudgetActivity(input: RecordBudgetActivityInput): Promise<void> {
  try {
    if (!Types.ObjectId.isValid(input.budgetId) || !Types.ObjectId.isValid(input.actorUserId)) {
      return;
    }

    const budget = await BudgetModel.findById(input.budgetId).select('type').lean();
    if (!budget || budget.type !== 'shared') {
      return;
    }

    let resolvedActorName = input.actorName.trim();
    if (!resolvedActorName || resolvedActorName === 'Un membre') {
      const actor = await UserModel.findById(input.actorUserId)
        .select('firstName displayName')
        .lean();
      resolvedActorName =
        (actor as { firstName?: string; displayName?: string } | null)?.firstName?.trim() ||
        (actor as { firstName?: string; displayName?: string } | null)?.displayName?.trim() ||
        'Un membre';
    }

    await BudgetActivityModel.create({
      budgetId: new Types.ObjectId(input.budgetId),
      actorUserId: new Types.ObjectId(input.actorUserId),
      actorName: resolvedActorName,
      actionType: input.actionType,
      summary: input.summary.trim().slice(0, 240),
      metadata: input.metadata
    });
  } catch {
    // Journalisation best-effort : ne jamais bloquer l'action utilisateur principale
  }
}

/**
 * Liste le fil d'activité récente d'un budget avec pagination par curseur temporel (`before`).
 */
export async function listBudgetActivity(params: {
  budgetId: string;
  userId?: string;
  limit?: number;
  before?: string;
}): Promise<ListBudgetActivityResult> {
  const { budget } = await assertBudgetAccess(params.budgetId, params.userId);
  const safeLimit = Math.min(Math.max(params.limit ?? 25, 1), 50);

  const filter: Record<string, unknown> = { budgetId: budget._id };
  if (params.before) {
    const beforeDate = new Date(params.before);
    if (!Number.isNaN(beforeDate.getTime())) {
      filter.createdAt = { $lt: beforeDate };
    }
  }

  const docs = await BudgetActivityModel.find(filter)
    .sort({ createdAt: -1 })
    .limit(safeLimit + 1)
    .lean();

  const hasMore = docs.length > safeLimit;
  const pageDocs = hasMore ? docs.slice(0, safeLimit) : docs;
  const items = pageDocs.map(toBudgetActivityResponse);

  // Résolution rétroactive des entrées enregistrées avec le fallback générique « Un membre »
  const missingActorIds = Array.from(
    new Set(
      items
        .filter((item) => !item.actorName.trim() || item.actorName.trim() === 'Un membre')
        .map((item) => item.actorUserId)
        .filter((id) => Types.ObjectId.isValid(id))
    )
  );
  if (missingActorIds.length > 0) {
    const users = await UserModel.find({
      _id: { $in: missingActorIds.map((id) => new Types.ObjectId(id)) }
    })
      .select('firstName displayName')
      .lean();
    const nameById = new Map<string, string>();
    for (const user of users) {
      const record = user as { _id: Types.ObjectId; firstName?: string; displayName?: string };
      const label = record.firstName?.trim() || record.displayName?.trim();
      if (label) {
        nameById.set(record._id.toString(), label);
      }
    }
    for (const item of items) {
      if (!item.actorName.trim() || item.actorName.trim() === 'Un membre') {
        const resolved = nameById.get(item.actorUserId);
        if (resolved) {
          item.actorName = resolved;
        }
      }
    }
  }

  const nextCursor = hasMore && items.length > 0 ? items[items.length - 1].createdAt : null;

  return {
    items,
    hasMore,
    nextCursor
  };
}
