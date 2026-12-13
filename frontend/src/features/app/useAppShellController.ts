import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { useAppModalsContext } from '../../contexts/AppModalsContext';
import { useAndroidWidgetSync } from '../../hooks/useAndroidWidgetSync';
import { useAppActivityFeed } from '../../hooks/useAppActivityFeed';
import { useAppExportHandlers } from '../../hooks/useAppExportHandlers';
import { useAppModalsProps } from '../../hooks/useAppModalsProps';
import { useAppThemeSync } from '../../hooks/useAppThemeSync';
import { useBudgetActions } from '../../hooks/useBudgetActions';
import { useBudgetMutations } from '../../hooks/useBudgetMutations';
import { useBudgetQueries } from '../../hooks/useBudgetQueries';
import { useInviteDeepLink } from '../../hooks/useInviteDeepLink';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import { usePrivacyMode } from '../../hooks/usePrivacyMode';
import { useQuickAddDeepLink } from '../../hooks/useQuickAddDeepLink';
import { useSessionRestore } from '../../hooks/useSessionRestore';
import { useUndoableAction } from '../../hooks/useUndoableAction';
import { useTranslation } from '../../i18n';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import type { BudgetSubViewId } from '../../types/budget.types';
import type { SavingsSubViewId } from '../tabs/SavingsTab';
import { formatMonthLabel } from '../../utils/format';
import { computeNavBadges } from '../../utils/navBadges';
import {
  computeGettingStartedChecklist,
  loadProgressiveDisclosureState
} from '../../utils/progressiveDisclosure';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';

/**
 * Contrôleur principal d'orchestration de l'application (requêtes, mutations, raccourcis, navigation).
 */
export function useAppShellController() {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const activeBudgetId = useBudgetStore((state) => state.activeBudgetId);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  useAppThemeSync(user?.preferences?.theme, user?.preferences?.language);

  const [budgetSubView, setBudgetSubView] = useState<BudgetSubViewId>(() => {
    const preferred = user?.preferences?.defaultBudgetSubView;
    return preferred && preferred !== 'patrimoine' ? preferred : 'aujourdhui';
  });
  const [savingsSubView, setSavingsSubView] = useState<SavingsSubViewId>('objectifs');
  const [patrimoineAddTrigger, setPatrimoineAddTrigger] = useState(0);
  const [isMiniBarDismissed, setIsMiniBarDismissed] = useState<boolean>(
    () => loadProgressiveDisclosureState().checklistDismissed
  );
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const preferred = user?.preferences?.defaultTab;
    if (!preferred) return 'depenses';
    return preferred === 'revenus' ? 'budget' : preferred;
  });
  const [referenceDate, setReferenceDate] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();
  const { isOnline, pendingCount, conflictCount } = useOfflineSync();
  const {
    toast: actionToast,
    showMessage: showToastMessage,
    triggerUndoable,
    handleUndo: handleToastUndo,
    dismiss: dismissToast
  } = useUndoableAction();

  const {
    modals,
    coverTargetEnvelope,
    setCoverTargetEnvelope,
    transferSheetState,
    openTransferSheet,
    closeTransferSheet
  } = useAppModalsContext();

  const { isOfflineCachedSession, needsSessionRestore, isRestoringSession, canLoadApp } =
    useSessionRestore({ isOnline, isAuthenticated, user, token });

  const { handleCloseJoinSheet } = useInviteDeepLink({
    canLoadApp,
    joinInitialCode: modals.joinInitialCode,
    setJoinInitialCode: modals.setJoinInitialCode,
    setIsJoinOpen: modals.setIsJoinOpen
  });

  const queries = useBudgetQueries({
    canLoadApp,
    userId: user?.id,
    token,
    activeBudgetId,
    setActiveBudgetId,
    activeTab,
    referenceDate,
    selectedEnvelopeId: modals.selectedEnvelopeId
  });

  useAndroidWidgetSync({
    canLoadApp,
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    analyticsDaily: queries.analyticsQuery.data?.analytics?.dailyBudget,
    remainingToLive: queries.summary.remainingToLive,
    variableEnvelopes: queries.variableEnvelopes
  });

  useQuickAddDeepLink({
    canLoadApp,
    availableBudgetIds: queries.availableBudgetIds,
    onSelectBudget: setActiveBudgetId,
    onOpenQuickAdd: (prefill) => {
      modals.setQuickAddPrefill(prefill);
      modals.setIsQuickAddExpenseOpen(true);
    }
  });

  const mutations = useBudgetMutations({
    periodQueryKey: queries.periodQueryKey,
    goalsQueryKey: queries.goalsQueryKey,
    activeBudget: queries.activeBudget,
    selectedEnvelopeId: modals.selectedEnvelopeId,
    setSelectedEnvelopeId: modals.setSelectedEnvelopeId,
    setIsClosingWizardOpen: modals.setIsClosingWizardOpen,
    setReferenceDate
  });

  const activity = useAppActivityFeed({
    canLoadApp,
    activeBudget: queries.activeBudget,
    userId: user?.id
  });

  const periodLabel = useMemo(() => formatMonthLabel(referenceDate), [referenceDate]);
  const exportHandlers = useAppExportHandlers({
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    periodLabel,
    resolvedAnalytics: queries.analyticsQuery.data?.analytics ?? null,
    envelopes: queries.envelopes,
    goals: queries.goals
  });

  const defaultEntryDate = useMemo(() => {
    const now = new Date();
    const isCurrentCalendarMonth =
      queries.referenceYear === now.getFullYear() && queries.referenceMonth === now.getMonth() + 1;
    const day = isCurrentCalendarMonth ? String(now.getDate()).padStart(2, '0') : '01';
    return `${queries.referenceYear}-${String(queries.referenceMonth).padStart(2, '0')}-${day}`;
  }, [queries.referenceYear, queries.referenceMonth]);

  const actions = useBudgetActions({
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    currentUserId: user?.id ?? '',
    defaultEntryDate,
    refetchPeriod: () => queries.periodQuery.refetch(),
    editorItem: modals.editorState.item,
    expenseTransaction: modals.expenseEditorState.transaction,
    goalFormGoal: modals.goalFormState.goal,
    contributionEnvelope: modals.contributionState.envelope,
    withdrawalGoal: modals.withdrawalState.goal,
    withdrawalItem: modals.withdrawalState.withdrawal,
    mutations,
    triggerUndoable
  });

  const currentConfig = {
    title: tCommon(`tabs.${activeTab}.title`),
    description: tCommon(`tabs.${activeTab}.description`),
    addTitle: tCommon(`tabs.${activeTab}.addTitle`)
  };

  useEffect(() => {
    if (!canLoadApp) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        modals.setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canLoadApp, modals]);

  const modalsHostProps = useAppModalsProps({
    user,
    activeBudgetId,
    setActiveBudgetId,
    setActiveTab,
    setBudgetSubView,
    setSavingsSubView,
    setReferenceDate,
    exportHandlers,
    periodLabel,
    defaultEntryDate,
    placeholderTitle: currentConfig.addTitle,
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
  });

  const budgetActionsContextValue = useMemo(
    () => ({
      actions,
      mutations,
      modals,
      exportHandlers,
      showToastMessage,
      onCoverOverspend: setCoverTargetEnvelope
    }),
    [actions, mutations, modals, exportHandlers, showToastMessage, setCoverTargetEnvelope]
  );

  const navBadges = useMemo(
    () =>
      computeNavBadges({
        fixedCharges: queries.envelopes.filter((env) => env.pillar === 'fixed_charge'),
        variableEnvelopes: queries.variableEnvelopes
      }),
    [queries.envelopes, queries.variableEnvelopes]
  );

  const handlePullRefresh = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['period'] }),
      queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
      queryClient.invalidateQueries({ queryKey: ['transactions'] }),
      queryClient.invalidateQueries({ queryKey: ['goals'] }),
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    ]);
  }, [queryClient]);

  const handleQuickAdd = () => {
    if (activeTab === 'revenus') {
      modals.setEditorState({ isOpen: true, pillar: 'income', item: null });
      return;
    }
    if (activeTab === 'depenses') {
      modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null });
      return;
    }
    if (activeTab === 'enveloppes') {
      modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null });
      return;
    }
    if (activeTab === 'epargne') {
      if (savingsSubView === 'patrimoine') {
        setPatrimoineAddTrigger((prev) => prev + 1);
        return;
      }
      modals.setGoalFormState({ isOpen: true, goal: null });
      return;
    }
    if (activeTab === 'budget') {
      modals.setIsQuickAddExpenseOpen(true);
      return;
    }
    modals.setIsPlaceholderAddOpen(true);
  };

  const handlePreviousPeriod = () => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextPeriod = () => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleSelectPeriod = (year: number, month: number) => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate(new Date(year, month - 1, 1));
  };

  const zeroBasedActions: ZeroBasedQuickActions = {
    variableEnvelopes: queries.variableEnvelopes,
    goals: queries.goals,
    isAutoBalancing: actions.isMutating,
    currentTab: activeTab,
    onAutoBalanceToEnvelope: actions.handleAutoBalanceToEnvelope,
    onAutoBalanceToGoal: actions.handleAutoBalanceToGoal,
    onNavigateToTab: setActiveTab
  };

  const gettingStartedChecklist = computeGettingStartedChecklist({
    envelopes: queries.envelopes,
    variableEnvelopes: queries.variableEnvelopes,
    summary: queries.summary
  });

  return {
    isAuthenticated,
    user,
    token,
    isOfflineCachedSession,
    needsSessionRestore,
    isRestoringSession,
    isOnline,
    pendingCount,
    conflictCount,
    isPrivacyMode,
    togglePrivacyMode,
    activeTab,
    setActiveTab,
    budgetSubView,
    setBudgetSubView,
    savingsSubView,
    setSavingsSubView,
    patrimoineAddTrigger,
    referenceDate,
    periodLabel,
    isMiniBarDismissed,
    setIsMiniBarDismissed,
    currentConfig,
    modals,
    transferSheetState,
    openTransferSheet,
    closeTransferSheet,
    queries,
    mutations,
    actions,
    activity,
    showToastMessage,
    modalsHostProps,
    budgetActionsContextValue,
    navBadges,
    zeroBasedActions,
    gettingStartedChecklist,
    handlePullRefresh,
    handleQuickAdd,
    handlePreviousPeriod,
    handleNextPeriod,
    handleSelectPeriod
  };
}
