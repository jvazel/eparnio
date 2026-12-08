import { Sparkles } from 'lucide-react';
import { useTranslation } from '../../../i18n';

export interface ExpressInputSectionProps {
  naturalInput: string;
  onNaturalInputChange: (value: string) => void;
  hasParsedPreview: boolean;
}

export function ExpressInputSection({
  naturalInput,
  onNaturalInputChange,
  hasParsedPreview
}: ExpressInputSectionProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/50">
        <Sparkles className="h-4 w-4 shrink-0 text-violet-500" aria-hidden="true" />
        <input
          type="text"
          value={naturalInput}
          onChange={(e) => onNaturalInputChange(e.target.value)}
          placeholder={t('naturalInputPlaceholder')}
          aria-label={t('naturalInputAria')}
          className="min-h-8 w-full bg-transparent text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
      </div>
      {hasParsedPreview && (
        <p className="text-[11px] font-medium text-violet-600 dark:text-violet-300">
          ✨ Pré-rempli automatiquement depuis la phrase
        </p>
      )}
    </div>
  );
}
