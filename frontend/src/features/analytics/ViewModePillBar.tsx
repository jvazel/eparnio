import { Layers, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode } from '../../types/budget.types';

export interface ViewModePillBarProps {
  budgetViewMode: BudgetViewMode;
  isSwitching?: boolean;
  isCustomLayout?: boolean;
  onSwitchMode: (nextMode: BudgetViewMode) => Promise<void> | void;
  onOpenCustomize?: () => void;
}

/**
 * Barre compacte affichée en haut de l'onglet Budget (sous les sous-vues) :
 * bascule immédiate 1 tap entre Essentiel et Détaillé + accès rapide à la personnalisation.
 */
export function ViewModePillBar({
  budgetViewMode,
  isSwitching = false,
  isCustomLayout = false,
  onSwitchMode,
  onOpenCustomize
}: ViewModePillBarProps) {
  const { language } = useTranslation();
  const { t: tAnalytics } = useTranslation('analytics');
  const isEn = language === 'en';
  const isEssential = budgetViewMode === 'essential';

  return (
    <div className="flex items-center justify-between gap-2">
      <div
        role="group"
        aria-label={isEn ? 'Display mode' : "Mode d'affichage"}
        className="inline-flex items-center rounded-full bg-slate-200/70 p-0.5 dark:bg-slate-800"
      >
        <button
          type="button"
          disabled={isSwitching}
          aria-pressed={isEssential}
          onClick={() => {
            if (!isEssential) void onSwitchMode('essential');
          }}
          className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all disabled:opacity-60 ${
            isEssential
              ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? 'Essential' : 'Essentiel'}</span>
        </button>

        <button
          type="button"
          disabled={isSwitching}
          aria-pressed={!isEssential}
          onClick={() => {
            if (isEssential) void onSwitchMode('advanced');
          }}
          className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all disabled:opacity-60 ${
            !isEssential
              ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? 'Detailed' : 'Détaillé'}</span>
        </button>
      </div>

      {onOpenCustomize ? (
        <button
          type="button"
          onClick={onOpenCustomize}
          aria-label={tAnalytics('customizeDashboard')}
          title={tAnalytics('customizeDashboard')}
          className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500 dark:hover:text-violet-300"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          {isCustomLayout ? (
            <span
              aria-hidden="true"
              className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#7C3AED] ring-2 ring-white dark:ring-slate-800"
            />
          ) : null}
        </button>
      ) : null}
    </div>
  );
}
