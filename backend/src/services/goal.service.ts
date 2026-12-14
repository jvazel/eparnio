import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { computeBudgetGoalsProjections } from './goalProjection.service';
import { syncLinkedAssetAccountForGoalDelta } from './netWorth.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface CreateGoalInput {
  name: string;
  targetAmount: number;
  initialAmount?: number;
  currentAmount?: number;
  icon?: string;
  color?: string;
  deadline?: Date | null;
  assetAccountId?: string | null;
}

export interface UpdateGoalInput {
  name?: string;
  targetAmount?: number;
  initialAmount?: number;
  currentAmount?: number;
  icon?: string;
  color?: string;
  deadline?: Date | null;
  assetAccountId?: string | null;
  order?: number;
}

export interface CreateWithdrawalInput {
  amount: number;
  label: string;
  date?: Date;
  memberId?: string;
  notes?: string;
}

export interface UpdateWithdrawalInput {
  amount?: number;
  label?: string;
  date?: Date;
  memberId?: string | null;
  notes?: string | null;
}

function assertValidBudgetMemberId(
  members: Array<{ userId: Types.ObjectId }>,
  memberId: string
): Types.ObjectId {
  const isMember = members.some((member) => member.userId.toString() === memberId);
  if (!isMember) {
    throw new AppError('Le membre sélectionné n’appartient pas à cet espace budgétaire', 400);
  }
  return new Types.ObjectId(memberId);
}

/**
 * Liste tous les objectifs d'épargne d'un budget, triés par `order`, avec leurs projections.
 */
export async function listBudgetGoals(budgetId: string, userId?: string) {
  const { budget } = await assertBudgetAccess(budgetId, userId);

  const goals = await SavingsGoalModel.find({ budgetId: budget._id }).sort({
    order: 1,
    createdAt: 1
  });

  const projectionsByGoalId = await computeBudgetGoalsProjections(budget._id, goals);

  return goals.map((goal) => ({
    ...toSavingsGoalResponse(goal),
    projection: projectionsByGoalId.get(goal._id.toString())
  }));
}

/**
 * Crée un nouvel objectif d'épargne pour le budget actif.
 */
export async function createBudgetGoal(
  budgetId: string,
  userId: string | undefined,
  payload: CreateGoalInput
) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const lastGoal = await SavingsGoalModel.findOne({ budgetId: budget._id }).sort({ order: -1 });
  const resolvedInitial = roundCurrency(payload.initialAmount ?? payload.currentAmount ?? 0);

  const goal = await SavingsGoalModel.create({
    budgetId: budget._id,
    name: payload.name,
    targetAmount: roundCurrency(payload.targetAmount),
    initialAmount: resolvedInitial,
    currentAmount: resolvedInitial,
    icon: payload.icon ?? '🐷',
    color: payload.color ?? '#16A34A',
    ...(payload.deadline ? { deadline: payload.deadline } : {}),
    ...(payload.assetAccountId ? { assetAccountId: payload.assetAccountId } : {}),
    order: (lastGoal?.order ?? -1) + 1
  });

  return toSavingsGoalResponse(goal);
}

/**
 * Met à jour un objectif d'épargne et resynchronise son montant cumulé.
 */
export async function updateBudgetGoal(
  budgetId: string,
  id: string,
  userId: string | undefined,
  payload: UpdateGoalInput
) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const goal = await SavingsGoalModel.findOne({ _id: id, budgetId: budget._id });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable', 404);
  }

  if (payload.name !== undefined) goal.name = payload.name;
  if (payload.targetAmount !== undefined) {
    goal.targetAmount = roundCurrency(payload.targetAmount);
  }
  if (payload.icon !== undefined) goal.icon = payload.icon;
  if (payload.color !== undefined) goal.color = payload.color;
  if (payload.order !== undefined) goal.order = payload.order;
  if (payload.deadline !== undefined) {
    goal.deadline = payload.deadline ?? undefined;
  }
  if (payload.assetAccountId !== undefined) {
    goal.assetAccountId = payload.assetAccountId
      ? (payload.assetAccountId as unknown as typeof goal.assetAccountId)
      : undefined;
  }

  if (payload.initialAmount !== undefined) {
    goal.initialAmount = roundCurrency(payload.initialAmount);
  } else if (payload.currentAmount !== undefined) {
    const linkedEnvelopes = await EnvelopeModel.find({
      budgetId: budget._id,
      pillar: 'savings',
      linkedGoalId: goal._id
    });
    const totalLinked = linkedEnvelopes.reduce((acc, env) => acc + env.allocatedAmount, 0);
    const totalWithdrawals = (goal.withdrawals ?? []).reduce((acc, item) => acc + item.amount, 0);
    goal.initialAmount = Math.max(
      0,
      roundCurrency(payload.currentAmount - totalLinked + totalWithdrawals)
    );
  }

  await goal.save();
  const recalculated = await recalculateSavingsGoalCurrentAmount(goal._id);

  return toSavingsGoalResponse(recalculated ?? goal);
}

/**
 * Supprime un objectif d'épargne ainsi que les versements liés et recalcule les périodes affectées.
 */
export async function deleteBudgetGoal(budgetId: string, id: string, userId?: string) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const goal = await SavingsGoalModel.findOne({ _id: id, budgetId: budget._id });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable', 404);
  }

  const linkedEnvelopes = await EnvelopeModel.find({
    budgetId: budget._id,
    linkedGoalId: goal._id
  });

  if (linkedEnvelopes.length > 0) {
    const envelopeIds = linkedEnvelopes.map((item) => item._id);
    const impactedPeriodIds = Array.from(
      new Set(linkedEnvelopes.map((item) => item.budgetPeriodId.toString()))
    );

    await TransactionModel.deleteMany({ envelopeId: { $in: envelopeIds } });
    await EnvelopeModel.deleteMany({ _id: { $in: envelopeIds } });
    await Promise.all(impactedPeriodIds.map((periodId) => recalculatePeriodSummary(periodId)));
  }

  await goal.deleteOne();
}

/**
 * Enregistre un retrait / utilisation sur une cagnotte d'épargne sans altérer le Reste à vivre du mois.
 */
export async function addBudgetGoalWithdrawal(
  budgetId: string,
  id: string,
  userId: string | undefined,
  payload: CreateWithdrawalInput
) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const goal = await SavingsGoalModel.findOne({ _id: id, budgetId: budget._id });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable', 404);
  }

  const memberObjectId = payload.memberId
    ? assertValidBudgetMemberId(budget.members, payload.memberId)
    : undefined;

  goal.withdrawals.push({
    _id: new Types.ObjectId(),
    amount: roundCurrency(payload.amount),
    label: payload.label,
    date: payload.date ?? new Date(),
    ...(memberObjectId ? { memberId: memberObjectId } : {}),
    ...(payload.notes ? { notes: payload.notes } : {}),
    createdAt: new Date()
  });

  await goal.save();
  const recalculated = await recalculateSavingsGoalCurrentAmount(goal._id);
  await syncLinkedAssetAccountForGoalDelta(
    recalculated ?? goal,
    -roundCurrency(payload.amount),
    `Retrait épargne : ${payload.label}`
  );

  return toSavingsGoalResponse(recalculated ?? goal);
}

/**
 * Met à jour un retrait existant sur une cagnotte d'épargne et recalcule `currentAmount`.
 */
export async function updateBudgetGoalWithdrawal(
  budgetId: string,
  id: string,
  withdrawalId: string,
  userId: string | undefined,
  payload: UpdateWithdrawalInput
) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const goal = await SavingsGoalModel.findOne({ _id: id, budgetId: budget._id });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable', 404);
  }

  const withdrawal = goal.withdrawals.find((item) => item._id.toString() === withdrawalId);
  if (!withdrawal) {
    throw new AppError('Retrait d’épargne introuvable', 404);
  }

  const previousAmount = withdrawal.amount;
  if (payload.amount !== undefined) withdrawal.amount = roundCurrency(payload.amount);
  if (payload.label !== undefined) withdrawal.label = payload.label;
  if (payload.date !== undefined) withdrawal.date = payload.date;
  if (payload.notes !== undefined) {
    withdrawal.notes = payload.notes ? payload.notes : undefined;
  }
  if (payload.memberId !== undefined) {
    withdrawal.memberId = payload.memberId
      ? assertValidBudgetMemberId(budget.members, payload.memberId)
      : undefined;
  }

  await goal.save();
  const recalculated = await recalculateSavingsGoalCurrentAmount(goal._id);
  const withdrawalDelta = roundCurrency(previousAmount - withdrawal.amount);
  if (Math.abs(withdrawalDelta) >= 0.005) {
    await syncLinkedAssetAccountForGoalDelta(
      recalculated ?? goal,
      withdrawalDelta,
      `Ajustement retrait épargne : ${withdrawal.label}`
    );
  }

  return toSavingsGoalResponse(recalculated ?? goal);
}

/**
 * Supprime un retrait d'une cagnotte d'épargne et rétablit `currentAmount`.
 */
export async function deleteBudgetGoalWithdrawal(
  budgetId: string,
  id: string,
  withdrawalId: string,
  userId?: string
) {
  const { budget } = await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const goal = await SavingsGoalModel.findOne({ _id: id, budgetId: budget._id });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable', 404);
  }

  const removedWithdrawal = goal.withdrawals.find((item) => item._id.toString() === withdrawalId);
  if (!removedWithdrawal) {
    throw new AppError('Retrait d’épargne introuvable', 404);
  }

  goal.withdrawals = goal.withdrawals.filter((item) => item._id.toString() !== withdrawalId);
  await goal.save();
  const recalculated = await recalculateSavingsGoalCurrentAmount(goal._id);
  await syncLinkedAssetAccountForGoalDelta(
    recalculated ?? goal,
    roundCurrency(removedWithdrawal.amount),
    `Annulation retrait épargne : ${removedWithdrawal.label}`
  );

  return toSavingsGoalResponse(recalculated ?? goal);
}
