import { ArrowRight, Sparkles, X } from 'lucide-react';
import type { TabId } from '../../components/layout/BottomNav';
import { useTranslation } from '../../i18n';
import type {
  GettingStartedChecklistResult,
  GettingStartedStepId
} from '../../utils/progressiveDisclosure';

export interface GettingStartedMiniBarProps {
  checklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
  onDismiss: () => void;
}

const NEXT_STEP_COPY: Record<GettingStartedStepId, { fr: string; en: string }> = {
  income: {
    fr: 'Ajouter un revenu',
    en: 'Add an income'
  },
  fixed_charge: {
    fr: 'Ajouter une charge fixe',
    en: 'Add a fixed expense'
  },
  envelopes: {
    fr: 'Créer 2 enveloppes',
    en: 'Create 2 envelopes'
  },
  zero_based: {
    fr: 'Équilibrer à 0 €',
    en: 'Balance to €0'
  }
};

export function GettingStartedMiniBar({
  checklist,
  onNavigateToTab,
  onDismiss
}: GettingStartedMiniBarProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  if (checklist.isComplete) {
    return null;
  }

  const nextStep = checklist.steps.find((step) => !step.done);
  if (!nextStep) {
    return null;
  }

  const nextLabel = isEn ? NEXT_STEP_COPY[nextStep.id].en : NEXT_STEP_COPY[nextStep.id].fr;

  return (
    <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-violet-200/80 bg-violet-50/80 px-3 py-2 text-xs dark:border-violet-800/60 dark:bg-violet-950/40">
      <button
        type="button"
        onClick={() => onNavigateToTab(nextStep.targetTab)}
        className="flex min-w-0 flex-1 items-center gap-2 text-left"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="truncate font-semibold text-violet-900 dark:text-violet-100">
          {isEn
            ? `Getting started ${checklist.completedCount}/${checklist.totalCount}`
            : `Premiers pas ${checklist.completedCount}/${checklist.totalCount}`}
          <span className="font-normal text-violet-700 dark:text-violet-300">
            {' '}
            · {nextLabel}
          </span>
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={isEn ? 'Hide getting started' : 'Masquer les premiers pas'}
        className="inline-flex h-11 w-11 -mr-1.5 shrink-0 items-center justify-center rounded-full text-violet-500 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-900/60"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
