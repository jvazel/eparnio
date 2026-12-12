import { lazy, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type {
  AllocationTarget,
  BudgetPeriod,
  DashboardLayout,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import type {
  ContextualNudgeId,
  GettingStartedChecklistResult,
  TopBudgetBannerId
} from '../../utils/progressiveDisclosure';
import { AnomalousExpensesCard } from '../analytics/AnomalousExpensesCard';
import { ContextualNudgeBanner } from '../analytics/ContextualNudgeBanner';
import { GettingStartedCard } from '../analytics/GettingStartedCard';
import type { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import { PendingReimbursementsCard } from '../analytics/PendingReimbursementsCard';
import type { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import type { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { CheckingAccountCard } from './CheckingAccountCard';

const MonthlyInsights = lazy(() =>
  import('../analytics/MonthlyInsights').then((m) => ({ default: m.MonthlyInsights }))
);

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsightsComponent>;

export interface BudgetSynthesisSectionProps {
  topBanner: TopBudgetBannerId | null;
  gettingStartedChecklist: GettingStartedChecklistResult;
  activeNudge: ContextualNudgeId | null;
  onDismissChecklist: () => void;
  onNudgeAction: (id: ContextualNudgeId) => void;
  onDismissNudge: (id: ContextualNudgeId) => void;
  showReimbursements: boolean;
  showMilestones: boolean;
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  currentUserId: string;
  activeBalance: number;
  emergencyFundAmount: number;
  hasLiquidAssets: boolean;
  resolvedAnalytics: MonthlyInsightsProps['analytics'];
  trends: NonNullable<MonthlyInsightsProps['trends']>;
  anomalies: NonNullable<MonthlyInsightsProps['anomalies']>;
  tags: ComponentProps<typeof TagAnalyticsCard>['tags'];
  weeklyDigest: ComponentProps<typeof WeeklyDigestCard>['digest'] | null;
  milestones: ComponentProps<typeof HabitMilestonesCard>['milestones'] | null;
  budgetViewMode: 'essential' | 'advanced';
  dashboardLayout?: DashboardLayout;
  isAutoBalancing: boolean;
  isSavingAllocationTarget: boolean;
  onDismissAnomaly?: MonthlyInsightsProps['onDismissAnomaly'];
  onOpenCalculator?: () => void;
  onOpenWeeklyDigest: () => void;
  onSelectTag: (tag: string) => void;
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onUpdateAllocationTarget?: (target: AllocationTarget) => Promise<void>;
  onApplyRecalibration: (envelopeId: string, suggestedAllocated: number) => Promise<void>;
}

/**
 * Sous-vue « Synthèse » de l'onglet Budget : bandeau contextuel prioritaire,
 * remboursements attendus et tableau de bord analytique `MonthlyInsights`.
 */
export function BudgetSynthesisSection({
  topBanner,
  gettingStartedChecklist,
  activeNudge,
  onDismissChecklist,
  onNudgeAction,
  onDismissNudge,
  showReimbursements,
  showMilestones,
  activeBudget,
  activePeriod,
  envelopes,
  goals,
  currentUserId,
  activeBalance,
  emergencyFundAmount,
  hasLiquidAssets,
  resolvedAnalytics,
  trends,
  anomalies,
  tags,
  weeklyDigest,
  milestones,
  budgetViewMode,
  dashboardLayout,
  isAutoBalancing,
  isSavingAllocationTarget,
  onDismissAnomaly,
  onOpenCalculator,
  onOpenWeeklyDigest,
  onSelectTag,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab,
  onUpdateAllocationTarget,
  onApplyRecalibration
}: BudgetSynthesisSectionProps) {
  return (
    <>
      {topBanner === 'getting_started' ? (
        <GettingStartedCard
          checklist={gettingStartedChecklist}
          onNavigateToTab={onNavigateToTab}
          onDismiss={onDismissChecklist}
        />
      ) : topBanner === 'anomalies' && onDismissAnomaly ? (
        <AnomalousExpensesCard anomalies={anomalies} onDismiss={onDismissAnomaly} />
      ) : topBanner === 'contextual_nudge' && activeNudge ? (
        <ContextualNudgeBanner
          nudgeId={activeNudge}
          onAction={onNudgeAction}
          onDismiss={onDismissNudge}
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
        onUpdateAllocationTarget={onUpdateAllocationTarget}
        isSavingAllocationTarget={isSavingAllocationTarget}
        onApplyRecalibration={onApplyRecalibration}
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
              compact={budgetViewMode === 'essential'}
            />
          ) : undefined
        }
      />
    </>
  );
}
