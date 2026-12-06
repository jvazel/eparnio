import { Mic, MicOff, Sparkles, Star, X } from 'lucide-react';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { TagInput } from '../../components/ui/TagInput';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import {
  parseNaturalExpense,
  type ParsedNaturalExpense
} from '../../utils/parseNaturalExpense';
import type { ParsedReceipt } from '../../utils/parseReceiptText';
import { ReceiptScanButton } from './ReceiptScanButton';
import { QuickDateChips } from './QuickDateChips';
import { BottomSheet } from '../../components/ui/BottomSheet';
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from '../../components/ui/NumericKeypad';
import type {
  CreateTransactionPayload,
  EnvelopeAnomalyThreshold,
  SplitTransactionPayload,
  TransactionSuggestion
} from '../../services/transaction.service';
import type { BudgetMember, EnvelopeItem, QuickTemplateItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';

function normalizeEnvelopeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface QuickAddExpenseSheetProps {
  isOpen: boolean;
  initialPrefill?: QuickAddPrefill | null;
  onClose: () => void;
  envelopes: EnvelopeItem[];
  isSharedBudget?: boolean;
  members?: BudgetMember[];
  currentUserId?: string;
  isSubmitting?: boolean;
  quickTemplates?: QuickTemplateItem[];
  suggestions?: TransactionSuggestion[];
  onSaveQuickTemplate?: (payload: {
    label: string;
    envelopeName: string;
    defaultAmount?: number;
  }) => Promise<void>;
  onDeleteQuickTemplate?: (templateId: string) => Promise<void>;
  onSplitSubmit?: (payload: SplitTransactionPayload) => Promise<void>;
  anomalyThresholds?: Record<string, EnvelopeAnomalyThreshold>;
  onSubmit: (payload: CreateTransactionPayload) => Promise<void>;
}

export function QuickAddExpenseSheet({
  isOpen,
  initialPrefill,
  onClose,
  envelopes,
  isSharedBudget = false,
  members = [],
  currentUserId = '',
  isSubmitting = false,
  quickTemplates = [],
  suggestions = [],
  onSaveQuickTemplate,
  onDeleteQuickTemplate,
  onSplitSubmit,
  anomalyThresholds = {},
  onSubmit
}: QuickAddExpenseSheetProps) {
  const { t } = useTranslation('transactionsDomain');
  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState<string>(envelopes[0]?.id ?? '');
  const [amountInput, setAmountInput] = useState('');
  const [label, setLabel] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [paidByUserId, setPaidByUserId] = useState(currentUserId);
  const [savingTemplate, setSavingTemplate] = useState(false);
  const [isSplitMode, setIsSplitMode] = useState(false);
  const [splitParts, setSplitParts] = useState<Array<{ envelopeId: string; amount: string }>>([
    { envelopeId: envelopes[0]?.id ?? '', amount: '' },
    { envelopeId: envelopes[1]?.id ?? envelopes[0]?.id ?? '', amount: '' }
  ]);
  const [error, setError] = useState<string | null>(null);
  const [naturalInput, setNaturalInput] = useState('');
  const [parsedPreview, setParsedPreview] = useState<ParsedNaturalExpense | null>(null);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [isDictationOpen, setIsDictationOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  useEffect(() => {
    if (!isOpen || !initialPrefill) return;
    if (initialPrefill.envelopeId) {
      const byId = envelopes.find((env) => env.id === initialPrefill.envelopeId);
      if (byId) setSelectedEnvelopeId(byId.id);
    } else if (initialPrefill.envelopeName) {
      const target = normalizeEnvelopeName(initialPrefill.envelopeName);
      const byName = envelopes.find((env) => normalizeEnvelopeName(env.name) === target);
      if (byName) setSelectedEnvelopeId(byName.id);
    }
    if (initialPrefill.amount !== undefined) {
      setAmountInput(String(initialPrefill.amount));
    }
    if (initialPrefill.label) {
      setLabel(initialPrefill.label);
    }
    if (initialPrefill.date) {
      setDate(initialPrefill.date);
    }
    if (initialPrefill.tags && initialPrefill.tags.length > 0) {
      setTags(initialPrefill.tags);
    }
  }, [isOpen, initialPrefill, envelopes]);

  const applyNaturalExpense = useCallback(
    (rawText: string) => {
      const parsed = parseNaturalExpense(rawText, {
        envelopes,
        suggestions,
        members,
        isSharedBudget
      });

      const hasAnyMatch =
        parsed.amount !== undefined ||
        Boolean(parsed.label) ||
        Boolean(parsed.envelopeId) ||
        Boolean(parsed.date) ||
        Boolean(parsed.paidByUserId) ||
        parsed.tags.length > 0;

      if (!hasAnyMatch) {
        setParsedPreview(null);
        return;
      }

      if (parsed.amount !== undefined) {
        setAmountInput(formatAmountToKeypadString(parsed.amount));
      }
      if (parsed.label) {
        setLabel(parsed.label);
      }
      if (parsed.envelopeId) {
        setSelectedEnvelopeId(parsed.envelopeId);
      }
      if (parsed.date) {
        setDate(parsed.date);
      }
      if (parsed.paidByUserId) {
        setPaidByUserId(parsed.paidByUserId);
      }
      if (parsed.tags.length > 0) {
        setTags((prev) => Array.from(new Set([...prev, ...parsed.tags])));
      }

      setParsedPreview(parsed);
      setError(null);
      triggerHaptic('light');
    },
    [envelopes, suggestions, members, isSharedBudget]
  );

  const handleReceiptScanned = useCallback(
    (receipt: ParsedReceipt) => {
      if (receipt.amount !== null) {
        setAmountInput(formatAmountToKeypadString(receipt.amount));
      }
      if (receipt.merchant) {
        setLabel(receipt.merchant);
        const normalizedMerchant = normalizeEnvelopeName(receipt.merchant);
        const matchedSuggestion = suggestions.find((s) =>
          normalizedMerchant.includes(normalizeEnvelopeName(s.label)) ||
          normalizeEnvelopeName(s.label).includes(normalizedMerchant)
        );
        if (matchedSuggestion) {
          const matchedEnv = envelopes.find(
            (e) =>
              normalizeEnvelopeName(e.name) === normalizeEnvelopeName(matchedSuggestion.envelopeName)
          );
          if (matchedEnv) {
            setSelectedEnvelopeId(matchedEnv.id);
          }
        }
      }
      if (receipt.date) {
        setDate(receipt.date);
      }
      setError(null);
      triggerHaptic('light');
    },
    [envelopes, suggestions]
  );

  const speech = useSpeechRecognition({
    lang: 'fr-FR',
    onFinalTranscript: (transcript) => {
      setNaturalInput(transcript);
      applyNaturalExpense(transcript);
    }
  });

  useEffect(() => {
    if (isOpen) {
      setSelectedEnvelopeId((prev) =>
        envelopes.some((e) => e.id === prev) ? prev : (envelopes[0]?.id ?? '')
      );
      setPaidByUserId(currentUserId);
      setError(null);
    } else {
      speech.stopListening();
      speech.resetTranscript();
      setNaturalInput('');
      setParsedPreview(null);
    }
  }, [isOpen, envelopes, currentUserId]);

  const selectedEnvelope = useMemo(
    () => envelopes.find((e) => e.id === selectedEnvelopeId) ?? envelopes[0] ?? null,
    [envelopes, selectedEnvelopeId]
  );

  const parsedAmount = parseAmountString(amountInput);

  const splitAllocatedSum = useMemo(
    () =>
      Math.round(
        splitParts.reduce((sum, part) => sum + parseAmountString(part.amount), 0) * 100
      ) / 100,
    [splitParts]
  );

  const splitRemainingToAllocate = Math.round((parsedAmount - splitAllocatedSum) * 100) / 100;

  const liveRemaining = useMemo(() => {
    if (!selectedEnvelope) return 0;
    const rollover = selectedEnvelope.rolloverAmount ?? 0;
    const baseAvailable =
      selectedEnvelope.allocatedAmount + rollover - selectedEnvelope.spentOrPaidAmount;
    return Math.round((baseAvailable - parsedAmount) * 100) / 100;
  }, [selectedEnvelope, parsedAmount]);

  const filteredSuggestions = useMemo(() => {
    const query = label.trim().toLowerCase();
    if (!query || suggestions.length === 0) return [];
    return suggestions
      .filter((s) => s.label.toLowerCase().includes(query) && s.label.toLowerCase() !== query)
      .slice(0, 5);
  }, [label, suggestions]);

  const selectEnvelopeByName = (envelopeName: string) => {
    const target = normalizeEnvelopeName(envelopeName);
    const match = envelopes.find((env) => normalizeEnvelopeName(env.name) === target);
    if (match) {
      setSelectedEnvelopeId(match.id);
    }
  };

  const handleApplyTemplate = (tpl: QuickTemplateItem) => {
    selectEnvelopeByName(tpl.envelopeName);
    setLabel(tpl.label);
    if (tpl.defaultAmount !== undefined && tpl.defaultAmount > 0) {
      setAmountInput(formatAmountToKeypadString(tpl.defaultAmount));
    }
  };

  const handleApplySuggestion = (suggestion: TransactionSuggestion) => {
    setLabel(suggestion.label);
    selectEnvelopeByName(suggestion.envelopeName);
    if (!amountInput && suggestion.lastAmount > 0) {
      setAmountInput(formatAmountToKeypadString(suggestion.lastAmount));
    }
  };

  const handleSaveAsFavorite = async () => {
    if (!onSaveQuickTemplate || !selectedEnvelope || !label.trim() || savingTemplate) return;
    setSavingTemplate(true);
    try {
      await onSaveQuickTemplate({
        label: label.trim(),
        envelopeName: selectedEnvelope.name,
        ...(parsedAmount > 0 ? { defaultAmount: parsedAmount } : {})
      });
    } finally {
      setSavingTemplate(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedEnvelope) {
      setError(t('errorSelectEnvelope'));
      return;
    }
    if (parsedAmount <= 0) {
      setError(t('errorAmountPositive'));
      return;
    }
    if (!label.trim()) {
      setError(t('errorNameRequired'));
      return;
    }

    setError(null);
    try {
      if (isSplitMode && onSplitSubmit) {
        const validParts = splitParts
          .map((p) => ({ envelopeId: p.envelopeId, amount: parseAmountString(p.amount) }))
          .filter((p) => p.envelopeId && p.amount > 0);
        const distinctEnvelopes = new Set(validParts.map((p) => p.envelopeId));
        if (distinctEnvelopes.size < 2) {
          setError(t('errorSplitMinEnvelopes'));
          return;
        }
        if (Math.abs(splitRemainingToAllocate) >= 0.01) {
          setError(t('errorSplitRemainingZero'));
          return;
        }
        await onSplitSubmit({
          label: label.trim(),
          date,
          ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
          parts: validParts
        });
      } else {
        await onSubmit({
          envelopeId: selectedEnvelope.id,
          amount: parsedAmount,
          label: label.trim(),
          date,
          type: 'expense',
          ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
          ...(tags.length > 0 ? { tags } : {})
        });
      }
      setAmountInput('');
      setLabel('');
      setTags([]);
      setIsSplitMode(false);
      setNaturalInput('');
      setParsedPreview(null);
      speech.stopListening();
      triggerHaptic('success');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('errorSaveExpense'));
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('quickAddTitle')}>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Barre d'icônes discrète à la demande : 🎤 Dictée, 📷 Ticket, ✂️ Split, ⚙️ Plus */}
        <div
          role="toolbar"
          aria-label="Outils de saisie rapide"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          <button
            type="button"
            aria-expanded={isDictationOpen}
            aria-label="Dictée ou saisie naturelle"
            onClick={() => setIsDictationOpen((prev) => !prev)}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              isDictationOpen
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">🎤</span>
            <span>Dictée</span>
          </button>

          <button
            type="button"
            aria-expanded={isReceiptOpen}
            aria-label="Scanner un ticket"
            onClick={() => setIsReceiptOpen((prev) => !prev)}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              isReceiptOpen
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">📷</span>
            <span>Ticket</span>
          </button>

          {envelopes.length >= 2 && onSplitSubmit && (
            <button
              type="button"
              aria-pressed={isSplitMode}
              aria-label={t('splitAcrossEnvelopes')}
              onClick={() => setIsSplitMode((prev) => !prev)}
              className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                isSplitMode
                  ? 'border-violet-500 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <span aria-hidden="true">✂️</span>
              <span>Split</span>
            </button>
          )}

          <button
            type="button"
            aria-expanded={showMoreOptions}
            aria-label="Plus d’options"
            onClick={() => setShowMoreOptions((prev) => !prev)}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              showMoreOptions
                ? 'border-violet-500 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">⚙️</span>
            <span>Plus</span>
            {tags.length > 0 && (
              <span className="rounded-full bg-violet-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {tags.length}
              </span>
            )}
          </button>
        </div>

        {isReceiptOpen && (
          <ReceiptScanButton
            disabled={isSubmitting}
            onResult={handleReceiptScanned}
            onSelectCandidateAmount={(candidate) => {
              setAmountInput(formatAmountToKeypadString(candidate));
              triggerHaptic('light');
            }}
          />
        )}

        {isDictationOpen && (
        <div className="space-y-2.5 overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-br from-blue-50/80 via-indigo-50/40 to-white p-3.5 shadow-sm dark:border-blue-900/50 dark:from-blue-950/40 dark:via-slate-900/60 dark:to-slate-900">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="quick-add-natural-input"
              className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-200"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span className="truncate">
                {speech.isSupported ? t('expressInputVoiceOrText') : t('expressInputTextOnly')}
              </span>
            </label>
            {(naturalInput || parsedPreview) && !speech.isListening && (
              <button
                type="button"
                onClick={() => {
                  setNaturalInput('');
                  setParsedPreview(null);
                }}
                className="shrink-0 text-[11px] font-semibold text-blue-700 hover:underline dark:text-blue-300"
              >
                {t('clearButton')}
              </button>
            )}
          </div>

          <div
            className={`flex w-full min-w-0 items-center gap-1.5 rounded-2xl border bg-white p-1.5 shadow-sm transition-all dark:bg-slate-900 ${
              speech.isListening
                ? 'border-red-300 ring-2 ring-red-500/20 dark:border-red-700'
                : 'border-blue-200/80 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 dark:border-slate-700 dark:focus-within:border-blue-400'
            }`}
          >
            <input
              id="quick-add-natural-input"
              type="text"
              value={speech.isListening && speech.interimTranscript ? speech.interimTranscript : naturalInput}
              onChange={(e) => setNaturalInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  applyNaturalExpense(naturalInput);
                }
              }}
              placeholder={
                speech.isListening ? t('speakNowPlaceholder') : t('expressInputPlaceholder')
              }
              className="min-h-[44px] w-full min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
            />
            {speech.isSupported && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  if (speech.isListening) {
                    speech.stopListening();
                  } else {
                    speech.startListening();
                  }
                }}
                aria-label={
                  speech.isListening ? t('stopVoiceDictationAria') : t('startVoiceDictationAria')
                }
                aria-pressed={speech.isListening}
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all ${
                  speech.isListening
                    ? 'animate-pulse bg-red-600 text-white shadow-sm'
                    : 'bg-blue-50 text-blue-600 hover:bg-blue-100 active:scale-95 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60'
                }`}
              >
                {speech.isListening ? (
                  <MicOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Mic className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {naturalInput.trim().length > 0 && !speech.isListening && (
            <button
              type="button"
              onClick={() => applyNaturalExpense(naturalInput)}
              className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#1D7DFA] px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 active:scale-[0.99]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('applyExpressInputButton')}</span>
            </button>
          )}

          <div aria-live="polite" className="space-y-1.5">
            {speech.isListening && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50/90 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                </span>
                <span className="min-w-0">{t('listeningHint')}</span>
              </div>
            )}
            {speech.error && (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                {speech.error}
              </p>
            )}
            {parsedPreview && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] font-semibold">
                <span className="text-blue-700 dark:text-blue-300">{t('detectedPrefix')}</span>
                {parsedPreview.amount !== undefined && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-100">
                    {formatCurrency(parsedPreview.amount)}
                  </span>
                )}
                {parsedPreview.label && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-100">
                    {parsedPreview.label}
                  </span>
                )}
                {parsedPreview.envelopeName && (
                  <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-violet-800 dark:bg-violet-950/70 dark:text-violet-200">
                    {parsedPreview.envelopeName}
                  </span>
                )}
                {parsedPreview.dateLabel && (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200">
                    {parsedPreview.dateLabel}
                  </span>
                )}
                {parsedPreview.paidByName && (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800 dark:bg-amber-950/70 dark:text-amber-200">
                    {t('paidByPreview', { name: parsedPreview.paidByName })}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        )}

        {quickTemplates.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t('favoritesHeading')}
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {quickTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="flex shrink-0 items-center gap-1 rounded-2xl border border-amber-200 bg-amber-50/80 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  <button
                    type="button"
                    onClick={() => handleApplyTemplate(tpl)}
                    className="inline-flex items-center gap-1"
                  >
                    <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                    <span>{tpl.label}</span>
                    {tpl.defaultAmount !== undefined && (
                      <span className="opacity-75 tabular-nums">
                        ({formatCurrency(tpl.defaultAmount)})
                      </span>
                    )}
                  </button>
                  {onDeleteQuickTemplate && (
                    <button
                      type="button"
                      onClick={() => void onDeleteQuickTemplate(tpl.id)}
                      aria-label={t('deleteFavoriteAria', { label: tpl.label })}
                      className="ml-1 rounded-full p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sélecteur d'enveloppe en chips horizontaux tactiles */}
        {!isSplitMode && envelopes.length > 0 && (
          <div className="space-y-1.5">
            <p className="px-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('targetEnvelopeLabel')}
            </p>
            <div
              role="radiogroup"
              aria-label={t('targetEnvelopeLabel')}
              className="flex gap-2 overflow-x-auto pb-1"
            >
              {envelopes.map((env) => {
                const isSelected = selectedEnvelope?.id === env.id;
                const available =
                  env.allocatedAmount + (env.rolloverAmount ?? 0) - env.spentOrPaidAmount;
                return (
                  <button
                    key={env.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      triggerHaptic('light');
                      setSelectedEnvelopeId(env.id);
                    }}
                    className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-violet-500 bg-violet-50 text-violet-900 shadow-xs dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span aria-hidden="true">{env.icon || '✉️'}</span>
                    <span>{env.name}</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        available < 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : isSelected
                            ? 'text-violet-600 dark:text-violet-300'
                            : 'text-slate-400 dark:text-slate-400'
                      }`}
                    >
                      {formatCurrency(available)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-slate-50 p-3 text-center dark:bg-slate-800/70">
          <p className="text-4xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {amountInput || '0'} €
          </p>
          {selectedEnvelope && (
            <p
              className={`mt-1 text-xs font-medium ${
                liveRemaining < 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t('remainingInNamedEnvelope', {
                name: selectedEnvelope.name,
                amount: formatCurrency(liveRemaining)
              })}
            </p>
          )}
          {!isSplitMode &&
            selectedEnvelope &&
            anomalyThresholds[selectedEnvelope.id]?.warningThreshold &&
            parsedAmount > anomalyThresholds[selectedEnvelope.id]!.warningThreshold! && (
              <p
                role="status"
                className="mt-2 rounded-xl bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
              >
                {t('unusualAmountWarning', {
                  median: formatCurrency(anomalyThresholds[selectedEnvelope.id]!.median)
                })}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsKeypadOpen((prev) => !prev)}
                aria-expanded={isKeypadOpen}
                className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
              </button>
            </div>
        </div>

        {isKeypadOpen && <NumericKeypad value={amountInput} onChange={setAmountInput} />}

        {envelopes.length >= 2 && onSplitSubmit && isSplitMode && (
          <div className="space-y-2 rounded-2xl border border-violet-200 bg-violet-50/40 p-3 dark:border-violet-900/60 dark:bg-violet-950/20">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600 dark:text-slate-300">
                    {t('splitRemainingLabel')}
                  </span>
                  <span
                    className={
                      Math.abs(splitRemainingToAllocate) < 0.01
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }
                  >
                    {formatCurrency(splitRemainingToAllocate)}
                  </span>
                </div>

                {splitParts.map((part, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <DropdownSelect
                        value={part.envelopeId}
                        onChange={(val) =>
                          setSplitParts((prev) =>
                            prev.map((p, i) => (i === idx ? { ...p, envelopeId: val } : p))
                          )
                        }
                        options={envelopes.map((env) => ({
                          value: env.id,
                          label: env.name,
                          icon: env.icon,
                        }))}
                      />
                    </div>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={part.amount}
                      onChange={(e) =>
                        setSplitParts((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, amount: e.target.value } : p))
                        )
                      }
                      placeholder="0,00"
                      aria-label={t('splitAmountAria', { index: idx + 1 })}
                      className="w-24 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-right text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    {idx === splitParts.length - 1 && splitRemainingToAllocate > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setSplitParts((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    amount: formatAmountToKeypadString(
                                      parseAmountString(p.amount) + splitRemainingToAllocate
                                    )
                                  }
                                : p
                            )
                          )
                        }
                        className="rounded-xl bg-violet-600 px-2 py-1.5 text-[11px] font-semibold text-white hover:bg-violet-700"
                      >
                        {t('splitCompleteButton')}
                      </button>
                    )}
                  </div>
                ))}
          </div>
        )}

        <div>
          <input
            type="text"
            value={label}
            onFocus={() => setIsKeypadOpen(false)}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={t('quickLabelPlaceholder')}
            aria-label={t('expenseLabelAria')}
            className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        {filteredSuggestions.length > 0 && (
          <div className="flex flex-wrap gap-1.5" aria-label={t('labelSuggestionsAria')}>
            {filteredSuggestions.map((s) => (
              <button
                key={`${s.label}-${s.envelopeName}`}
                type="button"
                onClick={() => handleApplySuggestion(s)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {s.label} · <span className="opacity-75">{s.envelopeName}</span>
              </button>
            ))}
          </div>
        )}

        {showMoreOptions && (
          <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/70">
            <QuickDateChips value={date} onChange={setDate} />

            {!isSplitMode && <TagInput tags={tags} onChange={setTags} />}

            {isSharedBudget && members.length > 0 && (
              <DropdownSelect
                label={t('paidByLabel')}
                value={paidByUserId}
                onChange={setPaidByUserId}
                options={members.map((m) => ({
                  value: m.userId,
                  label: m.displayName || t('memberFallback'),
                  icon: m.avatarEmoji || '👤',
                  sublabel: m.userId === currentUserId ? t('meLabel') : undefined
                }))}
              />
            )}

            {onSaveQuickTemplate && label.trim().length > 0 && selectedEnvelope && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => void handleSaveAsFavorite()}
                  disabled={savingTemplate}
                  className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
                >
                  <Star className="h-3.5 w-3.5" />
                  {t('saveAsFavoriteButton')}
                </button>
              </div>
            )}
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </p>
        )}

        <div className="sticky bottom-0 z-10 -mx-5 border-t border-slate-200/70 bg-white/95 px-5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
          <button
            type="submit"
            disabled={isSubmitting || !selectedEnvelope}
            className="w-full rounded-2xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? t('savingButton')
              : `${t('saveExpenseButton')}${
                  parsedAmount > 0 ? ` · ${formatCurrency(parsedAmount)}` : ''
                }`}
          </button>
        </div>
      </form>
    </BottomSheet>
  );
}
