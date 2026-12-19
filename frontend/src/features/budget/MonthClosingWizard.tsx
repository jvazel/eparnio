import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { StoryDeck, type StorySlide } from '../../components/ui/StoryDeck';
import { formatAmountToKeypadString, parseAmountString } from '../../components/ui/NumericKeypad';
import { translate, useTranslation } from '../../i18n';
import {
  getPeriodPredictions,
  type CloseEnvelopeAction,
  type CloseEnvelopeDecisionPayload,
  type CloseNextMonthAdjustmentPayload,
  type ClosePeriodPayload
} from '../../services/period.service';
import type { NextMonthCalibrationItem } from '../../types/prediction.types';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency, formatMonthLabel } from '../../utils/format';
import {
  isNextMonthCandidate,
  round2,
  type EnvelopeDecisionState,
  type NextMonthRowState
} from './closing/closingUtils';
import { MonthClosingNextMonthStep } from './closing/MonthClosingNextMonthStep';
import { MonthClosingSummaryStep } from './closing/MonthClosingSummaryStep';
import { MonthClosingSurplusStep } from './closing/MonthClosingSurplusStep';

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
  const [isEnvelopeAdjusted, setIsEnvelopeAdjusted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [decisions, setDecisions] = useState<Record<string, EnvelopeDecisionState>>({});
  const [nextRows, setNextRows] = useState<Record<string, NextMonthRowState>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [suggestedCalibration, setSuggestedCalibration] = useState<NextMonthCalibrationItem[]>([]);
  const [calibrationApplied, setCalibrationApplied] = useState(false);

  useEffect(() => {
    if (!isOpen || !period?.budgetId || !period?.id) {
      setSuggestedCalibration([]);
      setCalibrationApplied(false);
      return;
    }
    let cancelled = false;
    getPeriodPredictions(period.budgetId, period.id)
      .then((res) => {
        if (cancelled) return;
        const preds = res?.predictions;
        if (!preds?.hasEnoughHistory) {
          setSuggestedCalibration([]);
          return;
        }
        setSuggestedCalibration(
          preds.nextMonthCalibration.filter(
            (item) => item.reasonCode !== 'insufficient_history' && Math.abs(item.delta) >= 5
          )
        );
      })
      .catch(() => {
        if (!cancelled) setSuggestedCalibration([]);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, period?.budgetId, period?.id]);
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
    setStoryIndex(0);
    setViewMode(defaultMode);
    setStoryBulkAction('rollover_next_month');
    setIsEnvelopeAdjusted(false);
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
            disabled={isEnvelopeAdjusted}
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
              setIsEnvelopeAdjusted(true);
            }}
          >
            {isEnvelopeAdjusted
              ? `✓ Ajusté à ${formatCurrency(Math.max(0, round2(envelopeToAdjust.envelope.spentOrPaidAmount)))} pour ${nextMonthLabel}`
              : `Ajuster à ${formatCurrency(Math.max(0, round2(envelopeToAdjust.envelope.spentOrPaidAmount)))} pour ${nextMonthLabel}`}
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
        </div>
      )
    }
  ];

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('closingTitle', { period: period.label })}
      errorMessage={errorMessage}
    >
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
          <MonthClosingSummaryStep
            keptCount={keptCount}
            variableStatuses={variableStatuses}
            netVariableSavings={netVariableSavings}
            savingsRate={savingsRate}
            onNext={() => {
              setErrorMessage(null);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <MonthClosingSurplusStep
            formId={formId}
            surplusEnvelopes={surplusEnvelopes}
            surplusSummary={surplusSummary}
            decisions={decisions}
            goals={goals}
            errorMessage={errorMessage}
            onDecisionActionChange={handleDecisionActionChange}
            onDecisionGoalChange={handleDecisionGoalChange}
            onPrev={() => {
              setErrorMessage(null);
              setStep(1);
            }}
            onNext={handleValidateStep2}
          />
        )}

        {step === 3 && (
          <MonthClosingNextMonthStep
            formId={formId}
            nextMonthLabel={nextMonthLabel}
            nextMonthSummary={nextMonthSummary}
            carryoverCandidates={carryoverCandidates}
            surplusEnvelopes={surplusEnvelopes}
            decisions={decisions}
            nextRows={nextRows}
            isSubmitting={isSubmitting}
            errorMessage={errorMessage}
            onUpdateRow={(envelopeId, nextRow) =>
              setNextRows((prev) => ({ ...prev, [envelopeId]: nextRow }))
            }
            onPrev={() => {
              setErrorMessage(null);
              setStep(2);
            }}
            suggestedCalibrationCount={suggestedCalibration.length}
            calibrationApplied={calibrationApplied}
            onApplySuggestedCalibration={() => {
              setNextRows((prev) => {
                const updated = { ...prev };
                for (const item of suggestedCalibration) {
                  if (updated[item.envelopeId]) {
                    updated[item.envelopeId] = {
                      ...updated[item.envelopeId],
                      amountInput: formatAmountToKeypadString(item.suggestedAllocated)
                    };
                  }
                }
                return updated;
              });
              setCalibrationApplied(true);
            }}
          />
        )}
        </>
        )}
      </form>
    </BottomSheet>
  );
}
