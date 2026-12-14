import { useQueryClient } from '@tanstack/react-query';
import type { ComponentProps } from 'react';
import type { TabId } from '../components/layout/BottomNav';
import type { AppModalsHost } from '../features/app/AppModalsHost';
import type { SavingsSubViewId } from '../features/tabs/SavingsTab';
import { useTranslation } from '../i18n';
import { generateBudgetInvite } from '../services/budget.service';
import type { BudgetSubViewId, EnvelopeItem, UserProfile } from '../types/budget.types';
import { buildSavingsModalsProps } from './modalsProps/buildSavingsModalsProps';
import { buildTransactionModalsProps } from './modalsProps/buildTransactionModalsProps';
import { buildWorkspaceModalsProps } from './modalsProps/buildWorkspaceModalsProps';
import type { useAppActivityFeed } from './useAppActivityFeed';
import type { useAppExportHandlers } from './useAppExportHandlers';
import type { useAppModals } from './useAppModals';
import type { useBudgetActions } from './useBudgetActions';
import type { useBudgetMutations } from './useBudgetMutations';
import type { useBudgetQueries } from './useBudgetQueries';

export interface UseAppModalsPropsParams {
  user: UserProfile | null;
  activeBudgetId: string | null;
  setActiveBudgetId: (id: string | null) => void;
  setActiveTab: (tab: TabId) => void;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  setReferenceDate: (date: Date) => void;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  periodLabel: string;
  defaultEntryDate: string;
  placeholderTitle: string;
  isPrivacyMode: boolean;
  togglePrivacyMode: () => void;
  modals: ReturnType<typeof useAppModals>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  mutations: ReturnType<typeof useBudgetMutations>;
  activity: ReturnType<typeof useAppActivityFeed>;
  handleCloseJoinSheet: () => void;
  showToastMessage: (message: string) => void;
  actionToast: {
    message: string;
    actionLabel?: string;
    hasAction?: boolean;
    durationMs?: number;
  } | null;
  handleToastUndo: () => void;
  dismissToast: () => void;
}

/**
 * Assemble les props typées de `AppModalsHost` (transactions, savings, workspace, toast)
 * pour éviter le câblage massif de 35+ variables dans `App.tsx`.
 */
export function useAppModalsProps({
  user,
  activeBudgetId,
  setActiveBudgetId,
  setActiveTab,
  setBudgetSubView,
  setSavingsSubView,
  setReferenceDate,
  exportHandlers,
  periodLabel,
  defaultEntryDate,
  placeholderTitle,
  isPrivacyMode,
  togglePrivacyMode,
  modals,
  coverTargetEnvelope,
  setCoverTargetEnvelope,
  queries,
  actions,
  mutations,
  activity,
  handleCloseJoinSheet,
  showToastMessage,
  actionToast,
  handleToastUndo,
  dismissToast
}: UseAppModalsPropsParams): ComponentProps<typeof AppModalsHost> {
  const queryClient = useQueryClient();
  const { t: tBudgetTools } = useTranslation('budgetToolsDomain');
  const currentUserId = user?.id ?? '';

  const handleGenerateInvite = async (budgetId: string): Promise<string | null> => {
    const response = await generateBudgetInvite(budgetId);
    await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    return response.inviteCode;
  };

  return {
    transactions: buildTransactionModalsProps({
      user,
      currentUserId,
      defaultEntryDate,
      tBudgetTools,
      queries,
      actions,
      modals,
      exportHandlers,
      activity,
      coverTargetEnvelope,
      setCoverTargetEnvelope,
      setActiveTab,
      setBudgetSubView,
      setSavingsSubView,
      setReferenceDate,
      togglePrivacyMode,
      showToastMessage
    }),
    savings: buildSavingsModalsProps({
      currentUserId,
      defaultEntryDate,
      queries,
      actions,
      modals
    }),
    workspace: buildWorkspaceModalsProps({
      user,
      currentUserId,
      activeBudgetId,
      setActiveBudgetId,
      setActiveTab,
      periodLabel,
      placeholderTitle,
      isPrivacyMode,
      togglePrivacyMode,
      queries,
      modals,
      mutations,
      activity,
      handleGenerateInvite,
      handleCloseJoinSheet,
      showToastMessage
    }),
    toast: {
      message: actionToast?.message ?? null,
      actionLabel: actionToast?.actionLabel,
      onAction: actionToast?.hasAction ? handleToastUndo : undefined,
      durationMs: actionToast?.durationMs,
      onDismiss: dismissToast
    }
  };
}
