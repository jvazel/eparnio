import { Suspense } from 'react';
import { ActionToast } from '../../components/ui/ActionToast';
import {
  SavingsModalsHost,
  type SavingsModalsHostProps
} from './SavingsModalsHost';
import {
  TransactionModalsHost,
  type TransactionModalsHostProps
} from './TransactionModalsHost';
import {
  WorkspaceModalsHost,
  type WorkspaceModalsHostProps
} from './WorkspaceModalsHost';

export interface AppModalsHostProps {
  transactions: TransactionModalsHostProps;
  savings: SavingsModalsHostProps;
  workspace: WorkspaceModalsHostProps;
  toast: {
    message: string | null;
    actionLabel?: string;
    onAction?: () => void;
    durationMs?: number;
    onDismiss: () => void;
  };
}

/**
 * Hôte central des modales et tiroirs de l'application, découpé par domaine
 * (Transactions, Épargne, Espace de travail) pour alléger App.tsx.
 */
export function AppModalsHost({
  transactions,
  savings,
  workspace,
  toast
}: AppModalsHostProps) {
  return (
    <Suspense fallback={null}>
      <TransactionModalsHost {...transactions} />
      <SavingsModalsHost {...savings} />
      <WorkspaceModalsHost {...workspace} />
      <ActionToast
        message={toast.message}
        actionLabel={toast.actionLabel}
        onAction={toast.onAction}
        durationMs={toast.durationMs}
        onDismiss={toast.onDismiss}
      />
    </Suspense>
  );
}
