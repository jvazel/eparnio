import { CalendarClock, Minus, Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { computeGoalForecast } from '../../utils/goalForecast';

export interface GoalForecastSheetProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoalItem | null;
  monthlySaved: number;
  onApplyContribution?: (goal: SavingsGoalItem) => void;
}

/**
 * Tiroir Mobile-First (ancré par le bas via BottomSheet) permettant de simuler
 * l'impact d'un versement mensuel sur la date d'atteinte d'un objectif d'épargne.
 */
export function GoalForecastSheet({
  isOpen,
  onClose,
  goal,
  monthlySaved,
  onApplyContribution
}: GoalForecastSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const initialPace = Math.max(10, Math.round(monthlySaved > 0 ? monthlySaved : 50));
  const [simulatedAmount, setSimulatedAmount] = useState<number>(initialPace);

  useEffect(() => {
    if (isOpen && goal) {
      setSimulatedAmount(Math.max(10, Math.round(monthlySaved > 0 ? monthlySaved : 50)));
    }
  }, [isOpen, goal, monthlySaved]);

  if (!goal) {
    return null;
  }

  const maxSlider = Math.max(
    500,
    Math.ceil(Math.max(goal.targetAmount - goal.currentAmount, monthlySaved * 3, 500) / 50) * 50
  );

  const forecast = computeGoalForecast({
    targetAmount: goal.targetAmount,
    currentAmount: goal.currentAmount,
    monthlySaved,
    deadline: goal.deadline,
    simulatedMonthlyAmount: simulatedAmount
  });

  const deltaVsCurrent = Math.round(simulatedAmount - monthlySaved);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('forecastTitle', { name: goal.name })}>
      <div className="space-y-4 pb-6">
        {/* Rappel de l'objectif */}
        <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
          <div className="flex items-center gap-2.5">
            <span className="text-xl" aria-hidden="true">
              {goal.icon}
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-50">{goal.name}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('forecastRemainingPrefix')}{' '}
                <strong data-sensitive-amount="true" className="tabular-nums">
                  {formatCurrency(forecast.remainingAmount)}
                </strong>
              </p>
            </div>
          </div>
          <span
            data-sensitive-amount="true"
            className="text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200"
          >
            {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
          </span>
        </div>

        {/* Résultat projeté en direct */}
        <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-center dark:border-violet-900/50 dark:bg-violet-950/30">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            <span>{t('forecastEstimatedDate')}</span>
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
            {forecast.estimatedDateLabel ?? '—'}
          </p>
          {forecast.monthsRemaining !== null && forecast.monthsRemaining > 0 ? (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t('forecastInMonths', { count: forecast.monthsRemaining })}
            </p>
          ) : null}

          {forecast.monthsSavedVsBase > 0 ? (
            <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t('forecastMonthsSaved', { count: forecast.monthsSavedVsBase })}
            </p>
          ) : null}

          {forecast.requiredMonthlyForDeadline !== null ? (
            <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
              {t('forecastRequiredMonthlyPrefix')}{' '}
              <strong data-sensitive-amount="true" className="tabular-nums">
                {t('forecastPerMonth', { amount: formatCurrency(forecast.requiredMonthlyForDeadline) })}
              </strong>
            </p>
          ) : null}
        </div>

        {/* Curseur interactif */}
        <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {t('forecastSimulatedMonthly')}
            </span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              <span data-sensitive-amount="true">
                {t('forecastPerMonth', { amount: formatCurrency(simulatedAmount) })}
              </span>
              {monthlySaved > 0 && deltaVsCurrent !== 0 ? (
                <span
                  className={`ml-1 text-[11px] ${
                    deltaVsCurrent > 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  ({deltaVsCurrent > 0 ? '+' : ''}
                  {deltaVsCurrent} €)
                </span>
              ) : null}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={simulatedAmount <= 10}
              onClick={() => setSimulatedAmount((prev) => Math.max(10, prev - 10))}
              aria-label={t('forecastDecreaseAria')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <input
              type="range"
              min={10}
              max={maxSlider}
              step={10}
              value={simulatedAmount}
              aria-label={t('forecastSimulatedMonthly')}
              onChange={(e) => setSimulatedAmount(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer accent-violet-600"
            />

            <button
              type="button"
              disabled={simulatedAmount >= maxSlider}
              onClick={() => setSimulatedAmount((prev) => Math.min(maxSlider, prev + 10))}
              aria-label={t('forecastIncreaseAria')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {onApplyContribution ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onApplyContribution(goal);
            }}
            className="min-h-12 w-full rounded-2xl bg-eparnio-blue py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
          >
            {t('forecastApplyNow')}
          </button>
        ) : null}
      </div>
    </BottomSheet>
  );
}
