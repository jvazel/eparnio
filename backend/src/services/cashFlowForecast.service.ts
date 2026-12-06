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
