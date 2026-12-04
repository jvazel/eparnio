import { CalendarDays, Landmark, Scale, ShieldCheck, Wallet } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode, PeriodAnalytics } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface BudgetKpiStripProps {
  analytics: PeriodAnalytics;
  budgetViewMode: BudgetViewMode;
  activeBalance?: number | null;
  showCheckingKpi?: boolean;
  onSelectSerenity?: () => void;
  onSelectReconcile?: () => void;
  onSelectZeroBased?: () => void;
}

/**
 * Ruban KPI horizontal scannable en 2 secondes en haut de `Budget → Synthèse`.
 */
export function BudgetKpiStrip({
  analytics,
  budgetViewMode,
  activeBalance,
  showCheckingKpi = false,
  onSelectSerenity,
  onSelectReconcile,
  onSelectZeroBased
}: BudgetKpiStripProps) {
  const { t } = useTranslation('analyticsDomain');
  const { remainingToLive } = analytics.cashFlow;
  const { dailyAmount, daysRemaining } = analytics.dailyBudget;
  const { remainingToAllocate, isBalanced } = analytics.zeroBased;
  const serenityScore = analytics.serenityScore;

  const isSerenityVisible = budgetViewMode === 'advanced' && Boolean(serenityScore);
  const isCheckingVisible =
    budgetViewMode === 'advanced' && showCheckingKpi && typeof activeBalance === 'number';

  return (
    <div
      role="region"
      aria-label={t('kpiStripAria')}
      data-testid="budget-kpi-strip"
      className="-mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {/* 1. Reste à vivre */}
      <div className="min-w-[136px] shrink-0 snap-start rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/90">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <Wallet className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span className="truncate">{t('kpiRemainingToLive')}</span>
        </div>
        <p
          className={`mt-1 text-base font-extrabold tabular-nums ${
            remainingToLive < 0
              ? 'text-red-600 dark:text-red-400'
              : 'text-slate-900 dark:text-slate-50'
          }`}
        >
          {formatCurrency(remainingToLive)}
        </p>
      </div>

      {/* 2. Budget / jour */}
      <div className="min-w-[136px] shrink-0 snap-start rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/90">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <CalendarDays className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
          <span className="truncate">{t('kpiDailyBudget')}</span>
        </div>
        <p className="mt-1 text-base font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
          {formatCurrency(dailyAmount)}
        </p>
        <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
          {daysRemaining === 1
            ? t('kpiOneDayLeft')
            : t('kpiDaysLeft', { days: daysRemaining })}
        </p>
      </div>

      {/* 3. Base Zéro */}
      <button
        type="button"
        onClick={onSelectZeroBased}
        disabled={!onSelectZeroBased}
        className="min-w-[136px] shrink-0 snap-start rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 disabled:cursor-default disabled:hover:border-slate-200/80 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
      >
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <Scale className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
          <span className="truncate">{t('kpiZeroBased')}</span>
        </div>
        <p
          className={`mt-1 text-base font-extrabold tabular-nums ${
            isBalanced
              ? 'text-emerald-600 dark:text-emerald-400'
              : remainingToAllocate < 0
                ? 'text-red-600 dark:text-red-400'
                : 'text-amber-600 dark:text-amber-400'
          }`}
        >
          {isBalanced ? t('kpiBalancedOk') : formatCurrency(remainingToAllocate)}
        </p>
      </button>

      {/* 4. Indice de Sérénité (Mode Détaillé) */}
      {isSerenityVisible && serenityScore ? (
        <button
          type="button"
          onClick={onSelectSerenity}
          className="min-w-[136px] shrink-0 snap-start rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            <span className="truncate">{t('kpiSerenity')}</span>
          </div>
          <p className="mt-1 text-base font-extrabold tabular-nums text-violet-600 dark:text-violet-300">
            {serenityScore.score}/100
          </p>
        </button>
      ) : null}

      {/* 5. Solde estimé (Mode Détaillé) */}
      {isCheckingVisible && typeof activeBalance === 'number' ? (
        <button
          type="button"
          onClick={onSelectReconcile}
          disabled={!onSelectReconcile}
          className="min-w-[136px] shrink-0 snap-start rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 disabled:cursor-default dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <Landmark className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
            <span className="truncate">{t('kpiCheckingBalance')}</span>
          </div>
          <p className="mt-1 text-base font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(activeBalance)}
          </p>
        </button>
      ) : null}
    </div>
  );
}
