import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';
import type { VariableEnvelopeStatus } from './closingUtils';

export interface MonthClosingSummaryStepProps {
  keptCount: number;
  variableStatuses: VariableEnvelopeStatus[];
  netVariableSavings: number;
  savingsRate: number;
  onNext: () => void;
}

export function MonthClosingSummaryStep({
  keptCount,
  variableStatuses,
  netVariableSavings,
  savingsRate,
  onNext
}: MonthClosingSummaryStepProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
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
        onClick={onNext}
      >
        {t('closingNextButton')}
      </Button>
    </div>
  );
}
