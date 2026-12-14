import { Camera, Loader2, Mic, MicOff, ShieldCheck, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import { formatAmountToKeypadString } from '../../../components/ui/NumericKeypad';
import type { QuickAddCaptureMode } from '../../../hooks/useAppModals';
import { useTranslation } from '../../../i18n';
import type { TransactionSuggestion } from '../../../services/transaction.service';
import type { ParsedReceipt } from '../../../utils/parseReceiptText';
import { formatCurrency } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';

export interface ReceiptScannerState {
  isScanning: boolean;
  progress: number;
  error: string | null;
  lastResult: ParsedReceipt | null;
  cancelScan: () => void;
}

export interface SpeechRecognitionState {
  isSupported: boolean;
  isListening: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
}

export interface ExpenseLabelSectionProps {
  isSheetOpen?: boolean;
  initialCaptureMode?: QuickAddCaptureMode | null;
  label: string;
  onChangeLabel: (value: string) => void;
  onFocusLabel: () => void;
  isEditing: boolean;
  isRefund: boolean;
  isSubmitting: boolean;
  receiptScanner: ReceiptScannerState;
  onReceiptFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onSelectCandidateAmount: (amountInput: string) => void;
  speech: SpeechRecognitionState;
  suggestions: TransactionSuggestion[];
  onSelectSuggestion: (suggestion: TransactionSuggestion) => void;
}

export function ExpenseLabelSection({
  isSheetOpen = true,
  initialCaptureMode = null,
  label,
  onChangeLabel,
  onFocusLabel,
  isEditing,
  isRefund,
  isSubmitting,
  receiptScanner,
  onReceiptFileChange,
  onSelectCandidateAmount,
  speech,
  suggestions,
  onSelectSuggestion
}: ExpenseLabelSectionProps) {
  const { t } = useTranslation('transactionsDomain');
  const labelInputId = useId();
  const receiptInputRef = useRef<HTMLInputElement | null>(null);
  const hasTriggeredCaptureRef = useRef(false);
  const [voiceUnsupportedHint, setVoiceUnsupportedHint] = useState(false);

  useEffect(() => {
    if (!isSheetOpen) {
      hasTriggeredCaptureRef.current = false;
      setVoiceUnsupportedHint(false);
      return;
    }

    if (!initialCaptureMode || hasTriggeredCaptureRef.current || isEditing || isRefund) {
      return;
    }

    hasTriggeredCaptureRef.current = true;

    if (initialCaptureMode === 'voice') {
      if (speech.isSupported) {
        if (!speech.isListening) {
          speech.startListening();
        }
      } else {
        setVoiceUnsupportedHint(true);
      }
      return;
    }

    if (initialCaptureMode === 'scan' && !receiptScanner.isScanning) {
      receiptInputRef.current?.click();
    }
  }, [
    isSheetOpen,
    initialCaptureMode,
    isEditing,
    isRefund,
    speech,
    receiptScanner.isScanning
  ]);

  const matchingSuggestions = useMemo(() => {
    const trimmed = label.trim().toLowerCase();
    if (isEditing || !trimmed) return [];
    return suggestions
      .filter((s) => {
        const lower = s.label.toLowerCase();
        return lower.includes(trimmed) && lower !== trimmed;
      })
      .slice(0, 5);
  }, [isEditing, label, suggestions]);

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={labelInputId}
            className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            {t('nameLabel')}
          </label>
          {!isEditing && !isRefund && (
            <div className="flex shrink-0 items-center gap-1.5">
              <input
                ref={receiptInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onReceiptFileChange}
                className="hidden"
                aria-label={t('receiptInputAria')}
              />
              <button
                type="button"
                disabled={isSubmitting || receiptScanner.isScanning}
                onClick={() => receiptInputRef.current?.click()}
                aria-label={t('receiptScanAria')}
                title={t('receiptScanButton')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-blue-600 transition-colors hover:border-blue-300 hover:bg-blue-50 active:scale-95 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400 dark:hover:border-blue-500/60"
              >
                {receiptScanner.isScanning ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Camera className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {speech.isSupported && (
                <button
                  type="button"
                  onClick={() =>
                    speech.isListening ? speech.stopListening() : speech.startListening()
                  }
                  aria-label={speech.isListening ? t('stopVoiceAria') : t('startVoiceAria')}
                  title={speech.isListening ? t('stopVoiceAria') : t('startVoiceAria')}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors active:scale-95 ${
                    speech.isListening
                      ? 'border-red-500 bg-red-500 text-white'
                      : 'border-slate-200/80 bg-slate-50 text-violet-600 hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-300 dark:hover:border-violet-500/60'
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
          )}
        </div>
        <input
          id={labelInputId}
          name="label"
          type="text"
          maxLength={100}
          value={label}
          onFocus={onFocusLabel}
          onChange={(event) => onChangeLabel(event.target.value)}
          placeholder={isRefund ? t('refundNamePlaceholder') : t('expenseNamePlaceholder')}
          className="mt-1 min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
        />

        {receiptScanner.isScanning && (
          <div className="mt-2 space-y-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                {t('receiptReadingProgress', { progress: receiptScanner.progress })}
              </span>
              <button
                type="button"
                onClick={receiptScanner.cancelScan}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                {t('cancelButton')}
              </button>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
              role="progressbar"
              aria-label={t('receiptProgressAria')}
              aria-valuenow={receiptScanner.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-200 dark:bg-blue-400"
                style={{ width: `${receiptScanner.progress}%` }}
              />
            </div>
            <p className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
              {t('receiptLocalPrivacyHint')}
            </p>
          </div>
        )}

        {receiptScanner.error && (
          <p
            role="alert"
            className="mt-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          >
            {receiptScanner.error}
          </p>
        )}

        {!receiptScanner.isScanning &&
          receiptScanner.lastResult &&
          receiptScanner.lastResult.candidateAmounts.length > 1 && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('receiptOtherAmounts')}
              </span>
              {receiptScanner.lastResult.candidateAmounts.map((candidate) => (
                <button
                  key={candidate}
                  type="button"
                  onClick={() => {
                    onSelectCandidateAmount(formatAmountToKeypadString(candidate));
                    triggerHaptic('light');
                  }}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold tabular-nums text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  {formatCurrency(candidate)}
                </button>
              ))}
            </div>
          )}

        {speech.isListening && (
          <p className="mt-2 text-[11px] font-semibold text-violet-600 dark:text-violet-300">
            🎤 Écoute en cours…
          </p>
        )}
        {speech.error && (
          <p role="alert" className="mt-2 text-[11px] font-semibold text-red-600 dark:text-red-400">
            {speech.error}
          </p>
        )}
        {voiceUnsupportedHint && !speech.isSupported && (
          <p role="status" className="mt-2 text-[11px] font-medium text-amber-700 dark:text-amber-300">
            La dictée vocale n’est pas disponible sur ce navigateur.
          </p>
        )}
      </div>

      {matchingSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5" aria-label={t('labelSuggestionsAria')}>
          {matchingSuggestions.map((s) => (
            <button
              key={`${s.label}-${s.envelopeName}`}
              type="button"
              onClick={() => onSelectSuggestion(s)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {s.label} · <span className="opacity-75">{s.envelopeName}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
