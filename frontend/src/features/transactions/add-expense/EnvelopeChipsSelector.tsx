import { Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { sortEnvelopesByUsage } from '../../../utils/envelopeUsage';
import { triggerHaptic } from '../../../utils/haptics';

export interface EnvelopeChipsSelectorProps {
  envelopes: EnvelopeItem[];
  activeEnvelopeId: string;
  suggestedEnvelopeId?: string | null;
  onSelect: (envelopeId: string) => void;
}

/**
 * Sélecteur horizontal de puces d'enveloppes dans le tiroir de saisie de dépense.
 */
export function EnvelopeChipsSelector({
  envelopes,
  activeEnvelopeId,
  suggestedEnvelopeId,
  onSelect
}: EnvelopeChipsSelectorProps) {
  const { t } = useTranslation('transactionsDomain');
  const orderedEnvelopes = useMemo(() => sortEnvelopesByUsage(envelopes), [envelopes]);

  return (
    <div
      role="radiogroup"
      aria-label={t('envelopeSelectLabel')}
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
    >
      {orderedEnvelopes.map((env) => {
        const isSelected = env.id === activeEnvelopeId;
        const isSuggested = isSelected && suggestedEnvelopeId === env.id;
        return (
          <button
            key={env.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => {
              onSelect(env.id);
              triggerHaptic('light');
            }}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              isSelected
                ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">{env.icon}</span>
            <span>{env.name}</span>
            {isSuggested ? (
              <span title="Enveloppe suggérée automatiquement" className="inline-flex">
                <Sparkles
                  data-testid="envelope-suggested-badge"
                  className="h-3 w-3 shrink-0 text-violet-100"
                  aria-hidden="true"
                />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
