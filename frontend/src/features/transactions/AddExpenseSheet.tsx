import { ArrowUpRight, Camera, Loader2, Mic, MicOff, RotateCcw, ShieldCheck, Star, Trash2, X } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from '../../components/ui/NumericKeypad';
import { TagInput } from '../../components/ui/TagInput';
import { useReceiptScanner } from '../../hooks/useReceiptScanner';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useTranslation } from '../../i18n';
import type {
  EnvelopeAnomalyThreshold,
  SplitTransactionPayload,
  TransactionSuggestion
} from '../../services/transaction.service';
import type {
  BudgetMember,
  EnvelopeItem,
  QuickTemplateItem,
  TransactionItem
} from '../../types/budget.types';
import { formatCurrency, toDateInputValue } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import {
  parseNaturalExpense
} from '../../utils/parseNaturalExpense';
import type { ParsedReceipt } from '../../utils/parseReceiptText';
import { loadProgressiveDisclosureState } from '../../utils/progressiveDisclosure';
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';
import { AmountHeroField, MemberPayerSelector } from '../budget/SharedFormFields';
import { QuickDateChips } from './QuickDateChips';
import { SplitExpenseSection } from './add-expense/SplitExpenseSection';

function normalizeEnvelopeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface AddExpensePayload {
  envelopeId: string;
  type: 'expense' | 'income';
  amount: number;
  label: string;
  date: string;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: 'none' | 'expected' | 'partial' | 'reimbursed';
  reimbursementExpectedAmount?: number;
  reimbursementFrom?: string;
}

export interface AddExpenseSheetProps {
  isOpen: boolean;
  onClose: () => void;
  envelope?: EnvelopeItem | null;
  initialPrefill?: QuickAddPrefill | null;
  defaultDate?: string;
  initialTransaction?: TransactionItem | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  suggestions?: TransactionSuggestion[];
  envelopes?: EnvelopeItem[];
  quickTemplates?: QuickTemplateItem[];
  anomalyThresholds?: Record<string, EnvelopeAnomalyThreshold>;
  onSplitSubmit?: (payload: SplitTransactionPayload) => Promise<void>;
  onSaveQuickTemplate?: (payload: {
    label: string;
    envelopeName: string;
    defaultAmount?: number;
  }) => Promise<void>;
  onDeleteQuickTemplate?: (templateId: string) => Promise<void>;
  onSubmit: (payload: AddExpensePayload) => Promise<void> | void;
  onDelete?: (transactionId: string) => Promise<void> | void;
}

/**
 * Tiroir unifié de saisie ou d'édition rapide d'une dépense variable au pouce.
 * Niveau 1 (par défaut) : Montant Hero + pavé numérique, Enveloppe, Libellé, Payeur (si partagé), Valider.
 * Niveau 2 (`Plus d'options`) : Date, Remboursement, Split, OCR, Dictée vocale, Favoris, Notes & Tags.
 */
export function AddExpenseSheet({
  isOpen,
  onClose,
  envelope = null,
  initialPrefill = null,
  defaultDate,
  initialTransaction = null,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  suggestions = [],
  envelopes = [],
  quickTemplates = [],
  anomalyThresholds = {},
  onSplitSubmit,
  onSaveQuickTemplate,
  onDeleteQuickTemplate,
  onSubmit,
  onDelete
}: AddExpenseSheetProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const isEditing = Boolean(initialTransaction);
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState<string>(
    envelope?.id ?? envelopes[0]?.id ?? ''
  );
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [amountInput, setAmountInput] = useState('');
  const [label, setLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isReimbursementExpected, setIsReimbursementExpected] = useState(false);
  const [reimbursementExpectedInput, setReimbursementExpectedInput] = useState('');
  const [reimbursementFrom, setReimbursementFrom] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [paidByUserId, setPaidByUserId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSplitMode, setIsSplitMode] = useState(false);
  const [splitParts, setSplitParts] = useState<Array<{ envelopeId: string; amount: string }>>([]);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [savingTemplate, setSavingTemplate] = useState(false);

  const labelInputId = useId();
  const notesInputId = useId();
  const notesHintId = useId();
  const receiptInputRef = useRef<HTMLInputElement | null>(null);
  const receiptScanner = useReceiptScanner();

  const handleReceiptFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const parsed: ParsedReceipt | null = await receiptScanner.scanFile(file);
    if (parsed && (parsed.amount !== null || parsed.merchant || parsed.date)) {
      if (parsed.amount !== null) {
        setAmountInput(formatAmountToKeypadString(parsed.amount));
      }
      if (parsed.merchant) {
        setLabel(parsed.merchant);
      }
      if (parsed.date) {
        setDateValue(parsed.date);
      }
      setErrorMessage(null);
      triggerHaptic('light');
    }
  };

  const applyNaturalText = useCallback(
    (raw: string) => {
      if (!raw.trim()) return;
      const parsed = parseNaturalExpense(raw, { envelopes });
      if (parsed.amount !== undefined && parsed.amount !== null) {
        setAmountInput(formatAmountToKeypadString(parsed.amount));
      }
      if (parsed.label) {
        setLabel(parsed.label);
      }
      if (parsed.envelopeId) {
        setSelectedEnvelopeId(parsed.envelopeId);
      }
      if (parsed.date) {
        setDateValue(parsed.date);
      }
    },
    [envelopes]
  );

  const speech = useSpeechRecognition({
    lang: 'fr-FR',
    onFinalTranscript: (transcript) => {
      applyNaturalText(transcript);
      triggerHaptic('light');
    }
  });

  useEffect(() => {
    if (!isOpen) return;

    const alwaysAdvanced = loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions;

    if (initialTransaction) {
      setSelectedEnvelopeId(initialTransaction.envelopeId ?? envelope?.id ?? envelopes[0]?.id ?? '');
      setTransactionType(initialTransaction.type === 'income' ? 'income' : 'expense');
      setAmountInput(formatAmountToKeypadString(initialTransaction.amount));
      setLabel(initialTransaction.label);
      setNotes(initialTransaction.notes ?? '');
      setTags(initialTransaction.tags ?? []);
      setDateValue(toDateInputValue(initialTransaction.date));
      setPaidByUserId(initialTransaction.paidByUserId ?? currentUserId);
      setShowAdvancedOptions(
        alwaysAdvanced ||
          initialTransaction.type === 'income' ||
          Boolean(initialTransaction.notes?.trim()) ||
          (initialTransaction.tags?.length ?? 0) > 0
      );
    } else {
      let nextEnvelopeId = envelope?.id ?? envelopes[0]?.id ?? '';
      if (initialPrefill?.envelopeId) {
        const byId = envelopes.find((env) => env.id === initialPrefill.envelopeId);
        if (byId) nextEnvelopeId = byId.id;
      } else if (initialPrefill?.envelopeName) {
        const target = normalizeEnvelopeName(initialPrefill.envelopeName);
        const byName = envelopes.find((env) => normalizeEnvelopeName(env.name) === target);
        if (byName) nextEnvelopeId = byName.id;
      }
      setSelectedEnvelopeId(nextEnvelopeId);
      setTransactionType('expense');
      setAmountInput(
        initialPrefill?.amount !== undefined
          ? formatAmountToKeypadString(initialPrefill.amount)
          : ''
      );
      setLabel(initialPrefill?.label ?? '');
      setNotes('');
      setTags(initialPrefill?.tags ?? []);
      setDateValue(initialPrefill?.date ?? resolvedDefaultDate);
      setPaidByUserId(currentUserId);
      setIsReimbursementExpected(false);
      setReimbursementExpectedInput('');
      setReimbursementFrom('');
      setShowAdvancedOptions(alwaysAdvanced);
    }

    setIsSplitMode(false);
    setSplitParts([]);
    setIsKeypadOpen(true);
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, initialTransaction, initialPrefill, envelope, envelopes, resolvedDefaultDate, currentUserId]);

  const activeEnvelope = useMemo(
    () =>
      envelopes.find((env) => env.id === selectedEnvelopeId) ??
      envelope ??
      envelopes[0] ??
      null,
    [envelopes, selectedEnvelopeId, envelope]
  );

  const numericAmount = parseAmountString(amountInput);
  const isRefund = transactionType === 'income';

  const splitAllocatedSum = useMemo(
    () =>
      Math.round(
        splitParts.reduce((sum, part) => sum + parseAmountString(part.amount), 0) * 100
      ) / 100,
    [splitParts]
  );
  const splitRemainingToAllocate =
    Math.round((numericAmount - splitAllocatedSum) * 100) / 100;

  const projectedRemainingInEnvelope = useMemo(() => {
    if (!activeEnvelope) return 0;
    const available = activeEnvelope.allocatedAmount + (activeEnvelope.rolloverAmount ?? 0);
    const previousSignedSpent =
      initialTransaction && initialTransaction.envelopeId === activeEnvelope.id
        ? initialTransaction.type === 'income'
          ? -initialTransaction.amount
          : initialTransaction.amount
        : 0;
    const nextSignedSpent = transactionType === 'income' ? -numericAmount : numericAmount;
    const projectedSpent = activeEnvelope.spentOrPaidAmount - previousSignedSpent + nextSignedSpent;
    const raw = available - projectedSpent;
    return Math.round((raw + Number.EPSILON) * 100) / 100;
  }, [activeEnvelope, initialTransaction, numericAmount, transactionType]);

  const anomalyThreshold = activeEnvelope ? anomalyThresholds[activeEnvelope.id] : undefined;
  const isAnomalyWarning =
    !isRefund &&
    !isSplitMode &&
    Boolean(
      anomalyThreshold &&
        anomalyThreshold.warningThreshold !== null &&
        numericAmount > 0 &&
        numericAmount >= anomalyThreshold.warningThreshold
    );

  if (!activeEnvelope) {
    return null;
  }

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('errorAmountPositive'));
      return;
    }

    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      setErrorMessage(
        isRefund ? t('errorRefundLabelRequired') : t('errorExpenseLabelRequired')
      );
      return;
    }

    const isoDate = new Date(`${dateValue}T12:00:00.000Z`).toISOString();

    if (isSplitMode && onSplitSubmit) {
      const validParts = splitParts
        .map((part) => ({
          envelopeId: part.envelopeId,
          amount: parseAmountString(part.amount)
        }))
        .filter((part) => part.envelopeId && part.amount > 0);

      if (validParts.length < 2) {
        setErrorMessage(t('splitMinPartsError'));
        return;
      }
      if (Math.abs(splitRemainingToAllocate) >= 0.01) {
        setErrorMessage(t('splitSumMismatchError'));
        return;
      }

      try {
        await onSplitSubmit({
          label: trimmedLabel,
          date: isoDate,
          parts: validParts,
          ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
          ...(tags.length > 0 ? { tags } : {})
        });
        triggerHaptic('success');
        onClose();
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : t('errorSaveOperation'));
      }
      return;
    }

    const trimmedNotes = notes.trim();
    const shouldSendNotes =
      trimmedNotes.length > 0 || (isEditing && Boolean(initialTransaction?.notes));

    try {
      await onSubmit({
        envelopeId: activeEnvelope.id,
        type: transactionType,
        amount: numericAmount,
        label: trimmedLabel,
        date: isoDate,
        ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
        ...(shouldSendNotes ? { notes: trimmedNotes } : {}),
        ...(tags.length > 0 || (isEditing && (initialTransaction?.tags?.length ?? 0) > 0)
          ? { tags }
          : {}),
        ...(isReimbursementExpected && transactionType === 'expense'
          ? {
              reimbursementStatus: 'expected' as const,
              reimbursementExpectedAmount:
                parseAmountString(reimbursementExpectedInput) > 0
                  ? parseAmountString(reimbursementExpectedInput)
                  : numericAmount,
              ...(reimbursementFrom.trim() ? { reimbursementFrom: reimbursementFrom.trim() } : {})
            }
          : isEditing &&
              initialTransaction?.reimbursementStatus &&
              initialTransaction.reimbursementStatus !== 'none'
            ? { reimbursementStatus: 'none' as const }
            : {})
      });
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorSaveOperation'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialTransaction || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialTransaction.id);
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorDeleteExpense'));
    }
  };

  const sheetTitle = isEditing
    ? isRefund
      ? t('editRefundTitle')
      : t('editExpenseTitle')
    : isRefund
      ? t('addRefundTitle', { name: activeEnvelope.name })
      : t('addExpenseTitle', { name: activeEnvelope.name });

  const subtitleText =
    projectedRemainingInEnvelope < 0
      ? t('remainingInEnvelopeOverspent', {
          amount: formatCurrency(projectedRemainingInEnvelope)
        })
      : t('remainingInEnvelope', {
          amount: formatCurrency(projectedRemainingInEnvelope)
        });

  const envelopeAvailable = activeEnvelope.allocatedAmount + (activeEnvelope.rolloverAmount ?? 0);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={sheetTitle}>
      <form
        method="post"
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        {/* Niveau 1 : Montant Hero + Restant dynamique + Pavé numérique */}
        <div className="space-y-2">
          <div onClick={() => setIsKeypadOpen(true)}>
            <AmountHeroField value={amountInput} onChange={setAmountInput} subtitle="" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              data-testid="live-remaining-in-envelope"
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                projectedRemainingInEnvelope < 0
                  ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                  : (isRefund && numericAmount > 0) ||
                      (envelopeAvailable > 0 &&
                        projectedRemainingInEnvelope / envelopeAvailable >= 0.2)
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
              }`}
            >
              {subtitleText}
            </span>

            <button
              type="button"
              onClick={() => setIsKeypadOpen((prev) => !prev)}
              aria-expanded={isKeypadOpen}
              className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
            </button>
          </div>

          {isAnomalyWarning && anomalyThreshold && (
            <p
              role="status"
              className="mx-auto max-w-xs rounded-xl bg-amber-50 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
            >
              ⚠️ Montant inhabituel pour {activeEnvelope.name} (médiane{' '}
              {formatCurrency(anomalyThreshold.median)})
            </p>
          )}

          {envelopeAvailable > 0 && (
            <div className="mx-auto h-1.5 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  projectedRemainingInEnvelope < 0
                    ? 'bg-red-500'
                    : projectedRemainingInEnvelope / envelopeAvailable < 0.2
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(
                      0,
                      ((envelopeAvailable - projectedRemainingInEnvelope) / envelopeAvailable) * 100
                    )
                  )}%`
                }}
              />
            </div>
          )}
        </div>

        {isKeypadOpen && <NumericKeypad value={amountInput} onChange={setAmountInput} />}

        {/* Sélecteur d'enveloppe en pilules horizontales */}
        {!isSplitMode && envelopes.length > 1 && (
          <div
            role="radiogroup"
            aria-label={t('envelopeSelectLabel')}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {envelopes.map((env) => {
              const isSelected = env.id === activeEnvelope.id;
              return (
                <button
                  key={env.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setSelectedEnvelopeId(env.id);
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
                </button>
              );
            })}
          </div>
        )}

        {/* Champ Libellé + Raccourcis compacts OCR / Voix + Suggestions */}
        <div className="space-y-3">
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
                    onChange={handleReceiptFileChange}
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
              onFocus={() => setIsKeypadOpen(false)}
              onChange={(event) => setLabel(event.target.value)}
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
                        setAmountInput(formatAmountToKeypadString(candidate));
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
          </div>

          {!isEditing &&
            label.trim().length > 0 &&
            suggestions
              .filter(
                (s) =>
                  s.label.toLowerCase().includes(label.trim().toLowerCase()) &&
                  s.label.toLowerCase() !== label.trim().toLowerCase()
              )
              .slice(0, 5).length > 0 && (
              <div className="flex flex-wrap gap-1.5" aria-label={t('labelSuggestionsAria')}>
                {suggestions
                  .filter(
                    (s) =>
                      s.label.toLowerCase().includes(label.trim().toLowerCase()) &&
                      s.label.toLowerCase() !== label.trim().toLowerCase()
                  )
                  .slice(0, 5)
                  .map((s) => (
                    <button
                      key={`${s.label}-${s.envelopeName}`}
                      type="button"
                      onClick={() => {
                        setLabel(s.label);
                        if (!amountInput && s.lastAmount > 0) {
                          setAmountInput(formatAmountToKeypadString(s.lastAmount));
                        }
                        const matched = envelopes.find(
                          (env) =>
                            normalizeEnvelopeName(env.name) ===
                            normalizeEnvelopeName(s.envelopeName)
                        );
                        if (matched) {
                          setSelectedEnvelopeId(matched.id);
                        }
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {s.label} · <span className="opacity-75">{s.envelopeName}</span>
                    </button>
                  ))}
              </div>
            )}

          {isSharedBudget && (
            <MemberPayerSelector
              label={isRefund ? t('receivedByLabel') : t('paidByLabel')}
              members={members}
              selectedMemberId={paidByUserId}
              currentUserId={currentUserId}
              onSelect={setPaidByUserId}
            />
          )}

          {/* Niveau 2 : Plus d'options (replié par défaut) */}
          <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              aria-expanded={showAdvancedOptions}
              onClick={() => setShowAdvancedOptions((prev) => !prev)}
              className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <span>
                {showAdvancedOptions ? '▾' : '▸'} {tCommon('advancedOptions')}
              </span>
              <span className="text-[11px] font-normal text-slate-400">
                Date, split, favoris, notes…
              </span>
            </button>

            {showAdvancedOptions && (
              <div className="space-y-3.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                {/* Date */}
                <QuickDateChips value={dateValue} onChange={setDateValue} />

                {/* Type : Dépense / Remboursement */}
                <fieldset className="rounded-2xl border border-slate-100 bg-slate-50/70 p-1.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <legend className="sr-only">{t('operationTypeLegend')}</legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    <label
                      className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                        !isRefund
                          ? 'bg-[#1D7DFA] text-white shadow-sm'
                          : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name="transactionType"
                        value="expense"
                        checked={!isRefund}
                        onChange={() => setTransactionType('expense')}
                        className="sr-only"
                      />
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t('expenseOption')}</span>
                    </label>

                    <label
                      className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                        isRefund
                          ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500'
                          : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name="transactionType"
                        value="income"
                        checked={isRefund}
                        onChange={() => setTransactionType('income')}
                        className="sr-only"
                      />
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t('refundOption')}</span>
                    </label>
                  </div>
                </fieldset>

                {/* Favoris / Templates rapides */}
                {!isEditing && quickTemplates.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Favoris rapides
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickTemplates.map((tpl) => (
                        <div
                          key={tpl.id}
                          className="inline-flex items-center gap-1 rounded-xl border border-amber-200/80 bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setLabel(tpl.label);
                              if (tpl.defaultAmount && tpl.defaultAmount > 0) {
                                setAmountInput(formatAmountToKeypadString(tpl.defaultAmount));
                              }
                              const matched = envelopes.find(
                                (env) =>
                                  normalizeEnvelopeName(env.name) ===
                                  normalizeEnvelopeName(tpl.envelopeName)
                              );
                              if (matched) setSelectedEnvelopeId(matched.id);
                              triggerHaptic('light');
                            }}
                          >
                            ⭐ {tpl.label}
                            {tpl.defaultAmount ? ` · ${formatCurrency(tpl.defaultAmount)}` : ''}
                          </button>
                          {onDeleteQuickTemplate && (
                            <button
                              type="button"
                              aria-label={`Supprimer le favori ${tpl.label}`}
                              onClick={() => void onDeleteQuickTemplate(tpl.id)}
                              className="ml-0.5 rounded-full p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-300"
                            >
                              <X className="h-3 w-3" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {!isEditing && onSaveQuickTemplate && label.trim().length > 0 && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={savingTemplate}
                      onClick={async () => {
                        setSavingTemplate(true);
                        try {
                          await onSaveQuickTemplate({
                            label: label.trim(),
                            envelopeName: activeEnvelope.name,
                            ...(numericAmount > 0 ? { defaultAmount: numericAmount } : {})
                          });
                        } finally {
                          setSavingTemplate(false);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
                    >
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('saveAsFavoriteButton')}
                    </button>
                  </div>
                )}

                {/* Split multi-enveloppes */}
                {!isEditing && envelopes.length >= 2 && onSplitSubmit && (
                  <SplitExpenseSection
                    isSplitMode={isSplitMode}
                    splitParts={splitParts}
                    splitRemainingToAllocate={splitRemainingToAllocate}
                    envelopes={envelopes}
                    onToggleSplitMode={() => {
                      setIsSplitMode((prev) => {
                        const next = !prev;
                        if (next && splitParts.length === 0) {
                          const other =
                            envelopes.find((e) => e.id !== activeEnvelope.id) ?? envelopes[0];
                          setSplitParts([
                            { envelopeId: activeEnvelope.id, amount: '' },
                            { envelopeId: other.id, amount: '' }
                          ]);
                        }
                        return next;
                      });
                    }}
                    onChangeSplitParts={setSplitParts}
                  />
                )}

                {/* Notes & Tags */}
                <div>
                  <label
                    htmlFor={notesInputId}
                    className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                  >
                    {t('notesOptionalLabel')}
                  </label>
                  <textarea
                    id={notesInputId}
                    name="notes"
                    rows={2}
                    maxLength={300}
                    value={notes}
                    aria-describedby={notesHintId}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder={t('notesPlaceholder')}
                    className="mt-1 w-full resize-y bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
                  />
                  <p
                    id={notesHintId}
                    className="mt-1 text-right text-[11px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
                  >
                    {notes.length} / 300
                  </p>
                </div>

                <TagInput tags={tags} onChange={setTags} />

                {/* Remboursement attendu (uniquement dans Plus d'options pour préserver la saisie rapide) */}
                {transactionType === 'expense' && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-700/80 dark:bg-slate-800/50">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={isReimbursementExpected}
                        onChange={(event) => setIsReimbursementExpected(event.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-eparnio-violet focus:ring-eparnio-violet"
                      />
                      <span>Remboursement attendu</span>
                    </label>
                    {isReimbursementExpected && (
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            Montant attendu (€)
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={reimbursementExpectedInput}
                            onChange={(event) => setReimbursementExpectedInput(event.target.value)}
                            placeholder={numericAmount > 0 ? String(numericAmount) : '0,00'}
                            aria-label="Montant attendu"
                            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            De qui ?
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={reimbursementFrom}
                            onChange={(event) => setReimbursementFrom(event.target.value)}
                            placeholder="Mutuelle, Alex, Pro..."
                            aria-label="Attendu de"
                            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600"
          >
            {errorMessage}
          </p>
        )}

        <div className="sticky bottom-0 z-10 -mx-3.5 space-y-2 border-t border-slate-200/70 bg-white/95 px-3.5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
          <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting
              ? t('savingButton')
              : `${isEditing ? t('saveButton') : t('addButton')}${
                  numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
                }`}
          </Button>

          {isEditing && onDelete && (
            <div>
              {!isConfirmingDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  fullWidth
                  disabled={isSubmitting}
                  onClick={() => setIsConfirmingDelete(true)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('deleteButton')}
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    {t('cancelButton')}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={handleConfirmDelete}
                  >
                    {t('confirmDeleteButton')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </form>
    </BottomSheet>
  );
}
