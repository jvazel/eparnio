import { useQueryClient } from '@tanstack/react-query';
import type { ComponentProps } from 'react';
import type { TabId } from '../components/layout/BottomNav';
import type { AppModalsHost } from '../features/app/AppModalsHost';
import type { QuickPaletteAction } from '../features/budget/search/quickActions';
import type { SavingsSubViewId } from '../features/tabs/SavingsTab';
import { useTranslation } from '../i18n';
import { buildClientPeriodAnalytics } from '../services/analytics.service';
import { generateBudgetInvite } from '../services/budget.service';
import type { GlobalSearchItem } from '../services/search.service';
import type { BudgetSubViewId, EnvelopeItem, UserProfile } from '../types/budget.types';
import type { useAppActivityFeed } from './useAppActivityFeed';
import type { useAppExportHandlers } from './useAppExportHandlers';
import type { useAppModals } from './useAppModals';
import type { useBudgetActions } from './useBudgetActions';
import type { useBudgetMutations } from './useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from './useBudgetQueries';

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

  const {
    budgets,
    activeBudget,
    activePeriod,
    referenceYear,
    referenceMonth,
    summary,
    envelopes,
    variableEnvelopes,
    selectedEnvelope,
    goals,
    suggestionsQuery,
    anomaliesQuery,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

  const currentUserId = user?.id ?? '';

  const settingsTargetAnalytics =
    activeBudget && user && modals.settingsState.budget?.id === activeBudget.id
      ? (analyticsQuery.data?.analytics ??
        buildClientPeriodAnalytics(
          activePeriod ?? {
            id: 'period-fallback',
            budgetId: activeBudget.id,
            year: referenceYear,
            month: referenceMonth,
            label: periodLabel,
            startDate: new Date(Date.UTC(referenceYear, referenceMonth - 1, 1)).toISOString(),
            endDate: new Date(Date.UTC(referenceYear, referenceMonth, 0, 23, 59, 59, 999)).toISOString(),
            summary: EMPTY_SUMMARY
          },
          envelopes,
          activeBudget,
          user
        ))
      : null;

  const calculatorTargetAmount =
    Math.round(
      (summary.plannedFixedCharges + summary.plannedEnvelopes + summary.plannedSavings + Number.EPSILON) *
        100
    ) / 100;

  const handleGenerateInvite = async (budgetId: string): Promise<string | null> => {
    const response = await generateBudgetInvite(budgetId);
    await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    return response.inviteCode;
  };

  return {
    transactions: {
      activeBudget,
      activePeriod,
      currentUserId,
      budgetViewMode: user?.preferences?.budgetViewMode ?? 'essential',
      defaultEntryDate,
      remainingToAllocate: summary.remainingToAllocate,
      envelopes,
      variableEnvelopes,
      selectedEnvelope,
      suggestions: suggestionsQuery.data ?? [],
      anomalyThresholds: anomaliesQuery.data?.envelopeThresholds ?? {},
      isMutating: actions.isMutating,
      editorState: modals.editorState,
      onCloseEditor: () => modals.setEditorState((previous) => ({ ...previous, isOpen: false })),
      onSaveEnvelope: actions.handleSaveEnvelope,
      onDeleteEnvelopeById: actions.handleDeleteById,
      expenseEditorState: modals.expenseEditorState,
      onCloseExpenseEditor: () => modals.setExpenseEditorState({ isOpen: false, transaction: null }),
      onSaveExpense: actions.handleSaveExpense,
      onDeleteExpense: actions.handleDeleteExpense,
      coverTargetEnvelope,
      onCloseCoverOverspend: () => setCoverTargetEnvelope(null),
      isCsvImportOpen: modals.isCsvImportOpen,
      onCloseCsvImport: () => modals.setIsCsvImportOpen(false),
      isQuickAddExpenseOpen: modals.isQuickAddExpenseOpen,
      quickAddPrefill: modals.quickAddPrefill,
      onCloseQuickAddExpense: () => {
        modals.setIsQuickAddExpenseOpen(false);
        modals.setQuickAddPrefill(null);
      },
      selectedTag: modals.selectedTag,
      onCloseTagDetail: () => modals.setSelectedTag(null),
      isSearchOpen: modals.isSearchOpen,
      onCloseSearch: () => modals.setIsSearchOpen(false),
      searchQuickActions: [
        {
          id: 'add-expense',
          title: tBudgetTools('paletteAddExpenseTitle'),
          description: tBudgetTools('paletteAddExpenseDesc'),
          keywords: ['depense', 'expense', 'ajouter', 'add', 'achat', 'nouvelle'],
          category: 'action',
          icon: 'plus',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt && variableEnvelopes.length > 0),
          onRun: () => modals.setIsQuickAddExpenseOpen(true)
        },
        {
          id: 'add-income',
          title: tBudgetTools('paletteAddIncomeTitle'),
          description: tBudgetTools('paletteAddIncomeDesc'),
          keywords: ['revenu', 'income', 'salaire', 'salary', 'prime', 'apport', 'ajouter', 'add'],
          category: 'action',
          icon: 'wallet',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt),
          onRun: () => modals.setEditorState({ isOpen: true, pillar: 'income', item: null })
        },
        {
          id: 'add-envelope',
          title: tBudgetTools('paletteAddEnvelopeTitle'),
          description: tBudgetTools('paletteAddEnvelopeDesc'),
          keywords: ['enveloppe', 'envelope', 'categorie', 'category', 'budget', 'ajouter', 'add'],
          category: 'action',
          icon: 'pie-chart',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt),
          onRun: () =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null })
        },
        {
          id: 'add-fixed-charge',
          title: tBudgetTools('paletteAddFixedChargeTitle'),
          description: tBudgetTools('paletteAddFixedChargeDesc'),
          keywords: ['fixe', 'charge', 'loyer', 'abonnement', 'credit', 'mensualite', 'fixed', 'rent', 'bill'],
          category: 'action',
          icon: 'credit-card',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt),
          onRun: () => modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null })
        },
        {
          id: 'add-goal',
          title: tBudgetTools('paletteAddGoalTitle'),
          description: tBudgetTools('paletteAddGoalDesc'),
          keywords: ['epargne', 'objectif', 'projet', 'cagnotte', 'savings', 'goal', 'vacances'],
          category: 'action',
          icon: 'piggy-bank',
          isAvailable: Boolean(activeBudget),
          onRun: () => modals.setGoalFormState({ isOpen: true, goal: null })
        },
        {
          id: 'what-if',
          title: tBudgetTools('paletteWhatIfTitle'),
          description: tBudgetTools('paletteWhatIfDesc'),
          keywords: ['simulateur', 'simu', 'what-if', 'what if', 'projection', 'scenario'],
          category: 'tool',
          icon: 'sparkles',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            setActiveTab('budget');
            modals.setIsWhatIfOpen(true);
          }
        },
        {
          id: 'export-pdf',
          title: tBudgetTools('paletteExportPdfTitle'),
          description: tBudgetTools('paletteExportPdfDesc'),
          keywords: ['pdf', 'export', 'exporter', 'rapport', 'bilan', 'imprimer'],
          category: 'export',
          icon: 'file-text',
          isAvailable: Boolean(activePeriod),
          onRun: () => {
            void exportHandlers.onExportPdf?.();
          }
        },
        {
          id: 'month-closing',
          title: tBudgetTools('paletteMonthClosingTitle'),
          description: tBudgetTools('paletteMonthClosingDesc'),
          keywords: ['cloturer', 'cloture', 'close', 'fin de mois', 'report', 'rollover'],
          category: 'tool',
          icon: 'lock',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt),
          onRun: () => modals.setIsClosingWizardOpen(true)
        },
        {
          id: 'export-csv',
          title: tBudgetTools('paletteExportCsvTitle'),
          description: tBudgetTools('paletteExportCsvDesc'),
          keywords: ['csv', 'excel', 'export', 'exporter', 'tableur'],
          category: 'export',
          icon: 'download',
          isAvailable: Boolean(activePeriod),
          onRun: () => {
            void exportHandlers.onExportCsv?.();
          }
        },
        {
          id: 'import-csv',
          title: tBudgetTools('paletteImportCsvTitle'),
          description: tBudgetTools('paletteImportCsvDesc'),
          keywords: ['import', 'importer', 'csv', 'banque', 'releve', 'bank'],
          category: 'tool',
          icon: 'upload',
          isAvailable: Boolean(activePeriod && !activePeriod.closedAt),
          onRun: () => modals.setIsCsvImportOpen(true)
        },
        {
          id: 'calculator',
          title: tBudgetTools('paletteCalculatorTitle'),
          description: tBudgetTools('paletteCalculatorDesc'),
          keywords: ['50/50', 'prorata', 'calculateur', 'partage', 'couple', 'split', 'calculator'],
          category: 'tool',
          icon: 'users',
          isAvailable: activeBudget?.type === 'shared',
          onRun: () => {
            if (activeBudget) {
              modals.setCalculatorBudget(activeBudget);
            }
          }
        },
        {
          id: 'wrapped',
          title: tBudgetTools('paletteWrappedTitle'),
          description: tBudgetTools('paletteWrappedDesc'),
          keywords: ['wrapped', 'retrospective', 'annee', 'year', 'bilan annuel'],
          category: 'tool',
          icon: 'award',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            setActiveTab('budget');
            modals.setIsWrappedOpen(true);
          }
        },
        {
          id: 'nav-calendar',
          title: tBudgetTools('paletteNavCalendarTitle'),
          description: tBudgetTools('paletteNavCalendarDesc'),
          keywords: ['calendrier', 'calendar', 'echeances', 'agenda'],
          category: 'navigation',
          icon: 'calendar',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            setActiveTab('budget');
            setBudgetSubView('calendrier');
          }
        },
        {
          id: 'nav-patrimoine',
          title: tBudgetTools('paletteNavPatrimoineTitle'),
          description: tBudgetTools('paletteNavPatrimoineDesc'),
          keywords: ['patrimoine', 'net worth', 'comptes', 'actifs', 'epargne'],
          category: 'navigation',
          icon: 'wallet',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            setActiveTab('epargne');
            setSavingsSubView?.('patrimoine');
          }
        },
        {
          id: 'toggle-privacy',
          title: tBudgetTools('paletteTogglePrivacyTitle'),
          description: tBudgetTools('paletteTogglePrivacyDesc'),
          keywords: ['discret', 'masquer', 'cacher', 'montants', 'privacy', 'hide', 'confidentialite'],
          category: 'action',
          icon: 'eye-off',
          isAvailable: true,
          onRun: () => togglePrivacyMode()
        },
        {
          id: 'switch-budget',
          title: tBudgetTools('paletteSwitchBudgetTitle'),
          description: tBudgetTools('paletteSwitchBudgetDesc'),
          keywords: ['espace', 'changer', 'switch', 'budget', 'perso', 'commun', 'partage'],
          category: 'navigation',
          icon: 'layers',
          isAvailable: true,
          onRun: () => modals.setIsSwitcherOpen(true)
        },
        {
          id: 'share-budget',
          title: tBudgetTools('paletteShareBudgetTitle'),
          description: tBudgetTools('paletteShareBudgetDesc'),
          keywords: ['partager', 'inviter', 'qr', 'lien', 'membres', 'share', 'invite', 'couple'],
          category: 'tool',
          icon: 'share',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            if (activeBudget) {
              modals.setSettingsState({ isOpen: true, mode: 'edit', budget: activeBudget });
            }
          }
        },
        {
          id: 'activity-feed',
          title: tBudgetTools('paletteActivityFeedTitle'),
          description: tBudgetTools('paletteActivityFeedDesc'),
          keywords: ['activite', 'historique', 'notifications', 'activity', 'feed', 'commun'],
          category: 'navigation',
          icon: 'bell',
          isAvailable: activity.isSharedBudgetActive,
          onRun: () => activity.handleOpenActivity()
        },
        {
          id: 'export-annual-pdf',
          title: tBudgetTools('paletteExportAnnualPdfTitle'),
          description: tBudgetTools('paletteExportAnnualPdfDesc'),
          keywords: ['annuel', 'pdf', 'export', 'bilan annuel', 'annual', 'year', 'rapport'],
          category: 'export',
          icon: 'file-text',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            void exportHandlers.onExportAnnualPdf?.();
          }
        },
        {
          id: 'export-json',
          title: tBudgetTools('paletteExportJsonTitle'),
          description: tBudgetTools('paletteExportJsonDesc'),
          keywords: ['json', 'sauvegarde', 'backup', 'export', 'donnees'],
          category: 'export',
          icon: 'download',
          isAvailable: Boolean(activeBudget),
          onRun: () => {
            void exportHandlers.onExportJson?.();
          }
        },
        {
          id: 'open-profile',
          title: tBudgetTools('paletteOpenProfileTitle'),
          description: tBudgetTools('paletteOpenProfileDesc'),
          keywords: ['profil', 'preferences', 'parametres', 'theme', 'langue', 'securite', 'profile', 'settings'],
          category: 'navigation',
          icon: 'user',
          isAvailable: true,
          onRun: () => modals.setIsProfileOpen(true)
        }
      ] satisfies QuickPaletteAction[],
      onSelectSearchResult: (item: GlobalSearchItem) => {
        setReferenceDate(new Date(item.year, item.month - 1, 1));
        if (item.kind === 'income') {
          modals.setSelectedEnvelopeId(null);
          setActiveTab('revenus');
        } else if (item.kind === 'fixed_charge') {
          modals.setSelectedEnvelopeId(null);
          setActiveTab('depenses');
        } else {
          setActiveTab('enveloppes');
          modals.setSelectedEnvelopeId(item.envelopeId);
        }
      },
      showToastMessage
    },
    savings: {
      activeBudget,
      currentUserId,
      defaultEntryDate,
      remainingToAllocate: summary.remainingToAllocate,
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
    },
    workspace: {
      budgets,
      activeBudget,
      activeBudgetId,
      activePeriod,
      envelopes,
      goals,
      currentUserId,
      budgetViewMode: user?.preferences?.budgetViewMode ?? 'essential',
      isPrivacyMode,
      onTogglePrivacyMode: togglePrivacyMode,
      isPlaceholderAddOpen: modals.isPlaceholderAddOpen,
      placeholderTitle,
      onClosePlaceholderAdd: () => modals.setIsPlaceholderAddOpen(false),
      isProfileOpen: modals.isProfileOpen,
      onCloseProfile: () => modals.setIsProfileOpen(false),
      isWeeklyDigestOpen: modals.isWeeklyDigestOpen,
      weeklyDigest: weeklyHabitQuery.data?.digest ?? null,
      onCloseWeeklyDigest: () => modals.setIsWeeklyDigestOpen(false),
      onSelectEnvelopeFromDigest: (envelopeId) => {
        setActiveTab('enveloppes');
        modals.setSelectedEnvelopeId(envelopeId);
      },
      isActivityOpen: activity.isActivityOpen,
      activityItems: activity.combinedActivityItems,
      isLoadingActivity: activity.activityQuery.isLoading,
      hasMoreActivity: activity.effectiveActivityHasMore,
      isLoadingMoreActivity: activity.isLoadingMoreActivity,
      onCloseActivity: () => activity.setIsActivityOpen(false),
      onLoadMoreActivity: () => void activity.handleLoadMoreActivity(),
      isSwitcherOpen: modals.isSwitcherOpen,
      onCloseSwitcher: () => modals.setIsSwitcherOpen(false),
      onSelectBudget: (id) => {
        modals.setSelectedEnvelopeId(null);
        modals.setGoalFormState({ isOpen: false, goal: null });
        modals.setContributionState({ isOpen: false, goal: null, envelope: null });
        modals.setWithdrawalState({ isOpen: false, goal: null, withdrawal: null });
        setActiveBudgetId(id);
      },
      onOpenBudgetSettings: (targetBudget) => {
        modals.setIsSwitcherOpen(false);
        modals.setSettingsState({ isOpen: true, mode: 'edit', budget: targetBudget });
      },
      onCreateNewBudget: () => {
        modals.setIsSwitcherOpen(false);
        modals.setSettingsState({ isOpen: true, mode: 'create', budget: null });
      },
      onJoinBudgetFromSwitcher: () => {
        modals.setIsSwitcherOpen(false);
        modals.setJoinInitialCode('');
        modals.setIsJoinOpen(true);
      },
      onGenerateInvite: handleGenerateInvite,
      settingsState: modals.settingsState,
      settingsTargetAnalytics,
      onCloseSettings: () => modals.setSettingsState((prev) => ({ ...prev, isOpen: false })),
      onBudgetCreated: (created) => setActiveBudgetId(created.id),
      onBudgetDeleted: (deletedId) => {
        if (activeBudgetId === deletedId) {
          const next = budgets.find((item) => item.id !== deletedId);
          setActiveBudgetId(next?.id ?? null);
        }
      },
      onOpenCalculator: (targetBudget) => modals.setCalculatorBudget(targetBudget),
      isJoinOpen: modals.isJoinOpen,
      joinInitialCode: modals.joinInitialCode,
      onCloseJoinSheet: handleCloseJoinSheet,
      onJoinedBudget: (joinedBudget) => {
        modals.setSelectedEnvelopeId(null);
        modals.setGoalFormState({ isOpen: false, goal: null });
        modals.setContributionState({ isOpen: false, goal: null, envelope: null });
        setActiveBudgetId(joinedBudget.id);
      },
      calculatorBudget: modals.calculatorBudget,
      calculatorTargetAmount,
      onCloseCalculator: () => modals.setCalculatorBudget(null),
      isClosingWizardOpen: modals.isClosingWizardOpen,
      isClosingSubmitting: mutations.closePeriodMutation.isPending,
      onCloseClosingWizard: () => modals.setIsClosingWizardOpen(false),
      onConfirmClosePeriod: async (payload) => {
        if (!activeBudget || !activePeriod) return;
        await mutations.closePeriodMutation.mutateAsync({
          budgetId: activeBudget.id,
          periodId: activePeriod.id,
          payload
        });
      },
      showToastMessage
    },
    toast: {
      message: actionToast?.message ?? null,
      actionLabel: actionToast?.actionLabel,
      onAction: actionToast?.hasAction ? handleToastUndo : undefined,
      durationMs: actionToast?.durationMs,
      onDismiss: dismissToast
    }
  };
}
