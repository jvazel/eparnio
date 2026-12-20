import { useId } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import type { QuickAddCaptureMode } from '../../hooks/useAppModals';
import { useMicroCoach } from '../../hooks/useMicroCoach';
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
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';
import { MemberPayerSelector } from '../budget/SharedFormFields';
import { EnvelopeChipsSelector } from './add-expense/EnvelopeChipsSelector';
import { ExpenseAdvancedOptions } from './add-expense/ExpenseAdvancedOptions';
import { ExpenseAmountHeader } from './add-expense/ExpenseAmountHeader';
import { ExpenseLabelSection } from './add-expense/ExpenseLabelSection';
import { ExpenseSheetFooter } from './add-expense/ExpenseSheetFooter';
import { useAddExpenseForm } from './add-expense/useAddExpenseForm';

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
  initialCaptureMode?: QuickAddCaptureMode | null;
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
  initialCaptureMode = null,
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
  const formId = useId();
  const { t } = useTranslation('transactionsDomain');
  const { t: tCoach } = useTranslation('microCoach');
  const form = useAddExpenseForm({
    isOpen,
    onClose,
    envelope,
    initialPrefill,
    defaultDate,
    initialTransaction,
    currentUserId,
    isSharedBudget,
    envelopes,
    anomalyThresholds,
    onSplitSubmit,
    onSaveQuickTemplate,
    onSubmit,
    onDelete
  });

  const hasActiveEnvelope = Boolean(form.activeEnvelope);
  const keypadCoach = useMicroCoach(
    'keypad_calculator',
    hasActiveEnvelope && isOpen && form.isKeypadOpen && !form.isEditing && form.numericAmount === 0
  );
  const reimbursementCoach = useMicroCoach(
    'reimbursement_hint',
    hasActiveEnvelope &&
      isOpen &&
      !form.isRefund &&
      !form.isEditing &&
      form.numericAmount >= 50 &&
      form.numericAmount < 60
  );
  const splitCoach = useMicroCoach(
    'split_expense_hint',
    hasActiveEnvelope &&
      isOpen &&
      !form.isRefund &&
      !form.isEditing &&
      !form.isSplitMode &&
      envelopes.length > 1 &&
      form.numericAmount >= 60
  );

  if (!form.activeEnvelope) {
    return null;
  }

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={form.sheetTitle}
      errorMessage={form.errorMessage}
      footer={
        <ExpenseSheetFooter
          formId={formId}
          isEditing={form.isEditing}
          isSubmitting={isSubmitting}
          numericAmount={form.numericAmount}
          canDelete={Boolean(onDelete)}
          isConfirmingDelete={form.isConfirmingDelete}
          onStartDelete={() => form.setIsConfirmingDelete(true)}
          onCancelDelete={() => form.setIsConfirmingDelete(false)}
          onConfirmDelete={form.handleConfirmDelete}
        />
      }
    >
      <form
        id={formId}
        method="post"
        onSubmit={form.handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        {keypadCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-keypad"
            message={tCoach('tips.keypad_calculator')}
            onDismiss={keypadCoach.dismiss}
          />
        ) : reimbursementCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-reimbursement"
            message={tCoach('tips.reimbursement_hint')}
            onDismiss={reimbursementCoach.dismiss}
          />
        ) : splitCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-split"
            message={tCoach('tips.split_expense_hint')}
            onDismiss={splitCoach.dismiss}
          />
        ) : null}
        <ExpenseAmountHeader
          amountInput={form.amountInput}
          onChangeAmount={form.setAmountInput}
          numericAmount={form.numericAmount}
          isRefund={form.isRefund}
          isKeypadOpen={form.isKeypadOpen}
          onOpenKeypad={() => form.setIsKeypadOpen(true)}
          onToggleKeypad={() => form.setIsKeypadOpen((prev) => !prev)}
          projectedRemainingInEnvelope={form.projectedRemainingInEnvelope}
          envelopeAvailable={form.envelopeAvailable}
          envelopeName={form.activeEnvelope.name}
          subtitleText={form.subtitleText}
          isAnomalyWarning={form.isAnomalyWarning}
          anomalyThreshold={form.anomalyThreshold}
        />

        {!form.isSplitMode && envelopes.length > 1 && (
          <EnvelopeChipsSelector
            envelopes={envelopes}
            activeEnvelopeId={form.activeEnvelope.id}
            suggestedEnvelopeId={form.suggestedEnvelopeId}
            onSelect={(envelopeId) => {
              form.lockManualEnvelope();
              form.setSuggestedEnvelopeId(null);
              form.setSelectedEnvelopeId(envelopeId);
            }}
          />
        )}

        <div className="space-y-3">
          <ExpenseLabelSection
            isSheetOpen={isOpen}
            initialCaptureMode={initialCaptureMode}
            label={form.label}
            onChangeLabel={form.setLabel}
            onFocusLabel={() => form.setIsKeypadOpen(false)}
            isEditing={form.isEditing}
            isRefund={form.isRefund}
            isSubmitting={isSubmitting}
            receiptScanner={form.receiptScanner}
            onReceiptFileChange={form.handleReceiptFileChange}
            onSelectCandidateAmount={form.setAmountInput}
            speech={form.speech}
            suggestions={suggestions}
            onSelectSuggestion={form.handleSelectSuggestion}
          />

          {isSharedBudget && (
            <MemberPayerSelector
              label={form.isRefund ? t('receivedByLabel') : t('paidByLabel')}
              members={members}
              selectedMemberId={form.paidByUserId}
              currentUserId={currentUserId}
              onSelect={form.setPaidByUserId}
            />
          )}

          <div onFocusCapture={() => form.setIsKeypadOpen(false)}>
            <ExpenseAdvancedOptions
              isOpen={form.showAdvancedOptions}
              onToggleOpen={() => form.setShowAdvancedOptions((prev) => !prev)}
              dateValue={form.dateValue}
              onChangeDate={form.setDateValue}
              transactionType={form.transactionType}
              onChangeTransactionType={form.setTransactionType}
              isEditing={form.isEditing}
              label={form.label}
              numericAmount={form.numericAmount}
              activeEnvelopeName={form.activeEnvelope.name}
              quickTemplates={quickTemplates}
              onApplyQuickTemplate={form.handleApplyQuickTemplate}
              onDeleteQuickTemplate={onDeleteQuickTemplate}
              onSaveQuickTemplate={form.handleSaveTemplate}
              savingTemplate={form.savingTemplate}
              envelopes={envelopes}
              canSplit={envelopes.length >= 2 && Boolean(onSplitSubmit)}
              isSplitMode={form.isSplitMode}
              splitParts={form.splitParts}
              splitRemainingToAllocate={form.splitRemainingToAllocate}
              onToggleSplitMode={form.handleToggleSplitMode}
              onChangeSplitParts={form.setSplitParts}
              notes={form.notes}
              onChangeNotes={form.setNotes}
              tags={form.tags}
              onChangeTags={form.setTags}
              isReimbursementExpected={form.isReimbursementExpected}
              onChangeReimbursementExpected={form.setIsReimbursementExpected}
              reimbursementExpectedInput={form.reimbursementExpectedInput}
              onChangeReimbursementExpectedInput={form.setReimbursementExpectedInput}
              reimbursementFrom={form.reimbursementFrom}
              onChangeReimbursementFrom={form.setReimbursementFrom}
            />
          </div>
        </div>

      </form>
    </BottomSheet>
  );
}
