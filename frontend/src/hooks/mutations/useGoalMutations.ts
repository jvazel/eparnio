import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createGoal,
  type CreateGoalPayload,
  type CreateGoalWithdrawalPayload,
  createGoalWithdrawal,
  deleteGoal,
  deleteGoalWithdrawal,
  updateGoal,
  updateGoalWithdrawal
} from '../../services/goal.service';
import type { GoalsListResponse } from '../../types/api.types';
import type { SavingsGoalItem } from '../../types/budget.types';

export interface UseGoalMutationsParams {
  goalsQueryKey: readonly unknown[];
  syncGoalCache: (goal: SavingsGoalItem) => void;
}

/**
 * Regroupe les mutations TanStack Query liées aux objectifs d'épargne et retraits.
 */
export function useGoalMutations({ goalsQueryKey, syncGoalCache }: UseGoalMutationsParams) {
  const queryClient = useQueryClient();

  const createGoalMutation = useMutation({
    mutationFn: ({ budgetId, payload }: { budgetId: string; payload: CreateGoalPayload }) =>
      createGoal(budgetId, payload),
    onSuccess: (response) => {
      syncGoalCache(response.goal);
    }
  });

  const updateGoalMutation = useMutation({
    mutationFn: ({
      budgetId,
      goalId,
      payload
    }: {
      budgetId: string;
      goalId: string;
      payload: CreateGoalPayload;
    }) => updateGoal(budgetId, goalId, payload),
    onSuccess: (response) => {
      syncGoalCache(response.goal);
    }
  });

  const deleteGoalMutation = useMutation({
    mutationFn: ({ budgetId, goalId }: { budgetId: string; goalId: string }) =>
      deleteGoal(budgetId, goalId),
    onSuccess: (response) => {
      queryClient.setQueryData<GoalsListResponse>(goalsQueryKey, (current) => {
        if (!current) return current;
        return {
          status: 'ok',
          goals: current.goals.filter((item) => item.id !== response.deletedId)
        };
      });
      void queryClient.invalidateQueries({ queryKey: ['period'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
      void queryClient.invalidateQueries({ queryKey: ['net-worth'] });
      void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
    }
  });

  const createGoalWithdrawalMutation = useMutation({
    mutationFn: ({
      budgetId,
      goalId,
      payload
    }: {
      budgetId: string;
      goalId: string;
      payload: CreateGoalWithdrawalPayload;
    }) => createGoalWithdrawal(budgetId, goalId, payload),
    onSuccess: (response) => {
      syncGoalCache(response.goal);
    }
  });

  const updateGoalWithdrawalMutation = useMutation({
    mutationFn: ({
      budgetId,
      goalId,
      withdrawalId,
      payload
    }: {
      budgetId: string;
      goalId: string;
      withdrawalId: string;
      payload: CreateGoalWithdrawalPayload;
    }) => updateGoalWithdrawal(budgetId, goalId, withdrawalId, payload),
    onSuccess: (response) => {
      syncGoalCache(response.goal);
    }
  });

  const deleteGoalWithdrawalMutation = useMutation({
    mutationFn: ({
      budgetId,
      goalId,
      withdrawalId
    }: {
      budgetId: string;
      goalId: string;
      withdrawalId: string;
    }) => deleteGoalWithdrawal(budgetId, goalId, withdrawalId),
    onSuccess: (response) => {
      syncGoalCache(response.goal);
    }
  });

  return {
    createGoalMutation,
    updateGoalMutation,
    deleteGoalMutation,
    createGoalWithdrawalMutation,
    updateGoalWithdrawalMutation,
    deleteGoalWithdrawalMutation
  };
}
