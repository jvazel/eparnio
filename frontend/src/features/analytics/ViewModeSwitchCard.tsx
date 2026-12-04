import { Layers, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode } from '../../types/budget.types';

export interface ViewModeSwitchCardProps {
  budgetViewMode: BudgetViewMode;
  isSwitching?: boolean;
  onSwitchMode: (nextMode: BudgetViewMode) => Promise<void> | void;
}

/**
 * Carte compacte en bas de Budget → Synthèse permettant de basculer en 1 tap
 * entre le Mode Essentiel et le Mode Détaillé avec aperçu clair des fonctionnalités.
 */
export function ViewModeSwitchCard({
  budgetViewMode,
  isSwitching = false,
  onSwitchMode
}: ViewModeSwitchCardProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';
  const isEssential = budgetViewMode === 'essential';
  const nextMode: BudgetViewMode = isEssential ? 'advanced' : 'essential';

  return (
    <Card className="border border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              isEssential
                ? 'bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {isEssential ? (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Layers className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              {isEssential
                ? isEn
                  ? 'Essential mode active'
                  : 'Mode Essentiel actif'
                : isEn
                  ? 'Detailed mode active'
                  : 'Mode Détaillé actif'}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {isEssential
                ? isEn
                  ? 'Switch to Detailed mode to unlock multi-month trends, calendar, net worth, recalibration and advanced tools.'
                  : 'Passez en mode Détaillé pour voir les tendances multi-mois, le calendrier, le patrimoine, le recalibrage et les outils avancés.'
                : isEn
                  ? 'Prefer a simpler view? Switch back to Essential mode in 1 tap.'
                  : 'Envie d’une interface plus épurée ? Revenez au mode Essentiel en 1 tap.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={isSwitching}
          onClick={() => void onSwitchMode(nextMode)}
          className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-2xl px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
            isEssential
              ? 'bg-[#7C3AED] text-white shadow-sm hover:bg-violet-700'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {isEssential
            ? isEn
              ? 'Switch to Detailed mode'
              : 'Passer en mode Détaillé'
            : isEn
              ? 'Back to Essential mode'
              : 'Revenir au mode Essentiel'}
        </button>
      </div>
    </Card>
  );
}
