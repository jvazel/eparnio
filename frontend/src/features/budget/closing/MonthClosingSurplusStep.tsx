import { PiggyBank } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { CloseEnvelopeAction } from '../../../services/period.service';
import type { SavingsGoalItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import type { EnvelopeDecisionState, VariableEnvelopeStatus } from './closingUtils';

export interface MonthClosingSurplusStepProps {
  formId: string;
  surplusEnvelopes: VariableEnvelopeStatus[];
  surplusSummary: {
    rollover: number;
    savings: number;
    reset: number;
  };
  decisions: Record<string, EnvelopeDecisionState>;
  goals: SavingsGoalItem[];
  errorMessage: string | null;
  onDecisionActionChange: (envelopeId: string, action: CloseEnvelopeAction) => void;
  onDecisionGoalChange: (envelopeId: string, goalId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MonthClosingSurplusStep({
  formId,
  surplusEnvelopes,
  surplusSummary,
  decisions,
  goals,
  errorMessage,
  onDecisionActionChange,
  onDecisionGoalChange,
  onPrev,
  onNext
}: MonthClosingSurplusStepProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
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
                            onChange={() => onDecisionActionChange(envelope.id, option.id)}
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
                          onDecisionGoalChange(envelope.id, event.target.value)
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
          onClick={onPrev}
        >
          {t('closingPrevButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          enterKeyHint="next"
          onClick={onNext}
        >
          {t('closingNextButton')}
        </Button>
      </div>
    </div>
  );
}
