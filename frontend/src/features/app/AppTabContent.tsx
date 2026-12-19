import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useEffect } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import type { useAppExportHandlers } from '../../hooks/useAppExportHandlers';
import type { useAppModals } from '../../hooks/useAppModals';
import type { useBudgetActions } from '../../hooks/useBudgetActions';
import type { useBudgetMutations } from '../../hooks/useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from '../../hooks/useBudgetQueries';
import { useTranslation } from '../../i18n';
import { useOptionalBudgetActionsContext } from '../../contexts/BudgetActionsContext';
import { buildClientPeriodAnalytics } from '../../services/analytics.service';
import { syncRecurringFromPrevious } from '../../services/period.service';
import { dismissTransactionAnomaly } from '../../services/transaction.service';
import type {
  BudgetPeriod,
  BudgetSubViewId,
  EnvelopeItem,
  UserProfile
} from '../../types/budget.types';
import { runViewTransition } from '../../utils/viewTransition';
import { computeEmergencyFundAmount } from '../../utils/emergencyFund';
import { scheduleIdlePreload } from '../../utils/idlePreload';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { SavingsSubViewId } from '../tabs/SavingsTab';

const loadRevenuesTab = () => import('../tabs/RevenuesTab');
const loadFixedChargesTab = () => import('../tabs/FixedChargesTab');
const loadEnvelopesTab = () => import('../tabs/EnvelopesTab');
const loadSavingsTab = () => import('../tabs/SavingsTab');
const loadBudgetTab = () => import('../tabs/BudgetTab');

const TAB_PRELOADERS = [
  loadRevenuesTab,
  loadFixedChargesTab,
  loadEnvelopesTab,
  loadSavingsTab,
  loadBudgetTab
];

const RevenuesTab = lazy(() => loadRevenuesTab().then((m) => ({ default: m.RevenuesTab })));
const FixedChargesTab = lazy(() =>
  loadFixedChargesTab().then((m) => ({ default: m.FixedChargesTab }))
);
const EnvelopesTab = lazy(() => loadEnvelopesTab().then((m) => ({ default: m.EnvelopesTab })));
const SavingsTab = lazy(() => loadSavingsTab().then((m) => ({ default: m.SavingsTab })));
const BudgetTab = lazy(() => loadBudgetTab().then((m) => ({ default: m.BudgetTab })));

export interface AppTabContentProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  budgetSubView: BudgetSubViewId;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  savingsSubView?: SavingsSubViewId;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  patrimoineAddTrigger?: number;
  periodLabel: string;
  user: UserProfile;
  queries: ReturnType<typeof useBudgetQueries>;
  modals?: ReturnType<typeof useAppModals>;
  actions?: ReturnType<typeof useBudgetActions>;
  mutations?: ReturnType<typeof useBudgetMutations>;
  exportHandlers?: ReturnType<typeof useAppExportHandlers>;
  zeroBasedActions: ZeroBasedQuickActions;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
}

/**
 * Orchestre le rendu des 5 onglets principaux (Revenus, Dépenses, Enveloppes, Épargne, Budget)
 * ainsi que les états de chargement et d'erreur de la période active.
 */
export function AppTabContent({
  activeTab,
  setActiveTab,
  budgetSubView,
  setBudgetSubView,
  savingsSubView = 'objectifs',
  setSavingsSubView,
  patrimoineAddTrigger = 0,
  periodLabel,
  user,
  queries,
  modals: modalsProp,
  actions: actionsProp,
  mutations: mutationsProp,
  exportHandlers: exportHandlersProp,
  zeroBasedActions,
  onCoverOverspend: onCoverOverspendProp
}: AppTabContentProps) {
  const { t: tCommon } = useTranslation('common');
  const queryClient = useQueryClient();
  const ctx = useOptionalBudgetActionsContext();

  useEffect(() => scheduleIdlePreload(TAB_PRELOADERS, 1500), []);

  const modals = modalsProp ?? ctx?.modals;
  const actions = actionsProp ?? ctx?.actions;
  const mutations = mutationsProp ?? ctx?.mutations;
  const exportHandlers = exportHandlersProp ?? ctx?.exportHandlers;
  const onCoverOverspend = onCoverOverspendProp ?? ctx?.onCoverOverspend;

  if (!modals || !actions || !mutations || !exportHandlers || !onCoverOverspend) {
    throw new Error('AppTabContent requiert BudgetActionsProvider ou les props explicites.');
  }

  const {
    activeBudget,
    activePeriod,
    periodQuery,
    periodQueryKey,
    analyticsQueryKey,
    referenceYear,
    referenceMonth,
    summary,
    activeBalanceMetrics,
    envelopes,
    incomes,
    fixedCharges,
    variableEnvelopes,
    savingsEnvelopes,
    goals,
    trendsQuery,
    netWorthQuery,
    anomaliesQuery,
    tagsSummaryQuery,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

  if (periodQuery.isLoading && !activePeriod) {
    return <TabSkeleton />;
  }

  if (periodQuery.isError && !activePeriod) {
    return (
      <Card className="space-y-3 text-center">
        <p className="text-sm font-semibold text-red-600">{tCommon('errors.periodLoadFailed')}</p>
        <Button variant="secondary" onClick={() => periodQuery.refetch()}>
          {tCommon('retry')}
        </Button>
      </Card>
    );
  }

  const renderActiveTab = () => {
    if (activeTab === 'revenus') {
      return (
        <RevenuesTab
          items={incomes}
          summary={summary}
          onAddIncome={() => modals.setEditorState({ isOpen: true, pillar: 'income', item: null })}
          onEditIncome={(item) => modals.setEditorState({ isOpen: true, pillar: 'income', item })}
          onTogglePaid={actions.handleTogglePaid}
          onReorder={actions.handleReorder}
          onDeleteIncome={(item) => actions.handleDeleteById(item.id)}
          onBackToBudget={() => runViewTransition(() => setActiveTab('budget'))}
          zeroBasedActions={zeroBasedActions}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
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
            modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null })
          }
          onEditFixedCharge={(item) =>
            modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item })
          }
          onTogglePaid={actions.handleTogglePaid}
          onBulkTogglePaid={async (envelopeIds, isPaid) => {
            if (!activePeriod) return;
            await mutations.bulkTogglePaidMutation.mutateAsync({
              periodId: activePeriod.id,
              envelopeIds,
              isPaid
            });
          }}
          onReorder={actions.handleReorder}
          onDeleteFixedCharge={(item) => actions.handleDeleteById(item.id)}
          onSyncRecurring={async () => {
            if (!activeBudget || !activePeriod) return;
            try {
              await syncRecurringFromPrevious(activeBudget.id, activePeriod.id);
              await queryClient.invalidateQueries({ queryKey: periodQueryKey });
              await queryClient.invalidateQueries({ queryKey: analyticsQueryKey });
            } catch {
              ctx?.showToastMessage(tCommon('genericError'));
            }
          }}
          zeroBasedActions={zeroBasedActions}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
        />
      );
    }

    if (activeTab === 'enveloppes') {
      return (
        <EnvelopesTab
          items={variableEnvelopes}
          summary={summary}
          onAddEnvelope={() =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null })
          }
          onSelectEnvelope={(envelope) =>
            runViewTransition(() => modals.setSelectedEnvelopeId(envelope.id))
          }
          onQuickAddExpense={(envelope) => {
            modals.setQuickAddPrefill({ envelopeId: envelope.id, source: 'shortcut' });
            modals.setIsQuickAddExpenseOpen(true);
          }}
          onCoverOverspend={onCoverOverspend}
          onReorder={actions.handleReorder}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    if (activeTab === 'epargne') {
      const emergencyMetrics = computeEmergencyFundAmount(goals, netWorthQuery.data?.accounts ?? []);
      return (
        <SavingsTab
          subView={savingsSubView}
          onChangeSubView={setSavingsSubView}
          patrimoineAddTrigger={patrimoineAddTrigger}
          activeBudgetId={activeBudget?.id}
          activePeriodId={activePeriod?.id}
          goals={goals}
          savingsEnvelopes={savingsEnvelopes}
          summary={summary}
          members={activeBudget?.members ?? []}
          currentUserId={user.id}
          isSharedBudget={activeBudget?.type === 'shared'}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
          emergencyFundAmount={emergencyMetrics.totalAmount}
          hasLiquidAssets={emergencyMetrics.liquidAssetsTotal > 0}
          ageOfMoney={analyticsQuery.data?.analytics?.ageOfMoney}
          onAddGoal={() => modals.setGoalFormState({ isOpen: true, goal: null })}
          onEditGoal={(goal) => modals.setGoalFormState({ isOpen: true, goal })}
          onDeleteGoal={actions.handleDeleteGoal}
          onAddContribution={(goal) =>
            modals.setContributionState({ isOpen: true, goal, envelope: null })
          }
          onEditContribution={(goal, envelope) =>
            modals.setContributionState({ isOpen: true, goal, envelope })
          }
          onDeleteContribution={actions.handleDeleteById}
          onAddWithdrawal={(goal) =>
            modals.setWithdrawalState({ isOpen: true, goal, withdrawal: null })
          }
          onEditWithdrawal={(goal, withdrawal) =>
            modals.setWithdrawalState({ isOpen: true, goal, withdrawal })
          }
          onDeleteWithdrawal={actions.handleDeleteWithdrawal}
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
        view={{
          subView: budgetSubView,
          onChangeSubView: setBudgetSubView,
          mode: user.preferences?.budgetViewMode ?? 'essential'
        }}
        context={{
          activeBudget,
          activePeriod,
          summary,
          envelopes,
          variableEnvelopes,
          goals,
          currentUserId: user.id,
          activeBalance: activeBalanceMetrics.activeBalance,
          emergencyFundAmount: emergencyMetrics.totalAmount,
          hasLiquidAssets: emergencyMetrics.liquidAssetsTotal > 0,
          quickTemplates: activeBudget?.quickTemplates ?? []
        }}
        insights={{
          resolvedAnalytics,
          trends: trendsQuery.data?.items ?? [],
          anomalies: anomaliesQuery.data?.anomalies ?? [],
          tags: tagsSummaryQuery.data ?? [],
          weeklyDigest: weeklyHabitQuery.data?.digest ?? null,
          milestones: weeklyHabitQuery.data?.milestones ?? null,
          onDismissAnomaly: activePeriod
            ? async (txId) => {
                try {
                  await dismissTransactionAnomaly(activePeriod.id, txId);
                  void queryClient.invalidateQueries({ queryKey: ['period-anomalies'] });
                } catch {
                  ctx?.showToastMessage(tCommon('genericError'));
                }
              }
            : undefined,
          onSelectTag: modals.setSelectedTag
        }}
        modals={{
          isWhatIfOpen: modals.isWhatIfOpen,
          isWrappedOpen: modals.isWrappedOpen,
          isPredictionsOpen: modals.isPredictionsOpen,
          onOpenWhatIf: () => modals.setIsWhatIfOpen(true),
          onCloseWhatIf: () => modals.setIsWhatIfOpen(false),
          onOpenPredictions: () => modals.setIsPredictionsOpen(true),
          onClosePredictions: () => modals.setIsPredictionsOpen(false),
          onCoverOverspend,
          onOpenWrapped: () => modals.setIsWrappedOpen(true),
          onCloseWrapped: () => modals.setIsWrappedOpen(false),
          onOpenWeeklyDigest: () => modals.setIsWeeklyDigestOpen(true),
          onOpenMonthClosing: activePeriod ? () => modals.setIsClosingWizardOpen(true) : undefined,
          onOpenCsvImport: activePeriod ? () => modals.setIsCsvImportOpen(true) : undefined,
          onOpenCalculator: activeBudget ? () => modals.setCalculatorBudget(activeBudget) : undefined,
          onOpenQuickAdd: () => modals.setIsQuickAddExpenseOpen(true),
          onOpenQuickAddForDate: (dateKey: string) => {
            modals.setQuickAddPrefill({ source: 'shortcut', date: dateKey });
            modals.setIsQuickAddExpenseOpen(true);
          },
          onOpenQuickAddWithAmount: (amount: number) => {
            modals.setQuickAddPrefill({ source: 'shortcut', amount });
            modals.setIsQuickAddExpenseOpen(true);
          },
          onDuplicateCalendarExpense: !activePeriod?.closedAt
            ? (ev) => {
                modals.setQuickAddPrefill({
                  source: 'shortcut',
                  amount: ev.amount,
                  label: ev.label,
                  envelopeId: ev.envelopeId
                });
                modals.setIsQuickAddExpenseOpen(true);
              }
            : undefined
        }}
        actions={{
          isAutoBalancing: actions.isMutating,
          ...exportHandlers,
          onAutoBalanceToEnvelope: actions.handleAutoBalanceToEnvelope,
          onAutoBalanceToGoal: actions.handleAutoBalanceToGoal,
          onNavigateToTab: setActiveTab,
          onSelectEnvelopeForExpense: (envelope) => {
            modals.setSelectedEnvelopeId(envelope.id);
            modals.setExpenseEditorState({ isOpen: true, transaction: null });
          },
          onToggleFixedChargePaid: async (envelope) => {
            actions.handleTogglePaid(envelope);
          },
          onInstantQuickAdd: activePeriod
            ? async (template, envelope) => {
                const res = await mutations.createTransactionMutation.mutateAsync({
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
            : undefined,
          onUndoInstantQuickAdd: activePeriod
            ? async (transactionId) => {
                await mutations.deleteTransactionMutation.mutateAsync({
                  periodId: activePeriod.id,
                  transactionId
                });
              }
            : undefined
        }}
      />
    );
  };

  return (
    <SectionErrorBoundary
      variant="tab"
      resetKey={`${activeTab}-${activePeriod?.id ?? periodLabel}`}
    >
      <Suspense fallback={<TabSkeleton />}>{renderActiveTab()}</Suspense>
    </SectionErrorBoundary>
  );
}
