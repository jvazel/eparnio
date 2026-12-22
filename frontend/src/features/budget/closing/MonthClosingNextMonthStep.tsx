import { Lock, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import {
  formatAmountToKeypadString,
  sanitizeTypedAmount
} from '../../../components/ui/NumericKeypad';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import type {
  EnvelopeDecisionState,
  NextMonthRowState,
  VariableEnvelopeStatus
} from './closingUtils';

export interface MonthClosingNextMonthStepProps {
  formId: string;
  nextMonthLabel: string;
  nextMonthSummary: {
    plannedIncome: number;
    plannedOutflows: number;
    remainingToAllocate: number;
  };
  carryoverCandidates: EnvelopeItem[];
  surplusEnvelopes: VariableEnvelopeStatus[];
  decisions: Record<string, EnvelopeDecisionState>;
  nextRows: Record<string, NextMonthRowState>;
  isSubmitting: boolean;
  errorMessage: string | null;
  onUpdateRow: (envelopeId: string, nextRow: NextMonthRowState) => void;
  onPrev: () => void;
  suggestedCalibrationCount?: number;
  calibrationApplied?: boolean;
  onApplySuggestedCalibration?: () => void;
  suggestedSeasonalSinkingFund?: number;
  seasonalSinkingFundApplied?: boolean;
  onApplySeasonalSinkingFund?: () => void;
}

export function MonthClosingNextMonthStep({
  formId,
  nextMonthLabel,
  nextMonthSummary,
  carryoverCandidates,
  surplusEnvelopes,
  decisions,
  nextRows,
  isSubmitting,
  errorMessage,
  onUpdateRow,
  onPrev,
  suggestedCalibrationCount = 0,
  calibrationApplied = false,
  onApplySuggestedCalibration,
  suggestedSeasonalSinkingFund = 0,
  seasonalSinkingFundApplied = false,
  onApplySeasonalSinkingFund
}: MonthClosingNextMonthStepProps) {
  const { t, language } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      {suggestedCalibrationCount > 0 && onApplySuggestedCalibration && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span className="truncate font-semibold text-emerald-900 dark:text-emerald-200">
              {calibrationApplied
                ? language === 'en'
                  ? 'Suggested calibration applied'
                  : 'Calibrage suggéré appliqué'
                : language === 'en'
                  ? `${suggestedCalibrationCount} ceiling(s) suggested from history`
                  : `${suggestedCalibrationCount} plafond(s) suggéré(s) selon l’historique`}
            </span>
          </div>
          {!calibrationApplied && (
            <button
              type="button"
              onClick={onApplySuggestedCalibration}
              className="min-h-9 shrink-0 rounded-xl bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              {language === 'en' ? 'Apply' : 'Appliquer'}
            </button>
          )}
        </div>
      )}
      {suggestedSeasonalSinkingFund > 0 && onApplySeasonalSinkingFund && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-violet-200/80 bg-violet-50/70 px-3 py-2.5 dark:border-violet-900/60 dark:bg-violet-950/30">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <Sparkles className="h-4 w-4 shrink-0 text-eparnio-violet dark:text-violet-400" aria-hidden="true" />
            <span className="truncate font-semibold text-violet-900 dark:text-violet-200">
              {seasonalSinkingFundApplied
                ? language === 'en'
                  ? 'Seasonal smoothing included'
                  : 'Lissage saisonnier inclus'
                : language === 'en'
                  ? `Seasonal smoothing: ${formatCurrency(suggestedSeasonalSinkingFund)}/mo`
                  : `Lissage saisonnier : ${formatCurrency(suggestedSeasonalSinkingFund)}/mois`}
            </span>
          </div>
          {!seasonalSinkingFundApplied && (
            <button
              type="button"
              onClick={onApplySeasonalSinkingFund}
              className="min-h-9 shrink-0 rounded-xl bg-eparnio-violet px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-violet-700"
            >
              {language === 'en' ? 'Include' : 'Inclure'}
            </button>
          )}
        </div>
      )}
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
                        onUpdateRow(item.id, {
                          ...rowState,
                          include: event.target.checked
                        })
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
                        onUpdateRow(item.id, {
                          ...rowState,
                          amountInput: sanitizeTypedAmount(event.target.value)
                        })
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
          onClick={onPrev}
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
  );
}
