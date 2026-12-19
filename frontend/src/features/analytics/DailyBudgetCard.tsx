import { ChevronRight, Info } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { getLanguage, useTranslation } from '../../i18n';
import type { DailyBudgetAnalytics } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface DailyBudgetCardProps {
  dailyBudget: DailyBudgetAnalytics;
  onOpenDetail?: () => void;
}

/**
 * Carte 2 de l'onglet « Budget » (calibrée sur Finzee : « Gestion du budget quotidien »)
 * affichant les jours restants en rouge (#EF4444) et le montant à dépenser par jour en vert (#22C55E).
 */
export function DailyBudgetCard({ dailyBudget, onOpenDetail }: DailyBudgetCardProps) {
  const { t } = useTranslation('analytics');
  const isEn = getLanguage() === 'en';
  const { daysRemaining, dailyAmount, remainingToLive } = dailyBudget;
  const daysLabel =
    daysRemaining === 1 ? t('dailyBudget.oneDay') : t('dailyBudget.manyDays', { days: daysRemaining });

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('dailyBudget.title')}
        </h2>
        {onOpenDetail ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onOpenDetail();
            }}
            className="inline-flex min-h-[32px] items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/40"
          >
            <span>{isEn ? 'Forecast' : 'Projection'}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
          aria-hidden="true"
        >
          <Info className="h-5 w-5" />
        </span>

        {daysRemaining > 0 ? (
          <p className="text-sm leading-snug text-slate-600 dark:text-slate-300">
            {t('dailyBudget.prefix')}
            <span className="font-bold tabular-nums text-[#EF4444]">{daysLabel}</span>
            {t('dailyBudget.middle')}
            <span className="font-bold tabular-nums text-[#22C55E]">
              {formatCurrency(dailyAmount)}
            </span>
            {t('dailyBudget.suffix')}
          </p>
        ) : (
          <p className="text-sm leading-snug text-slate-600 dark:text-slate-300">
            {t('dailyBudget.endedPrefix')}
            <span
              className={`font-bold tabular-nums ${
                remainingToLive < 0 ? 'text-[#EF4444]' : 'text-[#22C55E]'
              }`}
            >
              {formatCurrency(remainingToLive)}
            </span>
            ).
          </p>
        )}
      </div>
    </Card>
  );
}
