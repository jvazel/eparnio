import { lazy, Suspense, useState } from 'react';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import type {
  AgeOfMoneyAnalytics,
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { SavingsHealthCard } from '../analytics/SavingsHealthCard';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { SavingsGoalsList } from '../savings/SavingsGoalsList';

const BudgetPatrimoineView = lazy(() =>
  import('../budget/patrimoine/BudgetPatrimoineView').then((m) => ({ default: m.BudgetPatrimoineView }))
);

export type SavingsSubViewId = 'objectifs' | 'patrimoine';

export interface SavingsTabProps {
  subView?: SavingsSubViewId;
  onChangeSubView?: (view: SavingsSubViewId) => void;
  patrimoineAddTrigger?: number;
  activeBudgetId?: string;
  activePeriodId?: string;
  goals: SavingsGoalItem[];
  savingsEnvelopes: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  members: BudgetMember[];
  currentUserId: string;
  isSharedBudget: boolean;
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, envelope: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal: (goal: SavingsGoalItem) => void;
  onEditWithdrawal: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal: (goalId: string, withdrawalId: string) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
  emergencyFundAmount?: number;
  hasLiquidAssets?: boolean;
  ageOfMoney?: AgeOfMoneyAnalytics;
  isPeriodClosed?: boolean;
}

export function SavingsTab({
  subView,
  onChangeSubView,
  patrimoineAddTrigger = 0,
  activeBudgetId,
  activePeriodId,
  emergencyFundAmount,
  hasLiquidAssets = false,
  ageOfMoney,
  isPeriodClosed = false,
  ...goalsListProps
}: SavingsTabProps) {
  const { t } = useTranslation('budget');
  const { t: tCoach } = useTranslation('microCoach');
  const [internalSubView, setInternalSubView] = useState<SavingsSubViewId>('objectifs');
  const goalAssetCoach = useMicroCoach(
    'goal_asset_link_hint',
    goalsListProps.goals.length > 0 && Boolean(activeBudgetId),
    goalsListProps.currentUserId
  );
  const activeSubView = subView ?? internalSubView;
  const handleChangeSubView = onChangeSubView ?? setInternalSubView;

  const canShowPatrimoine = Boolean(activeBudgetId);
  const effectiveSubView: SavingsSubViewId =
    activeSubView === 'patrimoine' && canShowPatrimoine ? 'patrimoine' : 'objectifs';

  return (
    <div className="space-y-4">
      {canShowPatrimoine ? (
        <div
          role="tablist"
          aria-label={t('savingsSubViews.objectifs')}
          className="flex items-center gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800"
        >
          {(['objectifs', 'patrimoine'] as const).map((view) => (
            <button
              key={view}
              type="button"
              role="tab"
              aria-selected={effectiveSubView === view}
              onClick={() => {
                if (effectiveSubView !== view) triggerHaptic('light');
                handleChangeSubView(view);
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
                effectiveSubView === view
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t(`savingsSubViews.${view}`)}
            </button>
          ))}
        </div>
      ) : null}

      {goalAssetCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-goal-asset"
          message={tCoach('tips.goal_asset_link_hint')}
          onDismiss={goalAssetCoach.dismiss}
        />
      ) : null}

      <div key={effectiveSubView} className="animate-eparnio-fade-in">
        {effectiveSubView === 'patrimoine' && activeBudgetId ? (
          <SectionErrorBoundary
            variant="widget"
            sectionLabel={t('savingsSubViews.patrimoine')}
            resetKey={`patrimoine-${activeBudgetId}-${activePeriodId ?? ''}`}
          >
            <Suspense fallback={<TabSkeleton />}>
              <BudgetPatrimoineView
                budgetId={activeBudgetId}
                activePeriodId={activePeriodId}
                goals={goalsListProps.goals}
                addAccountTrigger={patrimoineAddTrigger}
              />
            </Suspense>
          </SectionErrorBoundary>
        ) : (
          <div className="space-y-4">
            <div
            aria-disabled={isPeriodClosed || undefined}
            className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
          >
            <SavingsGoalsList {...goalsListProps} />
          </div>
            <SectionErrorBoundary
              variant="widget"
              resetKey={`savings-health-${activeBudgetId ?? ''}-${activePeriodId ?? ''}`}
            >
              <SavingsHealthCard
                plannedIncome={goalsListProps.summary.plannedIncome}
                plannedSavings={goalsListProps.summary.plannedSavings}
                plannedFixedCharges={goalsListProps.summary.plannedFixedCharges}
                totalSavingsGoals={goalsListProps.goals.reduce((sum, g) => sum + g.currentAmount, 0)}
                emergencyFundAmount={emergencyFundAmount}
                hasLiquidAssets={hasLiquidAssets}
                ageOfMoney={ageOfMoney}
              />
            </SectionErrorBoundary>
          </div>
        )}
      </div>
    </div>
  );
}
