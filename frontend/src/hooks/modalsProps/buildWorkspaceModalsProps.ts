import type { ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import { buildClientPeriodAnalytics } from '../../services/analytics.service';
import type { UserProfile } from '../../types/budget.types';
import type { useAppActivityFeed } from '../useAppActivityFeed';
import type { useAppModals } from '../useAppModals';
import type { useBudgetMutations } from '../useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from '../useBudgetQueries';

export interface BuildWorkspaceModalsPropsParams {
  user: UserProfile | null;
  currentUserId: string;
  activeBudgetId: string | null;
  setActiveBudgetId: (id: string | null) => void;
  setActiveTab: (tab: TabId) => void;
  periodLabel: string;
  placeholderTitle: string;
  isPrivacyMode: boolean;
  togglePrivacyMode: () => void;
  queries: ReturnType<typeof useBudgetQueries>;
  modals: ReturnType<typeof useAppModals>;
  mutations: ReturnType<typeof useBudgetMutations>;
  activity: ReturnType<typeof useAppActivityFeed>;
  handleGenerateInvite: (budgetId: string) => Promise<string | null>;
  handleCloseJoinSheet: () => void;
  showToastMessage: (message: string) => void;
}

export function buildWorkspaceModalsProps({
  user,
  currentUserId,
  activeBudgetId,
  setActiveBudgetId,
  setActiveTab,
  periodLabel,
  placeholderTitle,
  isPrivacyMode,
  togglePrivacyMode,
  queries,
  modals,
  mutations,
  activity,
  handleGenerateInvite,
  handleCloseJoinSheet,
  showToastMessage
}: BuildWorkspaceModalsPropsParams): ComponentProps<typeof AppModalsHost>['workspace'] {
  const {
    budgets,
    activeBudget,
    activePeriod,
    referenceYear,
    referenceMonth,
    summary,
    envelopes,
    goals,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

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

  return {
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
  };
}
