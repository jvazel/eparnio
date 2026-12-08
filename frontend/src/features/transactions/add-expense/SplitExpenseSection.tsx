import {
  formatAmountToKeypadString,
  parseAmountString
} from '../../../components/ui/NumericKeypad';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export interface SplitPart {
  envelopeId: string;
  amount: string;
}

export interface SplitExpenseSectionProps {
  isSplitMode: boolean;
  splitParts: SplitPart[];
  splitRemainingToAllocate: number;
  envelopes: EnvelopeItem[];
  onToggleSplitMode: () => void;
  onChangeSplitParts: (updater: (prev: SplitPart[]) => SplitPart[]) => void;
}

export function SplitExpenseSection({
  isSplitMode,
  splitParts,
  splitRemainingToAllocate,
  envelopes,
  onToggleSplitMode,
  onChangeSplitParts
}: SplitExpenseSectionProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={onToggleSplitMode}
        aria-pressed={isSplitMode}
        className={`w-full rounded-2xl border px-3 py-2 text-xs font-semibold transition ${
          isSplitMode
            ? 'border-violet-500 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/50 dark:text-violet-200'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
        }`}
      >
        {t('splitAcrossEnvelopes')}
      </button>

      {isSplitMode && (
        <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/40 p-3 dark:border-violet-900/60 dark:bg-violet-950/20">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              {t('splitRemainingLabel')}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`tabular-nums ${
                  Math.abs(splitRemainingToAllocate) < 0.01
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {formatCurrency(splitRemainingToAllocate)}
              </span>
              {splitParts.length > 0 && splitRemainingToAllocate > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const lastIdx = splitParts.length - 1;
                    onChangeSplitParts((prev) =>
                      prev.map((p, i) =>
                        i === lastIdx
                          ? {
                              ...p,
                              amount: formatAmountToKeypadString(
                                parseAmountString(p.amount) + splitRemainingToAllocate
                              )
                            }
                          : p
                      )
                    );
                  }}
                  className="rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-violet-700"
                >
                  {t('splitCompleteButton')}
                </button>
              )}
            </div>
          </div>

          {splitParts.map((part, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <select
                value={part.envelopeId}
                onChange={(e) =>
                  onChangeSplitParts((prev) =>
                    prev.map((p, i) => (i === idx ? { ...p, envelopeId: e.target.value } : p))
                  )
                }
                aria-label={t('splitEnvelopeAria', { index: idx + 1 })}
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {envelopes.map((env) => (
                  <option key={env.id} value={env.id}>
                    {env.icon} {env.name}
                  </option>
                ))}
              </select>
              <div className="relative w-24 shrink-0">
                <input
                  type="text"
                  inputMode="decimal"
                  value={part.amount}
                  onChange={(e) =>
                    onChangeSplitParts((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, amount: e.target.value } : p))
                    )
                  }
                  placeholder="0,00"
                  aria-label={t('splitAmountAria', { index: idx + 1 })}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-2.5 pr-6 text-right text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400"
                >
                  €
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
