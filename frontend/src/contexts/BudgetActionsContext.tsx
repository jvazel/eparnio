import { createContext, useContext, type ReactNode } from 'react';
import type { useAppExportHandlers } from '../hooks/useAppExportHandlers';
import type { useAppModals } from '../hooks/useAppModals';
import type { useBudgetActions } from '../hooks/useBudgetActions';
import type { useBudgetMutations } from '../hooks/useBudgetMutations';
import type { EnvelopeItem } from '../types/budget.types';

export interface BudgetActionsContextValue {
  actions: ReturnType<typeof useBudgetActions>;
  mutations: ReturnType<typeof useBudgetMutations>;
  modals: ReturnType<typeof useAppModals>;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  showToastMessage: (message: string) => void;
  onCoverOverspend: (envelope: EnvelopeItem) => void;
}

const BudgetActionsContext = createContext<BudgetActionsContextValue | null>(null);

export interface BudgetActionsProviderProps {
  value: BudgetActionsContextValue;
  children: ReactNode;
}

/**
 * Fournit les actions, mutations et contrôleurs de modales globaux sans prop-drilling depuis `App.tsx`.
 */
export function BudgetActionsProvider({ value, children }: BudgetActionsProviderProps) {
  return <BudgetActionsContext.Provider value={value}>{children}</BudgetActionsContext.Provider>;
}

export function useOptionalBudgetActionsContext(): BudgetActionsContextValue | null {
  return useContext(BudgetActionsContext);
}

export function useBudgetActionsContext(): BudgetActionsContextValue {
  const ctx = useContext(BudgetActionsContext);
  if (!ctx) {
    throw new Error('useBudgetActionsContext must be used inside BudgetActionsProvider');
  }
  return ctx;
}
