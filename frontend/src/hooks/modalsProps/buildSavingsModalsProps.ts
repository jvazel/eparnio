import type { ComponentProps } from 'react';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import type { useAppModals } from '../useAppModals';
import type { useBudgetActions } from '../useBudgetActions';
import type { useBudgetQueries } from '../useBudgetQueries';

export interface BuildSavingsModalsPropsParams {
  currentUserId: string;
  defaultEntryDate: string;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  modals: ReturnType<typeof useAppModals>;
}

export function buildSavingsModalsProps({
  currentUserId,
  defaultEntryDate,
  queries,
  actions,
  modals
}: BuildSavingsModalsPropsParams): ComponentProps<typeof AppModalsHost>['savings'] {
  return {
    activeBudget: queries.activeBudget,
    currentUserId,
    defaultEntryDate,
    remainingToAllocate: queries.summary.remainingToAllocate,
    isMutating: actions.isMutating,
    goalFormState: modals.goalFormState,
    onCloseGoalForm: () => modals.setGoalFormState({ isOpen: false, goal: null }),
    onSaveGoal: actions.handleSaveGoal,
    onDeleteGoal: actions.handleDeleteGoal,
    contributionState: modals.contributionState,
    onCloseContribution: () =>
      modals.setContributionState({ isOpen: false, goal: null, envelope: null }),
    onSaveContribution: actions.handleSaveContribution,
    onDeleteEnvelopeById: actions.handleDeleteById,
    withdrawalState: modals.withdrawalState,
    onCloseWithdrawal: () =>
      modals.setWithdrawalState({ isOpen: false, goal: null, withdrawal: null }),
    onSaveWithdrawal: actions.handleSaveWithdrawal,
    onDeleteWithdrawal: actions.handleDeleteWithdrawal
  };
}
