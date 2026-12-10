import { lazy, Suspense, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useTranslation } from '../../i18n';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import type { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import type { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import type { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { BudgetOverlaysHost } from '../budget/BudgetOverlaysHost';
import { BudgetSubViewSwitcher } from '../budget/BudgetSubViewSwitcher';
import { BudgetSynthesisSection } from '../budget/BudgetSynthesisSection';
import { BudgetTodayView, type BudgetTodayViewProps } from '../budget/BudgetTodayView';
import { useBudgetTabController } from './useBudgetTabController';

const BudgetCalendarView = lazy(() =>
  import('../budget/BudgetCalendarView').then((m) => ({ default: m.BudgetCalendarView }))
);
const BudgetPatrimoineView = lazy(() =>
  import('../budget/BudgetPatrimoineView').then((m) => ({ default: m.BudgetPatrimoineView }))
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
  const { t } = useTranslation('budget');

  const ctrl = useBudgetTabController({
    budgetSubView,
    onChangeSubView,
    budgetViewMode,
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    quickTemplatesCount: quickTemplates?.length ?? 0,
    trendsCount: trends.length,
    anomaliesCount: anomalies.length,
    daysRemaining: resolvedAnalytics.dailyBudget.daysRemaining,
    hasOnDismissAnomaly: Boolean(onDismissAnomaly),
    onOpenMonthClosing: modals.onOpenMonthClosing,
    onOpenQuickAdd: modals.onOpenQuickAdd
  });

  return (
    <>
      <div className="space-y-4">
        <BudgetSubViewSwitcher
          visibleSubViews={ctrl.visibleSubViews}
          activeSubView={ctrl.effectiveBudgetSubView}
          onChangeSubView={onChangeSubView}
          isCustomLayout={ctrl.resolvedLayout.isCustom}
          hasRecommendedRitual={ctrl.hasRecommendedRitual}
          onOpenTools={() => ctrl.setIsToolsSheetOpen(true)}
        />

        <div key={ctrl.effectiveBudgetSubView} className="animate-eparnio-fade-in space-y-4">
          <SectionErrorBoundary
            variant="widget"
            sectionLabel={t(`subViews.${ctrl.effectiveBudgetSubView}`)}
            resetKey={`${ctrl.effectiveBudgetSubView}-${activePeriod?.id ?? ''}`}
          >
            <Suspense fallback={<TabSkeleton />}>
              {ctrl.effectiveBudgetSubView === 'aujourdhui' ? (
                <BudgetTodayView
                  budgetId={activeBudget?.id}
                  onGoToCalendar={() => onChangeSubView('calendrier')}
                  dailyBudget={resolvedAnalytics.dailyBudget}
                  remainingToAllocate={resolvedAnalytics.zeroBased.remainingToAllocate}
                  variableEnvelopes={variableEnvelopes}
                  fixedCharges={ctrl.fixedCharges}
                  pinnedEnvelopeNames={ctrl.pinnedEnvelopeNames}
                  quickTemplates={quickTemplates ?? []}
                  onSavePinnedEnvelopes={ctrl.handleSavePinnedEnvelopes}
                  onSelectEnvelopeForExpense={
                    actions.onSelectEnvelopeForExpense ?? (() => actions.onNavigateToTab('enveloppes'))
                  }
                  onToggleFixedChargePaid={actions.onToggleFixedChargePaid}
                  onInstantQuickAdd={actions.onInstantQuickAdd}
                  onUndoInstantQuickAdd={actions.onUndoInstantQuickAdd}
                  onOpenQuickAdd={modals.onOpenQuickAdd}
                  onGoToSynthese={() => onChangeSubView('synthese')}
                />
              ) : ctrl.effectiveBudgetSubView === 'patrimoine' && activeBudget ? (
                <BudgetPatrimoineView
                  budgetId={activeBudget.id}
                  activePeriodId={activePeriod?.id}
                  goals={goals}
                />
              ) : ctrl.effectiveBudgetSubView === 'calendrier' && activePeriod ? (
                <BudgetCalendarView
                  periodId={activePeriod.id}
                  onAddExpenseOnDay={() => actions.onNavigateToTab('enveloppes')}
                />
              ) : (
                <BudgetSynthesisSection
                  topBanner={ctrl.topBanner}
                  gettingStartedChecklist={ctrl.gettingStartedChecklist}
                  activeNudge={ctrl.activeNudge}
                  onDismissChecklist={ctrl.onDismissChecklist}
                  onNudgeAction={(id) => {
                    void ctrl.handleNudgeAction(id);
                  }}
                  onDismissNudge={ctrl.onDismissNudge}
                  showReimbursements={ctrl.showReimbursements}
                  showMilestones={ctrl.showMilestones}
                  activeBudget={activeBudget}
                  activePeriod={activePeriod}
                  envelopes={envelopes}
                  goals={goals}
                  currentUserId={currentUserId}
                  activeBalance={activeBalance}
                  emergencyFundAmount={emergencyFundAmount}
                  hasLiquidAssets={hasLiquidAssets}
                  resolvedAnalytics={resolvedAnalytics}
                  trends={trends}
                  anomalies={anomalies}
                  tags={tags}
                  weeklyDigest={weeklyDigest}
                  milestones={milestones}
                  budgetViewMode={budgetViewMode}
                  dashboardLayout={ctrl.dashboardLayout}
                  isAutoBalancing={actions.isAutoBalancing}
                  isSavingAllocationTarget={ctrl.isSavingAllocationTarget}
                  onDismissAnomaly={onDismissAnomaly}
                  onOpenCalculator={modals.onOpenCalculator}
                  onOpenWeeklyDigest={modals.onOpenWeeklyDigest}
                  onSelectTag={onSelectTag}
                  onAutoBalanceToEnvelope={actions.onAutoBalanceToEnvelope}
                  onAutoBalanceToGoal={actions.onAutoBalanceToGoal}
                  onNavigateToTab={actions.onNavigateToTab}
                  onUpdateAllocationTarget={
                    activeBudget ? ctrl.updateAllocationTarget : undefined
                  }
                  onApplyRecalibration={ctrl.applyRecalibration}
                />
              )}
            </Suspense>
          </SectionErrorBoundary>
        </div>
      </div>

      <BudgetOverlaysHost
        activeBudgetId={activeBudget?.id ?? null}
        activePeriod={activePeriod}
        summary={summary}
        daysRemaining={resolvedAnalytics.dailyBudget.daysRemaining}
        variableEnvelopes={variableEnvelopes}
        isSharedBudget={resolvedAnalytics.budgetType === 'shared'}
        hasWeeklyDigest={Boolean(weeklyDigest)}
        budgetViewMode={budgetViewMode}
        dashboardLayout={ctrl.dashboardLayout}
        isCustomLayout={ctrl.resolvedLayout.isCustom}
        isSavingLayout={ctrl.isSavingLayout}
        isWhatIfOpen={modals.isWhatIfOpen}
        isWrappedOpen={modals.isWrappedOpen}
        isMonthComparatorOpen={ctrl.isMonthComparatorOpen}
        isToolsSheetOpen={ctrl.isToolsSheetOpen}
        isDashboardConfigOpen={ctrl.isDashboardConfigOpen}
        onOpenWhatIf={modals.onOpenWhatIf}
        onCloseWhatIf={modals.onCloseWhatIf}
        onOpenWrapped={modals.onOpenWrapped}
        onCloseWrapped={modals.onCloseWrapped}
        onOpenMonthComparator={() => ctrl.setIsMonthComparatorOpen(true)}
        onCloseMonthComparator={() => ctrl.setIsMonthComparatorOpen(false)}
        onCloseToolsSheet={() => ctrl.setIsToolsSheetOpen(false)}
        onOpenDashboardConfig={() => ctrl.setIsDashboardConfigOpen(true)}
        onCloseDashboardConfig={() => ctrl.setIsDashboardConfigOpen(false)}
        onOpenWeeklyDigest={modals.onOpenWeeklyDigest}
        onOpenMonthClosing={modals.onOpenMonthClosing}
        onOpenCsvImport={modals.onOpenCsvImport}
        onExportCsv={actions.onExportCsv}
        onExportPdf={actions.onExportPdf}
        onExportAnnualPdf={actions.onExportAnnualPdf}
        onExportJson={actions.onExportJson}
        onSaveDashboardLayout={ctrl.saveDashboardLayout}
      />
    </>
  );
}
