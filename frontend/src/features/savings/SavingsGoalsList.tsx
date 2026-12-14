import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DonutSummaryCard, type DonutSegmentItem } from '../../components/ui/DonutChart';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { fetchBudgetNetWorth } from '../../services/netWorth.service';
import type {
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { GoalForecastSheet } from './GoalForecastSheet';
import { SavingsGoalCard, type SavingsGoalCardProps } from './SavingsGoalCard';

export { SavingsGoalCard };
export type { SavingsGoalCardProps };

export interface SavingsGoalsListProps {
  goals: SavingsGoalItem[];
  savingsEnvelopes: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, contribution: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal?: (goal: SavingsGoalItem) => void;
  onEditWithdrawal?: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal?: (goalId: string, withdrawalId: string) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Epargne » : Donut multicolore mensuel, bandeau Base Zéro
 * et liste « Historique des épargnes » avec cartes d'objectifs et accordéon des versements et retraits.
 */
export function SavingsGoalsList({
  goals,
  savingsEnvelopes,
  summary,
  members = [],
  currentUserId,
  isSharedBudget = false,
  onAddGoal,
  onEditGoal,
  onDeleteGoal,
  onAddContribution,
  onEditContribution,
  onDeleteContribution,
  onAddWithdrawal,
  onEditWithdrawal,
  onDeleteWithdrawal,
  zeroBasedActions
}: SavingsGoalsListProps) {
  const contributionsByGoal = useMemo(() => {
    const grouped = new Map<string, EnvelopeItem[]>();
    for (const item of savingsEnvelopes) {
      if (!item.linkedGoalId) continue;
      const bucket = grouped.get(item.linkedGoalId) ?? [];
      bucket.push(item);
      grouped.set(item.linkedGoalId, bucket);
    }
    return grouped;
  }, [savingsEnvelopes]);

  const donutItems = useMemo<DonutSegmentItem[]>(() => {
    const segments: DonutSegmentItem[] = [];
    for (const goal of goals) {
      const list = contributionsByGoal.get(goal.id) ?? [];
      const totalForGoal =
        Math.round(list.reduce((acc, item) => acc + item.allocatedAmount, 0) * 100) / 100;
      if (totalForGoal > 0) {
        segments.push({
          id: goal.id,
          label: goal.name,
          amount: totalForGoal,
          color: goal.color
        });
      }
    }

    const unlinkedTotal =
      Math.round(
        savingsEnvelopes
          .filter((item) => !item.linkedGoalId)
          .reduce((acc, item) => acc + item.allocatedAmount, 0) * 100
      ) / 100;
    if (unlinkedTotal > 0) {
      segments.push({
        id: 'unlinked-savings',
        label: 'Autres épargnes',
        amount: unlinkedTotal,
        color: '#94A3B8'
      });
    }

    return segments;
  }, [goals, contributionsByGoal, savingsEnvelopes]);

  const [forecastTarget, setForecastTarget] = useState<{
    goal: SavingsGoalItem;
    monthlySaved: number;
  } | null>(null);

  const budgetIdForNetWorth = goals[0]?.budgetId;
  const { data: netWorth } = useQuery({
    queryKey: ['net-worth', budgetIdForNetWorth],
    queryFn: () => fetchBudgetNetWorth(budgetIdForNetWorth!),
    enabled: Boolean(budgetIdForNetWorth)
  });

  const { t } = useTranslation('savings');
  const assetById = useMemo(() => {
    const map = new Map<string, { name: string; icon: string }>();
    for (const acc of netWorth?.accounts ?? []) {
      map.set(acc.id, { name: acc.name, icon: acc.icon });
    }
    return map;
  }, [netWorth]);

  return (
    <>
      <div className="space-y-4">
        <DonutSummaryCard
          title={t('total')}
          total={summary.plannedSavings}
          items={donutItems}
          allowModeToggle={false}
          emptyMessage={t('emptyDonut')}
        />

        <ZeroBasedBanner
          remainingToAllocate={summary.remainingToAllocate}
          plannedIncome={summary.plannedIncome}
          {...zeroBasedActions}
        />

        <section aria-label={t('title')} className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                {t('title')}
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600">
                {goals.length}
              </span>
            </div>
          </div>

          {goals.length === 0 ? (
            <Card className="text-center">
              <EmptyStateIllustration variant="savings" className="mx-auto mb-2 h-24 w-28" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {t('emptyTitle')}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                {t('emptySubtitle')}
              </p>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    triggerHaptic('light');
                    onAddGoal();
                  }}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {t('createFirstCta')}
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-3">
              {goals.map((goal) => (
                <SavingsGoalCard
                  key={goal.id}
                  goal={goal}
                  linkedAssetLabel={
                    goal.assetAccountId && assetById.get(goal.assetAccountId)
                      ? `${assetById.get(goal.assetAccountId)!.icon} Placé sur : ${
                          assetById.get(goal.assetAccountId)!.name
                        }`
                      : undefined
                  }
                  contributions={contributionsByGoal.get(goal.id) ?? []}
                  members={members}
                  currentUserId={currentUserId}
                  isSharedBudget={isSharedBudget}
                  onEditGoal={onEditGoal}
                  onDeleteGoal={onDeleteGoal}
                  onAddContribution={onAddContribution}
                  onEditContribution={onEditContribution}
                  onDeleteContribution={onDeleteContribution}
                  onAddWithdrawal={onAddWithdrawal}
                  onEditWithdrawal={onEditWithdrawal}
                  onDeleteWithdrawal={onDeleteWithdrawal}
                  onOpenForecast={(selectedGoal, savedPace) =>
                    setForecastTarget({ goal: selectedGoal, monthlySaved: savedPace })
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <GoalForecastSheet
        isOpen={Boolean(forecastTarget)}
        onClose={() => setForecastTarget(null)}
        goal={forecastTarget?.goal ?? null}
        monthlySaved={forecastTarget?.monthlySaved ?? 0}
        onApplyContribution={onAddContribution}
      />
    </>
  );
}
