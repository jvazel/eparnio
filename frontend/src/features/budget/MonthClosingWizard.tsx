import { AlertTriangle, CheckCircle2, Lock, PiggyBank, RefreshCw, Sparkles } from 'lucide-react';
import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { StoryDeck, type StorySlide } from '../../components/ui/StoryDeck';
import { formatAmountToKeypadString, parseAmountString, sanitizeTypedAmount } from '../../components/ui/NumericKeypad';
import { translate, useTranslation } from '../../i18n';
import type {
  CloseEnvelopeAction,
  CloseEnvelopeDecisionPayload,
  CloseNextMonthAdjustmentPayload,
  ClosePeriodPayload
} from '../../services/period.service';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency, formatMonthLabel } from '../../utils/format';

export interface MonthClosingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  period: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  isSubmitting?: boolean;
  defaultMode?: 'stories' | 'detailed';
  onConfirmClose: (payload: ClosePeriodPayload) => Promise<void> | void;
}

interface EnvelopeDecisionState {
  action: CloseEnvelopeAction;
  goalId: string;
}

interface NextMonthRowState {
  include: boolean;
  amountInput: string;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function isNextMonthCandidate(
  item: EnvelopeItem,
  nextYear: number,
  nextMonth: number
): boolean {
  if (item.pillar === 'variable_envelope') {
    return true;
  }
  if (!item.isRecurring) {
    return false;
  }
  const freq = item.recurrenceFrequency ?? 'monthly';
  if (freq !== 'monthly') {
    return false;
  }
  if (typeof item.recurrenceRemainingCount === 'number' && item.recurrenceRemainingCount <= 1) {
    return false;
  }
  if (item.recurrenceEndDate) {
    const sourceDate = new Date(item.date);
    const daysInNext = new Date(Date.UTC(nextYear, nextMonth, 0)).getUTCDate();
    const day = Math.min(sourceDate.getUTCDate(), daysInNext);
    const targetMs = Date.UTC(nextYear, nextMonth - 1, day, 12, 0, 0, 0);
    const end = new Date(item.recurrenceEndDate);
    const endOfDayUtc = Date.UTC(
      end.getUTCFullYear(),
      end.getUTCMonth(),
      end.getUTCDate(),
      23,
      59,
      59,
      999
    );
    if (targetMs > endOfDayUtc) {
      return false;
    }
  }
  return true;
}

/**
 * Assistant guidé Mobile-First en 3 étapes pour clôturer le mois :
 * 1. Bilan du cycle, 2. Affectation des surplus, 3. Aperçu et ajustement du mois suivant.
 */
export function MonthClosingWizard({
  isOpen,
  onClose,
  period,
  envelopes,
  goals,
  isSubmitting = false,
  defaultMode = 'stories',
  onConfirmClose
}: MonthClosingWizardProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const [viewMode, setViewMode] = useState<'stories' | 'detailed'>(defaultMode);
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyBulkAction, setStoryBulkAction] = useState<CloseEnvelopeAction>('rollover_next_month');
  const [storyBulkGoalId, setStoryBulkGoalId] = useState<string>(goals[0]?.id ?? '');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [decisions, setDecisions] = useState<Record<string, EnvelopeDecisionState>>({});
  const [nextRows, setNextRows] = useState<Record<string, NextMonthRowState>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const formId = useId();

  const nextCycle = useMemo(() => {
    if (!period) {
      const now = new Date();
      return { year: now.getFullYear(), month: now.getMonth() + 1 };
    }
    return period.month === 12
      ? { year: period.year + 1, month: 1 }
      : { year: period.year, month: period.month + 1 };
  }, [period]);

  const nextMonthLabel = useMemo(
    () => formatMonthLabel(new Date(nextCycle.year, nextCycle.month - 1, 1)),
    [nextCycle.month, nextCycle.year]
  );

  const variableStatuses = useMemo(
    () =>
      envelopes
        .filter((item) => item.pillar === 'variable_envelope')
        .sort((a, b) => a.order - b.order)
        .map((item) => {
          const available = round2(item.allocatedAmount + (item.rolloverAmount ?? 0));
          const remaining = round2(available - item.spentOrPaidAmount);
          return {
            envelope: item,
            available,
            remaining,
            isKept: remaining >= 0
          };
        }),
    [envelopes]
  );

  const surplusEnvelopes = useMemo(
    () => variableStatuses.filter((item) => item.remaining >= 0.01),
    [variableStatuses]
  );

  const carryoverCandidates = useMemo(
    () =>
      envelopes
        .filter((item) => isNextMonthCandidate(item, nextCycle.year, nextCycle.month))
        .sort((a, b) => {
          const orderMap = { income: 0, fixed_charge: 1, variable_envelope: 2, savings: 3 };
          const diff = orderMap[a.pillar] - orderMap[b.pillar];
          return diff !== 0 ? diff : a.order - b.order;
        }),
    [envelopes, nextCycle.month, nextCycle.year]
  );

  useEffect(() => {
    if (!isOpen || !period) return;
    setStep(1);
    setErrorMessage(null);

    const defaultGoalId = goals[0]?.id ?? '';
    const initialDecisions: Record<string, EnvelopeDecisionState> = {};
    for (const entry of variableStatuses) {
      if (entry.remaining < 0.01) continue;
      initialDecisions[entry.envelope.id] = {
        action: entry.envelope.rolloverEnabled ? 'rollover_next_month' : 'reset_zero',
        goalId: defaultGoalId
      };
    }
    setDecisions(initialDecisions);

    const initialNextRows: Record<string, NextMonthRowState> = {};
    for (const item of carryoverCandidates) {
      initialNextRows[item.id] = {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
    }
    setNextRows(initialNextRows);
  }, [isOpen, period, variableStatuses, carryoverCandidates, goals]);

  const keptCount = useMemo(
    () => variableStatuses.filter((item) => item.isKept).length,
    [variableStatuses]
  );

  const netVariableSavings = useMemo(
    () => round2(variableStatuses.reduce((sum, item) => sum + item.remaining, 0)),
    [variableStatuses]
  );

  const savingsRate = useMemo(() => {
    if (!period || period.summary.plannedIncome <= 0) return 0;
    return (
      Math.round((period.summary.plannedSavings / period.summary.plannedIncome) * 1000) / 10
    );
  }, [period]);

  const surplusSummary = useMemo(() => {
    let rollover = 0;
    let savings = 0;
    let reset = 0;
    for (const entry of surplusEnvelopes) {
      const choice = decisions[entry.envelope.id]?.action ?? 'reset_zero';
      if (choice === 'rollover_next_month') {
        rollover = round2(rollover + entry.remaining);
      } else if (choice === 'transfer_to_goal') {
        savings = round2(savings + entry.remaining);
      } else {
        reset = round2(reset + entry.remaining);
      }
    }
    return { rollover, savings, reset };
  }, [decisions, surplusEnvelopes]);

  const nextMonthSummary = useMemo(() => {
    let plannedIncome = 0;
    let plannedOutflows = 0;
    for (const item of carryoverCandidates) {
      const state = nextRows[item.id] ?? {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
      if (!state.include) continue;
      const amount = parseAmountString(state.amountInput);
      if (item.pillar === 'income') {
        plannedIncome = round2(plannedIncome + amount);
      } else {
        plannedOutflows = round2(plannedOutflows + amount);
      }
    }
    return {
      plannedIncome,
      plannedOutflows,
      remainingToAllocate: round2(plannedIncome - plannedOutflows)
    };
  }, [carryoverCandidates, nextRows]);

  if (!period) {
    return null;
  }

  const handleDecisionActionChange = (envelopeId: string, action: CloseEnvelopeAction) => {
    setErrorMessage(null);
    setDecisions((prev) => ({
      ...prev,
      [envelopeId]: {
        action,
        goalId: prev[envelopeId]?.goalId || goals[0]?.id || ''
      }
    }));
  };

  const handleDecisionGoalChange = (envelopeId: string, goalId: string) => {
    setErrorMessage(null);
    setDecisions((prev) => ({
      ...prev,
      [envelopeId]: {
        action: prev[envelopeId]?.action ?? 'transfer_to_goal',
        goalId
      }
    }));
  };

  const handleValidateStep2 = () => {
    for (const entry of surplusEnvelopes) {
      const decision = decisions[entry.envelope.id];
      if (decision?.action === 'transfer_to_goal' && !decision.goalId) {
        setErrorMessage(t('closingSelectGoalError', { name: entry.envelope.name }));
        return;
      }
    }
    setErrorMessage(null);
    setStep(3);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const envelopeDecisions: CloseEnvelopeDecisionPayload[] = surplusEnvelopes.map((entry) => {
      const choice = decisions[entry.envelope.id];
      const action = choice?.action ?? 'reset_zero';
      return {
        envelopeId: entry.envelope.id,
        action,
        ...(action === 'transfer_to_goal' && choice?.goalId ? { goalId: choice.goalId } : {})
      };
    });

    for (const decision of envelopeDecisions) {
      if (decision.action === 'transfer_to_goal' && !decision.goalId) {
        setErrorMessage(t('closingSelectGoalAllError'));
        setStep(2);
        return;
      }
    }

    const nextMonthAdjustments: CloseNextMonthAdjustmentPayload[] = [];
    for (const item of carryoverCandidates) {
      const state = nextRows[item.id] ?? {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
      const amount = parseAmountString(state.amountInput);
      if (state.include && (Number.isNaN(amount) || amount < 0)) {
        setErrorMessage(t('closingInvalidAmountError', { name: item.name }));
        return;
      }
      nextMonthAdjustments.push({
        sourceEnvelopeId: item.id,
        allocatedAmount: amount,
        include: state.include
      });
    }

    try {
      await onConfirmClose({
        envelopeDecisions,
        nextMonthAdjustments
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('closingErrorFallback')
      );
    }
  };

  const wizardSteps = [
    { id: 1 as const, label: t('closingStep1Label') },
    { id: 2 as const, label: t('closingStep2Label') },
    { id: 3 as const, label: t('closingStep3Label') }
  ];

  // Enveloppe la plus dépassée ou la plus sous-consommée pour la slide 2/4
  const envelopeToAdjust = useMemo(() => {
    if (variableStatuses.length === 0) return null;
    const exceeded = variableStatuses
      .filter((item) => item.remaining < 0)
      .sort((a, b) => a.remaining - b.remaining);
    if (exceeded[0]) return exceeded[0];
    return [...variableStatuses].sort((a, b) => b.remaining - a.remaining)[0] ?? null;
  }, [variableStatuses]);

  const applyGlobalSurplusDecision = (action: CloseEnvelopeAction, goalId?: string) => {
    setStoryBulkAction(action);
    const resolvedGoalId = goalId ?? storyBulkGoalId ?? goals[0]?.id ?? '';
    if (goalId !== undefined) {
      setStoryBulkGoalId(goalId);
    }
    setDecisions((prev) => {
      const next = { ...prev };
      for (const { envelope, remaining } of variableStatuses) {
        if (remaining > 0) {
          next[envelope.id] = {
            action,
            goalId: action === 'transfer_to_goal' ? resolvedGoalId : ''
          };
        }
      }
      return next;
    });
  };

  const storySlides: StorySlide[] = [
    {
      id: 'closing-wins',
      tone: 'emerald',
      eyebrow: `Bilan · ${period.label}`,
      title: 'Ce qui a bien marché',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm dark:bg-slate-800/80">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t('closingEnvelopesKept')}
              </p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
                {keptCount} / {variableStatuses.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm dark:bg-slate-800/80">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t('closingSavingsRate')}
              </p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-violet-600 dark:text-violet-300">
                {savingsRate} %
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 p-4 text-center shadow-sm dark:bg-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Surplus dégagé sur vos enveloppes
            </p>
            <p
              className={`mt-1 text-3xl font-extrabold tabular-nums ${
                netVariableSavings >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {netVariableSavings >= 0
                ? `+ ${formatCurrency(netVariableSavings)}`
                : formatCurrency(netVariableSavings)}
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'closing-adjust',
      tone: 'amber',
      eyebrow: `Ajustement · ${nextMonthLabel}`,
      title: 'Enveloppe à ajuster',
      content: envelopeToAdjust ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/90 p-4 shadow-sm dark:bg-slate-800/80">
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-2xl" aria-hidden="true">
                {envelopeToAdjust.envelope.icon}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                  {envelopeToAdjust.envelope.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {envelopeToAdjust.remaining < 0
                    ? `Dépassée de ${formatCurrency(Math.abs(envelopeToAdjust.remaining))}`
                    : `Excédent de ${formatCurrency(envelopeToAdjust.remaining)}`}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
              {formatCurrency(envelopeToAdjust.envelope.allocatedAmount)}
            </span>
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              const suggested = Math.max(
                0,
                round2(envelopeToAdjust.envelope.spentOrPaidAmount)
              );
              setNextRows((prev) => ({
                ...prev,
                [envelopeToAdjust.envelope.id]: {
                  include: true,
                  amountInput: formatAmountToKeypadString(suggested)
                }
              }));
            }}
          >
            Ajuster à {formatCurrency(Math.max(0, round2(envelopeToAdjust.envelope.spentOrPaidAmount)))} pour {nextMonthLabel}
          </Button>
        </div>
      ) : (
        <p className="rounded-2xl bg-white/90 p-4 text-xs text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
          {t('closingNoVariableEnvelopes')}
        </p>
      )
    },
    {
      id: 'closing-surplus',
      tone: 'violet',
      eyebrow: 'Décision rapide',
      title: 'Que faire du surplus ?',
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {(
              [
                { value: 'rollover_next_month', label: '🔄 Tout reporter au mois suivant' },
                { value: 'transfer_to_goal', label: '🐷 Verser vers un objectif d’épargne' },
                { value: 'reset_zero', label: '✨ Remettre les enveloppes à zéro' }
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={storyBulkAction === option.value}
                disabled={option.value === 'transfer_to_goal' && goals.length === 0}
                onClick={() => applyGlobalSurplusDecision(option.value)}
                className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-colors disabled:opacity-40 ${
                  storyBulkAction === option.value
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {storyBulkAction === 'transfer_to_goal' && goals.length > 0 && (
            <select
              aria-label={translate('common.a11y.targetSavingsGoal')}
              value={storyBulkGoalId || goals[0]?.id || ''}
              onChange={(event) =>
                applyGlobalSurplusDecision('transfer_to_goal', event.target.value)
              }
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
            >
              {goals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.icon} {goal.name}
                </option>
              ))}
            </select>
          )}
        </div>
      )
    },
    {
      id: 'closing-confirm',
      tone: 'sky',
      eyebrow: `Cap sur ${nextMonthLabel}`,
      title: `Prêt pour ${nextMonthLabel} !`,
      content: (
        <div className="space-y-3 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Votre cycle <strong>{period.label}</strong> va être clôturé et vos enveloppes & charges récurrentes seront reconduites pour <strong>{nextMonthLabel}</strong>.
          </p>
          {errorMessage ? (
            <p
              role="alert"
              className="rounded-2xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
            >
              {errorMessage}
            </p>
          ) : null}
        </div>
      )
    }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('closingTitle', { period: period.label })}>
      <form id={formId} method="post" noValidate onSubmit={handleSubmit} className="space-y-4 pb-6">
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'stories' ? 'detailed' : 'stories'))}
            className="text-xs font-semibold text-violet-600 underline-offset-2 hover:underline dark:text-violet-300"
          >
            {viewMode === 'stories' ? 'Passer en mode détaillé' : 'Revenir aux Stories guidées'}
          </button>
        </div>

        {viewMode === 'stories' ? (
          <StoryDeck
            slides={storySlides}
            activeIndex={storyIndex}
            onChangeIndex={setStoryIndex}
            finalAction={
              <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
                {isSubmitting ? t('closingSubmitting') : `Clôturer et démarrer ${nextMonthLabel}`}
              </Button>
            }
          />
        ) : (
        <>
        <nav aria-label={t('closingNavAria')}>
          <ol className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/90">
            {wizardSteps.map((item) => {
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              return (
                <li
                  key={item.id}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex min-h-10 items-center justify-center rounded-xl px-2 text-center text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-900 dark:text-violet-300'
                      : isDone
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.label}
                </li>
              );
            })}
          </ol>
        </nav>

        {step === 1 && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('closingEnvelopesKept')}
                </p>
                <p className="mt-1 text-base font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {keptCount} / {variableStatuses.length}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('closingNetSavings')}
                </p>
                <p
                  className={`mt-1 text-sm font-bold tabular-nums ${
                    netVariableSavings >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {formatCurrency(netVariableSavings)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('closingSavingsRate')}
                </p>
                <p className="mt-1 text-base font-bold tabular-nums text-violet-700 dark:text-violet-300">
                  {savingsRate} %
                </p>
              </div>
            </div>

            {variableStatuses.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {t('closingNoVariableEnvelopes')}
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('closingEnvelopesSummaryHeading')}
                </p>
                <ul className="space-y-2">
                  {variableStatuses.map(({ envelope, remaining, isKept }) => (
                    <li
                      key={envelope.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span aria-hidden="true" className="text-lg">
                          {envelope.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                            {envelope.name}
                          </p>
                          <p
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                              isKept
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {isKept ? (
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{isKept ? t('closingStatusKept') : t('closingStatusExceeded')}</span>
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-sm font-bold tabular-nums ${
                          remaining >= 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {remaining >= 0 ? `+ ${formatCurrency(remaining)}` : formatCurrency(remaining)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button
              type="button"
              variant="primary"
              fullWidth
              enterKeyHint="next"
              onClick={() => {
                setErrorMessage(null);
                setStep(2);
              }}
            >
              {t('closingNextButton')}
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            {surplusEnvelopes.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                {t('closingNoSurplus')}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-violet-100 bg-violet-50/70 p-2.5 text-center text-[11px] dark:border-violet-900/60 dark:bg-violet-950/40">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">
                      {t('closingSurplusRolledOver')}
                    </p>
                    <p className="font-bold tabular-nums text-violet-700 dark:text-violet-300">
                      {formatCurrency(surplusSummary.rollover)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">
                      {t('closingSurplusSaved')}
                    </p>
                    <p className="font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                      {formatCurrency(surplusSummary.savings)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">
                      {t('closingSurplusReset')}
                    </p>
                    <p className="font-bold tabular-nums text-slate-700 dark:text-slate-200">
                      {formatCurrency(surplusSummary.reset)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {surplusEnvelopes.map(({ envelope, remaining }) => {
                    const currentDecision = decisions[envelope.id] ?? {
                      action: 'reset_zero' as CloseEnvelopeAction,
                      goalId: goals[0]?.id ?? ''
                    };
                    return (
                      <fieldset
                        key={envelope.id}
                        className="space-y-2 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <legend className="sr-only">
                          {t('closingAssignSurplusLegend', { name: envelope.name })}
                        </legend>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-50">
                            <span aria-hidden="true">{envelope.icon}</span>
                            <span className="truncate">{envelope.name}</span>
                          </span>
                          <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            + {formatCurrency(remaining)}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              {
                                id: 'rollover_next_month',
                                label: t('closingActionRollover'),
                                disabled: false
                              },
                              {
                                id: 'transfer_to_goal',
                                label: t('closingActionSave'),
                                disabled: goals.length === 0
                              },
                              {
                                id: 'reset_zero',
                                label: t('closingActionReset'),
                                disabled: false
                              }
                            ] as const
                          ).map((option) => {
                            const selected = currentDecision.action === option.id;
                            return (
                              <label
                                key={option.id}
                                className={`flex min-h-11 items-center justify-center rounded-xl border px-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                                  option.disabled
                                    ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-500'
                                    : selected
                                      ? 'cursor-pointer border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                      : 'cursor-pointer border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`decision-${envelope.id}`}
                                  value={option.id}
                                  disabled={option.disabled}
                                  checked={selected}
                                  onChange={() => handleDecisionActionChange(envelope.id, option.id)}
                                  className="sr-only"
                                />
                                <span>{option.label}</span>
                              </label>
                            );
                          })}
                        </div>

                        {goals.length === 0 && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {t('closingCreateGoalHint')}
                          </p>
                        )}

                        {currentDecision.action === 'transfer_to_goal' && goals.length > 0 && (
                          <div>
                            <label
                              htmlFor={`${formId}-goal-${envelope.id}`}
                              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                              <PiggyBank className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              <span>{t('closingTargetGoalLabel', { name: envelope.name })}</span>
                            </label>
                            <select
                              id={`${formId}-goal-${envelope.id}`}
                              value={currentDecision.goalId}
                              onChange={(event) =>
                                handleDecisionGoalChange(envelope.id, event.target.value)
                              }
                              className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                            >
                              {goals.map((goal) => (
                                <option key={goal.id} value={goal.id}>
                                  {goal.icon} {goal.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </fieldset>
                    );
                  })}
                </div>
              </>
            )}

            {errorMessage && (
              <p
                role="alert"
                className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
              >
                {errorMessage}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="secondary"
                enterKeyHint="previous"
                onClick={() => {
                  setErrorMessage(null);
                  setStep(1);
                }}
              >
                {t('closingPrevButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                enterKeyHint="next"
                onClick={handleValidateStep2}
              >
                {t('closingNextButton')}
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50/90 to-blue-50/80 p-3 dark:border-violet-900/60 dark:from-violet-950/50 dark:to-blue-950/40">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {t('closingNextMonthPreview', { month: nextMonthLabel })}
                </span>
                <span
                  className={`font-bold tabular-nums ${
                    Math.abs(nextMonthSummary.remainingToAllocate) < 0.01
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : nextMonthSummary.remainingToAllocate < 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  {t('closingRemainingToAllocate', {
                    amount: formatCurrency(nextMonthSummary.remainingToAllocate)
                  })}
                </span>
              </div>
              <p className="mt-1 text-[11px] tabular-nums text-slate-600 dark:text-slate-300">
                {t('closingNextMonthFlows', {
                  income: formatCurrency(nextMonthSummary.plannedIncome),
                  outflows: formatCurrency(nextMonthSummary.plannedOutflows)
                })}
              </p>
            </div>

            {carryoverCandidates.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                {t('closingNoCarryover')}
              </div>
            ) : (
              <div className="space-y-2">
                {carryoverCandidates.map((item) => {
                  const rowState = nextRows[item.id] ?? {
                    include: true,
                    amountInput: formatAmountToKeypadString(item.allocatedAmount)
                  };
                  const surplusInfo = surplusEnvelopes.find((entry) => entry.envelope.id === item.id);
                  const willRollover =
                    surplusInfo && decisions[item.id]?.action === 'rollover_next_month';
                  const rowCheckboxId = `${formId}-include-${item.id}`;
                  const rowAmountId = `${formId}-amount-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border px-3 py-2.5 transition-colors ${
                        rowState.include
                          ? 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900'
                          : 'border-slate-100 bg-slate-50 opacity-65 dark:border-slate-800 dark:bg-slate-900/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={rowCheckboxId}
                          className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2.5"
                        >
                          <input
                            id={rowCheckboxId}
                            type="checkbox"
                            checked={rowState.include}
                            onChange={(event) =>
                              setNextRows((prev) => ({
                                ...prev,
                                [item.id]: {
                                  ...rowState,
                                  include: event.target.checked
                                }
                              }))
                            }
                            className="h-5 w-5 shrink-0 rounded border-slate-300 text-violet-600 focus:ring-violet-500 dark:border-slate-600 dark:bg-slate-800"
                          />
                          <span aria-hidden="true">{item.icon}</span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                              {item.name}
                            </p>
                            {willRollover && surplusInfo ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                {t('closingRolledOverTag', {
                                  amount: formatCurrency(surplusInfo.remaining)
                                })}
                              </span>
                            ) : item.isRecurring ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                                {t('closingRecurringTag')}
                              </span>
                            ) : null}
                          </div>
                        </label>

                        <div className="flex shrink-0 items-center gap-1">
                          <label htmlFor={rowAmountId} className="sr-only">
                            {t('closingAmountForAria', { name: item.name })}
                          </label>
                          <input
                            id={rowAmountId}
                            type="text"
                            inputMode="decimal"
                            disabled={!rowState.include}
                            value={rowState.amountInput}
                            onChange={(event) =>
                              setNextRows((prev) => ({
                                ...prev,
                                [item.id]: {
                                  ...rowState,
                                  amountInput: sanitizeTypedAmount(event.target.value)
                                }
                              }))
                            }
                            className="min-h-11 w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-right text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                          />
                          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            €
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {errorMessage && (
              <p
                role="alert"
                className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
              >
                {errorMessage}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Button
                type="button"
                variant="secondary"
                enterKeyHint="previous"
                disabled={isSubmitting}
                onClick={() => {
                  setErrorMessage(null);
                  setStep(2);
                }}
              >
                {t('closingPrevButton')}
              </Button>
              <Button
                type="submit"
                variant="primary"
                enterKeyHint="done"
                disabled={isSubmitting}
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                {isSubmitting
                  ? t('closingSubmitting')
                  : t('closingConfirmButton', { month: nextMonthLabel })}
              </Button>
            </div>
          </div>
        )}
        </>
        )}
      </form>
    </BottomSheet>
  );
}
