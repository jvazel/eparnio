import { useTranslation } from '../../i18n';

export interface EnvelopeRolloverFieldsProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  rolloverEnabled: boolean;
  onToggleRollover: (value: boolean) => void;
  rolloverMode: 'positive_only' | 'both';
  onChangeRolloverMode: (value: 'positive_only' | 'both') => void;
}

/**
 * Bloc pliable « Options avancées » pour le report de solde (Rollover)
 * d'une enveloppe variable dans `CreationFormModal`.
 */
export function EnvelopeRolloverFields({
  isOpen,
  onToggleOpen,
  rolloverEnabled,
  onToggleRollover,
  rolloverMode,
  onChangeRolloverMode
}: EnvelopeRolloverFieldsProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');

  return (
    <div className="space-y-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
        className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
      >
        <span>
          {isOpen ? '▾' : '▸'} {tCommon('advancedOptions')}
        </span>
        <span className="text-[11px] font-normal text-slate-400">
          {rolloverEnabled ? t('rolloverTitle') : 'Rollover'}
        </span>
      </button>

      {isOpen && (
        <div className="space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {t('rolloverTitle')}
              </p>
              <p className="text-xs text-slate-500">{t('rolloverSubtitle')}</p>
            </div>
            <input
              type="checkbox"
              checked={rolloverEnabled}
              onChange={(e) => onToggleRollover(e.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
          </label>

          {rolloverEnabled && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onChangeRolloverMode('positive_only')}
                className={`min-h-10 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  rolloverMode === 'positive_only'
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t('rolloverPositiveOnly')}
              </button>
              <button
                type="button"
                onClick={() => onChangeRolloverMode('both')}
                className={`min-h-10 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  rolloverMode === 'both'
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t('rolloverBoth')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
