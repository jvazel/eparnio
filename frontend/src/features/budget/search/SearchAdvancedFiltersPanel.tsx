interface SearchAdvancedFiltersPanelProps {
  isEn: boolean;
  t: (key: string) => string;
  dateFrom: string;
  dateTo: string;
  minAmount: string;
  maxAmount: string;
  tagFilter: string;
  hasAdvancedFilter: boolean;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onMinAmountChange: (value: string) => void;
  onMaxAmountChange: (value: string) => void;
  onTagFilterChange: (value: string) => void;
  onApplyPeriodPreset: (preset: 'month' | '3months' | 'year') => void;
  onReset: () => void;
  onClose: () => void;
}

/**
 * Panneau de filtres avancés (période, montant, tag) de la recherche globale.
 */
export function SearchAdvancedFiltersPanel({
  isEn,
  t,
  dateFrom,
  dateTo,
  minAmount,
  maxAmount,
  tagFilter,
  hasAdvancedFilter,
  onDateFromChange,
  onDateToChange,
  onMinAmountChange,
  onMaxAmountChange,
  onTagFilterChange,
  onApplyPeriodPreset,
  onReset,
  onClose,
}: SearchAdvancedFiltersPanelProps) {
  return (
    <div className="mx-auto mt-3 max-w-md space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {isEn ? 'Period' : 'Période'}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onApplyPeriodPreset('month')}
              className="min-h-8 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
            >
              {t('searchPresetMonth')}
            </button>
            <button
              type="button"
              onClick={() => onApplyPeriodPreset('3months')}
              className="min-h-8 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
            >
              {t('searchPreset3Months')}
            </button>
            <button
              type="button"
              onClick={() => onApplyPeriodPreset('year')}
              className="min-h-8 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
            >
              {t('searchPresetYear')}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            aria-label={t('searchDateFromAria')}
            value={dateFrom}
            onChange={(e) => onDateFromChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-800 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="date"
            aria-label={t('searchDateToAria')}
            value={dateTo}
            onChange={(e) => onDateToChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-800 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {isEn ? 'Amount & Tag' : 'Montant (€) & Tag'}
        </span>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder={t('searchMinAmountPlaceholder')}
            aria-label={t('searchMinAmountAria')}
            value={minAmount}
            onChange={(e) => onMinAmountChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-800 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder={t('searchMaxAmountPlaceholder')}
            aria-label={t('searchMaxAmountAria')}
            value={maxAmount}
            onChange={(e) => onMaxAmountChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-800 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="text"
            placeholder={t('searchTagPlaceholder')}
            aria-label={t('searchTagAria')}
            value={tagFilter}
            onChange={(e) => onTagFilterChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-800 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        {hasAdvancedFilter ? (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-slate-500 hover:text-violet-600 dark:text-slate-400"
          >
            {t('searchResetFilters')}
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-eparnio-violet px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
        >
          {isEn ? 'Show results' : 'Voir les résultats'}
        </button>
      </div>
    </div>
  );
}
