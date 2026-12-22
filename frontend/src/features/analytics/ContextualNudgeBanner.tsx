import { Sparkles, X } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { ContextualNudgeId } from '../../utils/progressiveDisclosure';

export interface ContextualNudgeBannerProps {
  nudgeId: ContextualNudgeId;
  onAction: (nudgeId: ContextualNudgeId) => void;
  onDismiss: (nudgeId: ContextualNudgeId) => void;
}

const NUDGE_COPY: Record<
  ContextualNudgeId,
  {
    fr: { text: string; cta: string };
    en: { text: string; cta: string };
  }
> = {
  month_closing: {
    fr: {
      text: 'Ton cycle se termine bientôt : prépare le mois suivant en 1 minute.',
      cta: 'Clôturer le mois'
    },
    en: {
      text: 'Your cycle ends soon: wrap up and prepare next month in 1 minute.',
      cta: 'Close month'
    }
  },
  pilotage_preset: {
    fr: {
      text: '3 mois d’historique atteints ! Tes Tendances & Recalibrage sont prêts.',
      cta: 'Activer Pilotage'
    },
    en: {
      text: '3 months of history reached! Your Trends & Smart Recalibration are ready.',
      cta: 'Enable Pilotage'
    }
  },
  quick_templates: {
    fr: {
      text: 'Astuce : crée un Favori 1-Tap pour enregistrer tes achats fréquents en 1 seconde.',
      cta: 'Découvrir'
    },
    en: {
      text: 'Tip: create a 1-Tap Favorite to log frequent purchases in 1 second.',
      cta: 'Explore'
    }
  }
};

export function ContextualNudgeBanner({
  nudgeId,
  onAction,
  onDismiss
}: ContextualNudgeBannerProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';
  const copy = isEn ? NUDGE_COPY[nudgeId].en : NUDGE_COPY[nudgeId].fr;

  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/80 px-3.5 py-3 text-xs text-slate-700 shadow-sm dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200"
    >
      <Sparkles className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      <p className="flex-1 leading-snug">{copy.text}</p>
      <button
        type="button"
        onClick={() => onAction(nudgeId)}
        className="shrink-0 rounded-xl bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700"
      >
        {copy.cta}
      </button>
      <button
        type="button"
        onClick={() => onDismiss(nudgeId)}
        aria-label={isEn ? 'Dismiss tip' : 'Ignorer cette astuce'}
        className="inline-flex h-11 w-11 -mr-1.5 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-blue-100 hover:text-slate-600 dark:hover:bg-blue-900/50 dark:hover:text-slate-200"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
