import { Mic, MicOff, Sparkles } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { ParsedReceipt } from '../../../utils/parseReceiptText';
import { ReceiptScanButton } from '../ReceiptScanButton';

export interface ExpressInputSectionProps {
  disabled: boolean;
  naturalInput: string;
  onNaturalInputChange: (value: string) => void;
  speech: {
    isSupported: boolean;
    isListening: boolean;
    error: string | null;
    startListening: () => void;
    stopListening: () => void;
  };
  hasParsedPreview: boolean;
  onReceiptResult: (receipt: ParsedReceipt) => void;
  onSelectCandidateAmount: (amount: number) => void;
}

export function ExpressInputSection({
  disabled,
  naturalInput,
  onNaturalInputChange,
  speech,
  hasParsedPreview,
  onReceiptResult,
  onSelectCandidateAmount
}: ExpressInputSectionProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2.5">
      <ReceiptScanButton
        disabled={disabled}
        onResult={onReceiptResult}
        onSelectCandidateAmount={onSelectCandidateAmount}
      />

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
        {speech.isSupported && (
          <button
            type="button"
            onClick={() =>
              speech.isListening ? speech.stopListening() : speech.startListening()
            }
            aria-label={speech.isListening ? t('stopVoiceAria') : t('startVoiceAria')}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
              speech.isListening
                ? 'bg-red-500 text-white'
                : 'bg-white text-violet-600 shadow-sm hover:bg-violet-50 dark:bg-slate-900 dark:text-violet-300'
            }`}
          >
            {speech.isListening ? (
              <MicOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Mic className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {speech.isListening && (
        <p className="text-[11px] font-semibold text-violet-600 dark:text-violet-300">
          🎤 Écoute en cours…
        </p>
      )}
      {speech.error && (
        <p role="alert" className="text-[11px] font-semibold text-red-600 dark:text-red-400">
          {speech.error}
        </p>
      )}
      {hasParsedPreview && (
        <p className="text-[11px] font-medium text-violet-600 dark:text-violet-300">
          ✨ Pré-rempli automatiquement depuis la phrase
        </p>
      )}
    </div>
  );
}
