import { useQueryClient } from '@tanstack/react-query';
import { ChevronRight, Wallet } from 'lucide-react';
import { lazy, Suspense, useState, type ComponentProps } from 'react';
import { updateEnvelope } from '../../services/envelope.service';
import type { TabId } from '../../components/layout/BottomNav';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import { ActivationChecklistCard } from '../analytics/ActivationChecklistCard';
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
  import('../budget/calendar/BudgetCalendarView').then((m) => ({ default: m.BudgetCalendarView }))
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
  isPredictionsOpen?: boolean;
  onOpenWhatIf: () => void;
  onCloseWhatIf: () => void;
  onOpenPredictions?: () => void;
  onClosePredictions?: () => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onOpenWrapped: () => void;
  onCloseWrapped: () => void;
  onOpenWeeklyDigest: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onOpenCalculator?: () => void;
  onOpenQuickAdd?: () => void;
  onOpenQuickAddForDate?: (dateKey: string) => void;
  onOpenQuickAddWithAmount?: (amount: number) => void;
  onDuplicateCalendarExpense?: ComponentProps<typeof BudgetCalendarView>['onDuplicateExpense'];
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
  const { t: tCoach } = useTranslation('microCoach');
  const queryClient = useQueryClient();
  const [isReconcileBalanceOpen, setIsReconcileBalanceOpen] = useState(false);
  const [localPredictionsOpen, setLocalPredictionsOpen] = useState(false);
  const isPredictionsOpen = modals.isPredictionsOpen ?? localPredictionsOpen;
  const openPredictions = modals.onOpenPredictions ?? (() => setLocalPredictionsOpen(true));
  const closePredictions = modals.onClosePredictions ?? (() => setLocalPredictionsOpen(false));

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

  const incomes = envelopes.filter((item) => item.pillar === 'income');
  const paidIncomesCount = incomes.filter((item) => item.isPaid).length;

  const unallocatedCoach = useMicroCoach(
    'first_unallocated_income',
    summary.remainingToAllocate > 0 && !activePeriod?.closedAt,
    currentUserId
  );
  const monthClosingCoach = useMicroCoach(
    'month_closing_hint',
    resolvedAnalytics.dailyBudget.daysRemaining <= 3 &&
      !activePeriod?.closedAt &&
      Boolean(modals.onOpenMonthClosing),
    currentUserId
  );

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            actions.onNavigateToTab('revenus');
          }}
          data-testid="budget-revenues-reservoir"
          className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white px-3.5 py-2.5 text-left shadow-card transition-all hover:border-emerald-200 hover:bg-emerald-50/40 active:scale-[0.99] dark:border-emerald-900/40 dark:bg-slate-900 dark:hover:border-emerald-800/60 dark:hover:bg-emerald-950/20"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Wallet className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                {t('revenuesReservoir.title')}
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {incomes.length > 0
                  ? t('revenuesReservoir.checkedCount', {
                      paid: paidIncomesCount,
                      total: incomes.length
                    })
                  : t('revenuesReservoir.empty')}
              </span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="privacy-amount text-sm font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatCurrency(summary.plannedIncome)}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          </span>
        </button>

        <BudgetSubViewSwitcher
          visibleSubViews={ctrl.visibleSubViews}
          activeSubView={ctrl.effectiveBudgetSubView}
          onChangeSubView={onChangeSubView}
          hasRecommendedRitual={ctrl.hasRecommendedRitual}
          onOpenTools={() => ctrl.setIsToolsSheetOpen(true)}
        />

        {ctrl.gettingStartedChecklist.isComplete ? (
          <ActivationChecklistCard
            envelopes={envelopes}
            summary={summary}
            onNavigateToTab={actions.onNavigateToTab}
            onOpenQuickAdd={modals.onOpenQuickAdd}
          />
        ) : null}

        {unallocatedCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-unallocated"
            message={tCoach('tips.first_unallocated_income', {
              amount: formatCurrency(summary.remainingToAllocate)
            })}
            actionLabel={tCoach('actions.allocate')}
            onAction={() => actions.onNavigateToTab('enveloppes')}
            onDismiss={unallocatedCoach.dismiss}
          />
        ) : monthClosingCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-month-closing"
            message={tCoach('tips.month_closing_hint')}
            actionLabel={tCoach('actions.discover')}
            onAction={modals.onOpenMonthClosing}
            onDismiss={monthClosingCoach.dismiss}
          />
        ) : null}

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
                  periodId={activePeriod?.id}
                  plannedIncome={summary.plannedIncome}
                  isPeriodClosed={Boolean(activePeriod?.closedAt)}
                  onGoToCalendar={() => onChangeSubView('calendrier')}
                  onOpenPredictions={openPredictions}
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
              ) : ctrl.effectiveBudgetSubView === 'calendrier' && activePeriod ? (
                <BudgetCalendarView
                  periodId={activePeriod.id}
                  onAddExpenseOnDay={
                    modals.onOpenQuickAddForDate ?? (() => actions.onNavigateToTab('enveloppes'))
                  }
                  onDuplicateExpense={modals.onDuplicateCalendarExpense}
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
        envelopes={envelopes}
        activeBalance={activeBalance}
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
        isReconcileBalanceOpen={isReconcileBalanceOpen}
        isPredictionsOpen={isPredictionsOpen}
        isToolsSheetOpen={ctrl.isToolsSheetOpen}
        isDashboardConfigOpen={ctrl.isDashboardConfigOpen}
        onOpenWhatIf={modals.onOpenWhatIf}
        onCloseWhatIf={modals.onCloseWhatIf}
        onOpenWrapped={modals.onOpenWrapped}
        onCloseWrapped={modals.onCloseWrapped}
        onOpenMonthComparator={() => ctrl.setIsMonthComparatorOpen(true)}
        onCloseMonthComparator={() => ctrl.setIsMonthComparatorOpen(false)}
        onOpenReconcileBalance={() => setIsReconcileBalanceOpen(true)}
        onCloseReconcileBalance={() => setIsReconcileBalanceOpen(false)}
        onOpenPredictions={openPredictions}
        onClosePredictions={closePredictions}
        onApplyCalibration={async (items) => {
          if (!activePeriod) return;
          for (const item of items) {
            await updateEnvelope(activePeriod.id, item.envelopeId, {
              allocatedAmount: item.suggestedAllocated
            });
          }
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['analytics'] }),
            queryClient.invalidateQueries({ queryKey: ['period-predictions'] })
          ]);
        }}
        onMarkRecurring={async (candidate) => {
          if (!activePeriod || !candidate.envelopeId) return;
          await updateEnvelope(activePeriod.id, candidate.envelopeId, {
            isRecurring: true
          });
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['period-predictions'] })
          ]);
        }}
        onCoverOverspend={
          modals.onCoverOverspend
            ? (envelopeId) => {
                const target = variableEnvelopes.find((e) => e.id === envelopeId);
                if (target) modals.onCoverOverspend?.(target);
              }
            : undefined
        }
        onToggleEnvelopePaid={actions.onToggleFixedChargePaid}
        onQuickAddExpenseFromReconcile={
          modals.onOpenQuickAddWithAmount ??
          (modals.onOpenQuickAdd ? () => modals.onOpenQuickAdd?.() : undefined)
        }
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
