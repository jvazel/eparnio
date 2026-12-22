import type { PayeeRuleSuggestion } from '../../../services/payeeRule.service';

export interface PayeeRuleSuggestionsBannerProps {
  suggestions: PayeeRuleSuggestion[];
  isEn: boolean;
  isBusy: boolean;
  onAccept: (suggestion: PayeeRuleSuggestion) => void;
}

/**
 * Encart compact affichant jusqu'à 3 suggestions automatiques de Payee Rules
 * détectées côté backend à partir des motifs récurrents.
 */
export function PayeeRuleSuggestionsBanner({
  suggestions,
  isEn,
  isBusy,
  onAccept
}: PayeeRuleSuggestionsBannerProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-2 rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3 dark:border-violet-800/60 dark:bg-violet-950/30">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-violet-700 dark:text-violet-300">
        {isEn ? 'Suggested rules' : 'Règles suggérées'}
      </p>
      <div className="space-y-1.5">
        {suggestions.slice(0, 3).map((suggestion) => (
          <div
            key={`${suggestion.pattern}-${suggestion.targetEnvelopeName}`}
            className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 dark:bg-slate-900/90"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                « {suggestion.pattern} » → {suggestion.targetEnvelopeName}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {suggestion.reason}
              </p>
            </div>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => onAccept(suggestion)}
              className="shrink-0 rounded-full bg-eparnio-violet px-3 py-1.5 text-[11px] font-semibold text-white transition active:scale-95 disabled:opacity-50"
            >
              {isEn ? 'Create' : 'Créer'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
