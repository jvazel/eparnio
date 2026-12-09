import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import type { TabId } from './components/layout/BottomNav';
import { MobileShell } from './components/layout/MobileShell';
import { BudgetActionsProvider } from './contexts/BudgetActionsContext';
import { AppModalsHost } from './features/app/AppModalsHost';
import { AppStatusBanner } from './features/app/AppStatusBanner';
import { AppTabContent } from './features/app/AppTabContent';
import { EnvelopeDetailContainer } from './features/app/EnvelopeDetailContainer';
import type { ZeroBasedQuickActions } from './features/budget/ZeroBasedBanner';
import { useAndroidWidgetSync } from './hooks/useAndroidWidgetSync';
import { useAppActivityFeed } from './hooks/useAppActivityFeed';
import { useAppExportHandlers } from './hooks/useAppExportHandlers';
import { useAppModals } from './hooks/useAppModals';
import { useAppModalsProps } from './hooks/useAppModalsProps';
import { useAppThemeSync } from './hooks/useAppThemeSync';
import { useBudgetActions } from './hooks/useBudgetActions';
import { useBudgetMutations } from './hooks/useBudgetMutations';
import { useBudgetQueries } from './hooks/useBudgetQueries';
import { useInviteDeepLink } from './hooks/useInviteDeepLink';
import { useOfflineSync } from './hooks/useOfflineSync';
import { usePrivacyMode } from './hooks/usePrivacyMode';
import { useQuickAddDeepLink } from './hooks/useQuickAddDeepLink';
import { useUndoableAction } from './hooks/useUndoableAction';
import { useTranslation } from './i18n';
import { useAuthStore } from './store/useAuthStore';
import { attemptSilentRefresh } from './services/api';
import { useBudgetStore } from './store/useBudgetStore';
import type { BudgetSubViewId, EnvelopeItem } from './types/budget.types';
import { formatMonthLabel } from './utils/format';
import { computeNavBadges } from './utils/navBadges';
import {
  computeGettingStartedChecklist,
  loadProgressiveDisclosureState
} from './utils/progressiveDisclosure';
import { runViewTransition } from './utils/viewTransition';

const AuthScreen = lazy(() =>
  import('./features/auth/AuthScreen').then((m) => ({ default: m.AuthScreen }))
);
const OnboardingWizard = lazy(() =>
  import('./features/auth/OnboardingWizard').then((m) => ({ default: m.OnboardingWizard }))
);

export function App() {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const activeBudgetId = useBudgetStore((state) => state.activeBudgetId);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  useAppThemeSync(user?.preferences?.theme, user?.preferences?.language);

  const [budgetSubView, setBudgetSubView] = useState<BudgetSubViewId>(
    () => user?.preferences?.defaultBudgetSubView ?? 'aujourdhui'
  );
  const [coverTargetEnvelope, setCoverTargetEnvelope] = useState<EnvelopeItem | null>(null);
  const [isMiniBarDismissed, setIsMiniBarDismissed] = useState<boolean>(
    () => loadProgressiveDisclosureState().checklistDismissed
  );
  const [activeTab, setActiveTab] = useState<TabId>(
    () => user?.preferences?.defaultTab ?? 'depenses'
  );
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

  const modals = useAppModals();
  const isOfflineCachedSession = Boolean(!isOnline && isAuthenticated && user && !token);
  const needsSessionRestore = Boolean(isOnline && isAuthenticated && user && !token);
  const [isRestoringSession, setIsRestoringSession] = useState<boolean>(needsSessionRestore);
  const canLoadApp = Boolean(
    isAuthenticated && user && (token || isOfflineCachedSession) && user.hasCompletedOnboarding
  );

  // Restauration silencieuse de la session via le cookie HttpOnly (rafraîchissement de page ou retour en ligne)
  useEffect(() => {
    if (!needsSessionRestore) {
      setIsRestoringSession(false);
      return;
    }
    let cancelled = false;
    setIsRestoringSession(true);
    void attemptSilentRefresh()
      .then((refreshedToken) => {
        if (cancelled) return;
        if (!refreshedToken) {
          useAuthStore.getState().clearSession();
        }
        setIsRestoringSession(false);
      })
      .catch(() => {
        if (!cancelled) {
          useAuthStore.getState().clearSession();
          setIsRestoringSession(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [needsSessionRestore]);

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

  // Raccourci clavier global ⌘K / Ctrl+K pour ouvrir/fermer la palette de recherche et d'actions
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
    [actions, mutations, modals, exportHandlers, showToastMessage]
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

  const authSplashFallback = (
    <div
      role="status"
      aria-busy="true"
      className="flex min-h-dvh flex-col items-center justify-center bg-eparnio-bg px-6 dark:bg-slate-950"
    >
      <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-eparnio-violet to-eparnio-blue text-2xl font-bold text-white shadow-lg">
        €
      </div>
      <div className="mt-4 h-2.5 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
    </div>
  );

  if (isRestoringSession || needsSessionRestore) {
    return authSplashFallback;
  }

  if (!isAuthenticated || !user || (!token && !isOfflineCachedSession)) {
    return (
      <Suspense fallback={authSplashFallback}>
        <AuthScreen />
      </Suspense>
    );
  }

  if (!user.hasCompletedOnboarding) {
    return (
      <Suspense fallback={authSplashFallback}>
        <OnboardingWizard />
      </Suspense>
    );
  }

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
      modals.setGoalFormState({ isOpen: true, goal: null });
      return;
    }
    modals.setIsPlaceholderAddOpen(true);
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

  return (
    <BudgetActionsProvider value={budgetActionsContextValue}>
      {queries.selectedEnvelope ? (
        <EnvelopeDetailContainer
          selectedEnvelope={queries.selectedEnvelope}
          variableEnvelopes={queries.variableEnvelopes}
          envelopeTransactions={queries.envelopeTransactions}
          activeBudget={queries.activeBudget}
          activePeriod={queries.activePeriod}
          currentUserId={user.id}
          isLoadingTransactions={queries.envelopeTransactionsQuery.isLoading}
          isMutating={actions.isMutating}
          onBack={() => {
            modals.setSelectedEnvelopeId(null);
            modals.setExpenseEditorState({ isOpen: false, transaction: null });
          }}
          onAddExpense={() => modals.setExpenseEditorState({ isOpen: true, transaction: null })}
          onEditExpense={(tx) => modals.setExpenseEditorState({ isOpen: true, transaction: tx })}
          onDeleteExpense={actions.handleDeleteExpense}
          onEditEnvelope={(envelope) =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: envelope })
          }
          onUpdateEnvelope={(params) => mutations.updateEnvelopeMutation.mutateAsync(params)}
          onDeleteEnvelopeById={actions.handleDeleteById}
          onEnvelopeDeleted={() => modals.setSelectedEnvelopeId(null)}
          showToastMessage={showToastMessage}
        />
      ) : (
        <MobileShell
          firstName={user.displayName}
          avatarEmoji={user.avatarEmoji}
          activeBudgetName={queries.activeBudget?.name ?? 'Budget Perso'}
          periodLabel={periodLabel}
          periodYear={referenceDate.getFullYear()}
          periodMonth={referenceDate.getMonth() + 1}
          isPeriodClosed={Boolean(queries.activePeriod?.closedAt)}
          isPeriodLoading={queries.periodQuery.isFetching}
          activeTab={activeTab}
          sectionTitle={currentConfig.title}
          sectionDescription={currentConfig.description}
          onTabChange={(nextTab) => runViewTransition(() => setActiveTab(nextTab))}
          onPreviousPeriod={() => {
            modals.setSelectedEnvelopeId(null);
            setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
          }}
          onNextPeriod={() => {
            modals.setSelectedEnvelopeId(null);
            setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
          }}
          onSelectPeriod={(year, month) => {
            modals.setSelectedEnvelopeId(null);
            setReferenceDate(new Date(year, month - 1, 1));
          }}
          onQuickAdd={queries.activePeriod?.closedAt ? undefined : handleQuickAdd}
          quickAddLabel={queries.activePeriod?.closedAt ? undefined : currentConfig.addTitle || undefined}
          onProfileClick={() => modals.setIsProfileOpen(true)}
          onSearchClick={() => modals.setIsSearchOpen(true)}
          isPrivacyMode={isPrivacyMode}
          onTogglePrivacyMode={togglePrivacyMode}
          onActivityClick={activity.isSharedBudgetActive ? activity.handleOpenActivity : undefined}
          hasUnreadActivity={activity.hasUnreadActivity}
          onBudgetSwitcherClick={() => modals.setIsSwitcherOpen(true)}
          navBadges={navBadges}
          onRefresh={handlePullRefresh}
        >
          <AppStatusBanner
            isOnline={isOnline}
            pendingCount={pendingCount}
            conflictCount={conflictCount}
            activeBudget={queries.activeBudget}
            activePeriod={queries.activePeriod}
            isPeriodLoading={queries.periodQuery.isLoading}
            activeTab={activeTab}
            isMiniBarDismissed={isMiniBarDismissed}
            onDismissMiniBar={() => setIsMiniBarDismissed(true)}
            gettingStartedChecklist={gettingStartedChecklist}
            onNavigateToTab={setActiveTab}
          />
          <AppTabContent
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            budgetSubView={budgetSubView}
            setBudgetSubView={setBudgetSubView}
            periodLabel={periodLabel}
            user={user}
            queries={queries}
            zeroBasedActions={zeroBasedActions}
          />
        </MobileShell>
      )}

      <AppModalsHost {...modalsHostProps} />
    </BudgetActionsProvider>
  );
}
