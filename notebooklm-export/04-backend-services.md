# Eparnio — Backend Services

> Export généré automatiquement pour NotebookLM — **47 fichiers**.

## Table des matières

- `backend/src/services/accountDeletion.service.ts`
- `backend/src/services/activity.service.ts`
- `backend/src/services/ageOfMoney.service.ts`
- `backend/src/services/analytics.service.ts`
- `backend/src/services/annualWrapped.service.ts`
- `backend/src/services/anomalyDetection.service.ts`
- `backend/src/services/auth.service.ts`
- `backend/src/services/behavioralInsights.service.ts`
- `backend/src/services/budgetAccess.service.ts`
- `backend/src/services/budgetTemplate.service.ts`
- `backend/src/services/calendar.service.ts`
- `backend/src/services/cashFlowForecast.service.ts`
- `backend/src/services/csvImport.service.ts`
- `backend/src/services/email.service.ts`
- `backend/src/services/envelope.service.ts`
- `backend/src/services/envelopeComparison.service.ts`
- `backend/src/services/envelopeHistory.service.ts`
- `backend/src/services/envelopePace.service.ts`
- `backend/src/services/envelopeRebalance.service.ts`
- `backend/src/services/envelopeRollover.service.ts`
- `backend/src/services/envelopeSavingsTransfer.service.ts`
- `backend/src/services/export.service.ts`
- `backend/src/services/fixedChargeVariance.service.ts`
- `backend/src/services/goal.service.ts`
- `backend/src/services/goalProjection.service.ts`
- `backend/src/services/invite.service.ts`
- `backend/src/services/jsonImport.service.ts`
- `backend/src/services/monthClosing.service.ts`
- `backend/src/services/netWorth.service.ts`
- `backend/src/services/openapi.service.ts`
- `backend/src/services/period.service.ts`
- `backend/src/services/periodRollover.service.ts`
- `backend/src/services/prediction.service.ts`
- `backend/src/services/pushNotification.service.ts`
- `backend/src/services/realtime.service.ts`
- `backend/src/services/rebalanceSolver.service.ts`
- `backend/src/services/remainingToLive.service.ts`
- `backend/src/services/resilience.service.ts`
- `backend/src/services/search.service.ts`
- `backend/src/services/serenityScore.service.ts`
- `backend/src/services/silentDrift.service.ts`
- `backend/src/services/smartCategorizer.service.ts`
- `backend/src/services/tagAnalytics.service.ts`
- `backend/src/services/transaction.service.ts`
- `backend/src/services/weeklyHabit.service.ts`
- `backend/src/services/zeroBasedAutoBalance.service.ts`
- `backend/src/services/zeroBasedBudget.service.ts`

---

## `backend/src/services/accountDeletion.service.ts`

```ts
import { Types } from 'mongoose';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetActivityModel } from '../models/BudgetActivity.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { BudgetTemplateModel } from '../models/BudgetTemplate.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PayeeRuleModel } from '../models/PayeeRule.model';
import { PushSubscriptionModel } from '../models/PushSubscription.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { disconnectUserFromBudget } from './realtime.service';

export interface AccountDeletionSummary {
  deletedBudgetsCount: number;
  transferredBudgetsCount: number;
  leftSharedBudgetsCount: number;
}

/**
 * Supprime définitivement un compte utilisateur et ses données (RGPD Art. 17) :
 * - Budgets personnels ou sans autre membre : suppression en cascade complète.
 * - Budgets partagés dont l'utilisateur est `owner` avec d'autres membres : transfert automatique
 *   de propriété au premier `editor` (ou premier membre restant).
 * - Budgets partagés dont l'utilisateur est simple membre : retrait sans altérer le foyer.
 */
export async function deleteUserAccountCascade(userId: string): Promise<AccountDeletionSummary> {
  const userObjectId = new Types.ObjectId(userId);

  const budgets = await BudgetModel.find({
    $or: [{ ownerId: userObjectId }, { 'members.userId': userObjectId }]
  });

  let deletedBudgetsCount = 0;
  let transferredBudgetsCount = 0;
  let leftSharedBudgetsCount = 0;

  for (const budget of budgets) {
    const budgetIdStr = budget._id.toString();
    disconnectUserFromBudget(budgetIdStr, userId);

    const otherMembers = budget.members.filter((m) => m.userId.toString() !== userId);

    if (budget.type === 'personal' || otherMembers.length === 0) {
      await Promise.all([
        TransactionModel.deleteMany({ budgetId: budget._id }),
        EnvelopeModel.deleteMany({ budgetId: budget._id }),
        SavingsGoalModel.deleteMany({ budgetId: budget._id }),
        AssetAccountModel.deleteMany({ budgetId: budget._id }),
        BudgetPeriodModel.deleteMany({ budgetId: budget._id }),
        BudgetTemplateModel.deleteMany({ budgetId: budget._id }),
        PayeeRuleModel.deleteMany({ budgetId: budget._id }),
        BudgetActivityModel.deleteMany({ budgetId: budget._id }),
        BudgetModel.deleteOne({ _id: budget._id })
      ]);
      deletedBudgetsCount += 1;
    } else if (budget.ownerId.toString() === userId) {
      const nextOwner =
        otherMembers.find((m) => m.role === 'editor') ?? otherMembers[0];

      budget.ownerId = nextOwner.userId;
      budget.members = otherMembers.map((m) => ({
        userId: m.userId,
        role: m.userId.equals(nextOwner.userId) ? 'owner' : m.role,
        color: m.color,
        declaredMonthlyIncome: m.declaredMonthlyIncome,
        joinedAt: m.joinedAt
      }));
      await budget.save();
      transferredBudgetsCount += 1;
    } else {
      budget.members = otherMembers;
      await budget.save();
      leftSharedBudgetsCount += 1;
    }
  }

  await Promise.all([
    PushSubscriptionModel.deleteMany({ userId: userObjectId }),
    UserModel.deleteOne({ _id: userObjectId })
  ]);

  return {
    deletedBudgetsCount,
    transferredBudgetsCount,
    leftSharedBudgetsCount
  };
}

```

---

## `backend/src/services/activity.service.ts`

```ts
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

```

---

## `backend/src/services/ageOfMoney.service.ts`

```ts
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';

const MS_PER_DAY = 86_400_000;
const DEFAULT_MIN_SAMPLES = 10;
const DEFAULT_WINDOW_SIZE = 10;
const MAX_PERIODS_LOOKBACK = 6;
const TARGET_AGE_DAYS = 30;
const GROWING_AGE_DAYS = 15;

export type AgeOfMoneyStatus = 'learning' | 'tight' | 'growing' | 'target_reached';

export interface AgeOfMoneyFlow {
  amount: number;
  date: Date;
}

export interface AgeOfMoneyResult {
  ageDays: number | null;
  status: AgeOfMoneyStatus;
  sampleSize: number;
  minSamples: number;
  inflowsCount: number;
  deltaDays: number | null;
}

function toUtcMidnightMs(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

function isValidFlow(flow: AgeOfMoneyFlow): boolean {
  return (
    Number.isFinite(flow.amount) &&
    flow.amount > 0 &&
    flow.date instanceof Date &&
    !Number.isNaN(flow.date.getTime())
  );
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

/**
 * Calcule l'Âge de l'Argent (en jours) selon l'algorithme FIFO (First In, First Out).
 * Chaque sortie consomme les euros disponibles dans la plus ancienne entrée non épuisée.
 * Retourne la moyenne des âges sur les N dernières sorties (10 par défaut).
 */
export function computeAgeOfMoneyFromFlows(
  inflows: AgeOfMoneyFlow[],
  outflows: AgeOfMoneyFlow[],
  options: { minSamples?: number; windowSize?: number } = {}
): AgeOfMoneyResult {
  const minSamples = options.minSamples ?? DEFAULT_MIN_SAMPLES;
  const windowSize = options.windowSize ?? DEFAULT_WINDOW_SIZE;

  const validInflows = inflows
    .filter(isValidFlow)
    .map((flow) => ({
      remaining: flow.amount,
      dateMs: toUtcMidnightMs(flow.date)
    }))
    .sort((a, b) => a.dateMs - b.dateMs);

  const validOutflows = outflows
    .filter(isValidFlow)
    .map((flow) => ({
      amount: flow.amount,
      dateMs: toUtcMidnightMs(flow.date)
    }))
    .sort((a, b) => a.dateMs - b.dateMs);

  if (validInflows.length === 0 || validOutflows.length < minSamples) {
    return {
      ageDays: null,
      status: 'learning',
      sampleSize: validOutflows.length,
      minSamples,
      inflowsCount: validInflows.length,
      deltaDays: null
    };
  }

  let inflowIdx = 0;
  const outflowAges: number[] = [];

  for (const outflow of validOutflows) {
    let remainingOut = outflow.amount;
    let weightedAgeSum = 0;

    while (remainingOut > 1e-6 && inflowIdx < validInflows.length) {
      const bucket = validInflows[inflowIdx];
      if (bucket.remaining <= 1e-6) {
        inflowIdx += 1;
        continue;
      }

      const take = Math.min(remainingOut, bucket.remaining);
      const bucketAgeDays = Math.max(0, Math.round((outflow.dateMs - bucket.dateMs) / MS_PER_DAY));
      weightedAgeSum += take * bucketAgeDays;

      bucket.remaining -= take;
      remainingOut -= take;

      if (bucket.remaining <= 1e-6) {
        inflowIdx += 1;
      }
    }

    // Si les sorties dépassent les entrées disponibles, la portion non couverte compte pour 0 jour.
    const outflowAge = weightedAgeSum / outflow.amount;
    outflowAges.push(outflowAge);
  }

  const recentWindow = outflowAges.slice(-windowSize);
  const ageDays = Math.round(average(recentWindow));

  let deltaDays: number | null = null;
  if (outflowAges.length >= windowSize * 2) {
    const previousWindow = outflowAges.slice(-windowSize * 2, -windowSize);
    deltaDays = Math.round(average(recentWindow) - average(previousWindow));
  }

  const status: AgeOfMoneyStatus =
    ageDays >= TARGET_AGE_DAYS
      ? 'target_reached'
      : ageDays >= GROWING_AGE_DAYS
        ? 'growing'
        : 'tight';

  return {
    ageDays,
    status,
    sampleSize: validOutflows.length,
    minSamples,
    inflowsCount: validInflows.length,
    deltaDays
  };
}

/**
 * Calcule l'Âge de l'Argent d'un budget à partir des 6 dernières périodes :
 * - Entrées : enveloppes `income` pointées (`isPaid: true`)
 * - Sorties : charges fixes pointées (`fixed_charge`, `isPaid: true`) + transactions `expense` (> 0)
 */
export async function computeBudgetAgeOfMoney(budgetId: string): Promise<AgeOfMoneyResult> {
  const periods = await BudgetPeriodModel.find({ budgetId })
    .sort({ year: -1, month: -1 })
    .limit(MAX_PERIODS_LOOKBACK)
    .select('_id startDate')
    .lean();

  if (periods.length === 0) {
    return {
      ageDays: null,
      status: 'learning',
      sampleSize: 0,
      minSamples: DEFAULT_MIN_SAMPLES,
      inflowsCount: 0,
      deltaDays: null
    };
  }

  const periodIds = periods.map((p) => p._id);
  const periodStartById = new Map<string, Date>(
    periods.map((p) => [p._id.toString(), new Date(p.startDate)])
  );

  const [paidEnvelopes, expenseTransactions] = await Promise.all([
    EnvelopeModel.find({
      budgetPeriodId: { $in: periodIds },
      pillar: { $in: ['income', 'fixed_charge'] },
      isPaid: true
    })
      .select('budgetPeriodId pillar allocatedAmount spentOrPaidAmount date createdAt')
      .lean(),
    TransactionModel.find({
      budgetPeriodId: { $in: periodIds },
      type: 'expense',
      amount: { $gt: 0 }
    })
      .select('amount date')
      .lean()
  ]);

  const inflows: AgeOfMoneyFlow[] = [];
  const outflows: AgeOfMoneyFlow[] = [];

  for (const env of paidEnvelopes) {
    const fallbackDate = periodStartById.get(env.budgetPeriodId.toString()) ?? new Date();
    const rawDate = env.date ?? env.createdAt ?? fallbackDate;
    const date = new Date(rawDate);

    if (env.pillar === 'income') {
      if (env.allocatedAmount > 0) {
        inflows.push({ amount: env.allocatedAmount, date });
      }
    } else if (env.pillar === 'fixed_charge') {
      const amount = env.spentOrPaidAmount > 0 ? env.spentOrPaidAmount : env.allocatedAmount;
      if (amount > 0) {
        outflows.push({ amount, date });
      }
    }
  }

  for (const tx of expenseTransactions) {
    outflows.push({
      amount: tx.amount,
      date: new Date(tx.date)
    });
  }

  return computeAgeOfMoneyFromFlows(inflows, outflows);
}

```

---

## `backend/src/services/analytics.service.ts`

```ts
import { AppError } from '../middlewares/error.middleware';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriodSummary } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel, type ITransaction } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { computeBudgetAgeOfMoney } from './ageOfMoney.service';
import { getAnnualWrapped } from './annualWrapped.service';
import { assertPeriodAccess } from './budgetAccess.service';
import { getPeriodCalendar } from './calendar.service';
import {
  computeBudgetEnvelopeComparisons,
  computeEnvelopeRecalibrationSuggestions
} from './envelopeComparison.service';
import { computePeriodEnvelopesVariance } from './fixedChargeVariance.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { computeBudgetSerenityScore } from './serenityScore.service';
import { getBudgetTagDetailAnalytics, getBudgetTagsSummary } from './tagAnalytics.service';
import { roundCurrency } from './zeroBasedBudget.service';

const MS_PER_DAY = 86_400_000;

export interface DailyBudgetMetrics {
  startDate: string;
  endDate: string;
  referenceDate: string;
  totalDays: number;
  daysRemaining: number;
  remainingToLive: number;
  dailyAmount: number;
}

export interface AllocationSlice {
  key: 'fixed' | 'variable' | 'savings';
  label: string;
  color: string;
  amount: number;
  percentage: number;
  incomeSharePercentage: number;
}

export interface AllocationBreakdown {
  totalOutflows: number;
  plannedIncome: number;
  items: AllocationSlice[];
}

export interface MemberBreakdownItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  incomeContributed: number;
  fixedChargesPaid: number;
  variableExpensesPaid: number;
  savingsContributed: number;
  expensesPaid: number;
  netBalance: number;
  incomeSharePercentage: number;
  expensesSharePercentage: number;
}

function roundPercentage(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return rounded === 0 ? 0 : rounded;
}

function toUtcMidnightMs(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/**
 * Calcule le nombre de jours restants dans le cycle et le montant quotidien disponible
 * à partir des bornes UTC de la période (insensible aux changements d'heure été/hiver).
 */
export function computeDailyBudgetMetrics(
  startDate: Date,
  endDate: Date,
  remainingToLive: number,
  referenceDate: Date = new Date()
): DailyBudgetMetrics {
  const startUtc = toUtcMidnightMs(startDate);
  const endUtc = toUtcMidnightMs(endDate);
  const refUtc = toUtcMidnightMs(referenceDate);

  const totalDays = Math.max(1, Math.round((endUtc - startUtc) / MS_PER_DAY) + 1);

  let daysRemaining: number;
  if (refUtc > endUtc) {
    daysRemaining = 0;
  } else if (refUtc <= startUtc) {
    daysRemaining = totalDays;
  } else {
    daysRemaining = Math.max(1, Math.round((endUtc - refUtc) / MS_PER_DAY) + 1);
  }

  const dailyAmount =
    daysRemaining > 0 ? Math.max(0, roundCurrency(remainingToLive / daysRemaining)) : 0;

  return {
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    referenceDate: referenceDate.toISOString(),
    totalDays,
    daysRemaining,
    remainingToLive: roundCurrency(remainingToLive),
    dailyAmount
  };
}

/**
 * Calcule la répartition des sorties (Fixe Violet, Variable Bleu, Épargne Vert)
 * en valeur absolue, en % du total des sorties et en % des revenus.
 */
export function computeAllocationBreakdown(summary: IBudgetPeriodSummary): AllocationBreakdown {
  const fixedAmount = roundCurrency(summary.plannedFixedCharges);
  const variableAmount = Math.max(0, roundCurrency(summary.spentVariables));
  const savingsAmount = roundCurrency(summary.plannedSavings);
  const totalOutflows = roundCurrency(fixedAmount + variableAmount + savingsAmount);
  const plannedIncome = roundCurrency(summary.plannedIncome);

  const toOutflowPct = (amount: number): number =>
    totalOutflows > 0 ? roundPercentage((amount / totalOutflows) * 100) : 0;
  const toIncomePct = (amount: number): number =>
    plannedIncome > 0 ? roundPercentage((amount / plannedIncome) * 100) : 0;

  return {
    totalOutflows,
    plannedIncome,
    items: [
      {
        key: 'fixed',
        label: 'Fixe',
        color: '#8B5CF6',
        amount: fixedAmount,
        percentage: toOutflowPct(fixedAmount),
        incomeSharePercentage: toIncomePct(fixedAmount)
      },
      {
        key: 'variable',
        label: 'Variable',
        color: '#3B82F6',
        amount: variableAmount,
        percentage: toOutflowPct(variableAmount),
        incomeSharePercentage: toIncomePct(variableAmount)
      },
      {
        key: 'savings',
        label: 'Épargne',
        color: '#22C55E',
        amount: savingsAmount,
        percentage: toOutflowPct(savingsAmount),
        incomeSharePercentage: toIncomePct(savingsAmount)
      }
    ]
  };
}

/**
 * Calcule l'analyse complète d'une période budgétaire pour l'onglet « Budget »
 * (Entrées et sorties d'argent, Budget quotidien, Part des dépenses, Base Zéro et Bilan par membre).
 */
export async function computePeriodAnalytics(
  periodId: string,
  userId: string | undefined,
  referenceDateRaw?: string
) {
  const { budget } = await assertPeriodAccess(periodId, userId);
  const period = await recalculatePeriodSummary(periodId);

  const [envelopes, transactions, users] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: period._id }),
    TransactionModel.find({ budgetPeriodId: period._id }),
    UserModel.find({
      _id: { $in: budget.members.map((member) => member.userId) }
    }).select('_id displayName avatarEmoji')
  ]);

  const referenceDate = referenceDateRaw ? new Date(referenceDateRaw) : new Date();
  const dailyBudget = computeDailyBudgetMetrics(
    period.startDate,
    period.endDate,
    period.summary.remainingToLive,
    referenceDate
  );
  const allocation = computeAllocationBreakdown(period.summary);

  const totalAllocated = roundCurrency(
    period.summary.plannedFixedCharges +
      period.summary.plannedEnvelopes +
      period.summary.plannedSavings
  );

  const envelopeById = new Map<string, IEnvelope>(
    envelopes.map((env) => [env._id.toString(), env])
  );
  const txBySavingsEnvelopeId = new Map<string, ITransaction[]>();
  for (const tx of transactions) {
    const env = envelopeById.get(tx.envelopeId.toString());
    if (env?.pillar === 'savings') {
      const list = txBySavingsEnvelopeId.get(env._id.toString()) ?? [];
      list.push(tx);
      txBySavingsEnvelopeId.set(env._id.toString(), list);
    }
  }

  const userById = new Map(
    users.map((u) => [
      u._id.toString(),
      { displayName: u.displayName, avatarEmoji: u.avatarEmoji }
    ])
  );

  const rawMemberStats = budget.members.map((member, index) => {
    const uid = member.userId.toString();
    const profile = userById.get(uid);

    let incomeContributed = 0;
    let fixedChargesPaid = 0;
    let variableExpensesPaid = 0;
    let savingsContributed = 0;

    for (const env of envelopes) {
      const envMemberId = env.memberId?.toString();
      if (env.pillar === 'income' && envMemberId === uid) {
        incomeContributed += env.allocatedAmount;
      } else if (env.pillar === 'fixed_charge' && envMemberId === uid) {
        fixedChargesPaid += env.allocatedAmount;
      } else if (env.pillar === 'savings') {
        const linkedTxs = txBySavingsEnvelopeId.get(env._id.toString());
        if (linkedTxs && linkedTxs.length > 0) {
          for (const tx of linkedTxs) {
            if (tx.paidByUserId.toString() === uid) {
              savingsContributed += tx.type === 'income' ? -tx.amount : tx.amount;
            }
          }
        } else if (envMemberId === uid) {
          savingsContributed += env.allocatedAmount;
        }
      }
    }

    for (const tx of transactions) {
      const env = envelopeById.get(tx.envelopeId.toString());
      if (env?.pillar === 'variable_envelope' && tx.paidByUserId.toString() === uid) {
        variableExpensesPaid += tx.type === 'income' ? -tx.amount : tx.amount;
      }
    }

    const safeIncome = Math.max(0, roundCurrency(incomeContributed));
    const safeFixed = Math.max(0, roundCurrency(fixedChargesPaid));
    const netVariable = roundCurrency(variableExpensesPaid);
    const safeSavings = Math.max(0, roundCurrency(savingsContributed));
    const expensesPaid = Math.max(0, roundCurrency(safeFixed + netVariable + safeSavings));

    return {
      userId: uid,
      displayName: profile?.displayName ?? `Membre ${index + 1}`,
      avatarEmoji: profile?.avatarEmoji ?? '🧑',
      color: member.color,
      role: member.role,
      incomeContributed: safeIncome,
      fixedChargesPaid: safeFixed,
      variableExpensesPaid: netVariable,
      savingsContributed: safeSavings,
      expensesPaid,
      netBalance: roundCurrency(safeIncome - expensesPaid)
    };
  });

  const totalMembersIncome = rawMemberStats.reduce((sum, m) => sum + m.incomeContributed, 0);
  const totalMembersExpenses = rawMemberStats.reduce((sum, m) => sum + m.expensesPaid, 0);

  const memberBreakdown: MemberBreakdownItem[] = rawMemberStats.map((item) => ({
    ...item,
    incomeSharePercentage:
      totalMembersIncome > 0
        ? roundPercentage((item.incomeContributed / totalMembersIncome) * 100)
        : 0,
    expensesSharePercentage:
      totalMembersExpenses > 0
        ? roundPercentage((item.expensesPaid / totalMembersExpenses) * 100)
        : 0
  }));

  const ageOfMoney = await computeBudgetAgeOfMoney(budget._id.toString());
  const serenityScore = await computeBudgetSerenityScore(budget, period, envelopes, ageOfMoney);
  const variableEnvelopes = envelopes.filter((item) => item.pillar === 'variable_envelope');
  const envelopeComparisons = await computeBudgetEnvelopeComparisons(
    budget._id,
    period,
    variableEnvelopes
  );
  const recalibrationSuggestions = computeEnvelopeRecalibrationSuggestions(
    envelopeComparisons,
    variableEnvelopes
  );
  const { fixedChargesVarianceSummary } = await computePeriodEnvelopesVariance(
    String(period._id),
    envelopes
  );

  return {
    periodId: period._id.toString(),
    budgetId: budget._id.toString(),
    budgetType: budget.type,
    cashFlow: {
      plannedIncome: period.summary.plannedIncome,
      plannedFixedCharges: period.summary.plannedFixedCharges,
      plannedEnvelopes: period.summary.plannedEnvelopes,
      spentVariables: period.summary.spentVariables,
      plannedSavings: period.summary.plannedSavings,
      remainingToLive: period.summary.remainingToLive
    },
    dailyBudget,
    allocation,
    zeroBased: {
      plannedIncome: period.summary.plannedIncome,
      totalAllocated,
      remainingToAllocate: period.summary.remainingToAllocate,
      isBalanced:
        period.summary.plannedIncome > 0 &&
        Math.abs(period.summary.remainingToAllocate) < 0.01
    },
    memberBreakdown,
    ageOfMoney,
    serenityScore,
    envelopeComparisons,
    recalibrationSuggestions,
    fixedChargesVarianceSummary
  };
}

/**
 * Retourne l'historique mensuel (Revenus, Fixes, Variables, Épargne) sur N mois.
 */
export async function computeBudgetTrends(budgetId: string, months: number) {
  const periods = await BudgetPeriodModel.find({ budgetId })
    .sort({ year: -1, month: -1 })
    .limit(months);

  const items = periods.reverse().map((p) => ({
    periodId: p._id.toString(),
    year: p.year,
    month: p.month,
    label: p.label,
    plannedIncome: p.summary.plannedIncome,
    plannedFixedCharges: p.summary.plannedFixedCharges,
    spentVariables: p.summary.spentVariables,
    plannedSavings: p.summary.plannedSavings
  }));

  return { months, items };
}

/**
 * Vérifie l'appartenance au budget puis retourne le résumé des tags du budget.
 */
export async function computeBudgetTagsSummaryForUser(budgetId: string, userId: string) {
  const budget = await BudgetModel.findOne({
    _id: budgetId,
    'members.userId': userId
  })
    .select('_id')
    .lean();

  if (!budget) {
    throw new AppError('Budget introuvable.', 404);
  }

  return getBudgetTagsSummary(budgetId);
}

/**
 * Vérifie l'appartenance au budget puis retourne l'analyse détaillée d'un tag.
 */
export async function computeBudgetTagDetailForUser(
  budgetId: string,
  userId: string,
  tag: string
) {
  const budget = await BudgetModel.findOne({
    _id: budgetId,
    'members.userId': userId
  })
    .select('_id')
    .lean();

  if (!budget) {
    throw new AppError('Budget introuvable.', 404);
  }

  return getBudgetTagDetailAnalytics(budgetId, tag);
}

/**
 * Retourne le calendrier prévisionnel d'une période pour l'utilisateur authentifié.
 */
export async function computePeriodCalendarForUser(
  periodId: string,
  userId: string,
  referenceDateParam?: string
) {
  const referenceDate = referenceDateParam ? new Date(referenceDateParam) : new Date();
  return getPeriodCalendar(periodId, userId, referenceDate);
}

/**
 * Retourne le bilan annuel (Wrapped) d'un budget pour l'utilisateur authentifié.
 */
export async function computeBudgetWrappedForUser(
  budgetId: string,
  userId: string,
  yearParam?: string
) {
  const year = yearParam ? Number.parseInt(yearParam, 10) : undefined;
  return getAnnualWrapped(budgetId, userId, Number.isFinite(year) ? year : undefined);
}

```

---

## `backend/src/services/annualWrapped.service.ts`

```ts
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel, type ITransaction } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { roundCurrency } from './zeroBasedBudget.service';

export interface WrappedTopEnvelope {
  name: string;
  icon: string;
  color: string;
  totalSpent: number;
}

export interface WrappedBestMonth {
  periodId: string;
  label: string;
  month: number;
  remainingToLive: number;
}

export interface WrappedTagItem {
  tag: string;
  totalSpent: number;
  count: number;
}

export interface WrappedMemberItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  incomeContributed: number;
  expensesPaid: number;
}

export interface AnnualWrappedResponse {
  budgetId: string;
  budgetName: string;
  budgetType: 'personal' | 'shared';
  year: number;
  availableYears: number[];
  periodsCount: number;
  macro: {
    totalIncome: number;
    totalFixedCharges: number;
    totalVariableSpent: number;
    totalSaved: number;
    savingsRate: number;
  };
  highlights: {
    bestMonth: WrappedBestMonth | null;
    topEnvelopes: WrappedTopEnvelope[];
    bestControlledEnvelope: {
      name: string;
      icon: string;
      usagePercentage: number;
    } | null;
    zeroBasedScore: number;
  };
  topTags: WrappedTagItem[];
  memberBreakdown: WrappedMemberItem[];
  patrimoine?: {
    totalAssets: number;
    totalLiabilities: number;
    netWorth: number;
  };
}

export async function getAnnualWrapped(
  budgetId: string,
  userId: string,
  requestedYear?: number
): Promise<AnnualWrappedResponse> {
  const budget = await BudgetModel.findOne({
    _id: budgetId,
    'members.userId': userId,
  }).lean();

  if (!budget) {
    throw new Error('Budget introuvable ou accès refusé.');
  }

  const allPeriods = await BudgetPeriodModel.find({ budgetId })
    .select('_id year month label summary')
    .sort({ year: 1, month: 1 })
    .lean();

  const availableYears = Array.from(new Set(allPeriods.map((p) => p.year))).sort(
    (a, b) => a - b
  );
  const year = requestedYear ?? new Date().getUTCFullYear();
  const periods = allPeriods.filter((p) => p.year === year);

  if (periods.length === 0) {
    return {
      budgetId: String(budget._id),
      budgetName: budget.name,
      budgetType: budget.type as 'personal' | 'shared',
      year,
      availableYears,
      periodsCount: 0,
      macro: {
        totalIncome: 0,
        totalFixedCharges: 0,
        totalVariableSpent: 0,
        totalSaved: 0,
        savingsRate: 0,
      },
      highlights: {
        bestMonth: null,
        topEnvelopes: [],
        bestControlledEnvelope: null,
        zeroBasedScore: 0,
      },
      topTags: [],
      memberBreakdown: [],
    };
  }

  const periodIds = periods.map((p) => p._id);

  const [envelopes, transactions, assetAccounts] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: { $in: periodIds } }).lean<IEnvelope[]>(),
    TransactionModel.find({ budgetPeriodId: { $in: periodIds } }).lean<ITransaction[]>(),
    AssetAccountModel.find({ budgetId }).lean(),
  ]);

  let totalAssets = 0;
  let totalLiabilities = 0;
  for (const acc of assetAccounts) {
    if (acc.category === 'liability') {
      totalLiabilities += acc.currentBalance || 0;
    } else {
      totalAssets += acc.currentBalance || 0;
    }
  }
  totalAssets = roundCurrency(totalAssets);
  totalLiabilities = roundCurrency(totalLiabilities);

  let totalIncome = 0;
  let totalFixedCharges = 0;
  let totalVariableSpent = 0;
  let totalSaved = 0;

  const envAgg = new Map<
    string,
    { name: string; icon: string; color: string; allocated: number; spent: number }
  >();

  for (const env of envelopes) {
    if (env.pillar === 'income') {
      totalIncome += env.allocatedAmount || 0;
    } else if (env.pillar === 'fixed_charge') {
      totalFixedCharges += env.allocatedAmount || 0;
    } else if (env.pillar === 'savings') {
      totalSaved += env.allocatedAmount || 0;
    } else if (env.pillar === 'variable_envelope') {
      const spent = env.spentOrPaidAmount || 0;
      totalVariableSpent += spent;
      const key = env.name.trim().toLowerCase();
      const prev = envAgg.get(key) ?? {
        name: env.name,
        icon: env.icon || '🛒',
        color: env.color || '#3B82F6',
        allocated: 0,
        spent: 0,
      };
      prev.allocated += env.allocatedAmount || 0;
      prev.spent += spent;
      envAgg.set(key, prev);
    }
  }

  totalIncome = roundCurrency(totalIncome);
  totalFixedCharges = roundCurrency(totalFixedCharges);
  totalVariableSpent = roundCurrency(totalVariableSpent);
  totalSaved = roundCurrency(totalSaved);

  const savingsRate =
    totalIncome > 0 ? Math.round((totalSaved / totalIncome) * 1000) / 10 : 0;

  // Meilleur mois & score Base Zéro
  let bestMonth: WrappedBestMonth | null = null;
  let zeroBasedScore = 0;

  for (const p of periods) {
    const rtl = p.summary?.remainingToLive ?? 0;
    const rta = p.summary?.remainingToAllocate ?? 0;
    if (Math.abs(rta) < 0.01) {
      zeroBasedScore += 1;
    }
    if (!bestMonth || rtl > bestMonth.remainingToLive) {
      bestMonth = {
        periodId: String(p._id),
        label: p.label,
        month: p.month,
        remainingToLive: roundCurrency(rtl),
      };
    }
  }

  // Top 3 enveloppes les plus dépensées
  const topEnvelopes: WrappedTopEnvelope[] = Array.from(envAgg.values())
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 3)
    .map((e) => ({
      name: e.name,
      icon: e.icon,
      color: e.color,
      totalSpent: roundCurrency(e.spent),
    }));

  // Enveloppe la mieux maîtrisée (alloué > 0 et <= 100%, la plus proche ou sous contrôle)
  const controlledCandidates = Array.from(envAgg.values())
    .filter((e) => e.allocated > 0 && e.spent <= e.allocated)
    .map((e) => ({
      name: e.name,
      icon: e.icon,
      usagePercentage: Math.round((e.spent / e.allocated) * 100),
    }))
    .sort((a, b) => a.usagePercentage - b.usagePercentage);

  const bestControlledEnvelope = controlledCandidates[0] ?? null;

  // Top tags
  const tagMap = new Map<string, { totalSpent: number; count: number }>();
  for (const tx of transactions) {
    for (const tag of tx.tags ?? []) {
      const prev = tagMap.get(tag) ?? { totalSpent: 0, count: 0 };
      prev.totalSpent += tx.amount || 0;
      prev.count += 1;
      tagMap.set(tag, prev);
    }
  }
  const topTags: WrappedTagItem[] = Array.from(tagMap.entries())
    .map(([tag, info]) => ({
      tag,
      totalSpent: roundCurrency(info.totalSpent),
      count: info.count,
    }))
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  // Bilan par membre si budget partagé
  const memberBreakdown: WrappedMemberItem[] = [];
  if (budget.type === 'shared' && budget.members?.length) {
    const memberIds = budget.members.map((m) => String(m.userId));
    const users = await UserModel.find({ _id: { $in: memberIds } })
      .select('_id displayName avatarEmoji')
      .lean();
    const userMap = new Map(users.map((u) => [String(u._id), u]));

    const stats = new Map<string, { income: number; expenses: number }>();
    for (const id of memberIds) {
      stats.set(id, { income: 0, expenses: 0 });
    }

    for (const env of envelopes) {
      const mId = env.memberId ? String(env.memberId) : null;
      if (!mId || !stats.has(mId)) continue;
      const entry = stats.get(mId)!;
      if (env.pillar === 'income') entry.income += env.allocatedAmount || 0;
      if (env.pillar === 'fixed_charge') entry.expenses += env.allocatedAmount || 0;
    }

    for (const tx of transactions) {
      const mId = tx.paidByUserId ? String(tx.paidByUserId) : null;
      if (!mId || !stats.has(mId)) continue;
      stats.get(mId)!.expenses += tx.amount || 0;
    }

    for (const id of memberIds) {
      const u = userMap.get(id);
      const st = stats.get(id)!;
      memberBreakdown.push({
        userId: id,
        displayName: u?.displayName || 'Membre',
        avatarEmoji: u?.avatarEmoji || '👤',
        incomeContributed: roundCurrency(st.income),
        expensesPaid: roundCurrency(st.expenses),
      });
    }
  }

  return {
    budgetId: String(budget._id),
    budgetName: budget.name,
    budgetType: budget.type as 'personal' | 'shared',
    year,
    availableYears,
    periodsCount: periods.length,
    macro: {
      totalIncome,
      totalFixedCharges,
      totalVariableSpent,
      totalSaved,
      savingsRate,
    },
    highlights: {
      bestMonth,
      topEnvelopes,
      bestControlledEnvelope,
      zeroBasedScore,
    },
    topTags,
    memberBreakdown,
    patrimoine: {
      totalAssets,
      totalLiabilities,
      netWorth: roundCurrency(totalAssets - totalLiabilities),
    },
  };
}

```

---

## `backend/src/services/anomalyDetection.service.ts`

```ts
import { Types } from 'mongoose';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';

export interface DetectedAnomalyItem {
  transactionId: string;
  envelopeId: string;
  envelopeName: string;
  label: string;
  amount: number;
  date: string;
  severity: 'info' | 'warning';
  reason: string;
}

export interface EnvelopeAnomalyThreshold {
  median: number;
  historyCount: number;
  warningThreshold: number | null;
}

export interface PeriodAnomaliesResult {
  anomalies: DetectedAnomalyItem[];
  envelopeThresholds: Record<string, EnvelopeAnomalyThreshold>;
}

export function computeMedian(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round(((sorted[mid - 1]! + sorted[mid]!) / 2) * 100) / 100;
  }
  return Math.round(sorted[mid]! * 100) / 100;
}

function normalizeLabel(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export async function detectPeriodAnomalies(params: {
  budgetId: Types.ObjectId;
  periodId: Types.ObjectId;
}): Promise<PeriodAnomaliesResult> {
  const { budgetId, periodId } = params;

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const [periodEnvelopes, periodTxs, historicalTxs] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: periodId, pillar: 'variable_envelope' }).select(
      'name allocatedAmount rolloverAmount spentOrPaidAmount'
    ),
    TransactionModel.find({ budgetPeriodId: periodId, type: 'expense' }).sort({ date: -1 }),
    TransactionModel.find({
      budgetId,
      budgetPeriodId: { $ne: periodId },
      type: 'expense',
      date: { $gte: sixMonthsAgo }
    }).select('envelopeId label amount')
  ]);

  const envelopeById = new Map(periodEnvelopes.map((e) => [e._id.toString(), e]));

  // Grouper l'historique par nom d'enveloppe normalisé + par enveloppeId
  const historyAmountsByEnvId = new Map<string, number[]>();
  const historicalLabels = new Set<string>();

  for (const tx of historicalTxs) {
    historicalLabels.add(normalizeLabel(tx.label));
    const envId = tx.envelopeId.toString();
    const list = historyAmountsByEnvId.get(envId) ?? [];
    list.push(tx.amount);
    historyAmountsByEnvId.set(envId, list);
  }

  // Inclure aussi les transactions de la période courante si l'historique est encore court
  for (const tx of periodTxs) {
    const envId = tx.envelopeId.toString();
    const list = historyAmountsByEnvId.get(envId) ?? [];
    list.push(tx.amount);
    historyAmountsByEnvId.set(envId, list);
  }

  const envelopeThresholds: Record<string, EnvelopeAnomalyThreshold> = {};
  for (const env of periodEnvelopes) {
    const envId = env._id.toString();
    const amounts = historyAmountsByEnvId.get(envId) ?? [];
    const median = computeMedian(amounts);
    const historyCount = amounts.length;
    envelopeThresholds[envId] = {
      median,
      historyCount,
      warningThreshold: historyCount >= 5 && median > 0 ? Math.round(median * 2 * 100) / 100 : null
    };
  }

  const anomalies: DetectedAnomalyItem[] = [];

  for (const tx of periodTxs) {
    if (tx.isAnomalyDismissed) continue;

    const envId = tx.envelopeId.toString();
    const env = envelopeById.get(envId);
    if (!env) continue;

    const threshold = envelopeThresholds[envId];
    const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
    const reasons: string[] = [];
    let severity: 'info' | 'warning' = 'info';

    if (threshold?.warningThreshold && tx.amount > threshold.warningThreshold) {
      const ratio = Math.round((tx.amount / threshold.median) * 10) / 10;
      reasons.push(`${ratio}x superieur a la mediane habituelle (${threshold.median.toFixed(2)} EUR)`);
      severity = 'warning';
    }

    if (available > 0 && tx.amount > available * 0.5) {
      reasons.push(`Consomme plus de 50 % du budget de l'enveloppe`);
      severity = 'warning';
    }

    const normLabel = normalizeLabel(tx.label);
    if (historicalTxs.length >= 5 && !historicalLabels.has(normLabel) && tx.amount >= 100) {
      reasons.push('Nouveau libelle avec un montant eleve (>= 100 EUR)');
    }

    if (reasons.length > 0) {
      anomalies.push({
        transactionId: tx._id.toString(),
        envelopeId: envId,
        envelopeName: env.name,
        label: tx.label,
        amount: tx.amount,
        date: tx.date.toISOString(),
        severity,
        reason: reasons[0]!
      });
    }
  }

  return { anomalies, envelopeThresholds };
}

```

---

## `backend/src/services/auth.service.ts`

```ts
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { env } from '../config/env';
import { invalidateTokenVersionCache } from '../middlewares/auth.middleware';
import { AppError } from '../middlewares/error.middleware';
import { BudgetModel, type IBudget } from '../models/Budget.model';
import {
  UserModel,
  type BudgetSubViewId,
  type IDashboardLayout,
  type IUser
} from '../models/User.model';
import { deleteUserAccountCascade } from './accountDeletion.service';
import { sendPasswordResetCodeEmail } from './email.service';

const RECOVERY_KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export interface RegisterUserInput {
  email: string;
  password: string;
  displayName: string;
  avatarEmoji?: string;
  budgetStartDay?: number;
  inviteCode?: string;
}

export interface UpdateUserProfileInput {
  displayName?: string;
  avatarEmoji?: string;
  hasCompletedOnboarding?: boolean;
  budgetStartDay?: number;
  theme?: 'light' | 'dark';
  defaultTab?: 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
  budgetViewMode?: 'essential' | 'advanced';
  dashboardLayout?: IDashboardLayout | null;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: 'fr' | 'en';
  currency?: 'EUR';
}

export interface UpdateUserPasswordInput {
  authenticatedUserId?: string;
  email?: string;
  currentPassword?: string;
  recoveryKey?: string;
  emailCode?: string;
  newPassword: string;
}

/**
 * Génère une clé de récupération personnelle au format `EPAR-XXXX-XXXX`.
 */
export function generateRecoveryKey(): string {
  const bytes = crypto.randomBytes(8);
  let raw = '';
  for (let i = 0; i < 8; i += 1) {
    raw += RECOVERY_KEY_ALPHABET[bytes[i] % RECOVERY_KEY_ALPHABET.length];
  }
  return `EPAR-${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
}

/**
 * Normalise une clé de récupération saisie par l'utilisateur (majuscules, alphanumérique uniquement).
 */
export function normalizeRecoveryKey(rawKey: string): string {
  return rawKey.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Construit un indice masqué (`EPAR-••••-XXXX`) stockable en base sans exposer la clé.
 */
export function buildRecoveryKeyHint(key: string): string {
  return `EPAR-••••-${key.slice(-4)}`;
}

/**
 * Vérifie en temps constant le code d'invitation de production (`REGISTRATION_INVITE_CODE`).
 */
export function isValidRegistrationInviteCode(
  providedCode: string | undefined,
  expectedCode: string | undefined = env.REGISTRATION_INVITE_CODE
): boolean {
  if (!expectedCode) {
    return true;
  }
  const actual = (providedCode ?? '').trim();
  if (!actual) {
    return false;
  }
  const expectedBuf = Buffer.from(expectedCode, 'utf8');
  const actualBuf = Buffer.from(actual, 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

/**
 * Hashe un secret (mot de passe ou clé de récupération) avec le coût bcrypt configuré.
 */
export async function hashSecret(plainText: string): Promise<string> {
  return bcrypt.hash(plainText, env.BCRYPT_SALT_ROUNDS);
}

/**
 * Compare un secret en clair avec son empreinte bcrypt.
 */
export async function verifySecret(plainText: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainText, hash);
}

/**
 * Inscrit un nouvel utilisateur et crée automatiquement son premier `Budget Perso`.
 */
export async function registerUser(
  input: RegisterUserInput
): Promise<{ user: IUser; defaultBudget: IBudget; recoveryKey: string }> {
  if (!isValidRegistrationInviteCode(input.inviteCode)) {
    throw new AppError("Code d'accès d'inscription invalide ou manquant", 403);
  }

  const existingUser = await UserModel.findOne({ email: input.email });
  if (existingUser) {
    throw new AppError('Un compte existe déjà avec cette adresse e-mail', 409);
  }

  const passwordHash = await hashSecret(input.password);
  const recoveryKey = generateRecoveryKey();
  const recoveryKeyHash = await hashSecret(normalizeRecoveryKey(recoveryKey));
  const recoveryKeyHint = buildRecoveryKeyHint(recoveryKey);
  const startDay = input.budgetStartDay ?? 1;

  const user = await UserModel.create({
    email: input.email,
    passwordHash,
    recoveryKeyHash,
    recoveryKeyHint,
    tokenVersion: 0,
    displayName: input.displayName,
    avatarEmoji: input.avatarEmoji ?? '🧑',
    hasCompletedOnboarding: false,
    preferences: {
      currency: 'EUR',
      budgetStartDay: startDay,
      theme: 'light'
    }
  });

  const defaultBudget = await BudgetModel.create({
    name: 'Budget Perso',
    type: 'personal',
    ownerId: user._id,
    contributionMode: 'equal_50_50',
    members: [
      {
        userId: user._id,
        role: 'owner',
        color: '#7C3AED',
        declaredMonthlyIncome: 0,
        joinedAt: new Date()
      }
    ],
    budgetStartDay: startDay
  });

  return { user, defaultBudget, recoveryKey };
}

/**
 * Vérifie les identifiants e-mail/mot de passe et retourne l'utilisateur authentifié.
 */
export async function authenticateUser(email: string, password: string): Promise<IUser> {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new AppError('E-mail ou mot de passe incorrect', 401);
  }

  const isValid = await verifySecret(password, user.passwordHash);
  if (!isValid) {
    throw new AppError('E-mail ou mot de passe incorrect', 401);
  }

  return user;
}

/**
 * Récupère un utilisateur par son identifiant ou lève une erreur 404.
 */
export async function getUserByIdOrFail(userId: string | undefined): Promise<IUser> {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new AppError('Utilisateur introuvable', 404);
  }
  return user;
}

/**
 * Met à jour le profil, l'état d'onboarding et les préférences de l'utilisateur.
 */
export async function updateUserProfile(
  userId: string | undefined,
  payload: UpdateUserProfileInput
): Promise<IUser> {
  const user = await getUserByIdOrFail(userId);

  if (payload.displayName !== undefined) user.displayName = payload.displayName;
  if (payload.avatarEmoji !== undefined) user.avatarEmoji = payload.avatarEmoji;
  if (payload.hasCompletedOnboarding !== undefined) {
    user.hasCompletedOnboarding = payload.hasCompletedOnboarding;
  }
  if (payload.budgetStartDay !== undefined) {
    user.preferences.budgetStartDay = payload.budgetStartDay;
  }
  if (payload.theme !== undefined) user.preferences.theme = payload.theme;
  if (payload.currency !== undefined) user.preferences.currency = payload.currency;
  if (payload.defaultTab !== undefined) user.preferences.defaultTab = payload.defaultTab;
  if (payload.budgetViewMode !== undefined) {
    user.preferences.budgetViewMode = payload.budgetViewMode;
  }
  if (payload.dashboardLayout !== undefined) {
    if (payload.dashboardLayout === null) {
      user.preferences.dashboardLayout = undefined;
    } else {
      user.preferences.dashboardLayout = {
        ...(payload.dashboardLayout.order !== undefined
          ? { order: payload.dashboardLayout.order }
          : {}),
        ...(payload.dashboardLayout.hidden !== undefined
          ? { hidden: payload.dashboardLayout.hidden }
          : {}),
        ...(payload.dashboardLayout.hiddenSubViews !== undefined
          ? { hiddenSubViews: payload.dashboardLayout.hiddenSubViews }
          : {})
      };
    }
    user.markModified('preferences');
  }
  if (payload.pinnedEnvelopeNames !== undefined) {
    user.preferences.pinnedEnvelopeNames = payload.pinnedEnvelopeNames;
    user.markModified('preferences');
  }
  if (payload.defaultBudgetSubView !== undefined) {
    user.preferences.defaultBudgetSubView = payload.defaultBudgetSubView;
  }
  if (payload.language !== undefined) user.preferences.language = payload.language;

  await user.save();

  if (payload.budgetStartDay !== undefined) {
    const primaryPersonalBudget = await BudgetModel.findOne({
      ownerId: user._id,
      type: 'personal'
    }).sort({ createdAt: 1 });

    if (primaryPersonalBudget) {
      primaryPersonalBudget.budgetStartDay = payload.budgetStartDay;
      await primaryPersonalBudget.save();
    }
  }

  return user;
}

/**
 * Génère une nouvelle clé de récupération personnelle et révoque la précédente.
 */
export async function regenerateUserRecoveryKey(
  userId: string | undefined
): Promise<{ user: IUser; recoveryKey: string }> {
  const user = await getUserByIdOrFail(userId);
  const recoveryKey = generateRecoveryKey();
  user.recoveryKeyHash = await hashSecret(normalizeRecoveryKey(recoveryKey));
  user.recoveryKeyHint = buildRecoveryKeyHint(recoveryKey);
  await user.save();
  return { user, recoveryKey };
}

/**
 * Génère et envoie un code de réinitialisation à 6 chiffres par e-mail (réponse neutre).
 */
export async function sendUserPasswordResetCode(email: string): Promise<{ ttlMinutes: number }> {
  const user = await UserModel.findOne({ email });
  const ttlMinutes = env.PASSWORD_RESET_CODE_TTL_MINUTES;

  if (user) {
    const code = crypto.randomInt(100000, 1000000).toString();
    user.resetEmailCodeHash = await hashSecret(code);
    user.resetEmailCodeExpiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
    user.resetEmailCodeAttempts = 0;
    await user.save();

    await sendPasswordResetCodeEmail({
      to: user.email,
      displayName: user.displayName,
      code,
      ttlMinutes
    });
  }

  return { ttlMinutes };
}

async function applyNewPasswordAndRevokeSessions(user: IUser, newPassword: string): Promise<void> {
  user.passwordHash = await hashSecret(newPassword);
  user.resetEmailCodeHash = undefined;
  user.resetEmailCodeExpiresAt = undefined;
  user.resetEmailCodeAttempts = 0;
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  await user.save();
  invalidateTokenVersionCache(user._id.toString());
}

/**
 * Met à jour le mot de passe (session active ou réinitialisation par clé/code e-mail/mot de passe actuel)
 * et incrémente `tokenVersion`.
 */
export async function updateUserPassword(
  input: UpdateUserPasswordInput
): Promise<{ user: IUser; shouldRefreshSession: boolean }> {
  const { authenticatedUserId, email, currentPassword, recoveryKey, emailCode, newPassword } =
    input;

  if (authenticatedUserId) {
    if (!currentPassword) {
      throw new AppError('Le mot de passe actuel est requis', 400);
    }
    const user = await getUserByIdOrFail(authenticatedUserId);
    const matches = await verifySecret(currentPassword, user.passwordHash);
    if (!matches) {
      throw new AppError('Mot de passe actuel incorrect', 401);
    }

    await applyNewPasswordAndRevokeSessions(user, newPassword);
    return { user, shouldRefreshSession: true };
  }

  if (!email) {
    throw new AppError('L’adresse e-mail est requise pour réinitialiser le mot de passe', 400);
  }

  if (!recoveryKey && !emailCode && !currentPassword) {
    throw new AppError(
      'La clé de récupération, le code e-mail ou le mot de passe actuel est requis pour réinitialiser le mot de passe',
      401
    );
  }

  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new AppError(
      recoveryKey
        ? 'Clé de récupération invalide'
        : emailCode
          ? 'Code de réinitialisation invalide ou expiré'
          : 'E-mail ou mot de passe actuel incorrect',
      401
    );
  }

  if (recoveryKey) {
    const normalized = normalizeRecoveryKey(recoveryKey);
    const matchesRecovery =
      Boolean(user.recoveryKeyHash) && (await verifySecret(normalized, user.recoveryKeyHash!));
    if (!matchesRecovery) {
      throw new AppError('Clé de récupération invalide', 401);
    }
  } else if (emailCode) {
    if (!user.resetEmailCodeHash || !user.resetEmailCodeExpiresAt) {
      throw new AppError('Code de réinitialisation invalide ou expiré', 401);
    }

    if (user.resetEmailCodeExpiresAt.getTime() < Date.now()) {
      user.resetEmailCodeHash = undefined;
      user.resetEmailCodeExpiresAt = undefined;
      user.resetEmailCodeAttempts = 0;
      await user.save();
      throw new AppError(
        'Le code de réinitialisation a expiré. Demandez un nouveau code par e-mail.',
        410
      );
    }

    const maxAttempts = env.PASSWORD_RESET_MAX_ATTEMPTS;

    if ((user.resetEmailCodeAttempts ?? 0) >= maxAttempts) {
      user.resetEmailCodeHash = undefined;
      user.resetEmailCodeExpiresAt = undefined;
      user.resetEmailCodeAttempts = 0;
      await user.save();
      throw new AppError(
        'Trop de tentatives erronées. Veuillez demander un nouveau code par e-mail.',
        429
      );
    }

    const matchesCode = await verifySecret(emailCode, user.resetEmailCodeHash);
    if (!matchesCode) {
      user.resetEmailCodeAttempts = (user.resetEmailCodeAttempts ?? 0) + 1;
      if (user.resetEmailCodeAttempts >= maxAttempts) {
        user.resetEmailCodeHash = undefined;
        user.resetEmailCodeExpiresAt = undefined;
        user.resetEmailCodeAttempts = 0;
        await user.save();
        throw new AppError(
          'Trop de tentatives erronées. Veuillez demander un nouveau code par e-mail.',
          429
        );
      }
      await user.save();
      throw new AppError('Code de réinitialisation invalide', 401);
    }
  } else if (currentPassword) {
    const matchesCurrent = await verifySecret(currentPassword, user.passwordHash);
    if (!matchesCurrent) {
      throw new AppError('Mot de passe actuel incorrect', 401);
    }
  }

  await applyNewPasswordAndRevokeSessions(user, newPassword);
  return { user, shouldRefreshSession: false };
}

/**
 * Vérifie le mot de passe actuel et supprime définitivement le compte et ses données (RGPD Art. 17).
 */
export async function deleteUserAccount(userId: string | undefined, currentPassword: string) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  const user = await getUserByIdOrFail(userId);
  const matchesPassword = await verifySecret(currentPassword, user.passwordHash);
  if (!matchesPassword) {
    throw new AppError('Mot de passe actuel incorrect', 401);
  }

  const summary = await deleteUserAccountCascade(user._id.toString());
  invalidateTokenVersionCache(user._id.toString());
  return summary;
}

```

---

## `backend/src/services/behavioralInsights.service.ts`

```ts
import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { normalizeLabel } from './smartCategorizer.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_NAMES_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

export interface RhythmTransactionInput {
  id: string;
  amount: number;
  reimbursedAmount?: number;
  date: Date;
  envelopeName: string;
  periodId: string;
}

export interface RhythmPeriodInput {
  id: string;
  startDate: Date;
  endDate: Date;
}

export interface PeakDayInsight {
  dayOfWeek: number;
  dayName: string;
  averageAmount: number;
  ratioToAverage: number;
  transactionCount: number;
}

export interface FrontLoadedEnvelopeInsight {
  envelopeName: string;
  earlySharePercent: number;
  cyclesObserved: number;
}

export interface SpendingRhythmResult {
  peakDays: PeakDayInsight[];
  frontLoadedEnvelopes: FrontLoadedEnvelopeInsight[];
}

export interface MonthlyTotalInput {
  year: number;
  month: number;
  totalSpent: number;
}

export interface SeasonalPeakMonth {
  year: number;
  month: number;
  totalSpent: number;
  baselineAmount: number;
  surplusAmount: number;
  seasonalIndex: number;
}

export interface SeasonalityResult {
  hasEnoughHistory: boolean;
  monthsAnalyzed: number;
  baselineMonthly: number;
  peakMonths: SeasonalPeakMonth[];
  suggestedMonthlySinkingFund: number;
  annualSurplusTotal: number;
}

export interface ReimbursementDelayInput {
  reimbursementFrom: string;
  expenseDate: Date;
  reimbursedAt: Date;
}

export interface ReimbursementDelayInsight {
  sourceKey: string;
  sourceLabel: string;
  count: number;
  averageDays: number;
  medianDays: number;
}

export interface BehavioralInsightsResult {
  spendingRhythm: SpendingRhythmResult;
  seasonality: SeasonalityResult;
  reimbursementDelays: ReimbursementDelayInsight[];
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function netAmount(tx: Pick<RhythmTransactionInput, 'amount' | 'reimbursedAmount'>): number {
  return roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));
}

/**
 * 1. Rythme de dépense par jour de la semaine & phase du cycle (J1–J10).
 */
export function computeSpendingRhythm(
  transactions: RhythmTransactionInput[],
  periods: RhythmPeriodInput[]
): SpendingRhythmResult {
  const periodMap = new Map(periods.map((p) => [p.id, p]));

  const dayTotals = new Map<number, { sum: number; count: number }>();
  let globalSum = 0;
  let globalCount = 0;

  // Par enveloppe normalisée et par période : part J1-J10
  const envCycleMap = new Map<
    string,
    { displayName: string; byPeriod: Map<string, { early: number; total: number }> }
  >();

  for (const tx of transactions) {
    const amount = netAmount(tx);
    if (amount <= 0) continue;

    const dow = tx.date.getUTCDay();
    const dEntry = dayTotals.get(dow) ?? { sum: 0, count: 0 };
    dEntry.sum += amount;
    dEntry.count += 1;
    dayTotals.set(dow, dEntry);

    globalSum += amount;
    globalCount += 1;

    const period = periodMap.get(tx.periodId);
    if (period && tx.envelopeName) {
      const envKey = normalizeLabel(tx.envelopeName);
      if (envKey.length >= 2) {
        let envEntry = envCycleMap.get(envKey);
        if (!envEntry) {
          envEntry = { displayName: tx.envelopeName, byPeriod: new Map() };
          envCycleMap.set(envKey, envEntry);
        }
        const cycle = envEntry.byPeriod.get(tx.periodId) ?? { early: 0, total: 0 };
        cycle.total += amount;
        const elapsedDays = Math.floor((tx.date.getTime() - period.startDate.getTime()) / DAY_MS) + 1;
        if (elapsedDays >= 1 && elapsedDays <= 10) {
          cycle.early += amount;
        }
        envEntry.byPeriod.set(tx.periodId, cycle);
      }
    }
  }

  const peakDays: PeakDayInsight[] = [];
  if (globalCount > 0) {
    const overallAvg = globalSum / globalCount;
    for (const [dow, stats] of dayTotals.entries()) {
      if (stats.count < 4) continue;
      const dayAvg = stats.sum / stats.count;
      const ratio = overallAvg > 0 ? dayAvg / overallAvg : 0;
      if (ratio >= 1.6) {
        peakDays.push({
          dayOfWeek: dow,
          dayName: DAY_NAMES_FR[dow] ?? '',
          averageAmount: roundCurrency(dayAvg),
          ratioToAverage: Math.round(ratio * 10) / 10,
          transactionCount: stats.count
        });
      }
    }
    peakDays.sort((a, b) => b.ratioToAverage - a.ratioToAverage);
  }

  const frontLoadedEnvelopes: FrontLoadedEnvelopeInsight[] = [];
  for (const envEntry of envCycleMap.values()) {
    const shares: number[] = [];
    for (const cycle of envEntry.byPeriod.values()) {
      if (cycle.total <= 0) continue;
      const share = cycle.early / cycle.total;
      if (share >= 0.45) {
        shares.push(share);
      }
    }
    if (shares.length >= 2) {
      const avgShare = shares.reduce((s, v) => s + v, 0) / shares.length;
      frontLoadedEnvelopes.push({
        envelopeName: envEntry.displayName,
        earlySharePercent: Math.round(avgShare * 100),
        cyclesObserved: shares.length
      });
    }
  }
  frontLoadedEnvelopes.sort((a, b) => b.earlySharePercent - a.earlySharePercent);

  return { peakDays, frontLoadedEnvelopes };
}

/**
 * 2. Saisonnalité multi-mois & mensualité de lissage (sinking fund).
 */
export function computeSeasonalityAndSinkingFund(
  monthlyTotals: MonthlyTotalInput[]
): SeasonalityResult {
  const valid = monthlyTotals.filter((m) => m.totalSpent > 0);
  if (valid.length < 6) {
    return {
      hasEnoughHistory: false,
      monthsAnalyzed: valid.length,
      baselineMonthly: 0,
      peakMonths: [],
      suggestedMonthlySinkingFund: 0,
      annualSurplusTotal: 0
    };
  }

  const baselineMonthly = roundCurrency(median(valid.map((m) => m.totalSpent)));
  if (baselineMonthly <= 0) {
    return {
      hasEnoughHistory: false,
      monthsAnalyzed: valid.length,
      baselineMonthly: 0,
      peakMonths: [],
      suggestedMonthlySinkingFund: 0,
      annualSurplusTotal: 0
    };
  }

  const peakMonths: SeasonalPeakMonth[] = [];
  for (const m of valid) {
    const index = m.totalSpent / baselineMonthly;
    const surplus = roundCurrency(m.totalSpent - baselineMonthly);
    if (index >= 1.2 && surplus >= 80) {
      peakMonths.push({
        year: m.year,
        month: m.month,
        totalSpent: roundCurrency(m.totalSpent),
        baselineAmount: baselineMonthly,
        surplusAmount: surplus,
        seasonalIndex: Math.round(index * 100) / 100
      });
    }
  }

  const annualSurplusTotal = roundCurrency(
    peakMonths.reduce((sum, p) => sum + p.surplusAmount, 0)
  );
  const suggestedMonthlySinkingFund =
    peakMonths.length > 0 ? roundCurrency(annualSurplusTotal / 12) : 0;

  return {
    hasEnoughHistory: true,
    monthsAnalyzed: valid.length,
    baselineMonthly,
    peakMonths: peakMonths.sort((a, b) => b.surplusAmount - a.surplusAmount),
    suggestedMonthlySinkingFund,
    annualSurplusTotal
  };
}

/**
 * 3. Délai moyen & médian de remboursement par organisme / contact.
 */
export function computeReimbursementDelays(
  reimbursedTransactions: ReimbursementDelayInput[],
  minCount = 2
): ReimbursementDelayInsight[] {
  const grouped = new Map<string, { label: string; delays: number[] }>();

  for (const tx of reimbursedTransactions) {
    const label = tx.reimbursementFrom.trim();
    const key = normalizeLabel(label);
    if (key.length < 2) continue;

    const rawDays = (tx.reimbursedAt.getTime() - tx.expenseDate.getTime()) / DAY_MS;
    const delayDays = Math.max(0, Math.round(rawDays));

    const entry = grouped.get(key) ?? { label, delays: [] };
    entry.delays.push(delayDays);
    grouped.set(key, entry);
  }

  const insights: ReimbursementDelayInsight[] = [];
  for (const [key, entry] of grouped.entries()) {
    if (entry.delays.length < minCount) continue;
    const avg = entry.delays.reduce((s, v) => s + v, 0) / entry.delays.length;
    insights.push({
      sourceKey: key,
      sourceLabel: entry.label,
      count: entry.delays.length,
      averageDays: Math.round(avg),
      medianDays: Math.round(median(entry.delays))
    });
  }

  return insights.sort((a, b) => b.averageDays - a.averageDays);
}

export async function getBehavioralInsightsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
}): Promise<BehavioralInsightsResult> {
  const { budgetId, periodId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const budgetObjId = new Types.ObjectId(budgetId);
  const anchorPeriod = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: budgetObjId
  })
    .select('endDate')
    .lean();

  const periods = await BudgetPeriodModel.find({
    budgetId: budgetObjId,
    ...(anchorPeriod ? { endDate: { $lte: anchorPeriod.endDate } } : {})
  })
    .sort({ endDate: -1 })
    .limit(12)
    .select('_id year month startDate endDate')
    .lean();

  if (periods.length === 0) {
    return {
      spendingRhythm: { peakDays: [], frontLoadedEnvelopes: [] },
      seasonality: computeSeasonalityAndSinkingFund([]),
      reimbursementDelays: []
    };
  }

  const periodIds = periods.map((p) => p._id);
  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: 'variable_envelope'
  })
    .select('_id name')
    .lean();

  const envelopeNameMap = new Map(envelopes.map((e) => [e._id.toString(), e.name]));
  const variableEnvIds = new Set(envelopes.map((e) => e._id.toString()));

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: periodIds },
    type: 'expense'
  })
    .select(
      '_id budgetPeriodId envelopeId amount reimbursedAmount reimbursedAt date reimbursementStatus reimbursementFrom updatedAt'
    )
    .lean();

  const rhythmTxs: RhythmTransactionInput[] = [];
  const totalByPeriod = new Map<string, number>();
  const reimbursedInputs: ReimbursementDelayInput[] = [];

  for (const tx of transactions) {
    const envId = tx.envelopeId.toString();
    const pId = tx.budgetPeriodId.toString();
    const net = roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));

    if (variableEnvIds.has(envId)) {
      rhythmTxs.push({
        id: tx._id.toString(),
        amount: tx.amount,
        reimbursedAmount: tx.reimbursedAmount ?? 0,
        date: new Date(tx.date),
        envelopeName: envelopeNameMap.get(envId) ?? '',
        periodId: pId
      });
      totalByPeriod.set(pId, roundCurrency((totalByPeriod.get(pId) ?? 0) + net));
    }

    if (
      (tx.reimbursementStatus === 'reimbursed' || tx.reimbursementStatus === 'partial') &&
      tx.reimbursementFrom
    ) {
      reimbursedInputs.push({
        reimbursementFrom: tx.reimbursementFrom,
        expenseDate: new Date(tx.date),
        reimbursedAt: new Date(tx.reimbursedAt ?? tx.updatedAt ?? tx.date)
      });
    }
  }

  const rhythmPeriods: RhythmPeriodInput[] = periods.slice(0, 6).map((p) => ({
    id: p._id.toString(),
    startDate: new Date(p.startDate),
    endDate: new Date(p.endDate)
  }));

  const recentPeriodIds = new Set(rhythmPeriods.map((p) => p.id));
  const recentTxs = rhythmTxs.filter((tx) => recentPeriodIds.has(tx.periodId));

  const monthlyTotals: MonthlyTotalInput[] = periods.map((p) => ({
    year: p.year,
    month: p.month,
    totalSpent: totalByPeriod.get(p._id.toString()) ?? 0
  }));

  return {
    spendingRhythm: computeSpendingRhythm(recentTxs, rhythmPeriods),
    seasonality: computeSeasonalityAndSinkingFund(monthlyTotals),
    reimbursementDelays: computeReimbursementDelays(reimbursedInputs)
  };
}

```

---

## `backend/src/services/budgetAccess.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetModel, type IBudget, type IBudgetMember } from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';

export interface BudgetAccessResult {
  budget: IBudget;
  member: IBudgetMember;
}

export interface PeriodAccessResult extends BudgetAccessResult {
  period: IBudgetPeriod;
}

/**
 * Vérifie que l'utilisateur appartient à l'espace budgétaire et possède les droits demandés.
 */
export async function assertBudgetAccess(
  budgetId: string | Types.ObjectId,
  userId: string | undefined,
  options: { requireWrite?: boolean } = {}
): Promise<BudgetAccessResult> {
  if (!Types.ObjectId.isValid(budgetId.toString())) {
    throw new AppError('Identifiant d’espace budgétaire invalide', 400);
  }

  const budget = await BudgetModel.findById(budgetId);
  if (!budget) {
    throw new AppError('Espace budgétaire introuvable', 404);
  }

  const member = budget.members.find((m) => m.userId.toString() === userId);
  if (!member) {
    throw new AppError('Vous n’avez pas accès à cet espace budgétaire', 403);
  }

  if (options.requireWrite && member.role === 'viewer') {
    throw new AppError('Droits insuffisants pour modifier cet espace budgétaire', 403);
  }

  return { budget, member };
}

/**
 * Vérifie qu'une période existe et que l'utilisateur est membre de son budget parent.
 */
export async function assertPeriodAccess(
  periodId: string | Types.ObjectId,
  userId: string | undefined,
  options: { requireWrite?: boolean } = {}
): Promise<PeriodAccessResult> {
  if (!Types.ObjectId.isValid(periodId.toString())) {
    throw new AppError('Identifiant de période budgétaire invalide', 400);
  }

  const period = await BudgetPeriodModel.findById(periodId);
  if (!period) {
    throw new AppError('Période budgétaire introuvable', 404);
  }

  const { budget, member } = await assertBudgetAccess(period.budgetId, userId, options);
  return { period, budget, member };
}

```

---

## `backend/src/services/budgetTemplate.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import {
  BudgetTemplateModel,
  toBudgetTemplateResponse,
  type BudgetTemplateResponse,
  type IBudgetTemplateItem,
  type TemplateItemPillar
} from '../models/BudgetTemplate.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { propagateEnvelopeRollover } from './periodRollover.service';
import {
  calculateRemainingToLive,
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { calculateZeroBasedSummary, roundCurrency } from './zeroBasedBudget.service';

export type TemplateChangeStatus = 'updated' | 'created' | 'reset_to_zero' | 'unchanged';

export interface TemplateChangeEntry {
  pillar: TemplateItemPillar;
  name: string;
  icon: string;
  color: string;
  status: TemplateChangeStatus;
  previousAmount: number;
  newAmount: number;
  deltaAmount: number;
  spentOrPaidAmount: number;
  exceedsSpent: boolean;
  resetToZero: boolean;
  envelopeId?: string;
}

export interface TemplateSummarySnapshot {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
  remainingToLive: number;
}

export interface ApplyTemplateResult {
  dryRun: boolean;
  template: BudgetTemplateResponse;
  changes: TemplateChangeEntry[];
  summaryBefore: TemplateSummarySnapshot;
  summaryAfter: TemplateSummarySnapshot;
  warnings: string[];
}

export function normalizeTemplateItemName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Capture les enveloppes variables et allocations d'épargne d'une période
 * pour créer un scénario en 1 tap (snapshot).
 */
export async function buildTemplateItemsFromPeriod(
  budgetId: string | Types.ObjectId,
  periodId: string | Types.ObjectId
): Promise<IBudgetTemplateItem[]> {
  const period = await BudgetPeriodModel.findOne({ _id: periodId, budgetId });
  if (!period) {
    throw new AppError('Période source introuvable sur ce budget', 404);
  }

  const envelopes = await EnvelopeModel.find({
    budgetId,
    budgetPeriodId: period._id,
    pillar: { $in: ['variable_envelope', 'savings'] }
  }).sort({ pillar: 1, order: 1, createdAt: 1 });

  return envelopes.map((env, idx) => ({
    pillar: env.pillar as TemplateItemPillar,
    name: env.name,
    icon: env.icon,
    color: env.color,
    allocatedAmount: env.allocatedAmount,
    ...(env.linkedGoalId ? { linkedGoalId: env.linkedGoalId } : {}),
    rolloverEnabled: env.rolloverEnabled,
    rolloverMode: env.rolloverMode,
    order: env.order ?? idx
  }));
}

function computeSummarySnapshot(
  envelopes: Array<{
    pillar: string;
    allocatedAmount: number;
    spentOrPaidAmount: number;
  }>
): TemplateSummarySnapshot {
  const zbb = calculateZeroBasedSummary(envelopes as IEnvelope[]);
  const remainingToLive = calculateRemainingToLive(zbb);
  return {
    ...zbb,
    remainingToLive
  };
}

/**
 * Prévisualise (`dryRun: true`) ou applique (`dryRun: false`) un scénario de budget
 * sur une période donnée, en mettant à 0 € les enveloppes variables/épargne absentes
 * du scénario sans jamais les supprimer ni toucher aux transactions, revenus ou charges fixes.
 */
export async function previewOrApplyTemplate(params: {
  budgetId: string | Types.ObjectId;
  periodId: string | Types.ObjectId;
  templateId: string | Types.ObjectId;
  dryRun: boolean;
}): Promise<ApplyTemplateResult> {
  const { budgetId, periodId, templateId, dryRun } = params;

  const [period, template, periodEnvelopes, budgetGoals] = await Promise.all([
    BudgetPeriodModel.findOne({ _id: periodId, budgetId }),
    BudgetTemplateModel.findOne({ _id: templateId, budgetId }),
    EnvelopeModel.find({ budgetId, budgetPeriodId: periodId }).sort({ order: 1, createdAt: 1 }),
    SavingsGoalModel.find({ budgetId }).select('_id')
  ]);

  if (!period) {
    throw new AppError('Période budgétaire introuvable sur ce budget', 404);
  }
  if (!template) {
    throw new AppError('Scénario de budget introuvable', 404);
  }

  const validGoalIds = new Set(budgetGoals.map((g) => g._id.toString()));
  const summaryBefore = computeSummarySnapshot(periodEnvelopes);

  const targetableEnvelopes = periodEnvelopes.filter(
    (e) => e.pillar === 'variable_envelope' || e.pillar === 'savings'
  );
  const matchedEnvelopeIds = new Set<string>();
  const changes: TemplateChangeEntry[] = [];
  const warnings: string[] = [];

  // Projection en mémoire pour calculer summaryAfter
  const projectedEnvelopes = periodEnvelopes.map((e) => ({
    id: e._id.toString(),
    pillar: e.pillar,
    allocatedAmount: e.allocatedAmount,
    spentOrPaidAmount: e.spentOrPaidAmount
  }));

  const updatesToPersist: Array<{ envelope: IEnvelope; newAmount: number }> = [];
  const creationsToPersist: Array<{
    pillar: TemplateItemPillar;
    name: string;
    icon: string;
    color: string;
    allocatedAmount: number;
    linkedGoalId?: Types.ObjectId;
    rolloverEnabled: boolean;
    rolloverMode: 'positive_only' | 'both';
    order: number;
  }> = [];

  for (const item of template.items) {
    const normalizedName = normalizeTemplateItemName(item.name);

    let matched: IEnvelope | undefined;
    if (item.pillar === 'savings' && item.linkedGoalId) {
      matched = targetableEnvelopes.find(
        (e) =>
          !matchedEnvelopeIds.has(e._id.toString()) &&
          e.pillar === 'savings' &&
          e.linkedGoalId?.toString() === item.linkedGoalId?.toString()
      );
    }
    if (!matched) {
      matched = targetableEnvelopes.find(
        (e) =>
          !matchedEnvelopeIds.has(e._id.toString()) &&
          e.pillar === item.pillar &&
          normalizeTemplateItemName(e.name) === normalizedName
      );
    }

    if (matched) {
      matchedEnvelopeIds.add(matched._id.toString());
      const prevAmount = matched.allocatedAmount;
      const nextAmount = roundCurrency(item.allocatedAmount);
      const deltaAmount = roundCurrency(nextAmount - prevAmount);
      const exceedsSpent = nextAmount < matched.spentOrPaidAmount;

      if (exceedsSpent) {
        warnings.push(
          `« ${matched.name} » a déjà ${matched.spentOrPaidAmount.toFixed(2)} € dépensés (nouveau plafond : ${nextAmount.toFixed(2)} €).`
        );
      }

      const status: TemplateChangeStatus = deltaAmount === 0 ? 'unchanged' : 'updated';
      changes.push({
        pillar: item.pillar,
        name: matched.name,
        icon: matched.icon,
        color: matched.color,
        status,
        previousAmount: prevAmount,
        newAmount: nextAmount,
        deltaAmount,
        spentOrPaidAmount: matched.spentOrPaidAmount,
        exceedsSpent,
        resetToZero: false,
        envelopeId: matched._id.toString()
      });

      const proj = projectedEnvelopes.find((p) => p.id === matched!._id.toString());
      if (proj) {
        proj.allocatedAmount = nextAmount;
      }

      if (status === 'updated') {
        updatesToPersist.push({ envelope: matched, newAmount: nextAmount });
      }
    } else {
      const nextAmount = roundCurrency(item.allocatedAmount);
      let resolvedGoalId: Types.ObjectId | undefined;
      if (item.pillar === 'savings' && item.linkedGoalId) {
        if (validGoalIds.has(item.linkedGoalId.toString())) {
          resolvedGoalId = item.linkedGoalId;
        } else {
          warnings.push(
            `L’objectif d’épargne lié à « ${item.name} » n’existe plus : l’enveloppe sera créée sans lien.`
          );
        }
      }

      changes.push({
        pillar: item.pillar,
        name: item.name,
        icon: item.icon,
        color: item.color,
        status: 'created',
        previousAmount: 0,
        newAmount: nextAmount,
        deltaAmount: nextAmount,
        spentOrPaidAmount: 0,
        exceedsSpent: false,
        resetToZero: false
      });

      projectedEnvelopes.push({
        id: `new-${creationsToPersist.length}`,
        pillar: item.pillar,
        allocatedAmount: nextAmount,
        spentOrPaidAmount: 0
      });

      creationsToPersist.push({
        pillar: item.pillar,
        name: item.name,
        icon: item.icon,
        color: item.color,
        allocatedAmount: nextAmount,
        ...(resolvedGoalId ? { linkedGoalId: resolvedGoalId } : {}),
        rolloverEnabled: item.rolloverEnabled ?? false,
        rolloverMode: item.rolloverMode ?? 'positive_only',
        order: item.order ?? targetableEnvelopes.length + creationsToPersist.length
      });
    }
  }

  // Enveloppes variables / épargne présentes dans le mois mais absentes du scénario -> mises à 0 € (jamais supprimées)
  for (const env of targetableEnvelopes) {
    if (matchedEnvelopeIds.has(env._id.toString())) continue;

    const prevAmount = env.allocatedAmount;
    const exceedsSpent = env.spentOrPaidAmount > 0;
    if (exceedsSpent) {
      warnings.push(
        `« ${env.name} » est mise à 0 € mais contient déjà ${env.spentOrPaidAmount.toFixed(2)} € de dépenses (conservée).`
      );
    }

    const status: TemplateChangeStatus = prevAmount === 0 ? 'unchanged' : 'reset_to_zero';
    changes.push({
      pillar: env.pillar as TemplateItemPillar,
      name: env.name,
      icon: env.icon,
      color: env.color,
      status,
      previousAmount: prevAmount,
      newAmount: 0,
      deltaAmount: roundCurrency(-prevAmount),
      spentOrPaidAmount: env.spentOrPaidAmount,
      exceedsSpent,
      resetToZero: status === 'reset_to_zero',
      envelopeId: env._id.toString()
    });

    const proj = projectedEnvelopes.find((p) => p.id === env._id.toString());
    if (proj) {
      proj.allocatedAmount = 0;
    }

    if (status === 'reset_to_zero') {
      updatesToPersist.push({ envelope: env, newAmount: 0 });
    }
  }

  const summaryAfter = computeSummarySnapshot(projectedEnvelopes);

  if (!dryRun) {
    const impactedGoalIds = new Set<string>();
    const impactedVariableIds: Types.ObjectId[] = [];

    for (const { envelope, newAmount } of updatesToPersist) {
      envelope.allocatedAmount = newAmount;
      await envelope.save();
      if (envelope.pillar === 'variable_envelope') {
        impactedVariableIds.push(envelope._id);
      }
      if (envelope.linkedGoalId) {
        impactedGoalIds.add(envelope.linkedGoalId.toString());
      }
    }

    if (creationsToPersist.length > 0) {
      const createdDocs = await EnvelopeModel.insertMany(
        creationsToPersist.map((c) => ({
          budgetId: period.budgetId,
          budgetPeriodId: period._id,
          pillar: c.pillar,
          name: c.name,
          icon: c.icon,
          color: c.color,
          allocatedAmount: c.allocatedAmount,
          spentOrPaidAmount: 0,
          rolloverEnabled: c.rolloverEnabled,
          rolloverMode: c.rolloverMode,
          rolloverAmount: 0,
          date: period.startDate,
          isRecurring: false,
          recurrenceFrequency: 'monthly',
          isPaid: false,
          ...(c.linkedGoalId ? { linkedGoalId: c.linkedGoalId } : {}),
          order: c.order
        }))
      );
      for (const created of createdDocs) {
        if (created.linkedGoalId) {
          impactedGoalIds.add(created.linkedGoalId.toString());
        }
      }
    }

    for (const envId of impactedVariableIds) {
      await propagateEnvelopeRollover(envId);
    }

    await recalculatePeriodSummary(period._id);

    for (const goalId of impactedGoalIds) {
      await recalculateSavingsGoalCurrentAmount(goalId);
    }
  }

  return {
    dryRun,
    template: toBudgetTemplateResponse(template),
    changes,
    summaryBefore,
    summaryAfter,
    warnings
  };
}

```

---

## `backend/src/services/calendar.service.ts`

```ts
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel, type ITransaction } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const MS_PER_DAY = 86_400_000;

export type CalendarPillar =
  | 'income'
  | 'fixed_charge'
  | 'variable_expense'
  | 'savings'
  | 'asset';

export interface CalendarMemberInfo {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
}

export interface CalendarEvent {
  id: string;
  kind: 'transaction' | 'envelope';
  pillar: CalendarPillar;
  dateKey: string;
  originalDate: string;
  label: string;
  amount: number;
  emoji: string;
  color: string;
  isPaid: boolean;
  isOverdue: boolean;
  envelopeId: string;
  paidByUserId: string | null;
  paidByUser: CalendarMemberInfo | null;
  recurrenceFrequency?: 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
}

export interface CalendarDay {
  dateKey: string;
  isToday: boolean;
  isPast: boolean;
  isFuture: boolean;
  events: CalendarEvent[];
  netRealized: number;
  netPlanned: number;
  netTotal: number;
}

export interface CashFlowPoint {
  dateKey: string;
  isToday: boolean;
  isFuture: boolean;
  realizedBalance: number | null;
  projectedBalance: number;
  projectedBalanceWithVariablePace: number;
}

export interface UpcomingPeriodicItem {
  envelopeId: string;
  label: string;
  pillar: CalendarPillar;
  amount: number;
  emoji: string;
  color: string;
  recurrenceFrequency: 'quarterly' | 'semiannual' | 'yearly';
  nextDateKey: string;
}

export interface PeriodCalendarResponse {
  periodId: string;
  budgetId: string;
  startDateKey: string;
  endDateKey: string;
  todayKey: string;
  days: CalendarDay[];
  cashFlowCurve: CashFlowPoint[];
  upcomingPeriodic: UpcomingPeriodicItem[];
  members: CalendarMemberInfo[];
  dailyVariablePace: number;
}

export function toUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addUtcDays(date: Date, days: number): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));
}

export function clampDateWithShortMonth(year: number, monthIndex0: number, day: number): Date {
  const lastDayOfMonth = new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
  const safeDay = Math.min(Math.max(1, day), lastDayOfMonth);
  return new Date(Date.UTC(year, monthIndex0, safeDay));
}

function addMonthsClamped(baseDate: Date, monthsToAdd: number, anchorDay: number): Date {
  const totalMonths = baseDate.getUTCFullYear() * 12 + baseDate.getUTCMonth() + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = totalMonths % 12;
  return clampDateWithShortMonth(targetYear, targetMonth, anchorDay);
}

function getSignedAmount(pillar: CalendarPillar, amount: number): number {
  if (pillar === 'asset') return 0;
  return pillar === 'income' ? amount : -amount;
}

export async function getPeriodCalendar(
  periodId: string,
  userId: string,
  referenceDate: Date = new Date()
): Promise<PeriodCalendarResponse> {
  const { budget } = await assertPeriodAccess(periodId, userId);

  const period = await BudgetPeriodModel.findById(periodId).lean();
  if (!period) {
    throw new Error('Période introuvable');
  }

  const startDate = new Date(period.startDate);
  const endDate = new Date(period.endDate);
  const startDateKey = toUtcDateKey(startDate);
  const endDateKey = toUtcDateKey(endDate);
  const todayKey = toUtcDateKey(referenceDate);

  const [envelopes, transactions, assetAccounts] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: periodId }).lean<IEnvelope[]>(),
    TransactionModel.find({ budgetPeriodId: periodId }).lean<ITransaction[]>(),
    AssetAccountModel.find({ budgetId: period.budgetId }).lean(),
  ]);

  const memberIds = Array.from(
    new Set([
      ...(budget.members?.map((m) => String(m.userId)) ?? []),
      ...transactions.map((t) => (t.paidByUserId ? String(t.paidByUserId) : '')).filter(Boolean),
      ...envelopes.map((e) => (e.memberId ? String(e.memberId) : '')).filter(Boolean),
    ])
  );

  const users = memberIds.length
    ? await UserModel.find({ _id: { $in: memberIds } })
        .select('_id displayName avatarEmoji color')
        .lean()
    : [];

  const memberMap = new Map<string, CalendarMemberInfo>();
  for (const u of users) {
    const id = String(u._id);
    memberMap.set(id, {
      userId: id,
      displayName: u.displayName || 'Membre',
      avatarEmoji: u.avatarEmoji || '👤',
      color: '#7C3AED',
    });
  }

  const envelopeById = new Map<string, IEnvelope>();
  for (const env of envelopes) {
    envelopeById.set(String(env._id), env);
  }

  const events: CalendarEvent[] = [];

  // 1. Transactions réalisées (variables ou versements)
  for (const tx of transactions) {
    const env = envelopeById.get(String(tx.envelopeId));
    const rawDate = tx.date ? new Date(tx.date) : startDate;
    let dateKey = toUtcDateKey(rawDate);
    if (dateKey < startDateKey) dateKey = startDateKey;
    if (dateKey > endDateKey) dateKey = endDateKey;

    const paidById = tx.paidByUserId ? String(tx.paidByUserId) : null;
    const pillar: CalendarPillar =
      env?.pillar === 'savings' ? 'savings' : 'variable_expense';

    events.push({
      id: `tx_${String(tx._id)}`,
      kind: 'transaction',
      pillar,
      dateKey,
      originalDate: rawDate.toISOString(),
      label: tx.label || env?.name || 'Dépense',
      amount: roundCurrency(tx.amount),
      emoji: env?.icon || '💸',
      color: env?.color || '#3B82F6',
      isPaid: true,
      isOverdue: false,
      envelopeId: String(tx.envelopeId),
      paidByUserId: paidById,
      paidByUser: paidById ? memberMap.get(paidById) ?? null : null,
    });
  }

  // 2. Enveloppes de type income, fixed_charge, savings (si montant > 0 et non gérées uniquement par transactions)
  for (const env of envelopes) {
    if (env.pillar === 'variable_envelope') continue;
    const amount = roundCurrency(env.allocatedAmount || 0);
    if (amount <= 0) continue;

    const rawDate = env.date ? new Date(env.date) : startDate;
    let dateKey = toUtcDateKey(rawDate);
    if (dateKey < startDateKey) dateKey = startDateKey;
    if (dateKey > endDateKey) dateKey = endDateKey;

    const isPaid = Boolean(env.isPaid);
    const isOverdue = !isPaid && dateKey < todayKey;
    const paidById = env.memberId ? String(env.memberId) : null;

    events.push({
      id: `env_${String(env._id)}`,
      kind: 'envelope',
      pillar: env.pillar as CalendarPillar,
      dateKey,
      originalDate: rawDate.toISOString(),
      label: env.name,
      amount,
      emoji: env.icon || (env.pillar === 'income' ? '💵' : '📌'),
      color: env.color || (env.pillar === 'income' ? '#22C55E' : '#8B5CF6'),
      isPaid,
      isOverdue,
      envelopeId: String(env._id),
      paidByUserId: paidById,
      paidByUser: paidById ? memberMap.get(paidById) ?? null : null,
      recurrenceFrequency: env.recurrenceFrequency as CalendarEvent['recurrenceFrequency'],
    });
  }

  // 3. Opérations patrimoniales dans la fenêtre du cycle (hors budget_period et savings_goal pour éviter les doublons)
  for (const acc of assetAccounts) {
    for (const op of acc.operations ?? []) {
      if (op.counterpartyType === 'budget_period' || op.counterpartyType === 'savings_goal') continue;
      if (op.type === 'set') continue;
      const opDate = new Date(op.date);
      const dateKey = toUtcDateKey(opDate);
      if (dateKey < startDateKey || dateKey > endDateKey) continue;

      events.push({
        id: `asset_${String(acc._id)}_${String(op._id ?? dateKey)}`,
        kind: 'transaction',
        pillar: 'asset',
        dateKey,
        originalDate: opDate.toISOString(),
        label: `${acc.name} — ${op.label}`,
        amount: roundCurrency(op.amount),
        emoji: acc.icon || '🏦',
        color: acc.color || '#06B6D4',
        isPaid: true,
        isOverdue: false,
        envelopeId: String(acc._id),
        paidByUserId: null,
        paidByUser: null,
      });
    }
  }

  // Regrouper les événements par dateKey
  const eventsByDay = new Map<string, CalendarEvent[]>();
  for (const ev of events) {
    const list = eventsByDay.get(ev.dateKey) ?? [];
    list.push(ev);
    eventsByDay.set(ev.dateKey, list);
  }

  // Construire tous les jours du cycle
  const days: CalendarDay[] = [];
  const totalDays = Math.max(
    1,
    Math.round(
      (Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate()) -
        Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate())) /
        MS_PER_DAY
    ) + 1
  );

  for (let i = 0; i < totalDays; i++) {
    const current = addUtcDays(startDate, i);
    const dateKey = toUtcDateKey(current);
    const dayEvents = eventsByDay.get(dateKey) ?? [];

    let netRealized = 0;
    let netPlanned = 0;
    for (const ev of dayEvents) {
      const signed = getSignedAmount(ev.pillar, ev.amount);
      if (ev.isPaid) {
        netRealized += signed;
      } else {
        netPlanned += signed;
      }
    }

    days.push({
      dateKey,
      isToday: dateKey === todayKey,
      isPast: dateKey < todayKey,
      isFuture: dateKey > todayKey,
      events: dayEvents,
      netRealized: roundCurrency(netRealized),
      netPlanned: roundCurrency(netPlanned),
      netTotal: roundCurrency(netRealized + netPlanned),
    });
  }

  // Calcul du rythme quotidien des enveloppes variables restantes
  let totalVariableAllocated = 0;
  let totalVariableSpent = 0;
  for (const env of envelopes) {
    if (env.pillar === 'variable_envelope') {
      totalVariableAllocated += env.allocatedAmount || 0;
      totalVariableSpent += env.spentOrPaidAmount || 0;
    }
  }
  const remainingVariableBudget = Math.max(0, totalVariableAllocated - totalVariableSpent);
  const futureDaysCount = days.filter((d) => d.isFuture).length;
  const dailyVariablePace =
    futureDaysCount > 0 ? roundCurrency(remainingVariableBudget / futureDaysCount) : 0;

  // Somme des échéances en retard (imputées dès aujourd'hui sur la courbe projetée)
  let overdueNet = 0;
  for (const ev of events) {
    if (ev.isOverdue) {
      overdueNet += getSignedAmount(ev.pillar, ev.amount);
    }
  }

  // Courbe journalière de trésorerie
  const cashFlowCurve: CashFlowPoint[] = [];
  let runningRealized = 0;
  let runningProjected = 0;
  let runningProjectedWithPace = 0;
  let overdueApplied = false;

  for (const day of days) {
    runningRealized = roundCurrency(runningRealized + day.netRealized);

    if (day.dateKey <= todayKey) {
      runningProjected = runningRealized;
      runningProjectedWithPace = runningRealized;

      if (day.dateKey === todayKey && !overdueApplied) {
        runningProjected = roundCurrency(runningProjected + overdueNet);
        runningProjectedWithPace = roundCurrency(runningProjectedWithPace + overdueNet);
        overdueApplied = true;
      }

      cashFlowCurve.push({
        dateKey: day.dateKey,
        isToday: day.isToday,
        isFuture: false,
        realizedBalance: runningRealized,
        projectedBalance: runningProjected,
        projectedBalanceWithVariablePace: runningProjectedWithPace,
      });
    } else {
      if (!overdueApplied) {
        runningProjected = roundCurrency(runningProjected + overdueNet);
        runningProjectedWithPace = roundCurrency(runningProjectedWithPace + overdueNet);
        overdueApplied = true;
      }

      runningProjected = roundCurrency(runningProjected + day.netRealized + day.netPlanned);
      runningProjectedWithPace = roundCurrency(
        runningProjectedWithPace + day.netRealized + day.netPlanned - dailyVariablePace
      );

      cashFlowCurve.push({
        dateKey: day.dateKey,
        isToday: false,
        isFuture: true,
        realizedBalance: null,
        projectedBalance: runningProjected,
        projectedBalanceWithVariablePace: runningProjectedWithPace,
      });
    }
  }

  // 4. Échéances périodiques futures hors cycle (quarterly, semiannual, yearly) sur les 3 prochains mois
  const horizonDate = addMonthsClamped(endDate, 3, endDate.getUTCDate());
  const horizonKey = toUtcDateKey(horizonDate);
  const upcomingPeriodic: UpcomingPeriodicItem[] = [];

  for (const env of envelopes) {
    const freq = env.recurrenceFrequency;
    if (!env.isRecurring || !freq || freq === 'monthly') continue;

    const monthsStep = freq === 'quarterly' ? 3 : freq === 'semiannual' ? 6 : 12;
    const baseDate = env.date ? new Date(env.date) : startDate;
    const anchorDay = baseDate.getUTCDate();

    let nextDate = addMonthsClamped(baseDate, monthsStep, anchorDay);
    while (toUtcDateKey(nextDate) <= endDateKey) {
      nextDate = addMonthsClamped(nextDate, monthsStep, anchorDay);
    }

    const nextKey = toUtcDateKey(nextDate);
    if (nextKey > endDateKey && nextKey <= horizonKey) {
      upcomingPeriodic.push({
        envelopeId: String(env._id),
        label: env.name,
        pillar: env.pillar as CalendarPillar,
        amount: roundCurrency(env.allocatedAmount || 0),
        emoji: env.icon || '📅',
        color: env.color || '#8B5CF6',
        recurrenceFrequency: freq,
        nextDateKey: nextKey,
      });
    }
  }

  upcomingPeriodic.sort((a, b) => a.nextDateKey.localeCompare(b.nextDateKey));

  return {
    periodId: String(period._id),
    budgetId: String(period.budgetId),
    startDateKey,
    endDateKey,
    todayKey,
    days,
    cashFlowCurve,
    upcomingPeriodic,
    members: Array.from(memberMap.values()),
    dailyVariablePace,
  };
}

```

---

## `backend/src/services/cashFlowForecast.service.ts`

```ts
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import {
  EnvelopeModel,
  type IEnvelope,
  type RecurrenceFrequency,
} from '../models/Envelope.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const MS_PER_DAY = 86_400_000;

export type ForecastHorizonMonths = 3 | 6 | 12;

export interface ForecastEventSummary {
  label: string;
  emoji: string;
  amount: number;
  pillar: 'income' | 'fixed_charge' | 'savings';
  recurrenceFrequency: RecurrenceFrequency;
}

export interface ForecastPoint {
  dateKey: string;
  projectedBalance: number;
  projectedBalanceWithVariables: number;
  eventsSummary: ForecastEventSummary[];
}

export interface ForecastMajorEvent {
  dateKey: string;
  label: string;
  emoji: string;
  amount: number;
  pillar: 'income' | 'fixed_charge' | 'savings';
  recurrenceFrequency: RecurrenceFrequency;
  kind: 'periodic' | 'recurrence_end';
}

export interface ForecastCheckingAccount {
  id: string;
  name: string;
  icon: string;
  currentBalance: number;
}

export interface CashFlowForecastResult {
  budgetId: string;
  months: ForecastHorizonMonths;
  startDateKey: string;
  endDateKey: string;
  startingBalance: number;
  balanceSource: 'checking_account' | 'period_fallback';
  selectedAccountId: string | null;
  checkingAccounts: ForecastCheckingAccount[];
  monthlyVariableBudget: number;
  estimatedNonRecurringIncome: number;
  autoEstimatedNonRecurringIncome: number;
  incomeEstimationSource: 'average_3m' | 'custom' | 'none';
  incomeEstimationMonthsCount: number;
  minBalance: number;
  minBalanceDate: string;
  minBalanceWithVariables: number;
  minBalanceWithVariablesDate: string;
  endBalance: number;
  endBalanceWithVariables: number;
  overdraftDaysCount: number;
  overdraftDaysCountWithVariables: number;
  points: ForecastPoint[];
  majorEvents: ForecastMajorEvent[];
}

function toUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toUtcMidnight(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function addMonthsClamped(year: number, monthIndex: number, dayOfMonth: number, deltaMonths: number): Date {
  const totalMonths = year * 12 + monthIndex + deltaMonths;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(Math.max(1, dayOfMonth), maxDay);
  return new Date(Date.UTC(targetYear, targetMonth, clampedDay));
}

function frequencyToMonths(freq: RecurrenceFrequency | undefined): number {
  switch (freq) {
    case 'quarterly':
      return 3;
    case 'semiannual':
      return 6;
    case 'yearly':
      return 12;
    case 'monthly':
    default:
      return 1;
  }
}

function isLastDayOfMonth(date: Date): boolean {
  const next = new Date(date.getTime() + MS_PER_DAY);
  return next.getUTCDate() === 1;
}

export async function getCashFlowForecast(
  budgetId: string,
  userId: string,
  months: ForecastHorizonMonths,
  accountId?: string,
  referenceDate: Date = new Date(),
  estimatedMonthlyIncome?: number
): Promise<CashFlowForecastResult> {
  await assertBudgetAccess(budgetId, userId);

  const today = toUtcMidnight(referenceDate);
  const startDateKey = toUtcDateKey(today);
  const endDate = addMonthsClamped(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
    months
  );
  const endDateKey = toUtcDateKey(endDate);

  const [budgetDoc, checkingDocs, recentPeriods] = await Promise.all([
    BudgetModel.findById(budgetId).select('budgetStartDay').lean(),
    AssetAccountModel.find({ budgetId, isCheckingAccount: true }).sort({ createdAt: 1 }).lean(),
    BudgetPeriodModel.find({ budgetId }).sort({ year: -1, month: -1 }).limit(6).lean(),
  ]);

  const latestPeriod = recentPeriods[0] ?? null;
  const incomeDay = Math.min(28, Math.max(1, budgetDoc?.budgetStartDay ?? 1));

  const checkingAccounts: ForecastCheckingAccount[] = checkingDocs.map((acc) => ({
    id: acc._id.toString(),
    name: acc.name,
    icon: acc.icon || '🏦',
    currentBalance: roundCurrency(acc.currentBalance),
  }));

  let startingBalance = 0;
  let balanceSource: 'checking_account' | 'period_fallback' = 'period_fallback';
  let selectedAccountId: string | null = null;

  if (checkingAccounts.length > 0) {
    if (accountId) {
      const matched = checkingAccounts.find((a) => a.id === accountId);
      if (matched) {
        startingBalance = matched.currentBalance;
        selectedAccountId = matched.id;
        balanceSource = 'checking_account';
      } else {
        startingBalance = roundCurrency(
          checkingAccounts.reduce((sum, a) => sum + a.currentBalance, 0)
        );
        balanceSource = 'checking_account';
      }
    } else {
      startingBalance = roundCurrency(
        checkingAccounts.reduce((sum, a) => sum + a.currentBalance, 0)
      );
      balanceSource = 'checking_account';
    }
  } else if (latestPeriod) {
    startingBalance = roundCurrency(latestPeriod.summary?.remainingToLive ?? 0);
    balanceSource = 'period_fallback';
  }

  const envelopes: Array<Pick<
    IEnvelope,
    | 'pillar'
    | 'name'
    | 'icon'
    | 'allocatedAmount'
    | 'date'
    | 'isRecurring'
    | 'recurrenceFrequency'
    | 'recurrenceEndDate'
    | 'recurrenceRemainingCount'
    | 'isPaid'
  >> = latestPeriod
    ? await EnvelopeModel.find({ budgetPeriodId: latestPeriod._id })
        .select(
          'pillar name icon allocatedAmount date isRecurring recurrenceFrequency recurrenceEndDate recurrenceRemainingCount isPaid'
        )
        .lean()
    : [];

  const monthlyVariableBudget = roundCurrency(
    envelopes
      .filter((e) => e.pillar === 'variable_envelope' && e.allocatedAmount > 0)
      .reduce((sum, e) => sum + e.allocatedAmount, 0)
  );
  const dailyVariableBurn = monthlyVariableBudget / 30;

  // Estimation automatique des revenus non récurrents (moyenne sur les 3 dernières périodes avec revenu non récurrent)
  let autoEstimatedNonRecurringIncome = 0;
  let incomeEstimationMonthsCount = 0;
  if (recentPeriods.length > 0) {
    const recentPeriodIds = recentPeriods.map((p) => p._id);
    const nonRecurringIncomes = await EnvelopeModel.find({
      budgetPeriodId: { $in: recentPeriodIds },
      pillar: 'income',
      isRecurring: false,
      allocatedAmount: { $gt: 0 },
    })
      .select('budgetPeriodId allocatedAmount')
      .lean();

    const totalsByPeriod = new Map<string, number>();
    for (const inc of nonRecurringIncomes) {
      const pid = inc.budgetPeriodId.toString();
      totalsByPeriod.set(pid, roundCurrency((totalsByPeriod.get(pid) ?? 0) + inc.allocatedAmount));
    }

    const nonEmptyTotals: number[] = [];
    for (const period of recentPeriods) {
      const total = totalsByPeriod.get(period._id.toString()) ?? 0;
      if (total > 0) {
        nonEmptyTotals.push(total);
        if (nonEmptyTotals.length === 3) break;
      }
    }

    if (nonEmptyTotals.length > 0) {
      incomeEstimationMonthsCount = nonEmptyTotals.length;
      autoEstimatedNonRecurringIncome = roundCurrency(
        nonEmptyTotals.reduce((sum, v) => sum + v, 0) / nonEmptyTotals.length
      );
    }
  }

  const hasCustomEstimate =
    typeof estimatedMonthlyIncome === 'number' &&
    Number.isFinite(estimatedMonthlyIncome) &&
    estimatedMonthlyIncome >= 0;

  const estimatedNonRecurringIncome = hasCustomEstimate
    ? roundCurrency(estimatedMonthlyIncome)
    : autoEstimatedNonRecurringIncome;

  const incomeEstimationSource: 'average_3m' | 'custom' | 'none' = hasCustomEstimate
    ? 'custom'
    : autoEstimatedNonRecurringIncome > 0
      ? 'average_3m'
      : 'none';

  // Map dateKey -> events scheduled on that day
  const eventsByDate = new Map<string, ForecastEventSummary[]>();
  const majorEvents: ForecastMajorEvent[] = [];

  // Injection mensuelle des revenus non récurrents estimés (à partir du prochain cycle)
  if (estimatedNonRecurringIncome > 0) {
    let k = 1;
    let occ = addMonthsClamped(today.getUTCFullYear(), today.getUTCMonth(), incomeDay, k);
    while (occ.getTime() <= endDate.getTime()) {
      const dateKey = toUtcDateKey(occ);
      const list = eventsByDate.get(dateKey) ?? [];
      list.push({
        label: 'Revenus estimés',
        emoji: '💵',
        amount: estimatedNonRecurringIncome,
        pillar: 'income',
        recurrenceFrequency: 'monthly',
      });
      eventsByDate.set(dateKey, list);
      k += 1;
      occ = addMonthsClamped(today.getUTCFullYear(), today.getUTCMonth(), incomeDay, k);
    }
  }

  for (const env of envelopes) {
    if (env.allocatedAmount <= 0) continue;
    if (env.pillar === 'variable_envelope') continue;
    if ((env.pillar === 'income' || env.pillar === 'fixed_charge') && !env.isRecurring) {
      continue;
    }

    const freq: RecurrenceFrequency = env.recurrenceFrequency || 'monthly';
    const stepMonths = frequencyToMonths(freq);
    const anchorDate = toUtcMidnight(new Date(env.date));
    const anchorYear = anchorDate.getUTCFullYear();
    const anchorMonth = anchorDate.getUTCMonth();
    const anchorDay = anchorDate.getUTCDate();
    const endLimit = env.recurrenceEndDate ? toUtcMidnight(new Date(env.recurrenceEndDate)) : null;
    const maxCount =
      typeof env.recurrenceRemainingCount === 'number' && env.recurrenceRemainingCount > 0
        ? env.recurrenceRemainingCount
        : null;

    // Avancer jusqu'à la première occurrence >= today (ou > today si déjà payée aujourd'hui)
    let k = 0;
    let occ = addMonthsClamped(anchorYear, anchorMonth, anchorDay, 0);

    // Si l'ancre est dans le passé, avancer rapidement par pas de stepMonths
    if (occ.getTime() < today.getTime()) {
      const monthDiff =
        (today.getUTCFullYear() - anchorYear) * 12 + (today.getUTCMonth() - anchorMonth);
      k = Math.max(0, Math.floor(monthDiff / stepMonths));
      occ = addMonthsClamped(anchorYear, anchorMonth, anchorDay, k * stepMonths);
      while (occ.getTime() < today.getTime()) {
        k += 1;
        occ = addMonthsClamped(anchorYear, anchorMonth, anchorDay, k * stepMonths);
      }
    }

    // Si l'occurrence tombe aujourd'hui et est déjà marquée payée, passer à la suivante
    if (occ.getTime() === today.getTime() && env.isPaid) {
      k += 1;
      occ = addMonthsClamped(anchorYear, anchorMonth, anchorDay, k * stepMonths);
    }

    let emitted = 0;
    let lastEmittedDateKey: string | null = null;

    while (occ.getTime() <= endDate.getTime()) {
      if (endLimit && occ.getTime() > endLimit.getTime()) break;
      if (maxCount !== null && emitted >= maxCount) break;

      const dateKey = toUtcDateKey(occ);
      const signedAmount =
        env.pillar === 'income'
          ? roundCurrency(env.allocatedAmount)
          : roundCurrency(-env.allocatedAmount);

      const summary: ForecastEventSummary = {
        label: env.name,
        emoji: env.icon || '💡',
        amount: signedAmount,
        pillar: env.pillar,
        recurrenceFrequency: freq,
      };

      const list = eventsByDate.get(dateKey) ?? [];
      list.push(summary);
      eventsByDate.set(dateKey, list);

      if (freq !== 'monthly') {
        majorEvents.push({
          dateKey,
          label: env.name,
          emoji: env.icon || '📅',
          amount: signedAmount,
          pillar: env.pillar,
          recurrenceFrequency: freq,
          kind: 'periodic',
        });
      }

      emitted += 1;
      lastEmittedDateKey = dateKey;
      k += 1;
      occ = addMonthsClamped(anchorYear, anchorMonth, anchorDay, k * stepMonths);
    }

    // Si une charge fixe récurrente se termine dans l'horizon (ex. fin de crédit), le signaler
    if (
      env.pillar === 'fixed_charge' &&
      lastEmittedDateKey &&
      ((endLimit && endLimit.getTime() <= endDate.getTime()) ||
        (maxCount !== null && emitted >= maxCount))
    ) {
      majorEvents.push({
        dateKey: lastEmittedDateKey,
        label: env.name,
        emoji: env.icon || '🎉',
        amount: roundCurrency(env.allocatedAmount),
        pillar: env.pillar,
        recurrenceFrequency: freq,
        kind: 'recurrence_end',
      });
    }
  }

  // Simulation jour par jour
  const totalDays = Math.max(0, Math.round((endDate.getTime() - today.getTime()) / MS_PER_DAY));
  let runningBalance = startingBalance;
  let runningBalanceWithVariables = startingBalance;

  let minBalance = startingBalance;
  let minBalanceDate = startDateKey;
  let minBalanceWithVariables = startingBalance;
  let minBalanceWithVariablesDate = startDateKey;
  let overdraftDaysCount = startingBalance < 0 ? 1 : 0;
  let overdraftDaysCountWithVariables = startingBalance < 0 ? 1 : 0;

  const dailySnapshots: Array<{
    date: Date;
    dateKey: string;
    projectedBalance: number;
    projectedBalanceWithVariables: number;
    eventsSummary: ForecastEventSummary[];
  }> = [];

  for (let i = 0; i <= totalDays; i += 1) {
    const current = new Date(today.getTime() + i * MS_PER_DAY);
    const dateKey = toUtcDateKey(current);
    const dayEvents = eventsByDate.get(dateKey) ?? [];
    const dayNet = dayEvents.reduce((sum, ev) => sum + ev.amount, 0);

    if (i > 0) {
      runningBalance = roundCurrency(runningBalance + dayNet);
      runningBalanceWithVariables = roundCurrency(
        runningBalanceWithVariables + dayNet - dailyVariableBurn
      );
      if (runningBalance < 0) overdraftDaysCount += 1;
      if (runningBalanceWithVariables < 0) overdraftDaysCountWithVariables += 1;
    } else if (dayNet !== 0) {
      runningBalance = roundCurrency(runningBalance + dayNet);
      runningBalanceWithVariables = roundCurrency(runningBalanceWithVariables + dayNet);
      if (runningBalance < 0 && startingBalance >= 0) overdraftDaysCount += 1;
      if (runningBalanceWithVariables < 0 && startingBalance >= 0) {
        overdraftDaysCountWithVariables += 1;
      }
    }

    if (runningBalance < minBalance) {
      minBalance = runningBalance;
      minBalanceDate = dateKey;
    }
    if (runningBalanceWithVariables < minBalanceWithVariables) {
      minBalanceWithVariables = runningBalanceWithVariables;
      minBalanceWithVariablesDate = dateKey;
    }

    dailySnapshots.push({
      date: current,
      dateKey,
      projectedBalance: runningBalance,
      projectedBalanceWithVariables: runningBalanceWithVariables,
      eventsSummary: dayEvents,
    });
  }

  // Échantillonnage intelligent : garder jour J, jours avec événements, fins de mois, points min et jour final
  const points: ForecastPoint[] = dailySnapshots
    .filter(
      (snap, idx) =>
        idx === 0 ||
        idx === dailySnapshots.length - 1 ||
        snap.eventsSummary.length > 0 ||
        isLastDayOfMonth(snap.date) ||
        snap.dateKey === minBalanceDate ||
        snap.dateKey === minBalanceWithVariablesDate
    )
    .map((snap) => ({
      dateKey: snap.dateKey,
      projectedBalance: snap.projectedBalance,
      projectedBalanceWithVariables: snap.projectedBalanceWithVariables,
      eventsSummary: snap.eventsSummary,
    }));

  majorEvents.sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  return {
    budgetId,
    months,
    startDateKey,
    endDateKey,
    startingBalance,
    balanceSource,
    selectedAccountId,
    checkingAccounts,
    monthlyVariableBudget,
    estimatedNonRecurringIncome,
    autoEstimatedNonRecurringIncome,
    incomeEstimationSource,
    incomeEstimationMonthsCount,
    minBalance,
    minBalanceDate,
    minBalanceWithVariables,
    minBalanceWithVariablesDate,
    endBalance: runningBalance,
    endBalanceWithVariables: runningBalanceWithVariables,
    overdraftDaysCount,
    overdraftDaysCountWithVariables,
    points,
    majorEvents: majorEvents.slice(0, 10),
  };
}

```

---

## `backend/src/services/csvImport.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import type { IBudget } from '../models/Budget.model';
import { BudgetPeriodModel, toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toTransactionResponse, TransactionModel } from '../models/Transaction.model';
import { recalculateEnvelopeAndPeriod } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface ImportTransactionItemInput {
  envelopeId: string;
  amount: number;
  label: string;
  date: Date;
  paidByUserId?: string;
  notes?: string;
}

export interface ImportTransactionsBatchResult {
  importedCount: number;
  skippedDuplicatesCount: number;
  transactions: ReturnType<typeof toTransactionResponse>[];
  envelopes: ReturnType<typeof toEnvelopeResponse>[];
  period: ReturnType<typeof toBudgetPeriodResponse>;
}

export interface BalanceReconciliationResult {
  theoreticalBalance: number;
  bankBalance: number;
  difference: number;
  status: 'balanced' | 'under' | 'over';
  suggestedAdjustmentAmount: number;
}

export function normalizeLabel(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildDeduplicationKey(date: Date, amount: number, label: string): string {
  const isoDay = date.toISOString().slice(0, 10);
  const roundedAmount = roundCurrency(amount).toFixed(2);
  return `${isoDay}|${roundedAmount}|${normalizeLabel(label)}`;
}

export function computeBalanceReconciliation(
  theoreticalBalance: number,
  bankBalance: number
): BalanceReconciliationResult {
  const safeTheoretical = roundCurrency(theoreticalBalance);
  const safeBank = roundCurrency(bankBalance);
  const difference = roundCurrency(safeBank - safeTheoretical);

  let status: BalanceReconciliationResult['status'] = 'balanced';
  if (difference < -0.005) {
    status = 'under';
  } else if (difference > 0.005) {
    status = 'over';
  }

  return {
    theoreticalBalance: safeTheoretical,
    bankBalance: safeBank,
    difference,
    status,
    suggestedAdjustmentAmount: roundCurrency(Math.abs(difference))
  };
}

function resolveMemberId(budget: IBudget, requestedUserId: string | undefined, fallbackUserId: string): Types.ObjectId {
  if (!requestedUserId) {
    return new Types.ObjectId(fallbackUserId);
  }
  const memberIds = new Set<string>([budget.ownerId.toString()]);
  for (const member of budget.members) {
    memberIds.add(member.userId.toString());
  }
  if (!memberIds.has(requestedUserId)) {
    throw new AppError('Le membre sélectionné ne fait pas partie de ce budget', 400);
  }
  return new Types.ObjectId(requestedUserId);
}

export async function importTransactionsBatch(params: {
  budget: IBudget;
  periodId: Types.ObjectId;
  userId: string;
  items: ImportTransactionItemInput[];
}): Promise<ImportTransactionsBatchResult> {
  const { budget, periodId, userId, items } = params;

  if (items.length === 0) {
    const periodDoc = await BudgetPeriodModel.findById(periodId);
    if (!periodDoc) {
      throw new AppError('Période introuvable', 404);
    }
    return {
      importedCount: 0,
      skippedDuplicatesCount: 0,
      transactions: [],
      envelopes: [],
      period: toBudgetPeriodResponse(periodDoc)
    };
  }

  const envelopeIds = Array.from(new Set(items.map((item) => item.envelopeId)));
  const envelopes = await EnvelopeModel.find({
    _id: { $in: envelopeIds.map((id) => new Types.ObjectId(id)) },
    budgetPeriodId: periodId
  });
  const validEnvelopeIds = new Set(envelopes.map((env) => env._id.toString()));

  for (const envelopeId of envelopeIds) {
    if (!validEnvelopeIds.has(envelopeId)) {
      throw new AppError('Enveloppe introuvable dans cette période', 404);
    }
  }

  const existingTransactions = await TransactionModel.find({
    budgetPeriodId: periodId,
    type: 'expense'
  }).select('date amount label');

  const seenKeys = new Set<string>(
    existingTransactions.map((tx) => buildDeduplicationKey(tx.date, tx.amount, tx.label))
  );

  const createdTransactions: ReturnType<typeof toTransactionResponse>[] = [];
  const touchedEnvelopeIds = new Set<string>();
  let skippedDuplicatesCount = 0;

  for (const item of items) {
    const dedupKey = buildDeduplicationKey(item.date, item.amount, item.label);
    if (seenKeys.has(dedupKey)) {
      skippedDuplicatesCount += 1;
      continue;
    }
    seenKeys.add(dedupKey);

    const paidByUserId = resolveMemberId(budget, item.paidByUserId, userId);
    const created = await TransactionModel.create({
      budgetId: budget._id,
      budgetPeriodId: periodId,
      envelopeId: new Types.ObjectId(item.envelopeId),
      amount: roundCurrency(item.amount),
      label: item.label.trim(),
      date: item.date,
      type: 'expense',
      authorId: new Types.ObjectId(userId),
      paidByUserId,
      notes: item.notes?.trim()
    });

    createdTransactions.push(toTransactionResponse(created));
    touchedEnvelopeIds.add(item.envelopeId);
  }

  const updatedEnvelopes: ReturnType<typeof toEnvelopeResponse>[] = [];
  let latestPeriodDoc = null;
  for (const envId of touchedEnvelopeIds) {
    const result = await recalculateEnvelopeAndPeriod(new Types.ObjectId(envId), periodId);
    updatedEnvelopes.push(toEnvelopeResponse(result.envelope));
    latestPeriodDoc = result.period;
  }

  if (!latestPeriodDoc) {
    latestPeriodDoc = await BudgetPeriodModel.findById(periodId);
    if (!latestPeriodDoc) {
      throw new AppError('Période introuvable', 404);
    }
  }

  return {
    importedCount: createdTransactions.length,
    skippedDuplicatesCount,
    transactions: createdTransactions,
    envelopes: updatedEnvelopes,
    period: toBudgetPeriodResponse(latestPeriodDoc)
  };
}

```

---

## `backend/src/services/email.service.ts`

```ts
import net from 'node:net';
import tls from 'node:tls';
import { env } from '../config/env';
import { AppError } from '../middlewares/error.middleware';

export interface SmtpMailOptions {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
  subject: string;
  text: string;
  rejectUnauthorized?: boolean;
}

export interface PasswordResetEmailParams {
  to: string;
  displayName: string;
  code: string;
  ttlMinutes: number;
}

export type EmailSenderFn = (params: PasswordResetEmailParams) => Promise<void>;

let customEmailSender: EmailSenderFn | null = null;

/**
 * Permet aux tests automatisés d'intercepter l'envoi d'e-mails sans contacter un vrai serveur SMTP.
 */
export function setEmailSenderForTests(sender: EmailSenderFn | null): void {
  customEmailSender = sender;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function extractEmailAddress(value: string): string | null {
  const bracketMatch = /<([^<>@\s]+@[^<>@\s]+)>/.exec(value);
  if (bracketMatch?.[1]) {
    return bracketMatch[1].trim();
  }
  const plain = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(plain) ? plain : null;
}

function isLocalHostname(host: string): boolean {
  const normalized = host.trim().toLowerCase();
  return normalized === 'localhost' || normalized === '127.0.0.1' || normalized === '::1';
}

interface SmtpSocketReader {
  readResponse: () => Promise<{ code: number; text: string }>;
  sendCommand: (command: string, expectedCodes: number[]) => Promise<{ code: number; text: string }>;
  sendRaw: (payload: string) => Promise<void>;
  rebindSocket: (nextSocket: net.Socket | tls.TLSSocket) => void;
  close: () => void;
}

function createSmtpSocketReader(initialSocket: net.Socket | tls.TLSSocket): SmtpSocketReader {
  let socket = initialSocket;
  let buffer = '';
  let closedError: Error | null = null;
  let pendingResolve: ((res: { code: number; text: string }) => void) | null = null;
  let pendingReject: ((err: Error) => void) | null = null;
  let collectedLines: string[] = [];

  const failPending = (err: Error) => {
    closedError = err;
    if (pendingReject) {
      const reject = pendingReject;
      pendingResolve = null;
      pendingReject = null;
      reject(err);
    }
  };

  const processBuffer = () => {
    if (!pendingResolve) return;

    while (true) {
      const newlineIndex = buffer.indexOf('\n');
      if (newlineIndex === -1) break;

      const line = buffer.slice(0, newlineIndex).replace(/\r$/, '');
      buffer = buffer.slice(newlineIndex + 1);
      if (!line) continue;

      collectedLines.push(line);
      const match = /^(\d{3})([ -])/.exec(line);
      if (match && match[2] === ' ') {
        const code = Number(match[1]);
        const text = collectedLines.join('\n');
        const resolve = pendingResolve;
        collectedLines = [];
        pendingResolve = null;
        pendingReject = null;
        resolve({ code, text });
        return;
      }
    }
  };

  const onData = (chunk: Buffer | string) => {
    buffer += typeof chunk === 'string' ? chunk : chunk.toString('utf8');
    processBuffer();
  };

  const onError = (err: Error) => failPending(err);
  const onClose = () => failPending(new Error('Connexion SMTP fermée de manière inattendue'));
  const onTimeout = () => failPending(new Error('Délai dépassé lors de la communication SMTP'));

  const attachListeners = (target: net.Socket | tls.TLSSocket) => {
    target.setTimeout(env.SMTP_TIMEOUT_MS);
    target.on('data', onData);
    target.on('error', onError);
    target.on('close', onClose);
    target.on('timeout', onTimeout);
  };

  const detachListeners = (target: net.Socket | tls.TLSSocket) => {
    target.off('data', onData);
    target.off('error', onError);
    target.off('close', onClose);
    target.off('timeout', onTimeout);
  };

  attachListeners(socket);

  const readResponse = (): Promise<{ code: number; text: string }> => {
    if (closedError) {
      return Promise.reject(closedError);
    }
    return new Promise((resolve, reject) => {
      collectedLines = [];
      pendingResolve = resolve;
      pendingReject = reject;
      processBuffer();
    });
  };

  const sendRaw = (payload: string): Promise<void> =>
    new Promise((resolve, reject) => {
      socket.write(payload, 'utf8', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

  const sendCommand = async (
    command: string,
    expectedCodes: number[]
  ): Promise<{ code: number; text: string }> => {
    await sendRaw(`${command}\r\n`);
    const response = await readResponse();
    if (!expectedCodes.includes(response.code)) {
      throw new Error(`Erreur SMTP (${response.code}) : ${response.text}`);
    }
    return response;
  };

  const rebindSocket = (nextSocket: net.Socket | tls.TLSSocket) => {
    detachListeners(socket);
    buffer = '';
    collectedLines = [];
    socket = nextSocket;
    attachListeners(socket);
  };

  const close = () => {
    detachListeners(socket);
    if (!socket.destroyed) {
      socket.end();
      socket.destroy();
    }
  };

  return { readResponse, sendCommand, sendRaw, rebindSocket, close };
}

function connectSocket(options: SmtpMailOptions): Promise<net.Socket | tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    if (options.secure) {
      const tlsSocket = tls.connect(
        {
          host: options.host,
          port: options.port,
          servername: options.host,
          rejectUnauthorized: options.rejectUnauthorized ?? true
        },
        () => resolve(tlsSocket)
      );
      tlsSocket.once('error', reject);
    } else {
      const tcpSocket = net.connect({ host: options.host, port: options.port }, () =>
        resolve(tcpSocket)
      );
      tcpSocket.once('error', reject);
    }
  });
}

function upgradeToStartTls(
  tcpSocket: net.Socket,
  options: SmtpMailOptions
): Promise<tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const tlsSocket = tls.connect(
      {
        socket: tcpSocket,
        servername: options.host,
        rejectUnauthorized: options.rejectUnauthorized ?? true
      },
      () => resolve(tlsSocket)
    );
    tlsSocket.once('error', reject);
  });
}

/**
 * Envoie un e-mail en texte brut via le protocole SMTP standard (compatible Gmail port 465 SSL et 587 STARTTLS)
 * sans aucune dépendance payante ni module tiers.
 */
export async function sendSmtpMail(options: SmtpMailOptions): Promise<void> {
  const socket = await connectSocket(options);
  const client = createSmtpSocketReader(socket);

  try {
    const greeting = await client.readResponse();
    if (greeting.code !== 220) {
      throw new Error(`Accueil SMTP invalide (${greeting.code}) : ${greeting.text}`);
    }

    let ehlo = await client.sendCommand('EHLO eparnio.local', [250]);

    if (!options.secure) {
      const supportsStartTls = ehlo.text.toUpperCase().includes('STARTTLS');
      if (supportsStartTls) {
        await client.sendCommand('STARTTLS', [220]);
        const upgraded = await upgradeToStartTls(socket, options);
        client.rebindSocket(upgraded);
        ehlo = await client.sendCommand('EHLO eparnio.local', [250]);
      } else if (!isLocalHostname(options.host)) {
        throw new Error('STARTTLS est requis pour authentifier un serveur SMTP distant');
      }
    }

    const cleanUser = sanitizeHeaderValue(options.user);
    const cleanPass = options.pass.replace(/\s+/g, '');
    const authPayload = Buffer.from(`\u0000${cleanUser}\u0000${cleanPass}`, 'utf8').toString(
      'base64'
    );
    await client.sendCommand(`AUTH PLAIN ${authPayload}`, [235]);

    const safeFromHeader = sanitizeHeaderValue(options.from);
    const safeToHeader = sanitizeHeaderValue(options.to);
    const envelopeFrom = extractEmailAddress(cleanUser) ?? extractEmailAddress(safeFromHeader);
    const envelopeTo = extractEmailAddress(safeToHeader);

    if (!envelopeFrom || !envelopeTo) {
      throw new Error('Adresses e-mail SMTP expéditeur ou destinataire invalides');
    }

    await client.sendCommand(`MAIL FROM:<${envelopeFrom}>`, [250]);
    await client.sendCommand(`RCPT TO:<${envelopeTo}>`, [250, 251]);
    await client.sendCommand('DATA', [354]);

    const safeSubject = sanitizeHeaderValue(options.subject);
    const encodedSubject = `=?UTF-8?B?${Buffer.from(safeSubject, 'utf8').toString('base64')}?=`;
    const normalizedBody = options.text.replace(/\r?\n/g, '\r\n').replace(/(^|\r\n)\./g, '$1..');

    const message = [
      `From: ${safeFromHeader}`,
      `To: ${safeToHeader}`,
      `Subject: ${encodedSubject}`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      normalizedBody,
      ''
    ].join('\r\n');

    await client.sendRaw(`${message}.\r\n`);
    const dataAck = await client.readResponse();
    if (dataAck.code !== 250) {
      throw new Error(`Rejet du message SMTP (${dataAck.code}) : ${dataAck.text}`);
    }

    try {
      await client.sendCommand('QUIT', [221]);
    } catch {
      // Certains serveurs ferment le socket immédiatement après DATA
    }
  } finally {
    client.close();
  }
}

/**
 * Construit l'objet et le corps texte de l'e-mail de réinitialisation selon la langue utilisateur.
 */
export function buildPasswordResetEmailContent(params: {
  displayName: string;
  code: string;
  ttlMinutes: number;
  language?: 'fr' | 'en';
}): { subject: string; text: string } {
  if (params.language === 'en') {
    return {
      subject: 'Eparnio — Your password reset code',
      text: [
        `Hello ${params.displayName},`,
        '',
        'You requested to reset your Eparnio password.',
        `Your 6-digit verification code is: ${params.code}`,
        '',
        `This code is valid for ${params.ttlMinutes} minutes.`,
        'If you did not request this, you can safely ignore this email.',
        '',
        '— The Eparnio Team'
      ].join('\n')
    };
  }

  return {
    subject: 'Eparnio — Code de réinitialisation de votre mot de passe',
    text: [
      `Bonjour ${params.displayName},`,
      '',
      'Vous avez demandé à réinitialiser votre mot de passe Eparnio.',
      `Votre code de vérification à 6 chiffres est : ${params.code}`,
      '',
      `Ce code est valable pendant ${params.ttlMinutes} minutes.`,
      "Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet e-mail en toute sécurité.",
      '',
      "— L'équipe Eparnio"
    ].join('\n')
  };
}

export async function sendPasswordResetCodeEmail(params: {
  to: string;
  displayName: string;
  code: string;
  ttlMinutes: number;
  language?: 'fr' | 'en';
}): Promise<{ deliveredVia: 'custom' | 'smtp' | 'console' }> {
  if (customEmailSender) {
    await customEmailSender(params);
    return { deliveredVia: 'custom' };
  }

  const smtpUser = env.SMTP_USER.trim();
  const smtpPass = env.SMTP_PASS.replace(/\s+/g, '');

  if (smtpUser && smtpPass) {
    const { subject, text } = buildPasswordResetEmailContent(params);

    await sendSmtpMail({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      user: smtpUser,
      pass: smtpPass,
      from: env.SMTP_FROM,
      to: params.to,
      subject,
      text
    });

    return { deliveredVia: 'smtp' };
  }

  if (env.NODE_ENV === 'production') {
    throw new AppError(
      'Le service d’envoi d’e-mail (SMTP) n’est pas configuré sur ce serveur',
      503
    );
  }

  if (env.NODE_ENV === 'development') {
    console.info(
      `[Eparnio DEV SMTP] Code de réinitialisation pour ${params.to} : ${params.code} (valable ${params.ttlMinutes} min)`
    );
  }

  return { deliveredVia: 'console' };
}

```

---

## `backend/src/services/envelope.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import {
  type EnvelopePillar,
  EnvelopeModel,
  toEnvelopeResponse
} from '../models/Envelope.model';
import {
  type ISavingsGoal,
  SavingsGoalModel,
  toSavingsGoalResponse
} from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { computeEnvelopeHistory } from './envelopeHistory.service';
import { computeEnvelopePaceComparison } from './envelopePace.service';
import { computePeriodEnvelopesVariance } from './fixedChargeVariance.service';
import { syncLinkedAssetAccountForGoalDelta } from './netWorth.service';
import {
  propagateEnvelopeRollover,
  propagateRecurringEnvelopeToFuturePeriods
} from './periodRollover.service';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
export type EnvelopeRolloverMode = 'positive_only' | 'both';

export interface CreateEnvelopeInput {
  pillar: EnvelopePillar;
  name: string;
  allocatedAmount: number;
  icon?: string;
  color?: string;
  date?: Date;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: Date | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: EnvelopeRolloverMode;
  memberId?: string;
  linkedGoalId?: string;
}

export interface UpdateEnvelopeInput {
  name?: string;
  allocatedAmount?: number;
  icon?: string;
  color?: string;
  date?: Date;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: Date | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: EnvelopeRolloverMode;
  order?: number;
  memberId?: string | null;
  linkedGoalId?: string | null;
}

export async function listEnvelopesForPeriod(input: {
  periodId: string;
  userId?: string;
  pillar?: EnvelopePillar;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const filter: Record<string, unknown> = { budgetPeriodId: period._id };
  if (input.pillar) {
    filter.pillar = input.pillar;
  }

  const envelopes = await EnvelopeModel.find(filter).sort({ order: 1, createdAt: 1 });
  const { varianceByEnvelopeId } = await computePeriodEnvelopesVariance(
    String(period._id),
    envelopes
  );

  return {
    envelopes: envelopes.map((env) => {
      const base = toEnvelopeResponse(env);
      const variance = varianceByEnvelopeId.get(base.id);
      return variance ? { ...base, variance } : base;
    }),
    period: toBudgetPeriodResponse(period)
  };
}

export async function createEnvelopeForPeriod(input: {
  periodId: string;
  userId?: string;
  payload: CreateEnvelopeInput;
}) {
  const { payload } = input;
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  if (payload.linkedGoalId) {
    const targetGoal = await SavingsGoalModel.findOne({
      _id: payload.linkedGoalId,
      budgetId: period.budgetId
    });
    if (!targetGoal) {
      throw new AppError('Objectif d’épargne introuvable sur ce budget', 404);
    }
  }

  const lastInPillar = await EnvelopeModel.findOne({
    budgetPeriodId: period._id,
    pillar: payload.pillar
  }).sort({ order: -1 });

  const isRecurring = payload.isRecurring ?? false;
  const supportsAdvancedRecurrence = isRecurring && payload.pillar !== 'variable_envelope';

  const envelope = await EnvelopeModel.create({
    budgetId: period.budgetId,
    budgetPeriodId: period._id,
    pillar: payload.pillar,
    name: payload.name,
    allocatedAmount: roundCurrency(payload.allocatedAmount),
    spentOrPaidAmount: 0,
    icon:
      payload.icon ??
      (payload.pillar === 'income' ? '💵' : payload.pillar === 'savings' ? '🐷' : '💡'),
    color: payload.color ?? '#38BDF8',
    date: payload.date ?? new Date(),
    isRecurring,
    isSubscription: payload.pillar === 'fixed_charge' ? (payload.isSubscription ?? false) : false,
    recurrenceFrequency: supportsAdvancedRecurrence
      ? (payload.recurrenceFrequency ?? 'monthly')
      : 'monthly',
    recurrenceEndDate: supportsAdvancedRecurrence
      ? (payload.recurrenceEndDate ?? undefined)
      : undefined,
    recurrenceRemainingCount: supportsAdvancedRecurrence
      ? (payload.recurrenceRemainingCount ?? undefined)
      : undefined,
    isPaid: payload.isPaid ?? false,
    rolloverEnabled:
      payload.pillar === 'variable_envelope' ? (payload.rolloverEnabled ?? false) : false,
    rolloverMode: payload.rolloverMode ?? 'positive_only',
    rolloverAmount: 0,
    memberId: payload.memberId,
    linkedGoalId: payload.linkedGoalId,
    order: (lastInPillar?.order ?? -1) + 1
  });

  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const updatedGoal = envelope.linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId)
    : null;

  if (updatedGoal && envelope.pillar === 'savings' && envelope.allocatedAmount > 0) {
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      envelope.allocatedAmount,
      `Versement épargne : ${envelope.name}`
    );
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  emitBudgetActivity({
    budgetId: String(period.budgetId),
    periodId: String(period._id),
    type: envelope.pillar === 'savings' ? 'goal.contributed' : 'envelope.created',
    actorUserId: input.userId!,
    actorName: '',
    summary: `a ajouté ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'goals', 'analytics']
  });

  return {
    envelope: toEnvelopeResponse(envelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function updateEnvelopeForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  payload: UpdateEnvelopeInput;
}) {
  const { payload } = input;
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const previousGoalId = envelope.linkedGoalId?.toString();
  const previousAllocatedAmount = envelope.allocatedAmount;

  if (payload.linkedGoalId) {
    const targetGoal = await SavingsGoalModel.findOne({
      _id: payload.linkedGoalId,
      budgetId: period.budgetId
    });
    if (!targetGoal) {
      throw new AppError('Objectif d’épargne introuvable sur ce budget', 404);
    }
  }

  if (payload.name !== undefined) envelope.name = payload.name;
  if (payload.allocatedAmount !== undefined) {
    envelope.allocatedAmount = roundCurrency(payload.allocatedAmount);
  }
  if (payload.icon !== undefined) envelope.icon = payload.icon;
  if (payload.color !== undefined) envelope.color = payload.color;
  if (payload.date !== undefined) envelope.date = payload.date;
  if (payload.isRecurring !== undefined) envelope.isRecurring = payload.isRecurring;
  if (envelope.pillar === 'variable_envelope' || !envelope.isRecurring) {
    envelope.recurrenceFrequency = 'monthly';
    envelope.recurrenceEndDate = undefined;
    envelope.recurrenceRemainingCount = undefined;
  } else {
    if (payload.isSubscription !== undefined && envelope.pillar === 'fixed_charge') {
      envelope.isSubscription = payload.isSubscription;
    }
    if (payload.recurrenceFrequency !== undefined) {
      envelope.recurrenceFrequency = payload.recurrenceFrequency;
    }
    if (payload.recurrenceEndDate !== undefined) {
      envelope.recurrenceEndDate = payload.recurrenceEndDate ?? undefined;
    }
    if (payload.recurrenceRemainingCount !== undefined) {
      envelope.recurrenceRemainingCount = payload.recurrenceRemainingCount ?? undefined;
    }
  }
  if (payload.isPaid !== undefined) envelope.isPaid = payload.isPaid;
  if (payload.rolloverEnabled !== undefined) envelope.rolloverEnabled = payload.rolloverEnabled;
  if (payload.rolloverMode !== undefined) envelope.rolloverMode = payload.rolloverMode;
  if (payload.order !== undefined) envelope.order = payload.order;
  if (payload.memberId !== undefined) {
    envelope.memberId = payload.memberId ? new Types.ObjectId(payload.memberId) : undefined;
  }
  if (payload.linkedGoalId !== undefined) {
    envelope.linkedGoalId = payload.linkedGoalId
      ? new Types.ObjectId(payload.linkedGoalId)
      : undefined;
  }

  await envelope.save();
  await propagateEnvelopeRollover(envelope._id);
  const updatedPeriod = await recalculatePeriodSummary(period._id);

  let updatedGoal: ISavingsGoal | null = null;
  const nextGoalId = envelope.linkedGoalId?.toString();
  if (previousGoalId && previousGoalId !== nextGoalId) {
    const prevGoal = await recalculateSavingsGoalCurrentAmount(previousGoalId);
    updatedGoal = prevGoal;
    if (prevGoal && envelope.pillar === 'savings' && previousAllocatedAmount > 0) {
      await syncLinkedAssetAccountForGoalDelta(
        prevGoal,
        -previousAllocatedAmount,
        `Retrait liaison épargne : ${envelope.name}`
      );
    }
  }
  if (envelope.linkedGoalId) {
    updatedGoal = await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId);
    if (updatedGoal && envelope.pillar === 'savings') {
      const delta =
        previousGoalId === nextGoalId
          ? roundCurrency(envelope.allocatedAmount - previousAllocatedAmount)
          : envelope.allocatedAmount;
      if (Math.abs(delta) >= 0.005) {
        await syncLinkedAssetAccountForGoalDelta(
          updatedGoal,
          delta,
          `Ajustement épargne : ${envelope.name}`
        );
      }
    }
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  if (typeof payload.isPaid === 'boolean') {
    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'envelope.paid_toggled',
      actorUserId: input.userId!,
      actorName: '',
      summary: payload.isPaid
        ? `a pointé ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`
        : `a dépointé ${envelope.name}`,
      invalidateKeys: ['period', 'envelopes', 'analytics']
    });
  }

  return {
    envelope: toEnvelopeResponse(envelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function reorderEnvelopesForPeriod(input: {
  periodId: string;
  userId?: string;
  orderedIds: string[];
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const operations = input.orderedIds.map((id, index) => ({
    updateOne: {
      filter: {
        _id: new Types.ObjectId(id),
        budgetPeriodId: period._id
      },
      update: { $set: { order: index } }
    }
  }));

  await EnvelopeModel.bulkWrite(operations);

  const updated = await EnvelopeModel.find({
    budgetPeriodId: period._id,
    _id: { $in: input.orderedIds }
  }).sort({ order: 1, createdAt: 1 });

  return {
    envelopes: updated.map(toEnvelopeResponse)
  };
}

export async function deleteEnvelopeForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  rawIsPaid?: unknown;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const linkedGoalId = envelope.linkedGoalId;

  await TransactionModel.deleteMany({ envelopeId: envelope._id, budgetPeriodId: period._id });
  await envelope.deleteOne();
  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const updatedGoal = linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(linkedGoalId)
    : null;

  if (updatedGoal && envelope.pillar === 'savings' && envelope.allocatedAmount > 0) {
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      -envelope.allocatedAmount,
      `Suppression versement épargne : ${envelope.name}`
    );
  }

  await propagateRecurringEnvelopeToFuturePeriods(envelope, period);

  if (typeof input.rawIsPaid === 'boolean') {
    emitBudgetActivity({
      budgetId: String(period.budgetId),
      periodId: String(period._id),
      type: 'envelope.paid_toggled',
      actorUserId: input.userId!,
      actorName: '',
      summary: input.rawIsPaid
        ? `a pointé ${envelope.name} (${envelope.allocatedAmount.toFixed(2).replace('.', ',')} €)`
        : `a dépointé ${envelope.name}`,
      invalidateKeys: ['period', 'envelopes', 'analytics']
    });
  }

  return {
    deletedId: input.id,
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

export async function bulkUpdateEnvelopesPaidForPeriod(input: {
  periodId: string;
  userId?: string;
  envelopeIds: string[];
  isPaid: boolean;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId, { requireWrite: true });

  const targets = await EnvelopeModel.find({
    budgetPeriodId: period._id,
    pillar: 'fixed_charge',
    _id: { $in: input.envelopeIds }
  });

  if (targets.length === 0) {
    return {
      updatedCount: 0,
      envelopes: [],
      period: toBudgetPeriodResponse(period)
    };
  }

  await Promise.all(
    targets.map((item) => {
      item.isPaid = input.isPaid;
      item.spentOrPaidAmount = input.isPaid ? item.allocatedAmount : 0;
      return item.save();
    })
  );

  const updatedPeriod = await recalculatePeriodSummary(period._id);

  return {
    updatedCount: targets.length,
    envelopes: targets.map(toEnvelopeResponse),
    period: toBudgetPeriodResponse(updatedPeriod)
  };
}

export async function getEnvelopeHistoryForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
  months: 6 | 12;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable dans cette période.', 404);
  }

  return computeEnvelopeHistory(period, envelope, input.months);
}

export async function getEnvelopePaceComparisonForPeriod(input: {
  periodId: string;
  id: string;
  userId?: string;
}) {
  const { period } = await assertPeriodAccess(input.periodId, input.userId);

  const envelope = await EnvelopeModel.findOne({ _id: input.id, budgetPeriodId: period._id });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable dans cette période.', 404);
  }

  return computeEnvelopePaceComparison(period, envelope);
}

```

---

## `backend/src/services/envelopeComparison.service.ts`

```ts
import type { Types } from 'mongoose';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';

export interface EnvelopeComparisonItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentSpent: number;
  previousMonthSpent: number | null;
  average3mSpent: number | null;
  historyMonthsCount?: number;
  deltaVsPrevious: number | null;
  deltaVsAverage3m: number | null;
  percentVsAverage3m: number | null;
}

export interface EnvelopeRecalibrationSuggestion {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  average3mSpent: number;
  suggestedAllocated: number;
  deltaAmount: number;
  deltaPercent: number;
  direction: 'underestimated' | 'overestimated';
  historyMonthsCount: number;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Calcul pur de la comparaison d'une enveloppe variable face au mois précédent et à la moyenne 3 mois.
 */
export function computeEnvelopeComparisonItem(params: {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentSpent: number;
  previousMonthSpent: number | null;
  historySpents: number[];
}): EnvelopeComparisonItem {
  const { envelopeId, name, icon, color, currentSpent, previousMonthSpent, historySpents } = params;

  const average3mSpent =
    historySpents.length > 0
      ? round2(historySpents.reduce((sum, v) => sum + v, 0) / historySpents.length)
      : null;

  const deltaVsPrevious =
    previousMonthSpent !== null ? round2(currentSpent - previousMonthSpent) : null;

  const deltaVsAverage3m =
    average3mSpent !== null ? round2(currentSpent - average3mSpent) : null;

  const percentVsAverage3m =
    average3mSpent !== null && average3mSpent > 0 && deltaVsAverage3m !== null
      ? Math.round((deltaVsAverage3m / average3mSpent) * 100)
      : null;

  return {
    envelopeId,
    name,
    icon,
    color,
    currentSpent: round2(currentSpent),
    previousMonthSpent: previousMonthSpent !== null ? round2(previousMonthSpent) : null,
    average3mSpent,
    historyMonthsCount: historySpents.length,
    deltaVsPrevious,
    deltaVsAverage3m,
    percentVsAverage3m
  };
}

/**
 * Calcule jusqu'à 3 suggestions de recalibrage de plafond d'enveloppes variables
 * en comparant le plafond actuel à la moyenne réelle des 3 derniers mois (≥ 2 mois d'historique,
 * écart ≥ 15 % et ≥ 15 €, arrondi au multiple de 5 € le plus proche).
 */
export function computeEnvelopeRecalibrationSuggestions(
  comparisons: EnvelopeComparisonItem[],
  envelopes: Array<{ _id: Types.ObjectId | string; allocatedAmount: number }>
): EnvelopeRecalibrationSuggestion[] {
  const allocatedById = new Map(
    envelopes.map((env) => [env._id.toString(), Math.max(0, env.allocatedAmount)])
  );

  const suggestions: EnvelopeRecalibrationSuggestion[] = [];

  for (const item of comparisons) {
    const monthsCount = item.historyMonthsCount ?? 0;
    if (monthsCount < 2 || item.average3mSpent === null) {
      continue;
    }

    const currentAllocated = allocatedById.get(item.envelopeId);
    if (currentAllocated === undefined || currentAllocated <= 0) {
      continue;
    }

    const diff = item.average3mSpent - currentAllocated;
    const absDiff = Math.abs(diff);
    const absPercent = (absDiff / currentAllocated) * 100;

    if (absDiff < 15 || absPercent < 15) {
      continue;
    }

    const suggestedAllocated = Math.max(5, Math.round(item.average3mSpent / 5) * 5);
    if (suggestedAllocated === currentAllocated) {
      continue;
    }

    const deltaAmount = round2(suggestedAllocated - currentAllocated);
    const deltaPercent = Math.round((deltaAmount / currentAllocated) * 100);

    suggestions.push({
      envelopeId: item.envelopeId,
      name: item.name,
      icon: item.icon,
      color: item.color,
      currentAllocated: round2(currentAllocated),
      average3mSpent: round2(item.average3mSpent),
      suggestedAllocated,
      deltaAmount,
      deltaPercent,
      direction: deltaAmount > 0 ? 'underestimated' : 'overestimated',
      historyMonthsCount: monthsCount
    });
  }

  return suggestions
    .sort((a, b) => Math.abs(b.deltaAmount) - Math.abs(a.deltaAmount))
    .slice(0, 3);
}

/**
 * Calcule les comparaisons (vs M-1 et moyenne jusqu'à 3 mois précédents) pour les enveloppes
 * variables de la période active (chaînage `previousEnvelopeId` + fallback sur nom normalisé).
 */
export async function computeBudgetEnvelopeComparisons(
  budgetId: Types.ObjectId | string,
  currentPeriod: Pick<IBudgetPeriod, 'year' | 'month'>,
  currentVariableEnvelopes: Pick<
    IEnvelope,
    '_id' | 'name' | 'icon' | 'color' | 'spentOrPaidAmount' | 'previousEnvelopeId'
  >[]
): Promise<EnvelopeComparisonItem[]> {
  if (currentVariableEnvelopes.length === 0) return [];

  const previousPeriods = await BudgetPeriodModel.find({
    budgetId,
    $or: [
      { year: { $lt: currentPeriod.year } },
      { year: currentPeriod.year, month: { $lt: currentPeriod.month } }
    ]
  })
    .sort({ year: -1, month: -1 })
    .limit(3)
    .select('_id year month')
    .lean();

  if (previousPeriods.length === 0) {
    return currentVariableEnvelopes.map((env) =>
      computeEnvelopeComparisonItem({
        envelopeId: env._id.toString(),
        name: env.name,
        icon: env.icon,
        color: env.color,
        currentSpent: env.spentOrPaidAmount,
        previousMonthSpent: null,
        historySpents: []
      })
    );
  }

  const prevEnvelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: previousPeriods.map((p) => p._id) },
    pillar: 'variable_envelope'
  })
    .select('_id budgetPeriodId name spentOrPaidAmount previousEnvelopeId')
    .lean();

  const byId = new Map(prevEnvelopes.map((e) => [e._id.toString(), e]));
  const byPeriodAndName = new Map<string, (typeof prevEnvelopes)[number]>();
  for (const e of prevEnvelopes) {
    byPeriodAndName.set(`${e.budgetPeriodId.toString()}:${e.name.trim().toLowerCase()}`, e);
  }

  const m1PeriodId = previousPeriods[0]._id.toString();

  return currentVariableEnvelopes.map((env) => {
    const historySpents: number[] = [];
    let previousMonthSpent: number | null = null;

    // 1. Essayer le chaînage par previousEnvelopeId en priorité
    let cursorPrevId = env.previousEnvelopeId?.toString();
    const matchedPeriodIds = new Set<string>();

    while (cursorPrevId && matchedPeriodIds.size < previousPeriods.length) {
      const prevDoc = byId.get(cursorPrevId);
      if (!prevDoc) break;
      const pId = prevDoc.budgetPeriodId.toString();
      if (!matchedPeriodIds.has(pId)) {
        matchedPeriodIds.add(pId);
        historySpents.push(prevDoc.spentOrPaidAmount);
        if (pId === m1PeriodId) {
          previousMonthSpent = prevDoc.spentOrPaidAmount;
        }
      }
      cursorPrevId = prevDoc.previousEnvelopeId?.toString();
    }

    // 2. Compléter par fallback sur nom normalisé pour les périodes restantes
    const normalizedName = env.name.trim().toLowerCase();
    for (const p of previousPeriods) {
      const pId = p._id.toString();
      if (matchedPeriodIds.has(pId)) continue;
      const match = byPeriodAndName.get(`${pId}:${normalizedName}`);
      if (match) {
        matchedPeriodIds.add(pId);
        historySpents.push(match.spentOrPaidAmount);
        if (pId === m1PeriodId) {
          previousMonthSpent = match.spentOrPaidAmount;
        }
      }
    }

    return computeEnvelopeComparisonItem({
      envelopeId: env._id.toString(),
      name: env.name,
      icon: env.icon,
      color: env.color,
      currentSpent: env.spentOrPaidAmount,
      previousMonthSpent,
      historySpents
    });
  });
}

```

---

## `backend/src/services/envelopeHistory.service.ts`

```ts
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { roundCurrency } from './zeroBasedBudget.service';

const SHORT_MONTH_LABELS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
];

export interface EnvelopeHistoryPoint {
  year: number;
  month: number;
  label: string;
  allocatedAmount: number;
  spentAmount: number;
  isCurrent: boolean;
}

export interface EnvelopeHistoryResult {
  months: 6 | 12;
  monthsWithData: number;
  averageSpent: number;
  minSpent: number;
  maxSpent: number;
  points: EnvelopeHistoryPoint[];
}

/**
 * Calcule l'historique des dépenses et plafonds d'une enveloppe sur les 6 ou 12 derniers mois
 * (jusqu'à la période courante incluse), en rapprochant par nom normalisé.
 */
export async function computeEnvelopeHistory(
  period: Pick<IBudgetPeriod, '_id' | 'budgetId' | 'startDate' | 'year' | 'month'>,
  envelope: Pick<IEnvelope, '_id' | 'pillar' | 'name' | 'allocatedAmount' | 'spentOrPaidAmount'>,
  months: 6 | 12 = 6
): Promise<EnvelopeHistoryResult> {
  const periods = await BudgetPeriodModel.find({
    budgetId: period.budgetId,
    startDate: { $lte: period.startDate }
  })
    .sort({ startDate: -1 })
    .limit(months)
    .select('_id year month startDate')
    .lean();

  const chronologicalPeriods = [...periods].reverse();
  const periodIds = chronologicalPeriods.map((p) => p._id);

  const envelopesInPeriods = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: envelope.pillar
  })
    .select('_id budgetPeriodId name allocatedAmount spentOrPaidAmount')
    .lean();

  const normalizedName = envelope.name.trim().toLowerCase();
  const currentPeriodIdStr = period._id.toString();
  const currentEnvelopeIdStr = envelope._id.toString();

  const envelopesByPeriod = new Map<string, typeof envelopesInPeriods>();
  for (const candidate of envelopesInPeriods) {
    const key = candidate.budgetPeriodId.toString();
    const list = envelopesByPeriod.get(key) ?? [];
    list.push(candidate);
    envelopesByPeriod.set(key, list);
  }

  const points: EnvelopeHistoryPoint[] = [];
  const spentValues: number[] = [];

  for (const p of chronologicalPeriods) {
    const pIdStr = p._id.toString();
    const isCurrent = pIdStr === currentPeriodIdStr;
    const candidates = envelopesByPeriod.get(pIdStr) ?? [];

    const matched = isCurrent
      ? (candidates.find((c) => c._id.toString() === currentEnvelopeIdStr) ??
        candidates.find((c) => c.name.trim().toLowerCase() === normalizedName))
      : candidates.find((c) => c.name.trim().toLowerCase() === normalizedName);

    if (!matched && !isCurrent) {
      continue;
    }

    const allocatedAmount = roundCurrency(
      matched ? (matched.allocatedAmount ?? 0) : (envelope.allocatedAmount ?? 0)
    );
    const spentAmount = roundCurrency(
      matched ? (matched.spentOrPaidAmount ?? 0) : (envelope.spentOrPaidAmount ?? 0)
    );
    const label = SHORT_MONTH_LABELS[(p.month - 1 + 12) % 12] ?? `${p.month}`;

    points.push({
      year: p.year,
      month: p.month,
      label,
      allocatedAmount,
      spentAmount,
      isCurrent
    });
    spentValues.push(spentAmount);
  }

  const monthsWithData = points.length;
  const sumSpent = spentValues.reduce((acc, v) => acc + v, 0);
  const averageSpent = monthsWithData > 0 ? roundCurrency(sumSpent / monthsWithData) : 0;
  const minSpent = monthsWithData > 0 ? roundCurrency(Math.min(...spentValues)) : 0;
  const maxSpent = monthsWithData > 0 ? roundCurrency(Math.max(...spentValues)) : 0;

  return {
    months,
    monthsWithData,
    averageSpent,
    minSpent,
    maxSpent,
    points
  };
}

```

---

## `backend/src/services/envelopePace.service.ts`

```ts
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface EnvelopePaceComparisonResult {
  hasComparison: boolean;
  dayOffset: number;
  isFullPeriod: boolean;
  currentSpent: number;
  previousSpent: number;
  delta: number;
}

/**
 * Calcule la comparaison de rythme de dépense d'une enveloppe par rapport
 * au mois précédent à la même date du cycle (ou sur le cycle complet si la période est passée).
 */
export async function computeEnvelopePaceComparison(
  period: Pick<IBudgetPeriod, '_id' | 'budgetId' | 'startDate' | 'endDate'>,
  envelope: Pick<IEnvelope, '_id' | 'pillar' | 'name' | 'spentOrPaidAmount' | 'previousEnvelopeId'>,
  now: Date = new Date()
): Promise<EnvelopePaceComparisonResult> {
  const startMs = new Date(period.startDate).getTime();
  const endMs = new Date(period.endDate).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const isFullPeriod = now.getTime() >= endMs;
  const elapsedDays = Math.floor((now.getTime() - startMs) / DAY_MS) + 1;
  const dayOffset = isFullPeriod ? totalDays : Math.max(1, Math.min(totalDays, elapsedDays));

  const currentSpent = roundCurrency(envelope.spentOrPaidAmount ?? 0);

  // 1. Retrouver l'enveloppe équivalente sur la période précédente
  let prevEnvelope: Pick<IEnvelope, '_id' | 'budgetPeriodId'> | null = null;
  let prevPeriod: Pick<IBudgetPeriod, '_id' | 'startDate' | 'endDate'> | null = null;

  if (envelope.previousEnvelopeId) {
    const linked = await EnvelopeModel.findById(envelope.previousEnvelopeId)
      .select('_id budgetPeriodId')
      .lean();
    if (linked) {
      prevEnvelope = linked;
      prevPeriod = await BudgetPeriodModel.findById(linked.budgetPeriodId)
        .select('_id startDate endDate')
        .lean();
    }
  }

  if (!prevEnvelope || !prevPeriod) {
    prevPeriod = await BudgetPeriodModel.findOne({
      budgetId: period.budgetId,
      endDate: { $lt: period.startDate }
    })
      .sort({ endDate: -1 })
      .select('_id startDate endDate')
      .lean();

    if (prevPeriod) {
      const normalizedName = envelope.name.trim().toLowerCase();
      const candidates = await EnvelopeModel.find({
        budgetPeriodId: prevPeriod._id,
        pillar: envelope.pillar
      })
        .select('_id budgetPeriodId name')
        .lean();

      const matched = candidates.find(
        (candidate) => candidate.name.trim().toLowerCase() === normalizedName
      );
      if (matched) {
        prevEnvelope = matched;
      }
    }
  }

  if (!prevEnvelope || !prevPeriod) {
    return {
      hasComparison: false,
      dayOffset,
      isFullPeriod,
      currentSpent,
      previousSpent: 0,
      delta: 0
    };
  }

  // 2. Calculer les dépenses nettes cumulées de l'enveloppe M-1 jusqu'à la même date du cycle
  const prevStartMs = new Date(prevPeriod.startDate).getTime();
  const prevEndMs = new Date(prevPeriod.endDate).getTime();
  const cutoffDate = isFullPeriod
    ? new Date(prevEndMs)
    : new Date(Math.min(prevEndMs, prevStartMs + dayOffset * DAY_MS));

  const prevTransactions = await TransactionModel.find({
    envelopeId: prevEnvelope._id,
    date: { $lte: cutoffDate }
  })
    .select('amount type reimbursedAmount')
    .lean();

  let prevNetSpent = 0;
  for (const tx of prevTransactions) {
    if (tx.type === 'income') {
      prevNetSpent -= tx.amount;
    } else if (tx.type === 'expense') {
      prevNetSpent += Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0));
    }
  }

  const previousSpent = roundCurrency(prevNetSpent);
  const delta = roundCurrency(currentSpent - previousSpent);

  if (currentSpent === 0 && previousSpent === 0) {
    return {
      hasComparison: false,
      dayOffset,
      isFullPeriod,
      currentSpent,
      previousSpent,
      delta: 0
    };
  }

  return {
    hasComparison: true,
    dayOffset,
    isFullPeriod,
    currentSpent,
    previousSpent,
    delta
  };
}

```

---

## `backend/src/services/envelopeRebalance.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetPeriodResponse, type BudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse, type EnvelopeResponse } from '../models/Envelope.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { emitBudgetActivity } from './realtime.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface EnvelopeTransferItemInput {
  sourceEnvelopeId: string;
  amount: number;
}

export interface TransferEnvelopeBudgetInput {
  periodId: string;
  userId?: string;
  targetEnvelopeId: string;
  transfers: EnvelopeTransferItemInput[];
}

export interface TransferEnvelopeBudgetResult {
  targetEnvelope: EnvelopeResponse;
  sourceEnvelopes: EnvelopeResponse[];
  totalTransferred: number;
  periodSummary: BudgetPeriodResponse['summary'];
}

/**
 * Valide les règles métier pures d'un transfert de plafond entre enveloppes variables.
 */
export function validateTransferAmounts(
  targetEnvelopeId: string,
  transfers: EnvelopeTransferItemInput[]
): EnvelopeTransferItemInput[] {
  if (transfers.length === 0) {
    throw new AppError('Au moins une enveloppe source est requise pour le transfert', 400);
  }

  const seenSources = new Set<string>();
  const normalized: EnvelopeTransferItemInput[] = [];

  for (const item of transfers) {
    if (item.sourceEnvelopeId === targetEnvelopeId) {
      throw new AppError('L’enveloppe source et l’enveloppe cible doivent être différentes', 400);
    }
    if (seenSources.has(item.sourceEnvelopeId)) {
      throw new AppError('Chaque enveloppe source ne peut apparaître qu’une seule fois', 400);
    }
    const rounded = roundCurrency(item.amount);
    if (!Number.isFinite(rounded) || rounded <= 0) {
      throw new AppError('Le montant transféré doit être strictement positif', 400);
    }
    seenSources.add(item.sourceEnvelopeId);
    normalized.push({ sourceEnvelopeId: item.sourceEnvelopeId, amount: rounded });
  }

  return normalized;
}

/**
 * Transfère des plafonds budgétaires depuis une ou plusieurs enveloppes variables excédentaires
 * vers une enveloppe cible de la même période (delta net nul sur le Budget Base Zéro).
 */
export async function transferEnvelopeBudget(
  input: TransferEnvelopeBudgetInput
): Promise<TransferEnvelopeBudgetResult> {
  const { period, budget } = await assertPeriodAccess(input.periodId, input.userId, {
    requireWrite: true
  });

  const normalizedTransfers = validateTransferAmounts(input.targetEnvelopeId, input.transfers);

  const allIds = [
    new Types.ObjectId(input.targetEnvelopeId),
    ...normalizedTransfers.map((item) => new Types.ObjectId(item.sourceEnvelopeId))
  ];

  const envelopes = await EnvelopeModel.find({
    _id: { $in: allIds },
    budgetPeriodId: period._id
  });

  const byId = new Map(envelopes.map((env) => [env._id.toString(), env]));

  const target = byId.get(input.targetEnvelopeId);
  if (!target) {
    throw new AppError('Enveloppe cible introuvable dans cette période', 404);
  }
  if (target.pillar !== 'variable_envelope') {
    throw new AppError('Le rééquilibrage s’applique uniquement aux enveloppes variables', 400);
  }

  const sourceDocs = normalizedTransfers.map((item) => {
    const source = byId.get(item.sourceEnvelopeId);
    if (!source) {
      throw new AppError('Enveloppe source introuvable dans cette période', 404);
    }
    if (source.pillar !== 'variable_envelope') {
      throw new AppError('Les enveloppes sources doivent être des enveloppes variables', 400);
    }
    const available = roundCurrency(source.allocatedAmount - source.spentOrPaidAmount);
    if (item.amount > available + 0.001) {
      throw new AppError(
        `Excédent insuffisant sur l’enveloppe « ${source.name} » (disponible : ${available.toFixed(2)} €)`,
        400
      );
    }
    return { source, amount: item.amount };
  });

  let totalTransferred = 0;
  for (const { source, amount } of sourceDocs) {
    source.allocatedAmount = roundCurrency(Math.max(0, source.allocatedAmount - amount));
    totalTransferred = roundCurrency(totalTransferred + amount);
    await source.save();
  }

  target.allocatedAmount = roundCurrency(target.allocatedAmount + totalTransferred);
  await target.save();

  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const periodResponse = toBudgetPeriodResponse(updatedPeriod);

  if (input.userId) {
    emitBudgetActivity({
      budgetId: budget._id.toString(),
      periodId: period._id.toString(),
      actorUserId: input.userId,
      actorName: 'Un membre',
      type: 'envelope.updated',
      summary: `Rééquilibrage : +${totalTransferred.toFixed(2)} € transférés vers ${target.name}`,
      invalidateKeys: ['envelopes', 'period', 'analytics']
    });
  }

  return {
    targetEnvelope: toEnvelopeResponse(target),
    sourceEnvelopes: sourceDocs.map(({ source }) => toEnvelopeResponse(source)),
    totalTransferred,
    periodSummary: periodResponse.summary
  };
}

```

---

## `backend/src/services/envelopeRollover.service.ts`

```ts
import type { Types } from 'mongoose';
import { EnvelopeModel } from '../models/Envelope.model';

/**
 * Calcule le montant de report (rollover) qu'une enveloppe variable transmet au mois suivant.
 */
export function computeEnvelopeRolloverAmount(envelope: {
  pillar: string;
  allocatedAmount: number;
  rolloverAmount?: number;
  spentOrPaidAmount: number;
  rolloverEnabled?: boolean;
  rolloverMode?: string;
}): number {
  if (envelope.pillar !== 'variable_envelope' || !envelope.rolloverEnabled) {
    return 0;
  }
  const available = envelope.allocatedAmount + (envelope.rolloverAmount ?? 0);
  const remaining = Math.round((available - envelope.spentOrPaidAmount) * 100) / 100;
  if (envelope.rolloverMode === 'both') {
    return remaining;
  }
  return Math.max(0, remaining);
}

/**
 * Propage le recalcul de `rolloverAmount` vers les périodes suivantes chaînées via `previousEnvelopeId`.
 */
export async function propagateEnvelopeRollover(envelopeId: Types.ObjectId | string): Promise<void> {
  let current = await EnvelopeModel.findById(envelopeId);
  const visited = new Set<string>();

  while (current && !visited.has(current._id.toString())) {
    visited.add(current._id.toString());
    const next = await EnvelopeModel.findOne({ previousEnvelopeId: current._id });
    if (!next) break;

    const nextRollover = computeEnvelopeRolloverAmount(current);
    if (next.rolloverAmount !== nextRollover) {
      next.rolloverAmount = nextRollover;
      await next.save();
    }
    current = next;
  }
}

```

---

## `backend/src/services/envelopeSavingsTransfer.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { withOptionalTransaction } from '../utils/dbTransaction';
import { assertPeriodAccess } from './budgetAccess.service';
import { syncLinkedAssetAccountForGoalDelta } from './netWorth.service';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type EnvelopeSavingsTransferDirection = 'envelope_to_savings' | 'savings_to_envelope';

export interface EnvelopeSavingsTransferInput {
  periodId: string;
  userId?: string;
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string;
  goalId: string;
  amount: number;
  label?: string;
}

/**
 * Exécute de façon atomique un transfert transverse entre une enveloppe variable
 * et un objectif d'épargne (dans un sens ou dans l'autre), en préservant l'équilibre Base Zéro.
 */
export async function executeEnvelopeSavingsTransfer(input: EnvelopeSavingsTransferInput) {
  const { period, budget } = await assertPeriodAccess(input.periodId, input.userId, {
    requireWrite: true
  });

  if (period.closedAt) {
    throw new AppError('Cette période est clôturée et verrouillée en lecture seule', 423);
  }

  const normalizedAmount = roundCurrency(input.amount);
  if (!Number.isFinite(normalizedAmount) || normalizedAmount <= 0) {
    throw new AppError('Le montant du transfert doit être strictement positif', 400);
  }

  const envelope = await EnvelopeModel.findOne({
    _id: input.envelopeId,
    budgetPeriodId: period._id,
    pillar: 'variable_envelope'
  });
  if (!envelope) {
    throw new AppError('Enveloppe variable introuvable sur cette période', 404);
  }

  const goal = await SavingsGoalModel.findOne({
    _id: input.goalId,
    budgetId: budget._id
  });
  if (!goal) {
    throw new AppError('Objectif d’épargne introuvable dans ce budget', 404);
  }

  const result = await withOptionalTransaction(async () => {
    if (input.direction === 'envelope_to_savings') {
      const availableRemaining = roundCurrency(
        envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
      );
      const maxTransferable = roundCurrency(
        Math.max(0, Math.min(availableRemaining, envelope.allocatedAmount))
      );

      if (normalizedAmount > maxTransferable) {
        throw new AppError(
          `Montant supérieur au solde disponible dans l’enveloppe (${maxTransferable.toFixed(2)} €)`,
          400
        );
      }

      const transferLabel =
        input.label?.trim() || `Transfert ${envelope.name} → ${goal.name}`;

      envelope.allocatedAmount = roundCurrency(envelope.allocatedAmount - normalizedAmount);
      await envelope.save();

      await EnvelopeModel.create({
        budgetId: budget._id,
        budgetPeriodId: period._id,
        pillar: 'savings',
        name: transferLabel.slice(0, 80),
        icon: goal.icon || '💰',
        color: goal.color || '#22C55E',
        allocatedAmount: normalizedAmount,
        spentOrPaidAmount: normalizedAmount,
        isRecurring: false,
        isPaid: true,
        date: new Date(),
        linkedGoalId: goal._id
      });

      const updatedGoal = (await recalculateSavingsGoalCurrentAmount(goal._id)) ?? goal;
      await syncLinkedAssetAccountForGoalDelta(
        updatedGoal,
        normalizedAmount,
        `Transfert enveloppe : ${envelope.name}`
      );
      const updatedPeriod = (await recalculatePeriodSummary(period._id)) ?? period;

      return {
        envelope,
        goal: updatedGoal,
        period: updatedPeriod,
        transferLabel
      };
    }

    // savings_to_envelope
    const availableGoalAmount = roundCurrency(goal.currentAmount);
    if (normalizedAmount > availableGoalAmount) {
      throw new AppError(
        `Montant supérieur au solde disponible sur l’objectif d’épargne (${availableGoalAmount.toFixed(2)} €)`,
        400
      );
    }

    const transferLabel =
      input.label?.trim() || `Transfert ${goal.name} → ${envelope.name}`;

    goal.withdrawals.push({
      _id: new Types.ObjectId(),
      amount: normalizedAmount,
      label: transferLabel.slice(0, 100),
      date: new Date(),
      createdAt: new Date()
    });
    await goal.save();

    const updatedGoal = (await recalculateSavingsGoalCurrentAmount(goal._id)) ?? goal;
    await syncLinkedAssetAccountForGoalDelta(
      updatedGoal,
      -normalizedAmount,
      `Transfert vers enveloppe : ${envelope.name}`
    );

    envelope.allocatedAmount = roundCurrency(envelope.allocatedAmount + normalizedAmount);
    await envelope.save();

    const updatedPeriod = (await recalculatePeriodSummary(period._id)) ?? period;

    return {
      envelope,
      goal: updatedGoal,
      period: updatedPeriod,
      transferLabel
    };
  });

  if (input.userId) {
    emitBudgetActivity({
      budgetId: budget._id.toString(),
      periodId: period._id.toString(),
      actorUserId: input.userId,
      actorName: 'Membre',
      type: 'envelope.updated',
      summary: result.transferLabel,
      invalidateKeys: ['period', 'envelopes', 'goals', 'analytics', 'netWorth']
    });
  }

  return {
    direction: input.direction,
    amount: normalizedAmount,
    envelope: toEnvelopeResponse(result.envelope),
    goal: toSavingsGoalResponse(result.goal),
    period: toBudgetPeriodResponse(result.period)
  };
}

```

---

## `backend/src/services/export.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { toBudgetResponse } from '../models/Budget.model';
import { BudgetPeriodModel, toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { BudgetTemplateModel, toBudgetTemplateResponse } from '../models/BudgetTemplate.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { PayeeRuleModel, toPayeeRuleResponse } from '../models/PayeeRule.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { TransactionModel, toTransactionResponse } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { importJsonBackup, previewJsonBackup } from './jsonImport.service';

/**
 * Normalise un libellé en slug ASCII strict pour les en-têtes `Content-Disposition`.
 */
export function sanitizeDownloadSlug(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  return normalized || 'budget';
}

/**
 * Protège une cellule CSV contre l'injection de formules (=, +, -, @, tab, CR)
 * et applique les guillemets RFC 4180 si nécessaire (séparateur `;`).
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) {
    return '';
  }

  const raw = String(value);
  if (raw.length === 0) {
    return '';
  }

  const safe = /^[\t\r ]*[=+\-@]/.test(raw) || /^[\t\r]/.test(raw) ? `'${raw}` : raw;

  if (
    safe.includes(';') ||
    safe.includes(',') ||
    safe.includes('"') ||
    safe.includes('\n') ||
    safe.includes('\r')
  ) {
    return `"${safe.replace(/"/g, '""')}"`;
  }

  return safe;
}

function formatCsvDate(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toISOString().slice(0, 10);
}

async function loadMemberProfilesMap(
  budgetOwnerId: Types.ObjectId,
  memberUserIds: Types.ObjectId[]
): Promise<Map<string, { displayName?: string; avatarEmoji?: string; email?: string }>> {
  const uniqueIds = Array.from(
    new Set([budgetOwnerId.toString(), ...memberUserIds.map((id) => id.toString())])
  );
  const users = await UserModel.find({ _id: { $in: uniqueIds } }).select(
    'displayName avatarEmoji email'
  );
  const map = new Map<string, { displayName?: string; avatarEmoji?: string; email?: string }>();
  for (const user of users) {
    map.set(user._id.toString(), {
      displayName: user.displayName,
      avatarEmoji: user.avatarEmoji,
      email: user.email
    });
  }
  return map;
}

export interface ExportBudgetCsvParams {
  budgetId: string;
  userId?: string;
  periodId?: string;
  year?: number;
}

export interface ExportBudgetCsvResult {
  csvContent: string;
  filename: string;
}

/**
 * Construit le contenu CSV UTF-8 (avec BOM) et le nom de fichier d'export pour un budget.
 */
export async function buildBudgetCsvExport({
  budgetId,
  userId,
  periodId,
  year
}: ExportBudgetCsvParams): Promise<ExportBudgetCsvResult> {
  const { budget } = await assertBudgetAccess(budgetId, userId);

  let periods = [];
  if (periodId) {
    const targetPeriod = await BudgetPeriodModel.findOne({
      _id: periodId,
      budgetId: budget._id
    });
    if (!targetPeriod) {
      throw new AppError('Période budgétaire introuvable sur ce budget', 404);
    }
    periods = [targetPeriod];
  } else if (year) {
    periods = await BudgetPeriodModel.find({ budgetId: budget._id, year }).sort({
      year: 1,
      month: 1
    });
  } else {
    periods = await BudgetPeriodModel.find({ budgetId: budget._id }).sort({
      year: 1,
      month: 1
    });
  }

  const periodIds = periods.map((p) => p._id);
  const periodById = new Map(periods.map((p) => [p._id.toString(), p]));

  const [envelopes, transactions, goals, profiles] = await Promise.all([
    periodIds.length > 0
      ? EnvelopeModel.find({ budgetPeriodId: { $in: periodIds } }).sort({
          date: 1,
          pillar: 1,
          order: 1
        })
      : Promise.resolve([]),
    periodIds.length > 0
      ? TransactionModel.find({ budgetPeriodId: { $in: periodIds } }).sort({
          date: 1,
          createdAt: 1
        })
      : Promise.resolve([]),
    SavingsGoalModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
    loadMemberProfilesMap(
      budget.ownerId,
      budget.members.map((m) => m.userId)
    )
  ]);

  const envelopeById = new Map(envelopes.map((e) => [e._id.toString(), e]));
  const goalById = new Map(goals.map((g) => [g._id.toString(), g]));

  interface CsvRowEntry {
    sortDate: number;
    cells: Array<string | number | null | undefined>;
  }

  const rows: CsvRowEntry[] = [];

  for (const env of envelopes) {
    if (env.pillar === 'variable_envelope') continue;
    const period = periodById.get(env.budgetPeriodId.toString());
    const memberName = env.memberId
      ? profiles.get(env.memberId.toString())?.displayName ?? ''
      : '';
    const linkedGoalName = env.linkedGoalId
      ? goalById.get(env.linkedGoalId.toString())?.name
      : undefined;

    const typeLabel =
      env.pillar === 'income'
        ? 'Revenu'
        : env.pillar === 'fixed_charge'
          ? 'Charge fixe'
          : 'Épargne';
    const categoryLabel = linkedGoalName ?? typeLabel;
    const statusLabel = env.isPaid ? 'Pointé / Payé' : 'À venir';

    rows.push({
      sortDate: new Date(env.date).getTime(),
      cells: [
        formatCsvDate(env.date),
        period?.label ?? '',
        typeLabel,
        categoryLabel,
        env.name,
        Math.abs(env.allocatedAmount).toFixed(2),
        statusLabel,
        memberName,
        '',
        '0.00',
        Math.abs(env.allocatedAmount).toFixed(2),
        '',
        '',
        env.pillar === 'fixed_charge' && env.isSubscription ? 'Oui' : ''
      ]
    });
  }

  for (const tx of transactions) {
    const period = periodById.get(tx.budgetPeriodId.toString());
    const env = envelopeById.get(tx.envelopeId.toString());
    const payerName = profiles.get(tx.paidByUserId.toString())?.displayName ?? '';
    const typeLabel =
      tx.type === 'income'
        ? 'Remboursement'
        : tx.type === 'transfer'
          ? 'Virement'
          : 'Dépense variable';
    const rawAmount = Math.abs(tx.amount);
    const reimbursedAmount = Math.max(0, tx.reimbursedAmount ?? 0);
    const netAmount = Math.max(0, rawAmount - reimbursedAmount);
    const reimbursementStatusLabel =
      tx.reimbursementStatus === 'reimbursed'
        ? 'Remboursé'
        : tx.reimbursementStatus === 'partial'
          ? 'Remb. partiel'
          : tx.reimbursementStatus === 'expected'
            ? 'Remb. attendu'
            : '';
    const tagsLabel = (tx.tags ?? []).map((tag) => `#${tag}`).join(' ');

    rows.push({
      sortDate: new Date(tx.date).getTime(),
      cells: [
        formatCsvDate(tx.date),
        period?.label ?? '',
        typeLabel,
        env?.name ?? 'Enveloppe',
        tx.label,
        rawAmount.toFixed(2),
        'Enregistrée',
        payerName,
        tx.notes ?? '',
        reimbursedAmount.toFixed(2),
        netAmount.toFixed(2),
        reimbursementStatusLabel,
        tagsLabel,
        ''
      ]
    });
  }

  for (const goal of goals) {
    for (const withdrawal of goal.withdrawals ?? []) {
      const wTime = new Date(withdrawal.date).getTime();
      const matchesFilter = periodId
        ? periods.some(
            (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
          )
        : year
          ? new Date(withdrawal.date).getUTCFullYear() === year ||
            periods.some(
              (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
            )
          : true;

      if (!matchesFilter) continue;

      const matchedPeriod = periods.find(
        (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
      );
      const memberName = withdrawal.memberId
        ? profiles.get(withdrawal.memberId.toString())?.displayName ?? ''
        : '';

      rows.push({
        sortDate: wTime,
        cells: [
          formatCsvDate(withdrawal.date),
          matchedPeriod?.label ?? '',
          'Retrait épargne',
          goal.name,
          withdrawal.label,
          Math.abs(withdrawal.amount).toFixed(2),
          'Effectué',
          memberName,
          withdrawal.notes ?? '',
          '0.00',
          Math.abs(withdrawal.amount).toFixed(2),
          '',
          '',
          ''
        ]
      });
    }
  }

  rows.sort((a, b) => a.sortDate - b.sortDate);

  const header = [
    'Date',
    'Période',
    'Type',
    'Catégorie / Enveloppe',
    'Libellé',
    'Montant (EUR)',
    'Statut',
    'Membre',
    'Notes',
    'Remboursé (EUR)',
    'Coût net (EUR)',
    'Statut remboursement',
    'Tags',
    'Abonnement'
  ];

  const lines = [
    header.map(escapeCsvCell).join(';'),
    ...rows.map((row) => row.cells.map(escapeCsvCell).join(';'))
  ];

  const csvContent = `\uFEFF${lines.join('\r\n')}`;
  const slug = sanitizeDownloadSlug(budget.name);
  const scope =
    periodId && periods[0]
      ? `${periods[0].year}-${String(periods[0].month).padStart(2, '0')}`
      : year
        ? String(year)
        : 'complet';

  return {
    csvContent,
    filename: `eparnio-${slug}-${scope}.csv`
  };
}

/**
 * Construit la sauvegarde JSON complète (schéma v2) et le nom de fichier d'export pour un budget.
 */
export async function buildBudgetJsonExport(budgetId: string, userId?: string) {
  const { budget } = await assertBudgetAccess(budgetId, userId);

  const [periods, envelopes, transactions, goals, assets, payeeRules, templates, profiles] =
    await Promise.all([
      BudgetPeriodModel.find({ budgetId: budget._id }).sort({ year: 1, month: 1 }),
      EnvelopeModel.find({ budgetId: budget._id }).sort({
        budgetPeriodId: 1,
        pillar: 1,
        order: 1
      }),
      TransactionModel.find({ budgetId: budget._id }).sort({ date: 1, createdAt: 1 }),
      SavingsGoalModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
      AssetAccountModel.find({ budgetId: budget._id }).sort({ createdAt: 1 }),
      PayeeRuleModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
      BudgetTemplateModel.find({ budgetId: budget._id }).sort({ createdAt: 1 }),
      loadMemberProfilesMap(
        budget.ownerId,
        budget.members.map((m) => m.userId)
      )
    ]);

  const slug = sanitizeDownloadSlug(budget.name);

  return {
    filename: `eparnio-backup-${slug}.json`,
    payload: {
      status: 'ok' as const,
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      budget: toBudgetResponse(budget, profiles),
      periods: periods.map(toBudgetPeriodResponse),
      envelopes: envelopes.map(toEnvelopeResponse),
      transactions: transactions.map(toTransactionResponse),
      goals: goals.map(toSavingsGoalResponse),
      payeeRules: payeeRules.map(toPayeeRuleResponse),
      templates: templates.map(toBudgetTemplateResponse),
      assets: assets.map((asset) => ({
        id: asset._id.toString(),
        budgetId: asset.budgetId.toString(),
        name: asset.name,
        category: asset.category,
        icon: asset.icon,
        color: asset.color,
        currentBalance: asset.currentBalance,
        history: (asset.history ?? []).map((point) => ({
          date: new Date(point.date).toISOString(),
          balance: point.balance
        })),
        operations: (asset.operations ?? []).map((op) => ({
          ...(op._id ? { id: op._id.toString() } : {}),
          date: new Date(op.date).toISOString(),
          type: op.type,
          amount: op.amount,
          label: op.label,
          balanceAfter: op.balanceAfter,
          counterpartyType: op.counterpartyType,
          ...(op.counterpartyId ? { counterpartyId: op.counterpartyId } : {}),
          ...(op.counterpartyName ? { counterpartyName: op.counterpartyName } : {})
        })),
        createdAt: asset.createdAt.toISOString(),
        updatedAt: asset.updatedAt.toISOString()
      }))
    }
  };
}

/**
 * Valide une sauvegarde JSON sans écriture en base et retourne son aperçu.
 */
export function previewBudgetJsonBackup(rawInput: unknown) {
  return previewJsonBackup(rawInput);
}

/**
 * Restaure une sauvegarde JSON en créant un nouvel espace budgétaire (`create_new`).
 */
export async function importBudgetJsonBackupCreateNew(rawInput: unknown, userId?: string) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  return importJsonBackup({
    rawInput,
    userId,
    mode: 'create_new'
  });
}

/**
 * Restaure une sauvegarde JSON en remplaçant un espace budgétaire existant (`replace_existing`).
 */
export async function importBudgetJsonBackupReplaceExisting(
  rawInput: unknown,
  targetBudgetId: string,
  userId?: string
) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  return importJsonBackup({
    rawInput,
    userId,
    mode: 'replace_existing',
    targetBudgetId
  });
}

```

---

## `backend/src/services/fixedChargeVariance.service.ts`

```ts
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { roundCurrency } from './zeroBasedBudget.service';

export interface EnvelopeVariance {
  previousAmount: number;
  deltaAmount: number;
  deltaPercent: number;
}

export interface FixedChargeVarianceItem {
  envelopeId: string;
  name: string;
  icon: string;
  pillar: 'income' | 'fixed_charge';
  previousAmount: number;
  currentAmount: number;
  deltaAmount: number;
  deltaPercent: number;
}

export interface FixedChargesVarianceSummary {
  netDelta: number;
  increasesCount: number;
  decreasesCount: number;
  items: FixedChargeVarianceItem[];
}

export function calculateVariance(
  currentAmount: number,
  previousAmount: number
): EnvelopeVariance | null {
  const deltaAmount = roundCurrency(currentAmount - previousAmount);
  if (Math.abs(deltaAmount) < 0.01) {
    return null;
  }
  const deltaPercent =
    previousAmount > 0
      ? Math.round((deltaAmount / previousAmount) * 1000) / 10
      : 0;
  return {
    previousAmount: roundCurrency(previousAmount),
    deltaAmount,
    deltaPercent,
  };
}

export async function computePeriodEnvelopesVariance(
  periodId: string,
  envelopes: Array<Pick<IEnvelope, '_id' | 'pillar' | 'name' | 'icon' | 'allocatedAmount' | 'previousEnvelopeId'>>
): Promise<{
  varianceByEnvelopeId: Map<string, EnvelopeVariance>;
  fixedChargesVarianceSummary: FixedChargesVarianceSummary;
}> {
  const varianceByEnvelopeId = new Map<string, EnvelopeVariance>();
  const emptySummary: FixedChargesVarianceSummary = {
    netDelta: 0,
    increasesCount: 0,
    decreasesCount: 0,
    items: [],
  };

  const targetEnvelopes = envelopes.filter(
    (e) => e.pillar === 'fixed_charge' || e.pillar === 'income'
  );
  if (targetEnvelopes.length === 0) {
    return { varianceByEnvelopeId, fixedChargesVarianceSummary: emptySummary };
  }

  const currentPeriod = await BudgetPeriodModel.findById(periodId)
    .select('budgetId startDate')
    .lean();
  if (!currentPeriod) {
    return { varianceByEnvelopeId, fixedChargesVarianceSummary: emptySummary };
  }

  const prevPeriod = await BudgetPeriodModel.findOne({
    budgetId: currentPeriod.budgetId,
    startDate: { $lt: currentPeriod.startDate },
  })
    .sort({ startDate: -1 })
    .select('_id')
    .lean();

  const prevEnvelopes = prevPeriod
    ? await EnvelopeModel.find({
        budgetPeriodId: prevPeriod._id,
        pillar: { $in: ['fixed_charge', 'income'] },
      })
        .select('_id pillar name allocatedAmount')
        .lean()
    : [];

  const prevById = new Map(prevEnvelopes.map((e) => [String(e._id), e]));
  const prevByKey = new Map(
    prevEnvelopes.map((e) => [`${e.pillar}:${e.name.trim().toLowerCase()}`, e])
  );

  let netDelta = 0;
  let increasesCount = 0;
  let decreasesCount = 0;
  const items: FixedChargeVarianceItem[] = [];

  for (const env of targetEnvelopes) {
    const prevMatch =
      (env.previousEnvelopeId ? prevById.get(String(env.previousEnvelopeId)) : undefined) ??
      prevByKey.get(`${env.pillar}:${env.name.trim().toLowerCase()}`);

    if (!prevMatch) continue;

    const variance = calculateVariance(env.allocatedAmount || 0, prevMatch.allocatedAmount || 0);
    if (!variance) continue;

    const envId = String(env._id);
    varianceByEnvelopeId.set(envId, variance);

    if (env.pillar === 'fixed_charge') {
      netDelta = roundCurrency(netDelta + variance.deltaAmount);
      if (variance.deltaAmount > 0) increasesCount += 1;
      if (variance.deltaAmount < 0) decreasesCount += 1;
    }

    items.push({
      envelopeId: envId,
      name: env.name,
      icon: env.icon || '📌',
      pillar: env.pillar as 'income' | 'fixed_charge',
      previousAmount: variance.previousAmount,
      currentAmount: roundCurrency(env.allocatedAmount || 0),
      deltaAmount: variance.deltaAmount,
      deltaPercent: variance.deltaPercent,
    });
  }

  return {
    varianceByEnvelopeId,
    fixedChargesVarianceSummary: {
      netDelta,
      increasesCount,
      decreasesCount,
      items,
    },
  };
}

```

---

## `backend/src/services/goal.service.ts`

```ts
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

```

---

## `backend/src/services/goalProjection.service.ts`

```ts
import type { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import type { ISavingsGoal } from '../models/SavingsGoal.model';

export interface GoalProjection {
  averageMonthlyContribution3m: number;
  estimatedCompletionDate: string | null;
  monthsToTarget: number | null;
}

const MAX_PROJECTION_MONTHS = 600;

/**
 * Calcule la projection réelle d'atteinte d'un objectif d'épargne à partir de la moyenne
 * des versements réels observés sur les dernières périodes (jusqu'à 3 mois).
 */
export function computeGoalProjection(params: {
  currentAmount: number;
  targetAmount: number;
  totalContributionsInWindow: number;
  windowMonthsCount: number;
  referenceDate?: Date;
}): GoalProjection {
  const {
    currentAmount,
    targetAmount,
    totalContributionsInWindow,
    windowMonthsCount,
    referenceDate = new Date()
  } = params;

  const divisor = Math.max(1, Math.min(3, windowMonthsCount));
  const averageMonthlyContribution3m =
    Math.round((Math.max(0, totalContributionsInWindow) / divisor) * 100) / 100;

  if (currentAmount >= targetAmount) {
    return {
      averageMonthlyContribution3m,
      estimatedCompletionDate: null,
      monthsToTarget: 0
    };
  }

  if (averageMonthlyContribution3m <= 0) {
    return {
      averageMonthlyContribution3m: 0,
      estimatedCompletionDate: null,
      monthsToTarget: null
    };
  }

  const remaining = Math.max(0, targetAmount - currentAmount);
  const rawMonths = Math.ceil(remaining / averageMonthlyContribution3m);
  const monthsToTarget = Math.min(MAX_PROJECTION_MONTHS, Math.max(1, rawMonths));

  const targetDate = new Date(
    Date.UTC(referenceDate.getUTCFullYear(), referenceDate.getUTCMonth() + monthsToTarget, 1)
  );
  const estimatedCompletionDate = targetDate.toISOString().slice(0, 10);

  return {
    averageMonthlyContribution3m,
    estimatedCompletionDate,
    monthsToTarget
  };
}

/**
 * Calcule les projections pour tous les objectifs d'un budget à partir des 3 dernières périodes.
 */
export async function computeBudgetGoalsProjections(
  budgetId: Types.ObjectId | string,
  goals: ISavingsGoal[],
  referenceDate: Date = new Date()
): Promise<Map<string, GoalProjection>> {
  const result = new Map<string, GoalProjection>();
  if (goals.length === 0) return result;

  const recentPeriods = await BudgetPeriodModel.find({ budgetId })
    .sort({ year: -1, month: -1 })
    .limit(3)
    .select('_id')
    .lean();

  const periodIds = recentPeriods.map((p) => p._id);
  const windowMonthsCount = Math.max(1, periodIds.length);

  const contributionsByGoalId = new Map<string, number>();
  if (periodIds.length > 0) {
    const savingsEnvelopes = await EnvelopeModel.find({
      budgetId,
      budgetPeriodId: { $in: periodIds },
      pillar: 'savings',
      linkedGoalId: { $exists: true, $ne: null }
    })
      .select('linkedGoalId allocatedAmount')
      .lean();

    for (const env of savingsEnvelopes) {
      if (!env.linkedGoalId) continue;
      const key = env.linkedGoalId.toString();
      contributionsByGoalId.set(
        key,
        (contributionsByGoalId.get(key) ?? 0) + Math.max(0, env.allocatedAmount)
      );
    }
  }

  for (const goal of goals) {
    const goalId = goal._id.toString();
    result.set(
      goalId,
      computeGoalProjection({
        currentAmount: goal.currentAmount,
        targetAmount: goal.targetAmount,
        totalContributionsInWindow: contributionsByGoalId.get(goalId) ?? 0,
        windowMonthsCount,
        referenceDate
      })
    );
  }

  return result;
}

```

---

## `backend/src/services/invite.service.ts`

```ts
import crypto from 'node:crypto';
import { Types } from 'mongoose';
import { env } from '../config/env';
import { AppError } from '../middlewares/error.middleware';
import {
  type BudgetMemberProfileInfo,
  BudgetModel,
  type BudgetResponse,
  type ContributionMode,
  type IBudget,
  toBudgetResponse
} from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { UserModel } from '../models/User.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export const MEMBER_COLOR_PALETTE = [
  '#7C3AED',
  '#EC4899',
  '#06B6D4',
  '#16A34A',
  '#F59E0B',
  '#3B82F6',
  '#EF4444',
  '#8B5CF6'
] as const;

const INVITE_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const INVITE_CODE_LENGTH = 8;
export const INVITE_CODE_TTL_MS = env.INVITE_CODE_TTL_HOURS * 60 * 60 * 1000;

export interface ContributionSplitMemberResult {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  declaredMonthlyIncome: number;
  sharePercentage: number;
  recommendedContribution: number;
}

export interface ContributionSplitResult {
  mode: ContributionMode;
  targetAmount: number;
  totalDeclaredIncome: number;
  members: ContributionSplitMemberResult[];
}

export interface CalculateSplitMemberInput {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  declaredMonthlyIncome: number;
  customAmount?: number;
}

async function fetchUserProfilesMap(
  userIds: string[]
): Promise<Map<string, BudgetMemberProfileInfo>> {
  const uniqueObjectIds = Array.from(new Set(userIds))
    .filter((id) => Types.ObjectId.isValid(id))
    .map((id) => new Types.ObjectId(id));

  const profilesMap = new Map<string, BudgetMemberProfileInfo>();
  if (uniqueObjectIds.length === 0) {
    return profilesMap;
  }

  const users = await UserModel.find({ _id: { $in: uniqueObjectIds } })
    .select('displayName avatarEmoji email')
    .lean();

  for (const user of users) {
    profilesMap.set(user._id.toString(), {
      displayName: user.displayName,
      avatarEmoji: user.avatarEmoji,
      email: user.email
    });
  }

  return profilesMap;
}

/**
 * Sérialise un budget en enrichissant ses membres avec leurs profils utilisateur.
 */
export async function buildBudgetResponseWithUsers(budget: IBudget): Promise<BudgetResponse> {
  const profiles = await fetchUserProfilesMap(budget.members.map((m) => m.userId.toString()));
  return toBudgetResponse(budget, profiles);
}

/**
 * Sérialise une liste de budgets en mutualisant le chargement des profils membres.
 */
export async function buildBudgetsListResponseWithUsers(
  budgets: IBudget[]
): Promise<BudgetResponse[]> {
  const allUserIds = budgets.flatMap((budget) => budget.members.map((m) => m.userId.toString()));
  const profiles = await fetchUserProfilesMap(allUserIds);
  return budgets.map((budget) => toBudgetResponse(budget, profiles));
}

function buildRandomCode(): string {
  const bytes = crypto.randomBytes(INVITE_CODE_LENGTH);
  let code = '';
  for (let i = 0; i < INVITE_CODE_LENGTH; i += 1) {
    const idx = bytes[i] % INVITE_CODE_ALPHABET.length;
    code += INVITE_CODE_ALPHABET[idx];
  }
  return code;
}

/**
 * Génère un code d'invitation alphanumérique unique de 8 caractères.
 */
export async function generateUniqueInviteCode(): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const candidate = buildRandomCode();
    const exists = await BudgetModel.exists({ inviteCode: candidate });
    if (!exists) {
      return candidate;
    }
  }
  return `${buildRandomCode()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
}

/**
 * Génère ou régénère le code d'invitation d'un espace budgétaire (révoque l'ancien lien).
 */
export async function generateOrRegenerateInviteCode(
  budgetId: string,
  actorUserId?: string
): Promise<{ budget: BudgetResponse; inviteCode: string; inviteExpiresAt: string }> {
  const { budget } = await assertBudgetAccess(budgetId, actorUserId, { requireWrite: true });

  const inviteCode = await generateUniqueInviteCode();
  const inviteExpiresAt = new Date(Date.now() + INVITE_CODE_TTL_MS);
  budget.inviteCode = inviteCode;
  budget.inviteExpiresAt = inviteExpiresAt;
  budget.type = 'shared';
  await budget.save();

  return {
    budget: await buildBudgetResponseWithUsers(budget),
    inviteCode,
    inviteExpiresAt: inviteExpiresAt.toISOString()
  };
}

function pickDistinctMemberColor(usedColors: string[]): string {
  const normalizedUsed = new Set(usedColors.map((c) => c.toUpperCase()));
  const unused = MEMBER_COLOR_PALETTE.find((color) => !normalizedUsed.has(color.toUpperCase()));
  if (unused) {
    return unused;
  }
  return MEMBER_COLOR_PALETTE[usedColors.length % MEMBER_COLOR_PALETTE.length];
}

/**
 * Ajoute l'utilisateur connecté comme éditeur à un budget partagé via son code d'invitation.
 */
export async function joinBudgetByInviteCode(
  rawInviteCode: string,
  userId?: string
): Promise<{ budget: BudgetResponse; alreadyMember: boolean }> {
  if (!userId || !Types.ObjectId.isValid(userId)) {
    throw new AppError('Authentification requise pour rejoindre un espace budgétaire', 401);
  }

  const normalizedCode = rawInviteCode.trim().toUpperCase();
  const budget = await BudgetModel.findOne({ inviteCode: normalizedCode });
  if (!budget) {
    throw new AppError('Code d’invitation invalide ou expiré', 404);
  }

  if (budget.inviteExpiresAt && budget.inviteExpiresAt.getTime() < Date.now()) {
    throw new AppError(
      `Ce code d’invitation a expiré (validité ${env.INVITE_CODE_TTL_HOURS}h). Demandez un nouveau code au propriétaire.`,
      410
    );
  }

  const alreadyMember = budget.members.some((member) => member.userId.toString() === userId);
  if (alreadyMember) {
    return {
      budget: await buildBudgetResponseWithUsers(budget),
      alreadyMember: true
    };
  }

  const assignedColor = pickDistinctMemberColor(budget.members.map((m) => m.color));
  budget.members.push({
    userId: new Types.ObjectId(userId),
    role: 'editor',
    color: assignedColor,
    declaredMonthlyIncome: 0,
    joinedAt: new Date()
  });
  budget.type = 'shared';
  await budget.save();

  return {
    budget: await buildBudgetResponseWithUsers(budget),
    alreadyMember: false
  };
}

function roundPercentage(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return rounded === 0 ? 0 : rounded;
}

/**
 * Calcule les quotes-parts (%) et apports mensuels recommandés (€) selon le mode choisi.
 */
export function calculateContributionSplit(input: {
  mode: ContributionMode;
  targetAmount: number;
  members: CalculateSplitMemberInput[];
}): ContributionSplitResult {
  const safeTarget = roundCurrency(Math.max(0, input.targetAmount));
  const totalDeclaredIncome = roundCurrency(
    input.members.reduce((acc, m) => acc + Math.max(0, m.declaredMonthlyIncome), 0)
  );

  if (input.members.length === 0) {
    return {
      mode: input.mode,
      targetAmount: safeTarget,
      totalDeclaredIncome: 0,
      members: []
    };
  }

  let weights: number[];
  if (input.mode === 'equal_50_50') {
    weights = input.members.map(() => 1);
  } else if (input.mode === 'income_prorata') {
    const incomeWeights = input.members.map((m) => Math.max(0, m.declaredMonthlyIncome));
    const incomeSum = incomeWeights.reduce((acc, w) => acc + w, 0);
    weights = incomeSum > 0 ? incomeWeights : input.members.map(() => 1);
  } else {
    const customWeights = input.members.map((m) => Math.max(0, m.customAmount ?? 0));
    const customSum = customWeights.reduce((acc, w) => acc + w, 0);
    if (customSum > 0) {
      weights = customWeights;
    } else {
      const incomeWeights = input.members.map((m) => Math.max(0, m.declaredMonthlyIncome));
      const incomeSum = incomeWeights.reduce((acc, w) => acc + w, 0);
      weights = incomeSum > 0 ? incomeWeights : input.members.map(() => 1);
    }
  }

  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let remainingPercent = 100;
  let remainingAmount = safeTarget;

  const members: ContributionSplitMemberResult[] = input.members.map((member, index) => {
    const isLast = index === input.members.length - 1;
    const ratio = totalWeight > 0 ? weights[index] / totalWeight : 1 / input.members.length;

    const sharePercentage = isLast
      ? roundPercentage(Math.max(0, remainingPercent))
      : roundPercentage(ratio * 100);
    remainingPercent = roundPercentage(remainingPercent - sharePercentage);

    const recommendedContribution = isLast
      ? roundCurrency(Math.max(0, remainingAmount))
      : roundCurrency(safeTarget * ratio);
    remainingAmount = roundCurrency(remainingAmount - recommendedContribution);

    return {
      userId: member.userId,
      displayName: member.displayName,
      avatarEmoji: member.avatarEmoji,
      color: member.color,
      role: member.role,
      declaredMonthlyIncome: roundCurrency(Math.max(0, member.declaredMonthlyIncome)),
      sharePercentage,
      recommendedContribution
    };
  });

  return {
    mode: input.mode,
    targetAmount: safeTarget,
    totalDeclaredIncome,
    members
  };
}

export interface UpdateContributionSplitInput {
  contributionMode: ContributionMode;
  targetAmount?: number;
  periodId?: string;
  applyToPeriod?: boolean;
  members?: Array<{
    userId: string;
    declaredMonthlyIncome?: number;
    role?: 'editor' | 'viewer';
    customAmount?: number;
  }>;
}

/**
 * Met à jour le mode de répartition (50/50, prorata, personnalisé), les revenus déclarés
 * et applique optionnellement les apports calculés sur la période budgétaire cible.
 */
export async function updateBudgetContributionSplit(
  budgetId: string,
  actorUserId: string | undefined,
  payload: UpdateContributionSplitInput
): Promise<{
  budget: BudgetResponse;
  split: ContributionSplitResult;
  period?: IBudgetPeriod;
}> {
  const { budget } = await assertBudgetAccess(budgetId, actorUserId, { requireWrite: true });

  const isOwner = actorUserId === budget.ownerId.toString();
  const payloadMembersMap = new Map((payload.members ?? []).map((item) => [item.userId, item]));

  budget.contributionMode = payload.contributionMode;

  for (const member of budget.members) {
    const update = payloadMembersMap.get(member.userId.toString());
    if (!update) continue;

    if (update.declaredMonthlyIncome !== undefined) {
      member.declaredMonthlyIncome = roundCurrency(Math.max(0, update.declaredMonthlyIncome));
    }

    if (update.role !== undefined && member.role !== 'owner' && isOwner) {
      member.role = update.role;
    }
  }

  await budget.save();

  const targetPeriod = payload.periodId
    ? await BudgetPeriodModel.findOne({ _id: payload.periodId, budgetId: budget._id })
    : await BudgetPeriodModel.findOne({ budgetId: budget._id }).sort({ year: -1, month: -1 });

  let resolvedTargetAmount = payload.targetAmount;
  if (resolvedTargetAmount === undefined) {
    if (payload.contributionMode === 'custom' && payload.members?.some((m) => m.customAmount)) {
      resolvedTargetAmount = roundCurrency(
        payload.members.reduce((acc, m) => acc + Math.max(0, m.customAmount ?? 0), 0)
      );
    } else if (targetPeriod) {
      resolvedTargetAmount = roundCurrency(
        targetPeriod.summary.plannedFixedCharges +
          targetPeriod.summary.plannedEnvelopes +
          targetPeriod.summary.plannedSavings
      );
    } else {
      resolvedTargetAmount = 0;
    }
  }

  const profiles = await fetchUserProfilesMap(budget.members.map((m) => m.userId.toString()));

  const split = calculateContributionSplit({
    mode: budget.contributionMode,
    targetAmount: resolvedTargetAmount,
    members: budget.members.map((member, index) => {
      const uid = member.userId.toString();
      const profile = profiles.get(uid);
      const customAmount = payloadMembersMap.get(uid)?.customAmount;
      return {
        userId: uid,
        displayName: profile?.displayName ?? `Membre ${index + 1}`,
        avatarEmoji: profile?.avatarEmoji ?? '🧑',
        color: member.color,
        role: member.role,
        declaredMonthlyIncome: member.declaredMonthlyIncome,
        ...(customAmount !== undefined ? { customAmount } : {})
      };
    })
  });

  let updatedPeriod: IBudgetPeriod | undefined;

  if (payload.applyToPeriod && targetPeriod) {
    for (let index = 0; index < split.members.length; index += 1) {
      const item = split.members[index];
      const memberObjectId = new Types.ObjectId(item.userId);
      const existingApport = await EnvelopeModel.findOne({
        budgetPeriodId: targetPeriod._id,
        pillar: 'income',
        memberId: memberObjectId,
        name: { $regex: /^Apport\s/i }
      });

      if (existingApport) {
        existingApport.allocatedAmount = item.recommendedContribution;
        existingApport.name = `Apport ${item.displayName}`;
        existingApport.color = item.color;
        await existingApport.save();
      } else if (item.recommendedContribution > 0) {
        await EnvelopeModel.create({
          budgetId: budget._id,
          budgetPeriodId: targetPeriod._id,
          pillar: 'income',
          name: `Apport ${item.displayName}`,
          icon: '💵',
          color: item.color,
          allocatedAmount: item.recommendedContribution,
          spentOrPaidAmount: 0,
          date: targetPeriod.startDate,
          isRecurring: true,
          isPaid: false,
          memberId: memberObjectId,
          order: index
        });
      }
    }

    updatedPeriod = await recalculatePeriodSummary(targetPeriod._id);
  }

  return {
    budget: toBudgetResponse(budget, profiles),
    split,
    ...(updatedPeriod ? { period: updatedPeriod } : {})
  };
}

/**
 * Retire un membre d'un espace budgétaire partagé (propriétaire ou départ volontaire).
 */
export async function removeBudgetMember(
  budgetId: string,
  actorUserId: string | undefined,
  targetUserId: string
): Promise<{ budget: BudgetResponse; removedUserId: string }> {
  const { budget } = await assertBudgetAccess(budgetId, actorUserId);

  if (targetUserId === budget.ownerId.toString()) {
    throw new AppError(
      'Le propriétaire principal ne peut pas être retiré de son espace budgétaire',
      400
    );
  }

  const targetIndex = budget.members.findIndex(
    (member) => member.userId.toString() === targetUserId
  );
  if (targetIndex === -1) {
    throw new AppError('Membre introuvable dans cet espace budgétaire', 404);
  }

  const isOwner = actorUserId === budget.ownerId.toString();
  const isSelfLeaving = actorUserId === targetUserId;
  if (!isOwner && !isSelfLeaving) {
    throw new AppError('Seul le propriétaire peut retirer un autre membre de cet espace', 403);
  }

  budget.members.splice(targetIndex, 1);
  await budget.save();

  return {
    budget: await buildBudgetResponseWithUsers(budget),
    removedUserId: targetUserId
  };
}

```

---

## `backend/src/services/jsonImport.service.ts`

```ts
import { Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import {
  AssetAccountModel,
  type AssetCategory,
  type AssetCounterpartyType,
  type AssetOperationType
} from '../models/AssetAccount.model';
import { BudgetModel, toBudgetResponse, type BudgetResponse } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import {
  EnvelopeModel,
  type EnvelopePillar,
  type RecurrenceFrequency,
  type RolloverMode
} from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel, type TransactionType } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';

const MAX_PERIODS = 600;
const MAX_ENVELOPES = 20000;
const MAX_TRANSACTIONS = 50000;
const MAX_GOALS = 500;
const MAX_ASSETS = 500;

const finiteNumberSchema = z.number().refine((v) => Number.isFinite(v), 'Nombre invalide');

const isoDateStringSchema = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(new Date(v).getTime()), 'Date ISO invalide');

const quickTemplateImportSchema = z.object({
  id: z.string().optional(),
  label: z.string().trim().min(1).max(120),
  envelopeName: z.string().trim().min(1).max(120),
  defaultAmount: finiteNumberSchema.min(0).optional(),
  order: finiteNumberSchema.int().min(0).optional()
});

const periodImportSchema = z.object({
  id: z.string().min(1),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2000).max(2100),
  label: z.string().trim().max(80).optional(),
  startDate: isoDateStringSchema,
  endDate: isoDateStringSchema,
  closedAt: isoDateStringSchema.nullable().optional()
});

const envelopeImportSchema = z.object({
  id: z.string().min(1),
  budgetPeriodId: z.string().min(1),
  pillar: z.enum(['income', 'fixed_charge', 'variable_envelope', 'savings']),
  name: z.string().trim().min(1).max(120),
  icon: z.string().trim().max(16).optional(),
  color: z.string().trim().max(32).optional(),
  allocatedAmount: finiteNumberSchema.min(0),
  spentOrPaidAmount: finiteNumberSchema.optional(),
  rolloverEnabled: z.boolean().optional(),
  rolloverMode: z.enum(['positive_only', 'both']).optional(),
  rolloverAmount: finiteNumberSchema.optional(),
  previousEnvelopeId: z.string().nullable().optional(),
  date: isoDateStringSchema.optional(),
  isRecurring: z.boolean().optional(),
  isSubscription: z.boolean().optional(),
  recurrenceFrequency: z.enum(['monthly', 'quarterly', 'semiannual', 'yearly']).optional(),
  recurrenceEndDate: isoDateStringSchema.nullable().optional(),
  recurrenceRemainingCount: z.number().int().min(0).nullable().optional(),
  isPaid: z.boolean().optional(),
  memberId: z.string().nullable().optional(),
  linkedGoalId: z.string().nullable().optional(),
  order: finiteNumberSchema.int().optional()
});

const transactionImportSchema = z.object({
  id: z.string().optional(),
  budgetPeriodId: z.string().min(1),
  envelopeId: z.string().min(1),
  type: z.enum(['expense', 'income', 'transfer']).optional(),
  amount: finiteNumberSchema.min(0),
  label: z.string().trim().min(1).max(160),
  date: isoDateStringSchema,
  authorId: z.string().nullable().optional(),
  paidByUserId: z.string().nullable().optional(),
  notes: z.string().max(300).nullable().optional(),
  splitGroupId: z.string().nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(5).optional(),
  isAnomalyDismissed: z.boolean().optional()
});

const goalWithdrawalImportSchema = z.object({
  id: z.string().optional(),
  amount: finiteNumberSchema.min(0),
  label: z.string().trim().min(1).max(120),
  date: isoDateStringSchema,
  memberId: z.string().nullable().optional(),
  notes: z.string().max(300).nullable().optional()
});

const goalImportSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(120),
  icon: z.string().trim().max(16).optional(),
  color: z.string().trim().max(32).optional(),
  targetAmount: finiteNumberSchema.min(0),
  initialAmount: finiteNumberSchema.min(0).optional(),
  currentAmount: finiteNumberSchema.min(0).optional(),
  deadline: isoDateStringSchema.nullable().optional(),
  assetAccountId: z.string().nullable().optional(),
  withdrawals: z.array(goalWithdrawalImportSchema).max(2000).optional(),
  order: finiteNumberSchema.int().optional()
});

const assetHistoryImportSchema = z.object({
  date: isoDateStringSchema,
  balance: finiteNumberSchema
});

const assetOperationImportSchema = z.object({
  id: z.string().optional(),
  date: isoDateStringSchema,
  type: z.enum(['add', 'withdraw', 'set', 'transfer_in', 'transfer_out']),
  amount: finiteNumberSchema,
  label: z.string().trim().min(1).max(120),
  balanceAfter: finiteNumberSchema,
  counterpartyType: z.enum(['external', 'asset', 'savings_goal', 'budget_period']).optional(),
  counterpartyId: z.string().nullable().optional(),
  counterpartyName: z.string().max(120).nullable().optional()
});

const assetImportSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(80),
  category: z.enum(['cash', 'investment', 'real_estate', 'crypto', 'liability']),
  icon: z.string().trim().max(16).optional(),
  color: z.string().trim().max(32).optional(),
  currentBalance: finiteNumberSchema,
  history: z.array(assetHistoryImportSchema).max(5000).optional(),
  operations: z.array(assetOperationImportSchema).max(5000).optional()
});

export const budgetBackupImportSchema = z.object({
  schemaVersion: z.union([z.literal(1), z.literal(2)], {
    error: 'Version de sauvegarde non supportée (versions acceptées : 1 ou 2)'
  }),
  exportedAt: isoDateStringSchema.optional(),
  budget: z.object({
    id: z.string().optional(),
    name: z.string().trim().min(1, 'Le nom du budget est requis').max(80),
    type: z.enum(['personal', 'shared']).optional(),
    contributionMode: z.enum(['equal_50_50', 'income_prorata', 'custom']).optional(),
    budgetStartDay: z.number().int().min(1).max(28).optional(),
    quickTemplates: z.array(quickTemplateImportSchema).max(50).optional()
  }),
  periods: z.array(periodImportSchema).max(MAX_PERIODS),
  envelopes: z.array(envelopeImportSchema).max(MAX_ENVELOPES),
  transactions: z.array(transactionImportSchema).max(MAX_TRANSACTIONS),
  goals: z.array(goalImportSchema).max(MAX_GOALS),
  assets: z.array(assetImportSchema).max(MAX_ASSETS).optional()
});

export type BudgetBackupImportPayload = z.infer<typeof budgetBackupImportSchema>;

export interface JsonImportPreviewResult {
  budgetName: string;
  schemaVersion: 1 | 2;
  exportedAt: string | null;
  periodsCount: number;
  envelopesCount: number;
  transactionsCount: number;
  goalsCount: number;
  assetsCount: number;
  dateRange: {
    from: string | null;
    to: string | null;
  };
  warnings: string[];
}

export interface JsonImportResult {
  budget: BudgetResponse;
  summary: {
    periodsCount: number;
    envelopesCount: number;
    transactionsCount: number;
    goalsCount: number;
    assetsCount: number;
  };
}

/**
 * Rejette toute clé MongoDB interdite (`$` en préfixe ou `.` dans le nom de clé)
 * récursivement dans le payload JSON importé.
 */
export function assertNoForbiddenMongoKeys(value: unknown, depth = 0): void {
  if (depth > 25) {
    throw new AppError('Structure JSON trop profondément imbriquée', 400);
  }
  if (value === null || typeof value !== 'object') {
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      assertNoForbiddenMongoKeys(item, depth + 1);
    }
    return;
  }
  for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
    if (key.startsWith('$') || key.includes('.')) {
      throw new AppError(`Clé JSON interdite détectée : "${key}"`, 400);
    }
    assertNoForbiddenMongoKeys(nested, depth + 1);
  }
}

/**
 * Extrait et valide le payload de sauvegarde (supporte soit l'objet backup direct,
 * soit une enveloppe `{ backup, customName? }`).
 */
export function parseAndValidateBackupPayload(rawInput: unknown): {
  backup: BudgetBackupImportPayload;
  customName?: string;
} {
  assertNoForbiddenMongoKeys(rawInput);

  let candidate: unknown = rawInput;
  let customName: string | undefined;

  if (
    rawInput &&
    typeof rawInput === 'object' &&
    !Array.isArray(rawInput) &&
    'backup' in rawInput
  ) {
    const wrapper = rawInput as { backup?: unknown; customName?: unknown };
    candidate = wrapper.backup;
    if (typeof wrapper.customName === 'string' && wrapper.customName.trim().length > 0) {
      customName = wrapper.customName.trim().slice(0, 80);
    }
  } else if (
    rawInput &&
    typeof rawInput === 'object' &&
    !Array.isArray(rawInput) &&
    'customName' in rawInput
  ) {
    const rawCustom = (rawInput as { customName?: unknown }).customName;
    if (typeof rawCustom === 'string' && rawCustom.trim().length > 0) {
      customName = rawCustom.trim().slice(0, 80);
    }
  }

  const parsed = budgetBackupImportSchema.safeParse(candidate);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const path = firstIssue?.path?.join('.') || 'backup';
    const message = firstIssue?.message || 'Fichier de sauvegarde JSON invalide';
    throw new AppError(`Sauvegarde JSON invalide (${path}) : ${message}`, 400);
  }

  return { backup: parsed.data, customName };
}

/**
 * Valide un fichier de sauvegarde JSON sans rien écrire en base et retourne un aperçu détaillé.
 */
export function previewJsonBackup(rawInput: unknown): JsonImportPreviewResult {
  const { backup } = parseAndValidateBackupPayload(rawInput);

  const warnings: string[] = [];
  if (backup.schemaVersion === 1) {
    warnings.push(
      'Sauvegarde v1 (sans comptes patrimoniaux) : compatible et restaurable intégralement.'
    );
  }

  const sortedPeriods = [...backup.periods].sort((a, b) =>
    a.year !== b.year ? a.year - b.year : a.month - b.month
  );
  const firstPeriod = sortedPeriods[0];
  const lastPeriod = sortedPeriods[sortedPeriods.length - 1];

  return {
    budgetName: backup.budget.name,
    schemaVersion: backup.schemaVersion,
    exportedAt: backup.exportedAt ?? null,
    periodsCount: backup.periods.length,
    envelopesCount: backup.envelopes.length,
    transactionsCount: backup.transactions.length,
    goalsCount: backup.goals.length,
    assetsCount: backup.assets?.length ?? 0,
    dateRange: {
      from: firstPeriod ? firstPeriod.startDate : null,
      to: lastPeriod ? lastPeriod.endDate : null
    },
    warnings
  };
}

function buildPeriodLabel(month: number, year: number): string {
  const date = new Date(Date.UTC(year, month - 1, 1));
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Restaure une sauvegarde JSON complète en créant un nouvel espace budgétaire (`create_new`)
 * ou en remplaçant intégralement un espace existant (`replace_existing`, réservé au `owner`).
 */
export async function importJsonBackup(params: {
  rawInput: unknown;
  userId: string;
  mode: 'create_new' | 'replace_existing';
  targetBudgetId?: string;
}): Promise<JsonImportResult> {
  const { rawInput, userId, mode, targetBudgetId } = params;
  const { backup, customName } = parseAndValidateBackupPayload(rawInput);
  const actorObjectId = new Types.ObjectId(userId);

  let budgetDoc;
  let createdNewBudgetId: Types.ObjectId | null = null;
  const allowedMemberIds = new Set<string>([userId]);

  if (mode === 'replace_existing') {
    if (!targetBudgetId) {
      throw new AppError('Identifiant du budget cible requis pour le remplacement', 400);
    }
    const { budget, member } = await assertBudgetAccess(targetBudgetId, userId);
    const isOwner =
      budget.ownerId.equals(actorObjectId) || (member && member.role === 'owner');
    if (!isOwner) {
      throw new AppError(
        'Seul le propriétaire du budget peut remplacer intégralement cet espace',
        403
      );
    }
    budgetDoc = budget;
    allowedMemberIds.add(budget.ownerId.toString());
    for (const m of budget.members) {
      allowedMemberIds.add(m.userId.toString());
    }
  } else {
    const newName = customName || `${backup.budget.name} (Restauré)`;
    budgetDoc = await BudgetModel.create({
      name: newName.slice(0, 80),
      type: 'personal',
      ownerId: actorObjectId,
      contributionMode: backup.budget.contributionMode ?? 'equal_50_50',
      members: [
        {
          userId: actorObjectId,
          role: 'owner',
          color: '#7C3AED',
          declaredMonthlyIncome: 0
        }
      ],
      budgetStartDay: backup.budget.budgetStartDay ?? 1,
      quickTemplates: (backup.budget.quickTemplates ?? []).map((tpl, idx) => ({
        label: tpl.label,
        envelopeName: tpl.envelopeName,
        ...(tpl.defaultAmount !== undefined ? { defaultAmount: tpl.defaultAmount } : {}),
        order: tpl.order ?? idx
      }))
    });
    createdNewBudgetId = budgetDoc._id;
  }

  const resolveMemberObjectId = (rawMemberId?: string | null): Types.ObjectId => {
    if (
      rawMemberId &&
      Types.ObjectId.isValid(rawMemberId) &&
      allowedMemberIds.has(rawMemberId)
    ) {
      return new Types.ObjectId(rawMemberId);
    }
    return actorObjectId;
  };

  try {
    if (mode === 'replace_existing') {
      if (customName) {
        budgetDoc.name = customName.slice(0, 80);
      }
      if (backup.budget.budgetStartDay !== undefined) {
        budgetDoc.budgetStartDay = backup.budget.budgetStartDay;
      }
      budgetDoc.quickTemplates = (backup.budget.quickTemplates ?? []).map((tpl, idx) => ({
        _id: new Types.ObjectId(),
        label: tpl.label,
        envelopeName: tpl.envelopeName,
        ...(tpl.defaultAmount !== undefined ? { defaultAmount: tpl.defaultAmount } : {}),
        order: tpl.order ?? idx
      }));
      await budgetDoc.save();

      await Promise.all([
        TransactionModel.deleteMany({ budgetId: budgetDoc._id }),
        EnvelopeModel.deleteMany({ budgetId: budgetDoc._id }),
        SavingsGoalModel.deleteMany({ budgetId: budgetDoc._id }),
        AssetAccountModel.deleteMany({ budgetId: budgetDoc._id }),
        BudgetPeriodModel.deleteMany({ budgetId: budgetDoc._id })
      ]);
    }

    // 1. Tables de remapping déterministes (zéro collision entre comptes/environnements)
    const periodIdMap = new Map<string, Types.ObjectId>();
    for (const p of backup.periods) {
      periodIdMap.set(p.id, new Types.ObjectId());
    }

    const assetIdMap = new Map<string, Types.ObjectId>();
    for (const a of backup.assets ?? []) {
      assetIdMap.set(a.id, new Types.ObjectId());
    }

    const goalIdMap = new Map<string, Types.ObjectId>();
    for (const g of backup.goals) {
      goalIdMap.set(g.id, new Types.ObjectId());
    }

    const envelopeIdMap = new Map<string, Types.ObjectId>();
    for (const e of backup.envelopes) {
      envelopeIdMap.set(e.id, new Types.ObjectId());
    }

    const splitGroupIdMap = new Map<string, string>();
    const mapSplitGroupId = (oldSplitId?: string | null): string | undefined => {
      if (!oldSplitId) return undefined;
      let mapped = splitGroupIdMap.get(oldSplitId);
      if (!mapped) {
        mapped = new Types.ObjectId().toString();
        splitGroupIdMap.set(oldSplitId, mapped);
      }
      return mapped;
    };

    // 2. Insertion des périodes
    if (backup.periods.length > 0) {
      await BudgetPeriodModel.insertMany(
        backup.periods.map((p) => ({
          _id: periodIdMap.get(p.id)!,
          budgetId: budgetDoc._id,
          month: p.month,
          year: p.year,
          label: p.label?.trim() || buildPeriodLabel(p.month, p.year),
          startDate: new Date(p.startDate),
          endDate: new Date(p.endDate),
          ...(p.closedAt ? { closedAt: new Date(p.closedAt) } : {}),
          summary: {
            plannedIncome: 0,
            plannedFixedCharges: 0,
            plannedEnvelopes: 0,
            plannedSavings: 0,
            spentVariables: 0,
            remainingToAllocate: 0,
            remainingToLive: 0
          }
        }))
      );
    }

    // 3. Insertion des comptes patrimoniaux (avec remapping des contreparties d'opérations)
    const assetsToInsert = backup.assets ?? [];
    if (assetsToInsert.length > 0) {
      await AssetAccountModel.insertMany(
        assetsToInsert.map((a) => ({
          _id: assetIdMap.get(a.id)!,
          budgetId: budgetDoc._id,
          name: a.name,
          category: a.category as AssetCategory,
          icon: a.icon ?? '🏦',
          color: a.color ?? '#3B82F6',
          currentBalance: a.currentBalance,
          history: (a.history ?? []).map((h) => ({
            date: new Date(h.date),
            balance: h.balance
          })),
          operations: (a.operations ?? []).map((op) => {
            const cpType: AssetCounterpartyType = op.counterpartyType ?? 'external';
            let mappedCounterpartyId: string | undefined;
            if (op.counterpartyId) {
              if (cpType === 'asset') {
                mappedCounterpartyId = assetIdMap.get(op.counterpartyId)?.toString();
              } else if (cpType === 'savings_goal') {
                mappedCounterpartyId = goalIdMap.get(op.counterpartyId)?.toString();
              } else if (cpType === 'budget_period') {
                mappedCounterpartyId = periodIdMap.get(op.counterpartyId)?.toString();
              }
            }
            return {
              date: new Date(op.date),
              type: op.type as AssetOperationType,
              amount: op.amount,
              label: op.label,
              balanceAfter: op.balanceAfter,
              counterpartyType: cpType,
              ...(mappedCounterpartyId ? { counterpartyId: mappedCounterpartyId } : {}),
              ...(op.counterpartyName ? { counterpartyName: op.counterpartyName } : {})
            };
          })
        }))
      );
    }

    // 4. Insertion des objectifs d'épargne (avec lien vers compte patrimonial et retraits)
    if (backup.goals.length > 0) {
      await SavingsGoalModel.insertMany(
        backup.goals.map((g, idx) => {
          const mappedAssetId = g.assetAccountId ? assetIdMap.get(g.assetAccountId) : undefined;
          return {
            _id: goalIdMap.get(g.id)!,
            budgetId: budgetDoc._id,
            name: g.name,
            icon: g.icon ?? '✈️',
            color: g.color ?? '#38BDF8',
            targetAmount: g.targetAmount,
            initialAmount: g.initialAmount ?? 0,
            currentAmount: g.currentAmount ?? g.initialAmount ?? 0,
            ...(g.deadline ? { deadline: new Date(g.deadline) } : {}),
            ...(mappedAssetId ? { assetAccountId: mappedAssetId } : {}),
            withdrawals: (g.withdrawals ?? []).map((w) => ({
              amount: w.amount,
              label: w.label,
              date: new Date(w.date),
              ...(w.memberId ? { memberId: resolveMemberObjectId(w.memberId) } : {}),
              ...(w.notes ? { notes: w.notes } : {})
            })),
            order: g.order ?? idx
          };
        })
      );
    }

    // 5. Insertion des enveloppes (avec chaîne previousEnvelopeId et linkedGoalId)
    const validEnvelopes = backup.envelopes.filter((e) => periodIdMap.has(e.budgetPeriodId));
    if (validEnvelopes.length > 0) {
      await EnvelopeModel.insertMany(
        validEnvelopes.map((e, idx) => {
          const mappedPrevId = e.previousEnvelopeId
            ? envelopeIdMap.get(e.previousEnvelopeId)
            : undefined;
          const mappedGoalId = e.linkedGoalId ? goalIdMap.get(e.linkedGoalId) : undefined;
          return {
            _id: envelopeIdMap.get(e.id)!,
            budgetId: budgetDoc._id,
            budgetPeriodId: periodIdMap.get(e.budgetPeriodId)!,
            pillar: e.pillar as EnvelopePillar,
            name: e.name,
            icon: e.icon ?? '💡',
            color: e.color ?? '#38BDF8',
            allocatedAmount: e.allocatedAmount,
            spentOrPaidAmount: e.spentOrPaidAmount ?? 0,
            rolloverEnabled: e.rolloverEnabled ?? false,
            rolloverMode: (e.rolloverMode ?? 'positive_only') as RolloverMode,
            rolloverAmount: e.rolloverAmount ?? 0,
            ...(mappedPrevId ? { previousEnvelopeId: mappedPrevId } : {}),
            date: e.date ? new Date(e.date) : new Date(),
            isRecurring: e.isRecurring ?? false,
            isSubscription: e.pillar === 'fixed_charge' ? (e.isSubscription ?? false) : false,
            recurrenceFrequency: (e.recurrenceFrequency ?? 'monthly') as RecurrenceFrequency,
            ...(e.recurrenceEndDate ? { recurrenceEndDate: new Date(e.recurrenceEndDate) } : {}),
            ...(e.recurrenceRemainingCount !== undefined && e.recurrenceRemainingCount !== null
              ? { recurrenceRemainingCount: e.recurrenceRemainingCount }
              : {}),
            isPaid: e.isPaid ?? false,
            ...(e.memberId ? { memberId: resolveMemberObjectId(e.memberId) } : {}),
            ...(mappedGoalId ? { linkedGoalId: mappedGoalId } : {}),
            order: e.order ?? idx
          };
        })
      );
    }

    // 6. Insertion des transactions (avec remapping envelopeId, periodId, splitGroupId)
    const validTransactions = backup.transactions.filter(
      (tx) => periodIdMap.has(tx.budgetPeriodId) && envelopeIdMap.has(tx.envelopeId)
    );
    if (validTransactions.length > 0) {
      await TransactionModel.insertMany(
        validTransactions.map((tx) => {
          const mappedSplit = mapSplitGroupId(tx.splitGroupId);
          return {
            budgetId: budgetDoc._id,
            budgetPeriodId: periodIdMap.get(tx.budgetPeriodId)!,
            envelopeId: envelopeIdMap.get(tx.envelopeId)!,
            type: (tx.type ?? 'expense') as TransactionType,
            amount: tx.amount,
            label: tx.label,
            date: new Date(tx.date),
            authorId: resolveMemberObjectId(tx.authorId),
            paidByUserId: resolveMemberObjectId(tx.paidByUserId),
            ...(tx.notes ? { notes: tx.notes } : {}),
            ...(mappedSplit ? { splitGroupId: mappedSplit } : {}),
            tags: tx.tags ?? [],
            isAnomalyDismissed: tx.isAnomalyDismissed ?? false
          };
        })
      );
    }

    // 7. Recalcul d'intégrité post-import (périodes et objectifs d'épargne)
    for (const newPeriodId of periodIdMap.values()) {
      await recalculatePeriodSummary(newPeriodId);
    }
    for (const newGoalId of goalIdMap.values()) {
      await recalculateSavingsGoalCurrentAmount(newGoalId);
    }

    return {
      budget: toBudgetResponse(budgetDoc),
      summary: {
        periodsCount: backup.periods.length,
        envelopesCount: validEnvelopes.length,
        transactionsCount: validTransactions.length,
        goalsCount: backup.goals.length,
        assetsCount: assetsToInsert.length
      }
    };
  } catch (err) {
    // Nettoyage compensatoire si la création d'un nouvel espace échoue en cours de route
    if (createdNewBudgetId) {
      await Promise.all([
        TransactionModel.deleteMany({ budgetId: createdNewBudgetId }),
        EnvelopeModel.deleteMany({ budgetId: createdNewBudgetId }),
        SavingsGoalModel.deleteMany({ budgetId: createdNewBudgetId }),
        AssetAccountModel.deleteMany({ budgetId: createdNewBudgetId }),
        BudgetPeriodModel.deleteMany({ budgetId: createdNewBudgetId }),
        BudgetModel.deleteOne({ _id: createdNewBudgetId })
      ]);
    }
    throw err;
  }
}

```

---

## `backend/src/services/monthClosing.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import type { IBudget } from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { type ISavingsGoal, SavingsGoalModel } from '../models/SavingsGoal.model';
import { computeEnvelopeRolloverAmount } from './envelopeRollover.service';
import {
  buildTargetItemDate,
  collectRolloverCandidates,
  computeCycleBounds,
  computeMonthsDifference,
  computeNextRecurrenceRemainingCount,
  shiftYearMonth
} from './periodRollover.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type CloseEnvelopeAction = 'rollover_next_month' | 'transfer_to_goal' | 'reset_zero';

export interface CloseEnvelopeDecisionInput {
  envelopeId: string;
  action: CloseEnvelopeAction;
  goalId?: string;
}

export interface CloseNextMonthAdjustmentInput {
  sourceEnvelopeId: string;
  allocatedAmount: number;
  include?: boolean;
}

export interface ClosePeriodResult {
  closedPeriod: IBudgetPeriod;
  nextPeriod: IBudgetPeriod;
  nextEnvelopes: IEnvelope[];
  updatedGoals: ISavingsGoal[];
  transferredTotal: number;
}

/**
 * Exécute le rituel guidé de clôture de fin de mois en une opération cohérente :
 * applique les décisions sur les surplus (report sur M+1, versement vers un objectif d'épargne,
 * ou remise à zéro), ajuste/reconduit les postes récurrents sur M+1 et marque `closedAt`.
 */
export async function closePeriodAndRollover(params: {
  budget: IBudget;
  sourcePeriod: IBudgetPeriod;
  actorUserId?: string;
  envelopeDecisions?: CloseEnvelopeDecisionInput[];
  nextMonthAdjustments?: CloseNextMonthAdjustmentInput[];
}): Promise<ClosePeriodResult> {
  const {
    budget,
    sourcePeriod,
    actorUserId,
    envelopeDecisions = [],
    nextMonthAdjustments = []
  } = params;

  if (sourcePeriod.closedAt) {
    throw new AppError('Cette période budgétaire est déjà clôturée', 409);
  }

  const sourceEnvelopes = await EnvelopeModel.find({ budgetPeriodId: sourcePeriod._id }).sort({
    pillar: 1,
    order: 1
  });
  const sourceEnvById = new Map(sourceEnvelopes.map((item) => [item._id.toString(), item]));

  const decisionsByEnvId = new Map<string, CloseEnvelopeDecisionInput>();
  const goalsById = new Map<string, ISavingsGoal>();

  for (const decision of envelopeDecisions) {
    const targetEnv = sourceEnvById.get(decision.envelopeId);
    if (!targetEnv || targetEnv.pillar !== 'variable_envelope') {
      throw new AppError('Enveloppe variable introuvable sur cette période', 404);
    }
    if (decision.action === 'transfer_to_goal') {
      if (!decision.goalId) {
        throw new AppError('Veuillez sélectionner un objectif d’épargne pour le transfert', 400);
      }
      if (!goalsById.has(decision.goalId)) {
        const goal = await SavingsGoalModel.findOne({
          _id: decision.goalId,
          budgetId: budget._id
        });
        if (!goal) {
          throw new AppError('Objectif d’épargne introuvable sur ce budget', 404);
        }
        goalsById.set(decision.goalId, goal);
      }
    }
    decisionsByEnvId.set(decision.envelopeId, decision);
  }

  const adjustmentsBySourceId = new Map<string, CloseNextMonthAdjustmentInput>();
  for (const adj of nextMonthAdjustments) {
    adjustmentsBySourceId.set(adj.sourceEnvelopeId, adj);
  }

  const next = shiftYearMonth(sourcePeriod.year, sourcePeriod.month, 1);
  let targetPeriod = await BudgetPeriodModel.findOne({
    budgetId: budget._id,
    year: next.year,
    month: next.month
  });

  if (!targetPeriod) {
    const bounds = computeCycleBounds(next.year, next.month, budget.budgetStartDay);
    targetPeriod = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: bounds.year,
      month: bounds.month,
      label: bounds.label,
      startDate: bounds.startDate,
      endDate: bounds.endDate
    });
  }

  const { candidates, existingTargetByKey } = await collectRolloverCandidates(
    sourcePeriod._id,
    targetPeriod
  );

  const insertedKeys = new Set<string>(existingTargetByKey.keys());
  const toInsert: Array<Record<string, unknown>> = [];
  const existingUpdates: Promise<IEnvelope>[] = [];

  for (const { item, periodYear, periodMonth } of candidates) {
    const itemId = item._id.toString();
    const key = `${item.pillar}:${item.name.trim().toLowerCase()}`;
    const adjustment = adjustmentsBySourceId.get(itemId);

    if (adjustment?.include === false) {
      continue;
    }

    const allocatedAmount = adjustment
      ? roundCurrency(adjustment.allocatedAmount)
      : item.allocatedAmount;

    const isVariable = item.pillar === 'variable_envelope';
    const decision = isVariable ? decisionsByEnvId.get(itemId) : undefined;
    const surplus = isVariable
      ? roundCurrency(item.allocatedAmount + (item.rolloverAmount ?? 0) - item.spentOrPaidAmount)
      : 0;

    let targetRolloverAmount = computeEnvelopeRolloverAmount(item);
    let linkPrevious = isVariable;

    if (isVariable && decision) {
      if (decision.action === 'rollover_next_month') {
        targetRolloverAmount = Math.max(0, surplus);
        linkPrevious = Boolean(item.rolloverEnabled);
      } else {
        targetRolloverAmount = 0;
        linkPrevious = false;
      }
    }

    const existingTarget = existingTargetByKey.get(key);
    if (existingTarget) {
      let modified = false;
      if (adjustment) {
        existingTarget.allocatedAmount = allocatedAmount;
        modified = true;
      }
      if (isVariable && decision) {
        existingTarget.rolloverAmount = targetRolloverAmount;
        existingTarget.previousEnvelopeId = linkPrevious ? item._id : undefined;
        modified = true;
      }
      if (modified) {
        existingUpdates.push(existingTarget.save());
      }
      continue;
    }

    if (insertedKeys.has(key)) {
      continue;
    }
    insertedKeys.add(key);

    const monthsDiff =
      periodYear !== undefined && periodMonth !== undefined
        ? computeMonthsDifference(
            { year: periodYear, month: periodMonth },
            { year: targetPeriod.year, month: targetPeriod.month }
          )
        : 1;
    const nextRemainingCount = isVariable
      ? undefined
      : computeNextRecurrenceRemainingCount(item, monthsDiff);

    toInsert.push({
      budgetId: targetPeriod.budgetId,
      budgetPeriodId: targetPeriod._id,
      pillar: item.pillar,
      name: item.name,
      icon: item.icon,
      color: item.color,
      allocatedAmount,
      spentOrPaidAmount: 0,
      rolloverEnabled: isVariable ? Boolean(item.rolloverEnabled) : false,
      rolloverMode: item.rolloverMode ?? 'positive_only',
      rolloverAmount: targetRolloverAmount,
      ...(linkPrevious ? { previousEnvelopeId: item._id } : {}),
      date: buildTargetItemDate(item.date, targetPeriod.year, targetPeriod.month),
      isRecurring: item.isRecurring,
      recurrenceFrequency: isVariable ? 'monthly' : (item.recurrenceFrequency ?? 'monthly'),
      ...(!isVariable && item.recurrenceEndDate
        ? { recurrenceEndDate: item.recurrenceEndDate }
        : {}),
      ...(!isVariable && nextRemainingCount !== undefined
        ? { recurrenceRemainingCount: nextRemainingCount }
        : {}),
      isPaid: false,
      memberId: item.memberId,
      linkedGoalId: item.linkedGoalId,
      order: item.order
    });
  }

  if (existingUpdates.length > 0) {
    await Promise.all(existingUpdates);
  }
  if (toInsert.length > 0) {
    await EnvelopeModel.insertMany(toInsert);
  }

  // Exécute les transferts de surplus positifs vers les objectifs d'épargne
  let savingsOrderCursor =
    sourceEnvelopes
      .filter((item) => item.pillar === 'savings')
      .reduce((max, item) => Math.max(max, item.order), -1) + 1;
  let transferredTotal = 0;
  const affectedGoalIds = new Set<string>(
    toInsert
      .map((item) =>
        item.linkedGoalId ? (item.linkedGoalId as Types.ObjectId).toString() : undefined
      )
      .filter((value): value is string => Boolean(value))
  );
  const transferEnvelopesToCreate: Array<Record<string, unknown>> = [];

  for (const decision of decisionsByEnvId.values()) {
    if (decision.action !== 'transfer_to_goal' || !decision.goalId) continue;
    const sourceEnv = sourceEnvById.get(decision.envelopeId);
    const goal = goalsById.get(decision.goalId);
    if (!sourceEnv || !goal) continue;

    const surplus = roundCurrency(
      sourceEnv.allocatedAmount + (sourceEnv.rolloverAmount ?? 0) - sourceEnv.spentOrPaidAmount
    );
    if (surplus <= 0) continue;

    transferEnvelopesToCreate.push({
      budgetId: budget._id,
      budgetPeriodId: sourcePeriod._id,
      pillar: 'savings',
      name: `Surplus ${sourceEnv.name}`.slice(0, 80),
      icon: goal.icon,
      color: goal.color,
      allocatedAmount: surplus,
      spentOrPaidAmount: surplus,
      rolloverEnabled: false,
      rolloverMode: 'positive_only',
      rolloverAmount: 0,
      date: sourcePeriod.endDate,
      isRecurring: false,
      recurrenceFrequency: 'monthly',
      isPaid: true,
      ...(budget.type === 'shared' && actorUserId && Types.ObjectId.isValid(actorUserId)
        ? { memberId: new Types.ObjectId(actorUserId) }
        : {}),
      linkedGoalId: goal._id,
      order: savingsOrderCursor++
    });
    transferredTotal = roundCurrency(transferredTotal + surplus);
    affectedGoalIds.add(goal._id.toString());
  }

  if (transferEnvelopesToCreate.length > 0) {
    await EnvelopeModel.insertMany(transferEnvelopesToCreate);
  }

  const updatedGoals = (
    await Promise.all(
      Array.from(affectedGoalIds).map((goalId) => recalculateSavingsGoalCurrentAmount(goalId))
    )
  ).filter((goal): goal is ISavingsGoal => Boolean(goal));

  sourcePeriod.closedAt = new Date();
  await sourcePeriod.save();

  const [closedPeriod, nextPeriod, nextEnvelopes] = await Promise.all([
    recalculatePeriodSummary(sourcePeriod._id),
    recalculatePeriodSummary(targetPeriod._id),
    EnvelopeModel.find({ budgetPeriodId: targetPeriod._id }).sort({
      pillar: 1,
      order: 1,
      createdAt: 1
    })
  ]);

  return {
    closedPeriod,
    nextPeriod,
    nextEnvelopes,
    updatedGoals,
    transferredTotal
  };
}

```

---

## `backend/src/services/netWorth.service.ts`

```ts
import {
  AssetAccountModel,
  type AssetCategory,
  type AssetCounterpartyType,
  type AssetOperationType,
} from '../models/AssetAccount.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface LinkedGoalSummary {
  id: string;
  name: string;
  icon: string;
  currentAmount: number;
}

export interface AssetOperationDTO {
  id: string;
  date: string;
  type: AssetOperationType;
  amount: number;
  label: string;
  balanceAfter: number;
  counterpartyType: AssetCounterpartyType;
  counterpartyId?: string;
  counterpartyName?: string;
}

export interface AssetAccountDTO {
  id: string;
  budgetId: string;
  name: string;
  category: AssetCategory;
  icon: string;
  color: string;
  currentBalance: number;
  isCheckingAccount?: boolean;
  linkedGoals: LinkedGoalSummary[];
  operations: AssetOperationDTO[];
  updatedAt: string;
}

export interface NetWorthResponse {
  budgetId: string;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  byCategory: Array<{ category: AssetCategory; label: string; amount: number }>;
  history: Array<{ dateKey: string; netWorth: number }>;
  accounts: AssetAccountDTO[];
}

const CATEGORY_LABELS: Record<AssetCategory, string> = {
  cash: 'Liquidités',
  investment: 'Placements',
  real_estate: 'Immobilier',
  crypto: 'Crypto',
  liability: 'Crédits / Passifs',
};

export async function deleteAssetOperation(
  budgetId: string,
  assetId: string,
  operationId: string,
  userId: string
): Promise<AssetAccountDTO> {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const account = await AssetAccountModel.findOne({ _id: assetId, budgetId });
  if (!account) {
    throw new Error('Compte patrimonial introuvable.');
  }

  const ops = account.operations ?? [];
  const idx = ops.findIndex((op) => String(op._id) === operationId);
  if (idx === -1) {
    throw new Error('Opération patrimoniale introuvable.');
  }

  const removed = ops[idx]!;
  ops.splice(idx, 1);

  // Recalculer le solde courant : inverser l'impact de l'opération supprimée si possible,
  // sinon reprendre le balanceAfter de la dernière opération restante.
  if (removed.type === 'add') {
    account.currentBalance = Math.max(0, roundCurrency((account.currentBalance || 0) - (removed.amount || 0)));
  } else if (removed.type === 'withdraw') {
    account.currentBalance = Math.max(0, roundCurrency((account.currentBalance || 0) + (removed.amount || 0)));
  } else if (ops.length > 0) {
    const latest = [...ops].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    account.currentBalance = roundCurrency(latest?.balanceAfter ?? account.currentBalance);
  }

  account.operations = ops;

  // Nettoyer le point d'historique de la date de l'opération supprimée pour éviter tout pic fantôme
  const removedDateKey = new Date(removed.date).toISOString().slice(0, 10);
  const remainingOnRemovedDate = ops
    .filter((op) => new Date(op.date).toISOString().slice(0, 10) === removedDateKey)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  account.history = (account.history ?? []).filter(
    (pt) => new Date(pt.date).toISOString().slice(0, 10) !== removedDateKey
  );
  if (remainingOnRemovedDate.length > 0) {
    account.history.push({
      date: new Date(remainingOnRemovedDate[0]!.date),
      balance: roundCurrency(remainingOnRemovedDate[0]!.balanceAfter)
    });
  }
  const todayKey = new Date().toISOString().slice(0, 10);
  if (removedDateKey === todayKey || remainingOnRemovedDate.length === 0) {
    account.history.push({ date: new Date(), balance: account.currentBalance });
  }
  await account.save();

  return {
    id: String(account._id),
    budgetId: String(account.budgetId),
    name: account.name,
    category: account.category,
    icon: account.icon || '🏦',
    color: account.color || '#3B82F6',
    currentBalance: roundCurrency(account.currentBalance),
    isCheckingAccount: Boolean(account.isCheckingAccount),
    linkedGoals: [],
    operations: [...(account.operations ?? [])]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .map((op) => ({
        id: String(op._id ?? ''),
        date: new Date(op.date).toISOString(),
        type: op.type,
        amount: roundCurrency(op.amount),
        label: op.label,
        balanceAfter: roundCurrency(op.balanceAfter),
        counterpartyType: op.counterpartyType,
        counterpartyId: op.counterpartyId,
        counterpartyName: op.counterpartyName,
      })),
    updatedAt: new Date(account.updatedAt).toISOString(),
  };
}

export async function getBudgetNetWorth(
  budgetId: string,
  userId: string
): Promise<NetWorthResponse> {
  await assertBudgetAccess(budgetId, userId);

  const [accounts, goals] = await Promise.all([
    AssetAccountModel.find({ budgetId }).sort({ category: 1, name: 1 }).lean(),
    SavingsGoalModel.find({ budgetId, assetAccountId: { $exists: true, $ne: null } })
      .select('_id name icon currentAmount assetAccountId')
      .lean(),
  ]);

  const goalsByAsset = new Map<string, LinkedGoalSummary[]>();
  for (const g of goals) {
    const aId = g.assetAccountId ? String(g.assetAccountId) : '';
    if (!aId) continue;
    const list = goalsByAsset.get(aId) ?? [];
    list.push({
      id: String(g._id),
      name: g.name,
      icon: g.icon || '🎯',
      currentAmount: roundCurrency(g.currentAmount || 0),
    });
    goalsByAsset.set(aId, list);
  }

  let totalAssets = 0;
  let totalLiabilities = 0;
  const catTotals = new Map<AssetCategory, number>();
  const allDateKeys = new Set<string>();
  const accountSnapshots: Array<Map<string, number>> = [];

  const accountDTOs: AssetAccountDTO[] = accounts.map((acc) => {
    const bal = roundCurrency(acc.currentBalance || 0);
    if (acc.category === 'liability') {
      totalLiabilities = roundCurrency(totalLiabilities + bal);
    } else {
      totalAssets = roundCurrency(totalAssets + bal);
    }
    catTotals.set(acc.category, roundCurrency((catTotals.get(acc.category) ?? 0) + bal));

    // Par compte : conserver le dernier solde connu pour chaque dateKey (sans jamais additionner 2 points du même jour)
    const perDate = new Map<string, number>();
    const sortedPoints = [...(acc.history ?? [])].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    for (const pt of sortedPoints) {
      const key = new Date(pt.date).toISOString().slice(0, 10);
      const signed = acc.category === 'liability' ? -(pt.balance || 0) : pt.balance || 0;
      perDate.set(key, roundCurrency(signed));
      allDateKeys.add(key);
    }
    accountSnapshots.push(perDate);

    return {
      id: String(acc._id),
      budgetId: String(acc.budgetId),
      name: acc.name,
      category: acc.category,
      icon: acc.icon || '🏦',
      color: acc.color || '#3B82F6',
      currentBalance: bal,
      isCheckingAccount: Boolean(acc.isCheckingAccount),
      linkedGoals: goalsByAsset.get(String(acc._id)) ?? [],
      operations: [...(acc.operations ?? [])]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((op) => ({
          id: String(op._id ?? ''),
          date: new Date(op.date).toISOString(),
          type: op.type,
          amount: roundCurrency(op.amount),
          label: op.label,
          balanceAfter: roundCurrency(op.balanceAfter),
          counterpartyType: op.counterpartyType,
          counterpartyId: op.counterpartyId,
          counterpartyName: op.counterpartyName,
        })),
      updatedAt: new Date(acc.updatedAt).toISOString(),
    };
  });

  const byCategory = Array.from(catTotals.entries()).map(([category, amount]) => ({
    category,
    label: CATEGORY_LABELS[category],
    amount,
  }));

  // Carry-forward : pour chaque date, chaque compte conserve son dernier solde connu (<= dateKey)
  const sortedDateKeys = Array.from(allDateKeys).sort((a, b) => a.localeCompare(b));
  const lastKnownBalance = new Array<number>(accountSnapshots.length).fill(0);
  const history = sortedDateKeys.map((dateKey) => {
    let total = 0;
    for (let i = 0; i < accountSnapshots.length; i++) {
      const snap = accountSnapshots[i];
      if (snap && snap.has(dateKey)) {
        lastKnownBalance[i] = snap.get(dateKey)!;
      }
      total = roundCurrency(total + (lastKnownBalance[i] ?? 0));
    }
    return { dateKey, netWorth: total };
  });

  return {
    budgetId,
    totalAssets,
    totalLiabilities,
    netWorth: roundCurrency(totalAssets - totalLiabilities),
    byCategory,
    history,
    accounts: accountDTOs,
  };
}

export async function createAssetAccount(
  budgetId: string,
  userId: string,
  input: {
    name: string;
    category: AssetCategory;
    icon?: string;
    color?: string;
    currentBalance: number;
  isCheckingAccount?: boolean;
  }
) {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });
  const balance = roundCurrency(input.currentBalance);
  const account = await AssetAccountModel.create({
    budgetId,
    name: input.name.trim(),
    category: input.category,
    icon: input.icon || '🏦',
    color: input.color || '#3B82F6',
    currentBalance: balance,
    history: [{ date: new Date(), balance }],
  });
  return account;
}

export async function updateAssetAccount(
  budgetId: string,
  assetId: string,
  userId: string,
  updates: {
    name?: string;
    category?: AssetCategory;
    icon?: string;
    color?: string;
    currentBalance?: number;
  }
) {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });
  const account = await AssetAccountModel.findOne({ _id: assetId, budgetId });
  if (!account) {
    throw new Error('Compte patrimonial introuvable.');
  }

  if (updates.name !== undefined) account.name = updates.name.trim();
  if (updates.category !== undefined) account.category = updates.category;
  if (updates.icon !== undefined) account.icon = updates.icon;
  if (updates.color !== undefined) account.color = updates.color;
  if (updates.currentBalance !== undefined) {
    const nextBalance = roundCurrency(updates.currentBalance);
    account.currentBalance = nextBalance;
    account.history.push({ date: new Date(), balance: nextBalance });
  }

  await account.save();
  return account;
}

export async function deleteAssetAccount(
  budgetId: string,
  assetId: string,
  userId: string
): Promise<void> {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });
  await AssetAccountModel.deleteOne({ _id: assetId, budgetId });
  await SavingsGoalModel.updateMany(
    { budgetId, assetAccountId: assetId },
    { $unset: { assetAccountId: 1 } }
  );
}

export async function importSavingsGoalsToAssets(
  budgetId: string,
  userId: string
): Promise<{ importedCount: number }> {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });
  const unlinkedGoals = await SavingsGoalModel.find({
    budgetId,
    $or: [{ assetAccountId: { $exists: false } }, { assetAccountId: null }],
  });

  let importedCount = 0;
  for (const goal of unlinkedGoals) {
    const balance = roundCurrency(goal.currentAmount || 0);
    const account = await AssetAccountModel.create({
      budgetId,
      name: goal.name,
      category: 'cash',
      icon: goal.icon || '🏦',
      color: goal.color || '#3B82F6',
      currentBalance: balance,
      history: [{ date: new Date(), balance }],
    });
    goal.assetAccountId = account._id;
    await goal.save();
    importedCount += 1;
  }

  return { importedCount };
}

export async function recordAssetOperation(
  budgetId: string,
  assetId: string,
  userId: string,
  input: {
    mode: 'add' | 'withdraw' | 'set';
    amount: number;
    label?: string;
    counterpartyType?: AssetCounterpartyType;
    counterpartyId?: string;
    periodId?: string;
  }
) {
  await assertBudgetAccess(budgetId, userId, { requireWrite: true });

  const account = await AssetAccountModel.findOne({ _id: assetId, budgetId });
  if (!account) {
    throw new Error('Compte patrimonial introuvable.');
  }

  const now = new Date();
  const safeAmount = roundCurrency(Math.max(0, input.amount));
  const counterpartyType: AssetCounterpartyType = input.counterpartyType ?? 'external';
  const defaultLabel =
    input.mode === 'add'
      ? 'Ajout manuel'
      : input.mode === 'withdraw'
        ? 'Retrait manuel'
        : 'Mise à jour du solde';
  const label = input.label?.trim() || defaultLabel;

  const prevBalance = roundCurrency(account.currentBalance || 0);
  const nextBalance =
    input.mode === 'add'
      ? roundCurrency(prevBalance + safeAmount)
      : input.mode === 'withdraw'
        ? roundCurrency(Math.max(0, prevBalance - safeAmount))
        : safeAmount;

  let counterpartyName: string | undefined;

  if (counterpartyType === 'asset' && input.counterpartyId && input.mode !== 'set') {
    const other = await AssetAccountModel.findOne({
      _id: input.counterpartyId,
      budgetId,
    });
    if (!other) {
      throw new Error('Compte contrepartie introuvable.');
    }
    counterpartyName = other.name;
    const otherDelta = input.mode === 'add' ? -safeAmount : safeAmount;
    const otherNext = roundCurrency(Math.max(0, (other.currentBalance || 0) + otherDelta));
    other.currentBalance = otherNext;
    other.history.push({ date: now, balance: otherNext });
    other.operations.push({
      date: now,
      type: input.mode === 'add' ? 'transfer_out' : 'transfer_in',
      amount: safeAmount,
      label,
      balanceAfter: otherNext,
      counterpartyType: 'asset',
      counterpartyId: String(account._id),
      counterpartyName: account.name,
    });
    await other.save();
  } else if (
    counterpartyType === 'savings_goal' &&
    input.counterpartyId &&
    input.mode !== 'set'
  ) {
    const goal = await SavingsGoalModel.findOne({
      _id: input.counterpartyId,
      budgetId,
    });
    if (!goal) {
      throw new Error('Objectif d’épargne introuvable.');
    }
    counterpartyName = goal.name;
    // Si on ajoute au patrimoine depuis l'épargne -> on retire de l'épargne
    // Si on retire du patrimoine vers l'épargne -> on ajoute à l'épargne
    const goalDelta = input.mode === 'add' ? -safeAmount : safeAmount;
    goal.currentAmount = roundCurrency(Math.max(0, (goal.currentAmount || 0) + goalDelta));
    await goal.save();
  } else if (
    counterpartyType === 'budget_period' &&
    input.periodId &&
    input.mode !== 'set'
  ) {
    counterpartyName = 'Budget du mois';
    if (input.mode === 'add') {
      // Versement du restant à répartir vers le patrimoine -> crée une enveloppe savings
      await EnvelopeModel.create({
        budgetId,
        budgetPeriodId: input.periodId,
        pillar: 'savings',
        name: `${account.name} (${label})`,
        icon: account.icon || '🏦',
        color: account.color || '#06B6D4',
        allocatedAmount: safeAmount,
        spentOrPaidAmount: 0,
        isPaid: true,
        date: now,
      });
    } else {
      // Retrait du patrimoine vers le budget du mois -> crée un revenu
      await EnvelopeModel.create({
        budgetId,
        budgetPeriodId: input.periodId,
        pillar: 'income',
        name: `Retrait ${account.name} (${label})`,
        icon: account.icon || '💵',
        color: '#22C55E',
        allocatedAmount: safeAmount,
        spentOrPaidAmount: 0,
        isPaid: true,
        date: now,
      });
    }
    await recalculatePeriodSummary(input.periodId);
  }

  account.currentBalance = nextBalance;
  account.history.push({ date: now, balance: nextBalance });
  account.operations.push({
    date: now,
    type:
      counterpartyType === 'asset' && input.mode !== 'set'
        ? input.mode === 'add'
          ? 'transfer_in'
          : 'transfer_out'
        : input.mode,
    amount: safeAmount,
    label,
    balanceAfter: nextBalance,
    counterpartyType,
    counterpartyId: input.counterpartyId,
    counterpartyName,
  });

  await account.save();
  return account;
}

/**
 * Synchronise automatiquement le solde d'un compte patrimonial lié (`goal.assetAccountId`)
 * lorsqu'un versement ou un retrait est effectué sur un objectif d'épargne.
 * Aucun double comptage : `getBudgetNetWorth` ne somme que les `AssetAccount`.
 */
export async function syncLinkedAssetAccountForGoalDelta(
  goal: { _id: unknown; budgetId: unknown; name: string; assetAccountId?: unknown },
  deltaAmount: number,
  label: string
): Promise<void> {
  const safeDelta = roundCurrency(deltaAmount);
  if (!goal.assetAccountId || Math.abs(safeDelta) < 0.005) {
    return;
  }

  const account = await AssetAccountModel.findOne({
    _id: String(goal.assetAccountId),
    budgetId: String(goal.budgetId),
  });
  if (!account) {
    return;
  }

  const now = new Date();
  const prevBalance = roundCurrency(account.currentBalance || 0);
  const nextBalance = roundCurrency(Math.max(0, prevBalance + safeDelta));

  account.currentBalance = nextBalance;
  account.history.push({ date: now, balance: nextBalance });
  account.operations.push({
    date: now,
    type: safeDelta > 0 ? 'add' : 'withdraw',
    amount: roundCurrency(Math.abs(safeDelta)),
    label: label.trim() || `Épargne : ${goal.name}`,
    balanceAfter: nextBalance,
    counterpartyType: 'savings_goal',
    counterpartyId: String(goal._id),
    counterpartyName: goal.name,
  });

  await account.save();
}

```

---

## `backend/src/services/openapi.service.ts`

```ts
import { z, type ZodType } from 'zod';
import { loginSchema, registerSchema } from '../controllers/auth.controller';
import { allocationTargetSchema, createBudgetSchema } from '../controllers/budget.controller';
import { applyBudgetTemplateBodySchema } from '../controllers/budgetTemplate.controller';
import { createEnvelopeBodySchema } from '../controllers/envelope.controller';
import {
  createWithdrawalBodySchema,
  updateWithdrawalBodySchema
} from '../controllers/goal.controller';
import { applyAutoBalanceBodySchema } from '../controllers/period.controller';
import {
  createTransactionBodySchema,
  updateTransactionBodySchema
} from '../controllers/transaction.controller';

type JsonSchemaObject = Record<string, unknown>;

/**
 * Convertit un schéma Zod v4 en schéma JSON compatible OpenAPI 3.1.0.
 */
export function zodToOpenApiSchema(schema: ZodType): JsonSchemaObject {
  const raw = z.toJSONSchema(schema, {
    target: 'draft-2020-12',
    unrepresentable: 'any'
  }) as JsonSchemaObject;
  const { $schema: _ignored, ...rest } = raw;
  return rest;
}

const jsonBody = (schemaRef: string) => ({
  required: true,
  content: {
    'application/json': {
      schema: { $ref: `#/components/schemas/${schemaRef}` }
    }
  }
});

const authSecurity = [{ bearerAuth: [] }, { cookieAuth: [] }];

let cachedSpec: JsonSchemaObject | null = null;

/**
 * Construit la spécification OpenAPI 3.1.0 d'Eparnio à partir des schémas Zod v4 existants.
 */
export function buildOpenApiSpec(serverUrl = '/api'): JsonSchemaObject {
  if (cachedSpec && serverUrl === '/api') {
    return cachedSpec;
  }

  const spec: JsonSchemaObject = {
    openapi: '3.1.0',
    info: {
      title: 'Eparnio API',
      version: '0.19.7',
      description:
        'API REST de gestion budgétaire Base Zéro personnelle et partagée (Mobile-First PWA & Android Capacitor). Schémas générés automatiquement depuis Zod v4.'
    },
    servers: [{ url: serverUrl, description: 'Serveur API Eparnio' }],
    tags: [
      { name: 'Health', description: 'Santé et diagnostic de l’API' },
      { name: 'Auth', description: 'Inscription, connexion JWT, cookies HttpOnly et profil' },
      { name: 'Budgets', description: 'Espaces budgétaires personnels et partagés' },
      { name: 'Periods', description: 'Cycles mensuels, reconduction, clôture et équilibrage' },
      { name: 'Envelopes', description: 'Piliers Base Zéro (revenus, fixes, enveloppes, épargne)' },
      { name: 'Transactions', description: 'Dépenses et revenus saisis au fil de l’eau' },
      { name: 'Goals', description: 'Objectifs d’épargne et retraits' },
      { name: 'Analytics', description: 'Synthèses, tendances, calendrier et prévisions' },
      { name: 'Export / Import', description: 'Sauvegarde JSON v2 et exports CSV' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'eparnio_access_token'
        }
      },
      schemas: {
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string' },
                message: { type: 'string' },
                details: {}
              },
              required: ['code', 'message']
            }
          },
          required: ['error']
        },
        RegisterRequest: zodToOpenApiSchema(registerSchema),
        LoginRequest: zodToOpenApiSchema(loginSchema),
        CreateBudgetRequest: zodToOpenApiSchema(createBudgetSchema),
        AllocationTarget: zodToOpenApiSchema(allocationTargetSchema),
        CreateEnvelopeRequest: zodToOpenApiSchema(createEnvelopeBodySchema),
        CreateTransactionRequest: zodToOpenApiSchema(createTransactionBodySchema),
        UpdateTransactionRequest: zodToOpenApiSchema(updateTransactionBodySchema),
        CreateGoalWithdrawalRequest: zodToOpenApiSchema(createWithdrawalBodySchema),
        UpdateGoalWithdrawalRequest: zodToOpenApiSchema(updateWithdrawalBodySchema),
        ApplyAutoBalanceRequest: zodToOpenApiSchema(applyAutoBalanceBodySchema),
        ApplyBudgetTemplateRequest: zodToOpenApiSchema(applyBudgetTemplateBodySchema)
      }
    },
    paths: {
      '/health': {
        get: {
          tags: ['Health'],
          summary: 'Vérifie la santé de l’API et de MongoDB',
          responses: {
            '200': { description: 'API opérationnelle' }
          }
        }
      },
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Créer un compte utilisateur et son budget personnel initial',
          requestBody: jsonBody('RegisterRequest'),
          responses: {
            '201': { description: 'Compte créé avec token JWT et clé de récupération' },
            '400': { description: 'Erreur de validation' },
            '409': { description: 'Adresse e-mail déjà utilisée' }
          }
        }
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Connecter un utilisateur (JWT + cookies HttpOnly)',
          requestBody: jsonBody('LoginRequest'),
          responses: {
            '200': { description: 'Authentification réussie' },
            '401': { description: 'Identifiants invalides' }
          }
        }
      },
      '/auth/me': {
        get: {
          tags: ['Auth'],
          summary: 'Récupérer le profil de l’utilisateur connecté',
          security: authSecurity,
          responses: {
            '200': { description: 'Profil utilisateur' },
            '401': { description: 'Non authentifié' }
          }
        }
      },
      '/budgets': {
        get: {
          tags: ['Budgets'],
          summary: 'Lister les espaces budgétaires accessibles',
          security: authSecurity,
          responses: { '200': { description: 'Liste des budgets' } }
        },
        post: {
          tags: ['Budgets'],
          summary: 'Créer un nouvel espace budgétaire (personnel ou partagé)',
          security: authSecurity,
          requestBody: jsonBody('CreateBudgetRequest'),
          responses: { '201': { description: 'Budget créé' } }
        }
      },
      '/budgets/{budgetId}/periods/by-month': {
        get: {
          tags: ['Periods'],
          summary: 'Récupérer ou initialiser par reconduction la période du mois demandé',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'year', in: 'query', required: true, schema: { type: 'integer' } },
            { name: 'month', in: 'query', required: true, schema: { type: 'integer', minimum: 1, maximum: 12 } }
          ],
          responses: { '200': { description: 'Période budgétaire et ses enveloppes' } }
        }
      },
      '/periods/{periodId}/envelopes': {
        get: {
          tags: ['Envelopes'],
          summary: 'Lister les postes d’une période budgétaire',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des enveloppes et synthèse' } }
        },
        post: {
          tags: ['Envelopes'],
          summary: 'Créer un poste (revenu, charge fixe, enveloppe variable ou épargne)',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateEnvelopeRequest'),
          responses: { '201': { description: 'Poste créé et synthèse recalculée' } }
        }
      },
      '/periods/{periodId}/transactions': {
        get: {
          tags: ['Transactions'],
          summary: 'Lister les transactions d’une période',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des transactions' } }
        },
        post: {
          tags: ['Transactions'],
          summary: 'Enregistrer une transaction dans une enveloppe',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateTransactionRequest'),
          responses: { '201': { description: 'Transaction créée' } }
        }
      },
      '/periods/{periodId}/transactions/{id}': {
        patch: {
          tags: ['Transactions'],
          summary: 'Modifier une transaction existante',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('UpdateTransactionRequest'),
          responses: { '200': { description: 'Transaction mise à jour' } }
        },
        delete: {
          tags: ['Transactions'],
          summary: 'Supprimer une transaction',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Transaction supprimée' } }
        }
      },
      '/budgets/{budgetId}/goals/{id}/withdrawals': {
        post: {
          tags: ['Goals'],
          summary: 'Enregistrer un retrait sur un objectif d’épargne',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateGoalWithdrawalRequest'),
          responses: { '201': { description: 'Retrait enregistré' } }
        }
      },
      '/periods/{periodId}/analytics': {
        get: {
          tags: ['Analytics'],
          summary: 'Récupérer les indicateurs analytiques et le reste quotidien',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Analyses de la période' } }
        }
      },
      '/periods/{periodId}/auto-balance/apply': {
        post: {
          tags: ['Periods'],
          summary: 'Appliquer une suggestion d’équilibrage Base Zéro',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('ApplyAutoBalanceRequest'),
          responses: { '200': { description: 'Équilibrage appliqué' } }
        }
      },
      '/periods/{periodId}/apply-template': {
        post: {
          tags: ['Periods'],
          summary: 'Appliquer un modèle de budget à la période',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('ApplyBudgetTemplateRequest'),
          responses: { '200': { description: 'Modèle appliqué' } }
        }
      },
      '/budgets/{budgetId}/export/json': {
        get: {
          tags: ['Export / Import'],
          summary: 'Exporter un budget complet au format JSON v2',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Archive JSON v2' } }
        }
      },
      '/periods/{periodId}/envelopes/{id}/rebalance-suggestion': {
        get: {
          tags: ['Envelopes'],
          summary: 'Suggérer un plan optimal de rééquilibrage (solveur Combler)',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Plan de rééquilibrage optimal' } }
        }
      },
      '/budgets/{budgetId}/categorize-suggest': {
        post: {
          tags: ['Payee Rules'],
          summary: 'Suggérer une enveloppe (PayeeRule ou classifieur Naïve Bayes)',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Suggestion de catégorie' } }
        }
      },
      '/budgets/{budgetId}/payee-rules/suggestions': {
        get: {
          tags: ['Payee Rules'],
          summary: 'Lister les règles d’auto-catégorisation suggérées',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des motifs récurrents sans règle' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/silent-drifts': {
        get: {
          tags: ['Analytics'],
          summary: 'Détecter les dérives silencieuses (Effet Latte, prix, outliers IQR)',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Alertes de dérive silencieuse' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/behavioral-insights': {
        get: {
          tags: ['Analytics'],
          summary: 'Analyser le rythme de dépense, la saisonnalité et les délais de remboursement',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Insights comportementaux' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/resilience': {
        get: {
          tags: ['Analytics'],
          summary: 'Calculer le Runway (mois de survie) et la capacité d’achat sûre',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'checkAmount', in: 'query', required: false, schema: { type: 'number' } }
          ],
          responses: { '200': { description: 'Score de résilience et verdict d’achat' } }
        }
      }
    }
  };

  if (serverUrl === '/api') {
    cachedSpec = spec;
  }

  return spec;
}

```

---

## `backend/src/services/period.service.ts`

```ts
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

```

---

## `backend/src/services/periodRollover.service.ts`

```ts
import { Types } from 'mongoose';
import type { IBudget } from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import {
  EnvelopeModel,
  type IEnvelope,
  type RecurrenceFrequency
} from '../models/Envelope.model';
import { computeEnvelopeRolloverAmount } from './envelopeRollover.service';
import {
  recalculatePeriodSummary,
  recalculateSavingsGoalCurrentAmount
} from './remainingToLive.service';

export {
  computeEnvelopeRolloverAmount,
  propagateEnvelopeRollover
} from './envelopeRollover.service';
export {
  closePeriodAndRollover,
  type CloseEnvelopeAction,
  type CloseEnvelopeDecisionInput,
  type CloseNextMonthAdjustmentInput,
  type ClosePeriodResult
} from './monthClosing.service';

const FRENCH_MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre'
] as const;

export interface CycleBounds {
  year: number;
  month: number;
  label: string;
  startDate: Date;
  endDate: Date;
}

/**
 * Retourne le nombre de jours d'un mois donné (1..12) sans décalage horaire.
 */
export function daysInUtcMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Décale `(year, month)` d'un delta de mois (ex. -1 ou +1).
 */
export function shiftYearMonth(
  year: number,
  month: number,
  deltaMonths: number
): { year: number; month: number } {
  const zeroBased = year * 12 + (month - 1) + deltaMonths;
  const nextYear = Math.floor(zeroBased / 12);
  const nextMonth = ((zeroBased % 12) + 12) % 12 + 1;
  return { year: nextYear, month: nextMonth };
}

/**
 * Calcule les bornes exactes (`startDate`, `endDate`) et le libellé d'un mois budgétaire
 * en tenant compte du `budgetStartDay` (y compris les fins de mois 29/30/31 en février).
 */
export function computeCycleBounds(
  year: number,
  month: number,
  budgetStartDay: number
): CycleBounds {
  const safeStartDay = Math.min(Math.max(Math.trunc(budgetStartDay), 1), 31);
  const label = `${FRENCH_MONTH_NAMES[month - 1]} ${year}`;

  if (safeStartDay === 1) {
    const startDate = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
    const endDate = new Date(Date.UTC(year, month - 1, daysInUtcMonth(year, month), 23, 59, 59, 999));
    return { year, month, label, startDate, endDate };
  }

  const prev = shiftYearMonth(year, month, -1);
  const prevClampedDay = Math.min(safeStartDay, daysInUtcMonth(prev.year, prev.month));
  const currentClampedDay = Math.min(safeStartDay, daysInUtcMonth(year, month));

  const startDate = new Date(Date.UTC(prev.year, prev.month - 1, prevClampedDay, 0, 0, 0, 0));
  const endDate = new Date(Date.UTC(year, month - 1, currentClampedDay, 0, 0, 0, 0) - 1);

  return { year, month, label, startDate, endDate };
}

/**
 * Détermine `(year, month)` actif à une date donnée selon `budgetStartDay`.
 */
export function resolveCycleYearMonthForDate(
  date: Date,
  budgetStartDay: number
): { year: number; month: number } {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;

  if (budgetStartDay <= 1) {
    return { year, month };
  }

  const anchorDay = Math.min(budgetStartDay, daysInUtcMonth(year, month));
  if (date.getUTCDate() >= anchorDay) {
    return shiftYearMonth(year, month, 1);
  }

  return { year, month };
}

export const RECURRENCE_FREQUENCY_MONTHS: Record<RecurrenceFrequency, number> = {
  monthly: 1,
  quarterly: 3,
  semiannual: 6,
  yearly: 12
};

export interface RolloverContext {
  sourceYear: number;
  sourceMonth: number;
  targetYear: number;
  targetMonth: number;
}

export function computeMonthsDifference(
  from: { year: number; month: number },
  to: { year: number; month: number }
): number {
  return (to.year - from.year) * 12 + (to.month - from.month);
}

export function buildTargetItemDate(sourceDate: Date, targetYear: number, targetMonth: number): Date {
  const day = Math.min(sourceDate.getUTCDate(), daysInUtcMonth(targetYear, targetMonth));
  return new Date(Date.UTC(targetYear, targetMonth - 1, day, 12, 0, 0, 0));
}

export function computeNextRecurrenceRemainingCount(
  envelope: Pick<IEnvelope, 'recurrenceFrequency' | 'recurrenceRemainingCount'>,
  monthsDiff = 1
): number | undefined {
  if (typeof envelope.recurrenceRemainingCount !== 'number') {
    return undefined;
  }
  const interval = RECURRENCE_FREQUENCY_MONTHS[envelope.recurrenceFrequency ?? 'monthly'];
  const steps = Math.max(1, Math.floor(monthsDiff / interval));
  const nextCount = envelope.recurrenceRemainingCount - steps;
  return nextCount >= 1 ? nextCount : undefined;
}

export function isRolloverCandidate(
  envelope: Pick<
    IEnvelope,
    | 'pillar'
    | 'isRecurring'
    | 'recurrenceFrequency'
    | 'recurrenceEndDate'
    | 'recurrenceRemainingCount'
    | 'date'
  >,
  context?: RolloverContext
): boolean {
  if (envelope.pillar === 'variable_envelope') {
    return true;
  }
  if (
    envelope.pillar !== 'income' &&
    envelope.pillar !== 'fixed_charge' &&
    envelope.pillar !== 'savings'
  ) {
    return false;
  }
  if (!envelope.isRecurring) {
    return false;
  }

  if (context) {
    const monthsDiff = computeMonthsDifference(
      { year: context.sourceYear, month: context.sourceMonth },
      { year: context.targetYear, month: context.targetMonth }
    );
    if (monthsDiff <= 0) {
      return false;
    }

    const interval = RECURRENCE_FREQUENCY_MONTHS[envelope.recurrenceFrequency ?? 'monthly'];
    if (monthsDiff % interval !== 0) {
      return false;
    }

    const steps = monthsDiff / interval;
    if (
      typeof envelope.recurrenceRemainingCount === 'number' &&
      envelope.recurrenceRemainingCount - steps < 1
    ) {
      return false;
    }

    if (envelope.recurrenceEndDate) {
      const targetDate = buildTargetItemDate(
        envelope.date,
        context.targetYear,
        context.targetMonth
      );
      const end = new Date(envelope.recurrenceEndDate);
      const endOfDayUtc = Date.UTC(
        end.getUTCFullYear(),
        end.getUTCMonth(),
        end.getUTCDate(),
        23,
        59,
        59,
        999
      );
      if (targetDate.getTime() > endOfDayUtc) {
        return false;
      }
    }

    return true;
  }

  if (
    typeof envelope.recurrenceRemainingCount === 'number' &&
    envelope.recurrenceRemainingCount <= 1
  ) {
    return false;
  }

  return true;
}

interface RolloverCandidateEntry {
  item: IEnvelope;
  periodYear?: number;
  periodMonth?: number;
}

export async function collectRolloverCandidates(
  sourcePeriodId: Types.ObjectId,
  targetPeriod: IBudgetPeriod
): Promise<{
  sourcePeriod: IBudgetPeriod | null;
  sourceEnvelopes: IEnvelope[];
  candidates: RolloverCandidateEntry[];
  existingTargetByKey: Map<string, IEnvelope>;
}> {
  const [sourcePeriod, sourceEnvelopes, existingTargetEnvelopes] = await Promise.all([
    BudgetPeriodModel.findById(sourcePeriodId),
    EnvelopeModel.find({ budgetPeriodId: sourcePeriodId }).sort({ pillar: 1, order: 1 }),
    EnvelopeModel.find({ budgetPeriodId: targetPeriod._id })
  ]);

  const existingTargetByKey = new Map<string, IEnvelope>();
  for (const item of existingTargetEnvelopes) {
    existingTargetByKey.set(`${item.pillar}:${item.name.trim().toLowerCase()}`, item);
  }

  const seenKeys = new Set<string>();
  const candidates: RolloverCandidateEntry[] = [];

  for (const item of sourceEnvelopes) {
    const key = `${item.pillar}:${item.name.trim().toLowerCase()}`;
    seenKeys.add(key);

    const context = sourcePeriod
      ? {
          sourceYear: sourcePeriod.year,
          sourceMonth: sourcePeriod.month,
          targetYear: targetPeriod.year,
          targetMonth: targetPeriod.month
        }
      : undefined;

    if (isRolloverCandidate(item, context)) {
      candidates.push({
        item,
        periodYear: sourcePeriod?.year,
        periodMonth: sourcePeriod?.month
      });
    }
  }

  // Permet la reconduction des fréquences pluri-mensuelles (trimestrielle, semestrielle, annuelle)
  // même lorsque l'utilisateur navigue mois par mois entre deux échéances.
  if (sourcePeriod) {
    const minWindow = shiftYearMonth(targetPeriod.year, targetPeriod.month, -12);
    const priorPeriods = await BudgetPeriodModel.find({
      budgetId: targetPeriod.budgetId,
      $and: [
        {
          $or: [
            { year: { $gt: minWindow.year } },
            { year: minWindow.year, month: { $gte: minWindow.month } }
          ]
        },
        {
          $or: [
            { year: { $lt: sourcePeriod.year } },
            { year: sourcePeriod.year, month: { $lt: sourcePeriod.month } }
          ]
        }
      ]
    }).sort({ year: -1, month: -1 });

    if (priorPeriods.length > 0) {
      const periodMetaById = new Map(
        priorPeriods.map((period) => [period._id.toString(), period])
      );
      const priorEnvelopes = await EnvelopeModel.find({
        budgetPeriodId: { $in: priorPeriods.map((period) => period._id) },
        pillar: { $in: ['income', 'fixed_charge', 'savings'] }
      }).sort({ pillar: 1, order: 1 });

      // Trier du cycle le plus récent au plus ancien pour que la plus récente occurrence fasse foi
      priorEnvelopes.sort((a, b) => {
        const periodA = periodMetaById.get(a.budgetPeriodId.toString());
        const periodB = periodMetaById.get(b.budgetPeriodId.toString());
        const ymA = periodA ? periodA.year * 12 + periodA.month : 0;
        const ymB = periodB ? periodB.year * 12 + periodB.month : 0;
        if (ymA !== ymB) return ymB - ymA;
        return a.order - b.order;
      });

      for (const item of priorEnvelopes) {
        const key = `${item.pillar}:${item.name.trim().toLowerCase()}`;
        if (seenKeys.has(key)) {
          continue;
        }
        seenKeys.add(key);

        const freq = item.recurrenceFrequency ?? 'monthly';
        if (!item.isRecurring || freq === 'monthly') {
          continue;
        }

        const originPeriod = periodMetaById.get(item.budgetPeriodId.toString());
        if (!originPeriod) continue;

        const context: RolloverContext = {
          sourceYear: originPeriod.year,
          sourceMonth: originPeriod.month,
          targetYear: targetPeriod.year,
          targetMonth: targetPeriod.month
        };

        if (isRolloverCandidate(item, context)) {
          candidates.push({
            item,
            periodYear: originPeriod.year,
            periodMonth: originPeriod.month
          });
        }
      }
    }
  }

  return { sourcePeriod, sourceEnvelopes, candidates, existingTargetByKey };
}

/**
 * Duplique vers `targetPeriod` les revenus/charges récurrents, les versements d'épargne récurrents
 * (en tenant compte de la fréquence, date de fin et mensualités restantes) et la structure des
 * enveloppes variables de `sourcePeriodId`, sans créer de doublons.
 */
export async function cloneRolloverEnvelopes(
  sourcePeriodId: Types.ObjectId,
  targetPeriod: IBudgetPeriod
): Promise<number> {
  const { candidates, existingTargetByKey } = await collectRolloverCandidates(
    sourcePeriodId,
    targetPeriod
  );

  const insertedKeys = new Set<string>(existingTargetByKey.keys());
  const toInsert = candidates
    .filter(({ item }) => {
      const key = `${item.pillar}:${item.name.trim().toLowerCase()}`;
      if (insertedKeys.has(key)) return false;
      insertedKeys.add(key);
      return true;
    })
    .map(({ item, periodYear, periodMonth }) => {
      const monthsDiff =
        periodYear !== undefined && periodMonth !== undefined
          ? computeMonthsDifference(
              { year: periodYear, month: periodMonth },
              { year: targetPeriod.year, month: targetPeriod.month }
            )
          : 1;
      const isVariable = item.pillar === 'variable_envelope';
      const nextRemainingCount = isVariable
        ? undefined
        : computeNextRecurrenceRemainingCount(item, monthsDiff);

      return {
        budgetId: targetPeriod.budgetId,
        budgetPeriodId: targetPeriod._id,
        pillar: item.pillar,
        name: item.name,
        icon: item.icon,
        color: item.color,
        allocatedAmount: item.allocatedAmount,
        spentOrPaidAmount: 0,
        rolloverEnabled: isVariable ? Boolean(item.rolloverEnabled) : false,
        rolloverMode: item.rolloverMode ?? 'positive_only',
        rolloverAmount: computeEnvelopeRolloverAmount(item),
        ...(isVariable ? { previousEnvelopeId: item._id } : {}),
        date: buildTargetItemDate(item.date, targetPeriod.year, targetPeriod.month),
        isRecurring: item.isRecurring,
        isSubscription: item.pillar === 'fixed_charge' ? (item.isSubscription ?? false) : false,
        recurrenceFrequency: isVariable ? 'monthly' : (item.recurrenceFrequency ?? 'monthly'),
        ...(!isVariable && item.recurrenceEndDate
          ? { recurrenceEndDate: item.recurrenceEndDate }
          : {}),
        ...(!isVariable && nextRemainingCount !== undefined
          ? { recurrenceRemainingCount: nextRemainingCount }
          : {}),
        isPaid: false,
        memberId: item.memberId,
        linkedGoalId: item.linkedGoalId,
        order: item.order
      };
    });

  if (toInsert.length > 0) {
    await EnvelopeModel.insertMany(toInsert);
    const goalIds = Array.from(
      new Set(
        toInsert
          .map((item) => item.linkedGoalId?.toString())
          .filter((value): value is string => Boolean(value))
      )
    );
    await Promise.all(goalIds.map((goalId) => recalculateSavingsGoalCurrentAmount(goalId)));
  }

  return toInsert.length;
}

/**
 * Récupère une période `(year, month)` ou la crée en reconduisant automatiquement
 * les postes récurrents et enveloppes depuis la période antérieure la plus récente.
 */
export async function getOrCreatePeriodWithRollover(
  budget: IBudget,
  year: number,
  month: number
): Promise<IBudgetPeriod> {
  const existing = await BudgetPeriodModel.findOne({ budgetId: budget._id, year, month });
  if (existing) {
    return existing;
  }

  const bounds = computeCycleBounds(year, month, budget.budgetStartDay);

  let created: IBudgetPeriod;
  try {
    created = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: bounds.year,
      month: bounds.month,
      label: bounds.label,
      startDate: bounds.startDate,
      endDate: bounds.endDate
    });
  } catch (error) {
    // Gère les appels concurrents sur la même période
    const raced = await BudgetPeriodModel.findOne({ budgetId: budget._id, year, month });
    if (raced) return raced;
    throw error;
  }

  const previousPeriod = await BudgetPeriodModel.findOne({
    budgetId: budget._id,
    $or: [{ year: { $lt: year } }, { year, month: { $lt: month } }]
  }).sort({ year: -1, month: -1 });

  if (previousPeriod) {
    await cloneRolloverEnvelopes(previousPeriod._id, created);
    return recalculatePeriodSummary(created._id);
  }

  return created;
}

/**
 * Reconduit explicitement les récurrents et enveloppes d'une période source vers le mois suivant.
 */
export async function rolloverToNextPeriod(
  budget: IBudget,
  sourcePeriod: IBudgetPeriod
): Promise<IBudgetPeriod> {
  const next = shiftYearMonth(sourcePeriod.year, sourcePeriod.month, 1);
  let targetPeriod = await BudgetPeriodModel.findOne({
    budgetId: budget._id,
    year: next.year,
    month: next.month
  });

  if (!targetPeriod) {
    const bounds = computeCycleBounds(next.year, next.month, budget.budgetStartDay);
    targetPeriod = await BudgetPeriodModel.create({
      budgetId: budget._id,
      year: bounds.year,
      month: bounds.month,
      label: bounds.label,
      startDate: bounds.startDate,
      endDate: bounds.endDate
    });
  }

  await cloneRolloverEnvelopes(sourcePeriod._id, targetPeriod);
  return recalculatePeriodSummary(targetPeriod._id);
}

/**
 * Propage un revenu ou une dépense fixe récurrente nouvellement créé(e) ou modifié(e)
 * vers les périodes futures déjà créées du même budget (sans écraser l'existant).
 */
export async function propagateRecurringEnvelopeToFuturePeriods(
  envelope: {
    budgetId: Types.ObjectId | string;
    pillar: string;
    name: string;
    icon: string;
    color: string;
    allocatedAmount: number;
    date: Date;
    isRecurring: boolean;
    isSubscription?: boolean;
    recurrenceFrequency?: string;
    recurrenceEndDate?: Date | null;
    recurrenceRemainingCount?: number | null;
    memberId?: Types.ObjectId | string | null;
    order?: number;
  },
  sourcePeriod: { _id: Types.ObjectId; year: number; month: number }
): Promise<number> {
  if (
    !envelope.isRecurring ||
    (envelope.pillar !== 'income' && envelope.pillar !== 'fixed_charge')
  ) {
    return 0;
  }

  const futurePeriods = await BudgetPeriodModel.find({
    budgetId: envelope.budgetId,
    $or: [
      { year: { $gt: sourcePeriod.year } },
      { year: sourcePeriod.year, month: { $gt: sourcePeriod.month } }
    ]
  })
    .sort({ year: 1, month: 1 })
    .lean();

  let createdCount = 0;
  const sourceDay = new Date(envelope.date).getUTCDate();
  const normalizedName = envelope.name.trim().toLowerCase();

  for (const targetPeriod of futurePeriods) {
    const existingEnvelopes = await EnvelopeModel.find({
      budgetPeriodId: targetPeriod._id,
      pillar: envelope.pillar
    })
      .select('name')
      .lean();

    const alreadyExists = existingEnvelopes.some(
      (item) => item.name.trim().toLowerCase() === normalizedName
    );
    if (alreadyExists) continue;

    const maxDay = new Date(Date.UTC(targetPeriod.year, targetPeriod.month, 0)).getUTCDate();
    const targetDate = new Date(
      Date.UTC(targetPeriod.year, targetPeriod.month - 1, Math.min(sourceDay, maxDay), 12, 0, 0)
    );

    await EnvelopeModel.create({
      budgetId: envelope.budgetId,
      budgetPeriodId: targetPeriod._id,
      pillar: envelope.pillar,
      name: envelope.name,
      icon: envelope.icon,
      color: envelope.color,
      allocatedAmount: envelope.allocatedAmount,
      spentOrPaidAmount: 0,
      date: targetDate,
      isRecurring: true,
      isSubscription: envelope.pillar === 'fixed_charge' ? (envelope.isSubscription ?? false) : false,
      recurrenceFrequency: (envelope.recurrenceFrequency ?? 'monthly') as 'monthly' | 'quarterly' | 'semiannual' | 'yearly',
      ...(envelope.recurrenceEndDate ? { recurrenceEndDate: envelope.recurrenceEndDate } : {}),
      ...(envelope.recurrenceRemainingCount != null ? { recurrenceRemainingCount: envelope.recurrenceRemainingCount } : {}),
      isPaid: false,
      ...(envelope.memberId ? { memberId: envelope.memberId } : {}),
      order: envelope.order ?? 0
    });

    createdCount += 1;
  }

  return createdCount;
}

/**
 * Copie dans `targetPeriod` les revenus et dépenses fixes récurrents du mois précédent
 * qui n'y figurent pas encore.
 */
export async function syncMissingRecurringFromPreviousPeriod(
  budgetId: Types.ObjectId | string,
  targetPeriod: { _id: Types.ObjectId; year: number; month: number }
): Promise<number> {
  const prevMonth = targetPeriod.month === 1 ? 12 : targetPeriod.month - 1;
  const prevYear = targetPeriod.month === 1 ? targetPeriod.year - 1 : targetPeriod.year;

  const previousPeriod = await BudgetPeriodModel.findOne({
    budgetId,
    year: prevYear,
    month: prevMonth
  }).lean();

  if (!previousPeriod) {
    return 0;
  }

  const [sourceRecurring, targetExisting] = await Promise.all([
    EnvelopeModel.find({
      budgetPeriodId: previousPeriod._id,
      pillar: { $in: ['income', 'fixed_charge'] },
      isRecurring: true
    }).lean(),
    EnvelopeModel.find({
      budgetPeriodId: targetPeriod._id,
      pillar: { $in: ['income', 'fixed_charge'] }
    })
      .select('pillar name')
      .lean()
  ]);

  const existingKeys = new Set(
    targetExisting.map((item) => `${item.pillar}::${item.name.trim().toLowerCase()}`)
  );

  let addedCount = 0;
  for (const item of sourceRecurring) {
    const key = `${item.pillar}::${item.name.trim().toLowerCase()}`;
    if (existingKeys.has(key)) continue;

    const sourceDay = new Date(item.date).getUTCDate();
    const maxDay = new Date(Date.UTC(targetPeriod.year, targetPeriod.month, 0)).getUTCDate();
    const targetDate = new Date(
      Date.UTC(targetPeriod.year, targetPeriod.month - 1, Math.min(sourceDay, maxDay), 12, 0, 0)
    );

    await EnvelopeModel.create({
      budgetId: item.budgetId,
      budgetPeriodId: targetPeriod._id,
      pillar: item.pillar,
      name: item.name,
      icon: item.icon,
      color: item.color,
      allocatedAmount: item.allocatedAmount,
      spentOrPaidAmount: 0,
      date: targetDate,
      isRecurring: true,
      isSubscription: item.pillar === 'fixed_charge' ? (item.isSubscription ?? false) : false,
      recurrenceFrequency: (item.recurrenceFrequency ?? 'monthly') as 'monthly' | 'quarterly' | 'semiannual' | 'yearly',
      ...(item.recurrenceEndDate ? { recurrenceEndDate: item.recurrenceEndDate } : {}),
      ...(item.recurrenceRemainingCount != null ? { recurrenceRemainingCount: item.recurrenceRemainingCount } : {}),
      isPaid: false,
      ...(item.memberId ? { memberId: item.memberId } : {}),
      order: item.order ?? 0
    });

    existingKeys.add(key);
    addedCount += 1;
  }

  return addedCount;
}

```

---

## `backend/src/services/prediction.service.ts`

```ts
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_COMPLETED_MONTHS_FOR_HISTORY = 2;
const MAX_HISTORY_PERIODS = 12;

export type PredictionConfidence = 'low' | 'medium' | 'high';

export interface EnvelopeLandingPrediction {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  rolloverAmount: number;
  effectiveBudget: number;
  currentSpent: number;
  projectedSpent: number;
  projectedDelta: number;
  willOverrun: boolean;
  estimatedOverrunDate: string | null;
  confidence: PredictionConfidence;
}

export interface EndOfMonthLanding {
  daysElapsed: number;
  daysTotal: number;
  daysRemaining: number;
  unpaidFixedChargesRemaining: number;
  currentRemainingToLive: number;
  projectedRemainingToLive: number;
  atRiskEnvelopesCount: number;
  envelopes: EnvelopeLandingPrediction[];
}

export interface NextMonthCalibrationItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  suggestedAllocated: number;
  delta: number;
  monthsUsed: number;
  seasonalAdjusted: boolean;
  reasonCode: 'weighted_median' | 'seasonal_match' | 'insufficient_history';
  confidence: PredictionConfidence;
}

export interface IncomeRangePrediction {
  hasVariableIncome: boolean;
  monthsUsed: number;
  conservative: number;
  median: number;
  optimistic: number;
  plannedFixedCharges: number;
  coversFixedCharges: boolean;
  safetyMargin: number;
}

export interface HiddenRecurringCandidate {
  key: string;
  label: string;
  envelopeId: string | null;
  envelopeName: string | null;
  averageAmount: number;
  occurrences: number;
  monthsSpan: number;
  estimatedDayOfMonth: number;
  lastDate: string;
  pillar: 'fixed_charge' | 'variable_envelope';
}

export interface PeriodPredictionsResult {
  periodId: string;
  budgetId: string;
  hasEnoughHistory: boolean;
  completedMonthsCount: number;
  confidence: PredictionConfidence;
  landing: EndOfMonthLanding;
  nextMonthCalibration: NextMonthCalibrationItem[];
  incomeRange: IncomeRangePrediction;
  hiddenRecurring: HiddenRecurringCandidate[];
}

/**
 * Calcule un percentile (p entre 0 et 1) sur un tableau trié croissant.
 */
export function computePercentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return roundCurrency(sorted[0]);
  const index = (sorted.length - 1) * Math.max(0, Math.min(1, p));
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return roundCurrency(sorted[lower]);
  const weight = index - lower;
  return roundCurrency(sorted[lower] * (1 - weight) + sorted[upper] * weight);
}

/**
 * Filtre les valeurs aberrantes (outliers) via la règle IQR (1.5 × IQR)
 * dès lors qu'au moins 4 observations sont disponibles.
 */
export function filterOutliers(values: number[]): number[] {
  if (values.length < 4) {
    return [...values];
  }
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = computePercentile(sorted, 0.25);
  const q3 = computePercentile(sorted, 0.75);
  const iqr = q3 - q1;
  if (iqr === 0) {
    return [...values];
  }
  const minBound = q1 - 1.5 * iqr;
  const maxBound = q3 + 1.5 * iqr;
  const filtered = values.filter((v) => v >= minBound && v <= maxBound);
  return filtered.length > 0 ? filtered : [...values];
}

/**
 * Calcule la médiane pondérée (poids croissants du plus ancien au plus récent).
 */
export function computeWeightedMedian(valuesOldestToNewest: number[]): number {
  if (valuesOldestToNewest.length === 0) return 0;
  if (valuesOldestToNewest.length === 1) return roundCurrency(valuesOldestToNewest[0]);

  const pairs = valuesOldestToNewest.map((value, idx) => ({
    value,
    weight: idx + 1
  }));
  pairs.sort((a, b) => a.value - b.value);

  const totalWeight = pairs.reduce((sum, item) => sum + item.weight, 0);
  const halfWeight = totalWeight / 2;
  let cumulative = 0;
  for (const item of pairs) {
    cumulative += item.weight;
    if (cumulative >= halfWeight) {
      return roundCurrency(item.value);
    }
  }
  return roundCurrency(pairs[pairs.length - 1].value);
}

function resolveConfidence(monthsCount: number): PredictionConfidence {
  if (monthsCount >= 6) return 'high';
  if (monthsCount >= 3) return 'medium';
  return 'low';
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Calcule l'ensemble des prédictions (atterrissage fin de mois, calibrage Base Zéro,
 * fourchette de revenus variables et récurrences cachées) pour une période donnée.
 */
export async function getPeriodPredictions(
  budgetId: string,
  periodId: string,
  userId: string,
  now: Date = new Date()
): Promise<PeriodPredictionsResult> {
  await assertBudgetAccess(budgetId, userId);

  const currentPeriod = await BudgetPeriodModel.findOne({
    _id: periodId,
    budgetId
  }).lean();

  if (!currentPeriod) {
    throw new AppError('Période budgétaire introuvable', 404);
  }

  // Récupérer jusqu'à 12 périodes antérieures (triées de la plus récente à la plus ancienne)
  const previousPeriods = await BudgetPeriodModel.find({
    budgetId,
    endDate: { $lt: currentPeriod.startDate }
  })
    .sort({ endDate: -1 })
    .limit(MAX_HISTORY_PERIODS)
    .lean();

  // Ordre chronologique (plus ancien -> plus récent)
  const historyPeriods = [...previousPeriods].reverse();
  const completedMonthsCount = historyPeriods.length;
  const hasEnoughHistory = completedMonthsCount >= MIN_COMPLETED_MONTHS_FOR_HISTORY;
  const globalConfidence = resolveConfidence(completedMonthsCount);

  const allPeriodIds = [currentPeriod._id, ...historyPeriods.map((p) => p._id)];
  const allEnvelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: allPeriodIds }
  }).lean();

  const envelopesByPeriod = new Map<string, IEnvelope[]>();
  for (const env of allEnvelopes) {
    const key = env.budgetPeriodId.toString();
    const list = envelopesByPeriod.get(key) ?? [];
    list.push(env as IEnvelope);
    envelopesByPeriod.set(key, list);
  }

  const currentEnvelopes = envelopesByPeriod.get(currentPeriod._id.toString()) ?? [];
  const currentVariableEnvelopes = currentEnvelopes.filter((e) => e.pillar === 'variable_envelope');
  const currentFixedCharges = currentEnvelopes.filter((e) => e.pillar === 'fixed_charge');

  // Historique des dépenses nettes par nom normalisé d'enveloppe variable
  const envHistoryByName = new Map<
    string,
    Array<{ year: number; month: number; spent: number }>
  >();

  for (const period of historyPeriods) {
    const pEnvs = envelopesByPeriod.get(period._id.toString()) ?? [];
    for (const env of pEnvs) {
      if (env.pillar !== 'variable_envelope') continue;
      const key = normalizeName(env.name);
      const list = envHistoryByName.get(key) ?? [];
      list.push({
        year: period.year,
        month: period.month,
        spent: roundCurrency(env.spentOrPaidAmount ?? 0)
      });
      envHistoryByName.set(key, list);
    }
  }

  // 1. Atterrissage de fin de mois par enveloppe
  const startMs = new Date(currentPeriod.startDate).getTime();
  const endMs = new Date(currentPeriod.endDate).getTime();
  const daysTotal = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const nowMs = now.getTime();
  const isFinished = nowMs >= endMs;
  const isFuture = nowMs < startMs;
  const daysElapsed = isFuture
    ? 0
    : isFinished
      ? daysTotal
      : Math.max(1, Math.min(daysTotal, Math.floor((nowMs - startMs) / DAY_MS) + 1));
  const daysRemaining = Math.max(0, daysTotal - daysElapsed);
  const progressRatio = daysElapsed / daysTotal;

  const landingEnvelopes: EnvelopeLandingPrediction[] = currentVariableEnvelopes.map((env) => {
    const allocatedAmount = roundCurrency(env.allocatedAmount ?? 0);
    const rolloverAmount = roundCurrency(env.rolloverAmount ?? 0);
    const effectiveBudget = roundCurrency(Math.max(0, allocatedAmount + rolloverAmount));
    const currentSpent = roundCurrency(env.spentOrPaidAmount ?? 0);

    const histEntries = envHistoryByName.get(normalizeName(env.name)) ?? [];
    const recentHistValues = histEntries.slice(-6).map((h) => h.spent);
    const histMedian =
      recentHistValues.length >= 2
        ? computeWeightedMedian(filterOutliers(recentHistValues))
        : null;

    let projectedSpent = currentSpent;
    let blendedDailyRate = 0;

    if (daysRemaining > 0) {
      if (daysElapsed > 0) {
        const currentDailyRate = currentSpent / daysElapsed;
        const histDailyRate = histMedian !== null ? histMedian / daysTotal : null;
        blendedDailyRate =
          histDailyRate !== null
            ? progressRatio * currentDailyRate + (1 - progressRatio) * histDailyRate
            : currentDailyRate;
        projectedSpent = roundCurrency(
          Math.max(currentSpent, currentSpent + blendedDailyRate * daysRemaining)
        );
      } else if (histMedian !== null) {
        blendedDailyRate = histMedian / daysTotal;
        projectedSpent = roundCurrency(histMedian);
      }
    }

    const projectedDelta = roundCurrency(effectiveBudget - projectedSpent);
    const willOverrun = effectiveBudget > 0 && projectedSpent > effectiveBudget;

    let estimatedOverrunDate: string | null = null;
    if (willOverrun) {
      if (currentSpent >= effectiveBudget) {
        estimatedOverrunDate = formatIsoDate(new Date(Math.min(endMs, Math.max(startMs, nowMs))));
      } else if (blendedDailyRate > 0) {
        const daysUntilOverrun = Math.ceil((effectiveBudget - currentSpent) / blendedDailyRate);
        const overrunMs = Math.min(endMs, Math.max(startMs, nowMs) + daysUntilOverrun * DAY_MS);
        estimatedOverrunDate = formatIsoDate(new Date(overrunMs));
      }
    }

    return {
      envelopeId: env._id.toString(),
      name: env.name,
      icon: env.icon ?? '📦',
      color: env.color ?? '#7C3AED',
      allocatedAmount,
      rolloverAmount,
      effectiveBudget,
      currentSpent,
      projectedSpent,
      projectedDelta,
      willOverrun,
      estimatedOverrunDate,
      confidence: resolveConfidence(recentHistValues.length)
    };
  });

  // Trier les enveloppes à risque en premier, puis par dépassement projeté
  landingEnvelopes.sort((a, b) => {
    if (a.willOverrun !== b.willOverrun) return a.willOverrun ? -1 : 1;
    return a.projectedDelta - b.projectedDelta;
  });

  const unpaidFixedChargesRemaining = roundCurrency(
    currentFixedCharges
      .filter((c) => !c.isPaid)
      .reduce((sum, c) => sum + (c.allocatedAmount ?? 0), 0)
  );

  const currentVariableSpentTotal = currentVariableEnvelopes.reduce(
    (sum, e) => sum + (e.spentOrPaidAmount ?? 0),
    0
  );
  const projectedVariableSpentTotal = landingEnvelopes.reduce(
    (sum, e) => sum + e.projectedSpent,
    0
  );
  const additionalProjectedVariableSpent = Math.max(
    0,
    roundCurrency(projectedVariableSpentTotal - currentVariableSpentTotal)
  );

  const currentRemainingToLive = roundCurrency(currentPeriod.summary?.remainingToLive ?? 0);
  const projectedRemainingToLive = roundCurrency(
    currentRemainingToLive - additionalProjectedVariableSpent
  );
  const atRiskEnvelopesCount = landingEnvelopes.filter((e) => e.willOverrun).length;

  // 2. Calibrage Base Zéro du mois suivant
  const nextMonth = currentPeriod.month === 12 ? 1 : currentPeriod.month + 1;

  const nextMonthCalibration: NextMonthCalibrationItem[] = currentVariableEnvelopes.map((env) => {
    const currentAllocated = roundCurrency(env.allocatedAmount ?? 0);
    const histEntries = envHistoryByName.get(normalizeName(env.name)) ?? [];
    const recentEntries = histEntries.slice(-6);
    const monthsUsed = recentEntries.length;

    if (monthsUsed < MIN_COMPLETED_MONTHS_FOR_HISTORY) {
      return {
        envelopeId: env._id.toString(),
        name: env.name,
        icon: env.icon ?? '📦',
        color: env.color ?? '#7C3AED',
        currentAllocated,
        suggestedAllocated: currentAllocated,
        delta: 0,
        monthsUsed,
        seasonalAdjusted: false,
        reasonCode: 'insufficient_history',
        confidence: 'low'
      };
    }

    const filteredValues = filterOutliers(recentEntries.map((e) => e.spent));
    let suggested = computeWeightedMedian(filteredValues);
    let seasonalAdjusted = false;
    let reasonCode: NextMonthCalibrationItem['reasonCode'] = 'weighted_median';

    // Ajustement saisonnier si au moins 12 mois d'historique et correspondance sur le même mois calendaire
    if (completedMonthsCount >= 12) {
      const sameMonthEntry = histEntries.find((e) => e.month === nextMonth);
      if (sameMonthEntry) {
        suggested = roundCurrency(suggested * 0.65 + sameMonthEntry.spent * 0.35);
        seasonalAdjusted = true;
        reasonCode = 'seasonal_match';
      }
    }

    return {
      envelopeId: env._id.toString(),
      name: env.name,
      icon: env.icon ?? '📦',
      color: env.color ?? '#7C3AED',
      currentAllocated,
      suggestedAllocated: suggested,
      delta: roundCurrency(suggested - currentAllocated),
      monthsUsed,
      seasonalAdjusted,
      reasonCode,
      confidence: resolveConfidence(monthsUsed)
    };
  });

  // 3. Fourchette de revenus variables
  const historicalIncomes: number[] = historyPeriods
    .map((p) => roundCurrency(p.summary?.plannedIncome ?? 0))
    .filter((amount) => amount > 0);

  const plannedFixedCharges = roundCurrency(currentPeriod.summary?.plannedFixedCharges ?? 0);
  let conservative = roundCurrency(currentPeriod.summary?.plannedIncome ?? 0);
  let median = conservative;
  let optimistic = conservative;

  if (historicalIncomes.length >= MIN_COMPLETED_MONTHS_FOR_HISTORY) {
    const cleaned = filterOutliers(historicalIncomes).sort((a, b) => a - b);
    conservative =
      cleaned.length >= 4 ? computePercentile(cleaned, 0.2) : roundCurrency(cleaned[0]);
    median = computePercentile(cleaned, 0.5);
    optimistic =
      cleaned.length >= 4
        ? computePercentile(cleaned, 0.8)
        : roundCurrency(cleaned[cleaned.length - 1]);
  }

  const spread = roundCurrency(optimistic - conservative);
  const hasVariableIncome =
    historicalIncomes.length >= MIN_COMPLETED_MONTHS_FOR_HISTORY &&
    spread > Math.max(50, median * 0.05);

  const incomeRange: IncomeRangePrediction = {
    hasVariableIncome,
    monthsUsed: historicalIncomes.length,
    conservative,
    median,
    optimistic,
    plannedFixedCharges,
    coversFixedCharges: conservative >= plannedFixedCharges,
    safetyMargin: roundCurrency(conservative - plannedFixedCharges)
  };

  // 4. Détection des récurrences cachées (sur les 6 dernières périodes + période courante)
  const recentPeriodsForRecurring: IBudgetPeriod[] = [
    ...(historyPeriods.slice(-5) as IBudgetPeriod[]),
    currentPeriod as IBudgetPeriod
  ];
  const recentPeriodIds = recentPeriodsForRecurring.map((p) => p._id);

  const envelopeMap = new Map<string, IEnvelope>();
  for (const env of allEnvelopes) {
    envelopeMap.set(env._id.toString(), env as IEnvelope);
  }

  const recentTransactions = await TransactionModel.find({
    budgetPeriodId: { $in: recentPeriodIds },
    type: 'expense'
  })
    .select('envelopeId budgetPeriodId amount reimbursedAmount label date')
    .lean();

  interface TxGroup {
    label: string;
    amounts: number[];
    periodIds: Set<string>;
    days: number[];
    lastDate: Date;
    envelopeId: string | null;
    envelopeName: string | null;
    pillar: 'fixed_charge' | 'variable_envelope';
  }

  const txGroups = new Map<string, TxGroup>();

  for (const tx of recentTransactions) {
    const env = envelopeMap.get(tx.envelopeId.toString());
    if (!env || env.isRecurring) continue;
    if (env.pillar !== 'fixed_charge' && env.pillar !== 'variable_envelope') continue;

    const netAmount = roundCurrency(Math.max(0, (tx.amount ?? 0) - (tx.reimbursedAmount ?? 0)));
    if (netAmount <= 0) continue;

    const key = normalizeName(tx.label ?? '');
    if (key.length < 2) continue;

    const txDate = new Date(tx.date);
    const existing = txGroups.get(key);
    if (!existing) {
      txGroups.set(key, {
        label: tx.label.trim(),
        amounts: [netAmount],
        periodIds: new Set([tx.budgetPeriodId.toString()]),
        days: [txDate.getUTCDate()],
        lastDate: txDate,
        envelopeId: env._id.toString(),
        envelopeName: env.name,
        pillar: env.pillar
      });
    } else {
      existing.amounts.push(netAmount);
      existing.periodIds.add(tx.budgetPeriodId.toString());
      existing.days.push(txDate.getUTCDate());
      if (txDate.getTime() > existing.lastDate.getTime()) {
        existing.lastDate = txDate;
        existing.label = tx.label.trim();
        existing.envelopeId = env._id.toString();
        existing.envelopeName = env.name;
      }
    }
  }

  const hiddenRecurring: HiddenRecurringCandidate[] = [];
  for (const [key, group] of txGroups.entries()) {
    const distinctMonths = group.periodIds.size;
    if (distinctMonths < 2) continue;
    // Exclure les dépenses trop fréquentes dans un même mois (ex: courses quotidiennes)
    if (group.amounts.length > distinctMonths * 1.5) continue;

    const avg = group.amounts.reduce((s, a) => s + a, 0) / group.amounts.length;
    if (avg <= 0) continue;

    // Vérifier la stabilité du montant (écart max <= 15% de la moyenne)
    const maxDeviation = Math.max(...group.amounts.map((a) => Math.abs(a - avg) / avg));
    if (maxDeviation > 0.15) continue;

    const sortedDays = [...group.days].sort((a, b) => a - b);
    const medianDay = Math.round(computePercentile(sortedDays, 0.5));

    hiddenRecurring.push({
      key,
      label: group.label,
      envelopeId: group.envelopeId,
      envelopeName: group.envelopeName,
      averageAmount: roundCurrency(avg),
      occurrences: group.amounts.length,
      monthsSpan: distinctMonths,
      estimatedDayOfMonth: Math.max(1, Math.min(31, medianDay)),
      lastDate: formatIsoDate(group.lastDate),
      pillar: group.pillar
    });
  }

  hiddenRecurring.sort((a, b) => {
    if (b.occurrences !== a.occurrences) return b.occurrences - a.occurrences;
    return b.averageAmount - a.averageAmount;
  });

  return {
    periodId: currentPeriod._id.toString(),
    budgetId: currentPeriod.budgetId.toString(),
    hasEnoughHistory,
    completedMonthsCount,
    confidence: globalConfidence,
    landing: {
      daysElapsed,
      daysTotal,
      daysRemaining,
      unpaidFixedChargesRemaining,
      currentRemainingToLive,
      projectedRemainingToLive,
      atRiskEnvelopesCount,
      envelopes: landingEnvelopes
    },
    nextMonthCalibration,
    incomeRange,
    hiddenRecurring: hiddenRecurring.slice(0, 6)
  };
}

```

---

## `backend/src/services/pushNotification.service.ts`

```ts
import cron from 'node-cron';
import * as webpushNamespace from 'web-push';

const webpush =
  (webpushNamespace as unknown as { default?: typeof webpushNamespace }).default ??
  webpushNamespace;
import { env } from '../config/env';
import { BudgetModel } from '../models/Budget.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PushSubscriptionModel } from '../models/PushSubscription.model';
import { UserModel } from '../models/User.model';

export interface PushPayload {
  title: string;
  body: string;
  url?: string;
  tag?: string;
}

let vapidConfigured = false;

export function ensureVapidConfigured(): boolean {
  if (vapidConfigured) return true;
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) {
    return false;
  }
  webpush.setVapidDetails(env.VAPID_SUBJECT, env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);
  vapidConfigured = true;
  return true;
}

export async function sendPushToUser(
  userId: string,
  payload: PushPayload
): Promise<{ sent: number; removed: number }> {
  if (!ensureVapidConfigured()) {
    return { sent: 0, removed: 0 };
  }

  const subscriptions = await PushSubscriptionModel.find({ userId });
  let sent = 0;
  let removed = 0;

  for (const sub of subscriptions) {
    try {
      await webpush.sendNotification(
        {
          endpoint: sub.endpoint,
          keys: {
            p256dh: sub.keys.p256dh,
            auth: sub.keys.auth,
          },
        },
        JSON.stringify(payload)
      );
      sent += 1;
    } catch (err: unknown) {
      const statusCode =
        typeof err === 'object' && err !== null && 'statusCode' in err
          ? Number((err as { statusCode: unknown }).statusCode)
          : 0;
      if (statusCode === 410 || statusCode === 404) {
        await PushSubscriptionModel.deleteOne({ _id: sub._id });
        removed += 1;
      }
    }
  }

  return { sent, removed };
}

export async function checkAndSendDueAlerts(referenceDate: Date = new Date()): Promise<number> {
  const targetStart = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate() + 2,
      0,
      0,
      0,
      0
    )
  );
  const targetEnd = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate() + 2,
      23,
      59,
      59,
      999
    )
  );

  const dueEnvelopes = await EnvelopeModel.find({
    pillar: 'fixed_charge',
    isPaid: false,
    lastDueAlertSentAt: { $exists: false },
    date: { $gte: targetStart, $lte: targetEnd },
  }).lean();

  if (dueEnvelopes.length === 0) return 0;

  // Regrouper les charges dues à J-2 par budget pour envoyer une alerte synthétique
  const byBudget = new Map<string, typeof dueEnvelopes>();
  for (const envItem of dueEnvelopes) {
    const key = String(envItem.budgetId);
    const list = byBudget.get(key) ?? [];
    list.push(envItem);
    byBudget.set(key, list);
  }

  let notified = 0;
  const alertedIds: unknown[] = [];

  for (const [budgetId, items] of byBudget.entries()) {
    const budget = await BudgetModel.findById(budgetId).select('members').lean();
    if (!budget?.members?.length) continue;

    const totalAmount = items.reduce((sum, item) => sum + item.allocatedAmount, 0);
    const isGrouped = items.length > 1;
    const title = isGrouped
      ? `${items.length} prélèvements dans 2 jours`
      : 'Échéance dans 2 jours';
    const body = isGrouped
      ? `${items.map((i) => i.name).join(' + ')} (${totalAmount.toFixed(2)} €) arrivent à échéance.`
      : `${items[0].name} (${items[0].allocatedAmount.toFixed(2)} €) arrive à échéance.`;

    let budgetSent = 0;
    for (const member of budget.members) {
      const user = await UserModel.findById(member.userId)
        .select('notificationPreferences')
        .lean();
      if (user?.notificationPreferences?.upcomingDueAlertEnabled === false) continue;

      const res = await sendPushToUser(String(member.userId), {
        title,
        body,
        url: '/?tab=depenses',
        tag: isGrouped ? `due-group-${budgetId}` : `due-${String(items[0]._id)}`,
      });
      budgetSent += res.sent;
      notified += res.sent;
    }

    if (budgetSent > 0) {
      for (const item of items) {
        alertedIds.push(item._id);
      }
    }
  }

  if (alertedIds.length > 0) {
    await EnvelopeModel.updateMany(
      { _id: { $in: alertedIds.map((id) => String(id)) } },
      { $set: { lastDueAlertSentAt: referenceDate } }
    );
  }

  return notified;
}

export async function checkAndSendEnvelopeThresholdAlerts(
  referenceDate: Date = new Date()
): Promise<number> {
  const activePeriods = await BudgetPeriodModel.find({
    startDate: { $lte: referenceDate },
    endDate: { $gte: referenceDate },
  })
    .select('_id budgetId endDate')
    .lean();

  if (activePeriods.length === 0) return 0;

  let notified = 0;
  for (const period of activePeriods) {
    const envelopes = await EnvelopeModel.find({
      budgetPeriodId: period._id,
      pillar: 'variable_envelope',
      allocatedAmount: { $gt: 0 },
    }).lean();

    if (envelopes.length === 0) continue;

    const budget = await BudgetModel.findById(period.budgetId).select('members').lean();
    if (!budget?.members?.length) continue;

    const msLeft = new Date(period.endDate).getTime() - referenceDate.getTime();
    const daysRemaining = Math.max(0, Math.ceil(msLeft / (1000 * 60 * 60 * 24)));

    for (const envItem of envelopes) {
      const available = envItem.allocatedAmount + (envItem.rolloverAmount ?? 0);
      if (available <= 0) continue;
      const ratio = Math.round((envItem.spentOrPaidAmount / available) * 100);
      const previousLevel = envItem.lastThresholdAlertLevel ?? 0;

      let sentLevel = 0;
      for (const member of budget.members) {
        const user = await UserModel.findById(member.userId)
          .select('notificationPreferences')
          .lean();
        if (user?.notificationPreferences?.envelopeThresholdAlertEnabled === false) continue;

        const userThreshold = user?.notificationPreferences?.envelopeThresholdPercent ?? 80;
        const targetLevel = ratio >= 100 ? 100 : ratio >= userThreshold ? userThreshold : 0;
        if (targetLevel === 0 || targetLevel <= previousLevel) continue;

        const daysLabel =
          daysRemaining > 1
            ? ` alors qu'il reste ${daysRemaining} jours`
            : daysRemaining === 1
              ? " alors qu'il reste 1 jour"
              : '';

        const res = await sendPushToUser(String(member.userId), {
          title: ratio >= 100 ? 'Enveloppe dépassée' : 'Seuil d’enveloppe atteint',
          body: `${envItem.name} est utilisée à ${ratio} % (${envItem.spentOrPaidAmount.toFixed(2)} € / ${available.toFixed(2)} €)${daysLabel}.`,
          url: '/?tab=enveloppes',
          tag: `threshold-${String(envItem._id)}-${targetLevel}`,
        });
        if (res.sent > 0) {
          notified += res.sent;
          sentLevel = Math.max(sentLevel, targetLevel);
        }
      }

      if (sentLevel > previousLevel) {
        await EnvelopeModel.updateOne(
          { _id: envItem._id },
          { $set: { lastThresholdAlertLevel: sentLevel } }
        );
      }
    }
  }

  return notified;
}

export async function checkAndSendDailyReminders(currentHour: string): Promise<number> {
  const users = await UserModel.find({
    'notificationPreferences.dailyReminderEnabled': true,
    'notificationPreferences.dailyReminderHour': currentHour,
  })
    .select('_id')
    .lean();

  let notified = 0;
  for (const u of users) {
    const res = await sendPushToUser(String(u._id), {
      title: 'Rappel Eparnio',
      body: 'Pensez à saisir vos dépenses du jour en 5 secondes !',
      url: '/?tab=enveloppes',
      tag: 'daily-reminder',
    });
    notified += res.sent;
  }
  return notified;
}

export async function checkAndSendWeeklyDigestPush(
  referenceDate: Date = new Date()
): Promise<number> {
  const dayOfWeek = referenceDate.getDay();
  const hourStr = `${String(referenceDate.getHours()).padStart(2, '0')}:00`;

  const users = await UserModel.find({
    'notificationPreferences.weeklyDigestEnabled': true,
    'notificationPreferences.weeklyDigestDay': dayOfWeek,
    'notificationPreferences.weeklyDigestHour': hourStr,
  })
    .select('_id')
    .lean();

  let notified = 0;
  for (const u of users) {
    const res = await sendPushToUser(String(u._id), {
      title: 'Point du dimanche — Eparnio',
      body: 'Prenez 30 secondes pour consulter votre cap de la semaine et vos prochaines échéances.',
      url: '/?tab=budget',
      tag: 'weekly-digest',
    });
    notified += res.sent;
  }
  return notified;
}

export function startNotificationScheduler(): void {
  cron.schedule('0 * * * *', async () => {
    const now = new Date();
    const hourStr = `${String(now.getHours()).padStart(2, '0')}:00`;
    await checkAndSendDailyReminders(hourStr);
    await checkAndSendWeeklyDigestPush(now);
    if (now.getHours() === 9) {
      await checkAndSendDueAlerts(now);
      await checkAndSendEnvelopeThresholdAlerts(now);
    }
  });
}

```

---

## `backend/src/services/realtime.service.ts`

```ts
import type { Response } from 'express';
import { mapEventTypeToActivityAction, recordBudgetActivity } from './activity.service';
import { BudgetModel } from '../models/Budget.model';
import { UserModel } from '../models/User.model';
import { sendPushToUser } from './pushNotification.service';

export interface RealtimeBudgetEventPayload {
  type: string;
  budgetId: string;
  periodId?: string;
  actorUserId: string;
  actorName: string;
  summary: string;
  invalidateKeys: string[];
  timestamp: string;
}

interface RealtimeClient {
  id: string;
  userId: string;
  budgetId: string;
  res: Response;
  heartbeatTimer: ReturnType<typeof setInterval>;
}

const MAX_CONNECTIONS_PER_USER = 5;
const HEARTBEAT_INTERVAL_MS = 25_000;

const clientsByBudget = new Map<string, Set<RealtimeClient>>();
let clientSeq = 0;

function countUserConnections(userId: string): number {
  let count = 0;
  for (const clients of clientsByBudget.values()) {
    for (const c of clients) {
      if (c.userId === userId) count += 1;
    }
  }
  return count;
}

function removeClient(client: RealtimeClient): void {
  clearInterval(client.heartbeatTimer);
  const set = clientsByBudget.get(client.budgetId);
  if (set) {
    set.delete(client);
    if (set.size === 0) {
      clientsByBudget.delete(client.budgetId);
    }
  }
}

/**
 * Ferme proprement toutes les connexions SSE actives (utilisé lors du graceful shutdown).
 */
export function closeAllRealtimeClients(): void {
  for (const clients of clientsByBudget.values()) {
    for (const client of Array.from(clients)) {
      removeClient(client);
      try {
        client.res.end();
      } catch {
        // ignore
      }
    }
  }
  clientsByBudget.clear();
}

/**
 * Configure la réponse HTTP en flux SSE compatible Render / Cloudflare / Nginx
 * et enregistre le client pour recevoir les mises à jour en temps réel du budget.
 */
export function registerRealtimeClient(
  budgetId: string,
  userId: string,
  res: Response
): () => void {
  // Limite de sécurité par utilisateur : ferme la plus ancienne si dépassement
  if (countUserConnections(userId) >= MAX_CONNECTIONS_PER_USER) {
    for (const set of clientsByBudget.values()) {
      for (const existing of set) {
        if (existing.userId === userId) {
          removeClient(existing);
          try {
            existing.res.end();
          } catch {
            // ignore
          }
          break;
        }
      }
      if (countUserConnections(userId) < MAX_CONNECTIONS_PER_USER) break;
    }
  }

  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  res.write(`event: connected\ndata: ${JSON.stringify({ budgetId, connectedAt: new Date().toISOString() })}\n\n`);

  const heartbeatTimer = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      removeClient(client);
    }
  }, HEARTBEAT_INTERVAL_MS);
  if (typeof heartbeatTimer.unref === 'function') {
    heartbeatTimer.unref();
  }

  const client: RealtimeClient = {
    id: `sse-${++clientSeq}`,
    userId,
    budgetId,
    res,
    heartbeatTimer
  };

  let set = clientsByBudget.get(budgetId);
  if (!set) {
    set = new Set<RealtimeClient>();
    clientsByBudget.set(budgetId, set);
  }
  set.add(client);

  return () => {
    removeClient(client);
  };
}

/**
 * Diffuse un événement temps réel à tous les clients connectés sur ce budget.
 */
export function emitBudgetEvent(
  budgetId: string,
  payload: Omit<RealtimeBudgetEventPayload, 'budgetId' | 'timestamp'>
): number {
  const clients = clientsByBudget.get(budgetId);
  if (!clients || clients.size === 0) {
    return 0;
  }

  const fullPayload: RealtimeBudgetEventPayload = {
    ...payload,
    budgetId,
    timestamp: new Date().toISOString()
  };

  const frame = `event: budget_update\ndata: ${JSON.stringify(fullPayload)}\n\n`;
  let delivered = 0;

  for (const client of Array.from(clients)) {
    try {
      client.res.write(frame);
      delivered += 1;
    } catch {
      removeClient(client);
    }
  }

  return delivered;
}

/**
 * Ferme immédiatement toutes les connexions SSE d'un utilisateur sur un budget
 * (ex. lors du retrait d'un membre).
 */
export function disconnectUserFromBudget(budgetId: string, userId: string): number {
  const clients = clientsByBudget.get(budgetId);
  if (!clients) return 0;

  let closed = 0;
  for (const client of Array.from(clients)) {
    if (client.userId === userId) {
      removeClient(client);
      try {
        client.res.end();
      } catch {
        // ignore
      }
      closed += 1;
    }
  }
  return closed;
}

/**
 * Envoie une notification Web Push (fire-and-forget) aux autres membres d'un budget partagé
 * ayant activé `sharedActivityAlertEnabled` (activé par défaut).
 */
export async function notifySharedBudgetActivity(params: {
  budgetId: string;
  actorUserId: string;
  summary: string;
  url?: string;
}): Promise<number> {
  const { budgetId, actorUserId, summary, url = '/' } = params;
  const budget = await BudgetModel.findById(budgetId).select('type name ownerId members');
  if (!budget || budget.type !== 'shared') {
    return 0;
  }

  const recipientIds = new Set<string>();
  if (budget.ownerId.toString() !== actorUserId) {
    recipientIds.add(budget.ownerId.toString());
  }
  for (const member of budget.members) {
    const id = member.userId.toString();
    if (id !== actorUserId) {
      recipientIds.add(id);
    }
  }

  if (recipientIds.size === 0) {
    return 0;
  }

  const users = await UserModel.find({ _id: { $in: Array.from(recipientIds) } }).select(
    'notificationPreferences'
  );

  let sentTotal = 0;
  for (const user of users) {
    const enabled = user.notificationPreferences?.sharedActivityAlertEnabled ?? true;
    if (!enabled) continue;
    const result = await sendPushToUser(user._id.toString(), {
      title: `Eparnio · ${budget.name}`,
      body: summary,
      url
    });
    sentTotal += result.sent;
  }

  return sentTotal;
}

/**
 * Helper non bloquant combinant émission SSE (tous budgets) et notification Push (budgets partagés).
 */
export function emitBudgetActivity(params: {
  budgetId: string;
  periodId?: string;
  type: string;
  actorUserId: string;
  actorName: string;
  summary: string;
  invalidateKeys: string[];
  url?: string;
}): void {
  emitBudgetEvent(params.budgetId, {
    type: params.type,
    ...(params.periodId ? { periodId: params.periodId } : {}),
    actorUserId: params.actorUserId,
    actorName: params.actorName,
    summary: params.summary,
    invalidateKeys: params.invalidateKeys
  });

  void notifySharedBudgetActivity({
    budgetId: params.budgetId,
    actorUserId: params.actorUserId,
    summary: params.summary,
    url: params.url
  }).catch(() => {
    // Fire-and-forget : ne jamais impacter la requête API principale
  });

  void recordBudgetActivity({
    budgetId: params.budgetId,
    actorUserId: params.actorUserId,
    actorName: params.actorName,
    actionType: mapEventTypeToActivityAction(params.type),
    summary: params.summary
  });
}

/**
 * Réinitialise les connexions actives en mémoire (utile en tests).
 */
export function resetRealtimeClientsForTests(): void {
  for (const set of clientsByBudget.values()) {
    for (const client of set) {
      clearInterval(client.heartbeatTimer);
    }
  }
  clientsByBudget.clear();
}

```

---

## `backend/src/services/rebalanceSolver.service.ts`

```ts
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface RebalanceCandidateInput {
  id: string;
  name: string;
  pillar: IEnvelope['pillar'];
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverAmount?: number;
  allocationCategory?: 'needs' | 'wants' | 'savings';
}

export interface RebalanceSuggestionItem {
  sourceEnvelopeId: string;
  sourceEnvelopeName: string;
  amount: number;
  safeSurplus: number;
  remainingAvailable: number;
  tier: 'safe' | 'watch';
  reasonKey: 'projected_surplus' | 'flexible_surplus' | 'tight_fallback';
  reason: string;
}

export interface RebalanceSuggestionResult {
  targetEnvelopeId: string;
  targetEnvelopeName: string;
  deficitAmount: number;
  coveredAmount: number;
  uncoveredAmount: number;
  isFullyCovered: boolean;
  elapsedDays: number;
  remainingDays: number;
  totalDays: number;
  suggestions: RebalanceSuggestionItem[];
}

interface ScoredCandidate {
  input: RebalanceCandidateInput;
  availableBudget: number;
  remaining: number;
  projectedSpend: number;
  safeSurplus: number;
  score: number;
  isFlexible: boolean;
}

/**
 * Calcule de manière pure et déterministe le meilleur plan de rééquilibrage
 * à delta nul pour combler une enveloppe déficitaire.
 *
 * Algorithme glouton en 2 passes :
 * - Passe 1 : prélèvement dans `safeSurplus` (excédent projeté en fin de cycle).
 * - Passe 2 : si le déficit n'est pas totalement couvert, fallback dans le reste
 *   disponible (`remaining - safeSurplus`), marqué `tier: 'watch'`.
 */
export function computeRebalanceSuggestion(params: {
  target: RebalanceCandidateInput;
  envelopes: RebalanceCandidateInput[];
  periodStart: Date;
  periodEnd: Date;
  now?: Date;
}): RebalanceSuggestionResult {
  const { target, envelopes, periodStart, periodEnd, now = new Date() } = params;

  const startMs = new Date(periodStart).getTime();
  const endMs = new Date(periodEnd).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const rawElapsed = Math.floor((now.getTime() - startMs) / DAY_MS) + 1;
  const elapsedDays = Math.max(1, Math.min(totalDays, rawElapsed));
  const remainingDays = Math.max(0, totalDays - elapsedDays);

  const targetBudget = roundCurrency(
    (target.allocatedAmount ?? 0) + (target.rolloverAmount ?? 0)
  );
  const targetSpent = roundCurrency(target.spentOrPaidAmount ?? 0);
  const deficitAmount = roundCurrency(Math.max(0, targetSpent - targetBudget));

  if (deficitAmount <= 0) {
    return {
      targetEnvelopeId: target.id,
      targetEnvelopeName: target.name,
      deficitAmount: 0,
      coveredAmount: 0,
      uncoveredAmount: 0,
      isFullyCovered: true,
      elapsedDays,
      remainingDays,
      totalDays,
      suggestions: []
    };
  }

  const scored: ScoredCandidate[] = [];

  for (const env of envelopes) {
    if (env.id === target.id) continue;
    // Par défaut on ne prélève que sur les enveloppes variables (jamais les fixes ni l'épargne)
    if (env.pillar !== 'variable_envelope') continue;

    const availableBudget = roundCurrency(
      (env.allocatedAmount ?? 0) + (env.rolloverAmount ?? 0)
    );
    const spent = roundCurrency(env.spentOrPaidAmount ?? 0);
    const remaining = roundCurrency(availableBudget - spent);

    if (remaining <= 0) continue;

    // En tout début de cycle (< 3 jours), on évite les pics de vélocité artificiels
    // en utilisant une projection linéaire basée sur la part du cycle écoulée.
    let projectedSpend: number;
    if (elapsedDays < 3) {
      projectedSpend = availableBudget * 0.85;
    } else if (remainingDays === 0) {
      projectedSpend = spent;
    } else {
      projectedSpend = spent + (spent / elapsedDays) * remainingDays;
    }

    const safeSurplus = roundCurrency(Math.max(0, availableBudget - projectedSpend));
    const clampedSafeSurplus = Math.min(remaining, safeSurplus);

    const isFlexible = env.allocationCategory !== 'needs';
    const surplusRatio = availableBudget > 0 ? clampedSafeSurplus / availableBudget : 0;
    const remainingRatio = availableBudget > 0 ? remaining / availableBudget : 0;

    // Score de priorité : bonus flexible + ratio d'excédent sûr + ratio de reste réel
    const score = (isFlexible ? 0.35 : 0) + surplusRatio * 0.45 + remainingRatio * 0.2;

    scored.push({
      input: env,
      availableBudget,
      remaining,
      projectedSpend: roundCurrency(projectedSpend),
      safeSurplus: clampedSafeSurplus,
      score,
      isFlexible
    });
  }

  // Tri décroissant par score de priorité (avec départage stable par marge sûre puis nom)
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.safeSurplus !== a.safeSurplus) return b.safeSurplus - a.safeSurplus;
    return a.input.name.localeCompare(b.input.name);
  });

  const suggestionMap = new Map<string, RebalanceSuggestionItem>();
  let remainingDeficit = deficitAmount;

  // Passe 1 : prélèvement dans safeSurplus uniquement (sans risque de débordement)
  for (const candidate of scored) {
    if (remainingDeficit <= 0) break;
    if (candidate.safeSurplus <= 0) continue;

    const take = roundCurrency(Math.min(remainingDeficit, candidate.safeSurplus));
    if (take <= 0) continue;

    const reasonKey = candidate.isFlexible ? 'flexible_surplus' : 'projected_surplus';
    const reason = candidate.isFlexible
      ? `Enveloppe flexible avec excédent projeté de ${candidate.safeSurplus.toFixed(2)} €`
      : `Excédent projeté de ${candidate.safeSurplus.toFixed(2)} € en fin de cycle`;

    suggestionMap.set(candidate.input.id, {
      sourceEnvelopeId: candidate.input.id,
      sourceEnvelopeName: candidate.input.name,
      amount: take,
      safeSurplus: candidate.safeSurplus,
      remainingAvailable: candidate.remaining,
      tier: 'safe',
      reasonKey,
      reason
    });

    remainingDeficit = roundCurrency(remainingDeficit - take);
  }

  // Passe 2 : fallback dans le reste réel (au-delà du safeSurplus) si nécessaire
  if (remainingDeficit > 0) {
    for (const candidate of scored) {
      if (remainingDeficit <= 0) break;
      const alreadyTaken = suggestionMap.get(candidate.input.id)?.amount ?? 0;
      const extraAvailable = roundCurrency(Math.max(0, candidate.remaining - alreadyTaken));
      if (extraAvailable <= 0) continue;

      const take = roundCurrency(Math.min(remainingDeficit, extraAvailable));
      if (take <= 0) continue;

      const existing = suggestionMap.get(candidate.input.id);
      if (existing) {
        existing.amount = roundCurrency(existing.amount + take);
        existing.tier = 'watch';
        existing.reasonKey = 'tight_fallback';
        existing.reason = `Inclut un prélèvement de précaution (reste serré en fin de cycle)`;
      } else {
        suggestionMap.set(candidate.input.id, {
          sourceEnvelopeId: candidate.input.id,
          sourceEnvelopeName: candidate.input.name,
          amount: take,
          safeSurplus: candidate.safeSurplus,
          remainingAvailable: candidate.remaining,
          tier: 'watch',
          reasonKey: 'tight_fallback',
          reason: `À surveiller : reste disponible de ${candidate.remaining.toFixed(2)} €`
        });
      }

      remainingDeficit = roundCurrency(remainingDeficit - take);
    }
  }

  const suggestions = Array.from(suggestionMap.values());
  const coveredAmount = roundCurrency(
    suggestions.reduce((sum, item) => sum + item.amount, 0)
  );
  const uncoveredAmount = roundCurrency(Math.max(0, deficitAmount - coveredAmount));

  return {
    targetEnvelopeId: target.id,
    targetEnvelopeName: target.name,
    deficitAmount,
    coveredAmount,
    uncoveredAmount,
    isFullyCovered: uncoveredAmount <= 0,
    elapsedDays,
    remainingDays,
    totalDays,
    suggestions
  };
}

export async function getRebalanceSuggestionForEnvelope(params: {
  periodId: string;
  envelopeId: string;
  userId?: string;
  now?: Date;
}): Promise<RebalanceSuggestionResult> {
  const { periodId, envelopeId, userId, now } = params;

  const period: IBudgetPeriod | null = await BudgetPeriodModel.findById(periodId);
  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  await assertBudgetAccess(period.budgetId.toString(), userId);

  const envelopes = await EnvelopeModel.find({ budgetPeriodId: period._id })
    .select('_id name pillar allocatedAmount spentOrPaidAmount rolloverAmount')
    .lean();

  const mapped: RebalanceCandidateInput[] = envelopes.map((env) => ({
    id: env._id.toString(),
    name: env.name,
    pillar: env.pillar,
    allocatedAmount: env.allocatedAmount ?? 0,
    spentOrPaidAmount: env.spentOrPaidAmount ?? 0,
    rolloverAmount: env.rolloverAmount ?? 0
  }));

  const target = mapped.find((env) => env.id === envelopeId);
  if (!target) {
    throw new AppError('Enveloppe introuvable', 404);
  }

  return computeRebalanceSuggestion({
    target,
    envelopes: mapped,
    periodStart: period.startDate,
    periodEnd: period.endDate,
    now
  });
}

```

---

## `backend/src/services/remainingToLive.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { propagateEnvelopeRollover } from './periodRollover.service';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { type ISavingsGoal, SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { roundCurrency } from './zeroBasedBudget.service';

export interface RemainingToLiveInput {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedSavings: number;
  spentVariables: number;
}

/**
 * Calcule le « Reste à dépenser » global du cycle :
 * Revenus - Dépenses fixes - Épargne - Dépenses variables saisies.
 */
export function calculateRemainingToLive(input: RemainingToLiveInput): number {
  return roundCurrency(
    input.plannedIncome -
      input.plannedFixedCharges -
      input.plannedSavings -
      input.spentVariables
  );
}

/**
 * Recalcule l'intégralité des agrégats `BudgetPeriod.summary` à partir des postes en base.
 */
export async function recalculatePeriodSummary(
  periodId: string | Types.ObjectId
): Promise<IBudgetPeriod> {
  const periodObjectId =
    typeof periodId === 'string' ? new Types.ObjectId(periodId) : periodId;

  const grouped = await EnvelopeModel.aggregate<{
    _id: string;
    allocatedTotal: number;
    spentTotal: number;
  }>([
    { $match: { budgetPeriodId: periodObjectId } },
    {
      $group: {
        _id: '$pillar',
        allocatedTotal: { $sum: '$allocatedAmount' },
        spentTotal: { $sum: '$spentOrPaidAmount' }
      }
    }
  ]);

  let plannedIncome = 0;
  let plannedFixedCharges = 0;
  let plannedEnvelopes = 0;
  let plannedSavings = 0;
  let spentVariables = 0;

  for (const row of grouped) {
    switch (row._id) {
      case 'income':
        plannedIncome = row.allocatedTotal;
        break;
      case 'fixed_charge':
        plannedFixedCharges = row.allocatedTotal;
        break;
      case 'variable_envelope':
        plannedEnvelopes = row.allocatedTotal;
        spentVariables = row.spentTotal;
        break;
      case 'savings':
        plannedSavings = row.allocatedTotal;
        break;
    }
  }

  plannedIncome = roundCurrency(plannedIncome);
  plannedFixedCharges = roundCurrency(plannedFixedCharges);
  plannedEnvelopes = roundCurrency(plannedEnvelopes);
  plannedSavings = roundCurrency(plannedSavings);
  spentVariables = roundCurrency(spentVariables);

  const zbb = {
    plannedIncome,
    plannedFixedCharges,
    plannedEnvelopes,
    plannedSavings,
    spentVariables,
    remainingToAllocate: roundCurrency(
      plannedIncome - plannedFixedCharges - plannedEnvelopes - plannedSavings
    )
  };
  const remainingToLive = calculateRemainingToLive(zbb);

  const updatedPeriod = await BudgetPeriodModel.findByIdAndUpdate(
    periodId,
    {
      $set: {
        summary: {
          ...zbb,
          remainingToLive
        }
      }
    },
    { new: true }
  );

  if (!updatedPeriod) {
    throw new AppError('Période budgétaire introuvable', 404);
  }

  return updatedPeriod;
}

/**
 * Recalcule l'épargne cumulée (`currentAmount`) d'un objectif d'épargne
 * à partir de son montant initial et de toutes les allocations `savings` liées.
 */
export async function recalculateSavingsGoalCurrentAmount(
  goalId: string | Types.ObjectId
): Promise<ISavingsGoal | null> {
  const goal = await SavingsGoalModel.findById(goalId);
  if (!goal) {
    return null;
  }

  const [agg] = await EnvelopeModel.aggregate<{ totalContributions: number }>([
    {
      $match: {
        budgetId: goal.budgetId,
        pillar: 'savings',
        linkedGoalId: goal._id
      }
    },
    {
      $group: {
        _id: null,
        totalContributions: { $sum: '$allocatedAmount' }
      }
    }
  ]);

  const totalContributions = agg?.totalContributions ?? 0;
  const totalWithdrawals = (goal.withdrawals ?? []).reduce((acc, item) => acc + item.amount, 0);
  goal.currentAmount = Math.max(
    0,
    roundCurrency((goal.initialAmount ?? 0) + totalContributions - totalWithdrawals)
  );
  await goal.save();
  return goal;
}

/**
 * Recalcule `spentOrPaidAmount` d'une enveloppe à partir de ses transactions,
 * propage un éventuel rollover et synchronise un éventuel objectif d'épargne lié,
 * sans recalculer le résumé global de la période.
 */
export async function recalculateEnvelopeOnly(
  envelopeId: string | Types.ObjectId,
  periodId: string | Types.ObjectId
): Promise<{ envelope: IEnvelope; goal?: ISavingsGoal }> {
  const existingEnvelope = await EnvelopeModel.findOne({
    _id: envelopeId,
    budgetPeriodId: periodId
  });

  if (!existingEnvelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  const envObjectId =
    typeof envelopeId === 'string' ? new Types.ObjectId(envelopeId) : envelopeId;
  const periodObjectId =
    typeof periodId === 'string' ? new Types.ObjectId(periodId) : periodId;

  const [agg] = await TransactionModel.aggregate<{ rawTotal: number }>([
    {
      $match: {
        envelopeId: envObjectId,
        budgetPeriodId: periodObjectId
      }
    },
    {
      $group: {
        _id: null,
        rawTotal: {
          $sum: {
            $cond: [
              { $eq: ['$type', 'income'] },
              { $multiply: ['$amount', -1] },
              {
                $max: [
                  0,
                  { $subtract: ['$amount', { $ifNull: ['$reimbursedAmount', 0] }] }
                ]
              }
            ]
          }
        }
      }
    }
  ]);

  const rawTotal = agg?.rawTotal ?? 0;

  const roundedTotal = roundCurrency(rawTotal);
  const spentOrPaidAmount =
    existingEnvelope.pillar === 'variable_envelope'
      ? roundedTotal
      : Math.max(0, roundedTotal);
  const updateSet: { spentOrPaidAmount: number; allocatedAmount?: number } = {
    spentOrPaidAmount
  };
  if (existingEnvelope.pillar === 'savings') {
    updateSet.allocatedAmount = spentOrPaidAmount;
  }

  const envelope = await EnvelopeModel.findOneAndUpdate(
    { _id: envelopeId, budgetPeriodId: periodId },
    { $set: updateSet },
    { new: true }
  );

  if (!envelope) {
    throw new AppError('Poste budgétaire introuvable', 404);
  }

  if (envelope.pillar === 'variable_envelope') {
    await propagateEnvelopeRollover(envelope._id);
  }

  const goal = envelope.linkedGoalId
    ? await recalculateSavingsGoalCurrentAmount(envelope.linkedGoalId)
    : null;

  return { envelope, ...(goal ? { goal } : {}) };
}

/**
 * Recalcule `spentOrPaidAmount` d'une enveloppe à partir de ses transactions,
 * met à jour les agrégats de la période (`spentVariables`, `plannedSavings`, `remainingToLive`)
 * et synchronise un éventuel objectif d'épargne lié.
 */
export async function recalculateEnvelopeAndPeriod(
  envelopeId: string | Types.ObjectId,
  periodId: string | Types.ObjectId
): Promise<{ envelope: IEnvelope; period: IBudgetPeriod; goal?: ISavingsGoal }> {
  const { envelope, goal } = await recalculateEnvelopeOnly(envelopeId, periodId);
  const period = await recalculatePeriodSummary(periodId);

  return { envelope, period, ...(goal ? { goal } : {}) };
}

/**
 * Recalcule plusieurs enveloppes puis met à jour le résumé de la période une seule fois
 * (évite les recalculs N+1 lors des opérations groupées comme le fractionnement ou la suppression de groupe).
 */
export async function recalculateEnvelopesAndPeriod(
  envelopeIds: Array<string | Types.ObjectId>,
  periodId: string | Types.ObjectId
): Promise<{ envelopes: IEnvelope[]; period: IBudgetPeriod }> {
  const envelopes: IEnvelope[] = [];
  for (const envId of envelopeIds) {
    const { envelope } = await recalculateEnvelopeOnly(envId, periodId);
    envelopes.push(envelope);
  }

  const period = await recalculatePeriodSummary(periodId);
  return { envelopes, period };
}

```

---

## `backend/src/services/resilience.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type RunwayTier = 'critical' | 'fragile' | 'solid' | 'serene';
export type PurchaseVerdict = 'ok' | 'tight' | 'risk';

export interface RunwayResult {
  liquidSavings: number;
  monthlyMinimalCost: number;
  runwayMonths: number;
  tier: RunwayTier;
  nextTargetMonths: number | null;
  amountToNextTarget: number;
}

export interface SafePurchaseResult {
  safeMargin: number;
  flexibleRemaining: number;
  remainingFixed: number;
  remainingVariableProjected: number;
  expectedReimbursementsBeforeEnd: number;
  checkAmount: number | null;
  verdict: PurchaseVerdict;
  projectedRemainingAfterPurchase: number;
  reason: string;
}

export interface ResilienceMetricsResult {
  runway: RunwayResult;
  safePurchase: SafePurchaseResult;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 1. Calcul pur du Runway (« Mois de survie »).
 */
export function computeRunway(params: {
  liquidSavings: number;
  monthlyFixed: number;
  essentialVariablesMonthly: number;
}): RunwayResult {
  const liquidSavings = roundCurrency(Math.max(0, params.liquidSavings));
  const monthlyMinimalCost = roundCurrency(
    Math.max(0, params.monthlyFixed) + Math.max(0, params.essentialVariablesMonthly)
  );

  if (monthlyMinimalCost <= 0) {
    return {
      liquidSavings,
      monthlyMinimalCost: 0,
      runwayMonths: 0,
      tier: liquidSavings > 0 ? 'serene' : 'critical',
      nextTargetMonths: null,
      amountToNextTarget: 0
    };
  }

  const runwayMonths = Math.round((liquidSavings / monthlyMinimalCost) * 10) / 10;

  let tier: RunwayTier;
  let nextTargetMonths: number | null;

  if (runwayMonths < 1) {
    tier = 'critical';
    nextTargetMonths = 1;
  } else if (runwayMonths < 3) {
    tier = 'fragile';
    nextTargetMonths = 3;
  } else if (runwayMonths < 6) {
    tier = 'solid';
    nextTargetMonths = 6;
  } else {
    tier = 'serene';
    nextTargetMonths = null;
  }

  const amountToNextTarget =
    nextTargetMonths !== null
      ? roundCurrency(Math.max(0, nextTargetMonths * monthlyMinimalCost - liquidSavings))
      : 0;

  return {
    liquidSavings,
    monthlyMinimalCost,
    runwayMonths,
    tier,
    nextTargetMonths,
    amountToNextTarget
  };
}

/**
 * 2. Calcul pur de la capacité d'achat en temps réel avant fin de cycle.
 */
export function computeSafePurchaseCapacity(params: {
  currentBalance: number;
  remainingFixed: number;
  remainingVariableProjected: number;
  expectedReimbursementsBeforeEnd: number;
  flexibleRemaining: number;
  amount?: number;
}): SafePurchaseResult {
  const remainingFixed = roundCurrency(Math.max(0, params.remainingFixed));
  const remainingVariableProjected = roundCurrency(Math.max(0, params.remainingVariableProjected));
  const expectedReimbursementsBeforeEnd = roundCurrency(
    Math.max(0, params.expectedReimbursementsBeforeEnd)
  );
  const flexibleRemaining = roundCurrency(Math.max(0, params.flexibleRemaining));

  const safeMargin = roundCurrency(
    params.currentBalance -
      remainingFixed -
      remainingVariableProjected +
      expectedReimbursementsBeforeEnd
  );

  const checkAmount =
    typeof params.amount === 'number' && Number.isFinite(params.amount) && params.amount > 0
      ? roundCurrency(params.amount)
      : null;

  if (checkAmount === null) {
    const verdict: PurchaseVerdict =
      safeMargin > 0 ? 'ok' : safeMargin + flexibleRemaining > 0 ? 'tight' : 'risk';
    return {
      safeMargin,
      flexibleRemaining,
      remainingFixed,
      remainingVariableProjected,
      expectedReimbursementsBeforeEnd,
      checkAmount: null,
      verdict,
      projectedRemainingAfterPurchase: safeMargin,
      reason:
        safeMargin > 0
          ? `Marge sûre disponible : ${safeMargin.toFixed(2)} €`
          : `Marge tendue avant la fin du cycle`
    };
  }

  const projectedRemainingAfterPurchase = roundCurrency(safeMargin - checkAmount);
  let verdict: PurchaseVerdict;
  let reason: string;

  if (checkAmount <= safeMargin) {
    verdict = 'ok';
    reason = `Confortable : il vous resterait ${projectedRemainingAfterPurchase.toFixed(2)} € de marge`;
  } else if (checkAmount <= safeMargin + flexibleRemaining) {
    verdict = 'tight';
    reason = `Possible mais tendu : nécessite de réduire une enveloppe flexible`;
  } else {
    verdict = 'risk';
    const deficit = roundCurrency(checkAmount - (safeMargin + flexibleRemaining));
    reason = `Risque de découvert estimé de ${deficit.toFixed(2)} € avant fin de cycle`;
  }

  return {
    safeMargin,
    flexibleRemaining,
    remainingFixed,
    remainingVariableProjected,
    expectedReimbursementsBeforeEnd,
    checkAmount,
    verdict,
    projectedRemainingAfterPurchase,
    reason
  };
}

export async function getResilienceMetricsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
  checkAmount?: number;
  now?: Date;
}): Promise<ResilienceMetricsResult> {
  const { budgetId, periodId, userId, checkAmount, now = new Date() } = params;
  await assertBudgetAccess(budgetId, userId);

  const budgetObjId = new Types.ObjectId(budgetId);
  const period = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: budgetObjId
  })
    .select('_id startDate endDate summary')
    .lean();

  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  const [envelopes, goals, pendingReimbursements] = await Promise.all([
    EnvelopeModel.find({ budgetPeriodId: period._id })
      .select('pillar allocatedAmount spentOrPaidAmount isPaid')
      .lean(),
    SavingsGoalModel.find({ budgetId: budgetObjId })
      .select('currentAmount')
      .lean(),
    TransactionModel.find({
      budgetId: budgetObjId,
      reimbursementStatus: { $in: ['expected', 'partial'] }
    })
      .select('amount reimbursedAmount reimbursementExpectedAmount date')
      .lean()
  ]);

  let monthlyFixed = 0;
  let remainingFixed = 0;
  let totalVariableAllocated = 0;
  let totalVariableSpent = 0;
  let flexibleRemaining = 0;

  for (const env of envelopes) {
    if (env.pillar === 'fixed_charge') {
      monthlyFixed += env.allocatedAmount ?? 0;
      if (!env.isPaid) {
        remainingFixed += env.allocatedAmount ?? 0;
      }
    } else if (env.pillar === 'variable_envelope') {
      const alloc = env.allocatedAmount ?? 0;
      const spent = env.spentOrPaidAmount ?? 0;
      totalVariableAllocated += alloc;
      totalVariableSpent += spent;
      flexibleRemaining += Math.max(0, alloc - spent);
    }
  }

  const liquidSavings = goals.reduce((sum, g) => sum + (g.currentAmount ?? 0), 0);
  // Estimation prudente : 50 % des variables allouées considérées comme essentielles
  const essentialVariablesMonthly = roundCurrency(totalVariableAllocated * 0.5);

  const startMs = new Date(period.startDate).getTime();
  const endMs = new Date(period.endDate).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const elapsedDays = Math.max(1, Math.min(totalDays, Math.floor((now.getTime() - startMs) / DAY_MS) + 1));
  const remainingDays = Math.max(0, totalDays - elapsedDays);

  const remainingVariableProjected =
    elapsedDays >= 3 && remainingDays > 0
      ? roundCurrency((totalVariableSpent / elapsedDays) * remainingDays)
      : roundCurrency(Math.max(0, totalVariableAllocated - totalVariableSpent));

  // On ne compte que les remboursements attendus sur la période courante (date <= endDate)
  let expectedReimbursementsBeforeEnd = 0;
  for (const tx of pendingReimbursements) {
    const txTime = new Date(tx.date).getTime();
    if (txTime <= endMs) {
      const expected = tx.reimbursementExpectedAmount ?? tx.amount;
      const pending = Math.max(0, expected - (tx.reimbursedAmount ?? 0));
      expectedReimbursementsBeforeEnd += pending;
    }
  }

  const currentBalance = period.summary?.remainingToLive ?? 0;

  return {
    runway: computeRunway({
      liquidSavings,
      monthlyFixed,
      essentialVariablesMonthly
    }),
    safePurchase: computeSafePurchaseCapacity({
      currentBalance,
      remainingFixed,
      remainingVariableProjected,
      expectedReimbursementsBeforeEnd,
      flexibleRemaining,
      amount: checkAmount
    })
  };
}

```

---

## `backend/src/services/search.service.ts`

```ts
import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';

export type GlobalSearchFilterType =
  | 'all'
  | 'variable_expense'
  | 'fixed_charge'
  | 'income'
  | 'notes';

export interface GlobalSearchItem {
  id: string;
  kind: 'transaction' | 'fixed_charge' | 'income';
  title: string;
  notes?: string;
  tags?: string[];
  amount: number;
  date: string;
  periodId: string;
  month: number;
  year: number;
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  memberId?: string;
}

export interface SearchBudgetInput {
  budgetId: string;
  query: string;
  tag?: string;
  dateFrom?: string;
  dateTo?: string;
  minAmount?: number;
  maxAmount?: number;
  type?: GlobalSearchFilterType;
  limit?: number;
}

export interface SearchBudgetSummary {
  count: number;
  totalAmount: number;
  expensesTotal: number;
  incomesTotal: number;
}

export interface SearchBudgetResult {
  items: GlobalSearchItem[];
  totalCount: number;
  summary: SearchBudgetSummary;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseNumericQuery(raw: string): number | null {
  const normalized = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) {
    return null;
  }
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export async function searchBudgetItems({
  budgetId,
  query,
  tag,
  dateFrom,
  dateTo,
  minAmount,
  maxAmount,
  type = 'all',
  limit = 30
}: SearchBudgetInput): Promise<SearchBudgetResult> {
  const trimmed = query.trim();
  const normalizedTag = tag
    ? tag.replace(/^#+/, '').trim().toLowerCase()
    : trimmed.startsWith('#')
      ? trimmed.slice(1).trim().toLowerCase()
      : '';
  const safeLimit = Math.min(Math.max(limit, 1), 50);

  const hasRangeFilter = Boolean(
    dateFrom || dateTo || minAmount !== undefined || maxAmount !== undefined
  );

  if (!trimmed && !normalizedTag && !hasRangeFilter && type !== 'notes') {
    return {
      items: [],
      totalCount: 0,
      summary: { count: 0, totalAmount: 0, expensesTotal: 0, incomesTotal: 0 }
    };
  }

  const budgetObjectId = new Types.ObjectId(budgetId);
  const textQuery = trimmed.startsWith('#') ? '' : trimmed;
  const numericTarget = textQuery ? parseNumericQuery(textQuery) : null;
  const regex = textQuery ? new RegExp(escapeRegExp(textQuery), 'i') : null;

  const includeTransactions = type === 'all' || type === 'variable_expense' || type === 'notes';
  const includeEnvelopes =
    !normalizedTag && (type === 'all' || type === 'fixed_charge' || type === 'income');

  const transactionFilter: Record<string, unknown> = { budgetId: budgetObjectId };
  if (normalizedTag) {
    transactionFilter.tags = normalizedTag;
  }
  if (type === 'notes') {
    transactionFilter.notes = { $exists: true, $ne: '' };
  }
  if (regex) {
    const orClauses: Record<string, unknown>[] =
      type === 'notes'
        ? [{ notes: regex }]
        : [{ label: regex }, { notes: regex }, { tags: regex }];

    if (numericTarget !== null && type !== 'notes') {
      orClauses.push({
        amount: { $gte: numericTarget - 0.01, $lte: numericTarget + 0.01 }
      });
    }
    transactionFilter.$or = orClauses;
  }

  const envelopePillars =
    type === 'fixed_charge'
      ? ['fixed_charge']
      : type === 'income'
        ? ['income']
        : ['fixed_charge', 'income'];

  const envelopeFilter: Record<string, unknown> = {
    budgetId: budgetObjectId,
    pillar: { $in: envelopePillars }
  };
  if (regex) {
    const orClauses: Record<string, unknown>[] = [{ name: regex }];
    if (numericTarget !== null) {
      orClauses.push({
        allocatedAmount: { $gte: numericTarget - 0.01, $lte: numericTarget + 0.01 }
      });
    }
    envelopeFilter.$or = orClauses;
  }

  const [transactions, matchedEnvelopes] = await Promise.all([
    includeTransactions
      ? TransactionModel.find(transactionFilter).sort({ date: -1 }).limit(safeLimit).lean()
      : Promise.resolve([]),
    includeEnvelopes
      ? EnvelopeModel.find(envelopeFilter).sort({ date: -1 }).limit(safeLimit).lean()
      : Promise.resolve([])
  ]);

  const periodIds = new Set<string>();
  const txEnvelopeIds = new Set<string>();

  for (const tx of transactions) {
    periodIds.add(tx.budgetPeriodId.toString());
    txEnvelopeIds.add(tx.envelopeId.toString());
  }
  for (const env of matchedEnvelopes) {
    periodIds.add(env.budgetPeriodId.toString());
  }

  const [periods, txEnvelopes] = await Promise.all([
    periodIds.size > 0
      ? BudgetPeriodModel.find({
          _id: { $in: Array.from(periodIds).map((id) => new Types.ObjectId(id)) }
        }).lean()
      : Promise.resolve([]),
    txEnvelopeIds.size > 0
      ? EnvelopeModel.find({
          _id: { $in: Array.from(txEnvelopeIds).map((id) => new Types.ObjectId(id)) }
        }).lean()
      : Promise.resolve([])
  ]);

  const periodMap = new Map(periods.map((p) => [p._id.toString(), p]));
  const envelopeMap = new Map(txEnvelopes.map((e) => [e._id.toString(), e]));

  const results: GlobalSearchItem[] = [];

  for (const tx of transactions) {
    const period = periodMap.get(tx.budgetPeriodId.toString());
    const envelope = envelopeMap.get(tx.envelopeId.toString());
    if (!period) continue;

    results.push({
      id: tx._id.toString(),
      kind: 'transaction',
      title: tx.label,
      ...(tx.notes ? { notes: tx.notes } : {}),
      ...(tx.tags && tx.tags.length > 0 ? { tags: tx.tags } : {}),
      amount: tx.amount,
      date: tx.date.toISOString(),
      periodId: period._id.toString(),
      month: period.month,
      year: period.year,
      envelopeId: tx.envelopeId.toString(),
      envelopeName: envelope?.name ?? 'Enveloppe',
      envelopeIcon: envelope?.icon ?? '📦',
      envelopeColor: envelope?.color ?? '#3B82F6',
      ...(tx.paidByUserId ? { memberId: tx.paidByUserId.toString() } : {})
    });
  }

  for (const env of matchedEnvelopes) {
    const period = periodMap.get(env.budgetPeriodId.toString());
    if (!period) continue;

    results.push({
      id: env._id.toString(),
      kind: env.pillar === 'income' ? 'income' : 'fixed_charge',
      title: env.name,
      amount: env.allocatedAmount,
      date: env.date.toISOString(),
      periodId: period._id.toString(),
      month: period.month,
      year: period.year,
      envelopeId: env._id.toString(),
      envelopeName: env.name,
      envelopeIcon: env.icon,
      envelopeColor: env.color,
      ...(env.memberId ? { memberId: env.memberId.toString() } : {})
    });
  }

  const fromTs = dateFrom ? new Date(`${dateFrom.slice(0, 10)}T00:00:00.000Z`).getTime() : null;
  const toTs = dateTo ? new Date(`${dateTo.slice(0, 10)}T23:59:59.999Z`).getTime() : null;

  const filteredResults = results.filter((item) => {
    const ts = new Date(item.date).getTime();
    if (fromTs !== null && Number.isFinite(fromTs) && ts < fromTs) return false;
    if (toTs !== null && Number.isFinite(toTs) && ts > toTs) return false;
    if (minAmount !== undefined && item.amount < minAmount) return false;
    if (maxAmount !== undefined && item.amount > maxAmount) return false;
    return true;
  });

  filteredResults.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  let expensesTotal = 0;
  let incomesTotal = 0;
  for (const item of filteredResults) {
    if (item.kind === 'income') {
      incomesTotal += item.amount;
    } else {
      expensesTotal += item.amount;
    }
  }
  const totalAmount = Math.round((expensesTotal + incomesTotal) * 100) / 100;
  expensesTotal = Math.round(expensesTotal * 100) / 100;
  incomesTotal = Math.round(incomesTotal * 100) / 100;

  const sliced = filteredResults.slice(0, safeLimit);
  return {
    items: sliced,
    totalCount: sliced.length,
    summary: {
      count: filteredResults.length,
      totalAmount,
      expensesTotal,
      incomesTotal
    }
  };
}

```

---

## `backend/src/services/serenityScore.service.ts`

```ts
import { AssetAccountModel } from '../models/AssetAccount.model';
import {
  DEFAULT_ALLOCATION_TARGET,
  type IAllocationTarget,
  type IBudget
} from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import type { AgeOfMoneyResult } from './ageOfMoney.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type SerenityLevelKey = 'serein' | 'solide' | 'en_construction' | 'nouveau_depart';

export interface SerenityPillar {
  key: 'zero_based' | 'envelopes' | 'allocation' | 'savings' | 'runway';
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface SerenityTip {
  pillarKey: SerenityPillar['key'];
  message: string;
  potentialGain: number;
  actionTab?: 'envelopes' | 'savings' | 'expenses' | 'budget';
}

export interface SerenityHistoryPoint {
  periodId: string;
  month: number;
  year: number;
  label: string;
  score: number;
}

export interface SerenityAllocationComparison {
  target: IAllocationTarget;
  actual: {
    fixedPct: number;
    variablePct: number;
    savingsPct: number;
  };
}

export interface SerenityScoreResult {
  status: 'ready' | 'insufficient_data';
  score: number | null;
  level: SerenityLevelKey | null;
  levelLabel: string;
  levelDescription: string;
  deltaFromPreviousMonth: number | null;
  pillars: SerenityPillar[];
  tips: SerenityTip[];
  allocationComparison: SerenityAllocationComparison;
  history: SerenityHistoryPoint[];
}

export interface ComputeSerenityScoreInput {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  spentVariables: number;
  plannedSavings: number;
  remainingToAllocate: number;
  variableEnvelopes: Array<{
    name: string;
    allocatedAmount: number;
    spentOrPaidAmount: number;
  }>;
  allocationTarget?: IAllocationTarget;
  emergencyFundAmount: number;
  ageOfMoney?: Pick<AgeOfMoneyResult, 'ageDays' | 'status' | 'sampleSize' | 'minSamples'>;
}

const MONTH_SHORT_FR = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.'
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundPct(value: number): number {
  return Math.round((value + Number.EPSILON) * 10) / 10;
}

function resolveLevel(score: number): {
  key: SerenityLevelKey;
  label: string;
  description: string;
} {
  if (score >= 80) {
    return {
      key: 'serein',
      label: 'Serein',
      description: 'Votre budget est équilibré et votre matelas vous protège.'
    };
  }
  if (score >= 60) {
    return {
      key: 'solide',
      label: 'Solide',
      description: 'De très bonnes bases, encore 1 ou 2 ajustements pour être totalement serein.'
    };
  }
  if (score >= 40) {
    return {
      key: 'en_construction',
      label: 'En construction',
      description: 'Vous reprenez le contrôle, chaque mois compte.'
    };
  }
  return {
    key: 'nouveau_depart',
    label: 'Nouveau départ',
    description: 'Commençons par une première étape simple pour stabiliser votre mois.'
  };
}

/**
 * Fonction pure calculant l'Indice de Sérénité Budgétaire (0–100) sur 5 piliers transparents,
 * sans jamais pénaliser un nouvel utilisateur (re-pondération si Âge de l'argent indisponible).
 */
export function computeSerenityScore(input: ComputeSerenityScoreInput): Omit<
  SerenityScoreResult,
  'deltaFromPreviousMonth' | 'history'
> {
  const target: IAllocationTarget = input.allocationTarget
    ? {
        preset: input.allocationTarget.preset ?? 'classic',
        fixedPct: input.allocationTarget.fixedPct ?? 50,
        variablePct: input.allocationTarget.variablePct ?? 30,
        savingsPct: input.allocationTarget.savingsPct ?? 20
      }
    : { ...DEFAULT_ALLOCATION_TARGET };

  if (input.plannedIncome <= 0) {
    return {
      status: 'insufficient_data',
      score: null,
      level: null,
      levelLabel: 'En attente de revenus',
      levelDescription: 'Ajoutez vos revenus du mois pour calculer votre indice de sérénité.',
      pillars: [],
      tips: [
        {
          pillarKey: 'zero_based',
          message: 'Ajoutez vos revenus du mois pour démarrer votre suivi de sérénité.',
          potentialGain: 20
        }
      ],
      allocationComparison: {
        target,
        actual: { fixedPct: 0, variablePct: 0, savingsPct: 0 }
      }
    };
  }

  const income = input.plannedIncome;
  const actualFixedPct = roundPct((input.plannedFixedCharges / income) * 100);
  const actualVariablePct = roundPct(
    (Math.max(input.plannedEnvelopes, input.spentVariables) / income) * 100
  );
  const actualSavingsPct = roundPct((input.plannedSavings / income) * 100);

  const tipsCandidates: SerenityTip[] = [];

  // 1. Équilibre Base Zéro (20 pts)
  const absRemaining = Math.abs(input.remainingToAllocate);
  const remainingRatio = absRemaining / income;
  let zeroBasedScore = 0;
  let zeroBasedDetail = 'Budget non encore réparti';
  if (absRemaining < 0.01) {
    zeroBasedScore = 20;
    zeroBasedDetail = 'Équilibré à 0,00 €';
  } else if (remainingRatio < 0.05) {
    zeroBasedScore = 12;
    zeroBasedDetail = `${roundCurrency(absRemaining)} € d'écart (< 5 %)`;
  } else if (
    input.plannedFixedCharges + input.plannedEnvelopes + input.plannedSavings >
    0
  ) {
    zeroBasedScore = 5;
    zeroBasedDetail = `${roundCurrency(absRemaining)} € restant à répartir`;
  }
  if (zeroBasedScore < 20) {
    const actionLabel =
      input.remainingToAllocate > 0
        ? `Répartissez les ${roundCurrency(input.remainingToAllocate)} € restants pour atteindre 0 €`
        : `Ajustez votre budget de ${roundCurrency(absRemaining)} € pour revenir à 0 €`;
    tipsCandidates.push({
      pillarKey: 'zero_based',
      message: `${actionLabel} (+${20 - zeroBasedScore} pts)`,
      potentialGain: 20 - zeroBasedScore,
      actionTab: 'envelopes'
    });
  }

  // 2. Maîtrise des enveloppes (20 pts)
  const activeEnvelopes = input.variableEnvelopes.filter(
    (env) => env.allocatedAmount > 0 || env.spentOrPaidAmount > 0
  );
  const overspentEnvelopes = activeEnvelopes.filter(
    (env) => env.spentOrPaidAmount > env.allocatedAmount + 0.009
  );
  let envelopesScore = 20;
  let envelopesDetail = 'Aucune enveloppe dépassée';
  if (activeEnvelopes.length > 0) {
    const healthyCount = activeEnvelopes.length - overspentEnvelopes.length;
    envelopesScore = Math.round((healthyCount / activeEnvelopes.length) * 20);
    envelopesDetail =
      overspentEnvelopes.length === 0
        ? `${healthyCount}/${activeEnvelopes.length} enveloppes maîtrisées`
        : `${overspentEnvelopes.length} enveloppe${overspentEnvelopes.length > 1 ? 's' : ''} dépassée${overspentEnvelopes.length > 1 ? 's' : ''}`;
  }
  if (envelopesScore < 20 && overspentEnvelopes.length > 0) {
    const worst = [...overspentEnvelopes].sort(
      (a, b) =>
        b.spentOrPaidAmount - b.allocatedAmount - (a.spentOrPaidAmount - a.allocatedAmount)
    )[0];
    const overrun = roundCurrency(worst.spentOrPaidAmount - worst.allocatedAmount);
    tipsCandidates.push({
      pillarKey: 'envelopes',
      message: `L'enveloppe ${worst.name} dépasse de ${overrun} € : rééquilibrez depuis une autre enveloppe (+${20 - envelopesScore} pts)`,
      potentialGain: 20 - envelopesScore,
      actionTab: 'envelopes'
    });
  }

  // 3. Répartition vs Ma Cible (20 pts) — tolérance douce de ±5 pts sur chaque catégorie
  const fixedDiff = Math.max(0, Math.abs(actualFixedPct - target.fixedPct) - 5);
  const variableDiff = Math.max(0, Math.abs(actualVariablePct - target.variablePct) - 5);
  const savingsDiff = Math.max(0, target.savingsPct - actualSavingsPct - 5);
  const totalDeviation = fixedDiff + variableDiff + savingsDiff;
  const allocationScore = Math.round(clamp(20 - totalDeviation * 0.5, 0, 20));
  const allocationDetail =
    totalDeviation === 0
      ? `Aligné avec votre cible ${target.fixedPct}/${target.variablePct}/${target.savingsPct}`
      : `Écart modéré vs cible ${target.fixedPct}/${target.variablePct}/${target.savingsPct}`;
  if (allocationScore < 18) {
    tipsCandidates.push({
      pillarKey: 'allocation',
      message: `Ajustez votre répartition ou votre cible (${target.fixedPct}/${target.variablePct}/${target.savingsPct}) selon votre situation (+${20 - allocationScore} pts)`,
      potentialGain: 20 - allocationScore,
      actionTab: 'budget'
    });
  }

  // 4. Effort d'épargne (20 pts)
  const targetSavingsPct = Math.max(5, target.savingsPct);
  let savingsScore = 0;
  let savingsDetail = 'Aucune épargne prévue ce mois-ci';
  if (actualSavingsPct >= targetSavingsPct) {
    savingsScore = 20;
    savingsDetail = `${actualSavingsPct} % épargnés (cible ${target.savingsPct} % atteinte)`;
  } else if (actualSavingsPct > 0) {
    savingsScore = Math.max(4, Math.round((actualSavingsPct / targetSavingsPct) * 20));
    savingsDetail = `${actualSavingsPct} % épargnés (cible ${target.savingsPct} %)`;
  }
  if (savingsScore < 20) {
    const missingSavings = Math.max(
      1,
      roundCurrency((targetSavingsPct / 100) * income - input.plannedSavings)
    );
    tipsCandidates.push({
      pillarKey: 'savings',
      message: `Ajoutez ${missingSavings} € d'épargne ce mois-ci pour atteindre votre cible de ${targetSavingsPct} % (+${20 - savingsScore} pts)`,
      potentialGain: 20 - savingsScore,
      actionTab: 'savings'
    });
  }

  // 5. Matelas de sécurité & Âge de l'argent (20 pts, ou 10 pts re-pondérés si FIFO non prêt)
  const monthlyEssential =
    input.plannedFixedCharges > 0 ? input.plannedFixedCharges : income * 0.5;
  const runwayMonths =
    monthlyEssential > 0 ? Math.max(0, input.emergencyFundAmount / monthlyEssential) : 0;
  const runwaySubScore = Math.round(clamp((runwayMonths / 3) * 10, 0, 10));

  const hasAgeOfMoney =
    input.ageOfMoney !== undefined &&
    input.ageOfMoney.ageDays !== null &&
    input.ageOfMoney.sampleSize >= input.ageOfMoney.minSamples;

  let runwayScore: number;
  let runwayMaxScore: number;
  let runwayDetail: string;

  if (hasAgeOfMoney && input.ageOfMoney && input.ageOfMoney.ageDays !== null) {
    const ageSubScore = Math.round(clamp((input.ageOfMoney.ageDays / 30) * 10, 0, 10));
    runwayScore = runwaySubScore + ageSubScore;
    runwayMaxScore = 20;
    runwayDetail = `${roundPct(runwayMonths)} mois de matelas · ${input.ageOfMoney.ageDays} j d'âge`;
  } else {
    runwayScore = runwaySubScore;
    runwayMaxScore = 10;
    runwayDetail = `${roundPct(runwayMonths)} mois de matelas (objectif 3 mois)`;
  }

  if (runwaySubScore < 10) {
    tipsCandidates.push({
      pillarKey: 'runway',
      message: `Renforcez votre matelas de sécurité vers 3 mois de charges fixes (+${10 - runwaySubScore} pts)`,
      potentialGain: 10 - runwaySubScore,
      actionTab: 'savings'
    });
  }

  const pillars: SerenityPillar[] = [
    {
      key: 'zero_based',
      label: 'Équilibre Base Zéro',
      score: zeroBasedScore,
      maxScore: 20,
      detail: zeroBasedDetail
    },
    {
      key: 'envelopes',
      label: 'Maîtrise des enveloppes',
      score: envelopesScore,
      maxScore: 20,
      detail: envelopesDetail
    },
    {
      key: 'allocation',
      label: 'Répartition vs Ma Cible',
      score: allocationScore,
      maxScore: 20,
      detail: allocationDetail
    },
    {
      key: 'savings',
      label: "Effort d'épargne",
      score: savingsScore,
      maxScore: 20,
      detail: savingsDetail
    },
    {
      key: 'runway',
      label: hasAgeOfMoney ? "Matelas & Âge de l'argent" : 'Matelas de sécurité',
      score: runwayScore,
      maxScore: runwayMaxScore,
      detail: runwayDetail
    }
  ];

  const rawTotal = pillars.reduce((sum, p) => sum + p.score, 0);
  const rawMax = pillars.reduce((sum, p) => sum + p.maxScore, 0);
  const normalizedScore = rawMax > 0 ? Math.round((rawTotal / rawMax) * 100) : 0;
  const levelInfo = resolveLevel(normalizedScore);

  const tips = tipsCandidates
    .sort((a, b) => b.potentialGain - a.potentialGain)
    .slice(0, 2);

  return {
    status: 'ready',
    score: normalizedScore,
    level: levelInfo.key,
    levelLabel: levelInfo.label,
    levelDescription: levelInfo.description,
    pillars,
    tips,
    allocationComparison: {
      target,
      actual: {
        fixedPct: actualFixedPct,
        variablePct: actualVariablePct,
        savingsPct: actualSavingsPct
      }
    }
  };
}

/**
 * Calcule le montant du matelas de sécurité liquide d'un budget en évitant le double comptage
 * entre comptes patrimoniaux `cash` et objectifs d'épargne liés.
 */
async function getBudgetEmergencyFundAmount(budgetId: IBudget['_id']): Promise<number> {
  const [cashAccounts, goals] = await Promise.all([
    AssetAccountModel.find({ budgetId, category: 'cash' }).select('_id currentBalance').lean(),
    SavingsGoalModel.find({ budgetId }).select('currentAmount assetAccountId').lean()
  ]);

  const cashAccountIds = new Set(cashAccounts.map((acc) => acc._id.toString()));
  const liquidAssetsTotal = cashAccounts.reduce(
    (sum, acc) => sum + Math.max(0, acc.currentBalance ?? 0),
    0
  );
  const unlinkedGoalsTotal = goals.reduce((sum, goal) => {
    if (goal.assetAccountId && cashAccountIds.has(goal.assetAccountId.toString())) {
      return sum;
    }
    return sum + Math.max(0, goal.currentAmount ?? 0);
  }, 0);

  return roundCurrency(liquidAssetsTotal + unlinkedGoalsTotal);
}

/**
 * Calcule l'Indice de Sérénité complet d'une période budgétaire avec historique sur 6 mois
 * et delta par rapport au mois précédent.
 */
export async function computeBudgetSerenityScore(
  budget: IBudget,
  period: IBudgetPeriod,
  envelopes: IEnvelope[],
  ageOfMoney?: AgeOfMoneyResult
): Promise<SerenityScoreResult> {
  const emergencyFundAmount = await getBudgetEmergencyFundAmount(budget._id);
  const allocationTarget = budget.allocationTarget ?? DEFAULT_ALLOCATION_TARGET;

  const currentResult = computeSerenityScore({
    plannedIncome: period.summary.plannedIncome,
    plannedFixedCharges: period.summary.plannedFixedCharges,
    plannedEnvelopes: period.summary.plannedEnvelopes,
    spentVariables: period.summary.spentVariables,
    plannedSavings: period.summary.plannedSavings,
    remainingToAllocate: period.summary.remainingToAllocate,
    variableEnvelopes: envelopes
      .filter((env) => env.pillar === 'variable_envelope')
      .map((env) => ({
        name: env.name,
        allocatedAmount: env.allocatedAmount,
        spentOrPaidAmount: env.spentOrPaidAmount
      })),
    allocationTarget,
    emergencyFundAmount,
    ageOfMoney
  });

  // Récupération des 6 dernières périodes jusqu'à la période active incluse
  const recentPeriods = await BudgetPeriodModel.find({
    budgetId: budget._id,
    $or: [
      { year: { $lt: period.year } },
      { year: period.year, month: { $lte: period.month } }
    ]
  })
    .sort({ year: -1, month: -1 })
    .limit(6)
    .lean();

  const orderedPeriods = [...recentPeriods].reverse();
  const otherPeriodIds = orderedPeriods
    .filter((p) => p._id.toString() !== period._id.toString())
    .map((p) => p._id);

  const otherEnvelopes =
    otherPeriodIds.length > 0
      ? await EnvelopeModel.find({
          budgetPeriodId: { $in: otherPeriodIds },
          pillar: 'variable_envelope'
        })
          .select('budgetPeriodId name allocatedAmount spentOrPaidAmount')
          .lean()
      : [];

  const envelopesByPeriodId = new Map<
    string,
    Array<{ name: string; allocatedAmount: number; spentOrPaidAmount: number }>
  >();
  for (const env of otherEnvelopes) {
    const pid = env.budgetPeriodId.toString();
    const list = envelopesByPeriodId.get(pid) ?? [];
    list.push({
      name: env.name,
      allocatedAmount: env.allocatedAmount,
      spentOrPaidAmount: env.spentOrPaidAmount
    });
    envelopesByPeriodId.set(pid, list);
  }

  const history: SerenityHistoryPoint[] = [];
  for (const p of orderedPeriods) {
    const pid = p._id.toString();
    const label = `${MONTH_SHORT_FR[(p.month - 1) % 12] ?? ''} ${String(p.year).slice(-2)}`;
    if (pid === period._id.toString()) {
      if (currentResult.score !== null) {
        history.push({
          periodId: pid,
          month: p.month,
          year: p.year,
          label,
          score: currentResult.score
        });
      }
      continue;
    }

    const pastScore = computeSerenityScore({
      plannedIncome: p.summary.plannedIncome,
      plannedFixedCharges: p.summary.plannedFixedCharges,
      plannedEnvelopes: p.summary.plannedEnvelopes,
      spentVariables: p.summary.spentVariables,
      plannedSavings: p.summary.plannedSavings,
      remainingToAllocate: p.summary.remainingToAllocate,
      variableEnvelopes: envelopesByPeriodId.get(pid) ?? [],
      allocationTarget,
      emergencyFundAmount,
      ageOfMoney
    });
    if (pastScore.score !== null) {
      history.push({
        periodId: pid,
        month: p.month,
        year: p.year,
        label,
        score: pastScore.score
      });
    }
  }

  let deltaFromPreviousMonth: number | null = null;
  if (currentResult.score !== null && history.length >= 2) {
    const last = history[history.length - 1];
    const prev = history[history.length - 2];
    if (last.periodId === period._id.toString()) {
      deltaFromPreviousMonth = last.score - prev.score;
    }
  }

  return {
    ...currentResult,
    deltaFromPreviousMonth,
    history
  };
}

```

---

## `backend/src/services/silentDrift.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { normalizeLabel } from './smartCategorizer.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface DriftTransactionInput {
  id: string;
  label: string;
  amount: number;
  reimbursedAmount?: number;
  date: Date;
  envelopeId: string;
  envelopeName: string;
}

export interface FixedChargeHistoryPoint {
  periodId: string;
  endDate: Date;
  envelopeId: string;
  name: string;
  amount: number;
  isSubscription?: boolean;
}

export interface LatteEffectCluster {
  clusterKey: string;
  displayLabel: string;
  count: number;
  averageAmount: number;
  totalAmount: number;
  projectedAnnual: number;
  sampleLabels: string[];
}

export interface FixedChargePriceDrift {
  envelopeId: string;
  name: string;
  baselineAmount: number;
  currentAmount: number;
  delta: number;
  deltaPercent: number;
  consecutiveCycles: number;
  annualImpact: number;
  severity: 'medium' | 'high';
}

export interface ContextualOutlier {
  transactionId: string;
  label: string;
  amount: number;
  envelopeId: string;
  envelopeName: string;
  context: 'weekday' | 'weekend';
  typicalRange: { q1: number; q3: number };
  ratioToMedian: number;
  reason: string;
}

export interface SilentDriftsResult {
  latteClusters: LatteEffectCluster[];
  priceDrifts: FixedChargePriceDrift[];
  contextualOutliers: ContextualOutlier[];
}

function netExpenseAmount(tx: Pick<DriftTransactionInput, 'amount' | 'reimbursedAmount'>): number {
  return roundCurrency(Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)));
}

function getDayContext(date: Date): 'weekday' | 'weekend' {
  const day = date.getUTCDay();
  return day === 0 || day === 6 ? 'weekend' : 'weekday';
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

/**
 * Similarité normalisée de Levenshtein (0..1).
 */
export function levenshteinSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  if (!a.length || !b.length) return 0;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }

  const maxLen = Math.max(a.length, b.length);
  return 1 - prev[b.length] / maxLen;
}

/**
 * A. Détection de micro-dépenses cumulées (« Effet Latte »).
 */
export function detectLatteEffectClusters(
  transactions: DriftTransactionInput[],
  options?: {
    maxUnitAmount?: number;
    minCount?: number;
    minTotalAmount?: number;
    similarityThreshold?: number;
  }
): LatteEffectCluster[] {
  const maxUnitAmount = options?.maxUnitAmount ?? 20;
  const minCount = options?.minCount ?? 4;
  const minTotalAmount = options?.minTotalAmount ?? 40;
  const similarityThreshold = options?.similarityThreshold ?? 0.78;

  const clusters: Array<{
    key: string;
    firstWord: string;
    displayLabel: string;
    amounts: number[];
    sampleLabels: Set<string>;
  }> = [];

  for (const tx of transactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0 || net > maxUnitAmount) continue;

    const normalized = normalizeLabel(tx.label);
    if (normalized.length < 3) continue;

    const firstWord = normalized.split(' ')[0] ?? normalized;
    if (firstWord.length < 3) continue;

    let target = clusters.find(
      (c) =>
        c.key === normalized ||
        c.firstWord === firstWord ||
        levenshteinSimilarity(c.key, normalized) >= similarityThreshold ||
        levenshteinSimilarity(c.firstWord, firstWord) >= similarityThreshold
    );

    if (!target) {
      target = {
        key: normalized,
        firstWord,
        displayLabel: tx.label.trim().slice(0, 32),
        amounts: [],
        sampleLabels: new Set<string>()
      };
      clusters.push(target);
    }

    target.amounts.push(net);
    if (target.sampleLabels.size < 3) {
      target.sampleLabels.add(tx.label.trim());
    }
  }

  return clusters
    .map((c) => {
      const count = c.amounts.length;
      const totalAmount = roundCurrency(c.amounts.reduce((sum, v) => sum + v, 0));
      const averageAmount = count > 0 ? roundCurrency(totalAmount / count) : 0;
      return {
        clusterKey: c.firstWord,
        displayLabel: c.displayLabel,
        count,
        averageAmount,
        totalAmount,
        projectedAnnual: roundCurrency(totalAmount * 12),
        sampleLabels: Array.from(c.sampleLabels)
      };
    })
    .filter((c) => c.count >= minCount && c.totalAmount >= minTotalAmount)
    .sort((a, b) => b.totalAmount - a.totalAmount);
}

/**
 * B. Détection de dérive de prix sur abonnements et charges fixes.
 */
export function detectFixedChargePriceDrifts(
  periodsHistory: FixedChargeHistoryPoint[],
  options?: {
    minDeltaAmount?: number;
    minDeltaPercent?: number;
  }
): FixedChargePriceDrift[] {
  const minDeltaAmount = options?.minDeltaAmount ?? 1.5;
  const minDeltaPercent = options?.minDeltaPercent ?? 0.03;

  const grouped = new Map<string, FixedChargeHistoryPoint[]>();

  for (const item of periodsHistory) {
    const key = normalizeLabel(item.name);
    if (key.length < 2) continue;
    const list = grouped.get(key) ?? [];
    list.push(item);
    grouped.set(key, list);
  }

  const drifts: FixedChargePriceDrift[] = [];

  for (const items of grouped.values()) {
    // Besoin d'au moins 1 cycle courant + 2 cycles antérieurs
    if (items.length < 3) continue;

    // Tri chronologique décroissant (le plus récent en premier)
    const sorted = [...items].sort((a, b) => b.endDate.getTime() - a.endDate.getTime());
    const current = sorted[0];
    const baselineSlice = sorted.slice(1, 5).map((i) => i.amount);
    const baselineAmount = roundCurrency(median(baselineSlice));

    if (baselineAmount <= 0) continue;

    const delta = roundCurrency(current.amount - baselineAmount);
    const deltaRatio = delta / baselineAmount;

    if (delta < minDeltaAmount || deltaRatio < minDeltaPercent) continue;

    let consecutiveCycles = 0;
    for (const entry of sorted) {
      if (entry.amount - baselineAmount >= minDeltaAmount) {
        consecutiveCycles += 1;
      } else {
        break;
      }
    }

    drifts.push({
      envelopeId: current.envelopeId,
      name: current.name,
      baselineAmount,
      currentAmount: roundCurrency(current.amount),
      delta,
      deltaPercent: roundCurrency(deltaRatio * 100),
      consecutiveCycles,
      annualImpact: roundCurrency(delta * 12),
      severity: consecutiveCycles >= 2 ? 'high' : 'medium'
    });
  }

  return drifts.sort((a, b) => b.delta - a.delta);
}

/**
 * C. Détection d'outliers contextuels (IQR par enveloppe et semaine/week-end).
 */
export function detectContextualOutliers(
  currentTransactions: DriftTransactionInput[],
  historyTransactions: DriftTransactionInput[],
  options?: {
    minHistoryCount?: number;
  }
): ContextualOutlier[] {
  const minHistoryCount = options?.minHistoryCount ?? 6;

  const historyGroups = new Map<string, number[]>();

  for (const tx of historyTransactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0) continue;
    const context = getDayContext(tx.date);
    const key = `${normalizeLabel(tx.envelopeName)}::${context}`;
    const list = historyGroups.get(key) ?? [];
    list.push(net);
    historyGroups.set(key, list);
  }

  const outliers: ContextualOutlier[] = [];

  for (const tx of currentTransactions) {
    const net = netExpenseAmount(tx);
    if (net <= 0) continue;

    const context = getDayContext(tx.date);
    const key = `${normalizeLabel(tx.envelopeName)}::${context}`;
    const group = historyGroups.get(key);
    if (!group || group.length < minHistoryCount) continue;

    const sorted = [...group].sort((a, b) => a - b);
    const q1 = roundCurrency(percentile(sorted, 0.25));
    const q3 = roundCurrency(percentile(sorted, 0.75));
    const iqr = roundCurrency(q3 - q1);
    const med = roundCurrency(median(sorted));
    if (med <= 0) continue;

    const upperFence =
      iqr > 0 ? roundCurrency(q3 + 1.5 * iqr) : roundCurrency(med * 1.8);

    if (net <= upperFence) continue;

    const ratioToMedian = roundCurrency(net / med);
    const contextLabel = context === 'weekend' ? 'le week-end' : 'en semaine';

    outliers.push({
      transactionId: tx.id,
      label: tx.label,
      amount: net,
      envelopeId: tx.envelopeId,
      envelopeName: tx.envelopeName,
      context,
      typicalRange: { q1, q3 },
      ratioToMedian,
      reason: `${ratioToMedian}× supérieur à vos dépenses habituelles ${contextLabel}`
    });
  }

  return outliers.sort((a, b) => b.ratioToMedian - a.ratioToMedian);
}

/**
 * Agrège les 3 analyses de dérive silencieuse pour une période donnée d'un budget.
 */
export async function computeSilentDriftsForPeriod(params: {
  budgetId: string;
  periodId: string;
  userId?: string;
}): Promise<SilentDriftsResult> {
  const { budgetId, periodId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const period = await BudgetPeriodModel.findOne({
    _id: new Types.ObjectId(periodId),
    budgetId: new Types.ObjectId(budgetId)
  })
    .select('_id startDate endDate')
    .lean();

  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  const pastPeriods = await BudgetPeriodModel.find({
    budgetId: new Types.ObjectId(budgetId),
    endDate: { $lt: period.startDate }
  })
    .sort({ endDate: -1 })
    .limit(6)
    .select('_id endDate')
    .lean();

  const allPeriodIds = [period._id, ...pastPeriods.map((p) => p._id)];
  const periodEndMap = new Map<string, Date>([
    [period._id.toString(), new Date(period.endDate)],
    ...pastPeriods.map((p) => [p._id.toString(), new Date(p.endDate)] as const)
  ]);

  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: allPeriodIds }
  })
    .select('_id budgetPeriodId name pillar allocatedAmount isSubscription')
    .lean();

  const envelopeNameMap = new Map<string, string>();
  const fixedChargeHistory: FixedChargeHistoryPoint[] = [];

  for (const env of envelopes) {
    const envId = env._id.toString();
    const pId = env.budgetPeriodId.toString();
    envelopeNameMap.set(envId, env.name);

    if (env.pillar === 'fixed_charge' || env.isSubscription) {
      fixedChargeHistory.push({
        periodId: pId,
        endDate: periodEndMap.get(pId) ?? new Date(period.endDate),
        envelopeId: envId,
        name: env.name,
        amount: env.allocatedAmount ?? 0,
        isSubscription: env.isSubscription
      });
    }
  }

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: allPeriodIds },
    type: 'expense'
  })
    .select('_id budgetPeriodId envelopeId label amount reimbursedAmount date')
    .lean();

  const currentTransactions: DriftTransactionInput[] = [];
  const historyTransactions: DriftTransactionInput[] = [];

  for (const tx of transactions) {
    const envId = tx.envelopeId.toString();
    const mapped: DriftTransactionInput = {
      id: tx._id.toString(),
      label: tx.label,
      amount: tx.amount,
      reimbursedAmount: tx.reimbursedAmount ?? 0,
      date: new Date(tx.date),
      envelopeId: envId,
      envelopeName: envelopeNameMap.get(envId) ?? ''
    };
    if (tx.budgetPeriodId.toString() === period._id.toString()) {
      currentTransactions.push(mapped);
    } else {
      historyTransactions.push(mapped);
    }
  }

  return {
    latteClusters: detectLatteEffectClusters(currentTransactions),
    priceDrifts: detectFixedChargePriceDrifts(fixedChargeHistory),
    contextualOutliers: detectContextualOutliers(currentTransactions, historyTransactions)
  };
}

```

---

## `backend/src/services/smartCategorizer.service.ts`

```ts
import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PayeeRuleModel, type IPayeeRule } from '../models/PayeeRule.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';

export const MIN_NAIVE_BAYES_CONFIDENCE = 0.65;
export const MIN_CONFIDENCE_MARGIN = 0.15;
export const MIN_RULE_SUGGESTION_OCCURRENCES = 2;

export interface CategorySuggestionInput {
  label: string;
  amount?: number;
  date?: string | Date;
}

export interface CategorySuggestionResult {
  envelopeId: string;
  envelopeName: string;
  confidence: number;
  source: 'payee_rule' | 'naive_bayes';
  reason: string;
}

export interface PayeeRuleSuggestion {
  pattern: string;
  targetEnvelopeName: string;
  targetEnvelopeId?: string;
  occurrences: number;
  reason: string;
}

export interface TrainingSample {
  label: string;
  amount: number;
  date: Date;
  envelopeId: string;
  envelopeName: string;
}

const STOP_WORDS = new Set([
  'le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'et', 'en', 'au', 'aux',
  'par', 'pour', 'sur', 'cb', 'carte', 'paiement', 'achat', 'sarl', 'sas', 'sa',
  'the', 'and', 'for', 'with', 'from', 'payment'
]);

export function normalizeLabel(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getAmountBucket(amount: number): string {
  const abs = Math.abs(amount);
  if (abs < 10) return 'amt:xs';
  if (abs < 30) return 'amt:sm';
  if (abs < 80) return 'amt:md';
  if (abs < 200) return 'amt:lg';
  return 'amt:xl';
}

export function getDayBucket(date: Date): string {
  const day = date.getUTCDay();
  return day === 0 || day === 6 ? 'day:weekend' : 'day:weekday';
}

export function extractTokens(sample: { label: string; amount?: number; date?: Date }): string[] {
  const normalized = normalizeLabel(sample.label);
  const words = normalized
    .split(' ')
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  const tokens = [...words];
  if (typeof sample.amount === 'number' && Number.isFinite(sample.amount) && sample.amount > 0) {
    tokens.push(getAmountBucket(sample.amount));
  }
  if (sample.date && !Number.isNaN(sample.date.getTime())) {
    tokens.push(getDayBucket(sample.date));
  }
  return tokens;
}

/**
 * Classifieur Naïve Bayes multinomial pur avec lissage de Laplace (+1).
 */
export function predictEnvelopeWithNaiveBayes(
  input: CategorySuggestionInput,
  samples: TrainingSample[],
  options?: {
    minConfidence?: number;
    minMargin?: number;
  }
): CategorySuggestionResult | null {
  if (samples.length < 2) return null;

  const minConfidence = options?.minConfidence ?? MIN_NAIVE_BAYES_CONFIDENCE;
  const minMargin = options?.minMargin ?? MIN_CONFIDENCE_MARGIN;

  const parsedDate =
    input.date instanceof Date
      ? input.date
      : typeof input.date === 'string'
        ? new Date(input.date)
        : undefined;

  const queryTokens = extractTokens({
    label: input.label,
    amount: input.amount,
    date: parsedDate
  });

  // On exige au moins un mot du libellé pour éviter de prédire uniquement sur montant/jour
  const hasWordToken = queryTokens.some((t) => !t.startsWith('amt:') && !t.startsWith('day:'));
  if (!hasWordToken) return null;

  const vocab = new Set<string>();
  const classCounts = new Map<string, number>();
  const classNameMap = new Map<string, string>();
  const tokenCountsByClass = new Map<string, Map<string, number>>();
  const totalTokensByClass = new Map<string, number>();

  for (const sample of samples) {
    const cls = sample.envelopeId;
    classCounts.set(cls, (classCounts.get(cls) ?? 0) + 1);
    classNameMap.set(cls, sample.envelopeName);

    let map = tokenCountsByClass.get(cls);
    if (!map) {
      map = new Map<string, number>();
      tokenCountsByClass.set(cls, map);
    }

    const tokens = extractTokens({
      label: sample.label,
      amount: sample.amount,
      date: sample.date
    });

    for (const token of tokens) {
      vocab.add(token);
      map.set(token, (map.get(token) ?? 0) + 1);
      totalTokensByClass.set(cls, (totalTokensByClass.get(cls) ?? 0) + 1);
    }
  }

  const vocabSize = Math.max(1, vocab.size);
  const totalSamples = samples.length;
  const classes = Array.from(classCounts.keys());
  if (classes.length === 0) return null;

  const logScores: Array<{ envelopeId: string; logScore: number }> = [];

  for (const cls of classes) {
    const prior = (classCounts.get(cls) ?? 0) / totalSamples;
    let logScore = Math.log(prior);
    const tokenMap = tokenCountsByClass.get(cls) ?? new Map<string, number>();
    const totalTokens = totalTokensByClass.get(cls) ?? 0;

    for (const token of queryTokens) {
      const count = tokenMap.get(token) ?? 0;
      const prob = (count + 1) / (totalTokens + vocabSize);
      logScore += Math.log(prob);
    }

    logScores.push({ envelopeId: cls, logScore });
  }

  // Softmax numériquement stable
  const maxLog = Math.max(...logScores.map((s) => s.logScore));
  const expScores = logScores.map((s) => ({
    envelopeId: s.envelopeId,
    exp: Math.exp(s.logScore - maxLog)
  }));
  const sumExp = expScores.reduce((acc, s) => acc + s.exp, 0);

  const ranked = expScores
    .map((s) => ({
      envelopeId: s.envelopeId,
      confidence: Math.round((s.exp / sumExp) * 100) / 100
    }))
    .sort((a, b) => b.confidence - a.confidence);

  const best = ranked[0];
  const second = ranked[1];
  if (!best) return null;

  const margin = second ? best.confidence - second.confidence : best.confidence;
  if (best.confidence < minConfidence || (classes.length > 1 && margin < minMargin)) {
    return null;
  }

  const envelopeName = classNameMap.get(best.envelopeId) ?? '';
  return {
    envelopeId: best.envelopeId,
    envelopeName,
    confidence: best.confidence,
    source: 'naive_bayes',
    reason: `Basé sur votre historique (${Math.round(best.confidence * 100)} % de confiance)`
  };
}

function matchesPayeeRule(rule: IPayeeRule, label: string, amount?: number): boolean {
  if (!rule.isActive) return false;
  if (rule.transactionType === 'income') return false;

  const normalizedRule = normalizeLabel(rule.pattern ?? '');
  const normalizedInput = normalizeLabel(label);

  if (normalizedRule.length > 0) {
    if (rule.matchType === 'exact' && normalizedInput !== normalizedRule) return false;
    if (rule.matchType === 'starts_with' && !normalizedInput.startsWith(normalizedRule)) {
      return false;
    }
    if (rule.matchType === 'contains' && !normalizedInput.includes(normalizedRule)) return false;
  }

  if (rule.amountCondition && rule.amountCondition !== 'any' && typeof amount === 'number') {
    if (rule.amountCondition === 'exact' && rule.amountMin !== undefined) {
      if (Math.abs(amount - rule.amountMin) > 0.01) return false;
    } else if (rule.amountCondition === 'min' && rule.amountMin !== undefined) {
      if (amount < rule.amountMin) return false;
    } else if (rule.amountCondition === 'max' && rule.amountMax !== undefined) {
      if (amount > rule.amountMax) return false;
    } else if (
      rule.amountCondition === 'between' &&
      rule.amountMin !== undefined &&
      rule.amountMax !== undefined
    ) {
      if (amount < rule.amountMin || amount > rule.amountMax) return false;
    }
  }

  return true;
}

/**
 * Détecte de façon pure les libellés récurrents (≥ minOccurrences) assignés
 * de manière cohérente à la même enveloppe sans règle PayeeRule existante.
 */
export function detectRecurringRuleSuggestions(
  samples: TrainingSample[],
  existingRules: Array<Pick<IPayeeRule, 'pattern' | 'isActive'>>,
  minOccurrences = MIN_RULE_SUGGESTION_OCCURRENCES
): PayeeRuleSuggestion[] {
  const activePatterns = new Set(
    existingRules
      .filter((r) => r.isActive && r.pattern)
      .map((r) => normalizeLabel(r.pattern))
  );

  const grouped = new Map<
    string,
    {
      displayLabel: string;
      envelopeCounts: Map<string, { id: string; name: string; count: number }>;
      total: number;
    }
  >();

  for (const sample of samples) {
    const normalized = normalizeLabel(sample.label);
    if (normalized.length < 3) continue;

    // Ignorer si déjà couvert par une règle active
    let alreadyCovered = false;
    for (const pat of activePatterns) {
      if (pat && (normalized === pat || normalized.includes(pat))) {
        alreadyCovered = true;
        break;
      }
    }
    if (alreadyCovered) continue;

    let entry = grouped.get(normalized);
    if (!entry) {
      entry = {
        displayLabel: sample.label.trim().slice(0, 40),
        envelopeCounts: new Map(),
        total: 0
      };
      grouped.set(normalized, entry);
    }

    entry.total += 1;
    const prev = entry.envelopeCounts.get(sample.envelopeName.toLowerCase());
    if (prev) {
      prev.count += 1;
    } else {
      entry.envelopeCounts.set(sample.envelopeName.toLowerCase(), {
        id: sample.envelopeId,
        name: sample.envelopeName,
        count: 1
      });
    }
  }

  const suggestions: PayeeRuleSuggestion[] = [];

  for (const entry of grouped.values()) {
    if (entry.total < minOccurrences) continue;

    const top = Array.from(entry.envelopeCounts.values()).sort((a, b) => b.count - a.count)[0];
    if (!top) continue;

    // Cohérence >= 80 % des occurrences sur la même enveloppe
    if (top.count / entry.total < 0.8) continue;

    suggestions.push({
      pattern: entry.displayLabel,
      targetEnvelopeName: top.name,
      targetEnvelopeId: top.id,
      occurrences: top.count,
      reason: `Assigné ${top.count} fois à « ${top.name} »`
    });
  }

  return suggestions.sort((a, b) => b.occurrences - a.occurrences).slice(0, 10);
}

async function loadBudgetTrainingContext(budgetId: string): Promise<{
  samples: TrainingSample[];
  currentEnvelopes: Array<{ id: string; name: string }>;
  rules: IPayeeRule[];
}> {
  const objectId = new Types.ObjectId(budgetId);

  const [rules, recentPeriods] = await Promise.all([
    PayeeRuleModel.find({ budgetId: objectId }).sort({ order: 1, createdAt: 1 }).lean(),
    BudgetPeriodModel.find({ budgetId: objectId })
      .sort({ endDate: -1 })
      .limit(6)
      .select('_id')
      .lean()
  ]);

  if (recentPeriods.length === 0) {
    return { samples: [], currentEnvelopes: [], rules };
  }

  const periodIds = recentPeriods.map((p) => p._id);
  const currentPeriodId = recentPeriods[0]._id;

  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: 'variable_envelope'
  })
    .select('_id name budgetPeriodId')
    .lean();

  const envelopeById = new Map<string, { id: string; name: string }>();
  const currentEnvelopes: Array<{ id: string; name: string }> = [];

  for (const env of envelopes) {
    const id = env._id.toString();
    envelopeById.set(id, { id, name: env.name });
    if (env.budgetPeriodId.toString() === currentPeriodId.toString()) {
      currentEnvelopes.push({ id, name: env.name });
    }
  }

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: periodIds },
    type: 'expense'
  })
    .sort({ date: -1 })
    .limit(500)
    .select('label amount date envelopeId')
    .lean();

  const samples: TrainingSample[] = [];
  for (const tx of transactions) {
    const env = envelopeById.get(tx.envelopeId.toString());
    if (!env || !tx.label) continue;
    samples.push({
      label: tx.label,
      amount: tx.amount,
      date: new Date(tx.date),
      envelopeId: env.id,
      envelopeName: env.name
    });
  }

  return { samples, currentEnvelopes, rules };
}

export async function suggestCategoryForBudget(params: {
  budgetId: string;
  userId?: string;
  input: CategorySuggestionInput;
}): Promise<CategorySuggestionResult | null> {
  const { budgetId, userId, input } = params;
  await assertBudgetAccess(budgetId, userId);

  const { samples, currentEnvelopes, rules } = await loadBudgetTrainingContext(budgetId);

  // 1. Priorité absolue : PayeeRule explicite
  for (const rule of rules) {
    if (!rule.targetEnvelopeName) continue;
    if (matchesPayeeRule(rule, input.label, input.amount)) {
      const targetNameLower = rule.targetEnvelopeName.trim().toLowerCase();
      const matchedEnv = currentEnvelopes.find(
        (e) => e.name.trim().toLowerCase() === targetNameLower
      );
      if (matchedEnv) {
        return {
          envelopeId: matchedEnv.id,
          envelopeName: matchedEnv.name,
          confidence: 1,
          source: 'payee_rule',
          reason: `Règle d'auto-catégorisation « ${rule.pattern} »`
        };
      }
    }
  }

  // 2. Classifieur Naïve Bayes sur l'historique multi-mois en base
  const prediction = predictEnvelopeWithNaiveBayes(input, samples);
  if (!prediction) return null;

  // Mapper vers l'enveloppe équivalente de la période courante si disponible
  const currentMatch = currentEnvelopes.find(
    (e) => e.name.trim().toLowerCase() === prediction.envelopeName.trim().toLowerCase()
  );

  return currentMatch
    ? {
        ...prediction,
        envelopeId: currentMatch.id,
        envelopeName: currentMatch.name
      }
    : prediction;
}

export async function getPayeeRuleSuggestionsForBudget(params: {
  budgetId: string;
  userId?: string;
}): Promise<PayeeRuleSuggestion[]> {
  const { budgetId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const { samples, rules } = await loadBudgetTrainingContext(budgetId);
  return detectRecurringRuleSuggestions(samples, rules);
}

```

---

## `backend/src/services/tagAnalytics.service.ts`

```ts
import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';

export interface TagSummaryItem {
  tag: string;
  totalAmount: number;
  count: number;
}

export interface TagEnvelopeBreakdown {
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  amount: number;
  percentage: number;
}

export interface TagMonthlyPoint {
  year: number;
  month: number;
  label: string;
  amount: number;
}

export interface TagTransactionItem {
  id: string;
  label: string;
  amount: number;
  date: string;
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  month: number;
  year: number;
}

export interface TagDetailAnalytics {
  tag: string;
  totalAmount: number;
  count: number;
  byEnvelope: TagEnvelopeBreakdown[];
  byMonth: TagMonthlyPoint[];
  transactions: TagTransactionItem[];
}

const SHORT_MONTHS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
];

export async function getBudgetTagsSummary(budgetId: string): Promise<TagSummaryItem[]> {
  const budgetObjectId = new Types.ObjectId(budgetId);
  const transactions = await TransactionModel.find({
    budgetId: budgetObjectId,
    tags: { $exists: true, $ne: [] }
  })
    .select('tags amount type')
    .lean();

  const map = new Map<string, { totalAmount: number; count: number }>();

  for (const tx of transactions) {
    const signedAmount = tx.amount;
    for (const rawTag of tx.tags ?? []) {
      const tag = rawTag.trim().toLowerCase();
      if (!tag) continue;
      const current = map.get(tag) ?? { totalAmount: 0, count: 0 };
      current.totalAmount = Math.round((current.totalAmount + signedAmount) * 100) / 100;
      current.count += 1;
      map.set(tag, current);
    }
  }

  return Array.from(map.entries())
    .map(([tag, stats]) => ({
      tag,
      totalAmount: Math.max(0, stats.totalAmount),
      count: stats.count
    }))
    .sort((a, b) => b.totalAmount - a.totalAmount);
}

export async function getBudgetTagDetailAnalytics(
  budgetId: string,
  rawTag: string
): Promise<TagDetailAnalytics> {
  const tag = rawTag.replace(/^#+/, '').trim().toLowerCase();
  const budgetObjectId = new Types.ObjectId(budgetId);

  const transactions = await TransactionModel.find({
    budgetId: budgetObjectId,
    tags: { $in: [tag] }
  })
    .sort({ date: -1 })
    .lean();

  if (transactions.length === 0) {
    return {
      tag,
      totalAmount: 0,
      count: 0,
      byEnvelope: [],
      byMonth: [],
      transactions: []
    };
  }

  const envelopeIds = Array.from(new Set(transactions.map((t) => t.envelopeId.toString()))).map(
    (id) => new Types.ObjectId(id)
  );
  const periodIds = Array.from(new Set(transactions.map((t) => t.budgetPeriodId.toString()))).map(
    (id) => new Types.ObjectId(id)
  );

  const [envelopes, periods] = await Promise.all([
    EnvelopeModel.find({ _id: { $in: envelopeIds } }).lean(),
    BudgetPeriodModel.find({ _id: { $in: periodIds } }).lean()
  ]);

  const envelopeMap = new Map(envelopes.map((e) => [e._id.toString(), e]));
  const periodMap = new Map(periods.map((p) => [p._id.toString(), p]));

  let totalAmount = 0;
  const byEnvelopeMap = new Map<string, TagEnvelopeBreakdown>();
  const byMonthMap = new Map<string, TagMonthlyPoint>();
  const txItems: TagTransactionItem[] = [];

  for (const tx of transactions) {
    const signedAmount = tx.amount;
    totalAmount = Math.round((totalAmount + signedAmount) * 100) / 100;

    const envId = tx.envelopeId.toString();
    const env = envelopeMap.get(envId);
    const envName = env?.name ?? 'Enveloppe';
    const envIcon = env?.icon ?? '📦';
    const envColor = env?.color ?? '#3B82F6';

    const existingEnv = byEnvelopeMap.get(envId) ?? {
      envelopeId: envId,
      envelopeName: envName,
      envelopeIcon: envIcon,
      envelopeColor: envColor,
      amount: 0,
      percentage: 0
    };
    existingEnv.amount = Math.round((existingEnv.amount + signedAmount) * 100) / 100;
    byEnvelopeMap.set(envId, existingEnv);

    const period = periodMap.get(tx.budgetPeriodId.toString());
    const year = period?.year ?? tx.date.getUTCFullYear();
    const month = period?.month ?? tx.date.getUTCMonth() + 1;
    const monthKey = `${year}-${String(month).padStart(2, '0')}`;
    const existingMonth = byMonthMap.get(monthKey) ?? {
      year,
      month,
      label: `${SHORT_MONTHS[month - 1] ?? month} ${String(year).slice(-2)}`,
      amount: 0
    };
    existingMonth.amount = Math.round((existingMonth.amount + signedAmount) * 100) / 100;
    byMonthMap.set(monthKey, existingMonth);

    txItems.push({
      id: tx._id.toString(),
      label: tx.label,
      amount: tx.amount,
      date: tx.date.toISOString(),
      envelopeId: envId,
      envelopeName: envName,
      envelopeIcon: envIcon,
      envelopeColor: envColor,
      month,
      year
    });
  }

  const safeTotal = Math.max(0, totalAmount);
  const byEnvelope = Array.from(byEnvelopeMap.values())
    .map((item) => ({
      ...item,
      amount: Math.max(0, item.amount),
      percentage:
        safeTotal > 0 ? Math.round((Math.max(0, item.amount) / safeTotal) * 1000) / 10 : 0
    }))
    .sort((a, b) => b.amount - a.amount);

  const byMonth = Array.from(byMonthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, point]) => ({
      ...point,
      amount: Math.max(0, point.amount)
    }));

  return {
    tag,
    totalAmount: safeTotal,
    count: transactions.length,
    byEnvelope,
    byMonth,
    transactions: txItems
  };
}

```

---

## `backend/src/services/transaction.service.ts`

```ts
import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import type { IBudget } from '../models/Budget.model';
import { toBudgetPeriodResponse, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { toSavingsGoalResponse } from '../models/SavingsGoal.model';
import {
  toTransactionResponse,
  TransactionModel,
  type ITransaction,
  type ReimbursementStatus,
  type TransactionType
} from '../models/Transaction.model';
import { emitBudgetActivity } from './realtime.service';
import {
  recalculateEnvelopeAndPeriod,
  recalculateEnvelopeOnly,
  recalculateEnvelopesAndPeriod
} from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface ListTransactionsFilterInput {
  budgetPeriodId: Types.ObjectId;
  envelopeId?: string;
  type?: string;
  authorId?: string;
  paidByUserId?: string;
}

export interface CreateTransactionInput {
  envelopeId: string;
  amount: number;
  label: string;
  date?: Date;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursementFrom?: string;
}

export interface UpdateTransactionInput {
  envelopeId?: string;
  amount?: number;
  label?: string;
  date?: Date;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string | null;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number | null;
  reimbursementFrom?: string | null;
}

export interface SplitTransactionInput {
  label: string;
  date?: Date;
  paidByUserId?: string;
  notes?: string;
  parts: Array<{ envelopeId: string; amount: number }>;
}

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

/**
 * Crée une transaction dans une enveloppe, recalcule l'enveloppe/période et émet l'activité temps réel.
 */
export async function createPeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  userId: string;
  payload: CreateTransactionInput;
}) {
  const { budget, period, userId, payload } = params;

  const envelope = await EnvelopeModel.findOne({
    _id: payload.envelopeId,
    budgetPeriodId: period._id
  });
  if (!envelope) {
    throw new AppError('Enveloppe introuvable sur cette période', 404);
  }

  const authorObjectId = new Types.ObjectId(userId);
  const paidByObjectId = resolveValidPaidByMemberId(budget, payload.paidByUserId, userId);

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
    actorUserId: userId,
    actorName: '',
    summary: `a ajouté ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Met à jour une transaction existante, gère un éventuel changement d'enveloppe et recalcule la période.
 */
export async function updatePeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  payload: UpdateTransactionInput;
}) {
  const { budget, period, transactionId, userId, payload } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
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
    transaction.paidByUserId = resolveValidPaidByMemberId(budget, payload.paidByUserId, userId);
  }
  if (payload.reimbursementStatus !== undefined) {
    transaction.reimbursementStatus = payload.reimbursementStatus;
    if (payload.reimbursementStatus === 'none') {
      transaction.reimbursementExpectedAmount = undefined;
      transaction.reimbursedAmount = 0;
      transaction.reimbursedAt = undefined;
      transaction.reimbursementFrom = undefined;
    } else {
      if (transaction.reimbursementExpectedAmount === undefined) {
        transaction.reimbursementExpectedAmount = transaction.amount;
      }
      if (
        (payload.reimbursementStatus === 'reimbursed' ||
          payload.reimbursementStatus === 'partial') &&
        !transaction.reimbursedAt
      ) {
        transaction.reimbursedAt = new Date();
      }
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
    actorUserId: userId,
    actorName: '',
    summary: `a modifié ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Supprime une transaction (ou tout un groupe fractionné si `scope === 'group'`) et recalcule la période.
 */
export async function deletePeriodTransaction(params: {
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  scope: 'single' | 'group';
}) {
  const { period, transactionId, userId, scope } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  const splitGroupId = transaction.splitGroupId;

  if (scope === 'group' && splitGroupId) {
    const groupTxs = await TransactionModel.find({
      budgetPeriodId: period._id,
      splitGroupId
    });
    const touchedEnvelopeIds = Array.from(new Set(groupTxs.map((tx) => tx.envelopeId.toString())));
    await TransactionModel.deleteMany({ budgetPeriodId: period._id, splitGroupId });

    const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
      await recalculateEnvelopesAndPeriod(
        touchedEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
        period._id
      );

    return {
      deletedId: transactionId,
      deletedGroupId: splitGroupId,
      envelopes: recalculatedEnvelopes.map((env) => toEnvelopeResponse(env)),
      period: toBudgetPeriodResponse(latestPeriod)
    };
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
    actorUserId: userId,
    actorName: '',
    summary: `a supprimé ${transaction.label} (${transaction.amount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics']
  });

  return {
    deletedId: transactionId,
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Calcule les suggestions de libellés/enveloppes les plus fréquentes sur un budget.
 */
export async function getBudgetTransactionSuggestions(budgetId: string) {
  const recentTransactions = await TransactionModel.find({
    budgetId: new Types.ObjectId(budgetId),
    type: 'expense'
  })
    .sort({ date: -1, createdAt: -1 })
    .limit(200)
    .select('label amount envelopeId date');

  const envelopeIds = Array.from(
    new Set(recentTransactions.map((tx) => tx.envelopeId.toString()))
  );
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

  return Array.from(grouped.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);
}

/**
 * Fractionne une dépense en plusieurs transactions liées par `splitGroupId` sur au moins 2 enveloppes.
 */
export async function splitPeriodTransaction(params: {
  budget: IBudget;
  period: IBudgetPeriod;
  userId: string;
  body: SplitTransactionInput;
}) {
  const { budget, period, userId, body } = params;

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
  const paidByUserId = body.paidByUserId ?? userId;
  if (!memberIds.has(paidByUserId)) {
    throw new AppError('Le membre sélectionné ne fait pas partie de ce budget', 400);
  }

  const splitGroupId = new Types.ObjectId().toString();
  const txDate = body.date ?? new Date();
  const authorObjectId = new Types.ObjectId(userId);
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

  const { envelopes: recalculatedEnvelopes, period: latestPeriod } =
    await recalculateEnvelopesAndPeriod(
      uniqueEnvelopeIds.map((envId) => new Types.ObjectId(envId)),
      period._id
    );

  return {
    splitGroupId,
    transactions: createdDocs.map((doc) => toTransactionResponse(doc)),
    envelopes: recalculatedEnvelopes.map((env) => toEnvelopeResponse(env)),
    period: toBudgetPeriodResponse(latestPeriod)
  };
}

/**
 * Marque l'anomalie d'une transaction comme ignorée.
 */
export async function dismissPeriodTransactionAnomaly(params: {
  periodId: Types.ObjectId;
  transactionId: string;
}) {
  const transaction = await TransactionModel.findOne({
    _id: params.transactionId,
    budgetPeriodId: params.periodId
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  transaction.isAnomalyDismissed = true;
  await transaction.save();

  return {
    transactionId: params.transactionId,
    isAnomalyDismissed: true
  };
}

/**
 * Enregistre un remboursement total ou partiel sur une transaction et recrédite son enveloppe d'origine.
 */
export async function reimbursePeriodTransaction(params: {
  period: IBudgetPeriod;
  transactionId: string;
  userId: string;
  amount?: number;
}) {
  const { period, transactionId, userId, amount } = params;

  const transaction = await TransactionModel.findOne({
    _id: transactionId,
    budgetPeriodId: period._id
  });
  if (!transaction) {
    throw new AppError('Transaction introuvable', 404);
  }

  const expected = roundCurrency(transaction.reimbursementExpectedAmount ?? transaction.amount);
  const alreadyReimbursed = roundCurrency(transaction.reimbursedAmount ?? 0);
  const remainingToReimburse = Math.max(0, roundCurrency(expected - alreadyReimbursed));
  const receivedAmount =
    amount !== undefined ? roundCurrency(amount) : remainingToReimburse || expected;

  const nextReimbursed = Math.min(
    transaction.amount,
    roundCurrency(alreadyReimbursed + receivedAmount)
  );
  transaction.reimbursementExpectedAmount = expected;
  transaction.reimbursedAmount = nextReimbursed;
  transaction.reimbursementStatus = nextReimbursed >= expected ? 'reimbursed' : 'partial';
  transaction.reimbursedAt = new Date();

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
    actorUserId: userId,
    actorName: '',
    summary: `a enregistré un remboursement sur ${transaction.label} (${receivedAmount.toFixed(2).replace('.', ',')} €)`,
    invalidateKeys: ['period', 'envelopes', 'transactions', 'analytics', 'reimbursements']
  });

  return {
    transaction: toTransactionResponse(transaction),
    envelope: toEnvelopeResponse(updatedEnvelope),
    period: toBudgetPeriodResponse(updatedPeriod),
    ...(updatedGoal ? { goal: toSavingsGoalResponse(updatedGoal) } : {})
  };
}

/**
 * Liste toutes les transactions en attente de remboursement (expected / partial) sur un budget.
 */
export async function getBudgetPendingReimbursements(budgetId: string) {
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

  const totalPending = roundCurrency(items.reduce((acc, item) => acc + item.remainingAmount, 0));

  return { items, totalPending };
}

```

---

## `backend/src/services/weeklyHabit.service.ts`

```ts
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import { computeAgeOfMoneyFromFlows } from './ageOfMoney.service';

export type WeeklyRhythmStatus = 'serene' | 'watch' | 'adjust';

export interface UpcomingFixedChargeItem {
  id: string;
  periodId: string;
  name: string;
  icon: string;
  color: string;
  amount: number;
  dueDate: string;
}

export interface EnvelopeToWatchItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentAmount: number;
  remainingAmount: number;
  consumedPercent: number;
}

export interface WeeklyDigestResult {
  periodId: string | null;
  periodLabel: string;
  remainingToLive: number;
  dailyAllowance: number;
  daysRemaining: number;
  monthProgressPercent: number;
  rhythmStatus: WeeklyRhythmStatus;
  upcomingFixedCharges: UpcomingFixedChargeItem[];
  upcomingFixedTotal: number;
  envelopesToWatch: EnvelopeToWatchItem[];
  positiveNote: string;
}

export type MilestoneCategory =
  | 'zero_based'
  | 'emergency_fund'
  | 'regularity'
  | 'savings'
  | 'serenity';

export interface HabitMilestoneItem {
  id: string;
  category: MilestoneCategory;
  title: string;
  description: string;
  unlocked: boolean;
  progress: number;
  currentValue: number;
  targetValue: number;
}

export interface WeeklyHabitResponse {
  digest: WeeklyDigestResult;
  milestones: HabitMilestoneItem[];
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function getIsoWeekKey(date: Date): string {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export interface ComputeDigestInput {
  periodId: string | null;
  periodLabel: string;
  startDate: Date;
  endDate: Date;
  remainingToLive: number;
  remainingToAllocate: number;
  plannedSavings: number;
  fixedCharges: Array<{
    id: string;
    name: string;
    icon: string;
    color: string;
    allocatedAmount: number;
    isPaid: boolean;
    dueDate?: Date;
  }>;
  variableEnvelopes: Array<{
    id: string;
    name: string;
    icon: string;
    color: string;
    allocatedAmount: number;
    rolloverAmount?: number;
    spentOrPaidAmount: number;
  }>;
  now?: Date;
}

export function computeWeeklyDigest(input: ComputeDigestInput): WeeklyDigestResult {
  const now = input.now ?? new Date();
  const msPerDay = 86_400_000;
  const totalDays = Math.max(1, Math.round((input.endDate.getTime() - input.startDate.getTime()) / msPerDay) + 1);
  const elapsedDays = Math.min(
    totalDays,
    Math.max(1, Math.floor((now.getTime() - input.startDate.getTime()) / msPerDay) + 1)
  );
  const daysRemaining = Math.max(
    1,
    Math.ceil((input.endDate.getTime() - now.getTime()) / msPerDay)
  );
  const monthProgressPercent = Math.min(100, Math.max(0, Math.round((elapsedDays / totalDays) * 100)));
  const dailyAllowance = round2(input.remainingToLive / daysRemaining);

  const horizonEnd = new Date(now.getTime() + 7 * msPerDay);
  const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));

  const upcomingFixedCharges: UpcomingFixedChargeItem[] = input.fixedCharges
    .filter((item) => !item.isPaid && item.dueDate)
    .filter((item) => {
      const due = item.dueDate as Date;
      return due.getTime() >= startOfToday.getTime() && due.getTime() <= horizonEnd.getTime();
    })
    .sort((a, b) => (a.dueDate!.getTime() - b.dueDate!.getTime()))
    .map((item) => ({
      id: item.id,
      periodId: input.periodId ?? '',
      name: item.name,
      icon: item.icon,
      color: item.color,
      amount: round2(item.allocatedAmount),
      dueDate: item.dueDate!.toISOString()
    }));

  const upcomingFixedTotal = round2(
    upcomingFixedCharges.reduce((sum, item) => sum + item.amount, 0)
  );

  const envelopesToWatch: EnvelopeToWatchItem[] = input.variableEnvelopes
    .map((env) => {
      const available = round2(env.allocatedAmount + (env.rolloverAmount ?? 0));
      const spent = round2(env.spentOrPaidAmount);
      const remaining = round2(available - spent);
      const consumedPercent = available > 0 ? Math.round((spent / available) * 100) : 0;
      return {
        id: env.id,
        name: env.name,
        icon: env.icon,
        color: env.color,
        allocatedAmount: available,
        spentAmount: spent,
        remainingAmount: remaining,
        consumedPercent,
        tensionDelta: consumedPercent - monthProgressPercent
      };
    })
    .filter((item) => item.allocatedAmount > 0 && item.consumedPercent > monthProgressPercent)
    .sort((a, b) => b.tensionDelta - a.tensionDelta)
    .slice(0, 2)
    .map(({ tensionDelta: _delta, ...rest }) => rest);

  let rhythmStatus: WeeklyRhythmStatus = 'serene';
  if (input.remainingToLive < 0) {
    rhythmStatus = 'adjust';
  } else if (envelopesToWatch.length > 0 || dailyAllowance < 15) {
    rhythmStatus = 'watch';
  }

  const paidFixedCount = input.fixedCharges.filter((item) => item.isPaid).length;
  const totalFixedCount = input.fixedCharges.length;
  const paidFixedRatio = totalFixedCount > 0 ? Math.round((paidFixedCount / totalFixedCount) * 100) : 0;

  let positiveNote = 'Prends 30 secondes pour garder le cap sereinement cette semaine.';
  if (input.plannedSavings > 0) {
    positiveNote = `Tu as déjà prévu ${round2(input.plannedSavings).toLocaleString('fr-FR')} € d’épargne sur ce cycle.`;
  } else if (Math.abs(input.remainingToAllocate) < 0.01) {
    positiveNote = 'Ton budget Base Zéro est parfaitement équilibré à 0 €.';
  } else if (totalFixedCount > 0 && paidFixedRatio >= 50) {
    positiveNote = `${paidFixedRatio} % de tes charges fixes sont déjà passées sur ce cycle.`;
  }

  return {
    periodId: input.periodId,
    periodLabel: input.periodLabel,
    remainingToLive: round2(input.remainingToLive),
    dailyAllowance,
    daysRemaining,
    monthProgressPercent,
    rhythmStatus,
    upcomingFixedCharges,
    upcomingFixedTotal,
    envelopesToWatch,
    positiveNote
  };
}

export interface ComputeMilestonesInput {
  balancedMonthsCount: number;
  emergencyMonthsCovered: number;
  activeWeeksCount: number;
  hasSavingsContribution: boolean;
  reachedGoalsCount: number;
  ageOfMoneyDays: number | null;
}

export function computeHabitMilestones(input: ComputeMilestonesInput): HabitMilestoneItem[] {
  const build = (
    id: string,
    category: MilestoneCategory,
    title: string,
    description: string,
    currentValue: number,
    targetValue: number
  ): HabitMilestoneItem => {
    const safeCurrent = Math.max(0, round2(currentValue));
    const unlocked = safeCurrent >= targetValue;
    const progress = targetValue > 0 ? Math.min(100, Math.round((safeCurrent / targetValue) * 100)) : 0;
    return {
      id,
      category,
      title,
      description,
      unlocked,
      progress,
      currentValue: safeCurrent,
      targetValue
    };
  };

  return [
    build(
      'zb-1',
      'zero_based',
      '1er mois équilibré à 0 €',
      'Chaque euro a trouvé sa mission sur un cycle complet.',
      input.balancedMonthsCount,
      1
    ),
    build(
      'zb-3',
      'zero_based',
      '3 mois équilibrés à 0 €',
      'Trois cycles équilibrés (cumulés, sans remise à zéro).',
      input.balancedMonthsCount,
      3
    ),
    build(
      'zb-6',
      'zero_based',
      '6 mois équilibrés à 0 €',
      'Une vraie maîtrise durable du Budget Base Zéro.',
      input.balancedMonthsCount,
      6
    ),
    build(
      'ef-1',
      'emergency_fund',
      'Matelas de 1 mois',
      'Un mois complet de charges fixes couvert par ton épargne.',
      input.emergencyMonthsCovered,
      1
    ),
    build(
      'ef-3',
      'emergency_fund',
      'Matelas de 3 mois',
      'Trois mois de charges fixes en sécurité.',
      input.emergencyMonthsCovered,
      3
    ),
    build(
      'reg-4',
      'regularity',
      '4 semaines de suivi actif',
      'Au moins une action enregistrée sur 4 semaines différentes.',
      input.activeWeeksCount,
      4
    ),
    build(
      'reg-12',
      'regularity',
      '12 semaines de suivi actif',
      'Une habitude budgétaire installée sans pression.',
      input.activeWeeksCount,
      12
    ),
    build(
      'sav-goal',
      'savings',
      'Premier objectif atteint',
      'Une cagnotte d’épargne menée jusqu’à 100 %.',
      input.reachedGoalsCount,
      1
    ),
    build(
      'aom-30',
      'serenity',
      'Âge de l’argent ≥ 30 jours',
      'Vivre sereinement sur l’argent du mois précédent.',
      input.ageOfMoneyDays ?? 0,
      30
    )
  ];
}

export async function getBudgetWeeklyHabit(
  budgetId: string,
  now = new Date()
): Promise<WeeklyHabitResponse> {
  const periods = await BudgetPeriodModel.find({ budgetId })
    .sort({ year: -1, month: -1 })
    .limit(12)
    .lean();

  const activePeriod =
    periods.find((p) => now >= new Date(p.startDate) && now <= new Date(p.endDate)) ??
    periods[0] ??
    null;

  const periodIds = periods.map((p) => p._id);

  const [activeEnvelopes, allEnvelopes, recentTransactions, goals, cashAssets] = await Promise.all([
    activePeriod ? EnvelopeModel.find({ budgetPeriodId: activePeriod._id }).lean() : Promise.resolve([]),
    periodIds.length > 0
      ? EnvelopeModel.find({ budgetPeriodId: { $in: periodIds } }).lean()
      : Promise.resolve([]),
    periodIds.length > 0
      ? TransactionModel.find({ budgetPeriodId: { $in: periodIds } }).lean()
      : Promise.resolve([]),
    SavingsGoalModel.find({ budgetId }).lean(),
    AssetAccountModel.find({ budgetId, category: 'cash' }).lean()
  ]);

  const digest = computeWeeklyDigest({
    periodId: activePeriod ? activePeriod._id.toString() : null,
    periodLabel: activePeriod?.label ?? 'Mois en cours',
    startDate: activePeriod ? new Date(activePeriod.startDate) : now,
    endDate: activePeriod ? new Date(activePeriod.endDate) : now,
    remainingToLive: activePeriod?.summary?.remainingToLive ?? 0,
    remainingToAllocate: activePeriod?.summary?.remainingToAllocate ?? 0,
    plannedSavings: activePeriod?.summary?.plannedSavings ?? 0,
    fixedCharges: activeEnvelopes
      .filter((env) => env.pillar === 'fixed_charge')
      .map((env) => ({
        id: env._id.toString(),
        name: env.name,
        icon: env.icon,
        color: env.color,
        allocatedAmount: env.allocatedAmount,
        isPaid: Boolean(env.isPaid),
        dueDate: env.date ? new Date(env.date) : undefined
      })),
    variableEnvelopes: activeEnvelopes
      .filter((env) => env.pillar === 'variable_envelope')
      .map((env) => ({
        id: env._id.toString(),
        name: env.name,
        icon: env.icon,
        color: env.color,
        allocatedAmount: env.allocatedAmount,
        rolloverAmount: env.rolloverAmount ?? 0,
        spentOrPaidAmount: env.spentOrPaidAmount
      })),
    now
  });

  const balancedMonthsCount = periods.filter(
    (p) => (p.summary?.plannedIncome ?? 0) > 0 && Math.abs(p.summary?.remainingToAllocate ?? 1) < 0.01
  ).length;

  const cashAccountIds = new Set(cashAssets.map((a) => a._id.toString()));
  const liquidAssetsTotal = cashAssets.reduce((sum, a) => sum + Math.max(0, a.currentBalance), 0);
  const unlinkedGoalsTotal = goals
    .filter((g) => !g.assetAccountId || !cashAccountIds.has(g.assetAccountId.toString()))
    .reduce((sum, g) => sum + Math.max(0, g.currentAmount), 0);
  const emergencyFundTotal = liquidAssetsTotal + unlinkedGoalsTotal;
  const monthlyFixed = activePeriod?.summary?.plannedFixedCharges ?? 0;
  const emergencyMonthsCovered = monthlyFixed > 0 ? round2(emergencyFundTotal / monthlyFixed) : 0;

  const activeWeekSet = new Set<string>();
  for (const tx of recentTransactions) {
    if (tx.date) activeWeekSet.add(getIsoWeekKey(new Date(tx.date)));
  }
  for (const env of allEnvelopes) {
    if (env.isPaid && env.date) {
      activeWeekSet.add(getIsoWeekKey(new Date(env.date)));
    }
  }

  const reachedGoalsCount = goals.filter(
    (g) => g.targetAmount > 0 && g.currentAmount >= g.targetAmount
  ).length;
  const hasSavingsContribution =
    goals.some((g) => g.currentAmount > 0) ||
    allEnvelopes.some((e) => e.pillar === 'savings' && e.allocatedAmount > 0);

  const ageOfMoney = computeAgeOfMoneyFromFlows(
    allEnvelopes
      .filter((e) => e.pillar === 'income' && e.isPaid)
      .map((e) => ({
        date: e.date ? new Date(e.date) : new Date(e.createdAt),
        amount: e.allocatedAmount
      })),
    [
      ...allEnvelopes
        .filter((e) => e.pillar === 'fixed_charge' && e.isPaid)
        .map((e) => ({
          date: e.date ? new Date(e.date) : new Date(e.createdAt),
          amount: e.allocatedAmount
        })),
      ...recentTransactions
        .filter((t) => t.amount > 0)
        .map((t) => ({
          date: new Date(t.date),
          amount: t.amount
        }))
    ]
  );

  const milestones = computeHabitMilestones({
    balancedMonthsCount,
    emergencyMonthsCovered,
    activeWeeksCount: activeWeekSet.size,
    hasSavingsContribution,
    reachedGoalsCount,
    ageOfMoneyDays: ageOfMoney.ageDays
  });

  return { digest, milestones };
}

```

---

## `backend/src/services/zeroBasedAutoBalance.service.ts`

```ts
import { AppError } from '../middlewares/error.middleware';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface AutoBalanceTarget {
  envelopeId: string;
  name: string;
  icon: string;
  pillar: 'variable_envelope' | 'savings';
  currentAllocated: number;
  spentOrPaidAmount: number;
  availableMargin: number;
  suggestedDelta: number;
  newAllocated: number;
}

export interface AutoBalanceSuggestionResponse {
  periodId: string;
  remainingToAllocate: number;
  isBalanced: boolean;
  mode: 'surplus' | 'deficit' | 'balanced';
  recommended: AutoBalanceTarget | null;
  alternatives: AutoBalanceTarget[];
}

export async function getAutoBalanceSuggestion(
  periodId: string,
  userId: string
): Promise<AutoBalanceSuggestionResponse> {
  await assertPeriodAccess(periodId, userId);
  const period = await recalculatePeriodSummary(periodId);
  const remaining = roundCurrency(period.summary.remainingToAllocate);

  if (Math.abs(remaining) < 0.01) {
    return {
      periodId,
      remainingToAllocate: 0,
      isBalanced: true,
      mode: 'balanced',
      recommended: null,
      alternatives: [],
    };
  }

  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: periodId,
    pillar: { $in: ['savings', 'variable_envelope'] },
  }).lean<IEnvelope[]>();

  if (remaining > 0) {
    // Surplus : proposer épargne en priorité, puis variables
    const sorted = [...envelopes].sort((a, b) => {
      if (a.pillar === b.pillar) return 0;
      return a.pillar === 'savings' ? -1 : 1;
    });

    const targets: AutoBalanceTarget[] = sorted.map((env) => ({
      envelopeId: String(env._id),
      name: env.name,
      icon: env.icon || '💰',
      pillar: env.pillar as 'variable_envelope' | 'savings',
      currentAllocated: roundCurrency(env.allocatedAmount || 0),
      spentOrPaidAmount: roundCurrency(env.spentOrPaidAmount || 0),
      availableMargin: 0,
      suggestedDelta: remaining,
      newAllocated: roundCurrency((env.allocatedAmount || 0) + remaining),
    }));

    return {
      periodId,
      remainingToAllocate: remaining,
      isBalanced: false,
      mode: 'surplus',
      recommended: targets[0] ?? null,
      alternatives: targets.slice(1),
    };
  }

  // Déficit (remaining < 0) : ne jamais modifier fixed_charge ni descendre sous spentOrPaidAmount
  const deficit = Math.abs(remaining);
  const withMargin = envelopes
    .map((env) => {
      const current = roundCurrency(env.allocatedAmount || 0);
      const spent = roundCurrency(env.spentOrPaidAmount || 0);
      const margin = roundCurrency(Math.max(0, current - spent));
      return { env, current, spent, margin };
    })
    .filter((item) => item.margin > 0)
    .sort((a, b) => {
      // Variables avec la plus grande marge en priorité, puis savings en dernier recours
      if (a.env.pillar !== b.env.pillar) {
        return a.env.pillar === 'variable_envelope' ? -1 : 1;
      }
      return b.margin - a.margin;
    });

  const targets: AutoBalanceTarget[] = withMargin.map(({ env, current, spent, margin }) => {
    const reduction = roundCurrency(Math.min(deficit, margin));
    return {
      envelopeId: String(env._id),
      name: env.name,
      icon: env.icon || '🛒',
      pillar: env.pillar as 'variable_envelope' | 'savings',
      currentAllocated: current,
      spentOrPaidAmount: spent,
      availableMargin: margin,
      suggestedDelta: -reduction,
      newAllocated: roundCurrency(current - reduction),
    };
  });

  return {
    periodId,
    remainingToAllocate: remaining,
    isBalanced: false,
    mode: 'deficit',
    recommended: targets[0] ?? null,
    alternatives: targets.slice(1),
  };
}

export async function applyAutoBalance(
  periodId: string,
  userId: string,
  targetEnvelopeId: string,
  deltaAmount: number
) {
  await assertPeriodAccess(periodId, userId, { requireWrite: true });

  const envelope = await EnvelopeModel.findOne({
    _id: targetEnvelopeId,
    budgetPeriodId: periodId,
  });

  if (!envelope) {
    throw new AppError('Enveloppe cible introuvable.', 404);
  }
  if (envelope.pillar !== 'variable_envelope' && envelope.pillar !== 'savings') {
    throw new AppError('Seules les enveloppes variables et d’épargne peuvent être ajustées.', 400);
  }

  const nextAllocated = roundCurrency((envelope.allocatedAmount || 0) + deltaAmount);
  const spent = roundCurrency(envelope.spentOrPaidAmount || 0);
  if (nextAllocated < spent) {
    throw new AppError('Impossible de réduire sous le montant déjà dépensé.', 400);
  }

  envelope.allocatedAmount = nextAllocated;
  await envelope.save();

  const updatedPeriod = await recalculatePeriodSummary(periodId);
  return {
    envelopeId: String(envelope._id),
    newAllocated: nextAllocated,
    summary: updatedPeriod.summary,
  };
}

```

---

## `backend/src/services/zeroBasedBudget.service.ts`

```ts
import type { IEnvelope } from '../models/Envelope.model';

export type EnvelopeAmountInput = Pick<
  IEnvelope,
  'pillar' | 'allocatedAmount' | 'spentOrPaidAmount'
>;

export interface ZeroBasedCalculationResult {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
}

/**
 * Arrondit un montant financier à 2 décimales sans dérive IEEE 754 ni `-0`.
 */
export function roundCurrency(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

/**
 * Calcule les totaux par pilier et le « Restant à répartir » (Budget Base Zéro)
 * selon la formule : Revenus - Dépenses fixes - Enveloppes variables - Épargne.
 */
export function calculateZeroBasedSummary(
  envelopes: ReadonlyArray<EnvelopeAmountInput>
): ZeroBasedCalculationResult {
  let plannedIncome = 0;
  let plannedFixedCharges = 0;
  let plannedEnvelopes = 0;
  let plannedSavings = 0;
  let spentVariables = 0;

  for (const item of envelopes) {
    switch (item.pillar) {
      case 'income':
        plannedIncome += item.allocatedAmount;
        break;
      case 'fixed_charge':
        plannedFixedCharges += item.allocatedAmount;
        break;
      case 'variable_envelope':
        plannedEnvelopes += item.allocatedAmount;
        spentVariables += item.spentOrPaidAmount;
        break;
      case 'savings':
        plannedSavings += item.allocatedAmount;
        break;
    }
  }

  plannedIncome = roundCurrency(plannedIncome);
  plannedFixedCharges = roundCurrency(plannedFixedCharges);
  plannedEnvelopes = roundCurrency(plannedEnvelopes);
  plannedSavings = roundCurrency(plannedSavings);
  spentVariables = roundCurrency(spentVariables);

  const remainingToAllocate = roundCurrency(
    plannedIncome - plannedFixedCharges - plannedEnvelopes - plannedSavings
  );

  return {
    plannedIncome,
    plannedFixedCharges,
    plannedEnvelopes,
    plannedSavings,
    spentVariables,
    remainingToAllocate
  };
}

```
