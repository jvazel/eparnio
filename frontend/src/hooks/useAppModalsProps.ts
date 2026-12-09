import { useQueryClient } from '@tanstack/react-query';
import type { ComponentProps } from 'react';
import type { TabId } from '../components/layout/BottomNav';
import type { AppModalsHost } from '../features/app/AppModalsHost';
import { buildClientPeriodAnalytics } from '../services/analytics.service';
import { generateBudgetInvite } from '../services/budget.service';
import type { GlobalSearchItem } from '../services/search.service';
import type { EnvelopeItem, UserProfile } from '../types/budget.types';
import type { useAppActivityFeed } from './useAppActivityFeed';
import type { useAppModals } from './useAppModals';
import type { useBudgetActions } from './useBudgetActions';
import type { useBudgetMutations } from './useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from './useBudgetQueries';

export interface UseAppModalsPropsParams {
  user: UserProfile | null;
  activeBudgetId: string | null;
  setActiveBudgetId: (id: string | null) => void;
  setActiveTab: (tab: TabId) => void;
  setReferenceDate: (date: Date) => void;
  periodLabel: string;
  defaultEntryDate: string;
  placeholderTitle: string;
  isPrivacyMode: boolean;
  togglePrivacyMode: () => void;
  modals: ReturnType<typeof useAppModals>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  mutations: ReturnType<typeof useBudgetMutations>;
  activity: ReturnType<typeof useAppActivityFeed>;
  handleCloseJoinSheet: () => void;
  showToastMessage: (message: string) => void;
  actionToast: {
    message: string;
    actionLabel?: string;
    hasAction?: boolean;
    durationMs?: number;
  } | null;
  handleToastUndo: () => void;
  dismissToast: () => void;
}

/**
 * Assemble les props typées de `AppModalsHost` (transactions, savings, workspace, toast)
 * pour éviter le câblage massif de 35+ variables dans `App.tsx`.
 */
export function useAppModalsProps({
  user,
  activeBudgetId,
  setActiveBudgetId,
  setActiveTab,
  setReferenceDate,
  periodLabel,
  defaultEntryDate,
  placeholderTitle,
  isPrivacyMode,
  togglePrivacyMode,
  modals,
  coverTargetEnvelope,
  setCoverTargetEnvelope,
  queries,
  actions,
  mutations,
  activity,
  handleCloseJoinSheet,
  showToastMessage,
  actionToast,
  handleToastUndo,
  dismissToast
}: UseAppModalsPropsParams): ComponentProps<typeof AppModalsHost> {
  const queryClient = useQueryClient();

  const {
    budgets,
    activeBudget,
    activePeriod,
    referenceYear,
    referenceMonth,
    summary,
    envelopes,
    variableEnvelopes,
    selectedEnvelope,
    goals,
    suggestionsQuery,
    anomaliesQuery,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

  const currentUserId = user?.id ?? '';

  const settingsTargetAnalytics =
    activeBudget && user && modals.settingsState.budget?.id === activeBudget.id
      ? (analyticsQuery.data?.analytics ??
        buildClientPeriodAnalytics(
          activePeriod ?? {
            id: 'period-fallback',
            budgetId: activeBudget.id,
            year: referenceYear,
            month: referenceMonth,
            label: periodLabel,
            startDate: new Date(Date.UTC(referenceYear, referenceMonth - 1, 1)).toISOString(),
            endDate: new Date(Date.UTC(referenceYear, referenceMonth, 0, 23, 59, 59, 999)).toISOString(),
            summary: EMPTY_SUMMARY
          },
          envelopes,
          activeBudget,
          user
        ))
      : null;

  const calculatorTargetAmount =
    Math.round(
      (summary.plannedFixedCharges + summary.plannedEnvelopes + summary.plannedSavings + Number.EPSILON) *
        100
    ) / 100;

  const handleGenerateInvite = async (budgetId: string): Promise<string | null> => {
    const response = await generateBudgetInvite(budgetId);
    await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    return response.inviteCode;
  };

  return {
    transactions: {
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
      onCloseQuickAddExpense: () => {
        modals.setIsQuickAddExpenseOpen(false);
        modals.setQuickAddPrefill(null);
      },
      selectedTag: modals.selectedTag,
      onCloseTagDetail: () => modals.setSelectedTag(null),
      isSearchOpen: modals.isSearchOpen,
      onCloseSearch: () => modals.setIsSearchOpen(false),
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
      showToastMessage
    },
    savings: {
      activeBudget,
      currentUserId,
      defaultEntryDate,
      remainingToAllocate: summary.remainingToAllocate,
      isMutating: actions.isMutating,
      goalFormState: modals.goalFormState,
      onCloseGoalForm: () => modals.setGoalFormState({ isOpen: false, goal: null }),
      onSaveGoal: actions.handleSaveGoal,
      onDeleteGoal: actions.handleDeleteGoal,
      contributionState: modals.contributionState,
      onCloseContribution: () =>
        modals.setContributionState({ isOpen: false, goal: null, envelope: null }),
      onSaveContribution: actions.handleSaveContribution,
      onDeleteEnvelopeById: actions.handleDeleteById,
      withdrawalState: modals.withdrawalState,
      onCloseWithdrawal: () =>
        modals.setWithdrawalState({ isOpen: false, goal: null, withdrawal: null }),
      onSaveWithdrawal: actions.handleSaveWithdrawal,
      onDeleteWithdrawal: actions.handleDeleteWithdrawal
    },
    workspace: {
      budgets,
      activeBudget,
      activeBudgetId,
      activePeriod,
      envelopes,
      goals,
      currentUserId,
      budgetViewMode: user?.preferences?.budgetViewMode ?? 'essential',
      isPrivacyMode,
      onTogglePrivacyMode: togglePrivacyMode,
      isPlaceholderAddOpen: modals.isPlaceholderAddOpen,
      placeholderTitle,
      onClosePlaceholderAdd: () => modals.setIsPlaceholderAddOpen(false),
      isProfileOpen: modals.isProfileOpen,
      onCloseProfile: () => modals.setIsProfileOpen(false),
      isWeeklyDigestOpen: modals.isWeeklyDigestOpen,
      weeklyDigest: weeklyHabitQuery.data?.digest ?? null,
      onCloseWeeklyDigest: () => modals.setIsWeeklyDigestOpen(false),
      onSelectEnvelopeFromDigest: (envelopeId) => {
        setActiveTab('enveloppes');
        modals.setSelectedEnvelopeId(envelopeId);
      },
      isActivityOpen: activity.isActivityOpen,
      activityItems: activity.combinedActivityItems,
      isLoadingActivity: activity.activityQuery.isLoading,
      hasMoreActivity: activity.effectiveActivityHasMore,
      isLoadingMoreActivity: activity.isLoadingMoreActivity,
      onCloseActivity: () => activity.setIsActivityOpen(false),
      onLoadMoreActivity: () => void activity.handleLoadMoreActivity(),
      isSwitcherOpen: modals.isSwitcherOpen,
      onCloseSwitcher: () => modals.setIsSwitcherOpen(false),
      onSelectBudget: (id) => {
        modals.setSelectedEnvelopeId(null);
        modals.setGoalFormState({ isOpen: false, goal: null });
        modals.setContributionState({ isOpen: false, goal: null, envelope: null });
        modals.setWithdrawalState({ isOpen: false, goal: null, withdrawal: null });
        setActiveBudgetId(id);
      },
      onOpenBudgetSettings: (targetBudget) => {
        modals.setIsSwitcherOpen(false);
        modals.setSettingsState({ isOpen: true, mode: 'edit', budget: targetBudget });
      },
      onCreateNewBudget: () => {
        modals.setIsSwitcherOpen(false);
        modals.setSettingsState({ isOpen: true, mode: 'create', budget: null });
      },
      onJoinBudgetFromSwitcher: () => {
        modals.setIsSwitcherOpen(false);
        modals.setJoinInitialCode('');
        modals.setIsJoinOpen(true);
      },
      onGenerateInvite: handleGenerateInvite,
      settingsState: modals.settingsState,
      settingsTargetAnalytics,
      onCloseSettings: () => modals.setSettingsState((prev) => ({ ...prev, isOpen: false })),
      onBudgetCreated: (created) => setActiveBudgetId(created.id),
      onBudgetDeleted: (deletedId) => {
        if (activeBudgetId === deletedId) {
          const next = budgets.find((item) => item.id !== deletedId);
          setActiveBudgetId(next?.id ?? null);
        }
      },
      onOpenCalculator: (targetBudget) => modals.setCalculatorBudget(targetBudget),
      isJoinOpen: modals.isJoinOpen,
      joinInitialCode: modals.joinInitialCode,
      onCloseJoinSheet: handleCloseJoinSheet,
      onJoinedBudget: (joinedBudget) => {
        modals.setSelectedEnvelopeId(null);
        modals.setGoalFormState({ isOpen: false, goal: null });
        modals.setContributionState({ isOpen: false, goal: null, envelope: null });
        setActiveBudgetId(joinedBudget.id);
      },
      calculatorBudget: modals.calculatorBudget,
      calculatorTargetAmount,
      onCloseCalculator: () => modals.setCalculatorBudget(null),
      isClosingWizardOpen: modals.isClosingWizardOpen,
      isClosingSubmitting: mutations.closePeriodMutation.isPending,
      onCloseClosingWizard: () => modals.setIsClosingWizardOpen(false),
      onConfirmClosePeriod: async (payload) => {
        if (!activeBudget || !activePeriod) return;
        await mutations.closePeriodMutation.mutateAsync({
          budgetId: activeBudget.id,
          periodId: activePeriod.id,
          payload
        });
      },
      showToastMessage
    },
    toast: {
      message: actionToast?.message ?? null,
      actionLabel: actionToast?.actionLabel,
      onAction: actionToast?.hasAction ? handleToastUndo : undefined,
      durationMs: actionToast?.durationMs,
      onDismiss: dismissToast
    }
  };
}
