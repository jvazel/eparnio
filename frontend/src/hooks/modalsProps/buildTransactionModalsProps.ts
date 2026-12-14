import type { ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import type { SavingsSubViewId } from '../../features/tabs/SavingsTab';
import type { GlobalSearchItem } from '../../services/search.service';
import type { BudgetSubViewId, EnvelopeItem, UserProfile } from '../../types/budget.types';
import type { useAppActivityFeed } from '../useAppActivityFeed';
import type { useAppExportHandlers } from '../useAppExportHandlers';
import type { useAppModals } from '../useAppModals';
import type { useBudgetActions } from '../useBudgetActions';
import type { useBudgetQueries } from '../useBudgetQueries';
import { buildSearchQuickActions } from './buildSearchQuickActions';

export interface BuildTransactionModalsPropsParams {
  user: UserProfile | null;
  currentUserId: string;
  defaultEntryDate: string;
  tBudgetTools: (key: string, params?: Record<string, string | number>) => string;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  modals: ReturnType<typeof useAppModals>;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  activity: ReturnType<typeof useAppActivityFeed>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  setActiveTab: (tab: TabId) => void;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  setReferenceDate: (date: Date) => void;
  togglePrivacyMode: () => void;
  showToastMessage: (message: string) => void;
}

export function buildTransactionModalsProps({
  user,
  currentUserId,
  defaultEntryDate,
  tBudgetTools,
  queries,
  actions,
  modals,
  exportHandlers,
  activity,
  coverTargetEnvelope,
  setCoverTargetEnvelope,
  setActiveTab,
  setBudgetSubView,
  setSavingsSubView,
  setReferenceDate,
  togglePrivacyMode,
  showToastMessage
}: BuildTransactionModalsPropsParams): ComponentProps<typeof AppModalsHost>['transactions'] {
  const {
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    selectedEnvelope,
    suggestionsQuery,
    anomaliesQuery
  } = queries;

  return {
    activeBudget,
    activePeriod,
    currentUserId,
    budgetViewMode: user?.preferences?.budgetViewMode ?? 'essential',
    defaultEntryDate,
    remainingToAllocate: summary.remainingToAllocate,
    envelopes,
    variableEnvelopes,
    selectedEnvelope,
    suggestions: suggestionsQuery.data ?? [],
    anomalyThresholds: anomaliesQuery.data?.envelopeThresholds ?? {},
    isMutating: actions.isMutating,
    editorState: modals.editorState,
    onCloseEditor: () => modals.setEditorState((previous) => ({ ...previous, isOpen: false })),
    onSaveEnvelope: actions.handleSaveEnvelope,
    onDeleteEnvelopeById: actions.handleDeleteById,
    expenseEditorState: modals.expenseEditorState,
    onCloseExpenseEditor: () => modals.setExpenseEditorState({ isOpen: false, transaction: null }),
    onSaveExpense: actions.handleSaveExpense,
    onDeleteExpense: actions.handleDeleteExpense,
    coverTargetEnvelope,
    onCloseCoverOverspend: () => setCoverTargetEnvelope(null),
    isCsvImportOpen: modals.isCsvImportOpen,
    onCloseCsvImport: () => modals.setIsCsvImportOpen(false),
    isQuickAddExpenseOpen: modals.isQuickAddExpenseOpen,
    quickAddPrefill: modals.quickAddPrefill,
    quickAddCaptureMode: modals.quickAddCaptureMode,
    onCloseQuickAddExpense: () => {
      modals.setIsQuickAddExpenseOpen(false);
      modals.setQuickAddPrefill(null);
      modals.setQuickAddCaptureMode(null);
    },
    selectedTag: modals.selectedTag,
    onCloseTagDetail: () => modals.setSelectedTag(null),
    isSearchOpen: modals.isSearchOpen,
    onCloseSearch: () => modals.setIsSearchOpen(false),
    searchQuickActions: buildSearchQuickActions({
      tBudgetTools,
      queries,
      modals,
      exportHandlers,
      activity,
      setActiveTab,
      setBudgetSubView,
      setSavingsSubView,
      togglePrivacyMode
    }),
    onSelectSearchResult: (item: GlobalSearchItem) => {
      setReferenceDate(new Date(item.year, item.month - 1, 1));
      if (item.kind === 'income') {
        modals.setSelectedEnvelopeId(null);
        setActiveTab('revenus');
      } else if (item.kind === 'fixed_charge') {
        modals.setSelectedEnvelopeId(null);
        setActiveTab('depenses');
      } else {
        setActiveTab('enveloppes');
        modals.setSelectedEnvelopeId(item.envelopeId);
      }
    },
    onDuplicateSearchResult: !activePeriod?.closedAt
      ? (item: GlobalSearchItem) => {
          modals.setQuickAddPrefill({
            source: 'shortcut',
            amount: item.amount,
            label: item.title,
            envelopeId: item.envelopeId,
            envelopeName: item.envelopeName,
            notes: item.notes,
            tags: item.tags
          });
          modals.setIsQuickAddExpenseOpen(true);
        }
      : undefined,
    showToastMessage
  };
}
