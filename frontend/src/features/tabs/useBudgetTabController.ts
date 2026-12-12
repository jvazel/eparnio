import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { updateMe } from '../../services/auth.service';
import { updateBudget } from '../../services/budget.service';
import { updateEnvelope } from '../../services/envelope.service';
import { useAuthStore } from '../../store/useAuthStore';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  DashboardLayout,
  EnvelopeItem
} from '../../types/budget.types';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  hasRecommendedBudgetRitual,
  loadProgressiveDisclosureState,
  selectContextualNudge,
  selectTopBudgetBanner,
  type ContextualNudgeId
} from '../../utils/progressiveDisclosure';
import { DASHBOARD_PRESETS, resolveDashboardLayout } from '../analytics/dashboardWidgets';

export interface UseBudgetTabControllerParams {
  budgetSubView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  budgetViewMode: 'essential' | 'advanced';
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  quickTemplatesCount: number;
  trendsCount: number;
  anomaliesCount: number;
  daysRemaining: number;
  hasOnDismissAnomaly: boolean;
  onOpenMonthClosing?: () => void;
  onOpenQuickAdd?: () => void;
}

export function useBudgetTabController({
  budgetSubView,
  onChangeSubView,
  budgetViewMode,
  activeBudget,
  activePeriod,
  summary,
  envelopes,
  variableEnvelopes,
  quickTemplatesCount,
  trendsCount,
  anomaliesCount,
  daysRemaining,
  hasOnDismissAnomaly,
  onOpenMonthClosing,
  onOpenQuickAdd
}: UseBudgetTabControllerParams) {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [isDashboardConfigOpen, setIsDashboardConfigOpen] = useState(false);
  const [isMonthComparatorOpen, setIsMonthComparatorOpen] = useState(false);
  const [isToolsSheetOpen, setIsToolsSheetOpen] = useState(false);
  const [disclosureState, setDisclosureState] = useState(() => loadProgressiveDisclosureState());

  const dashboardLayout = user?.preferences?.dashboardLayout;
  const resolvedLayout = useMemo(
    () => resolveDashboardLayout(dashboardLayout, budgetViewMode),
    [dashboardLayout, budgetViewMode]
  );

  const visibleSubViews = useMemo<BudgetSubViewId[]>(
    () =>
      (['aujourdhui', 'synthese', 'calendrier'] as BudgetSubViewId[]).filter(
        (sub) =>
          sub === 'aujourdhui' ||
          sub === 'synthese' ||
          !resolvedLayout.hiddenSubViews.includes(sub as 'calendrier' | 'patrimoine')
      ),
    [resolvedLayout.hiddenSubViews]
  );

  const fixedCharges = useMemo(
    () => envelopes.filter((item) => item.pillar === 'fixed_charge'),
    [envelopes]
  );

  const effectiveBudgetSubView = visibleSubViews.includes(budgetSubView)
    ? budgetSubView
    : 'synthese';

  useEffect(() => {
    if (effectiveBudgetSubView !== budgetSubView) {
      onChangeSubView('synthese');
    }
  }, [effectiveBudgetSubView, budgetSubView, onChangeSubView]);

  const updateDashboardLayoutMutation = useMutation({
    mutationFn: async (input: {
      layout: DashboardLayout | null;
      budgetViewMode?: 'essential' | 'advanced';
    }) => {
      const updatedUser = await updateMe({
        dashboardLayout: input.layout,
        ...(input.budgetViewMode ? { budgetViewMode: input.budgetViewMode } : {})
      });
      updateUser(updatedUser);
    }
  });

  const updateAllocationTargetMutation = useMutation({
    mutationFn: async (target: AllocationTarget) => {
      if (!activeBudget) return;
      await updateBudget(activeBudget.id, { allocationTarget: target });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const applyRecalibrationMutation = useMutation({
    mutationFn: async ({
      envelopeId,
      suggestedAllocated
    }: {
      envelopeId: string;
      suggestedAllocated: number;
    }) => {
      if (!activePeriod) return;
      await updateEnvelope(activePeriod.id, envelopeId, { allocatedAmount: suggestedAllocated });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const showMilestones = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('habit_milestones')
    : budgetViewMode === 'advanced';
  const showReimbursements = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('reimbursements')
    : budgetViewMode === 'advanced';

  const gettingStartedChecklist = useMemo(
    () => computeGettingStartedChecklist({ envelopes, variableEnvelopes, summary }),
    [envelopes, variableEnvelopes, summary]
  );

  const activeNudge = useMemo(
    () =>
      gettingStartedChecklist.isComplete || disclosureState.checklistDismissed
        ? selectContextualNudge({
            trendsCount,
            remainingDays: daysRemaining,
            isPeriodClosed: Boolean(activePeriod?.closedAt),
            totalVariableSpent: summary.spentVariables,
            hasQuickTemplates: quickTemplatesCount > 0,
            budgetViewMode,
            dismissedIds: disclosureState.dismissedNudges
          })
        : null,
    [
      gettingStartedChecklist.isComplete,
      disclosureState.checklistDismissed,
      disclosureState.dismissedNudges,
      trendsCount,
      daysRemaining,
      activePeriod?.closedAt,
      summary.spentVariables,
      quickTemplatesCount,
      budgetViewMode
    ]
  );

  const showGettingStarted =
    !disclosureState.checklistDismissed && !gettingStartedChecklist.isComplete;

  const topBanner = useMemo(
    () =>
      selectTopBudgetBanner({
        isPeriodClosed: Boolean(activePeriod?.closedAt),
        showGettingStarted,
        hasAnomalies: anomaliesCount > 0 && hasOnDismissAnomaly,
        activeNudge
      }),
    [activePeriod?.closedAt, showGettingStarted, anomaliesCount, hasOnDismissAnomaly, activeNudge]
  );

  const hasRecommendedRitual = hasRecommendedBudgetRitual({
    isPeriodClosed: Boolean(activePeriod?.closedAt),
    daysRemaining,
    periodMonth: activePeriod?.month
  });

  const handleNudgeAction = async (nudgeId: ContextualNudgeId) => {
    setDisclosureState(dismissNudge(nudgeId));
    if (nudgeId === 'month_closing') {
      onOpenMonthClosing?.();
    } else if (nudgeId === 'pilotage_preset') {
      await updateDashboardLayoutMutation.mutateAsync({
        layout: DASHBOARD_PRESETS.pilotage.layout,
        budgetViewMode: 'advanced'
      });
    } else if (nudgeId === 'quick_templates') {
      onOpenQuickAdd?.();
    }
  };

  const handleSavePinnedEnvelopes = async (names: string[]) => {
    const updatedUser = await updateMe({ pinnedEnvelopeNames: names });
    updateUser(updatedUser);
  };

  return {
    pinnedEnvelopeNames: user?.preferences?.pinnedEnvelopeNames,
    dashboardLayout,
    resolvedLayout,
    visibleSubViews,
    fixedCharges,
    effectiveBudgetSubView,
    showMilestones,
    showReimbursements,
    gettingStartedChecklist,
    activeNudge,
    topBanner,
    hasRecommendedRitual,
    isDashboardConfigOpen,
    setIsDashboardConfigOpen,
    isMonthComparatorOpen,
    setIsMonthComparatorOpen,
    isToolsSheetOpen,
    setIsToolsSheetOpen,
    isSavingLayout: updateDashboardLayoutMutation.isPending,
    isSavingAllocationTarget: updateAllocationTargetMutation.isPending,
    onDismissChecklist: () => setDisclosureState(dismissChecklist()),
    onDismissNudge: (id: ContextualNudgeId) => setDisclosureState(dismissNudge(id)),
    handleNudgeAction,
    handleSavePinnedEnvelopes,
    saveDashboardLayout: (input: {
      layout: DashboardLayout | null;
      budgetViewMode?: 'essential' | 'advanced';
    }) => updateDashboardLayoutMutation.mutateAsync(input),
    updateAllocationTarget: (target: AllocationTarget) =>
      updateAllocationTargetMutation.mutateAsync(target),
    applyRecalibration: (envelopeId: string, suggestedAllocated: number) =>
      applyRecalibrationMutation.mutateAsync({ envelopeId, suggestedAllocated })
  };
}
