import { CheckCircle2, Circle, Sparkles, X } from 'lucide-react';
import type { TabId } from '../../components/layout/BottomNav';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type {
  GettingStartedChecklistResult,
  GettingStartedStepId
} from '../../utils/progressiveDisclosure';

export interface GettingStartedCardProps {
  checklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
  onDismiss: () => void;
}

const STEP_COPY: Record<GettingStartedStepId, { fr: string; en: string }> = {
  income: {
    fr: 'Ajouter ton premier revenu',
    en: 'Add your first income'
  },
  fixed_charge: {
    fr: 'Ajouter une charge fixe',
    en: 'Add a fixed expense'
  },
  envelopes: {
    fr: 'Créer au moins 2 enveloppes variables',
    en: 'Create at least 2 variable envelopes'
  },
  zero_based: {
    fr: 'Équilibrer ton budget à 0 €',
    en: 'Balance your budget to 0 €'
  }
};

export function GettingStartedCard({
  checklist,
  onNavigateToTab,
  onDismiss
}: GettingStartedCardProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  if (checklist.isComplete) {
    return null;
  }

  const progressPct = Math.round((checklist.completedCount / checklist.totalCount) * 100);

  return (
    <Card className="border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-blue-50/50 dark:border-violet-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/30">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isEn ? 'Getting started' : 'Premiers pas'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? `${checklist.completedCount} / ${checklist.totalCount} steps completed`
                : `${checklist.completedCount} / ${checklist.totalCount} étapes complétées`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={isEn ? 'Hide getting started' : 'Masquer les premiers pas'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ul className="mt-3 space-y-1.5">
        {checklist.steps.map((step) => {
          const label = isEn ? STEP_COPY[step.id].en : STEP_COPY[step.id].fr;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onNavigateToTab(step.targetTab)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  step.done
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-700 hover:bg-white/80 dark:text-slate-200 dark:hover:bg-slate-800/70'
                }`}
              >
                {step.done ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-4 w-4 shrink-0 text-violet-400 dark:text-violet-500"
                    aria-hidden="true"
                  />
                )}
                <span className="flex-1">{label}</span>
                {!step.done && (
                  <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    →
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
