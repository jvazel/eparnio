import { useMutation, useQueryClient } from '@tanstack/react-query';
import { lazy, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { updateBudget } from '../../services/budget.service';
import { updateEnvelope } from '../../services/envelope.service';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import { MonthlyInsights } from '../analytics/MonthlyInsights';
import { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { CheckingAccountCard } from '../budget/CheckingAccountCard';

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

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsights>;

export interface BudgetTabProps {
  budgetSubView: 'synthese' | 'calendrier' | 'patrimoine';
  onChangeSubView: (view: 'synthese' | 'calendrier' | 'patrimoine') => void;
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
  onExportJson?: MonthlyInsightsProps['onExportJson'];
  onOpenCalculator?: () => void;
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onSelectTag: (tag: string) => void;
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
  onExportJson,
  onOpenCalculator,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab,
  onSelectTag
}: BudgetTabProps) {
  const queryClient = useQueryClient();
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

  return (
    <div className="space-y-4">
      <div className="bg-slate-200/70 dark:bg-slate-800 p-1 rounded-2xl flex items-center gap-1">
        {(['synthese', 'calendrier', 'patrimoine'] as const).map((view) => (
          <button
            key={view}
            type="button"
            onClick={() => onChangeSubView(view)}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
              budgetSubView === view
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {view === 'synthese' ? 'Synthèse' : view === 'calendrier' ? 'Calendrier' : 'Patrimoine'}
          </button>
        ))}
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

      <div key={budgetSubView} className="animate-eparnio-fade-in space-y-4">
        {budgetSubView === 'patrimoine' && activeBudget ? (
        <BudgetPatrimoineView
          budgetId={activeBudget.id}
          activePeriodId={activePeriod?.id}
          goals={goals}
        />
      ) : budgetSubView === 'calendrier' && activePeriod ? (
        <BudgetCalendarView
          periodId={activePeriod.id}
          onAddExpenseOnDay={() => onNavigateToTab('enveloppes')}
        />
      ) : (
        <>
          {weeklyDigest ? (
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
            onExportJson={onExportJson}
            onOpenCalculator={onOpenCalculator}
            goals={goals}
            isAutoBalancing={isAutoBalancing}
            onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
            onAutoBalanceToGoal={onAutoBalanceToGoal}
            onNavigateToTab={onNavigateToTab}
            budgetViewMode={budgetViewMode}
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
          <TagAnalyticsCard tags={tags} onSelectTag={onSelectTag} />
          {milestones && budgetViewMode === 'advanced' ? (
            <HabitMilestonesCard milestones={milestones} />
          ) : null}
          {activeBudget && activePeriod && budgetViewMode === 'advanced' && (
            <CheckingAccountCard
              budgetId={activeBudget.id}
              periodId={activePeriod.id}
              budgetName={activeBudget.name}
              currentBalance={activeBalance}
            />
          )}
        </>
      )}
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
  );
}
