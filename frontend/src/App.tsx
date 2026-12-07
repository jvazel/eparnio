import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { runViewTransition } from './utils/viewTransition';
import { useAppModals } from './hooks/useAppModals';
import { useOfflineSync } from './hooks/useOfflineSync';
import { usePrivacyMode } from './hooks/usePrivacyMode';
import { useUndoableAction } from './hooks/useUndoableAction';
import { useBudgetMutations } from './hooks/useBudgetMutations';
import { useBudgetQueries } from './hooks/useBudgetQueries';
import type { TabId } from './components/layout/BottomNav';
import { OfflineBanner } from './components/pwa/OfflineBanner';
import { PwaInstallBanner } from './components/pwa/PwaInstallBanner';
import { MobileShell } from './components/layout/MobileShell';
import { ActionToast } from './components/ui/ActionToast';
import { BottomSheet } from './components/ui/BottomSheet';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { TabSkeleton } from './components/ui/TabSkeleton';
import { computeEmergencyFundAmount } from './features/analytics/SavingsHealthCard';
import { GettingStartedMiniBar } from './features/analytics/GettingStartedMiniBar';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  loadProgressiveDisclosureState
} from './utils/progressiveDisclosure';
import { useAndroidWidgetSync } from './hooks/useAndroidWidgetSync';
import { useQuickAddDeepLink } from './hooks/useQuickAddDeepLink';
import { createQuickTemplate, deleteQuickTemplate } from './services/budget.service';
import {
  dismissTransactionAnomaly,
  splitTransaction
} from './services/transaction.service';
import type { GlobalSearchItem } from './services/search.service';
import type { ZeroBasedQuickActions } from './features/budget/ZeroBasedBanner';
import type { AddExpensePayload } from './features/transactions/AddExpenseSheet';

const AuthScreen = lazy(() =>
  import('./features/auth/AuthScreen').then((m) => ({ default: m.AuthScreen }))
);
const BudgetSwitcherOverlay = lazy(() =>
  import('./components/layout/BudgetSwitcher').then((m) => ({
    default: m.BudgetSwitcherOverlay
  }))
);
const RevenuesTab = lazy(() =>
  import('./features/tabs/RevenuesTab').then((m) => ({ default: m.RevenuesTab }))
);
const FixedChargesTab = lazy(() =>
  import('./features/tabs/FixedChargesTab').then((m) => ({ default: m.FixedChargesTab }))
);
const EnvelopesTab = lazy(() =>
  import('./features/tabs/EnvelopesTab').then((m) => ({ default: m.EnvelopesTab }))
);
const SavingsTab = lazy(() =>
  import('./features/tabs/SavingsTab').then((m) => ({ default: m.SavingsTab }))
);
const BudgetTab = lazy(() =>
  import('./features/tabs/BudgetTab').then((m) => ({ default: m.BudgetTab }))
);
const EnvelopeDetailPage = lazy(() =>
  import('./features/transactions/EnvelopeDetailPage').then((m) => ({
    default: m.EnvelopeDetailPage
  }))
);
const GoalFormSheet = lazy(() =>
  import('./features/savings/GoalFormSheet').then((m) => ({ default: m.GoalFormSheet }))
);
const GoalContributionSheet = lazy(() =>
  import('./features/savings/GoalContributionSheet').then((m) => ({
    default: m.GoalContributionSheet
  }))
);
const GoalWithdrawalSheet = lazy(() =>
  import('./features/savings/GoalWithdrawalSheet').then((m) => ({
    default: m.GoalWithdrawalSheet
  }))
);

const CreationFormModal = lazy(() =>
  import('./features/budget/CreationFormModal').then((m) => ({
    default: m.CreationFormModal
  }))
);
const AddExpenseSheet = lazy(() =>
  import('./features/transactions/AddExpenseSheet').then((m) => ({
    default: m.AddExpenseSheet
  }))
);
const ActivityFeedSheet = lazy(() =>
  import('./features/shared-budget/ActivityFeedSheet').then((m) => ({
    default: m.ActivityFeedSheet
  }))
);
const WeeklyDigestSheet = lazy(() =>
  import('./features/analytics/WeeklyDigestSheet').then((m) => ({
    default: m.WeeklyDigestSheet
  }))
);
const CoverOverspendSheet = lazy(() =>
  import('./features/budget/CoverOverspendSheet').then((m) => ({
    default: m.CoverOverspendSheet
  }))
);

const TagDetailModal = lazy(() =>
  import('./features/analytics/TagDetailModal').then((m) => ({ default: m.TagDetailModal }))
);
const CsvImportSheet = lazy(() =>
  import('./features/transactions/CsvImportSheet').then((m) => ({ default: m.CsvImportSheet }))
);
const OnboardingWizard = lazy(() =>
  import('./features/auth/OnboardingWizard').then((m) => ({ default: m.OnboardingWizard }))
);
const ProfileSheet = lazy(() =>
  import('./features/auth/ProfileSheet').then((m) => ({ default: m.ProfileSheet }))
);
const BudgetSettingsSheet = lazy(() =>
  import('./features/budget/BudgetSettingsSheet').then((m) => ({ default: m.BudgetSettingsSheet }))
);
const GlobalSearchModal = lazy(() =>
  import('./features/budget/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const MonthClosingWizard = lazy(() =>
  import('./features/budget/MonthClosingWizard').then((m) => ({ default: m.MonthClosingWizard }))
);
const ContributionCalculatorSheet = lazy(() =>
  import('./features/shared-budget/ContributionCalculatorSheet').then((m) => ({
    default: m.ContributionCalculatorSheet
  }))
);
const InvitePartnerSheet = lazy(() =>
  import('./features/shared-budget/InvitePartnerSheet').then((m) => ({
    default: m.InvitePartnerSheet
  }))
);
import { buildClientPeriodAnalytics } from './services/analytics.service';
import {
  extractInviteCodeFromInput,
  generateBudgetInvite
} from './services/budget.service';
import {
  type CreateEnvelopePayload,
  transferEnvelopeBudget,
  updateEnvelope
} from './services/envelope.service';
import {
  type CreateGoalPayload,
  type CreateGoalWithdrawalPayload
} from './services/goal.service';
import { useTranslation } from './i18n';
import {
  reopenPeriod,
  syncRecurringFromPrevious
} from './services/period.service';
import {
  createTransaction
} from './services/transaction.service';
import { useAuthStore } from './store/useAuthStore';
import { useBudgetStore } from './store/useBudgetStore';
import type {
  BudgetPeriod,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  TransactionItem
} from './types/budget.types';
import { changeLanguage } from './i18n';
import { useAppActivityFeed } from './hooks/useAppActivityFeed';
import { useAppExportHandlers } from './hooks/useAppExportHandlers';
import { formatMonthLabel } from './utils/format';

interface TabMetadata {
  title: string;
  description: string;
  addTitle: string;
  gaugeLabel?: string;
}

const TAB_CONFIG: Record<TabId, TabMetadata> = {
  revenus: {
    title: 'Revenus',
    description:
      'Recensez toutes vos entrées d’argent du mois (salaires, primes, aides ou apports communs).',
    addTitle: 'Ajouter un revenu'
  },
  depenses: {
    title: 'Dépenses fixes',
    description:
      'Regroupez vos charges mensuelles récurrentes, abonnements et mensualités de crédits.',
    addTitle: 'Ajouter une dépense fixe',
    gaugeLabel: 'Reste à dépenser'
  },
  enveloppes: {
    title: 'Dépenses variables',
    description:
      'Allouez un plafond à vos enveloppes du quotidien (courses, sorties, loisirs) et suivez le restant.',
    addTitle: 'Ajouter une enveloppe',
    gaugeLabel: 'Reste dans les enveloppes'
  },
  epargne: {
    title: 'Epargne',
    description:
      'Suivez vos cagnottes et versements mensuels vers vos projets et votre matelas de sécurité.',
    addTitle: 'Ajouter un objectif d’épargne'
  },
  budget: {
    title: 'Budget',
    description:
      'Vue d’ensemble Base Zéro : revenus, dépenses fixes, enveloppes variables, épargne et reste quotidien.',
    addTitle: ''
  }
};

const EMPTY_SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

export function App() {
  const { t: tBudgetTools } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const activeBudgetId = useBudgetStore((state) => state.activeBudgetId);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const activeTheme = user?.preferences?.theme ?? 'light';
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', activeTheme === 'dark');
    root.style.colorScheme = activeTheme;
  }, [activeTheme]);

  const activeLanguage = user?.preferences?.language;
  useEffect(() => {
    if (activeLanguage === 'fr' || activeLanguage === 'en') {
      changeLanguage(activeLanguage);
    }
  }, [activeLanguage]);

  const [budgetSubView, setBudgetSubView] = useState<
    import('./types/budget.types').BudgetSubViewId
  >(() => user?.preferences?.defaultBudgetSubView ?? 'aujourdhui');
  const [coverTargetEnvelope, setCoverTargetEnvelope] = useState<EnvelopeItem | null>(null);
  const [isMiniBarDismissed, setIsMiniBarDismissed] = useState<boolean>(
    () => loadProgressiveDisclosureState().checklistDismissed
  );
  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();
  const { isOnline, pendingCount } = useOfflineSync();

  const {
    toast: actionToast,
    showMessage: showToastMessage,
    triggerUndoable,
    handleUndo: handleToastUndo,
    dismiss: dismissToast
  } = useUndoableAction();
  const [activeTab, setActiveTab] = useState<TabId>(
    () => user?.preferences?.defaultTab ?? 'depenses'
  );
  const [referenceDate, setReferenceDate] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const {
    isWhatIfOpen,
    setIsWhatIfOpen,
    isWrappedOpen,
    setIsWrappedOpen,
    isQuickAddExpenseOpen,
    setIsQuickAddExpenseOpen,
    quickAddPrefill,
    setQuickAddPrefill,
    editorState,
    setEditorState,
    isSearchOpen,
    setIsSearchOpen,
    selectedTag,
    setSelectedTag,
    selectedEnvelopeId,
    setSelectedEnvelopeId,
    expenseEditorState,
    setExpenseEditorState,
    goalFormState,
    setGoalFormState,
    contributionState,
    setContributionState,
    withdrawalState,
    setWithdrawalState,
    isPlaceholderAddOpen,
    setIsPlaceholderAddOpen,
    isProfileOpen,
    setIsProfileOpen,
    isSwitcherOpen,
    setIsSwitcherOpen,
    settingsState,
    setSettingsState,
    isJoinOpen,
    setIsJoinOpen,
    joinInitialCode,
    setJoinInitialCode,
    calculatorBudget,
    setCalculatorBudget,
    isClosingWizardOpen,
    setIsClosingWizardOpen,
    isCsvImportOpen,
    setIsCsvImportOpen,
    isWeeklyDigestOpen,
    setIsWeeklyDigestOpen
  } = useAppModals();

  const canLoadApp = Boolean(isAuthenticated && user && token && user.hasCompletedOnboarding);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const inviteParam = params.get('invite');
    if (inviteParam) {
      const clean = extractInviteCodeFromInput(inviteParam);
      if (clean) {
        sessionStorage.setItem('eparnio_pending_invite', clean);
        setJoinInitialCode(clean);
      }
      params.delete('invite');
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    } else {
      const stored = sessionStorage.getItem('eparnio_pending_invite');
      if (stored) {
        setJoinInitialCode(stored);
      }
    }
  }, []);

  useEffect(() => {
    if (canLoadApp && joinInitialCode) {
      setIsJoinOpen(true);
    }
  }, [canLoadApp, joinInitialCode]);

  useEffect(() => {
    if (user?.preferences?.theme) {
      document.documentElement.dataset.theme = user.preferences.theme;
    }
  }, [user?.preferences?.theme]);

  const {
    budgets,
    activeBudget,
    availableBudgetIds,
    suggestionsQuery,
    referenceYear,
    referenceMonth,
    periodQueryKey,
    periodQuery,
    activePeriod,
    anomaliesQuery,
    weeklyHabitQuery,
    envelopes,
    summary,
    activeBalanceMetrics,
    incomes,
    fixedCharges,
    variableEnvelopes,
    savingsEnvelopes,
    goalsQueryKey,
    goals,
    analyticsQueryKey,
    trendsQuery,
    netWorthQuery,
    tagsSummaryQuery,
    analyticsQuery,
    selectedEnvelope,
    envelopeTransactionsQuery,
    envelopeTransactions
  } = useBudgetQueries({
    canLoadApp,
    userId: user?.id,
    token,
    activeBudgetId,
    setActiveBudgetId,
    activeTab,
    referenceDate,
    selectedEnvelopeId
  });

  useAndroidWidgetSync({
    canLoadApp,
    activeBudget,
    activePeriod,
    analyticsDaily: analyticsQuery.data?.analytics?.dailyBudget,
    remainingToLive: summary.remainingToLive,
    variableEnvelopes
  });

  useQuickAddDeepLink({
    canLoadApp,
    availableBudgetIds,
    onSelectBudget: setActiveBudgetId,
    onOpenQuickAdd: (prefill) => {
      setQuickAddPrefill(prefill);
      setIsQuickAddExpenseOpen(true);
    }
  });

  const {
    createEnvelopeMutation,
    updateEnvelopeMutation,
    deleteEnvelopeMutation,
    createGoalMutation,
    updateGoalMutation,
    deleteGoalMutation,
    createGoalWithdrawalMutation,
    updateGoalWithdrawalMutation,
    deleteGoalWithdrawalMutation,
    createTransactionMutation,
    updateTransactionMutation,
    deleteTransactionMutation,
    reorderMutation,
    bulkTogglePaidMutation,
    closePeriodMutation
  } = useBudgetMutations({
    periodQueryKey,
    goalsQueryKey,
    activeBudget,
    selectedEnvelopeId,
    setSelectedEnvelopeId,
    setIsClosingWizardOpen,
    setReferenceDate
  });

  const {
    isActivityOpen,
    setIsActivityOpen,
    isSharedBudgetActive,
    activityQuery,
    combinedActivityItems,
    effectiveActivityHasMore,
    isLoadingMoreActivity,
    hasUnreadActivity,
    handleOpenActivity,
    handleLoadMoreActivity
  } = useAppActivityFeed({
    canLoadApp,
    activeBudget,
    userId: user?.id
  });

  const periodLabel = useMemo(() => formatMonthLabel(referenceDate), [referenceDate]);
  const exportHandlers = useAppExportHandlers({
    activeBudget,
    activePeriod,
    periodLabel,
    resolvedAnalytics: analyticsQuery.data?.analytics ?? null,
    envelopes,
    goals
  });
  const defaultEntryDate = useMemo(() => {
    const now = new Date();
    const isCurrentCalendarMonth =
      referenceYear === now.getFullYear() && referenceMonth === now.getMonth() + 1;
    const day = isCurrentCalendarMonth ? String(now.getDate()).padStart(2, '0') : '01';
    return `${referenceYear}-${String(referenceMonth).padStart(2, '0')}-${day}`;
  }, [referenceYear, referenceMonth]);
  const currentConfig = TAB_CONFIG[activeTab];

  if (!isAuthenticated || !user || !token) {
    return (
      <Suspense fallback={null}>
        <AuthScreen />
      </Suspense>
    );
  }

  if (!user.hasCompletedOnboarding) {
    return (
      <Suspense fallback={null}>
        <OnboardingWizard />
      </Suspense>
    );
  }

  const handlePreviousPeriod = () => {
    setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextPeriod = () => {
    setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleSelectPeriod = (year: number, month: number) => {
    setSelectedEnvelopeId(null);
    setReferenceDate(new Date(year, month - 1, 1));
  };

  const handleQuickAdd = () => {
    if (activeTab === 'revenus') {
      setEditorState({ isOpen: true, pillar: 'income', item: null });
      return;
    }
    if (activeTab === 'depenses') {
      setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null });
      return;
    }
    if (activeTab === 'enveloppes') {
      setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null });
      return;
    }
    if (activeTab === 'epargne') {
      setGoalFormState({ isOpen: true, goal: null });
      return;
    }
    setIsPlaceholderAddOpen(true);
  };

  const handleSaveGoal = async (payload: CreateGoalPayload) => {
    if (!activeBudget) {
      throw new Error('Espace budgétaire introuvable, réessayez dans un instant.');
    }

    if (goalFormState.goal) {
      await updateGoalMutation.mutateAsync({
        budgetId: activeBudget.id,
        goalId: goalFormState.goal.id,
        payload
      });
      return;
    }

    await createGoalMutation.mutateAsync({
      budgetId: activeBudget.id,
      payload
    });
  };

  const handleDeleteGoal = async (goalId: string) => {
    if (!activeBudget) return;
    await deleteGoalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId
    });
  };

  const handleSaveWithdrawal = async (payload: CreateGoalWithdrawalPayload) => {
    if (!activeBudget || !withdrawalState.goal) {
      throw new Error('Espace budgétaire introuvable, réessayez dans un instant.');
    }

    if (withdrawalState.withdrawal) {
      await updateGoalWithdrawalMutation.mutateAsync({
        budgetId: activeBudget.id,
        goalId: withdrawalState.goal.id,
        withdrawalId: withdrawalState.withdrawal.id,
        payload
      });
      return;
    }

    await createGoalWithdrawalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId: withdrawalState.goal.id,
      payload
    });
  };

  const handleDeleteWithdrawal = async (goalId: string, withdrawalId: string) => {
    if (!activeBudget) return;
    await deleteGoalWithdrawalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId,
      withdrawalId
    });
  };

  const handleSaveContribution = async (payload: CreateEnvelopePayload) => {
    let targetPeriodId = activePeriod?.id;
    if (!targetPeriodId && activeBudget) {
      const ensured = await periodQuery.refetch();
      targetPeriodId = ensured.data?.period.id;
    }
    if (!targetPeriodId) {
      throw new Error('Période budgétaire en cours de chargement, réessayez dans un instant.');
    }

    if (contributionState.envelope) {
      await updateEnvelopeMutation.mutateAsync({
        periodId: targetPeriodId,
        envelopeId: contributionState.envelope.id,
        payload
      });
      return;
    }

    await createEnvelopeMutation.mutateAsync({
      periodId: targetPeriodId,
      payload
    });
  };

  const handleSaveExpense = async (payload: AddExpensePayload) => {
    if (!activePeriod) {
      throw new Error('Période budgétaire en cours de chargement, réessayez dans un instant.');
    }

    if (expenseEditorState.transaction) {
      await updateTransactionMutation.mutateAsync({
        periodId: activePeriod.id,
        transactionId: expenseEditorState.transaction.id,
        payload
      });
      return;
    }

    await createTransactionMutation.mutateAsync({
      periodId: activePeriod.id,
      payload
    });
  };

  const handleDeleteExpense = async (transactionId: string) => {
    if (!activePeriod) return;
    const periodId = activePeriod.id;
    const queryKey = ['transactions', periodId];
    const previousTransactions = queryClient.getQueryData<TransactionItem[]>(queryKey);
    const targetTx = previousTransactions?.find((tx) => tx.id === transactionId);

    if (previousTransactions && targetTx) {
      queryClient.setQueryData<TransactionItem[]>(
        queryKey,
        previousTransactions.filter((tx) => tx.id !== transactionId)
      );
      triggerUndoable({
        message: `Dépense « ${targetTx.label} » supprimée`,
        onUndo: () => {
          queryClient.setQueryData<TransactionItem[]>(queryKey, previousTransactions);
        },
        onCommit: () => {
          deleteTransactionMutation.mutate({ periodId, transactionId });
        }
      });
      return;
    }

    await deleteTransactionMutation.mutateAsync({
      periodId,
      transactionId
    });
  };

  const handleSaveEnvelope = async (payload: CreateEnvelopePayload) => {
    let targetPeriodId = activePeriod?.id;
    if (!targetPeriodId && activeBudget) {
      const ensured = await periodQuery.refetch();
      targetPeriodId = ensured.data?.period.id;
    }
    if (!targetPeriodId) {
      throw new Error('Période budgétaire en cours de chargement, réessayez dans un instant.');
    }

    if (editorState.item) {
      await updateEnvelopeMutation.mutateAsync({
        periodId: targetPeriodId,
        envelopeId: editorState.item.id,
        payload
      });
      return;
    }

    await createEnvelopeMutation.mutateAsync({
      periodId: targetPeriodId,
      payload
    });
  };

  const handleDeleteById = async (envelopeId: string) => {
    if (!activePeriod) return;
    await deleteEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      envelopeId
    });
  };

  const handleTogglePaid = (item: EnvelopeItem) => {
    if (!activePeriod) return;
    const periodId = activePeriod.id;
    const previousPaid = Boolean(item.isPaid);
    const nextPaid = !previousPaid;
    updateEnvelopeMutation.mutate({
      periodId,
      envelopeId: item.id,
      payload: { isPaid: nextPaid }
    });
    triggerUndoable({
      message: nextPaid ? `« ${item.name} » pointé comme payé` : `« ${item.name} » remis à venir`,
      onUndo: () => {
        updateEnvelopeMutation.mutate({
          periodId,
          envelopeId: item.id,
          payload: { isPaid: previousPaid }
        });
      }
    });
  };

  const handleReorder = (orderedIds: string[]) => {
    if (!activePeriod) return;
    reorderMutation.mutate({
      periodId: activePeriod.id,
      orderedIds
    });
  };

  const isMutating =
    createEnvelopeMutation.isPending ||
    updateEnvelopeMutation.isPending ||
    deleteEnvelopeMutation.isPending ||
    createGoalMutation.isPending ||
    updateGoalMutation.isPending ||
    deleteGoalMutation.isPending ||
    createGoalWithdrawalMutation.isPending ||
    updateGoalWithdrawalMutation.isPending ||
    deleteGoalWithdrawalMutation.isPending ||
    createTransactionMutation.isPending ||
    updateTransactionMutation.isPending ||
    deleteTransactionMutation.isPending;

  const handleAutoBalanceToEnvelope = async (envelope: EnvelopeItem, amount: number) => {
    if (!activePeriod || amount <= 0) return;
    const nextAllocatedAmount = Math.round((envelope.allocatedAmount + amount) * 100) / 100;
    await updateEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      envelopeId: envelope.id,
      payload: { allocatedAmount: nextAllocatedAmount }
    });
  };

  const handleAutoBalanceToGoal = async (goal: SavingsGoalItem, amount: number) => {
    if (!activePeriod || amount <= 0) return;
    const roundedAmount = Math.round(amount * 100) / 100;
    await createEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      payload: {
        pillar: 'savings',
        linkedGoalId: goal.id,
        name: `Équilibrage ${goal.name}`.slice(0, 80),
        icon: goal.icon,
        color: goal.color,
        allocatedAmount: roundedAmount,
        date: new Date(`${defaultEntryDate}T12:00:00.000Z`).toISOString(),
        isRecurring: false,
        isPaid: true,
        memberId: activeBudget?.type === 'shared' ? user.id : undefined
      }
    });
  };

  const zeroBasedActions: ZeroBasedQuickActions = {
    variableEnvelopes,
    goals,
    isAutoBalancing: isMutating,
    currentTab: activeTab,
    onAutoBalanceToEnvelope: handleAutoBalanceToEnvelope,
    onAutoBalanceToGoal: handleAutoBalanceToGoal,
    onNavigateToTab: setActiveTab
  };

  const renderTabContent = () => {
    if (periodQuery.isError && !activePeriod) {
      return (
        <Card className="space-y-3 text-center">
          <p className="text-sm font-semibold text-red-600">
            Impossible de charger cette période budgétaire.
          </p>
          <Button variant="secondary" onClick={() => periodQuery.refetch()}>
            Réessayer
          </Button>
        </Card>
      );
    }

    if (activeTab === 'revenus') {
      return (
        <RevenuesTab
          items={incomes}
          summary={summary}
          onAddIncome={() => setEditorState({ isOpen: true, pillar: 'income', item: null })}
          onEditIncome={(item) => setEditorState({ isOpen: true, pillar: 'income', item })}
          onTogglePaid={handleTogglePaid}
          onReorder={handleReorder}
          onDeleteIncome={(item) => handleDeleteById(item.id)}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    if (activeTab === 'depenses') {
      return (
        <FixedChargesTab
          items={fixedCharges}
          summary={summary}
          activeBalance={activeBalanceMetrics.activeBalance}
          onAddFixedCharge={() =>
            setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null })
          }
          onEditFixedCharge={(item) =>
            setEditorState({ isOpen: true, pillar: 'fixed_charge', item })
          }
          onTogglePaid={handleTogglePaid}
          onBulkTogglePaid={async (envelopeIds, isPaid) => {
            if (!activePeriod) return;
            await bulkTogglePaidMutation.mutateAsync({
              periodId: activePeriod.id,
              envelopeIds,
              isPaid
            });
          }}
          onReorder={handleReorder}
          onDeleteFixedCharge={(item) => handleDeleteById(item.id)}
          onSyncRecurring={async () => {
            if (!activeBudget || !activePeriod) return;
            await syncRecurringFromPrevious(activeBudget.id, activePeriod.id);
            await queryClient.invalidateQueries({ queryKey: periodQueryKey });
            await queryClient.invalidateQueries({ queryKey: analyticsQueryKey });
          }}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    if (activeTab === 'enveloppes') {
      return (
        <EnvelopesTab
          items={variableEnvelopes}
          summary={summary}
          onAddEnvelope={() =>
            setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null })
          }
          onSelectEnvelope={(envelope) =>
            runViewTransition(() => setSelectedEnvelopeId(envelope.id))
          }
          onQuickAddExpense={(envelope) => {
            setQuickAddPrefill({ envelopeId: envelope.id, source: 'shortcut' });
            setIsQuickAddExpenseOpen(true);
          }}
          onCoverOverspend={(envelope) => setCoverTargetEnvelope(envelope)}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    if (activeTab === 'epargne') {
      return (
        <SavingsTab
          goals={goals}
          savingsEnvelopes={savingsEnvelopes}
          summary={summary}
          members={activeBudget?.members ?? []}
          currentUserId={user.id}
          isSharedBudget={activeBudget?.type === 'shared'}
          onAddGoal={() => setGoalFormState({ isOpen: true, goal: null })}
          onEditGoal={(goal) => setGoalFormState({ isOpen: true, goal })}
          onDeleteGoal={handleDeleteGoal}
          onAddContribution={(goal) =>
            setContributionState({ isOpen: true, goal, envelope: null })
          }
          onEditContribution={(goal, envelope) =>
            setContributionState({ isOpen: true, goal, envelope })
          }
          onDeleteContribution={handleDeleteById}
          onAddWithdrawal={(goal) =>
            setWithdrawalState({ isOpen: true, goal, withdrawal: null })
          }
          onEditWithdrawal={(goal, withdrawal) =>
            setWithdrawalState({ isOpen: true, goal, withdrawal })
          }
          onDeleteWithdrawal={handleDeleteWithdrawal}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    const fallbackPeriod: BudgetPeriod = activePeriod ?? {
      id: 'period-fallback',
      budgetId: activeBudget?.id ?? 'budget-fallback',
      year: referenceYear,
      month: referenceMonth,
      label: periodLabel,
      startDate: new Date(Date.UTC(referenceYear, referenceMonth - 1, 1)).toISOString(),
      endDate: new Date(Date.UTC(referenceYear, referenceMonth, 0, 23, 59, 59, 999)).toISOString(),
      summary: EMPTY_SUMMARY
    };

    const resolvedAnalytics =
      analyticsQuery.data?.analytics ??
      buildClientPeriodAnalytics(fallbackPeriod, envelopes, activeBudget, user);
    const emergencyMetrics = computeEmergencyFundAmount(goals, netWorthQuery.data?.accounts ?? []);

    return (
      <BudgetTab
        budgetSubView={budgetSubView}
        onChangeSubView={setBudgetSubView}
        budgetViewMode={user.preferences?.budgetViewMode ?? 'essential'}
        activeBudget={activeBudget}
        activePeriod={activePeriod}
        summary={summary}
        resolvedAnalytics={resolvedAnalytics}
        envelopes={envelopes}
        variableEnvelopes={variableEnvelopes}
        goals={goals}
        trends={trendsQuery.data?.items ?? []}
        emergencyFundAmount={emergencyMetrics.totalAmount}
        hasLiquidAssets={emergencyMetrics.liquidAssetsTotal > 0}
        activeBalance={activeBalanceMetrics.activeBalance}
        currentUserId={user.id}
        anomalies={anomaliesQuery.data?.anomalies ?? []}
        tags={tagsSummaryQuery.data ?? []}
        weeklyDigest={weeklyHabitQuery.data?.digest ?? null}
        milestones={weeklyHabitQuery.data?.milestones ?? null}
        isAutoBalancing={isMutating}
        isWhatIfOpen={isWhatIfOpen}
        isWrappedOpen={isWrappedOpen}
        onOpenWhatIf={() => setIsWhatIfOpen(true)}
        onCloseWhatIf={() => setIsWhatIfOpen(false)}
        onOpenWrapped={() => setIsWrappedOpen(true)}
        onCloseWrapped={() => setIsWrappedOpen(false)}
        onOpenWeeklyDigest={() => setIsWeeklyDigestOpen(true)}
        onOpenMonthClosing={activePeriod ? () => setIsClosingWizardOpen(true) : undefined}
        onOpenCsvImport={activePeriod ? () => setIsCsvImportOpen(true) : undefined}
        onDismissAnomaly={
          activePeriod
            ? async (txId) => {
                await dismissTransactionAnomaly(activePeriod.id, txId);
                void queryClient.invalidateQueries({ queryKey: ['period-anomalies'] });
              }
            : undefined
        }
        {...exportHandlers}
        onOpenCalculator={activeBudget ? () => setCalculatorBudget(activeBudget) : undefined}
        onAutoBalanceToEnvelope={handleAutoBalanceToEnvelope}
        onAutoBalanceToGoal={handleAutoBalanceToGoal}
        onNavigateToTab={setActiveTab}
        onSelectTag={setSelectedTag}
        onSelectEnvelopeForExpense={(envelope) => {
          setSelectedEnvelopeId(envelope.id);
          setExpenseEditorState({ isOpen: true, transaction: null });
        }}
        onToggleFixedChargePaid={async (envelope) => {
          handleTogglePaid(envelope);
        }}
        quickTemplates={activeBudget?.quickTemplates ?? []}
        onInstantQuickAdd={
          activePeriod
            ? async (template, envelope) => {
                const res = await createTransactionMutation.mutateAsync({
                  periodId: activePeriod.id,
                  payload: {
                    type: 'expense',
                    envelopeId: envelope.id,
                    label: template.label,
                    amount: template.defaultAmount ?? 0,
                    date: new Date().toISOString()
                  }
                });
                return { transactionId: res?.transaction?.id };
              }
            : undefined
        }
        onUndoInstantQuickAdd={
          activePeriod
            ? async (transactionId) => {
                await deleteTransactionMutation.mutateAsync({
                  periodId: activePeriod.id,
                  transactionId
                });
              }
            : undefined
        }
        onOpenQuickAdd={() => setIsQuickAddExpenseOpen(true)}
      />
    );
  };

  const settingsTargetAnalytics =
    activeBudget && settingsState.budget?.id === activeBudget.id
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

  const handleGenerateInvite = async (budgetId: string): Promise<string | null> => {
    const response = await generateBudgetInvite(budgetId);
    await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    return response.inviteCode;
  };

  const handleCloseJoinSheet = () => {
    setIsJoinOpen(false);
    setJoinInitialCode('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('eparnio_pending_invite');
    }
  };

  const calculatorTargetAmount =
    Math.round(
      ((summary.plannedFixedCharges + summary.plannedEnvelopes + summary.plannedSavings) +
        Number.EPSILON) *
        100
    ) / 100;

  const gettingStartedChecklist = computeGettingStartedChecklist({
    envelopes,
    variableEnvelopes,
    summary
  });

  return (
    <>
      {selectedEnvelope ? (
        <Suspense fallback={<TabSkeleton />}>
          <EnvelopeDetailPage
          envelope={selectedEnvelope}
          allEnvelopes={variableEnvelopes}
          transactions={envelopeTransactions}
          members={activeBudget?.members ?? []}
          currentUserId={user.id}
          isSharedBudget={activeBudget?.type === 'shared'}
          isLoadingTransactions={envelopeTransactionsQuery.isLoading}
          isRebalancing={isMutating}
          isDeletingEnvelope={isMutating}
          onBack={() => {
            setSelectedEnvelopeId(null);
            setExpenseEditorState({ isOpen: false, transaction: null });
          }}
          onAddExpense={() => setExpenseEditorState({ isOpen: true, transaction: null })}
          onEditExpense={(tx) => setExpenseEditorState({ isOpen: true, transaction: tx })}
          onDeleteExpense={handleDeleteExpense}
          onEditEnvelope={(envelope) =>
            setEditorState({ isOpen: true, pillar: 'variable_envelope', item: envelope })
          }
          onRebalanceEnvelope={async (sourceId, targetId, amount) => {
            const source = variableEnvelopes.find((item) => item.id === sourceId);
            const target = variableEnvelopes.find((item) => item.id === targetId);
            if (!source || !target || !activePeriod) return;
            await updateEnvelopeMutation.mutateAsync({
              periodId: activePeriod.id,
              envelopeId: source.id,
              payload: { allocatedAmount: Number((source.allocatedAmount - amount).toFixed(2)) }
            });
            await updateEnvelopeMutation.mutateAsync({
              periodId: activePeriod.id,
              envelopeId: target.id,
              payload: { allocatedAmount: Number((target.allocatedAmount + amount).toFixed(2)) }
            });
          }}
          onCoverOverspend={async (transfers) => {
            if (!activePeriod || !selectedEnvelope) return;
            const res = await transferEnvelopeBudget(activePeriod.id, {
              targetEnvelopeId: selectedEnvelope.id,
              transfers
            });
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
              queryClient.invalidateQueries({ queryKey: ['period'] }),
              queryClient.invalidateQueries({ queryKey: ['analytics'] })
            ]);
            showToastMessage(
              `Dépassement comblé : +${res.totalTransferred.toFixed(2).replace('.', ',')} € transférés vers ${selectedEnvelope.icon} ${selectedEnvelope.name}`
            );
          }}
          onDeleteEnvelope={async (envelopeId) => {
            await handleDeleteById(envelopeId);
            setSelectedEnvelopeId(null);
          }}
        />
        </Suspense>
      ) : (
      <MobileShell
        firstName={user.displayName}
        avatarEmoji={user.avatarEmoji}
        activeBudgetName={activeBudget?.name ?? 'Budget Perso'}
        periodLabel={periodLabel}
        periodYear={referenceDate.getFullYear()}
        periodMonth={referenceDate.getMonth() + 1}
        isPeriodClosed={Boolean(activePeriod?.closedAt)}
        isPeriodLoading={periodQuery.isFetching}
        activeTab={activeTab}
        sectionTitle={currentConfig.title}
        sectionDescription={currentConfig.description}
        onTabChange={(nextTab) => runViewTransition(() => setActiveTab(nextTab))}
        onPreviousPeriod={handlePreviousPeriod}
        onNextPeriod={handleNextPeriod}
        onSelectPeriod={handleSelectPeriod}
        onQuickAdd={activePeriod?.closedAt ? undefined : handleQuickAdd}
        quickAddLabel={activePeriod?.closedAt ? undefined : currentConfig.addTitle || undefined}
        onProfileClick={() => setIsProfileOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        isPrivacyMode={isPrivacyMode}
        onTogglePrivacyMode={togglePrivacyMode}
        onActivityClick={isSharedBudgetActive ? handleOpenActivity : undefined}
        hasUnreadActivity={hasUnreadActivity}
        onBudgetSwitcherClick={() => setIsSwitcherOpen(true)}
      >
        {(() => {
          const showOfflineBanner = !isOnline || pendingCount > 0;
          const showClosedBanner = !showOfflineBanner && Boolean(activePeriod?.closedAt && activeBudget);
          const showGettingStartedBanner =
            !showOfflineBanner &&
            !showClosedBanner &&
            !(periodQuery.isLoading && !activePeriod) &&
            activeTab !== 'budget' &&
            !isMiniBarDismissed &&
            !gettingStartedChecklist.isComplete;
          const showPwaBanner = !showOfflineBanner && !showClosedBanner && !showGettingStartedBanner;

          return (
            <>
              {showOfflineBanner ? <OfflineBanner /> : null}
              {showClosedBanner && activePeriod && activeBudget ? (
                <div
                  role="status"
                  className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  <span className="font-semibold">{tBudgetTools('periodClosedBanner')}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await reopenPeriod(activeBudget.id, activePeriod.id);
                      await Promise.all([
                        queryClient.invalidateQueries({ queryKey: ['period'] }),
                        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
                        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
                        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
                        queryClient.invalidateQueries({ queryKey: ['calendar'] })
                      ]);
                    }}
                    className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-700"
                  >
                    {tBudgetTools('periodReopenBtn')}
                  </button>
                </div>
              ) : null}
              {showGettingStartedBanner ? (
                <GettingStartedMiniBar
                  checklist={gettingStartedChecklist}
                  onNavigateToTab={setActiveTab}
                  onDismiss={() => {
                    dismissChecklist();
                    setIsMiniBarDismissed(true);
                  }}
                />
              ) : null}
              {showPwaBanner ? <PwaInstallBanner /> : null}
            </>
          );
        })()}
        {periodQuery.isLoading && !activePeriod ? (
          <div className="space-y-4" aria-busy="true" aria-label="Chargement de la période">
            <Card className="h-44 animate-pulse bg-slate-100/70">
              <span className="sr-only">Chargement de la synthèse...</span>
            </Card>
            <Card className="h-20 animate-pulse bg-slate-100/70">
              <span className="sr-only">Chargement de la liste...</span>
            </Card>
          </div>
        ) : (
          <Suspense fallback={<TabSkeleton />}>{renderTabContent()}</Suspense>
        )}

        </MobileShell>
      )}

      <Suspense fallback={null}>
        {editorState.isOpen ? (
          <CreationFormModal
            isOpen={editorState.isOpen}
            onClose={() => setEditorState((previous) => ({ ...previous, isOpen: false }))}
            pillar={editorState.pillar}
            currentRemainingToAllocate={summary.remainingToAllocate}
            defaultDate={defaultEntryDate}
            initialItem={editorState.item}
            members={activeBudget?.members ?? []}
            currentUserId={user.id}
            isSharedBudget={activeBudget?.type === 'shared'}
            isSubmitting={isMutating}
            showRolloverOption={(user.preferences?.budgetViewMode ?? 'essential') === 'advanced'}
            onSubmit={handleSaveEnvelope}
            onDelete={editorState.item ? handleDeleteById : undefined}
          />
        ) : null}

        {/* Modales globales */}

        {expenseEditorState.isOpen && Boolean(selectedEnvelope) ? (
          <AddExpenseSheet
            isOpen={expenseEditorState.isOpen && Boolean(selectedEnvelope)}
            suggestions={suggestionsQuery.data ?? []}
            envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
            quickTemplates={activeBudget?.quickTemplates ?? []}
            anomalyThresholds={anomaliesQuery.data?.envelopeThresholds ?? {}}
            onSplitSubmit={
              (user.preferences?.budgetViewMode ?? 'essential') === 'advanced'
                ? async (payload) => {
                    if (!activePeriod) return;
                    await splitTransaction(activePeriod.id, payload);
                    void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
                    void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
                    void queryClient.invalidateQueries({ queryKey: ['transactions'] });
                    void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
                  }
                : undefined
            }
            onSaveQuickTemplate={
              activeBudget
                ? async (payload) => {
                    await createQuickTemplate(activeBudget.id, payload);
                    void queryClient.invalidateQueries({ queryKey: ['budgets'] });
                  }
                : undefined
            }
            onDeleteQuickTemplate={
              activeBudget
                ? async (templateId) => {
                    await deleteQuickTemplate(activeBudget.id, templateId);
                    void queryClient.invalidateQueries({ queryKey: ['budgets'] });
                  }
                : undefined
            }
            onClose={() => setExpenseEditorState({ isOpen: false, transaction: null })}
            envelope={selectedEnvelope}
            defaultDate={defaultEntryDate}
            initialTransaction={expenseEditorState.transaction}
            members={activeBudget?.members ?? []}
            currentUserId={user.id}
            isSharedBudget={activeBudget?.type === 'shared'}
            isSubmitting={isMutating}
            onSubmit={handleSaveExpense}
            onDelete={expenseEditorState.transaction ? handleDeleteExpense : undefined}
          />
        ) : null}

        {goalFormState.isOpen ? (
          <GoalFormSheet
            isOpen={goalFormState.isOpen}
            onClose={() => setGoalFormState({ isOpen: false, goal: null })}
            budgetId={activeBudget?.id}
            initialGoal={goalFormState.goal}
            isSubmitting={isMutating}
            onSubmit={handleSaveGoal}
            onDelete={goalFormState.goal ? handleDeleteGoal : undefined}
          />
        ) : null}

        {contributionState.isOpen && Boolean(contributionState.goal) ? (
          <GoalContributionSheet
            isOpen={contributionState.isOpen && Boolean(contributionState.goal)}
            onClose={() => setContributionState({ isOpen: false, goal: null, envelope: null })}
            goal={contributionState.goal}
            currentRemainingToAllocate={summary.remainingToAllocate}
            defaultDate={defaultEntryDate}
            initialContribution={contributionState.envelope}
            members={activeBudget?.members ?? []}
            currentUserId={user.id}
            isSharedBudget={activeBudget?.type === 'shared'}
            isSubmitting={isMutating}
            onSubmit={handleSaveContribution}
            onDelete={contributionState.envelope ? handleDeleteById : undefined}
          />
        ) : null}

        {withdrawalState.isOpen && Boolean(withdrawalState.goal) ? (
          <GoalWithdrawalSheet
            isOpen={withdrawalState.isOpen && Boolean(withdrawalState.goal)}
            onClose={() => setWithdrawalState({ isOpen: false, goal: null, withdrawal: null })}
            goal={withdrawalState.goal}
            defaultDate={defaultEntryDate}
            initialWithdrawal={withdrawalState.withdrawal}
            members={activeBudget?.members ?? []}
            currentUserId={user.id}
            isSharedBudget={activeBudget?.type === 'shared'}
            isSubmitting={isMutating}
            onSubmit={handleSaveWithdrawal}
            onDelete={
              withdrawalState.withdrawal && withdrawalState.goal
                ? (withdrawalId) => handleDeleteWithdrawal(withdrawalState.goal!.id, withdrawalId)
                : undefined
            }
          />
        ) : null}

        <BottomSheet
          isOpen={isPlaceholderAddOpen}
          onClose={() => setIsPlaceholderAddOpen(false)}
          title={currentConfig.addTitle || 'Action rapide'}
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Ce module ({currentConfig.addTitle.toLowerCase()}) sera disponible dès les prochaines
              étapes de développement.
            </p>
            <Button fullWidth onClick={() => setIsPlaceholderAddOpen(false)}>
              Fermer l’aperçu
            </Button>
          </div>
        </BottomSheet>

      {isProfileOpen ? (
        <ProfileSheet
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          isPrivacyMode={isPrivacyMode}
          onTogglePrivacyMode={togglePrivacyMode}
          onProfileSaved={() => showToastMessage('Modification du profil enregistrée !')}
        />
      ) : null}

      {isWeeklyDigestOpen ? (
        <WeeklyDigestSheet
          isOpen={isWeeklyDigestOpen}
          onClose={() => setIsWeeklyDigestOpen(false)}
          digest={weeklyHabitQuery.data?.digest ?? null}
          onMarkFixedChargePaid={async (periodId, envelopeId) => {
            await updateEnvelope(periodId, envelopeId, { isPaid: true });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
          }}
          onSelectEnvelope={(envelopeId) => {
            setActiveTab('enveloppes');
            setSelectedEnvelopeId(envelopeId);
          }}
        />
      ) : null}

      {Boolean(coverTargetEnvelope) ? (
        <CoverOverspendSheet
          isOpen={Boolean(coverTargetEnvelope)}
          onClose={() => setCoverTargetEnvelope(null)}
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

      {isActivityOpen ? (
        <ActivityFeedSheet
          isOpen={isActivityOpen}
          onClose={() => setIsActivityOpen(false)}
          items={combinedActivityItems}
          isLoading={activityQuery.isLoading}
          hasMore={effectiveActivityHasMore}
          isLoadingMore={isLoadingMoreActivity}
          onLoadMore={() => void handleLoadMoreActivity()}
        />
      ) : null}

      <ActionToast
        message={actionToast?.message ?? null}
        actionLabel={actionToast?.actionLabel}
        onAction={actionToast?.hasAction ? handleToastUndo : undefined}
        durationMs={actionToast?.durationMs}
        onDismiss={dismissToast}
      />

      {isSwitcherOpen ? (
        <BudgetSwitcherOverlay
          isOpen={isSwitcherOpen}
          budgets={budgets}
          activeBudgetId={activeBudget?.id ?? null}
          onClose={() => setIsSwitcherOpen(false)}
          onSelectBudget={(id) => {
            setSelectedEnvelopeId(null);
            setGoalFormState({ isOpen: false, goal: null });
            setContributionState({ isOpen: false, goal: null, envelope: null });
            setWithdrawalState({ isOpen: false, goal: null, withdrawal: null });
            setActiveBudgetId(id);
          }}
          onOpenSettings={(targetBudget) => {
            setIsSwitcherOpen(false);
            setSettingsState({ isOpen: true, mode: 'edit', budget: targetBudget });
          }}
          onCreateNewBudget={() => {
            setIsSwitcherOpen(false);
            setSettingsState({ isOpen: true, mode: 'create', budget: null });
          }}
          onJoinBudget={() => {
            setIsSwitcherOpen(false);
            setJoinInitialCode('');
            setIsJoinOpen(true);
          }}
          onGenerateInvite={handleGenerateInvite}
        />
      ) : null}

      {settingsState.isOpen ? (
        <BudgetSettingsSheet
          isOpen={settingsState.isOpen}
          onClose={() => setSettingsState((prev) => ({ ...prev, isOpen: false }))}
          budget={settingsState.budget}
          initialMode={settingsState.mode}
          canDelete={budgets.length > 1}
          currentUserId={user.id}
          activePeriod={settingsState.budget?.id === activeBudget?.id ? activePeriod : null}
          activeAnalytics={settingsTargetAnalytics}
          activeEnvelopes={settingsState.budget?.id === activeBudget?.id ? envelopes : []}
          activeGoals={settingsState.budget?.id === activeBudget?.id ? goals : []}
          onBudgetCreated={(created) => setActiveBudgetId(created.id)}
          onBudgetDeleted={(deletedId) => {
            if (activeBudgetId === deletedId) {
              const next = budgets.find((item) => item.id !== deletedId);
              setActiveBudgetId(next?.id ?? null);
            }
          }}
          onOpenCalculator={(targetBudget) => setCalculatorBudget(targetBudget)}
          budgetViewMode={user.preferences?.budgetViewMode ?? 'essential'}
        />
      ) : null}

      {isJoinOpen ? (
        <InvitePartnerSheet
          isOpen={isJoinOpen}
          initialCode={joinInitialCode}
          onClose={handleCloseJoinSheet}
          onJoined={(joinedBudget) => {
            setSelectedEnvelopeId(null);
            setGoalFormState({ isOpen: false, goal: null });
            setContributionState({ isOpen: false, goal: null, envelope: null });
            setActiveBudgetId(joinedBudget.id);
          }}
        />
      ) : null}

      {Boolean(calculatorBudget) ? (
        <ContributionCalculatorSheet
          isOpen={Boolean(calculatorBudget)}
          budget={calculatorBudget}
          periodId={
            calculatorBudget?.id === activeBudget?.id ? activePeriod?.id : undefined
          }
          defaultTargetAmount={calculatorTargetAmount}
          currentUserId={user.id}
          onClose={() => setCalculatorBudget(null)}
        />
      ) : null}

      {isClosingWizardOpen ? (
        <MonthClosingWizard
          isOpen={isClosingWizardOpen}
          onClose={() => setIsClosingWizardOpen(false)}
          period={activePeriod}
          envelopes={envelopes}
          goals={goals}
          isSubmitting={closePeriodMutation.isPending}
          onConfirmClose={async (payload) => {
            if (!activeBudget || !activePeriod) return;
            await closePeriodMutation.mutateAsync({
              budgetId: activeBudget.id,
              periodId: activePeriod.id,
              payload
            });
          }}
        />
      ) : null}

      {activePeriod && isCsvImportOpen ? (
        <CsvImportSheet
          isOpen={isCsvImportOpen}
          onClose={() => setIsCsvImportOpen(false)}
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

      {activePeriod && isQuickAddExpenseOpen ? (
        <AddExpenseSheet
          isOpen={isQuickAddExpenseOpen}
          initialPrefill={quickAddPrefill}
          defaultDate={defaultEntryDate}
          onClose={() => {
            setIsQuickAddExpenseOpen(false);
            setQuickAddPrefill(null);
          }}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          isSharedBudget={activeBudget?.type === 'shared'}
          members={activeBudget?.members ?? []}
          currentUserId={user.id}
          quickTemplates={activeBudget?.quickTemplates ?? []}
          suggestions={suggestionsQuery.data ?? []}
          anomalyThresholds={anomaliesQuery.data?.envelopeThresholds ?? {}}
          onSaveQuickTemplate={
            activeBudget
              ? async (payload) => {
                  await createQuickTemplate(activeBudget.id, payload);
                  void queryClient.invalidateQueries({ queryKey: ['budgets'] });
                }
              : undefined
          }
          onDeleteQuickTemplate={
            activeBudget
              ? async (templateId) => {
                  await deleteQuickTemplate(activeBudget.id, templateId);
                  void queryClient.invalidateQueries({ queryKey: ['budgets'] });
                }
              : undefined
          }
          onSplitSubmit={
            (user.preferences?.budgetViewMode ?? 'essential') === 'advanced'
              ? async (payload) => {
                  await splitTransaction(activePeriod.id, payload);
                  void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
                  void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
                  void queryClient.invalidateQueries({ queryKey: ['transactions'] });
                  void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
                }
              : undefined
          }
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
          onClose={() => setSelectedTag(null)}
        />
      ) : null}

      {activeBudget && isSearchOpen ? (
        <GlobalSearchModal
          isOpen={isSearchOpen}
          budgetId={activeBudget.id}
          isSharedBudget={activeBudget.type === 'shared'}
          members={activeBudget.members}
          onClose={() => setIsSearchOpen(false)}
          onSelectResult={(item: GlobalSearchItem) => {
            setReferenceDate(new Date(item.year, item.month - 1, 1));
            if (item.kind === 'income') {
              setSelectedEnvelopeId(null);
              setActiveTab('revenus');
            } else if (item.kind === 'fixed_charge') {
              setSelectedEnvelopeId(null);
              setActiveTab('depenses');
            } else {
              setActiveTab('enveloppes');
              setSelectedEnvelopeId(item.envelopeId);
            }
          }}
        />
      ) : null}
      </Suspense>
    </>
  );
}
