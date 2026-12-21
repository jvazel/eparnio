import { QueryClient, QueryClientContext, useQuery } from '@tanstack/react-query';
import { type ChangeEvent, type FormEvent, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  formatAmountToKeypadString,
  parseAmountString
} from '../../../components/ui/NumericKeypad';
import { useReceiptScanner } from '../../../hooks/useReceiptScanner';
import { useSpeechRecognition } from '../../../hooks/useSpeechRecognition';
import { useTranslation } from '../../../i18n';
import { fetchPayeeRules, suggestCategoryServer } from '../../../services/payeeRule.service';
import type {
  EnvelopeAnomalyThreshold,
  SplitTransactionPayload,
  TransactionSuggestion
} from '../../../services/transaction.service';
import type {
  EnvelopeItem,
  QuickTemplateItem,
  TransactionItem
} from '../../../types/budget.types';
import { applyPayeeRules } from '../../../utils/applyPayeeRules';
import { suggestEnvelope } from '../../../utils/smartCategorizer';
import { recordEnvelopeUsage } from '../../../utils/envelopeUsage';
import { formatCurrency, toDateInputValue } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';
import { parseNaturalExpense } from '../../../utils/parseNaturalExpense';
import type { ParsedReceipt } from '../../../utils/parseReceiptText';
import { loadProgressiveDisclosureState } from '../../../utils/progressiveDisclosure';
import type { QuickAddPrefill } from '../../../utils/quickAddDeepLink';
import type { AddExpensePayload } from '../AddExpenseSheet';

function normalizeEnvelopeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface UseAddExpenseFormParams {
  isOpen: boolean;
  onClose: () => void;
  envelope?: EnvelopeItem | null;
  initialPrefill?: QuickAddPrefill | null;
  defaultDate?: string;
  initialTransaction?: TransactionItem | null;
  currentUserId?: string;
  isSharedBudget: boolean;
  envelopes: EnvelopeItem[];
  anomalyThresholds: Record<string, EnvelopeAnomalyThreshold>;
  onSplitSubmit?: (payload: SplitTransactionPayload) => Promise<void>;
  onSaveQuickTemplate?: (payload: {
    label: string;
    envelopeName: string;
    defaultAmount?: number;
  }) => Promise<void>;
  onSubmit: (payload: AddExpensePayload) => Promise<void> | void;
  onDelete?: (transactionId: string) => Promise<void> | void;
}

const FALLBACK_QUERY_CLIENT = new QueryClient();

export function useAddExpenseForm({
  isOpen,
  onClose,
  envelope = null,
  initialPrefill = null,
  defaultDate,
  initialTransaction = null,
  currentUserId,
  isSharedBudget,
  envelopes,
  anomalyThresholds,
  onSplitSubmit,
  onSaveQuickTemplate,
  onSubmit,
  onDelete
}: UseAddExpenseFormParams) {
  const { t } = useTranslation('transactionsDomain');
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

  const activeBudgetId = envelope?.budgetId ?? envelopes[0]?.budgetId ?? null;
  const lastAutoRuleKeyRef = useRef<string | null>(null);
  const queryClient = useContext(QueryClientContext);

  const payeeRulesQuery = useQuery(
    {
      queryKey: ['payee-rules', activeBudgetId],
      queryFn: () => fetchPayeeRules(activeBudgetId!),
      enabled: Boolean(queryClient) && isOpen && Boolean(activeBudgetId) && !isEditing,
      staleTime: 60_000
    },
    queryClient ?? FALLBACK_QUERY_CLIENT
  );

  useEffect(() => {
    if (!isOpen) {
      lastAutoRuleKeyRef.current = null;
      manualEnvelopeLockRef.current = false;
      setSuggestedEnvelopeId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isEditing || envelope || manualEnvelopeLockRef.current) return;
    const rules = payeeRulesQuery.data ?? [];

    const numericAmount = parseAmountString(amountInput);
    const amountForRule =
      Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : undefined;
    if (!label.trim() && amountForRule === undefined) return;

    const match =
      rules.length > 0
        ? applyPayeeRules(label, transactionType, rules, envelopes, amountForRule)
        : null;

    if (match) {
      const ruleKey = `${match.matchedRule.id}:${match.resolvedEnvelopeId ?? ''}`;
      if (lastAutoRuleKeyRef.current === ruleKey) return;
      lastAutoRuleKeyRef.current = ruleKey;

      if (match.resolvedEnvelopeId) {
        setSelectedEnvelopeId(match.resolvedEnvelopeId);
        setSuggestedEnvelopeId(match.resolvedEnvelopeId);
      }
      if (match.addTags.length > 0) {
        setTags((prev) => Array.from(new Set([...prev, ...match.addTags])).slice(0, 5));
      }
      return;
    }

    if (label.trim().length >= 3) {
      const smartMatch = suggestEnvelope({
        rawLabel: label,
        amount: amountForRule,
        transactionType,
        envelopes
      });
      if (!smartMatch) return;

      const smartKey = `smart:${smartMatch.source}:${smartMatch.envelopeId}`;
      if (lastAutoRuleKeyRef.current === smartKey) return;
      lastAutoRuleKeyRef.current = smartKey;

      setSelectedEnvelopeId(smartMatch.envelopeId);
      setSuggestedEnvelopeId(smartMatch.envelopeId);
    }
  }, [
    isOpen,
    isEditing,
    envelope,
    payeeRulesQuery.data,
    label,
    amountInput,
    transactionType,
    envelopes
  ]);

  // Suggestion évolutive côté backend (Naïve Bayes multi-mois, source de vérité multi-appareils)
  // avec fallback silencieux sur les règles et le moteur local en mode hors-ligne.
  useEffect(() => {
    if (
      !queryClient ||
      !isOpen ||
      isEditing ||
      envelope ||
      manualEnvelopeLockRef.current ||
      !activeBudgetId ||
      transactionType !== 'expense'
    ) {
      return;
    }

    const trimmed = label.trim();
    if (trimmed.length < 3) return;

    const numericAmount = parseAmountString(amountInput);
    const amountForRule =
      Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : undefined;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      void suggestCategoryServer(activeBudgetId, {
        label: trimmed,
        amount: amountForRule,
        date: dateValue
      })
        .then((suggestion) => {
          if (cancelled || !suggestion || manualEnvelopeLockRef.current) return;
          const exists = envelopes.some((env) => env.id === suggestion.envelopeId);
          if (!exists) return;

          const serverKey = `server:${suggestion.source}:${suggestion.envelopeId}`;
          if (lastAutoRuleKeyRef.current === serverKey) return;
          lastAutoRuleKeyRef.current = serverKey;

          setSelectedEnvelopeId(suggestion.envelopeId);
          setSuggestedEnvelopeId(suggestion.envelopeId);
        })
        .catch(() => {
          // Mode hors-ligne ou erreur transitoire : le fallback local reste actif.
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    queryClient,
    isOpen,
    isEditing,
    envelope,
    activeBudgetId,
    transactionType,
    label,
    amountInput,
    dateValue,
    envelopes
  ]);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [suggestedEnvelopeId, setSuggestedEnvelopeId] = useState<string | null>(null);
  const manualEnvelopeLockRef = useRef(false);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [savingTemplate, setSavingTemplate] = useState(false);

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

  const initializedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      initializedKeyRef.current = null;
      return;
    }

    const sessionKey = `${initialTransaction?.id ?? 'new'}:${envelope?.id ?? ''}:${initialPrefill?.envelopeId ?? ''}:${initialPrefill?.label ?? ''}:${initialPrefill?.amount ?? ''}:${initialPrefill?.date ?? ''}`;
    if (initializedKeyRef.current === sessionKey) {
      return;
    }
    initializedKeyRef.current = sessionKey;

    const alwaysAdvanced = loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions;

    if (initialTransaction) {
      const hasReimbursement = Boolean(
        initialTransaction.reimbursementStatus && initialTransaction.reimbursementStatus !== 'none'
      );
      setSelectedEnvelopeId(initialTransaction.envelopeId ?? envelope?.id ?? envelopes[0]?.id ?? '');
      setTransactionType(initialTransaction.type === 'income' ? 'income' : 'expense');
      setAmountInput(formatAmountToKeypadString(initialTransaction.amount));
      setLabel(initialTransaction.label);
      setNotes(initialTransaction.notes ?? '');
      setTags(initialTransaction.tags ?? []);
      setDateValue(toDateInputValue(initialTransaction.date));
      setPaidByUserId(initialTransaction.paidByUserId ?? currentUserId);
      setIsReimbursementExpected(hasReimbursement);
      setReimbursementExpectedInput(
        hasReimbursement && (initialTransaction.reimbursementExpectedAmount ?? 0) > 0
          ? formatAmountToKeypadString(initialTransaction.reimbursementExpectedAmount!)
          : ''
      );
      setReimbursementFrom(initialTransaction.reimbursementFrom ?? '');
      setShowAdvancedOptions(
        alwaysAdvanced ||
        initialTransaction.type === 'income' ||
        hasReimbursement ||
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

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeEnvelope) return;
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
            reimbursementStatus:
              isEditing &&
                initialTransaction?.reimbursementStatus &&
                initialTransaction.reimbursementStatus !== 'none'
                ? initialTransaction.reimbursementStatus
                : ('expected' as const),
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
      recordEnvelopeUsage(activeEnvelope);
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

  const handleSelectSuggestion = (s: TransactionSuggestion) => {
    setLabel(s.label);
    if (!amountInput && s.lastAmount > 0) {
      setAmountInput(formatAmountToKeypadString(s.lastAmount));
    }
    const matched = envelopes.find(
      (env) => normalizeEnvelopeName(env.name) === normalizeEnvelopeName(s.envelopeName)
    );
    if (matched) {
      manualEnvelopeLockRef.current = true;
      setSuggestedEnvelopeId(null);
      setSelectedEnvelopeId(matched.id);
    }
  };

  const handleApplyQuickTemplate = (tpl: QuickTemplateItem) => {
    setLabel(tpl.label);
    if (tpl.defaultAmount && tpl.defaultAmount > 0) {
      setAmountInput(formatAmountToKeypadString(tpl.defaultAmount));
    }
    const matched = envelopes.find(
      (env) => normalizeEnvelopeName(env.name) === normalizeEnvelopeName(tpl.envelopeName)
    );
    if (matched) setSelectedEnvelopeId(matched.id);
    triggerHaptic('light');
  };

  const handleSaveTemplate =
    onSaveQuickTemplate && activeEnvelope
      ? async () => {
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
      }
      : undefined;

  const handleToggleSplitMode = () => {
    if (!activeEnvelope) return;
    setIsSplitMode((prev) => {
      const next = !prev;
      if (next && splitParts.length === 0) {
        const other = envelopes.find((e) => e.id !== activeEnvelope.id) ?? envelopes[0];
        setSplitParts([
          { envelopeId: activeEnvelope.id, amount: '' },
          { envelopeId: other.id, amount: '' }
        ]);
      }
      return next;
    });
  };

  const sheetTitle = activeEnvelope
    ? isEditing
      ? isRefund
        ? t('editRefundTitle')
        : t('editExpenseTitle')
      : isRefund
        ? t('addRefundTitle', { name: activeEnvelope.name })
        : t('addExpenseTitle', { name: activeEnvelope.name })
    : '';

  const subtitleText =
    projectedRemainingInEnvelope < 0
      ? t('remainingInEnvelopeOverspent', {
        amount: formatCurrency(projectedRemainingInEnvelope)
      })
      : t('remainingInEnvelope', {
        amount: formatCurrency(projectedRemainingInEnvelope)
      });

  const envelopeAvailable = activeEnvelope
    ? activeEnvelope.allocatedAmount + (activeEnvelope.rolloverAmount ?? 0)
    : 0;

  return {
    isEditing,
    activeEnvelope,
    selectedEnvelopeId,
    setSelectedEnvelopeId,
    suggestedEnvelopeId,
    setSuggestedEnvelopeId,
    lockManualEnvelope: () => {
      manualEnvelopeLockRef.current = true;
    },
    transactionType,
    setTransactionType,
    amountInput,
    setAmountInput,
    numericAmount,
    isRefund,
    label,
    setLabel,
    notes,
    setNotes,
    tags,
    setTags,
    isReimbursementExpected,
    setIsReimbursementExpected,
    reimbursementExpectedInput,
    setReimbursementExpectedInput,
    reimbursementFrom,
    setReimbursementFrom,
    dateValue,
    setDateValue,
    paidByUserId,
    setPaidByUserId,
    isConfirmingDelete,
    setIsConfirmingDelete,
    errorMessage,
    isSplitMode,
    splitParts,
    setSplitParts,
    splitRemainingToAllocate,
    showAdvancedOptions,
    setShowAdvancedOptions,
    isKeypadOpen,
    setIsKeypadOpen,
    savingTemplate,
    receiptScanner,
    speech,
    projectedRemainingInEnvelope,
    anomalyThreshold,
    isAnomalyWarning,
    sheetTitle,
    subtitleText,
    envelopeAvailable,
    handleReceiptFileChange,
    handleFormSubmit,
    handleConfirmDelete,
    handleSelectSuggestion,
    handleApplyQuickTemplate,
    handleSaveTemplate,
    handleToggleSplitMode
  };
}
