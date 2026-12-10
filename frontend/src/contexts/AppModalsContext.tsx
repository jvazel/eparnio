import { createContext, useContext, useState, type ReactNode } from 'react';
import { useAppModals } from '../hooks/useAppModals';
import type { EnvelopeSavingsTransferDirection } from '../services/envelopeSavingsTransfer.service';
import type { EnvelopeItem } from '../types/budget.types';

export interface TransferSheetState {
  isOpen: boolean;
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string | null;
  amount: number | null;
}

export interface AppModalsContextValue {
  modals: ReturnType<typeof useAppModals>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  transferSheetState: TransferSheetState;
  openTransferSheet: (params: {
    direction: EnvelopeSavingsTransferDirection;
    envelopeId: string | null;
    amount?: number | null;
  }) => void;
  closeTransferSheet: () => void;
}

const AppModalsContext = createContext<AppModalsContextValue | null>(null);

/**
 * Contexte léger centralisant l'état des modales/tiroirs globaux (évite le prop-drilling depuis App.tsx).
 */
export function AppModalsProvider({ children }: { children: ReactNode }) {
  const modals = useAppModals();
  const [coverTargetEnvelope, setCoverTargetEnvelope] = useState<EnvelopeItem | null>(null);
  const [transferSheetState, setTransferSheetState] = useState<TransferSheetState>({
    isOpen: false,
    direction: 'envelope_to_savings',
    envelopeId: null,
    amount: null
  });

  const openTransferSheet: AppModalsContextValue['openTransferSheet'] = ({
    direction,
    envelopeId,
    amount = null
  }) => {
    setTransferSheetState({ isOpen: true, direction, envelopeId, amount });
  };

  const closeTransferSheet = () => {
    setTransferSheetState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <AppModalsContext.Provider
      value={{
        modals,
        coverTargetEnvelope,
        setCoverTargetEnvelope,
        transferSheetState,
        openTransferSheet,
        closeTransferSheet
      }}
    >
      {children}
    </AppModalsContext.Provider>
  );
}

export function useAppModalsContext(): AppModalsContextValue {
  const ctx = useContext(AppModalsContext);
  if (!ctx) {
    throw new Error('useAppModalsContext must be used within AppModalsProvider');
  }
  return ctx;
}
