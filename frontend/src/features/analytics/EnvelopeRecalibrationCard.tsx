import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeRecalibrationSuggestion } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeRecalibrationCardProps {
  suggestions: EnvelopeRecalibrationSuggestion[];
  onApplySuggestion: (envelopeId: string, suggestedAllocated: number) => Promise<void> | void;
}

/**
 * Carte « Recalibrage intelligent des enveloppes » (Étape 88) :
 * Compare les plafonds actuels à la moyenne réelle sur 3 mois et propose un ajustement en 1 tap.
 */
export function EnvelopeRecalibrationCard({
  suggestions,
  onApplySuggestion
}: EnvelopeRecalibrationCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  if (suggestions.length === 0) {
    return null;
  }

  const handleApply = async (item: EnvelopeRecalibrationSuggestion) => {
    setApplyingId(item.envelopeId);
    try {
      await onApplySuggestion(item.envelopeId, item.suggestedAllocated);
      setAppliedIds((prev) => ({ ...prev, [item.envelopeId]: true }));
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300"
          aria-hidden="true"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {t('recalibTitle')}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('recalibSubtitle')}
          </p>
        </div>
      </div>

      <ul className="space-y-2.5">
        {suggestions.map((item) => {
          const isApplying = applyingId === item.envelopeId;
          const isApplied = Boolean(appliedIds[item.envelopeId]);
          const isIncrease = item.direction === 'underestimated';

          return (
            <li
              key={item.envelopeId}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </span>
                </div>
                <p className="mt-0.5 flex flex-wrap items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span data-sensitive-amount="true" className="tabular-nums">
                    {formatCurrency(item.currentAllocated)}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <strong
                    data-sensitive-amount="true"
                    className={`tabular-nums ${
                      isIncrease
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {formatCurrency(item.suggestedAllocated)}
                  </strong>
                  <span className="text-[10px]">
                    {t('recalibAvgPrefix')}
                    <span data-sensitive-amount="true" className="tabular-nums">
                      {formatCurrency(item.average3mSpent)}
                    </span>
                    {t('recalibAvgSuffix')}
                  </span>
                </p>
              </div>

              <button
                type="button"
                disabled={isApplying || isApplied}
                onClick={() => void handleApply(item)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  isApplied
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50'
                }`}
              >
                {isApplied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('recalibApplied')}
                  </>
                ) : isApplying ? (
                  '…'
                ) : (
                  t('recalibApply')
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
