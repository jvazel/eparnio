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
import { AnomalousExpensesCard } from '../analytics/AnomalousExpensesCard';
import { BudgetDashboardConfigSheet } from '../analytics/BudgetDashboardConfigSheet';
import { ContextualNudgeBanner } from '../analytics/ContextualNudgeBanner';
import { DASHBOARD_PRESETS, resolveDashboardLayout } from '../analytics/dashboardWidgets';
import { GettingStartedCard } from '../analytics/GettingStartedCard';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  loadProgressiveDisclosureState,
  selectContextualNudge,
  selectTopBudgetBanner,
  type ContextualNudgeId
} from '../../utils/progressiveDisclosure';
import { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import { PendingReimbursementsCard } from '../analytics/PendingReimbursementsCard';
import { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { BudgetTodayView, type BudgetTodayViewProps } from '../budget/BudgetTodayView';
import { BudgetToolsSheet } from '../budget/BudgetToolsSheet';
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
const MonthComparatorSheet = lazy(() =>
  import('../analytics/MonthComparatorSheet').then((m) => ({ default: m.MonthComparatorSheet }))
);

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsightsComponent>;

export interface BudgetTabViewProps {
  subView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  mode: 'essential' | 'advanced';
}

export interface BudgetTabContextProps {
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  currentUserId: string;
  activeBalance: number;
  emergencyFundAmount: number;
  hasLiquidAssets: boolean;
  quickTemplates?: BudgetTodayViewProps['quickTemplates'];
}

export interface BudgetTabInsightsProps {
  resolvedAnalytics: MonthlyInsightsProps['analytics'];
  trends: NonNullable<MonthlyInsightsProps['trends']>;
  anomalies: NonNullable<MonthlyInsightsProps['anomalies']>;
  tags: ComponentProps<typeof TagAnalyticsCard>['tags'];
  weeklyDigest: ComponentProps<typeof WeeklyDigestCard>['digest'] | null;
  milestones: ComponentProps<typeof HabitMilestonesCard>['milestones'] | null;
  onDismissAnomaly?: MonthlyInsightsProps['onDismissAnomaly'];
  onSelectTag: (tag: string) => void;
}

export interface BudgetTabModalsProps {
  isWhatIfOpen: boolean;
  isWrappedOpen: boolean;
  onOpenWhatIf: () => void;
  onCloseWhatIf: () => void;
  onOpenWrapped: () => void;
  onCloseWrapped: () => void;
  onOpenWeeklyDigest: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onOpenCalculator?: () => void;
  onOpenQuickAdd?: () => void;
}

export interface BudgetTabActionsProps {
  isAutoBalancing: boolean;
  onExportCsv?: MonthlyInsightsProps['onExportCsv'];
  onExportPdf?: MonthlyInsightsProps['onExportPdf'];
  onExportAnnualPdf?: MonthlyInsightsProps['onExportAnnualPdf'];
  onExportJson?: MonthlyInsightsProps['onExportJson'];
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onSelectEnvelopeForExpense?: (envelope: EnvelopeItem) => void;
  onToggleFixedChargePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onInstantQuickAdd?: BudgetTodayViewProps['onInstantQuickAdd'];
  onUndoInstantQuickAdd?: BudgetTodayViewProps['onUndoInstantQuickAdd'];
}

export interface BudgetTabProps {
  view: BudgetTabViewProps;
  context: BudgetTabContextProps;
  insights: BudgetTabInsightsProps;
  modals: BudgetTabModalsProps;
  actions: BudgetTabActionsProps;
}

export function BudgetTab({ view, context, insights, modals, actions }: BudgetTabProps) {
  const { subView: budgetSubView, onChangeSubView, mode: budgetViewMode } = view;
  const {
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    goals,
    currentUserId,
    activeBalance,
    emergencyFundAmount,
    hasLiquidAssets,
    quickTemplates
  } = context;
  const {
    resolvedAnalytics,
    trends,
    anomalies,
    tags,
    weeklyDigest,
    milestones,
    onDismissAnomaly,
    onSelectTag
  } = insights;
  const {
    isWhatIfOpen,
    isWrappedOpen,
    onOpenWhatIf,
    onCloseWhatIf,
    onOpenWrapped,
    onCloseWrapped,
    onOpenWeeklyDigest,
    onOpenMonthClosing,
    onOpenCsvImport,
    onOpenCalculator,
    onOpenQuickAdd
  } = modals;
  const {
    isAutoBalancing,
    onExportCsv,
    onExportPdf,
    onExportAnnualPdf,
    onExportJson,
    onAutoBalanceToEnvelope,
    onAutoBalanceToGoal,
    onNavigateToTab,
    onSelectEnvelopeForExpense,
    onToggleFixedChargePaid,
    onInstantQuickAdd,
    onUndoInstantQuickAdd
  } = actions;
  const queryClient = useQueryClient();
  const { t } = useTranslation('budget');
  const { t: tTools } = useTranslation('budgetToolsDomain');
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const [isDashboardConfigOpen, setIsDashboardConfigOpen] = useState(false);
  const [isMonthComparatorOpen, setIsMonthComparatorOpen] = useState(false);
  const [isToolsSheetOpen, setIsToolsSheetOpen] = useState(false);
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

  const showMilestones = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('habit_milestones')
    : budgetViewMode === 'advanced';

  const showReimbursements = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('reimbursements')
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

  const showGettingStarted =
    !disclosureState.checklistDismissed && !gettingStartedChecklist.isComplete;

  const topBanner = useMemo(
    () =>
      selectTopBudgetBanner({
        isPeriodClosed: Boolean(activePeriod?.closedAt),
        showGettingStarted,
        hasAnomalies: anomalies.length > 0 && Boolean(onDismissAnomaly),
        activeNudge
      }),
    [activePeriod?.closedAt, showGettingStarted, anomalies.length, activeNudge]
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
        <div className="flex flex-1 items-center gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800">
          {visibleSubViews.map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => onChangeSubView(view)}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
                effectiveBudgetSubView === view
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t(`subViews.${view}`)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsToolsSheetOpen(true)}
          aria-label={tTools('budgetToolsBtn')}
          title={tTools('budgetToolsBtn')}
          className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          {resolvedLayout.isCustom ? (
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 h-2 w-2 rounded-full bg-eparnio-violet ring-2 ring-white dark:ring-slate-800"
            />
          ) : null}
        </button>
      </div>

      <div key={effectiveBudgetSubView} className="animate-eparnio-fade-in space-y-4">
        <Suspense fallback={<TabSkeleton />}>
        {effectiveBudgetSubView === 'aujourdhui' ? (
          <BudgetTodayView
            budgetId={activeBudget?.id}
            onGoToCalendar={() => onChangeSubView('calendrier')}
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
          {topBanner === 'getting_started' ? (
            <GettingStartedCard
              checklist={gettingStartedChecklist}
              onNavigateToTab={onNavigateToTab}
              onDismiss={() => setDisclosureState(dismissChecklist())}
            />
          ) : topBanner === 'anomalies' && onDismissAnomaly ? (
            <AnomalousExpensesCard
              anomalies={anomalies}
              onDismiss={onDismissAnomaly}
            />
          ) : topBanner === 'contextual_nudge' && activeNudge ? (
            <ContextualNudgeBanner
              nudgeId={activeNudge}
              onAction={(id) => {
                void handleNudgeAction(id);
              }}
              onDismiss={(id) => setDisclosureState(dismissNudge(id))}
            />
          ) : null}
          {showReimbursements && activeBudget ? (
            <PendingReimbursementsCard budgetId={activeBudget.id} />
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
            anomalies={topBanner === 'anomalies' ? [] : anomalies}
            onDismissAnomaly={onDismissAnomaly}
            milestones={milestones}
            showMilestones={showMilestones}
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
            weeklyDigest={weeklyDigest}
            onOpenWeeklyDigest={onOpenWeeklyDigest}
            tags={tags}
            onSelectTag={onSelectTag}
            activeBalance={activeBalance}
            checkingAccountNode={
              activeBudget && activePeriod ? (
                <CheckingAccountCard
                  budgetId={activeBudget.id}
                  periodId={activePeriod.id}
                  budgetName={activeBudget.name}
                  currentBalance={activeBalance}
                />
              ) : undefined
            }
          />
        </>
      )}
        </Suspense>
      </div>

      {activePeriod && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}
      {activeBudget && (
        <Suspense fallback={null}>
          <WrappedModal isOpen={isWrappedOpen} onClose={onCloseWrapped} budgetId={activeBudget.id} />
        </Suspense>
      )}
      {activeBudget && activePeriod && (
        <Suspense fallback={null}>
          <MonthComparatorSheet
            isOpen={isMonthComparatorOpen}
            onClose={() => setIsMonthComparatorOpen(false)}
            budgetId={activeBudget.id}
            initialYear={activePeriod.year}
            initialMonth={activePeriod.month}
          />
        </Suspense>
      )}
    </div>

    <BudgetToolsSheet
      isOpen={isToolsSheetOpen}
      onClose={() => setIsToolsSheetOpen(false)}
      isPeriodClosed={Boolean(activePeriod?.closedAt)}
      hasWeeklyDigest={Boolean(weeklyDigest)}
      budgetViewMode={budgetViewMode}
      isSwitchingViewMode={updateDashboardLayoutMutation.isPending}
      isCustomLayout={resolvedLayout.isCustom}
      onSwitchViewMode={async (nextMode) => {
        await updateDashboardLayoutMutation.mutateAsync({
          layout:
            nextMode === 'advanced'
              ? DASHBOARD_PRESETS.complete.layout
              : DASHBOARD_PRESETS.essential.layout,
          budgetViewMode: nextMode
        });
      }}
      onOpenCustomize={() => setIsDashboardConfigOpen(true)}
      onOpenWhatIf={activePeriod ? onOpenWhatIf : undefined}
      onOpenMonthComparator={
        activeBudget && activePeriod ? () => setIsMonthComparatorOpen(true) : undefined
      }
      onOpenWeeklyDigest={onOpenWeeklyDigest}
      onOpenWrapped={activeBudget ? onOpenWrapped : undefined}
      onOpenMonthClosing={onOpenMonthClosing}
      onOpenCsvImport={onOpenCsvImport}
      onExportCsv={onExportCsv}
      onExportPdf={onExportPdf}
      onExportAnnualPdf={onExportAnnualPdf}
      onExportJson={onExportJson}
    />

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
