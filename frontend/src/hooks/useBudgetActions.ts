import { useQueryClient } from '@tanstack/react-query';
import type { AddExpensePayload } from '../features/transactions/AddExpenseSheet';
import { useTranslation } from '../i18n';
import type { CreateEnvelopePayload } from '../services/envelope.service';
import type { CreateGoalPayload, CreateGoalWithdrawalPayload } from '../services/goal.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem,
  TransactionItem
} from '../types/budget.types';
import type { useBudgetMutations } from './useBudgetMutations';

export interface UndoableActionOptions {
  message: string;
  onUndo: () => void;
  onCommit?: () => void;
}

export interface UseBudgetActionsParams {
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  currentUserId: string;
  defaultEntryDate: string;
  refetchPeriod: () => Promise<{ data?: { period: BudgetPeriod } }>;
  editorItem: EnvelopeItem | null;
  expenseTransaction: TransactionItem | null;
  goalFormGoal: SavingsGoalItem | null;
  contributionEnvelope: EnvelopeItem | null;
  withdrawalGoal: SavingsGoalItem | null;
  withdrawalItem: SavingsWithdrawalItem | null;
  mutations: ReturnType<typeof useBudgetMutations>;
  triggerUndoable: (options: UndoableActionOptions) => void;
}

/**
 * Centralise les actions CRUD, le pointage payé/à venir avec annulation (undo)
 * et les helpers d'équilibrage Base Zéro extraits de App.tsx.
 */
export function useBudgetActions({
  activeBudget,
  activePeriod,
  currentUserId,
  defaultEntryDate,
  refetchPeriod,
  editorItem,
  expenseTransaction,
  goalFormGoal,
  contributionEnvelope,
  withdrawalGoal,
  withdrawalItem,
  mutations,
  triggerUndoable
}: UseBudgetActionsParams) {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');

  const {
    createEnvelopeMutation,
    updateEnvelopeMutation,
    deleteEnvelopeMutation,
    reorderMutation,
    createGoalMutation,
    updateGoalMutation,
    deleteGoalMutation,
    createGoalWithdrawalMutation,
    updateGoalWithdrawalMutation,
    deleteGoalWithdrawalMutation,
    createTransactionMutation,
    updateTransactionMutation,
    deleteTransactionMutation
  } = mutations;

  const isMutating =
    createEnvelopeMutation.isPending ||
    updateEnvelopeMutation.isPending ||
    deleteEnvelopeMutation.isPending ||
    createGoalMutation.isPending ||
    updateGoalMutation.isPending ||
    deleteGoalMutation.isPending ||
    createGoalWithdrawalMutation.isPending ||
    updateGoalWithdrawalMutation.isPending ||
    deleteGoalWithdrawalMutation.isPending ||
    createTransactionMutation.isPending ||
    updateTransactionMutation.isPending ||
    deleteTransactionMutation.isPending;

  const resolvePeriodId = async (): Promise<string> => {
    let targetPeriodId = activePeriod?.id;
    if (!targetPeriodId && activeBudget) {
      const ensured = await refetchPeriod();
      targetPeriodId = ensured.data?.period.id;
    }
    if (!targetPeriodId) {
      throw new Error(tCommon('errors.periodLoading'));
    }
    return targetPeriodId;
  };

  const handleSaveGoal = async (payload: CreateGoalPayload) => {
    if (!activeBudget) {
      throw new Error(tCommon('errors.budgetNotFound'));
    }

    if (goalFormGoal) {
      await updateGoalMutation.mutateAsync({
        budgetId: activeBudget.id,
        goalId: goalFormGoal.id,
        payload
      });
      return;
    }

    await createGoalMutation.mutateAsync({
      budgetId: activeBudget.id,
      payload
    });
  };

  const handleDeleteGoal = async (goalId: string) => {
    if (!activeBudget) return;
    await deleteGoalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId
    });
  };

  const handleSaveWithdrawal = async (payload: CreateGoalWithdrawalPayload) => {
    if (!activeBudget || !withdrawalGoal) {
      throw new Error(tCommon('errors.budgetNotFound'));
    }

    if (withdrawalItem) {
      await updateGoalWithdrawalMutation.mutateAsync({
        budgetId: activeBudget.id,
        goalId: withdrawalGoal.id,
        withdrawalId: withdrawalItem.id,
        payload
      });
      return;
    }

    await createGoalWithdrawalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId: withdrawalGoal.id,
      payload
    });
  };

  const handleDeleteWithdrawal = async (goalId: string, withdrawalId: string) => {
    if (!activeBudget) return;
    await deleteGoalWithdrawalMutation.mutateAsync({
      budgetId: activeBudget.id,
      goalId,
      withdrawalId
    });
  };

  const handleSaveContribution = async (payload: CreateEnvelopePayload) => {
    const targetPeriodId = await resolvePeriodId();

    if (contributionEnvelope) {
      await updateEnvelopeMutation.mutateAsync({
        periodId: targetPeriodId,
        envelopeId: contributionEnvelope.id,
        payload
      });
      return;
    }

    await createEnvelopeMutation.mutateAsync({
      periodId: targetPeriodId,
      payload
    });
  };

  const handleSaveExpense = async (payload: AddExpensePayload) => {
    if (!activePeriod) {
      throw new Error(tCommon('errors.periodLoading'));
    }

    if (expenseTransaction) {
      await updateTransactionMutation.mutateAsync({
        periodId: activePeriod.id,
        transactionId: expenseTransaction.id,
        payload
      });
      return;
    }

    await createTransactionMutation.mutateAsync({
      periodId: activePeriod.id,
      payload
    });
  };

  const handleDeleteExpense = async (transactionId: string) => {
    if (!activePeriod) return;
    const periodId = activePeriod.id;
    const queryKey = ['transactions', periodId];
    const previousTransactions = queryClient.getQueryData<TransactionItem[]>(queryKey);
    const targetTx = previousTransactions?.find((tx) => tx.id === transactionId);

    if (previousTransactions && targetTx) {
      const previousPeriodEntries = queryClient.getQueriesData<{
        period: BudgetPeriod;
        envelopes: EnvelopeItem[];
      }>({ queryKey: ['period'] });
      const netDelta =
        targetTx.type === 'income'
          ? targetTx.amount
          : -Math.max(0, targetTx.amount - (targetTx.reimbursedAmount ?? 0));

      queryClient.setQueryData<TransactionItem[]>(
        queryKey,
        previousTransactions.filter((tx) => tx.id !== transactionId)
      );
      if (targetTx.envelopeId) {
        queryClient.setQueriesData<{ period: BudgetPeriod; envelopes: EnvelopeItem[] }>(
          { queryKey: ['period'] },
          (old) => {
            if (!old || old.period.id !== periodId) return old;
            return {
              ...old,
              envelopes: old.envelopes.map((env) =>
                env.id === targetTx.envelopeId
                  ? {
                      ...env,
                      spentOrPaidAmount: Math.max(
                        0,
                        Number((env.spentOrPaidAmount + netDelta).toFixed(2))
                      )
                    }
                  : env
              )
            };
          }
        );
      }
      triggerUndoable({
        message: tCommon('toasts.expenseDeleted', { label: targetTx.label }),
        onUndo: () => {
          queryClient.setQueryData<TransactionItem[]>(queryKey, previousTransactions);
          for (const [key, data] of previousPeriodEntries) {
            queryClient.setQueryData(key, data);
          }
        },
        onCommit: () => {
          deleteTransactionMutation.mutate({ periodId, transactionId });
        }
      });
      return;
    }

    await deleteTransactionMutation.mutateAsync({
      periodId,
      transactionId
    });
  };

  const handleSaveEnvelope = async (payload: CreateEnvelopePayload) => {
    const targetPeriodId = await resolvePeriodId();

    if (editorItem) {
      await updateEnvelopeMutation.mutateAsync({
        periodId: targetPeriodId,
        envelopeId: editorItem.id,
        payload
      });
      return;
    }

    await createEnvelopeMutation.mutateAsync({
      periodId: targetPeriodId,
      payload
    });
  };

  const handleDeleteById = async (envelopeId: string) => {
    if (!activePeriod) return;
    await deleteEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      envelopeId
    });
  };

  const handleTogglePaid = (item: EnvelopeItem) => {
    if (!activePeriod) return;
    const periodId = activePeriod.id;
    const previousPaid = Boolean(item.isPaid);
    const nextPaid = !previousPaid;
    updateEnvelopeMutation.mutate({
      periodId,
      envelopeId: item.id,
      payload: { isPaid: nextPaid }
    });
    triggerUndoable({
      message: nextPaid
        ? tCommon('toasts.markedPaid', { name: item.name })
        : tCommon('toasts.markedUpcoming', { name: item.name }),
      onUndo: () => {
        updateEnvelopeMutation.mutate({
          periodId,
          envelopeId: item.id,
          payload: { isPaid: previousPaid }
        });
      }
    });
  };

  const handleReorder = (orderedIds: string[]) => {
    if (!activePeriod) return;
    reorderMutation.mutate({
      periodId: activePeriod.id,
      orderedIds
    });
  };

  const handleAutoBalanceToEnvelope = async (envelope: EnvelopeItem, amount: number) => {
    if (!activePeriod || Math.abs(amount) < 0.01) return;
    const nextAllocatedAmount = Math.max(
      0,
      Math.round((envelope.allocatedAmount + amount) * 100) / 100
    );
    await updateEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      envelopeId: envelope.id,
      payload: { allocatedAmount: nextAllocatedAmount }
    });
  };

  const handleAutoBalanceToGoal = async (goal: SavingsGoalItem, amount: number) => {
    if (!activePeriod || amount <= 0) return;
    const roundedAmount = Math.round(amount * 100) / 100;
    await createEnvelopeMutation.mutateAsync({
      periodId: activePeriod.id,
      payload: {
        pillar: 'savings',
        linkedGoalId: goal.id,
        name: `Équilibrage ${goal.name}`.slice(0, 80),
        icon: goal.icon,
        color: goal.color,
        allocatedAmount: roundedAmount,
        date: new Date(`${defaultEntryDate}T12:00:00.000Z`).toISOString(),
        isRecurring: false,
        isPaid: true,
        memberId: activeBudget?.type === 'shared' ? currentUserId : undefined
      }
    });
  };

  return {
    isMutating,
    handleSaveGoal,
    handleDeleteGoal,
    handleSaveWithdrawal,
    handleDeleteWithdrawal,
    handleSaveContribution,
    handleSaveExpense,
    handleDeleteExpense,
    handleSaveEnvelope,
    handleDeleteById,
    handleTogglePaid,
    handleReorder,
    handleAutoBalanceToEnvelope,
    handleAutoBalanceToGoal
  };
}
