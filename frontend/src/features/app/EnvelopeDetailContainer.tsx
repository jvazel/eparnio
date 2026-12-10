import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense } from 'react';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useTranslation } from '../../i18n';
import { transferEnvelopeBudget, type UpdateEnvelopePayload } from '../../services/envelope.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  TransactionItem
} from '../../types/budget.types';

const EnvelopeDetailPage = lazy(() =>
  import('../transactions/EnvelopeDetailPage').then((m) => ({
    default: m.EnvelopeDetailPage
  }))
);

export interface EnvelopeDetailContainerProps {
  selectedEnvelope: EnvelopeItem;
  variableEnvelopes: EnvelopeItem[];
  envelopeTransactions: TransactionItem[];
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  currentUserId: string;
  isLoadingTransactions: boolean;
  isMutating: boolean;
  onBack: () => void;
  onAddExpense: () => void;
  onEditExpense: (tx: TransactionItem) => void;
  onDeleteExpense: (transactionId: string) => Promise<void>;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onUpdateEnvelope: (params: {
    periodId: string;
    envelopeId: string;
    payload: UpdateEnvelopePayload;
  }) => Promise<unknown>;
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;
  onEnvelopeDeleted: () => void;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  showToastMessage: (message: string) => void;
}

/**
 * Container encapsulant la vue détail d'une enveloppe variable (transactions, rééquilibrage et dépassement).
 */
export function EnvelopeDetailContainer({
  selectedEnvelope,
  variableEnvelopes,
  envelopeTransactions,
  activeBudget,
  activePeriod,
  currentUserId,
  isLoadingTransactions,
  isMutating,
  onBack,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
  onEditEnvelope,
  onUpdateEnvelope,
  onDeleteEnvelopeById,
  onEnvelopeDeleted,
  onTransferToSavings,
  onCoverFromSavings,
  showToastMessage
}: EnvelopeDetailContainerProps) {
  const { t: tCommon } = useTranslation('common');
  const queryClient = useQueryClient();

  return (
    <Suspense fallback={<TabSkeleton />}>
      <EnvelopeDetailPage
        envelope={selectedEnvelope}
        allEnvelopes={variableEnvelopes}
        transactions={envelopeTransactions}
        members={activeBudget?.members ?? []}
        currentUserId={currentUserId}
        isSharedBudget={activeBudget?.type === 'shared'}
        isLoadingTransactions={isLoadingTransactions}
        isRebalancing={isMutating}
        isDeletingEnvelope={isMutating}
        onBack={onBack}
        onAddExpense={onAddExpense}
        onEditExpense={onEditExpense}
        onDeleteExpense={onDeleteExpense}
        onEditEnvelope={onEditEnvelope}
        onRebalanceEnvelope={async (sourceId, targetId, amount) => {
          const source = variableEnvelopes.find((item) => item.id === sourceId);
          const target = variableEnvelopes.find((item) => item.id === targetId);
          if (!source || !target || !activePeriod) return;
          await onUpdateEnvelope({
            periodId: activePeriod.id,
            envelopeId: source.id,
            payload: { allocatedAmount: Number((source.allocatedAmount - amount).toFixed(2)) }
          });
          await onUpdateEnvelope({
            periodId: activePeriod.id,
            envelopeId: target.id,
            payload: { allocatedAmount: Number((target.allocatedAmount + amount).toFixed(2)) }
          });
        }}
        onCoverOverspend={async (transfers) => {
          if (!activePeriod) return;
          const res = await transferEnvelopeBudget(activePeriod.id, {
            targetEnvelopeId: selectedEnvelope.id,
            transfers
          });
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['analytics'] })
          ]);
          showToastMessage(
            tCommon('toasts.overspendCovered', {
              amount: res.totalTransferred.toFixed(2).replace('.', ','),
              icon: selectedEnvelope.icon,
              name: selectedEnvelope.name
            })
          );
        }}
        onTransferToSavings={onTransferToSavings}
        onCoverFromSavings={onCoverFromSavings}
        onDeleteEnvelope={async (envelopeId) => {
          await onDeleteEnvelopeById(envelopeId);
          onEnvelopeDeleted();
        }}
      />
    </Suspense>
  );
}
