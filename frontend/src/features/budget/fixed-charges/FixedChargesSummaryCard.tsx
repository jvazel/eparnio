import { Card } from '../../../components/ui/Card';
import { RingGauge } from '../../../components/ui/RingGauge';
import { useTranslation } from '../../../i18n';
import type { BudgetPeriodSummary } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export type ChargeFilter = 'all' | 'upcoming' | 'paid';

export interface FixedChargesSummaryCardProps {
  summary: BudgetPeriodSummary;
  activeBalance?: number;
  paidTotal: number;
  upcomingTotal: number;
  isBreakdownOpen: boolean;
  onToggleBreakdown: () => void;
  filter: ChargeFilter;
  onFilterChange: (filter: ChargeFilter) => void;
}

export function FixedChargesSummaryCard({
  summary,
  activeBalance,
  paidTotal,
  upcomingTotal,
  isBreakdownOpen,
  onToggleBreakdown,
  filter,
  onFilterChange
}: FixedChargesSummaryCardProps) {
  const { t } = useTranslation('budget');

  return (
    <Card>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-500">{t('fixedCharges.total')}</p>
          <p className="mt-0.5 text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(summary.plannedFixedCharges)}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleBreakdown}
          aria-expanded={isBreakdownOpen}
          className="inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/50"
        >
          <span>{isBreakdownOpen ? t('fixedCharges.hide') : t('fixedCharges.showAll')}</span>
        </button>
      </div>

      {isBreakdownOpen && (
        <div className="mb-4 space-y-2.5 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white p-2.5 shadow-sm dark:bg-slate-900">
              <p className="text-slate-500 dark:text-slate-400">{t('fixedCharges.paid')}</p>
              <p className="mt-0.5 font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatCurrency(paidTotal)}
              </p>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-sm dark:bg-slate-900">
              <p className="text-slate-500 dark:text-slate-400">
                {t('fixedCharges.remainingToPay')}
              </p>
              <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(upcomingTotal)}
              </p>
            </div>
          </div>
          <div className="flex gap-1.5" role="group" aria-label={t('fixedCharges.filterAria')}>
            {(
              [
                { id: 'all', label: 'Toutes' },
                { id: 'upcoming', label: 'À venir' },
                { id: 'paid', label: 'Payées' }
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={filter === option.id}
                onClick={() => onFilterChange(option.id)}
                className={`min-h-11 flex-1 rounded-xl px-2 text-xs font-semibold transition-colors ${
                  filter === option.id
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <RingGauge
        value={summary.remainingToLive}
        max={Math.max(summary.plannedIncome, Math.abs(summary.remainingToLive), 1)}
        label="Reste à dépenser"
      />

      {typeof activeBalance === 'number' && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-800/70">
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-50">
              Solde estimé en compte
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Payées : {formatCurrency(paidTotal)} · À venir : {formatCurrency(upcomingTotal)}
            </p>
          </div>
          <span
            className={`shrink-0 text-sm font-bold tabular-nums ${
              activeBalance < 0
                ? 'text-red-600 dark:text-red-400'
                : 'text-blue-700 dark:text-blue-300'
            }`}
          >
            {formatCurrency(activeBalance)}
          </span>
        </div>
      )}
    </Card>
  );
}
