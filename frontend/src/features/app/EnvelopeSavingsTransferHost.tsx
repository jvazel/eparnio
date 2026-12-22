import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import { useTranslation } from '../../i18n';
import { transferEnvelopeSavings } from '../../services/envelopeSavingsTransfer.service';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';

const EnvelopeSavingsTransferSheet = lazy(() =>
  import('../budget/EnvelopeSavingsTransferSheet').then((m) => ({
    default: m.EnvelopeSavingsTransferSheet
  }))
);

export interface EnvelopeSavingsTransferHostProps {
  isOpen: boolean;
  direction: 'envelope_to_savings' | 'savings_to_envelope';
  envelopeId?: string | null;
  amount?: number | null;
  activePeriod: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  onClose: () => void;
  showToastMessage: (message: string) => void;
}

/**
 * Hôte lazy du tiroir de transfert Enveloppe ↔ Épargne avec invalidation des caches.
 */
export function EnvelopeSavingsTransferHost({
  isOpen,
  direction,
  envelopeId,
  amount,
  activePeriod,
  envelopes,
  goals,
  onClose,
  showToastMessage
}: EnvelopeSavingsTransferHostProps) {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  return (
    <Suspense fallback={null}>
      <EnvelopeSavingsTransferSheet
        isOpen={isOpen}
        onClose={onClose}
        envelopes={envelopes}
        goals={goals}
        initialDirection={direction}
        initialEnvelopeId={envelopeId}
        initialAmount={amount}
        isSubmitting={isSubmitting}
        onSubmit={async (payload) => {
          if (!activePeriod) return;
          setIsSubmitting(true);
          try {
            await transferEnvelopeSavings(activePeriod.id, payload);
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['period'] }),
              queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
              queryClient.invalidateQueries({ queryKey: ['goals'] }),
              queryClient.invalidateQueries({ queryKey: ['analytics'] }),
              queryClient.invalidateQueries({ queryKey: ['net-worth'] })
            ]);
            onClose();
            showToastMessage(tCommon('envelopeSavingsTransfer.successToast'));
          } catch {
            showToastMessage(tCommon('genericError'));
          } finally {
            setIsSubmitting(false);
          }
        }}
      />
    </Suspense>
  );
}
