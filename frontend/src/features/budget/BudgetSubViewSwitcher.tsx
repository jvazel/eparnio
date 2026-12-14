import { SlidersHorizontal } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetSubViewId } from '../../types/budget.types';
import { triggerHaptic } from '../../utils/haptics';

export interface BudgetSubViewSwitcherProps {
  visibleSubViews: BudgetSubViewId[];
  activeSubView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  isCustomLayout?: boolean;
  hasRecommendedRitual?: boolean;
  onOpenTools: () => void;
}

/**
 * Barre segmentée de navigation entre les sous-vues Budget (Aujourd'hui / Synthèse / Calendrier / Patrimoine)
 * accompagnée du bouton d'accès aux outils et à la personnalisation.
 */
export function BudgetSubViewSwitcher({
  visibleSubViews,
  activeSubView,
  onChangeSubView,
  hasRecommendedRitual = false,
  onOpenTools
}: BudgetSubViewSwitcherProps) {
  const { t } = useTranslation('budget');
  const { t: tTools } = useTranslation('budgetToolsDomain');

  return (
    <div className="flex items-center gap-2">
      <div
        role="tablist"
        aria-label={t('subViews.synthese')}
        className="flex flex-1 items-center gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800"
      >
        {visibleSubViews.map((view) => (
          <button
            key={view}
            type="button"
            role="tab"
            aria-selected={activeSubView === view}
            onClick={() => {
              if (activeSubView !== view) triggerHaptic('light');
              onChangeSubView(view);
            }}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
              activeSubView === view
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {t(`subViews.${view}`)}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          triggerHaptic('light');
          onOpenTools();
        }}
        aria-label={tTools('budgetToolsBtn')}
        title={tTools('budgetToolsBtn')}
        className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        {hasRecommendedRitual ? (
          <span
            aria-hidden="true"
            data-testid="budget-tools-indicator"
            className="absolute right-2 top-2 h-2 w-2 rounded-full bg-eparnio-violet ring-2 ring-white dark:ring-slate-800"
          />
        ) : null}
      </button>
    </div>
  );
}
