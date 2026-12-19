import { Landmark, ShieldCheck } from 'lucide-react';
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
 * Ruban compact en tête de `Budget → Synthèse` affichant uniquement les 2 indicateurs
 * qui n'ont pas de carte dédiée en dessous (Indice de Sérénité & Solde estimé).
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
  const serenityScore = analytics.serenityScore;

  void budgetViewMode;
  void onSelectZeroBased;
  const isSerenityVisible = Boolean(serenityScore);
  const isCheckingVisible = showCheckingKpi && typeof activeBalance === 'number';

  if (!isSerenityVisible && !isCheckingVisible) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('kpiStripAria')}
      data-testid="budget-kpi-strip"
      className={`grid gap-2.5 ${isSerenityVisible && isCheckingVisible ? 'grid-cols-2' : 'grid-cols-1'}`}
    >
      {/* 1. Indice de Sérénité */}
      {isSerenityVisible && serenityScore ? (
        <button
          type="button"
          onClick={onSelectSerenity}
          className="rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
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

      {/* 2. Solde estimé */}
      {isCheckingVisible && typeof activeBalance === 'number' ? (
        <button
          type="button"
          onClick={onSelectReconcile}
          disabled={!onSelectReconcile}
          className="rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 disabled:cursor-default dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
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
