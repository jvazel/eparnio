import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SlidersHorizontal } from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useState, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useTranslation } from '../../i18n';
import { updateMe } from '../../services/auth.service';
import { updateBudget } from '../../services/budget.service';
import { updateEnvelope } from '../../services/envelope.service';
import { useAuthStore } from '../../store/useAuthStore';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  DashboardLayout,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import { BudgetDashboardConfigSheet } from '../analytics/BudgetDashboardConfigSheet';
import { ContextualNudgeBanner } from '../analytics/ContextualNudgeBanner';
import { DASHBOARD_PRESETS, resolveDashboardLayout } from '../analytics/dashboardWidgets';
import { GettingStartedCard } from '../analytics/GettingStartedCard';
import { ViewModeSwitchCard } from '../analytics/ViewModeSwitchCard';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  loadProgressiveDisclosureState,
  selectContextualNudge,
  type ContextualNudgeId
} from '../../utils/progressiveDisclosure';
import { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { BudgetTodayView, type BudgetTodayViewProps } from '../budget/BudgetTodayView';
import { CheckingAccountCard } from '../budget/CheckingAccountCard';

const MonthlyInsights = lazy(() =>
  import('../analytics/MonthlyInsights').then((m) => ({ default: m.MonthlyInsights }))
);

const BudgetCalendarView = lazy(() =>
  import('../budget/BudgetCalendarView').then((m) => ({ default: m.BudgetCalendarView }))
);
const BudgetPatrimoineView = lazy(() =>
  import('../budget/BudgetPatrimoineView').then((m) => ({ default: m.BudgetPatrimoineView }))
);
const WhatIfSimulatorSheet = lazy(() =>
  import('../budget/WhatIfSimulatorSheet').then((m) => ({ default: m.WhatIfSimulatorSheet }))
);
const WrappedModal = lazy(() =>
  import('../budget/WrappedModal').then((m) => ({ default: m.WrappedModal }))
);

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsightsComponent>;

export interface BudgetTabProps {
  budgetSubView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  budgetViewMode: 'essential' | 'advanced';
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  resolvedAnalytics: MonthlyInsightsProps['analytics'];
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  trends: NonNullable<MonthlyInsightsProps['trends']>;
  emergencyFundAmount: number;
  hasLiquidAssets: boolean;
  activeBalance: number;
  currentUserId: string;
  anomalies: NonNullable<MonthlyInsightsProps['anomalies']>;
  tags: ComponentProps<typeof TagAnalyticsCard>['tags'];
  weeklyDigest: ComponentProps<typeof WeeklyDigestCard>['digest'] | null;
  milestones: ComponentProps<typeof HabitMilestonesCard>['milestones'] | null;
  isAutoBalancing: boolean;
  isWhatIfOpen: boolean;
  isWrappedOpen: boolean;
  onOpenWhatIf: () => void;
  onCloseWhatIf: () => void;
  onOpenWrapped: () => void;
  onCloseWrapped: () => void;
  onOpenWeeklyDigest: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onOpenBalanceReconcile?: () => void;
  onDismissAnomaly?: MonthlyInsightsProps['onDismissAnomaly'];
  onExportCsv?: MonthlyInsightsProps['onExportCsv'];
  onExportPdf?: MonthlyInsightsProps['onExportPdf'];
  onExportAnnualPdf?: MonthlyInsightsProps['onExportAnnualPdf'];
  onExportJson?: MonthlyInsightsProps['onExportJson'];
  onOpenCalculator?: () => void;
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onSelectTag: (tag: string) => void;
  onSelectEnvelopeForExpense?: (envelope: EnvelopeItem) => void;
  onToggleFixedChargePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  quickTemplates?: BudgetTodayViewProps['quickTemplates'];
  onInstantQuickAdd?: BudgetTodayViewProps['onInstantQuickAdd'];
  onUndoInstantQuickAdd?: BudgetTodayViewProps['onUndoInstantQuickAdd'];
  onOpenQuickAdd?: () => void;
}

export function BudgetTab({
  budgetSubView,
  onChangeSubView,
  budgetViewMode,
  activeBudget,
  activePeriod,
  summary,
  resolvedAnalytics,
  envelopes,
  variableEnvelopes,
  goals,
  trends,
  emergencyFundAmount,
  hasLiquidAssets,
  activeBalance,
  currentUserId,
  anomalies,
  tags,
  weeklyDigest,
  milestones,
  isAutoBalancing,
  isWhatIfOpen,
  isWrappedOpen,
  onOpenWhatIf,
  onCloseWhatIf,
  onOpenWrapped,
  onCloseWrapped,
  onOpenWeeklyDigest,
  onOpenMonthClosing,
  onOpenCsvImport,
  onOpenBalanceReconcile,
  onDismissAnomaly,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson,
  onOpenCalculator,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab,
  onSelectTag,
  onSelectEnvelopeForExpense,
  onToggleFixedChargePaid,
  quickTemplates,
  onInstantQuickAdd,
  onUndoInstantQuickAdd,
  onOpenQuickAdd
}: BudgetTabProps) {
  const queryClient = useQueryClient();
  const { t } = useTranslation('budget');
  const { t: tAnalytics } = useTranslation('analytics');
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const [isDashboardConfigOpen, setIsDashboardConfigOpen] = useState(false);
  const [disclosureState, setDisclosureState] = useState(() => loadProgressiveDisclosureState());

  const dashboardLayout = user?.preferences?.dashboardLayout;
  const resolvedLayout = useMemo(
    () => resolveDashboardLayout(dashboardLayout, budgetViewMode),
    [dashboardLayout, budgetViewMode]
  );

  const visibleSubViews = useMemo(
    () =>
      (['aujourdhui', 'synthese', 'calendrier', 'patrimoine'] as const).filter(
        (view) =>
          view === 'aujourdhui' ||
          view === 'synthese' ||
          !resolvedLayout.hiddenSubViews.includes(view)
      ),
    [resolvedLayout.hiddenSubViews]
  );

  const fixedCharges = useMemo(
    () => envelopes.filter((item) => item.pillar === 'fixed_charge'),
    [envelopes]
  );

  const effectiveBudgetSubView = visibleSubViews.includes(budgetSubView)
    ? budgetSubView
    : 'synthese';

  useEffect(() => {
    if (effectiveBudgetSubView !== budgetSubView) {
      onChangeSubView('synthese');
    }
  }, [effectiveBudgetSubView, budgetSubView, onChangeSubView]);

  const updateDashboardLayoutMutation = useMutation({
    mutationFn: async (input: {
      layout: DashboardLayout | null;
      budgetViewMode?: 'essential' | 'advanced';
    }) => {
      const updatedUser = await updateMe({
        dashboardLayout: input.layout,
        ...(input.budgetViewMode ? { budgetViewMode: input.budgetViewMode } : {})
      });
      updateUser(updatedUser);
    }
  });

  const updateAllocationTargetMutation = useMutation({
    mutationFn: async (target: AllocationTarget) => {
      if (!activeBudget) return;
      await updateBudget(activeBudget.id, { allocationTarget: target });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const applyRecalibrationMutation = useMutation({
    mutationFn: async ({
      envelopeId,
      suggestedAllocated
    }: {
      envelopeId: string;
      suggestedAllocated: number;
    }) => {
      if (!activePeriod) return;
      await updateEnvelope(activePeriod.id, envelopeId, {
        allocatedAmount: suggestedAllocated
      });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const showWeeklyDigest = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('weekly_digest')
    : true;
  const showTags = resolvedLayout.isCustom ? !resolvedLayout.hiddenSet.has('tags') : true;
  const showMilestones = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('habit_milestones')
    : budgetViewMode === 'advanced';
  const showCheckingAccount = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('checking_account')
    : budgetViewMode === 'advanced';

  const gettingStartedChecklist = useMemo(
    () =>
      computeGettingStartedChecklist({
        envelopes,
        variableEnvelopes,
        summary
      }),
    [envelopes, variableEnvelopes, summary]
  );

  const activeNudge = useMemo(
    () =>
      gettingStartedChecklist.isComplete || disclosureState.checklistDismissed
        ? selectContextualNudge({
            trendsCount: trends.length,
            remainingDays: resolvedAnalytics.dailyBudget.daysRemaining,
            isPeriodClosed: Boolean(activePeriod?.closedAt),
            totalVariableSpent: summary.spentVariables,
            hasQuickTemplates: (quickTemplates?.length ?? 0) > 0,
            budgetViewMode,
            dismissedIds: disclosureState.dismissedNudges
          })
        : null,
    [
      gettingStartedChecklist.isComplete,
      disclosureState.checklistDismissed,
      disclosureState.dismissedNudges,
      trends.length,
      resolvedAnalytics.dailyBudget.daysRemaining,
      activePeriod?.closedAt,
      summary.spentVariables,
      quickTemplates?.length,
      budgetViewMode
    ]
  );

  const handleNudgeAction = async (nudgeId: ContextualNudgeId) => {
    setDisclosureState(dismissNudge(nudgeId));
    if (nudgeId === 'month_closing') {
      onOpenMonthClosing?.();
    } else if (nudgeId === 'pilotage_preset') {
      await updateDashboardLayoutMutation.mutateAsync({
        layout: DASHBOARD_PRESETS.pilotage.layout,
        budgetViewMode: 'advanced'
      });
    } else if (nudgeId === 'quick_templates') {
      onOpenQuickAdd?.();
    }
  };

  return (
    <>
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-2xl flex items-center gap-1">
          {visibleSubViews.map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => onChangeSubView(view)}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                effectiveBudgetSubView === view
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t(`subViews.${view}`)}
            </button>
          ))}
        </div>
      </div>

      {activePeriod && budgetViewMode === 'advanced' && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenWhatIf}
            className="py-2.5 px-3 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>✨</span>
            <span>Simuler un achat</span>
          </button>
          <button
            type="button"
            onClick={onOpenWrapped}
            className="py-2.5 px-3 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>🎉</span>
            <span>Bilan annuel</span>
          </button>
        </div>
      )}

      <div key={effectiveBudgetSubView} className="animate-eparnio-fade-in space-y-4">
        <Suspense fallback={<TabSkeleton />}>
        {effectiveBudgetSubView === 'aujourdhui' ? (
          <BudgetTodayView
            dailyBudget={resolvedAnalytics.dailyBudget}
            remainingToAllocate={resolvedAnalytics.zeroBased.remainingToAllocate}
            variableEnvelopes={variableEnvelopes}
            fixedCharges={fixedCharges}
            pinnedEnvelopeNames={user?.preferences?.pinnedEnvelopeNames}
            quickTemplates={quickTemplates ?? []}
            onSavePinnedEnvelopes={async (names) => {
              const updatedUser = await updateMe({ pinnedEnvelopeNames: names });
              updateUser(updatedUser);
            }}
            onSelectEnvelopeForExpense={
              onSelectEnvelopeForExpense ?? (() => onNavigateToTab('enveloppes'))
            }
            onToggleFixedChargePaid={onToggleFixedChargePaid}
            onInstantQuickAdd={onInstantQuickAdd}
            onUndoInstantQuickAdd={onUndoInstantQuickAdd}
            onOpenQuickAdd={onOpenQuickAdd}
            onGoToSynthese={() => onChangeSubView('synthese')}
          />
        ) : effectiveBudgetSubView === 'patrimoine' && activeBudget ? (
        <BudgetPatrimoineView
          budgetId={activeBudget.id}
          activePeriodId={activePeriod?.id}
          goals={goals}
        />
      ) : effectiveBudgetSubView === 'calendrier' && activePeriod ? (
        <BudgetCalendarView
          periodId={activePeriod.id}
          onAddExpenseOnDay={() => onNavigateToTab('enveloppes')}
        />
      ) : (
        <>
          {!disclosureState.checklistDismissed && !gettingStartedChecklist.isComplete ? (
            <GettingStartedCard
              checklist={gettingStartedChecklist}
              onNavigateToTab={onNavigateToTab}
              onDismiss={() => setDisclosureState(dismissChecklist())}
            />
          ) : null}
          {activeNudge ? (
            <ContextualNudgeBanner
              nudgeId={activeNudge}
              onAction={(id) => {
                void handleNudgeAction(id);
              }}
              onDismiss={(id) => setDisclosureState(dismissNudge(id))}
            />
          ) : null}
          {weeklyDigest && showWeeklyDigest ? (
            <WeeklyDigestCard digest={weeklyDigest} onOpenDigest={onOpenWeeklyDigest} />
          ) : null}
          <MonthlyInsights
            analytics={resolvedAnalytics}
            envelopes={envelopes}
            trends={trends}
            totalSavingsGoals={goals.reduce((sum, goal) => sum + goal.currentAmount, 0)}
            emergencyFundAmount={emergencyFundAmount}
            hasLiquidAssets={hasLiquidAssets}
            currentUserId={currentUserId}
            isPeriodClosed={Boolean(activePeriod?.closedAt)}
            periodClosedAt={activePeriod?.closedAt}
            onOpenMonthClosing={onOpenMonthClosing}
            onOpenCsvImport={onOpenCsvImport}
            onOpenBalanceReconcile={onOpenBalanceReconcile}
            anomalies={anomalies}
            onDismissAnomaly={onDismissAnomaly}
            onExportCsv={onExportCsv}
            onExportPdf={onExportPdf}
            onExportAnnualPdf={onExportAnnualPdf}
            milestones={milestones}
            showMilestones={showMilestones}
            onExportJson={onExportJson}
            onOpenCalculator={onOpenCalculator}
            goals={goals}
            isAutoBalancing={isAutoBalancing}
            onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
            onAutoBalanceToGoal={onAutoBalanceToGoal}
            onNavigateToTab={onNavigateToTab}
            budgetViewMode={budgetViewMode}
            dashboardLayout={dashboardLayout}
            allocationTarget={activeBudget?.allocationTarget}
            onUpdateAllocationTarget={
              activeBudget
                ? async (target) => {
                    await updateAllocationTargetMutation.mutateAsync(target);
                  }
                : undefined
            }
            isSavingAllocationTarget={updateAllocationTargetMutation.isPending}
            onApplyRecalibration={async (envelopeId, suggestedAllocated) => {
              await applyRecalibrationMutation.mutateAsync({ envelopeId, suggestedAllocated });
            }}
          />
          {showTags ? <TagAnalyticsCard tags={tags} onSelectTag={onSelectTag} /> : null}
          {activeBudget && activePeriod && showCheckingAccount && (
            <CheckingAccountCard
              budgetId={activeBudget.id}
              periodId={activePeriod.id}
              budgetName={activeBudget.name}
              currentBalance={activeBalance}
            />
          )}
          <ViewModeSwitchCard
            budgetViewMode={budgetViewMode}
            isSwitching={updateDashboardLayoutMutation.isPending}
            onSwitchMode={async (nextMode) => {
              await updateDashboardLayoutMutation.mutateAsync({
                layout:
                  nextMode === 'advanced'
                    ? DASHBOARD_PRESETS.complete.layout
                    : DASHBOARD_PRESETS.essential.layout,
                budgetViewMode: nextMode
              });
            }}
          />
          <div className="flex justify-center pt-1 pb-2">
            <button
              type="button"
              onClick={() => setIsDashboardConfigOpen(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500 dark:hover:text-violet-300"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tAnalytics('customizeDashboard')}</span>
            </button>
          </div>
        </>
      )}
        </Suspense>
      </div>

      {activePeriod && (
        <WhatIfSimulatorSheet
          isOpen={isWhatIfOpen}
          onClose={onCloseWhatIf}
          periodId={activePeriod.id}
          remainingToLive={summary.remainingToLive}
          remainingToAllocate={summary.remainingToAllocate}
          daysRemaining={resolvedAnalytics.dailyBudget.daysRemaining}
          totalIncome={summary.plannedIncome}
          variableEnvelopes={variableEnvelopes}
        />
      )}
      {activeBudget && (
        <WrappedModal isOpen={isWrappedOpen} onClose={onCloseWrapped} budgetId={activeBudget.id} />
      )}
    </div>

    <BudgetDashboardConfigSheet
      isOpen={isDashboardConfigOpen}
      onClose={() => setIsDashboardConfigOpen(false)}
      dashboardLayout={dashboardLayout}
      budgetViewMode={budgetViewMode}
      isSharedBudget={resolvedAnalytics.budgetType === 'shared'}
      isSaving={updateDashboardLayoutMutation.isPending}
      onSave={async (layout, nextViewMode) => {
        await updateDashboardLayoutMutation.mutateAsync({
          layout,
          budgetViewMode: nextViewMode
        });
      }}
    />
    </>
  );
}
