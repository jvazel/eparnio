import { Tv } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from '../../i18n';
import type { RecurrenceFrequency } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { computeAnnualizedCost } from '../../utils/subscriptionUtils';
import { RECURRENCE_FREQUENCY_OPTIONS } from './recurrence';

export type RecurrenceLimitMode = 'none' | 'count' | 'end_date';

export interface RecurrenceAdvancedFieldsProps {
  isRecurring: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  onChangeFrequency: (value: RecurrenceFrequency) => void;
  recurrenceLimitMode: RecurrenceLimitMode;
  onChangeLimitMode: (value: RecurrenceLimitMode) => void;
  remainingCountInput: string;
  onChangeRemainingCount: (value: string) => void;
  endDateValue: string;
  minEndDate: string;
  onChangeEndDate: (value: string) => void;
  showSubscriptionToggle?: boolean;
  isSubscription?: boolean;
  onToggleSubscription?: (value: boolean) => void;
  numericAmount?: number;
}

/**
 * Champs avancés de récurrence (fréquence, limite d'occurrences / date de fin, abonnement)
 * partagés entre Dépenses fixes et Revenus dans `CreationFormModal`.
 */
export function RecurrenceAdvancedFields({
  isRecurring,
  recurrenceFrequency,
  onChangeFrequency,
  recurrenceLimitMode,
  onChangeLimitMode,
  remainingCountInput,
  onChangeRemainingCount,
  endDateValue,
  minEndDate,
  onChangeEndDate,
  showSubscriptionToggle = false,
  isSubscription = false,
  onToggleSubscription,
  numericAmount = 0
}: RecurrenceAdvancedFieldsProps) {
  const { t } = useTranslation('transactionsDomain');
  const remainingCountInputId = useId();
  const remainingCountHintId = useId();
  const endDateInputId = useId();
  const endDateHintId = useId();

  const annualizedCost =
    showSubscriptionToggle && isSubscription && numericAmount > 0
      ? computeAnnualizedCost(numericAmount, recurrenceFrequency)
      : 0;

  return (
    <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      {showSubscriptionToggle && onToggleSubscription && (
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
              <Tv className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-xs font-semibold text-slate-900 dark:text-slate-50">
                Abonnement récurrent
              </span>
              {annualizedCost > 0 && (
                <span
                  data-testid="subscription-annual-badge"
                  className="block text-[11px] font-medium tabular-nums text-violet-600 dark:text-violet-300"
                >
                  ≈ {formatCurrency(annualizedCost)}/an
                </span>
              )}
            </div>
          </div>
          <input
            type="checkbox"
            checked={isSubscription}
            onChange={(e) => onToggleSubscription(e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
          />
        </label>
      )}

      {isRecurring && (
        <>
          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('frequencyLegend')}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {RECURRENCE_FREQUENCY_OPTIONS.map((option) => {
                const isSelected = recurrenceFrequency === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                      isSelected
                        ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="recurrenceFrequency"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => onChangeFrequency(option.value)}
                      className="sr-only"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('optionalLimitLegend')}
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { value: 'none', label: t('limitNone') },
                  { value: 'count', label: t('limitCount') },
                  { value: 'end_date', label: t('limitEndDate') }
                ] as const
              ).map((modeOption) => {
                const isSelected = recurrenceLimitMode === modeOption.value;
                return (
                  <label
                    key={modeOption.value}
                    className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                      isSelected
                        ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="recurrenceLimitMode"
                      value={modeOption.value}
                      checked={isSelected}
                      onChange={() => onChangeLimitMode(modeOption.value)}
                      className="sr-only"
                    />
                    <span>{modeOption.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {recurrenceLimitMode === 'count' && (
            <div className="space-y-1">
              <label
                htmlFor={remainingCountInputId}
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('remainingInstallmentsLabel')}
              </label>
              <input
                id={remainingCountInputId}
                name="recurrenceRemainingCount"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={3}
                value={remainingCountInput}
                onChange={(event) =>
                  onChangeRemainingCount(event.target.value.replace(/\D+/g, ''))
                }
                aria-describedby={remainingCountHintId}
                placeholder={t('remainingInstallmentsPlaceholder')}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
              />
              <p id={remainingCountHintId} className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('remainingInstallmentsHint')}
              </p>
            </div>
          )}

          {recurrenceLimitMode === 'end_date' && (
            <div className="space-y-1">
              <label
                htmlFor={endDateInputId}
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('recurrenceEndDateLabel')}
              </label>
              <input
                id={endDateInputId}
                name="recurrenceEndDate"
                type="date"
                min={minEndDate}
                value={endDateValue}
                onChange={(event) => onChangeEndDate(event.target.value)}
                aria-describedby={endDateHintId}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
              />
              <p id={endDateHintId} className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('recurrenceEndDateHint')}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
