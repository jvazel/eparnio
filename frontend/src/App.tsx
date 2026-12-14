import { ArrowLeftRight, Camera, Mic } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { MobileShell } from './components/layout/MobileShell';
import type { QuickAddRadialAction } from './components/layout/QuickAddButton';
import { AppModalsProvider } from './contexts/AppModalsContext';
import { BudgetActionsProvider } from './contexts/BudgetActionsContext';
import { AppModalsHost } from './features/app/AppModalsHost';
import { AppStatusBanner } from './features/app/AppStatusBanner';
import { AppTabContent } from './features/app/AppTabContent';
import { AuthSplashFallback } from './features/app/AuthSplashFallback';
import { EnvelopeDetailContainer } from './features/app/EnvelopeDetailContainer';
import { EnvelopeSavingsTransferHost } from './features/app/EnvelopeSavingsTransferHost';
import { useAppShellController } from './features/app/useAppShellController';
import { useTranslation } from './i18n';
import { runViewTransition } from './utils/viewTransition';

const AuthScreen = lazy(() =>
  import('./features/auth/AuthScreen').then((m) => ({ default: m.AuthScreen }))
);
const OnboardingWizard = lazy(() =>
  import('./features/auth/OnboardingWizard').then((m) => ({ default: m.OnboardingWizard }))
);

function AppContent() {
  const { t: tCommon } = useTranslation('common');
  const ctrl = useAppShellController();

  if (ctrl.isRestoringSession || ctrl.needsSessionRestore) {
    return <AuthSplashFallback />;
  }

  if (!ctrl.isAuthenticated || !ctrl.user || (!ctrl.token && !ctrl.isOfflineCachedSession)) {
    return (
      <Suspense fallback={<AuthSplashFallback />}>
        <AuthScreen />
      </Suspense>
    );
  }

  if (!ctrl.user.hasCompletedOnboarding) {
    return (
      <Suspense fallback={<AuthSplashFallback />}>
        <OnboardingWizard />
      </Suspense>
    );
  }

  const { queries, modals, actions, mutations, activity } = ctrl;
  const canTransferSavings = queries.goals.length > 0 && !queries.activePeriod?.closedAt;
  const fabRadialActions: QuickAddRadialAction[] | undefined = queries.activePeriod?.closedAt
    ? undefined
    : [
        {
          id: 'voice',
          label: tCommon('quickAdd.voice'),
          icon: <Mic className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-eparnio-violet text-white',
          onClick: () => {
            modals.setQuickAddCaptureMode('voice');
            modals.setIsQuickAddExpenseOpen(true);
          }
        },
        {
          id: 'scan',
          label: tCommon('quickAdd.scan'),
          icon: <Camera className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-sky-500 text-white',
          onClick: () => {
            modals.setQuickAddCaptureMode('scan');
            modals.setIsQuickAddExpenseOpen(true);
          }
        },
        {
          id: 'transfer',
          label: tCommon('quickAdd.transfer'),
          icon: <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-emerald-500 text-white',
          onClick: () => {
            if (canTransferSavings) {
              ctrl.openTransferSheet({
                direction: 'envelope_to_savings',
                envelopeId: queries.variableEnvelopes[0]?.id ?? null
              });
              return;
            }
            ctrl.setActiveTab('epargne');
          }
        }
      ];

  return (
    <BudgetActionsProvider value={ctrl.budgetActionsContextValue}>
      {queries.selectedEnvelope ? (
        <EnvelopeDetailContainer
          selectedEnvelope={queries.selectedEnvelope}
          variableEnvelopes={queries.variableEnvelopes}
          envelopeTransactions={queries.envelopeTransactions}
          activeBudget={queries.activeBudget}
          activePeriod={queries.activePeriod}
          currentUserId={ctrl.user.id}
          isLoadingTransactions={queries.envelopeTransactionsQuery.isLoading}
          isMutating={actions.isMutating}
          onBack={() => {
            modals.setSelectedEnvelopeId(null);
            modals.setExpenseEditorState({ isOpen: false, transaction: null });
          }}
          onAddExpense={() => modals.setExpenseEditorState({ isOpen: true, transaction: null })}
          onEditExpense={(tx) => modals.setExpenseEditorState({ isOpen: true, transaction: tx })}
          onDuplicateExpense={
            queries.activePeriod && !queries.activePeriod.closedAt
              ? async (tx) => {
                  const period = queries.activePeriod;
                  if (!period) return;
                  const now = new Date();
                  const startMs = new Date(period.startDate).getTime();
                  const endMs = new Date(period.endDate).getTime();
                  const clampedMs = Math.min(Math.max(now.getTime(), startMs), endMs);
                  await mutations.createTransactionMutation.mutateAsync({
                    periodId: period.id,
                    payload: {
                      envelopeId: tx.envelopeId,
                      amount: tx.amount,
                      label: tx.label,
                      date: new Date(clampedMs).toISOString(),
                      type: tx.type === 'income' ? 'income' : 'expense',
                      paidByUserId: ctrl.user?.id,
                      notes: tx.notes,
                      tags: tx.tags,
                      reimbursementStatus: 'none'
                    }
                  });
                }
              : undefined
          }
          onDeleteExpense={actions.handleDeleteExpense}
          onEditEnvelope={(envelope) =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: envelope })
          }
          onUpdateEnvelope={(params) => mutations.updateEnvelopeMutation.mutateAsync(params)}
          onDeleteEnvelopeById={actions.handleDeleteById}
          onEnvelopeDeleted={() => modals.setSelectedEnvelopeId(null)}
          onTransferToSavings={
            canTransferSavings
              ? (envelope) =>
                  ctrl.openTransferSheet({
                    direction: 'envelope_to_savings',
                    envelopeId: envelope.id
                  })
              : undefined
          }
          onCoverFromSavings={
            canTransferSavings
              ? (envelope, deficit) =>
                  ctrl.openTransferSheet({
                    direction: 'savings_to_envelope',
                    envelopeId: envelope.id,
                    amount: deficit
                  })
              : undefined
          }
          showToastMessage={ctrl.showToastMessage}
          activeTab={ctrl.activeTab}
          onTabChange={(nextTab) => {
            modals.setSelectedEnvelopeId(null);
            modals.setExpenseEditorState({ isOpen: false, transaction: null });
            runViewTransition(() => ctrl.setActiveTab(nextTab));
          }}
          navBadges={ctrl.navBadges}
          fabRadialActions={fabRadialActions}
        />
      ) : (
        <MobileShell
          firstName={ctrl.user.displayName}
          avatarEmoji={ctrl.user.avatarEmoji}
          activeBudgetName={queries.activeBudget?.name ?? tCommon('defaultPersonalBudget')}
          periodLabel={ctrl.periodLabel}
          periodYear={ctrl.referenceDate.getFullYear()}
          periodMonth={ctrl.referenceDate.getMonth() + 1}
          isPeriodClosed={Boolean(queries.activePeriod?.closedAt)}
          isPeriodLoading={queries.periodQuery.isFetching}
          activeTab={ctrl.activeTab}
          sectionTitle={ctrl.currentConfig.title}
          sectionDescription={ctrl.currentConfig.description}
          onTabChange={(nextTab) => runViewTransition(() => ctrl.setActiveTab(nextTab))}
          onPreviousPeriod={ctrl.handlePreviousPeriod}
          onNextPeriod={ctrl.handleNextPeriod}
          onSelectPeriod={ctrl.handleSelectPeriod}
          onQuickAdd={queries.activePeriod?.closedAt ? undefined : ctrl.handleQuickAdd}
          quickAddLabel={
            queries.activePeriod?.closedAt
              ? undefined
              : ctrl.activeTab === 'budget'
                ? tCommon('quickAdd.addExpense')
                : ctrl.activeTab === 'epargne' && ctrl.savingsSubView === 'patrimoine'
                  ? tCommon('quickAdd.addAccount')
                  : ctrl.currentConfig.addTitle || undefined
          }
          fabRadialActions={fabRadialActions}
          onProfileClick={() => modals.setIsProfileOpen(true)}
          onSearchClick={() => modals.setIsSearchOpen(true)}
          isPrivacyMode={ctrl.isPrivacyMode}
          onTogglePrivacyMode={ctrl.togglePrivacyMode}
          onActivityClick={activity.isSharedBudgetActive ? activity.handleOpenActivity : undefined}
          hasUnreadActivity={activity.hasUnreadActivity}
          onBudgetSwitcherClick={() => modals.setIsSwitcherOpen(true)}
          navBadges={ctrl.navBadges}
          onRefresh={ctrl.handlePullRefresh}
        >
          <AppStatusBanner
            isOnline={ctrl.isOnline}
            pendingCount={ctrl.pendingCount}
            conflictCount={ctrl.conflictCount}
            activeBudget={queries.activeBudget}
            activePeriod={queries.activePeriod}
            isPeriodLoading={queries.periodQuery.isLoading}
            activeTab={ctrl.activeTab}
            isMiniBarDismissed={ctrl.isMiniBarDismissed}
            onDismissMiniBar={() => ctrl.setIsMiniBarDismissed(true)}
            gettingStartedChecklist={ctrl.gettingStartedChecklist}
            onNavigateToTab={ctrl.setActiveTab}
          />
          <AppTabContent
            activeTab={ctrl.activeTab}
            setActiveTab={ctrl.setActiveTab}
            budgetSubView={ctrl.budgetSubView}
            setBudgetSubView={ctrl.setBudgetSubView}
            savingsSubView={ctrl.savingsSubView}
            setSavingsSubView={ctrl.setSavingsSubView}
            patrimoineAddTrigger={ctrl.patrimoineAddTrigger}
            periodLabel={ctrl.periodLabel}
            user={ctrl.user}
            queries={queries}
            zeroBasedActions={ctrl.zeroBasedActions}
          />
        </MobileShell>
      )}

      <AppModalsHost {...ctrl.modalsHostProps} />

      <EnvelopeSavingsTransferHost
        isOpen={ctrl.transferSheetState.isOpen}
        direction={ctrl.transferSheetState.direction}
        envelopeId={ctrl.transferSheetState.envelopeId}
        amount={ctrl.transferSheetState.amount}
        activePeriod={queries.activePeriod}
        envelopes={queries.variableEnvelopes}
        goals={queries.goals}
        onClose={ctrl.closeTransferSheet}
        showToastMessage={ctrl.showToastMessage}
      />
    </BudgetActionsProvider>
  );
}

export function App() {
  return (
    <AppModalsProvider>
      <AppContent />
    </AppModalsProvider>
  );
}
