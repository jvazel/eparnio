import type { ComponentProps } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { lazy } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type {
  EnvelopeEditorState,
  ExpenseEditorState,
  QuickAddCaptureMode
} from '../../hooks/useAppModals';
import { useDelayedUnmount } from '../../hooks/useDelayedUnmount';
import { createQuickTemplate, deleteQuickTemplate } from '../../services/budget.service';
import { transferEnvelopeBudget } from '../../services/envelope.service';
import type { GlobalSearchItem } from '../../services/search.service';
import {
  createTransaction,
  splitTransaction,
  type EnvelopeAnomalyThreshold,
  type TransactionSuggestion
} from '../../services/transaction.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem
} from '../../types/budget.types';
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';
import type { QuickPaletteAction } from '../budget/search/quickActions';
import type { CreationFormModal as CreationFormModalType } from '../budget/CreationFormModal';
import type { AddExpensePayload } from '../transactions/AddExpenseSheet';

const CreationFormModal = lazy(() =>
  import('../budget/CreationFormModal').then((m) => ({
    default: m.CreationFormModal
  }))
);
const AddExpenseSheet = lazy(() =>
  import('../transactions/AddExpenseSheet').then((m) => ({
    default: m.AddExpenseSheet
  }))
);
const CoverOverspendSheet = lazy(() =>
  import('../budget/CoverOverspendSheet').then((m) => ({
    default: m.CoverOverspendSheet
  }))
);
const TagDetailModal = lazy(() =>
  import('../analytics/TagDetailModal').then((m) => ({ default: m.TagDetailModal }))
);
const CsvImportSheet = lazy(() =>
  import('../transactions/CsvImportSheet').then((m) => ({ default: m.CsvImportSheet }))
);
const GlobalSearchModal = lazy(() =>
  import('../budget/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

export interface TransactionModalsHostProps {
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  currentUserId: string;
  budgetViewMode: 'essential' | 'advanced';
  defaultEntryDate: string;
  remainingToAllocate: number;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  selectedEnvelope: EnvelopeItem | null;
  suggestions: TransactionSuggestion[];
  anomalyThresholds: Record<string, EnvelopeAnomalyThreshold>;
  isMutating: boolean;

  editorState: EnvelopeEditorState;
  onCloseEditor: () => void;
  onSaveEnvelope: ComponentProps<typeof CreationFormModalType>['onSubmit'];
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;

  expenseEditorState: ExpenseEditorState;
  onCloseExpenseEditor: () => void;
  onSaveExpense: (payload: AddExpensePayload) => Promise<void>;
  onDeleteExpense: (transactionId: string) => Promise<void>;

  coverTargetEnvelope: EnvelopeItem | null;
  onCloseCoverOverspend: () => void;

  isCsvImportOpen: boolean;
  onCloseCsvImport: () => void;

  isQuickAddExpenseOpen: boolean;
  quickAddPrefill: QuickAddPrefill | null;
  quickAddCaptureMode?: QuickAddCaptureMode | null;
  onCloseQuickAddExpense: () => void;

  selectedTag: string | null;
  onCloseTagDetail: () => void;

  isSearchOpen: boolean;
  onCloseSearch: () => void;
  onSelectSearchResult: (item: GlobalSearchItem) => void;
  onDuplicateSearchResult?: (item: GlobalSearchItem) => void;
  searchQuickActions?: QuickPaletteAction[];

  showToastMessage: (message: string) => void;
  setActiveTab?: (tab: TabId) => void;
}

export function TransactionModalsHost({
  activeBudget,
  activePeriod,
  currentUserId,
  budgetViewMode,
  defaultEntryDate,
  remainingToAllocate,
  envelopes,
  variableEnvelopes,
  selectedEnvelope,
  suggestions,
  anomalyThresholds,
  isMutating,
  editorState,
  onCloseEditor,
  onSaveEnvelope,
  onDeleteEnvelopeById,
  expenseEditorState,
  onCloseExpenseEditor,
  onSaveExpense,
  onDeleteExpense,
  coverTargetEnvelope,
  onCloseCoverOverspend,
  isCsvImportOpen,
  onCloseCsvImport,
  isQuickAddExpenseOpen,
  quickAddPrefill,
  quickAddCaptureMode = null,
  onCloseQuickAddExpense,
  selectedTag,
  onCloseTagDetail,
  isSearchOpen,
  onCloseSearch,
  onSelectSearchResult,
  onDuplicateSearchResult,
  searchQuickActions,
  showToastMessage
}: TransactionModalsHostProps) {
  const queryClient = useQueryClient();

  const mountEditor = useDelayedUnmount(editorState.isOpen);
  const mountExpenseEditor = useDelayedUnmount(expenseEditorState.isOpen && Boolean(selectedEnvelope));
  const mountCoverOverspend = useDelayedUnmount(Boolean(coverTargetEnvelope));
  const mountCsvImport = useDelayedUnmount(Boolean(activePeriod) && isCsvImportOpen);
  const mountQuickAdd = useDelayedUnmount(Boolean(activePeriod) && isQuickAddExpenseOpen);

  const handleSaveQuickTemplate = activeBudget
    ? async (payload: Parameters<typeof createQuickTemplate>[1]) => {
        await createQuickTemplate(activeBudget.id, payload);
        void queryClient.invalidateQueries({ queryKey: ['budgets'] });
      }
    : undefined;

  const handleDeleteQuickTemplate = activeBudget
    ? async (templateId: string) => {
        await deleteQuickTemplate(activeBudget.id, templateId);
        void queryClient.invalidateQueries({ queryKey: ['budgets'] });
      }
    : undefined;

  const handleSplitSubmit =
    budgetViewMode === 'advanced' && activePeriod
      ? async (payload: Parameters<typeof splitTransaction>[1]) => {
          await splitTransaction(activePeriod.id, payload);
          void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
          void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
          void queryClient.invalidateQueries({ queryKey: ['transactions'] });
          void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
        }
      : undefined;

  return (
    <>
      {mountEditor ? (
        <CreationFormModal
          isOpen={editorState.isOpen}
          onClose={onCloseEditor}
          pillar={editorState.pillar}
          currentRemainingToAllocate={remainingToAllocate}
          defaultDate={defaultEntryDate}
          initialItem={editorState.item}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          showRolloverOption={budgetViewMode === 'advanced'}
          onSubmit={onSaveEnvelope}
          onDelete={editorState.item ? onDeleteEnvelopeById : undefined}
        />
      ) : null}

      {mountExpenseEditor ? (
        <AddExpenseSheet
          isOpen={expenseEditorState.isOpen && Boolean(selectedEnvelope)}
          suggestions={suggestions}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          quickTemplates={activeBudget?.quickTemplates ?? []}
          anomalyThresholds={anomalyThresholds}
          onSplitSubmit={handleSplitSubmit}
          onSaveQuickTemplate={handleSaveQuickTemplate}
          onDeleteQuickTemplate={handleDeleteQuickTemplate}
          onClose={onCloseExpenseEditor}
          envelope={selectedEnvelope}
          defaultDate={defaultEntryDate}
          initialTransaction={expenseEditorState.transaction}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveExpense}
          onDelete={expenseEditorState.transaction ? onDeleteExpense : undefined}
        />
      ) : null}

      {mountCoverOverspend ? (
        <CoverOverspendSheet
          isOpen={Boolean(coverTargetEnvelope)}
          onClose={onCloseCoverOverspend}
          targetEnvelope={coverTargetEnvelope}
          allEnvelopes={variableEnvelopes}
          isSubmitting={isMutating}
          onConfirmTransfer={async (transfers) => {
            if (!activePeriod || !coverTargetEnvelope) return;
            const res = await transferEnvelopeBudget(activePeriod.id, {
              targetEnvelopeId: coverTargetEnvelope.id,
              transfers
            });
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
              queryClient.invalidateQueries({ queryKey: ['period'] }),
              queryClient.invalidateQueries({ queryKey: ['analytics'] })
            ]);
            showToastMessage(
              `Dépassement comblé : +${res.totalTransferred.toFixed(2).replace('.', ',')} € transférés vers ${coverTargetEnvelope.icon} ${coverTargetEnvelope.name}`
            );
          }}
        />
      ) : null}

      {activePeriod && mountCsvImport ? (
        <CsvImportSheet
          isOpen={isCsvImportOpen}
          onClose={onCloseCsvImport}
          periodId={activePeriod.id}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          existingTransactions={[]}
          onImported={() => {
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['transactions'] });
          }}
        />
      ) : null}

      {activePeriod && mountQuickAdd ? (
        <AddExpenseSheet
          isOpen={isQuickAddExpenseOpen}
          initialPrefill={quickAddPrefill}
          initialCaptureMode={quickAddCaptureMode}
          defaultDate={defaultEntryDate}
          onClose={onCloseQuickAddExpense}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          isSharedBudget={activeBudget?.type === 'shared'}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          quickTemplates={activeBudget?.quickTemplates ?? []}
          suggestions={suggestions}
          anomalyThresholds={anomalyThresholds}
          onSaveQuickTemplate={handleSaveQuickTemplate}
          onDeleteQuickTemplate={handleDeleteQuickTemplate}
          onSplitSubmit={handleSplitSubmit}
          onSubmit={async (payload) => {
            await createTransaction(activePeriod.id, payload);
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['transactions'] });
            void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
          }}
        />
      ) : null}

      {activeBudget && Boolean(selectedTag) ? (
        <TagDetailModal
          isOpen={Boolean(selectedTag)}
          budgetId={activeBudget.id}
          tag={selectedTag}
          onClose={onCloseTagDetail}
        />
      ) : null}

      {activeBudget && isSearchOpen ? (
        <GlobalSearchModal
          isOpen={isSearchOpen}
          budgetId={activeBudget.id}
          isSharedBudget={activeBudget.type === 'shared'}
          members={activeBudget.members}
          quickActions={searchQuickActions}
          onClose={onCloseSearch}
          onSelectResult={onSelectSearchResult}
          onDuplicateResult={onDuplicateSearchResult}
        />
      ) : null}
    </>
  );
}
