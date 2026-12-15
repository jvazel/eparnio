import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetModel, type IBudget } from '../models/Budget.model';
import {
  BudgetPeriodModel,
  toBudgetPeriodResponse,
  type IBudgetPeriod
} from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse, type IEnvelope } from '../models/Envelope.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import {
  computeCycleBounds,
  getOrCreatePeriodWithRollover,
  resolveCycleYearMonthForDate,
  rolloverToNextPeriod,
  syncMissingRecurringFromPreviousPeriod
} from './periodRollover.service';
import { recalculatePeriodSummary } from './remainingToLive.service';

export interface BootstrapCustomEnvelopeInput {
  name: string;
  amount: number;
  icon?: string;
  color?: string;
}

export interface BootstrapSavingsGoalInput {
  name: string;
  icon?: string;
  color?: string;
}

export interface BootstrapPeriodInput {
  monthlyIncome: number;
  fixedAmount: number;
  groceriesAmount: number;
  leisureAmount: number;
  savingsAmount: number;
  locale?: 'fr' | 'en';
  groceriesName?: string;
  leisureName?: string;
  customEnvelopes?: BootstrapCustomEnvelopeInput[];
  savingsGoal?: BootstrapSavingsGoalInput;
}

const BOOTSTRAP_DEFAULT_LABELS = {
  fr: {
    income: 'Salaire',
    fixed: 'Charges fixes',
    groceries: 'Courses',
    leisure: 'Loisirs',
    savings: 'Épargne de précaution'
  },
  en: {
    income: 'Salary',
    fixed: 'Fixed charges',
    groceries: 'Groceries',
    leisure: 'Leisure',
    savings: 'Emergency fund'
  }
} as const;

/**
 * Charge les enveloppes d'une période triées par pilier, ordre manuel et date de création.
 */
export async function loadPeriodEnvelopes(budgetPeriodId: Types.ObjectId): Promise<IEnvelope[]> {
  return EnvelopeModel.find({ budgetPeriodId }).sort({ pillar: 1, order: 1, createdAt: 1 });
}

/**
 * Récupère une période appartenant à un budget donné ou lève une erreur 404.
 */
export async function findBudgetPeriodOrFail(
  budgetId: Types.ObjectId,
  periodId: string,
  notFoundMessage = 'Période introuvable pour cet espace budgétaire'
): Promise<IBudgetPeriod> {
  const period = await BudgetPeriodModel.findOne({ _id: periodId, budgetId });
  if (!period) {
    throw new AppError(notFoundMessage, 404);
  }
  return period;
}

/**
 * Récupère ou initialise la période courante d'un budget et ses enveloppes.
 */
export async function getOrInitCurrentPeriod(budget: IBudget) {
  const { year, month } = resolveCycleYearMonthForDate(new Date(), budget.budgetStartDay);
  const period = await getOrCreatePeriodWithRollover(budget, year, month);
  const envelopes = await loadPeriodEnvelopes(period._id);
  return {
    period: toBudgetPeriodResponse(period),
    envelopes: envelopes.map(toEnvelopeResponse)
  };
}

/**
 * Récupère ou initialise la période d'un mois donné et ses enveloppes.
 */
export async function getOrInitPeriodByMonth(budget: IBudget, year: number, month: number) {
  const period = await getOrCreatePeriodWithRollover(budget, year, month);
  const envelopes = await loadPeriodEnvelopes(period._id);
  return {
    period: toBudgetPeriodResponse(period),
    envelopes: envelopes.map(toEnvelopeResponse)
  };
}

/**
 * Crée explicitement une nouvelle période mensuelle pour un budget (409 si existante).
 */
export async function createBudgetPeriod(budget: IBudget, year: number, month: number) {
  const existing = await BudgetPeriodModel.findOne({ budgetId: budget._id, year, month });
  if (existing) {
    throw new AppError('Cette période budgétaire existe déjà', 409);
  }

  const bounds = computeCycleBounds(year, month, budget.budgetStartDay);
  const period = await BudgetPeriodModel.create({
    budgetId: budget._id,
    year: bounds.year,
    month: bounds.month,
    label: bounds.label,
    startDate: bounds.startDate,
    endDate: bounds.endDate
  });

  return {
    period: toBudgetPeriodResponse(period),
    envelopes: []
  };
}

/**
 * Force la reconduction d'une période source vers le mois suivant.
 */
export async function rolloverBudgetPeriod(budget: IBudget, periodId: string) {
  const sourcePeriod = await findBudgetPeriodOrFail(
    budget._id,
    periodId,
    'Période source introuvable pour cet espace budgétaire'
  );
  const targetPeriod = await rolloverToNextPeriod(budget, sourcePeriod);
  const envelopes = await loadPeriodEnvelopes(targetPeriod._id);
  return {
    period: toBudgetPeriodResponse(targetPeriod),
    envelopes: envelopes.map(toEnvelopeResponse)
  };
}

/**
 * Rouvre une période clôturée en supprimant `closedAt`.
 */
export async function reopenBudgetPeriod(budget: IBudget, periodId: string) {
  const period = await findBudgetPeriodOrFail(budget._id, periodId);
  period.closedAt = undefined;
  await period.save();
  return toBudgetPeriodResponse(period);
}

/**
 * Synchronise les éléments récurrents manquants depuis le mois précédent.
 */
export async function syncRecurringEnvelopesFromPrevious(params: {
  budgetId: string;
  periodId: string;
  userId: string;
}): Promise<{ addedCount: number }> {
  const budget = await BudgetModel.findOne({
    _id: params.budgetId,
    'members.userId': params.userId
  }).lean();
  if (!budget) {
    throw new AppError('Budget introuvable.', 404);
  }

  const targetPeriod = await BudgetPeriodModel.findOne({
    _id: params.periodId,
    budgetId: budget._id
  }).lean();
  if (!targetPeriod) {
    throw new AppError('Période introuvable.', 404);
  }

  const addedCount = await syncMissingRecurringFromPreviousPeriod(budget._id, targetPeriod);
  if (addedCount > 0) {
    await recalculatePeriodSummary(targetPeriod._id);
  }
  return { addedCount };
}

/**
 * Pré-remplit atomiquement le premier mois d'un budget à partir des montants du simulateur d'onboarding.
 * Idempotent : si la période courante contient déjà des enveloppes, aucune duplication n'est effectuée.
 */
export async function bootstrapBudgetCurrentPeriod(
  budget: IBudget,
  input: BootstrapPeriodInput
) {
  const {
    monthlyIncome,
    fixedAmount,
    groceriesAmount,
    leisureAmount,
    savingsAmount,
    locale = 'fr',
    groceriesName,
    leisureName,
    customEnvelopes = [],
    savingsGoal
  } = input;

  const labels = BOOTSTRAP_DEFAULT_LABELS[locale] ?? BOOTSTRAP_DEFAULT_LABELS.fr;

  const { year, month } = resolveCycleYearMonthForDate(new Date(), budget.budgetStartDay);
  const period = await getOrCreatePeriodWithRollover(budget, year, month);

  const existingEnvelopes = await loadPeriodEnvelopes(period._id);
  if (existingEnvelopes.length > 0) {
    return {
      bootstrapped: false as const,
      period: toBudgetPeriodResponse(period),
      envelopes: existingEnvelopes.map(toEnvelopeResponse)
    };
  }

  const baseDate = period.startDate ?? new Date();
  const envelopesToCreate: Array<Record<string, unknown>> = [];

  if (monthlyIncome > 0) {
    envelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'income',
      name: labels.income,
      icon: '💵',
      color: '#22C55E',
      allocatedAmount: monthlyIncome,
      spentOrPaidAmount: 0,
      date: baseDate,
      isRecurring: true,
      recurrenceFrequency: 'monthly',
      isPaid: false,
      order: 0
    });
  }

  if (fixedAmount > 0) {
    envelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'fixed_charge',
      name: labels.fixed,
      icon: '🏠',
      color: '#8B5CF6',
      allocatedAmount: fixedAmount,
      spentOrPaidAmount: 0,
      date: baseDate,
      isRecurring: true,
      recurrenceFrequency: 'monthly',
      isPaid: false,
      order: 0
    });
  }

  let variableOrder = 0;
  if (groceriesAmount > 0) {
    envelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: groceriesName?.trim() || labels.groceries,
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: groceriesAmount,
      spentOrPaidAmount: 0,
      date: baseDate,
      isRecurring: false,
      recurrenceFrequency: 'monthly',
      isPaid: false,
      order: variableOrder++
    });
  }

  if (leisureAmount > 0) {
    envelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      name: leisureName?.trim() || labels.leisure,
      icon: '🎉',
      color: '#F59E0B',
      allocatedAmount: leisureAmount,
      spentOrPaidAmount: 0,
      date: baseDate,
      isRecurring: false,
      recurrenceFrequency: 'monthly',
      isPaid: false,
      order: variableOrder++
    });
  }

  for (const customEnv of customEnvelopes) {
    if (customEnv.amount > 0 && customEnv.name.trim()) {
      envelopesToCreate.push({
        budgetId: budget._id,
        budgetPeriodId: period._id,
        pillar: 'variable_envelope',
        name: customEnv.name.trim(),
        icon: customEnv.icon?.trim() || '✨',
        color: customEnv.color?.trim() || '#EC4899',
        allocatedAmount: customEnv.amount,
        spentOrPaidAmount: 0,
        date: baseDate,
        isRecurring: false,
        recurrenceFrequency: 'monthly',
        isPaid: false,
        order: variableOrder++
      });
    }
  }

  let createdGoal = null;
  if (savingsAmount > 0) {
    const goalName = savingsGoal?.name?.trim() || labels.savings;
    const goalIcon = savingsGoal?.icon?.trim() || '🐷';
    const goalColor = savingsGoal?.color?.trim() || '#10B981';

    createdGoal = await SavingsGoalModel.create({
      budgetId: budget._id,
      name: goalName,
      icon: goalIcon,
      color: goalColor,
      targetAmount: Math.max(Math.round(savingsAmount * 6), 1000),
      initialAmount: 0,
      currentAmount: savingsAmount,
      withdrawals: [],
      order: 0
    });

    envelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: period._id,
      pillar: 'savings',
      name: goalName,
      icon: goalIcon,
      color: goalColor,
      allocatedAmount: savingsAmount,
      spentOrPaidAmount: savingsAmount,
      date: baseDate,
      isRecurring: false,
      recurrenceFrequency: 'monthly',
      isPaid: true,
      linkedGoalId: createdGoal._id,
      order: 0
    });
  }

  if (envelopesToCreate.length > 0) {
    await EnvelopeModel.insertMany(envelopesToCreate);
  }

  const updatedPeriod = (await recalculatePeriodSummary(period._id)) ?? period;
  const finalEnvelopes = await loadPeriodEnvelopes(period._id);

  return {
    bootstrapped: true as const,
    period: toBudgetPeriodResponse(updatedPeriod),
    envelopes: finalEnvelopes.map(toEnvelopeResponse),
    ...(createdGoal ? { goal: toSavingsGoalResponse(createdGoal) } : {})
  };
}
