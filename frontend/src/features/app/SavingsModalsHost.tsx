import { lazy, type ComponentProps } from 'react';
import type {
  GoalContributionState,
  GoalFormState,
  GoalWithdrawalState
} from '../../hooks/useAppModals';
import { useDelayedUnmount } from '../../hooks/useDelayedUnmount';
import type { BudgetSpace } from '../../types/budget.types';
import type { GoalContributionSheet as GoalContributionSheetType } from '../savings/GoalContributionSheet';
import type { GoalFormSheet as GoalFormSheetType } from '../savings/GoalFormSheet';
import type { GoalWithdrawalSheet as GoalWithdrawalSheetType } from '../savings/GoalWithdrawalSheet';

const GoalFormSheet = lazy(() =>
  import('../savings/GoalFormSheet').then((m) => ({ default: m.GoalFormSheet }))
);
const GoalContributionSheet = lazy(() =>
  import('../savings/GoalContributionSheet').then((m) => ({
    default: m.GoalContributionSheet
  }))
);
const GoalWithdrawalSheet = lazy(() =>
  import('../savings/GoalWithdrawalSheet').then((m) => ({
    default: m.GoalWithdrawalSheet
  }))
);

export interface SavingsModalsHostProps {
  activeBudget: BudgetSpace | null;
  currentUserId: string;
  defaultEntryDate: string;
  remainingToAllocate: number;
  isMutating: boolean;

  goalFormState: GoalFormState;
  onCloseGoalForm: () => void;
  onSaveGoal: ComponentProps<typeof GoalFormSheetType>['onSubmit'];
  onDeleteGoal: (goalId: string) => Promise<void>;

  contributionState: GoalContributionState;
  onCloseContribution: () => void;
  onSaveContribution: ComponentProps<typeof GoalContributionSheetType>['onSubmit'];
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;

  withdrawalState: GoalWithdrawalState;
  onCloseWithdrawal: () => void;
  onSaveWithdrawal: ComponentProps<typeof GoalWithdrawalSheetType>['onSubmit'];
  onDeleteWithdrawal: (goalId: string, withdrawalId: string) => Promise<void>;
}

export function SavingsModalsHost({
  activeBudget,
  currentUserId,
  defaultEntryDate,
  remainingToAllocate,
  isMutating,
  goalFormState,
  onCloseGoalForm,
  onSaveGoal,
  onDeleteGoal,
  contributionState,
  onCloseContribution,
  onSaveContribution,
  onDeleteEnvelopeById,
  withdrawalState,
  onCloseWithdrawal,
  onSaveWithdrawal,
  onDeleteWithdrawal
}: SavingsModalsHostProps) {
  const mountGoalForm = useDelayedUnmount(goalFormState.isOpen);
  const mountContribution = useDelayedUnmount(
    contributionState.isOpen && Boolean(contributionState.goal)
  );
  const mountWithdrawal = useDelayedUnmount(
    withdrawalState.isOpen && Boolean(withdrawalState.goal)
  );

  return (
    <>
      {mountGoalForm ? (
        <GoalFormSheet
          isOpen={goalFormState.isOpen}
          onClose={onCloseGoalForm}
          budgetId={activeBudget?.id}
          initialGoal={goalFormState.goal}
          isSubmitting={isMutating}
          onSubmit={onSaveGoal}
          onDelete={goalFormState.goal ? onDeleteGoal : undefined}
        />
      ) : null}

      {mountContribution ? (
        <GoalContributionSheet
          isOpen={contributionState.isOpen && Boolean(contributionState.goal)}
          onClose={onCloseContribution}
          goal={contributionState.goal}
          currentRemainingToAllocate={remainingToAllocate}
          defaultDate={defaultEntryDate}
          initialContribution={contributionState.envelope}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveContribution}
          onDelete={contributionState.envelope ? onDeleteEnvelopeById : undefined}
        />
      ) : null}

      {mountWithdrawal ? (
        <GoalWithdrawalSheet
          isOpen={withdrawalState.isOpen && Boolean(withdrawalState.goal)}
          onClose={onCloseWithdrawal}
          goal={withdrawalState.goal}
          defaultDate={defaultEntryDate}
          initialWithdrawal={withdrawalState.withdrawal}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveWithdrawal}
          onDelete={
            withdrawalState.withdrawal && withdrawalState.goal
              ? (withdrawalId) => onDeleteWithdrawal(withdrawalState.goal!.id, withdrawalId)
              : undefined
          }
        />
      ) : null}
    </>
  );
}
