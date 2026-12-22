# Eparnio — Frontend Services, Hooks & Utils

> Export généré automatiquement pour NotebookLM — **88 fichiers**.

## Table des matières

- `frontend/src/hooks/__tests__/usePerfectZeroCelebration.test.tsx`
- `frontend/src/hooks/__tests__/useSavingsMilestone.test.tsx`
- `frontend/src/hooks/modalsProps/buildSavingsModalsProps.ts`
- `frontend/src/hooks/modalsProps/buildSearchQuickActions.ts`
- `frontend/src/hooks/modalsProps/buildTransactionModalsProps.ts`
- `frontend/src/hooks/modalsProps/buildWorkspaceModalsProps.ts`
- `frontend/src/hooks/mutations/useGoalMutations.ts`
- `frontend/src/hooks/useAndroidWidgetSync.ts`
- `frontend/src/hooks/useAppActivityFeed.ts`
- `frontend/src/hooks/useAppExportHandlers.ts`
- `frontend/src/hooks/useAppModals.ts`
- `frontend/src/hooks/useAppModalsProps.ts`
- `frontend/src/hooks/useAppThemeSync.ts`
- `frontend/src/hooks/useBudgetActions.ts`
- `frontend/src/hooks/useBudgetMutations.ts`
- `frontend/src/hooks/useBudgetQueries.ts`
- `frontend/src/hooks/useBudgetRealtimeSync.ts`
- `frontend/src/hooks/useDelayedUnmount.ts`
- `frontend/src/hooks/useGestureHint.ts`
- `frontend/src/hooks/useInviteDeepLink.ts`
- `frontend/src/hooks/useMicroCoach.ts`
- `frontend/src/hooks/useOfflineSync.ts`
- `frontend/src/hooks/usePerfectZeroCelebration.ts`
- `frontend/src/hooks/usePrivacyMode.ts`
- `frontend/src/hooks/usePullToRefresh.ts`
- `frontend/src/hooks/usePwaInstall.ts`
- `frontend/src/hooks/useQuickAddDeepLink.ts`
- `frontend/src/hooks/useReceiptScanner.ts`
- `frontend/src/hooks/useReminders.ts`
- `frontend/src/hooks/useSavingsMilestone.ts`
- `frontend/src/hooks/useSessionRestore.ts`
- `frontend/src/hooks/useSpeechRecognition.ts`
- `frontend/src/hooks/useTouchDragReorder.ts`
- `frontend/src/hooks/useUndoableAction.ts`
- `frontend/src/services/activity.service.ts`
- `frontend/src/services/analytics.service.ts`
- `frontend/src/services/api.ts`
- `frontend/src/services/auth.service.ts`
- `frontend/src/services/autoBalance.service.ts`
- `frontend/src/services/budget.service.ts`
- `frontend/src/services/budgetTemplate.service.ts`
- `frontend/src/services/calendar.service.ts`
- `frontend/src/services/envelope.service.ts`
- `frontend/src/services/envelopeSavingsTransfer.service.ts`
- `frontend/src/services/export.service.ts`
- `frontend/src/services/goal.service.ts`
- `frontend/src/services/netWorth.service.ts`
- `frontend/src/services/notification.service.ts`
- `frontend/src/services/payeeRule.service.ts`
- `frontend/src/services/period.service.ts`
- `frontend/src/services/search.service.ts`
- `frontend/src/services/transaction.service.ts`
- `frontend/src/services/weeklyHabit.service.ts`
- `frontend/src/services/wrapped.service.ts`
- `frontend/src/utils/activeBalance.ts`
- `frontend/src/utils/androidWidgetBridge.ts`
- `frontend/src/utils/applyPayeeRules.ts`
- `frontend/src/utils/csvParser.ts`
- `frontend/src/utils/currency.ts`
- `frontend/src/utils/emergencyFund.ts`
- `frontend/src/utils/envelopeUsage.ts`
- `frontend/src/utils/exportReport.ts`
- `frontend/src/utils/format.ts`
- `frontend/src/utils/goalForecast.ts`
- `frontend/src/utils/haptics.ts`
- `frontend/src/utils/idlePreload.ts`
- `frontend/src/utils/lightTheme.ts`
- `frontend/src/utils/microCoachRegistry.ts`
- `frontend/src/utils/navBadges.ts`
- `frontend/src/utils/offlineQueue.ts`
- `frontend/src/utils/parseNaturalExpense.ts`
- `frontend/src/utils/parseReceiptText.ts`
- `frontend/src/utils/pdf/annualPdfReport.ts`
- `frontend/src/utils/pdf/pdfEngine.ts`
- `frontend/src/utils/pdf/periodPdfReport.ts`
- `frontend/src/utils/preprocessReceiptImage.ts`
- `frontend/src/utils/progressiveDisclosure.ts`
- `frontend/src/utils/pwaDiagnostics.ts`
- `frontend/src/utils/qrCode.ts`
- `frontend/src/utils/queryInvalidation.ts`
- `frontend/src/utils/quickAddDeepLink.ts`
- `frontend/src/utils/rebalanceSuggestions.ts`
- `frontend/src/utils/receiptOcr.ts`
- `frontend/src/utils/reconcileBalance.ts`
- `frontend/src/utils/smartCategorizer.ts`
- `frontend/src/utils/subscriptionUtils.ts`
- `frontend/src/utils/todayView.ts`
- `frontend/src/utils/viewTransition.ts`

---

## `frontend/src/hooks/__tests__/usePerfectZeroCelebration.test.tsx`

```tsx
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as haptics from '../../utils/haptics';
import { usePerfectZeroCelebration } from '../usePerfectZeroCelebration';

describe('usePerfectZeroCelebration', () => {
  const triggerHapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});

  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    triggerHapticSpy.mockClear();
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }))
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('triggers haptic success and celebration once per period when reaching 0.00', () => {
    const { result, unmount } = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-2026-12',
        remainingToAllocate: 0,
        plannedIncome: 2500,
        isPeriodClosed: false,
        durationMs: 2000
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(triggerHapticSpy).toHaveBeenCalledWith('success');
    expect(result.current.isCelebrating).toBe(true);
    expect(result.current.showConfetti).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.isCelebrating).toBe(false);
    expect(result.current.showConfetti).toBe(false);

    unmount();

    // Remounting for the same period should not celebrate again
    const second = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-2026-12',
        remainingToAllocate: 0,
        plannedIncome: 2500,
        isPeriodClosed: false
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(second.result.current.isCelebrating).toBe(false);
  });

  it('does not trigger when plannedIncome is 0 or period is closed', () => {
    const empty = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-empty',
        remainingToAllocate: 0,
        plannedIncome: 0,
        isPeriodClosed: false
      })
    );
    expect(empty.result.current.isCelebrating).toBe(false);

    const closed = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-closed',
        remainingToAllocate: 0,
        plannedIncome: 2000,
        isPeriodClosed: true
      })
    );
    expect(closed.result.current.isCelebrating).toBe(false);
    expect(triggerHapticSpy).not.toHaveBeenCalled();
  });

  it('disables confetti when prefers-reduced-motion is active', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }))
    });

    const { result } = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-reduced',
        remainingToAllocate: 0,
        plannedIncome: 1800
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledWith('success');
    expect(result.current.isCelebrating).toBe(true);
    expect(result.current.showConfetti).toBe(false);
  });
});

```

---

## `frontend/src/hooks/__tests__/useSavingsMilestone.test.tsx`

```tsx
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as haptics from '../../utils/haptics';
import { useSavingsMilestone } from '../useSavingsMilestone';

describe('useSavingsMilestone', () => {
  const triggerHapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});

  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    triggerHapticSpy.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not trigger on initial mount even if already above 50%', () => {
    const { result } = renderHook(() =>
      useSavingsMilestone({
        goalId: 'goal-1',
        currentAmount: 600,
        targetAmount: 1000
      })
    );

    expect(result.current).toBeNull();
    expect(triggerHapticSpy).not.toHaveBeenCalled();
  });

  it('triggers 25%, 50% and 75% milestones on upward progress and auto-dismisses', () => {
    const { result, rerender } = renderHook(
      ({ currentAmount }: { currentAmount: number }) =>
        useSavingsMilestone({
          goalId: 'goal-2',
          currentAmount,
          targetAmount: 1000,
          durationMs: 3000
        }),
      { initialProps: { currentAmount: 100 } }
    );

    expect(result.current).toBeNull();

    // Cross 25%
    rerender({ currentAmount: 260 });
    expect(result.current).toBe(25);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(triggerHapticSpy).toHaveBeenLastCalledWith('success');

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(result.current).toBeNull();

    // Cross 50%
    rerender({ currentAmount: 500 });
    expect(result.current).toBe(50);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(2);

    // Cross 75%
    rerender({ currentAmount: 780 });
    expect(result.current).toBe(75);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(3);

    // Reaching 100% does not trigger an intermediate milestone (handled separately)
    rerender({ currentAmount: 1000 });
    expect(triggerHapticSpy).toHaveBeenCalledTimes(3);
  });

  it('does not re-trigger an already celebrated milestone after withdrawal', () => {
    const { result, rerender } = renderHook(
      ({ currentAmount }: { currentAmount: number }) =>
        useSavingsMilestone({
          goalId: 'goal-3',
          currentAmount,
          targetAmount: 1000,
          durationMs: 2000
        }),
      { initialProps: { currentAmount: 200 } }
    );

    rerender({ currentAmount: 300 });
    expect(result.current).toBe(25);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current).toBeNull();

    // Withdraw below 25%, then re-cross 25%
    rerender({ currentAmount: 200 });
    rerender({ currentAmount: 300 });
    expect(result.current).toBeNull();
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/hooks/modalsProps/buildSavingsModalsProps.ts`

```ts
import type { ComponentProps } from 'react';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import type { useAppModals } from '../useAppModals';
import type { useBudgetActions } from '../useBudgetActions';
import type { useBudgetQueries } from '../useBudgetQueries';

export interface BuildSavingsModalsPropsParams {
  currentUserId: string;
  defaultEntryDate: string;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  modals: ReturnType<typeof useAppModals>;
}

export function buildSavingsModalsProps({
  currentUserId,
  defaultEntryDate,
  queries,
  actions,
  modals
}: BuildSavingsModalsPropsParams): ComponentProps<typeof AppModalsHost>['savings'] {
  return {
    activeBudget: queries.activeBudget,
    currentUserId,
    defaultEntryDate,
    remainingToAllocate: queries.summary.remainingToAllocate,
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
  };
}

```

---

## `frontend/src/hooks/modalsProps/buildSearchQuickActions.ts`

```ts
import type { TabId } from '../../components/layout/BottomNav';
import type { QuickPaletteAction } from '../../features/budget/search/quickActions';
import type { SavingsSubViewId } from '../../features/tabs/SavingsTab';
import type { BudgetSubViewId } from '../../types/budget.types';
import type { useAppActivityFeed } from '../useAppActivityFeed';
import type { useAppExportHandlers } from '../useAppExportHandlers';
import type { useAppModals } from '../useAppModals';
import type { useBudgetQueries } from '../useBudgetQueries';

export interface BuildSearchQuickActionsParams {
  tBudgetTools: (key: string, params?: Record<string, string | number>) => string;
  queries: ReturnType<typeof useBudgetQueries>;
  modals: ReturnType<typeof useAppModals>;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  activity: ReturnType<typeof useAppActivityFeed>;
  setActiveTab: (tab: TabId) => void;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  togglePrivacyMode: () => void;
}

export function buildSearchQuickActions({
  tBudgetTools,
  queries,
  modals,
  exportHandlers,
  activity,
  setActiveTab,
  setBudgetSubView,
  setSavingsSubView,
  togglePrivacyMode
}: BuildSearchQuickActionsParams): QuickPaletteAction[] {
  const { activeBudget, activePeriod, variableEnvelopes } = queries;

  return [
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
      id: 'predictions',
      title: tBudgetTools('palettePredictionsTitle'),
      description: tBudgetTools('palettePredictionsDesc'),
      keywords: [
        'prediction',
        'predictions',
        'calibrage',
        'calibration',
        'atterrissage',
        'landing',
        'forecast',
        'prevision',
        'recurrence'
      ],
      category: 'tool',
      icon: 'sparkles',
      isAvailable: Boolean(activeBudget && activePeriod),
      onRun: () => {
        setActiveTab('budget');
        modals.setIsPredictionsOpen(true);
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
  ];
}

```

---

## `frontend/src/hooks/modalsProps/buildTransactionModalsProps.ts`

```ts
import type { ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import type { SavingsSubViewId } from '../../features/tabs/SavingsTab';
import type { GlobalSearchItem } from '../../services/search.service';
import type { BudgetSubViewId, EnvelopeItem, UserProfile } from '../../types/budget.types';
import type { useAppActivityFeed } from '../useAppActivityFeed';
import type { useAppExportHandlers } from '../useAppExportHandlers';
import type { useAppModals } from '../useAppModals';
import type { useBudgetActions } from '../useBudgetActions';
import type { useBudgetQueries } from '../useBudgetQueries';
import { buildSearchQuickActions } from './buildSearchQuickActions';

export interface BuildTransactionModalsPropsParams {
  user: UserProfile | null;
  currentUserId: string;
  defaultEntryDate: string;
  tBudgetTools: (key: string, params?: Record<string, string | number>) => string;
  queries: ReturnType<typeof useBudgetQueries>;
  actions: ReturnType<typeof useBudgetActions>;
  modals: ReturnType<typeof useAppModals>;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  activity: ReturnType<typeof useAppActivityFeed>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  setActiveTab: (tab: TabId) => void;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  setReferenceDate: (date: Date) => void;
  togglePrivacyMode: () => void;
  showToastMessage: (message: string) => void;
}

export function buildTransactionModalsProps({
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
}: BuildTransactionModalsPropsParams): ComponentProps<typeof AppModalsHost>['transactions'] {
  const {
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    selectedEnvelope,
    suggestionsQuery,
    anomaliesQuery
  } = queries;

  return {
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
    quickAddCaptureMode: modals.quickAddCaptureMode,
    onCloseQuickAddExpense: () => {
      modals.setIsQuickAddExpenseOpen(false);
      modals.setQuickAddPrefill(null);
      modals.setQuickAddCaptureMode(null);
    },
    selectedTag: modals.selectedTag,
    onCloseTagDetail: () => modals.setSelectedTag(null),
    isSearchOpen: modals.isSearchOpen,
    onCloseSearch: () => modals.setIsSearchOpen(false),
    searchQuickActions: buildSearchQuickActions({
      tBudgetTools,
      queries,
      modals,
      exportHandlers,
      activity,
      setActiveTab,
      setBudgetSubView,
      setSavingsSubView,
      togglePrivacyMode
    }),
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
    onDuplicateSearchResult: !activePeriod?.closedAt
      ? (item: GlobalSearchItem) => {
          modals.setQuickAddPrefill({
            source: 'shortcut',
            amount: item.amount,
            label: item.title,
            envelopeId: item.envelopeId,
            envelopeName: item.envelopeName,
            notes: item.notes,
            tags: item.tags
          });
          modals.setIsQuickAddExpenseOpen(true);
        }
      : undefined,
    showToastMessage
  };
}

```

---

## `frontend/src/hooks/modalsProps/buildWorkspaceModalsProps.ts`

```ts
import type { ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { AppModalsHost } from '../../features/app/AppModalsHost';
import { buildClientPeriodAnalytics } from '../../services/analytics.service';
import type { UserProfile } from '../../types/budget.types';
import type { useAppActivityFeed } from '../useAppActivityFeed';
import type { useAppModals } from '../useAppModals';
import type { useBudgetMutations } from '../useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from '../useBudgetQueries';

export interface BuildWorkspaceModalsPropsParams {
  user: UserProfile | null;
  currentUserId: string;
  activeBudgetId: string | null;
  setActiveBudgetId: (id: string | null) => void;
  setActiveTab: (tab: TabId) => void;
  periodLabel: string;
  isPrivacyMode: boolean;
  togglePrivacyMode: () => void;
  queries: ReturnType<typeof useBudgetQueries>;
  modals: ReturnType<typeof useAppModals>;
  mutations: ReturnType<typeof useBudgetMutations>;
  activity: ReturnType<typeof useAppActivityFeed>;
  handleGenerateInvite: (budgetId: string) => Promise<string | null>;
  handleCloseJoinSheet: () => void;
  showToastMessage: (message: string) => void;
}

export function buildWorkspaceModalsProps({
  user,
  currentUserId,
  activeBudgetId,
  setActiveBudgetId,
  setActiveTab,
  periodLabel,
  isPrivacyMode,
  togglePrivacyMode,
  queries,
  modals,
  mutations,
  activity,
  handleGenerateInvite,
  handleCloseJoinSheet,
  showToastMessage
}: BuildWorkspaceModalsPropsParams): ComponentProps<typeof AppModalsHost>['workspace'] {
  const {
    budgets,
    activeBudget,
    activePeriod,
    referenceYear,
    referenceMonth,
    summary,
    envelopes,
    goals,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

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

  return {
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
  };
}

```

---

## `frontend/src/hooks/mutations/useGoalMutations.ts`

```ts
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

```

---

## `frontend/src/hooks/useAndroidWidgetSync.ts`

```ts
import { useEffect } from 'react';
import type { BudgetPeriod, EnvelopeItem, PeriodAnalytics } from '../types/budget.types';
import { selectTopWidgetEnvelopes, syncAndroidWidgetData } from '../utils/androidWidgetBridge';

interface UseAndroidWidgetSyncParams {
  canLoadApp: boolean;
  activeBudget: { id: string; name: string } | null;
  activePeriod: BudgetPeriod | null;
  analyticsDaily?: PeriodAnalytics['dailyBudget'];
  remainingToLive: number;
  variableEnvelopes: EnvelopeItem[];
}

/**
 * Synchronise automatiquement les indicateurs du jour et les 4 enveloppes prioritaires
 * vers les widgets natifs Android (no-op silencieux sur navigateur Web / PWA).
 */
export function useAndroidWidgetSync({
  canLoadApp,
  activeBudget,
  activePeriod,
  analyticsDaily,
  remainingToLive,
  variableEnvelopes
}: UseAndroidWidgetSyncParams): void {
  useEffect(() => {
    if (!canLoadApp || !activeBudget || !activePeriod) return;

    const endDateMs = new Date(activePeriod.endDate).getTime();
    const daysRemaining =
      analyticsDaily?.daysRemaining ??
      Math.max(1, Math.ceil((endDateMs - Date.now()) / (1000 * 60 * 60 * 24)));
    const resolvedRemainingToLive = analyticsDaily?.remainingToLive ?? remainingToLive;
    const dailyBudget =
      analyticsDaily?.dailyAmount ??
      (daysRemaining > 0 ? Math.max(0, resolvedRemainingToLive / daysRemaining) : 0);

    void syncAndroidWidgetData({
      budgetId: activeBudget.id,
      dailyBudget,
      remainingToLive: resolvedRemainingToLive,
      daysRemaining,
      budgetName: activeBudget.name,
      isNegative: resolvedRemainingToLive < 0,
      envelopes: selectTopWidgetEnvelopes(variableEnvelopes, 4)
    });
  }, [canLoadApp, activeBudget, activePeriod, analyticsDaily, remainingToLive, variableEnvelopes]);
}

```

---

## `frontend/src/hooks/useAppActivityFeed.ts`

```ts
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { listBudgetActivity, type BudgetActivityItem } from '../services/activity.service';
import type { BudgetSpace } from '../types/budget.types';

interface UseAppActivityFeedOptions {
  canLoadApp: boolean;
  activeBudget: BudgetSpace | null;
  userId?: string;
}

export function useAppActivityFeed({
  canLoadApp,
  activeBudget,
  userId
}: UseAppActivityFeedOptions) {
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [extraActivityItems, setExtraActivityItems] = useState<BudgetActivityItem[]>([]);
  const [activityCursor, setActivityCursor] = useState<string | null>(null);
  const [activityHasMore, setActivityHasMore] = useState(false);
  const [isLoadingMoreActivity, setIsLoadingMoreActivity] = useState(false);
  const [activitySeenTick, setActivitySeenTick] = useState(0);

  const isSharedBudgetActive = Boolean(canLoadApp && activeBudget?.type === 'shared');

  const activityQuery = useQuery({
    queryKey: ['budget-activity', activeBudget?.id],
    queryFn: ({ signal }) => listBudgetActivity(activeBudget!.id, { limit: 25 }, signal),
    enabled: isSharedBudgetActive,
    staleTime: 30_000
  });

  const combinedActivityItems = useMemo(() => {
    const base = activityQuery.data?.items ?? [];
    if (extraActivityItems.length === 0) return base;
    const seen = new Set(base.map((item) => item.id));
    return [...base, ...extraActivityItems.filter((item) => !seen.has(item.id))];
  }, [activityQuery.data?.items, extraActivityItems]);

  const effectiveActivityHasMore =
    extraActivityItems.length > 0 ? activityHasMore : Boolean(activityQuery.data?.hasMore);
  const effectiveActivityCursor =
    extraActivityItems.length > 0 ? activityCursor : (activityQuery.data?.nextCursor ?? null);

  const hasUnreadActivity = useMemo(() => {
    void activitySeenTick;
    if (!isSharedBudgetActive || !activeBudget || !userId) return false;
    const seenKey = `eparnio_activity_seen_${activeBudget.id}`;
    const lastSeenRaw = localStorage.getItem(seenKey);
    const lastSeenTs = lastSeenRaw ? new Date(lastSeenRaw).getTime() : 0;
    return combinedActivityItems.some(
      (item) =>
        item.actorUserId !== userId && new Date(item.createdAt).getTime() > lastSeenTs
    );
  }, [isSharedBudgetActive, activeBudget, userId, combinedActivityItems, activitySeenTick]);

  const handleOpenActivity = () => {
    if (activeBudget) {
      localStorage.setItem(`eparnio_activity_seen_${activeBudget.id}`, new Date().toISOString());
      setActivitySeenTick((t) => t + 1);
    }
    setExtraActivityItems([]);
    setActivityCursor(null);
    setIsActivityOpen(true);
    void activityQuery.refetch();
  };

  const handleLoadMoreActivity = async () => {
    if (!activeBudget || !effectiveActivityCursor || isLoadingMoreActivity) return;
    setIsLoadingMoreActivity(true);
    try {
      const next = await listBudgetActivity(activeBudget.id, {
        limit: 25,
        before: effectiveActivityCursor
      });
      setExtraActivityItems((prev) => [...prev, ...next.items]);
      setActivityHasMore(next.hasMore);
      setActivityCursor(next.nextCursor);
    } finally {
      setIsLoadingMoreActivity(false);
    }
  };

  return {
    isActivityOpen,
    setIsActivityOpen,
    isSharedBudgetActive,
    activityQuery,
    combinedActivityItems,
    effectiveActivityHasMore,
    isLoadingMoreActivity,
    hasUnreadActivity,
    handleOpenActivity,
    handleLoadMoreActivity
  };
}

```

---

## `frontend/src/hooks/useAppExportHandlers.ts`

```ts
import { fetchBudgetTrends } from '../services/analytics.service';
import { fetchBudgetNetWorth } from '../services/netWorth.service';
import { listTransactions } from '../services/transaction.service';
import { fetchAnnualWrapped } from '../services/wrapped.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../types/budget.types';

interface UseAppExportHandlersOptions {
  activeBudget: BudgetSpace | null;
  activePeriod?: BudgetPeriod | null;
  periodLabel: string;
  resolvedAnalytics: PeriodAnalytics | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
}

/**
 * Regroupe les handlers d'export (CSV, PDF mensuel, PDF annuel, sauvegarde JSON)
 * avec chargement dynamique de `exportReport` pour alléger le bundle initial.
 */
export function useAppExportHandlers({
  activeBudget,
  activePeriod,
  periodLabel,
  resolvedAnalytics,
  envelopes,
  goals
}: UseAppExportHandlersOptions) {
  const onExportCsv = activeBudget
    ? async () => {
        const { downloadBudgetCsv } = await import('../utils/exportReport');
        return downloadBudgetCsv(activeBudget.id, {
          budgetName: activeBudget.name,
          periodId: activePeriod?.id,
          periodLabel
        });
      }
    : undefined;

  const onExportPdf =
    activeBudget && resolvedAnalytics
      ? async () => {
        const [{ downloadPeriodPdfReport }, netWorthData, txs] = await Promise.all([
          import('../utils/exportReport'),
          fetchBudgetNetWorth(activeBudget.id).catch(() => undefined),
          activePeriod
            ? listTransactions(activePeriod.id)
                .then((res) => res.transactions)
                .catch(() => [])
            : Promise.resolve([])
        ]);
        return downloadPeriodPdfReport({
          budgetName: activeBudget.name,
          periodLabel,
          analytics: resolvedAnalytics,
          envelopes,
          goals,
          transactions: txs,
          netWorth: netWorthData,
          serenity:
            resolvedAnalytics.serenityScore && resolvedAnalytics.serenityScore.score !== null
              ? {
                  score: resolvedAnalytics.serenityScore.score,
                  status:
                    resolvedAnalytics.serenityScore.level ??
                    resolvedAnalytics.serenityScore.status
                }
              : undefined
        });
      }
    : undefined;

  const onExportAnnualPdf = activeBudget
    ? async () => {
        const year = activePeriod?.year ?? new Date().getFullYear();
        const [{ downloadAnnualPdfReport }, trendsRes, netWorthData, wrappedData] =
          await Promise.all([
            import('../utils/exportReport'),
            fetchBudgetTrends(activeBudget.id, 24).catch(() => ({ months: 24, items: [] })),
            fetchBudgetNetWorth(activeBudget.id).catch(() => undefined),
            fetchAnnualWrapped(activeBudget.id, year).catch(() => undefined)
          ]);

        const yearItems = trendsRes.items.filter((m) => m.year === year);
        const resolvedMonths = yearItems.length > 0 ? yearItems : trendsRes.items.slice(-12);

        const frequencyMultiplier = (freq?: EnvelopeItem['recurrenceFrequency']): number => {
          if (freq === 'yearly') return 1;
          if (freq === 'semiannual') return 2;
          if (freq === 'quarterly') return 4;
          return 12;
        };

        const subscriptions = envelopes
          .filter((env) => env.pillar === 'fixed_charge' && env.isSubscription)
          .map((env) => ({
            name: env.name,
            annualCost: Math.round(env.allocatedAmount * frequencyMultiplier(env.recurrenceFrequency) * 100) / 100
          }))
          .sort((a, b) => b.annualCost - a.annualCost);

        return downloadAnnualPdfReport({
          budgetName: activeBudget.name,
          year,
          months: resolvedMonths.map((m) => ({
            label: m.label,
            plannedIncome: m.plannedIncome,
            plannedFixedCharges: m.plannedFixedCharges,
            spentVariables: m.spentVariables,
            plannedSavings: m.plannedSavings
          })),
          netWorth: netWorthData,
          goals,
          topEnvelopes: wrappedData?.highlights.topEnvelopes,
          topTags: wrappedData?.topTags,
          memberBreakdown:
            activeBudget.type === 'shared' ? wrappedData?.memberBreakdown : undefined,
          subscriptions: subscriptions.length > 0 ? subscriptions : undefined
        });
      }
    : undefined;

  const onExportJson = activeBudget
    ? async () => {
        const { downloadBudgetJsonBackup } = await import('../utils/exportReport');
        return downloadBudgetJsonBackup(activeBudget.id, activeBudget.name);
      }
    : undefined;

  return {
    onExportCsv,
    onExportPdf,
    onExportAnnualPdf,
    onExportJson
  };
}

```

---

## `frontend/src/hooks/useAppModals.ts`

```ts
import { useCallback, useState } from 'react';
import type {
  BudgetSpace,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem,
  TransactionItem
} from '../types/budget.types';
import type { QuickAddPrefill } from '../utils/quickAddDeepLink';

export type QuickAddCaptureMode = 'voice' | 'scan';

export interface EnvelopeEditorState {
  isOpen: boolean;
  pillar: 'income' | 'fixed_charge' | 'variable_envelope';
  item: EnvelopeItem | null;
}

export interface ExpenseEditorState {
  isOpen: boolean;
  transaction: TransactionItem | null;
}

export interface GoalFormState {
  isOpen: boolean;
  goal: SavingsGoalItem | null;
}

export interface GoalContributionState {
  isOpen: boolean;
  goal: SavingsGoalItem | null;
  envelope: EnvelopeItem | null;
}

export interface GoalWithdrawalState {
  isOpen: boolean;
  goal: SavingsGoalItem | null;
  withdrawal: SavingsWithdrawalItem | null;
}

export interface BudgetSettingsModalState {
  isOpen: boolean;
  mode: 'edit' | 'create';
  budget: BudgetSpace | null;
}

/**
 * Centralise et isole l'état d'ouverture/édition de toutes les modales et tiroirs d'Eparnio.
 */
export function useAppModals() {
  const [isWhatIfOpen, setIsWhatIfOpen] = useState(false);
  const [isPredictionsOpen, setIsPredictionsOpen] = useState(false);
  const [isWrappedOpen, setIsWrappedOpen] = useState(false);
  const [isQuickAddExpenseOpen, setIsQuickAddExpenseOpen] = useState(false);
  const [quickAddPrefill, setQuickAddPrefill] = useState<QuickAddPrefill | null>(null);
  const [quickAddCaptureMode, setQuickAddCaptureMode] = useState<QuickAddCaptureMode | null>(null);
  const [editorState, setEditorState] = useState<EnvelopeEditorState>({
    isOpen: false,
    pillar: 'fixed_charge',
    item: null
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState<string | null>(null);
  const [expenseEditorState, setExpenseEditorState] = useState<ExpenseEditorState>({
    isOpen: false,
    transaction: null
  });
  const [goalFormState, setGoalFormState] = useState<GoalFormState>({
    isOpen: false,
    goal: null
  });
  const [contributionState, setContributionState] = useState<GoalContributionState>({
    isOpen: false,
    goal: null,
    envelope: null
  });
  const [withdrawalState, setWithdrawalState] = useState<GoalWithdrawalState>({
    isOpen: false,
    goal: null,
    withdrawal: null
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [settingsState, setSettingsState] = useState<BudgetSettingsModalState>({
    isOpen: false,
    mode: 'edit',
    budget: null
  });
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [joinInitialCode, setJoinInitialCode] = useState('');
  const [calculatorBudget, setCalculatorBudget] = useState<BudgetSpace | null>(null);
  const [isClosingWizardOpen, setIsClosingWizardOpen] = useState(false);
  const [isCsvImportOpen, setIsCsvImportOpen] = useState(false);
  const [isWeeklyDigestOpen, setIsWeeklyDigestOpen] = useState(false);

  const closeAllOverlays = useCallback(() => {
    setIsWhatIfOpen(false);
    setIsWrappedOpen(false);
    setIsQuickAddExpenseOpen(false);
    setQuickAddPrefill(null);
    setQuickAddCaptureMode(null);
    setEditorState((prev) => ({ ...prev, isOpen: false, item: null }));
    setIsSearchOpen(false);
    setSelectedTag(null);
    setExpenseEditorState({ isOpen: false, transaction: null });
    setGoalFormState({ isOpen: false, goal: null });
    setContributionState({ isOpen: false, goal: null, envelope: null });
    setWithdrawalState({ isOpen: false, goal: null, withdrawal: null });
    setIsProfileOpen(false);
    setIsSwitcherOpen(false);
    setSettingsState((prev) => ({ ...prev, isOpen: false }));
    setIsJoinOpen(false);
    setCalculatorBudget(null);
    setIsClosingWizardOpen(false);
    setIsCsvImportOpen(false);
    setIsWeeklyDigestOpen(false);
  }, []);

  return {
    isWhatIfOpen,
    setIsWhatIfOpen,
    isPredictionsOpen,
    setIsPredictionsOpen,
    isWrappedOpen,
    setIsWrappedOpen,
    isQuickAddExpenseOpen,
    setIsQuickAddExpenseOpen,
    quickAddPrefill,
    setQuickAddPrefill,
    quickAddCaptureMode,
    setQuickAddCaptureMode,
    editorState,
    setEditorState,
    isSearchOpen,
    setIsSearchOpen,
    selectedTag,
    setSelectedTag,
    selectedEnvelopeId,
    setSelectedEnvelopeId,
    expenseEditorState,
    setExpenseEditorState,
    goalFormState,
    setGoalFormState,
    contributionState,
    setContributionState,
    withdrawalState,
    setWithdrawalState,
    isProfileOpen,
    setIsProfileOpen,
    isSwitcherOpen,
    setIsSwitcherOpen,
    settingsState,
    setSettingsState,
    isJoinOpen,
    setIsJoinOpen,
    joinInitialCode,
    setJoinInitialCode,
    calculatorBudget,
    setCalculatorBudget,
    isClosingWizardOpen,
    setIsClosingWizardOpen,
    isCsvImportOpen,
    setIsCsvImportOpen,
    isWeeklyDigestOpen,
    setIsWeeklyDigestOpen,
    closeAllOverlays
  };
}

```

---

## `frontend/src/hooks/useAppModalsProps.ts`

```ts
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

```

---

## `frontend/src/hooks/useAppThemeSync.ts`

```ts
import { useEffect } from 'react';
import { changeLanguage } from '../i18n';

/**
 * Synchronise le thème (classe `dark`, `colorScheme`, `dataset.theme`)
 * et la langue préférée de l'utilisateur avec le DOM et le moteur i18n.
 */
export function useAppThemeSync(theme?: 'light' | 'dark', language?: string) {
  const activeTheme = theme ?? 'light';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', activeTheme === 'dark');
    root.style.colorScheme = activeTheme;
    if (theme) {
      root.dataset.theme = theme;
    }
  }, [activeTheme, theme]);

  useEffect(() => {
    if (language === 'fr' || language === 'en') {
      changeLanguage(language);
    }
  }, [language]);
}

```

---

## `frontend/src/hooks/useBudgetActions.ts`

```ts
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

```

---

## `frontend/src/hooks/useBudgetMutations.ts`

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import type { AddExpensePayload } from '../features/transactions/AddExpenseSheet';
import {
  bulkUpdateEnvelopesPaid,
  createEnvelope,
  type CreateEnvelopePayload,
  deleteEnvelope,
  reorderEnvelopes,
  updateEnvelope,
  type UpdateEnvelopePayload
} from '../services/envelope.service';
import { useGoalMutations } from './mutations/useGoalMutations';
import { closePeriod, type ClosePeriodPayload } from '../services/period.service';
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
  type UpdateTransactionPayload
} from '../services/transaction.service';
import type {
  GoalsListResponse,
  PeriodWithEnvelopesResponse,
  TransactionsListResponse
} from '../types/api.types';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  SavingsGoalItem,
  TransactionItem
} from '../types/budget.types';

export interface UseBudgetMutationsParams {
  periodQueryKey: readonly unknown[];
  goalsQueryKey: readonly unknown[];
  activeBudget: BudgetSpace | null;
  selectedEnvelopeId: string | null;
  setSelectedEnvelopeId: (id: string | null) => void;
  setIsClosingWizardOpen: (open: boolean) => void;
  setReferenceDate: (date: Date) => void;
}

/**
 * Centralise toutes les mutations budgétaires TanStack Query avec :
 * - Optimistic UI + rollback sur erreur pour les actions quotidiennes (`togglePaid`, dépenses, réordonnancement)
 * - Invalidation de caches unifiée (`invalidateBudgetScope`).
 */
export function useBudgetMutations({
  periodQueryKey,
  goalsQueryKey,
  activeBudget,
  selectedEnvelopeId,
  setSelectedEnvelopeId,
  setIsClosingWizardOpen,
  setReferenceDate
}: UseBudgetMutationsParams) {
  const queryClient = useQueryClient();

  const invalidateAnalyticsAndInsights = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    void queryClient.invalidateQueries({ queryKey: ['calendar'] });
    void queryClient.invalidateQueries({ queryKey: ['trends'] });
    void queryClient.invalidateQueries({ queryKey: ['tags-summary'] });
    void queryClient.invalidateQueries({ queryKey: ['period-anomalies'] });
    void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
    void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
  }, [queryClient]);

  const syncGoalCache = useCallback(
    (goal?: SavingsGoalItem) => {
      if (!goal) return;
      queryClient.setQueryData<GoalsListResponse>(goalsQueryKey, (current) => {
        if (!current) {
          return { status: 'ok', goals: [goal] };
        }
        const exists = current.goals.some((item) => item.id === goal.id);
        return {
          status: 'ok',
          goals: exists
            ? current.goals.map((item) => (item.id === goal.id ? goal : item))
            : [...current.goals, goal]
        };
      });
      if (goal.assetAccountId) {
        void queryClient.invalidateQueries({ queryKey: ['net-worth'] });
      }
    },
    [goalsQueryKey, queryClient]
  );

  const syncEnvelopeAndPeriodCache = useCallback(
    (envelope: EnvelopeItem, period: BudgetPeriod, goal?: SavingsGoalItem) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) return current;
        return {
          status: 'ok',
          period,
          envelopes: current.envelopes.map((item) =>
            item.id === envelope.id ? envelope : item
          )
        };
      });
      syncGoalCache(goal);
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
    [periodQueryKey, queryClient, syncGoalCache]
  );

  const createEnvelopeMutation = useMutation({
    mutationFn: ({
      periodId,
      payload
    }: {
      periodId: string;
      payload: CreateEnvelopePayload;
    }) => createEnvelope(periodId, payload),
    onSuccess: (response) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) {
          return {
            status: 'ok',
            period: response.period,
            envelopes: [response.envelope]
          };
        }
        return {
          status: 'ok',
          period: response.period,
          envelopes: [...current.envelopes, response.envelope]
        };
      });
      syncGoalCache(response.goal);
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    }
  });

  // Optimistic UI : pointage ✓ et édition d'enveloppe/charge fixe instantanés avec rollback
  const updateEnvelopeMutation = useMutation({
    mutationFn: ({
      periodId,
      envelopeId,
      payload
    }: {
      periodId: string;
      envelopeId: string;
      payload: UpdateEnvelopePayload;
    }) => updateEnvelope(periodId, envelopeId, payload),
    onMutate: async ({ envelopeId, payload }) => {
      await queryClient.cancelQueries({ queryKey: periodQueryKey });
      const previousPeriod =
        queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);

      if (previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
          ...previousPeriod,
          envelopes: previousPeriod.envelopes.map((item) => {
            if (item.id !== envelopeId) return item;
            const nextIsPaid = payload.isPaid ?? item.isPaid;
            const nextAllocated = payload.allocatedAmount ?? item.allocatedAmount;
            return {
              ...item,
              ...(payload.name !== undefined ? { name: payload.name } : {}),
              ...(payload.allocatedAmount !== undefined ? { allocatedAmount: nextAllocated } : {}),
              ...(payload.isPaid !== undefined ? { isPaid: nextIsPaid } : {}),
              ...(payload.isPaid !== undefined && item.pillar !== 'variable_envelope'
                ? { spentOrPaidAmount: nextIsPaid ? nextAllocated : 0 }
                : {})
            };
          })
        });
      }

      return { previousPeriod };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(
          periodQueryKey,
          context.previousPeriod
        );
      }
    },
    onSuccess: (response) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) return current;
        return {
          status: 'ok',
          period: response.period,
          envelopes: current.envelopes.map((item) =>
            item.id === response.envelope.id ? response.envelope : item
          )
        };
      });
      syncGoalCache(response.goal);
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
      void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
    }
  });

  const deleteEnvelopeMutation = useMutation({
    mutationFn: ({ periodId, envelopeId }: { periodId: string; envelopeId: string }) =>
      deleteEnvelope(periodId, envelopeId),
    onSuccess: (response) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) return current;
        return {
          status: 'ok',
          period: response.period,
          envelopes: current.envelopes.filter((item) => item.id !== response.deletedId)
        };
      });
      if (selectedEnvelopeId === response.deletedId) {
        setSelectedEnvelopeId(null);
      }
      queryClient.removeQueries({
        queryKey: ['transactions', response.period.id, response.deletedId]
      });
      syncGoalCache(response.goal);
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    }
  });

  const {
    createGoalMutation,
    updateGoalMutation,
    deleteGoalMutation,
    createGoalWithdrawalMutation,
    updateGoalWithdrawalMutation,
    deleteGoalWithdrawalMutation
  } = useGoalMutations({ goalsQueryKey, syncGoalCache });

  // Optimistic UI : ajout de dépense variable instantané dans l'enveloppe + rollback
  const createTransactionMutation = useMutation({
    mutationFn: ({ periodId, payload }: { periodId: string; payload: AddExpensePayload }) =>
      createTransaction(periodId, payload),
    onMutate: async ({ periodId, payload }) => {
      const txKey = ['transactions', periodId, payload.envelopeId] as const;
      await Promise.all([
        queryClient.cancelQueries({ queryKey: periodQueryKey }),
        queryClient.cancelQueries({ queryKey: txKey })
      ]);

      const previousPeriod =
        queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      const previousTransactions =
        queryClient.getQueryData<TransactionsListResponse>(txKey);

      const signedDelta = payload.type === 'income' ? -payload.amount : payload.amount;

      if (previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
          ...previousPeriod,
          envelopes: previousPeriod.envelopes.map((env) =>
            env.id === payload.envelopeId
              ? {
                  ...env,
                  spentOrPaidAmount:
                    Math.round((env.spentOrPaidAmount + signedDelta) * 100) / 100
                }
              : env
          )
        });
      }

      const optimisticTx: TransactionItem = {
        id: `optimistic-${Date.now()}`,
        budgetId: activeBudget?.id ?? '',
        budgetPeriodId: periodId,
        envelopeId: payload.envelopeId,
        authorId: payload.paidByUserId ?? '',
        paidByUserId: payload.paidByUserId ?? '',
        type: payload.type ?? 'expense',
        amount: payload.amount,
        label: payload.label,
        date: payload.date,
        notes: payload.notes
      };

      queryClient.setQueryData<TransactionsListResponse>(txKey, (current) => ({
        status: 'ok',
        transactions: current ? [optimisticTx, ...current.transactions] : [optimisticTx]
      }));

      return { previousPeriod, previousTransactions, txKey };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(
          periodQueryKey,
          context.previousPeriod
        );
      }
      if (context?.txKey) {
        queryClient.setQueryData<TransactionsListResponse | undefined>(
          context.txKey,
          context.previousTransactions
        );
      }
    },
    onSuccess: (response) => {
      syncEnvelopeAndPeriodCache(response.envelope, response.period, response.goal);
      queryClient.setQueryData<TransactionsListResponse>(
        ['transactions', response.period.id, response.envelope.id],
        (current) => ({
          status: 'ok',
          transactions: current
            ? [
                response.transaction,
                ...current.transactions.filter((item) => !item.id.startsWith('optimistic-'))
              ]
            : [response.transaction]
        })
      );
      invalidateAnalyticsAndInsights();
    }
  });

  const updateTransactionMutation = useMutation({
    mutationFn: ({
      periodId,
      transactionId,
      payload
    }: {
      periodId: string;
      transactionId: string;
      payload: UpdateTransactionPayload;
    }) => updateTransaction(periodId, transactionId, payload),
    onSuccess: (response) => {
      syncEnvelopeAndPeriodCache(response.envelope, response.period, response.goal);
      queryClient.setQueryData<TransactionsListResponse>(
        ['transactions', response.period.id, response.envelope.id],
        (current) => {
          if (!current) return current;
          return {
            status: 'ok',
            transactions: current.transactions.map((item) =>
              item.id === response.transaction.id ? response.transaction : item
            )
          };
        }
      );
      void queryClient.invalidateQueries({ queryKey: ['period'] });
      void queryClient.invalidateQueries({ queryKey: ['transactions', response.period.id] });
      invalidateAnalyticsAndInsights();
    }
  });

  // Optimistic UI : suppression de transaction instantanée avec rollback
  const deleteTransactionMutation = useMutation({
    mutationFn: ({ periodId, transactionId }: { periodId: string; transactionId: string }) =>
      deleteTransaction(periodId, transactionId),
    onMutate: async ({ periodId, transactionId }) => {
      const txKey = selectedEnvelopeId
        ? (['transactions', periodId, selectedEnvelopeId] as const)
        : null;
      await queryClient.cancelQueries({ queryKey: periodQueryKey });
      if (txKey) {
        await queryClient.cancelQueries({ queryKey: txKey });
      }

      const previousPeriod =
        queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      const previousTransactions = txKey
        ? queryClient.getQueryData<TransactionsListResponse>(txKey)
        : undefined;

      if (txKey && previousTransactions) {
        const removed = previousTransactions.transactions.find((t) => t.id === transactionId);
        queryClient.setQueryData<TransactionsListResponse>(txKey, {
          ...previousTransactions,
          transactions: previousTransactions.transactions.filter((t) => t.id !== transactionId)
        });
        if (removed && previousPeriod) {
          const signedDelta = removed.type === 'income' ? removed.amount : -removed.amount;
          queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
            ...previousPeriod,
            envelopes: previousPeriod.envelopes.map((env) =>
              env.id === removed.envelopeId
                ? {
                    ...env,
                    spentOrPaidAmount:
                      Math.round((env.spentOrPaidAmount + signedDelta) * 100) / 100
                  }
                : env
            )
          });
        }
      }

      return { previousPeriod, previousTransactions, txKey };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(
          periodQueryKey,
          context.previousPeriod
        );
      }
      if (context?.txKey) {
        queryClient.setQueryData<TransactionsListResponse | undefined>(
          context.txKey,
          context.previousTransactions
        );
      }
    },
    onSuccess: (response) => {
      syncEnvelopeAndPeriodCache(response.envelope, response.period, response.goal);
      queryClient.setQueryData<TransactionsListResponse>(
        ['transactions', response.period.id, response.envelope.id],
        (current) => {
          if (!current) return current;
          return {
            status: 'ok',
            transactions: current.transactions.filter((item) => item.id !== response.deletedId)
          };
        }
      );
      invalidateAnalyticsAndInsights();
    }
  });

  // Optimistic UI : réordonnancement instantané en mode ⚙️ avec rollback
  const reorderMutation = useMutation({
    mutationFn: ({ periodId, orderedIds }: { periodId: string; orderedIds: string[] }) =>
      reorderEnvelopes(periodId, orderedIds),
    onMutate: async ({ orderedIds }) => {
      await queryClient.cancelQueries({ queryKey: periodQueryKey });
      const previousPeriod =
        queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);

      if (previousPeriod) {
        const orderIndex = new Map(orderedIds.map((id, idx) => [id, idx]));
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
          ...previousPeriod,
          envelopes: previousPeriod.envelopes.map((item) =>
            orderIndex.has(item.id) ? { ...item, order: orderIndex.get(item.id)! } : item
          )
        });
      }

      return { previousPeriod };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(
          periodQueryKey,
          context.previousPeriod
        );
      }
    },
    onSuccess: (response) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) return current;
        const updatedMap = new Map(response.envelopes.map((item) => [item.id, item]));
        return {
          ...current,
          envelopes: current.envelopes.map((item) => updatedMap.get(item.id) ?? item)
        };
      });
    }
  });

  // Optimistic UI : pointage groupé des charges fixes échues (« Pointer jusqu'à aujourd'hui »)
  const bulkTogglePaidMutation = useMutation({
    mutationFn: ({
      periodId,
      envelopeIds,
      isPaid
    }: {
      periodId: string;
      envelopeIds: string[];
      isPaid: boolean;
    }) => bulkUpdateEnvelopesPaid(periodId, envelopeIds, isPaid),
    onMutate: async ({ envelopeIds, isPaid }) => {
      await queryClient.cancelQueries({ queryKey: periodQueryKey });
      const previousPeriod =
        queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);

      if (previousPeriod) {
        const idSet = new Set(envelopeIds);
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
          ...previousPeriod,
          envelopes: previousPeriod.envelopes.map((item) =>
            idSet.has(item.id)
              ? {
                  ...item,
                  isPaid,
                  spentOrPaidAmount: isPaid ? item.allocatedAmount : 0
                }
              : item
          )
        });
      }

      return { previousPeriod };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousPeriod) {
        queryClient.setQueryData<PeriodWithEnvelopesResponse>(
          periodQueryKey,
          context.previousPeriod
        );
      }
    },
    onSuccess: (response) => {
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, (current) => {
        if (!current) return current;
        const updatedMap = new Map(response.envelopes.map((item) => [item.id, item]));
        return {
          status: 'ok',
          period: response.period,
          envelopes: current.envelopes.map((item) => updatedMap.get(item.id) ?? item)
        };
      });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
      void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
      void queryClient.invalidateQueries({ queryKey: ['calendar'] });
    }
  });

  const closePeriodMutation = useMutation({
    mutationFn: ({
      budgetId,
      periodId,
      payload
    }: {
      budgetId: string;
      periodId: string;
      payload: ClosePeriodPayload;
    }) => closePeriod(budgetId, periodId, payload),
    onSuccess: (response) => {
      for (const goal of response.updatedGoals) {
        syncGoalCache(goal);
      }
      queryClient.setQueryData<PeriodWithEnvelopesResponse>(
        [
          'period',
          response.nextPeriod.budgetId,
          activeBudget?.budgetStartDay ?? 1,
          response.nextPeriod.year,
          response.nextPeriod.month
        ],
        {
          status: 'ok',
          period: response.nextPeriod,
          envelopes: response.nextEnvelopes
        }
      );
      void queryClient.invalidateQueries({ queryKey: ['period'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
      void queryClient.invalidateQueries({ queryKey: ['trends'] });
      void queryClient.invalidateQueries({ queryKey: ['goals'] });
      setIsClosingWizardOpen(false);
      setSelectedEnvelopeId(null);
      setReferenceDate(new Date(response.nextPeriod.year, response.nextPeriod.month - 1, 1));
    }
  });

  return {
    syncGoalCache,
    syncEnvelopeAndPeriodCache,
    invalidateAnalyticsAndInsights,
    createEnvelopeMutation,
    updateEnvelopeMutation,
    deleteEnvelopeMutation,
    createGoalMutation,
    updateGoalMutation,
    deleteGoalMutation,
    createGoalWithdrawalMutation,
    updateGoalWithdrawalMutation,
    deleteGoalWithdrawalMutation,
    createTransactionMutation,
    updateTransactionMutation,
    deleteTransactionMutation,
    reorderMutation,
    bulkTogglePaidMutation,
    closePeriodMutation
  };
}

```

---

## `frontend/src/hooks/useBudgetQueries.ts`

```ts
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import type { TabId } from '../components/layout/BottomNav';
import { resolveDashboardLayout } from '../features/analytics/dashboardWidgets';
import { useAuthStore } from '../store/useAuthStore';
import { fetchBudgetTrends, getPeriodAnalytics, getTagsSummary } from '../services/analytics.service';
import { listBudgets } from '../services/budget.service';
import { fetchCashFlowForecast } from '../services/calendar.service';
import { listGoals } from '../services/goal.service';
import { fetchBudgetNetWorth } from '../services/netWorth.service';
import { fetchPayeeRules } from '../services/payeeRule.service';
import { getPeriodByMonth } from '../services/period.service';
import {
  getPeriodAnomalies,
  getTransactionSuggestions,
  listTransactions
} from '../services/transaction.service';
import { fetchBudgetWeeklyHabit } from '../services/weeklyHabit.service';
import type { BudgetPeriodSummary } from '../types/budget.types';
import { computeActiveAccountBalance } from '../utils/activeBalance';

export const EMPTY_SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

export interface UseBudgetQueriesParams {
  canLoadApp: boolean;
  userId?: string;
  token: string | null;
  activeBudgetId: string | null;
  setActiveBudgetId: (id: string | null) => void;
  activeTab: TabId;
  referenceDate: Date;
  selectedEnvelopeId: string | null;
}

/**
 * Centralise toutes les requêtes TanStack Query et les sélecteurs dérivés d'Eparnio
 * (budgets, période active, enveloppes par pilier, objectifs, analyses, tendances, patrimoine,
 * anomalies, tags, point du dimanche et transactions de l'enveloppe sélectionnée).
 */
export function useBudgetQueries({
  canLoadApp,
  userId,
  token,
  activeBudgetId,
  setActiveBudgetId,
  activeTab,
  referenceDate,
  selectedEnvelopeId
}: UseBudgetQueriesParams) {
  const budgetsQuery = useQuery({
    queryKey: ['budgets', userId],
    queryFn: listBudgets,
    enabled: canLoadApp
  });

  const budgets = budgetsQuery.data ?? [];

  const activeBudget = useMemo(() => {
    if (budgets.length === 0) return null;
    return budgets.find((item) => item.id === activeBudgetId) ?? budgets[0] ?? null;
  }, [budgets, activeBudgetId]);

  const suggestionsQuery = useQuery({
    queryKey: ['transaction-suggestions', activeBudget?.id],
    queryFn: () => getTransactionSuggestions(activeBudget!.id),
    enabled: Boolean(canLoadApp && activeBudget?.id)
  });

  // Précharge les règles d'auto-catégorisation dès l'ouverture pour une suggestion instantanée dans AddExpenseSheet
  useQuery({
    queryKey: ['payee-rules', activeBudget?.id],
    queryFn: () => fetchPayeeRules(activeBudget!.id),
    enabled: Boolean(canLoadApp && activeBudget?.id),
    staleTime: 60_000
  });

  // Précharge la projection trésorerie 3 mois pour éviter tout décalage visuel (CLS) sur l'onglet Aujourd'hui
  useQuery({
    queryKey: ['cashflow-forecast', activeBudget?.id, 3, 'all', undefined],
    queryFn: () => fetchCashFlowForecast(activeBudget!.id, 3),
    enabled: Boolean(canLoadApp && activeBudget?.id),
    staleTime: 5 * 60_000
  });

  useEffect(() => {
    if (activeBudget && activeBudget.id !== activeBudgetId) {
      setActiveBudgetId(activeBudget.id);
    }
  }, [activeBudget, activeBudgetId, setActiveBudgetId]);

  const referenceYear = referenceDate.getFullYear();
  const referenceMonth = referenceDate.getMonth() + 1;
  const periodQueryKey = useMemo(
    () =>
      [
        'period',
        activeBudget?.id ?? null,
        activeBudget?.budgetStartDay ?? 1,
        referenceYear,
        referenceMonth
      ] as const,
    [activeBudget?.id, activeBudget?.budgetStartDay, referenceYear, referenceMonth]
  );

  const periodQuery = useQuery({
    queryKey: periodQueryKey,
    queryFn: () => getPeriodByMonth(activeBudget!.id, referenceYear, referenceMonth),
    enabled: canLoadApp && Boolean(activeBudget?.id)
  });

  const activePeriod = periodQuery.data?.period ?? null;
  const userPreferences = useAuthStore((state) => state.user?.preferences);
  const resolvedDashboard = useMemo(
    () => resolveDashboardLayout(userPreferences?.dashboardLayout, userPreferences?.budgetViewMode),
    [userPreferences?.dashboardLayout, userPreferences?.budgetViewMode]
  );

  const isAnomaliesEnabled =
    !resolvedDashboard.isCustom || !resolvedDashboard.hiddenSet.has('anomalies');
  const isWeeklyHabitEnabled =
    !resolvedDashboard.isCustom ||
    !resolvedDashboard.hiddenSet.has('weekly_digest') ||
    !resolvedDashboard.hiddenSet.has('habit_milestones');
  const isTrendsEnabled =
    !resolvedDashboard.isCustom || !resolvedDashboard.hiddenSet.has('trends');
  const isTagsEnabled =
    !resolvedDashboard.isCustom || !resolvedDashboard.hiddenSet.has('tags');

  const anomaliesQuery = useQuery({
    queryKey: ['period-anomalies', activePeriod?.id],
    queryFn: () => getPeriodAnomalies(activePeriod!.id),
    enabled: Boolean(canLoadApp && activePeriod?.id && activeTab === 'budget' && isAnomaliesEnabled)
  });

  const weeklyHabitQuery = useQuery({
    queryKey: ['weekly-habit', activeBudget?.id],
    queryFn: () => fetchBudgetWeeklyHabit(activeBudget!.id),
    enabled: Boolean(canLoadApp && activeBudget?.id && activeTab === 'budget' && isWeeklyHabitEnabled)
  });

  const envelopes = periodQuery.data?.envelopes ?? [];
  const summary = activePeriod?.summary ?? EMPTY_SUMMARY;

  const activeBalanceMetrics = useMemo(
    () => computeActiveAccountBalance(envelopes, summary),
    [envelopes, summary]
  );

  const incomes = useMemo(
    () => envelopes.filter((item) => item.pillar === 'income'),
    [envelopes]
  );
  const fixedCharges = useMemo(
    () => envelopes.filter((item) => item.pillar === 'fixed_charge'),
    [envelopes]
  );
  const variableEnvelopes = useMemo(
    () => envelopes.filter((item) => item.pillar === 'variable_envelope'),
    [envelopes]
  );
  const savingsEnvelopes = useMemo(
    () => envelopes.filter((item) => item.pillar === 'savings'),
    [envelopes]
  );

  const goalsQueryKey = useMemo(
    () => ['goals', activeBudget?.id ?? null] as const,
    [activeBudget?.id]
  );

  const goalsQuery = useQuery({
    queryKey: goalsQueryKey,
    queryFn: () => listGoals(activeBudget!.id),
    enabled: canLoadApp && Boolean(activeBudget?.id)
  });

  const goals = goalsQuery.data?.goals ?? [];

  const analyticsQueryKey = useMemo(
    () => ['analytics', activePeriod?.id ?? null] as const,
    [activePeriod?.id]
  );

  const trendsQuery = useQuery({
    queryKey: ['trends', activeBudget?.id, 6],
    queryFn: () => fetchBudgetTrends(activeBudget!.id, 6),
    enabled: Boolean(token && activeBudget?.id && activeTab === 'budget' && isTrendsEnabled)
  });

  const netWorthQuery = useQuery({
    queryKey: ['net-worth', activeBudget?.id],
    queryFn: () => fetchBudgetNetWorth(activeBudget!.id),
    enabled: Boolean(token && activeBudget?.id && activeTab === 'budget')
  });

  const tagsSummaryQuery = useQuery({
    queryKey: ['tags-summary', activeBudget?.id],
    queryFn: () => getTagsSummary(activeBudget!.id),
    enabled: Boolean(token && activeBudget?.id && activeTab === 'budget' && isTagsEnabled)
  });

  const analyticsQuery = useQuery({
    queryKey: analyticsQueryKey,
    queryFn: () => getPeriodAnalytics(activePeriod!.id),
    enabled: canLoadApp && Boolean(activePeriod?.id) && activeTab === 'budget'
  });

  const availableBudgetIds = useMemo(() => budgets.map((b) => b.id), [budgets]);

  const selectedEnvelope = useMemo(
    () => variableEnvelopes.find((item) => item.id === selectedEnvelopeId) ?? null,
    [variableEnvelopes, selectedEnvelopeId]
  );

  const envelopeTransactionsQueryKey = useMemo(
    () => ['transactions', activePeriod?.id ?? null, selectedEnvelope?.id ?? null] as const,
    [activePeriod?.id, selectedEnvelope?.id]
  );

  const envelopeTransactionsQuery = useQuery({
    queryKey: envelopeTransactionsQueryKey,
    queryFn: () => listTransactions(activePeriod!.id, selectedEnvelope!.id),
    enabled: canLoadApp && Boolean(activePeriod?.id && selectedEnvelope?.id)
  });

  const envelopeTransactions = envelopeTransactionsQuery.data?.transactions ?? [];

  return {
    budgetsQuery,
    budgets,
    activeBudget,
    availableBudgetIds,
    suggestionsQuery,
    referenceYear,
    referenceMonth,
    periodQueryKey,
    periodQuery,
    activePeriod,
    anomaliesQuery,
    weeklyHabitQuery,
    envelopes,
    summary,
    activeBalanceMetrics,
    incomes,
    fixedCharges,
    variableEnvelopes,
    savingsEnvelopes,
    goalsQueryKey,
    goalsQuery,
    goals,
    analyticsQueryKey,
    trendsQuery,
    netWorthQuery,
    tagsSummaryQuery,
    analyticsQuery,
    selectedEnvelope,
    envelopeTransactionsQueryKey,
    envelopeTransactionsQuery,
    envelopeTransactions
  };
}

```

---

## `frontend/src/hooks/useBudgetRealtimeSync.ts`

```ts
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { apiClient } from '../services/api';

export interface RealtimeBudgetEvent {
  type: string;
  budgetId: string;
  periodId?: string;
  actorUserId: string;
  actorName: string;
  summary: string;
  invalidateKeys: string[];
  timestamp: string;
}

export interface UseBudgetRealtimeSyncOptions {
  budgetId: string | null;
  token: string | null;
  currentUserId: string | null;
  enabled?: boolean;
  onExternalActivity?: (event: RealtimeBudgetEvent) => void;
}

/**
 * Parse un buffer SSE brut et retourne les événements `budget_update` complets + le reliquat.
 */
export function parseSseChunks(buffer: string): {
  events: RealtimeBudgetEvent[];
  remainder: string;
} {
  const blocks = buffer.split('\n\n');
  const remainder = blocks.pop() ?? '';
  const events: RealtimeBudgetEvent[] = [];

  for (const block of blocks) {
    const lines = block.split('\n');
    let eventName = '';
    const dataLines: string[] = [];

    for (const line of lines) {
      if (line.startsWith(':')) continue;
      if (line.startsWith('event:')) {
        eventName = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trim());
      }
    }

    if (eventName === 'budget_update' && dataLines.length > 0) {
      try {
        const parsed = JSON.parse(dataLines.join('\n')) as RealtimeBudgetEvent;
        if (parsed && typeof parsed.summary === 'string') {
          events.push(parsed);
        }
      } catch {
        // Ignorer les trames JSON malformées
      }
    }
  }

  return { events, remainder };
}

/**
 * Hook de synchronisation temps réel (SSE via fetch + ReadableStream)
 * compatible Render / mobile (backoff exponentiel, pause sur visibilitychange, reprise sur online).
 */
export function useBudgetRealtimeSync({
  budgetId,
  token,
  currentUserId,
  enabled = true,
  onExternalActivity
}: UseBudgetRealtimeSyncOptions): void {
  const queryClient = useQueryClient();
  const onExternalRef = useRef(onExternalActivity);
  onExternalRef.current = onExternalActivity;

  useEffect(() => {
    if (!enabled || !budgetId || !token) return;

    let cancelled = false;
    let retryDelayMs = 1000;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let activeController: AbortController | null = null;

    const baseUrl = (apiClient.defaults.baseURL ?? '/api').replace(/\/$/, '');
    const streamUrl = `${baseUrl}/budgets/${budgetId}/events`;

    const clearRetry = () => {
      if (retryTimer !== null) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
    };

    const disconnect = () => {
      clearRetry();
      if (activeController) {
        activeController.abort();
        activeController = null;
      }
    };

    const scheduleReconnect = () => {
      if (cancelled || document.visibilityState === 'hidden') return;
      clearRetry();
      const delay = retryDelayMs;
      retryDelayMs = Math.min(retryDelayMs * 2, 30_000);
      retryTimer = setTimeout(() => {
        void connect();
      }, delay);
    };

    const connect = async () => {
      if (cancelled || document.visibilityState === 'hidden') return;
      disconnect();

      const controller = new AbortController();
      activeController = controller;

      try {
        const response = await fetch(streamUrl, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'text/event-stream'
          },
          signal: controller.signal
        });

        if (!response.ok || !response.body) {
          scheduleReconnect();
          return;
        }

        retryDelayMs = 1000;
        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (!cancelled) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const { events, remainder } = parseSseChunks(buffer);
          buffer = remainder;

          for (const evt of events) {
            for (const key of evt.invalidateKeys ?? []) {
              void queryClient.invalidateQueries({ queryKey: [key] });
            }
            if (evt.actorUserId && evt.actorUserId !== currentUserId) {
              onExternalRef.current?.(evt);
            }
          }
        }

        scheduleReconnect();
      } catch {
        if (!controller.signal.aborted) {
          scheduleReconnect();
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        disconnect();
      } else {
        retryDelayMs = 1000;
        void queryClient.invalidateQueries({ queryKey: ['period'] });
        void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
        void queryClient.invalidateQueries({ queryKey: ['analytics'] });
        void connect();
      }
    };

    const handleOnline = () => {
      retryDelayMs = 1000;
      void connect();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);

    void connect();

    return () => {
      cancelled = true;
      disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
    };
  }, [budgetId, token, currentUserId, enabled, queryClient]);
}

```

---

## `frontend/src/hooks/useDelayedUnmount.ts`

```ts
import { useEffect, useState } from 'react';

/**
 * Maintient un composant monté pendant `delayMs` après passage de `isOpen` à `false`
 * afin de laisser la transition CSS de fermeture (glissement haut → bas) se jouer jusqu'au bout.
 */
export function useDelayedUnmount(isOpen: boolean, delayMs = 320): boolean {
  const [shouldMount, setShouldMount] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldMount(true);
      return;
    }
    if (!shouldMount) return;
    const timer = window.setTimeout(() => setShouldMount(false), delayMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, delayMs, shouldMount]);

  return isOpen || shouldMount;
}

```

---

## `frontend/src/hooks/useGestureHint.ts`

```ts
import { useEffect, useState } from 'react';

export type GestureHintKey =
  | 'swipe_transaction_left'
  | 'swipe_checkable_right'
  | 'drag_reorder_handle';

const STORAGE_PREFIX = 'eparnio_gesture_hint_';

function hasSeenHint(key: GestureHintKey): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    return window.localStorage.getItem(`${STORAGE_PREFIX}${key}`) === '1';
  } catch {
    return true;
  }
}

export function markGestureHintSeen(key: GestureHintKey): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, '1');
    }
  } catch {
    // Stockage indisponible
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Déclenche une micro-animation « peek » une seule fois par utilisateur
 * pour faire découvrir un geste tactile (swipe-to-action), tout en respectant `prefers-reduced-motion`.
 */
export function useGestureHint(key: GestureHintKey, enabled: boolean): boolean {
  const [shouldPeek, setShouldPeek] = useState(false);

  useEffect(() => {
    if (!enabled || prefersReducedMotion() || hasSeenHint(key)) {
      return undefined;
    }

    const startTimer = window.setTimeout(() => {
      setShouldPeek(true);
      markGestureHintSeen(key);
    }, 350);

    const stopTimer = window.setTimeout(() => {
      setShouldPeek(false);
    }, 1350);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [key, enabled]);

  return shouldPeek;
}

```

---

## `frontend/src/hooks/useInviteDeepLink.ts`

```ts
import { useEffect } from 'react';
import { extractInviteCodeFromInput } from '../services/budget.service';

export interface UseInviteDeepLinkParams {
  canLoadApp: boolean;
  joinInitialCode: string;
  setJoinInitialCode: (code: string) => void;
  setIsJoinOpen: (open: boolean) => void;
}

/**
 * Détecte un code d'invitation (?invite=...) dans l'URL ou sessionStorage
 * et ouvre automatiquement la modale de jonction dès que l'utilisateur est connecté.
 */
export function useInviteDeepLink({
  canLoadApp,
  joinInitialCode,
  setJoinInitialCode,
  setIsJoinOpen
}: UseInviteDeepLinkParams) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const inviteParam = params.get('invite');
    if (inviteParam) {
      const clean = extractInviteCodeFromInput(inviteParam);
      if (clean) {
        sessionStorage.setItem('eparnio_pending_invite', clean);
        setJoinInitialCode(clean);
      }
      params.delete('invite');
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    } else {
      const stored = sessionStorage.getItem('eparnio_pending_invite');
      if (stored) {
        setJoinInitialCode(stored);
      }
    }
  }, [setJoinInitialCode]);

  useEffect(() => {
    if (canLoadApp && joinInitialCode) {
      setIsJoinOpen(true);
    }
  }, [canLoadApp, joinInitialCode, setIsJoinOpen]);

  const handleCloseJoinSheet = () => {
    setIsJoinOpen(false);
    setJoinInitialCode('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('eparnio_pending_invite');
    }
  };

  return { handleCloseJoinSheet };
}

```

---

## `frontend/src/hooks/useMicroCoach.ts`

```ts
import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import {
  ALL_MICRO_COACH_KEYS,
  MICRO_COACH_REGISTRY,
  type MicroCoachKey
} from '../utils/microCoachRegistry';

const STORAGE_PREFIX = 'eparnio_coach_';

type Listener = () => void;
const listeners = new Set<Listener>();
const activeCandidates = new Map<MicroCoachKey, number>();
let storeVersion = 0;

function notify(): void {
  storeVersion += 1;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): number {
  return storeVersion;
}

function buildStorageKey(key: MicroCoachKey, userId?: string | null): string {
  const scope = userId && userId.trim().length > 0 ? userId.trim() : 'anon';
  return `${STORAGE_PREFIX}${scope}_${key}`;
}

export function hasSeenMicroCoach(key: MicroCoachKey, userId?: string | null): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    return window.localStorage.getItem(buildStorageKey(key, userId)) === '1';
  } catch {
    return true;
  }
}

export function markMicroCoachSeen(key: MicroCoachKey, userId?: string | null): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(buildStorageKey(key, userId), '1');
    }
  } catch {
    // Stockage indisponible
  }
  activeCandidates.delete(key);
  notify();
}

export function resetAllMicroCoaches(userId?: string | null): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      for (const key of ALL_MICRO_COACH_KEYS) {
        window.localStorage.removeItem(buildStorageKey(key, userId));
      }
    }
  } catch {
    // Stockage indisponible
  }
  notify();
}

/** Utilitaire pour les tests unitaires afin de repartir d'un état propre en mémoire. */
export function clearActiveMicroCoachCandidates(): void {
  activeCandidates.clear();
  notify();
}

function getWinningCandidateKey(userId?: string | null): MicroCoachKey | null {
  let winner: MicroCoachKey | null = null;
  let bestPriority = Number.POSITIVE_INFINITY;

  for (const [candidateKey, count] of activeCandidates.entries()) {
    if (count <= 0) continue;
    if (hasSeenMicroCoach(candidateKey, userId)) continue;
    const priority = MICRO_COACH_REGISTRY[candidateKey]?.priority ?? 999;
    if (priority < bestPriority) {
      bestPriority = priority;
      winner = candidateKey;
    }
  }

  return winner;
}

export interface UseMicroCoachResult {
  isVisible: boolean;
  dismiss: () => void;
}

/**
 * Gère un micro-coach contextuel « Just-in-Time » :
 * - Affiché une seule fois par utilisateur (`localStorage` scopé par `userId`),
 * - Au maximum 1 micro-coach visible simultanément sur l'écran (sélection par priorité).
 */
export function useMicroCoach(
  key: MicroCoachKey,
  enabled: boolean,
  explicitUserId?: string | null
): UseMicroCoachResult {
  const storeUserId = useAuthStore((state) => state.user?.id ?? null);
  const userId = explicitUserId !== undefined ? explicitUserId : storeUserId;

  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    if (!enabled || hasSeenMicroCoach(key, userId)) {
      return undefined;
    }

    activeCandidates.set(key, (activeCandidates.get(key) ?? 0) + 1);
    notify();

    return () => {
      const nextCount = (activeCandidates.get(key) ?? 1) - 1;
      if (nextCount <= 0) {
        activeCandidates.delete(key);
      } else {
        activeCandidates.set(key, nextCount);
      }
      notify();
    };
  }, [key, enabled, userId]);

  const dismiss = useCallback(() => {
    markMicroCoachSeen(key, userId);
  }, [key, userId]);

  const isVisible =
    enabled && !hasSeenMicroCoach(key, userId) && getWinningCandidateKey(userId) === key;

  return { isVisible, dismiss };
}

```

---

## `frontend/src/hooks/useOfflineSync.ts`

```ts
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import {
  getOfflineQueue,
  OFFLINE_QUEUE_CHANGE_EVENT,
  removeOfflineAction,
  updateOfflineAction,
  type OfflineAction
} from '../utils/offlineQueue';
import { recordLastSyncTimestamp } from '../utils/pwaDiagnostics';

const TERMINAL_HTTP_STATUSES = new Set([400, 403, 404, 409, 422, 423]);
const CONFLICT_HTTP_STATUSES = new Set([404, 409, 423]);

interface AxiosLikeError {
  message?: string;
  response?: {
    status?: number;
    data?: {
      message?: string;
      error?: string;
    };
  };
}

function extractErrorDetails(error: unknown): { status?: number; message?: string } {
  const err = error as AxiosLikeError | null | undefined;
  const status = err?.response?.status;
  const serverMessage = err?.response?.data?.message ?? err?.response?.data?.error;
  const message =
    typeof serverMessage === 'string' && serverMessage.trim().length > 0
      ? serverMessage.trim()
      : typeof err?.message === 'string' && err.message.trim().length > 0
        ? err.message.trim()
        : undefined;
  return { status, message };
}

/**
 * Hook gérant la détection réseau (online/offline), l'état réactif de la file hors-ligne
 * et la synchronisation résiliente (anti-doublon, gestion des conflits sans blocage).
 */
export function useOfflineSync() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);
  const token = useAuthStore((state) => state.token);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [actions, setActions] = useState<OfflineAction[]>(() => getOfflineQueue(userId));
  const [isSyncing, setIsSyncing] = useState(false);
  const isSyncingRef = useRef(false);

  const refreshQueue = useCallback(() => {
    setActions(getOfflineQueue(userId));
  }, [userId]);

  useEffect(() => {
    refreshQueue();
  }, [refreshQueue]);

  const pendingCount = useMemo(
    () => actions.filter((action) => action.status === 'pending').length,
    [actions]
  );

  const conflictCount = useMemo(
    () => actions.filter((action) => action.status === 'conflict' || action.status === 'failed').length,
    [actions]
  );

  const syncQueue = useCallback(
    async (options?: { onlyId?: string }) => {
      if (isSyncingRef.current) {
        return;
      }
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        refreshQueue();
        return;
      }

      const queue = getOfflineQueue(userId);
      const targets = options?.onlyId
        ? queue.filter((action) => action.id === options.onlyId)
        : queue.filter((action) => action.status === 'pending');

      if (targets.length === 0) {
        refreshQueue();
        return;
      }

      isSyncingRef.current = true;
      setIsSyncing(true);
      let succeededCount = 0;

      try {
        for (const action of targets) {
          try {
            await apiClient.request({
              method: action.method,
              url: action.url,
              data: action.payload,
              ...(action.method === 'POST'
                ? { headers: { 'X-Idempotency-Key': action.id } }
                : {})
            });
            removeOfflineAction(action.id);
            succeededCount += 1;
          } catch (error) {
            const { status, message } = extractErrorDetails(error);
            if (typeof status === 'number' && TERMINAL_HTTP_STATUSES.has(status)) {
              const nextStatus = CONFLICT_HTTP_STATUSES.has(status) ? 'conflict' : 'failed';
              updateOfflineAction(action.id, {
                status: nextStatus,
                httpStatus: status,
                lastError: message,
                retryCount: action.retryCount + 1
              });
              // Ne pas bloquer les actions suivantes valides (pas de head-of-line blocking)
              continue;
            }

            // Erreur réseau, 5xx, 429 ou 401 : on conserve en pending et on interrompt ce cycle
            updateOfflineAction(action.id, {
              retryCount: action.retryCount + 1,
              httpStatus: status,
              lastError: message
            });
            break;
          }
        }

        if (succeededCount > 0) {
          recordLastSyncTimestamp();
          await queryClient.invalidateQueries();
        }
      } finally {
        refreshQueue();
        isSyncingRef.current = false;
        setIsSyncing(false);
      }
    },
    [queryClient, refreshQueue, userId]
  );

  const retryAction = useCallback(
    async (id: string) => {
      updateOfflineAction(id, {
        status: 'pending',
        lastError: undefined,
        httpStatus: undefined
      });
      await syncQueue({ onlyId: id });
    },
    [syncQueue]
  );

  const discardAction = useCallback((id: string) => {
    removeOfflineAction(id);
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      void syncQueue();
    };
    const handleOffline = () => {
      setIsOnline(false);
      refreshQueue();
    };
    const handleQueueChange = () => {
      refreshQueue();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener(OFFLINE_QUEUE_CHANGE_EVENT, handleQueueChange);
    window.addEventListener('storage', handleQueueChange);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener(OFFLINE_QUEUE_CHANGE_EVENT, handleQueueChange);
      window.removeEventListener('storage', handleQueueChange);
    };
  }, [refreshQueue, syncQueue]);

  // Synchronisation automatique dès que la session JWT est restaurée après un démarrage à froid hors-ligne
  useEffect(() => {
    if (isOnline && Boolean(token) && pendingCount > 0) {
      void syncQueue();
    }
  }, [isOnline, token, pendingCount, syncQueue]);

  return {
    isOnline,
    actions,
    pendingCount,
    conflictCount,
    totalCount: actions.length,
    isSyncing,
    syncQueue,
    retryAction,
    discardAction,
    refreshCount: refreshQueue
  };
}

```

---

## `frontend/src/hooks/usePerfectZeroCelebration.ts`

```ts
import { useEffect, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

const STORAGE_KEY_PREFIX = 'eparnio:perfect-zero-celebrated:';

export interface UsePerfectZeroCelebrationOptions {
  periodId?: string;
  remainingToAllocate: number;
  plannedIncome?: number;
  isPeriodClosed?: boolean;
  durationMs?: number;
}

export interface PerfectZeroCelebrationState {
  isCelebrating: boolean;
  showConfetti: boolean;
}

function hasCelebratedPeriod(periodId: string): boolean {
  try {
    return window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${periodId}`) === '1';
  } catch {
    return false;
  }
}

function markPeriodCelebrated(periodId: string): void {
  try {
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${periodId}`, '1');
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Déclenche une micro-célébration unique par période (haptique + shimmer + micro-confettis)
 * lorsque le budget atteint exactement 0,00 € restant à répartir pour la première fois du mois.
 */
export function usePerfectZeroCelebration({
  periodId,
  remainingToAllocate,
  plannedIncome = 0,
  isPeriodClosed = false,
  durationMs = 2200
}: UsePerfectZeroCelebrationOptions): PerfectZeroCelebrationState {
  const [state, setState] = useState<PerfectZeroCelebrationState>({
    isCelebrating: false,
    showConfetti: false
  });

  const isPerfectZero =
    Boolean(periodId) &&
    !isPeriodClosed &&
    plannedIncome >= 0.01 &&
    Math.abs(remainingToAllocate) < 0.01;

  useEffect(() => {
    if (!isPerfectZero || !periodId) return;
    if (hasCelebratedPeriod(periodId)) return;

    markPeriodCelebrated(periodId);
    triggerHaptic('success');

    const reducedMotion = prefersReducedMotion();
    setState({
      isCelebrating: true,
      showConfetti: !reducedMotion
    });

    const timer = window.setTimeout(() => {
      setState({ isCelebrating: false, showConfetti: false });
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [isPerfectZero, periodId, durationMs]);

  return state;
}

```

---

## `frontend/src/hooks/usePrivacyMode.ts`

```ts
import { useCallback, useEffect, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

const STORAGE_KEY = 'eparnio_privacy_mode';

function readInitialPrivacyMode(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Gère le Mode Discret / Confidentialité (floutage instantané des montants)
 * avec persistance locale (`localStorage`), classe globale `privacy-mode` sur `<html>`
 * et raccourci clavier `Alt + H`.
 */
export function usePrivacyMode() {
  const [isPrivacyMode, setIsPrivacyMode] = useState<boolean>(readInitialPrivacyMode);

  useEffect(() => {
    document.documentElement.classList.toggle('privacy-mode', isPrivacyMode);
    try {
      localStorage.setItem(STORAGE_KEY, String(isPrivacyMode));
    } catch {
      // Stockage local indisponible (navigation privée stricte)
    }
  }, [isPrivacyMode]);

  const togglePrivacyMode = useCallback(() => {
    triggerHaptic('light');
    setIsPrivacyMode((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key.toLowerCase() !== 'h') return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      togglePrivacyMode();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePrivacyMode]);

  return {
    isPrivacyMode,
    setIsPrivacyMode,
    togglePrivacyMode
  };
}

```

---

## `frontend/src/hooks/usePullToRefresh.ts`

```ts
import { useCallback, useRef, useState, type TouchEvent } from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface UsePullToRefreshOptions {
  onRefresh?: () => Promise<void> | void;
  disabled?: boolean;
  thresholdPx?: number;
  maxPullPx?: number;
}

export interface UsePullToRefreshResult {
  pullDistance: number;
  isPulling: boolean;
  isRefreshing: boolean;
  isReadyToRefresh: boolean;
  handlers: {
    onTouchStart: (event: TouchEvent<HTMLElement>) => void;
    onTouchMove: (event: TouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
  };
}

/**
 * Hook tactile Pull-to-Refresh Mobile-First :
 * s'active uniquement quand `window.scrollY <= 0`, avec amortissement élastique
 * et retour haptique léger unique au franchissement du seuil.
 */
export function usePullToRefresh({
  onRefresh,
  disabled = false,
  thresholdPx = 56,
  maxPullPx = 78
}: UsePullToRefreshOptions): UsePullToRefreshResult {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startYRef = useRef<number | null>(null);
  const hasTriggeredHapticRef = useRef(false);
  const isRefreshingRef = useRef(false);

  const resetPull = useCallback(() => {
    startYRef.current = null;
    hasTriggeredHapticRef.current = false;
    setPullDistance(0);
  }, []);

  const onTouchStart = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (disabled || !onRefresh || isRefreshingRef.current) {
        return;
      }
      if (typeof window !== 'undefined' && window.scrollY > 0) {
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;
      startYRef.current = touch.clientY;
      hasTriggeredHapticRef.current = false;
    },
    [disabled, onRefresh]
  );

  const onTouchMove = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (startYRef.current === null || disabled || !onRefresh || isRefreshingRef.current) {
        return;
      }
      if (typeof window !== 'undefined' && window.scrollY > 0) {
        resetPull();
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;

      const rawDelta = touch.clientY - startYRef.current;
      if (rawDelta <= 0) {
        setPullDistance(0);
        hasTriggeredHapticRef.current = false;
        return;
      }

      const damped = Math.min(rawDelta * 0.45, maxPullPx);
      setPullDistance(damped);

      if (damped >= thresholdPx && !hasTriggeredHapticRef.current) {
        hasTriggeredHapticRef.current = true;
        triggerHaptic('light');
      } else if (damped < thresholdPx && hasTriggeredHapticRef.current) {
        hasTriggeredHapticRef.current = false;
      }
    },
    [disabled, maxPullPx, onRefresh, resetPull, thresholdPx]
  );

  const finishGesture = useCallback(() => {
    if (startYRef.current === null) {
      return;
    }
    const shouldRefresh = pullDistance >= thresholdPx && Boolean(onRefresh) && !isRefreshingRef.current;
    startYRef.current = null;
    hasTriggeredHapticRef.current = false;

    if (!shouldRefresh || !onRefresh) {
      setPullDistance(0);
      return;
    }

    isRefreshingRef.current = true;
    setIsRefreshing(true);
    setPullDistance(thresholdPx);

    Promise.resolve(onRefresh())
      .catch(() => {
        // Erreurs réseau gérées par React Query
      })
      .finally(() => {
        isRefreshingRef.current = false;
        setIsRefreshing(false);
        setPullDistance(0);
      });
  }, [onRefresh, pullDistance, thresholdPx]);

  return {
    pullDistance,
    isPulling: pullDistance > 0,
    isRefreshing,
    isReadyToRefresh: pullDistance >= thresholdPx,
    handlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd: finishGesture,
      onTouchCancel: resetPull
    }
  };
}

```

---

## `frontend/src/hooks/usePwaInstall.ts`

```ts
import { useCallback, useEffect, useState } from 'react';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt: () => Promise<void>;
}

const DISMISSED_STORAGE_KEY = 'eparnio-pwa-install-dismissed';

function checkIsStandalone(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const nav = window.navigator as Navigator & { standalone?: boolean };
  const matchStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  return Boolean(nav.standalone || matchStandalone);
}

function checkIsIosSafari(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const ua = window.navigator.userAgent;
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isWebkit = /webkit/i.test(ua);
  const isOtherBrowser = /crios|fxios|edgios|opios/i.test(ua);
  return isIos && isWebkit && !isOtherBrowser;
}

/**
 * Hook gérant l'installation PWA sur mobile :
 * - Intercepte `beforeinstallprompt` sur Android / Chrome / Edge
 * - Détecte iOS Safari pour afficher le guide « Sur l'écran d'accueil »
 * - Masque le bandeau si l'app est déjà installée ou si l'utilisateur l'a fermé
 */
export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(() => checkIsStandalone());
  const [isIosSafari] = useState<boolean>(() => checkIsIosSafari());
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return window.localStorage.getItem(DISMISSED_STORAGE_KEY) === 'true';
  });

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) {
      return false;
    }
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome === 'accepted') {
      setIsStandalone(true);
      return true;
    }
    return false;
  }, [deferredPrompt]);

  const dismiss = useCallback(() => {
    setIsDismissed(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(DISMISSED_STORAGE_KEY, 'true');
    }
  }, []);

  return {
    canInstall: Boolean(deferredPrompt),
    isIosSafari,
    isStandalone,
    isDismissed,
    promptInstall,
    dismiss
  };
}

```

---

## `frontend/src/hooks/useQuickAddDeepLink.ts`

```ts
import { useEffect } from 'react';
import { subscribeNativeAppUrlOpen } from '../utils/androidWidgetBridge';
import {
  clearQuickAddUrl,
  consumePendingQuickAddPrefill,
  parseNativeQuickAddUrl,
  parseQuickAddUrlParams,
  savePendingQuickAddPrefill,
  type QuickAddPrefill
} from '../utils/quickAddDeepLink';

interface UseQuickAddDeepLinkParams {
  canLoadApp: boolean;
  availableBudgetIds: string[];
  onSelectBudget: (budgetId: string) => void;
  onOpenQuickAdd: (prefill: QuickAddPrefill) => void;
}

/**
 * Intercepte les deep-links `/quick-add` (Web / PWA) et `eparnio://quick-add` (Widgets Android),
 * bascule sur `budgetId` si demandé et ouvre la saisie rapide pré-remplie.
 */
export function useQuickAddDeepLink({
  canLoadApp,
  availableBudgetIds,
  onSelectBudget,
  onOpenQuickAdd
}: UseQuickAddDeepLinkParams): void {
  // 1. Deep-link Web au chargement (/quick-add?...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlPrefill = parseQuickAddUrlParams(window.location.pathname, window.location.search);
    if (!urlPrefill) return;

    clearQuickAddUrl();
    if (!canLoadApp) {
      savePendingQuickAddPrefill(urlPrefill);
      return;
    }

    if (urlPrefill.budgetId && availableBudgetIds.includes(urlPrefill.budgetId)) {
      onSelectBudget(urlPrefill.budgetId);
    }
    onOpenQuickAdd(urlPrefill);
  }, [canLoadApp, availableBudgetIds, onSelectBudget, onOpenQuickAdd]);

  // 2. Consommation d'un deep-link mis en attente pendant la reconnexion
  useEffect(() => {
    if (!canLoadApp) return;
    const pending = consumePendingQuickAddPrefill();
    if (!pending) return;

    if (pending.budgetId && availableBudgetIds.includes(pending.budgetId)) {
      onSelectBudget(pending.budgetId);
    }
    onOpenQuickAdd(pending);
  }, [canLoadApp, availableBudgetIds, onSelectBudget, onOpenQuickAdd]);

  // 3. Deep-links natifs Android (eparnio://quick-add?...) depuis les widgets
  useEffect(() => {
    return subscribeNativeAppUrlOpen((rawUrl) => {
      const prefill = parseNativeQuickAddUrl(rawUrl);
      if (!prefill) return;

      if (!canLoadApp) {
        savePendingQuickAddPrefill(prefill);
        return;
      }

      if (prefill.budgetId && availableBudgetIds.includes(prefill.budgetId)) {
        onSelectBudget(prefill.budgetId);
      }
      onOpenQuickAdd(prefill);
    });
  }, [canLoadApp, availableBudgetIds, onSelectBudget, onOpenQuickAdd]);
}

```

---

## `frontend/src/hooks/useReceiptScanner.ts`

```ts
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ParsedReceipt } from '../utils/parseReceiptText';
import { scanReceiptFile } from '../utils/receiptOcr';

export interface UseReceiptScannerReturn {
  scanFile: (file: File) => Promise<ParsedReceipt | null>;
  cancelScan: () => void;
  reset: () => void;
  isScanning: boolean;
  progress: number;
  error: string | null;
  lastResult: ParsedReceipt | null;
}

export function useReceiptScanner(): UseReceiptScannerReturn {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<ParsedReceipt | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancelScan = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsScanning(false);
    setProgress(0);
  }, []);

  const reset = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsScanning(false);
    setProgress(0);
    setError(null);
    setLastResult(null);
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const scanFile = useCallback(async (file: File): Promise<ParsedReceipt | null> => {
    if (!file.type.startsWith('image/')) {
      setError('Veuillez sélectionner une image (photo de ticket de caisse).');
      return null;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsScanning(true);
    setProgress(5);
    setError(null);

    try {
      const parsed = await scanReceiptFile(file, {
        signal: controller.signal,
        onProgress: (pct) => setProgress(pct)
      });

      if (controller.signal.aborted) {
        return null;
      }

      setLastResult(parsed);

      if (parsed.amount === null && !parsed.merchant && !parsed.date) {
        setError(
          'Impossible de lire le ticket. Essayez avec une photo plus nette et bien éclairée.'
        );
      }

      return parsed;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return null;
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Erreur lors de la lecture du ticket. Vérifiez la photo et réessayez.';
      setError(message);
      return null;
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsScanning(false);
      }
    }
  }, []);

  return {
    scanFile,
    cancelScan,
    reset,
    isScanning,
    progress,
    error,
    lastResult
  };
}

```

---

## `frontend/src/hooks/useReminders.ts`

```ts
import { useCallback, useState } from 'react';

export type ReminderFrequency = 'daily' | 'weekly';

export interface ReminderSettings {
  enabled: boolean;
  frequency: ReminderFrequency;
}

const REMINDERS_STORAGE_KEY = 'eparnio-reminders';

function loadReminderSettings(): ReminderSettings {
  if (typeof window === 'undefined') {
    return { enabled: false, frequency: 'daily' };
  }
  try {
    const raw = window.localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!raw) {
      return { enabled: false, frequency: 'daily' };
    }
    const parsed = JSON.parse(raw) as Partial<ReminderSettings>;
    return {
      enabled: Boolean(parsed.enabled),
      frequency: parsed.frequency === 'weekly' ? 'weekly' : 'daily'
    };
  } catch {
    return { enabled: false, frequency: 'daily' };
  }
}

/**
 * Hook gérant les préférences de rappels locaux PWA (API Notification + localStorage).
 */
export function useReminders() {
  const [settings, setSettings] = useState<ReminderSettings>(() => loadReminderSettings());
  const isSupported = typeof window !== 'undefined' && 'Notification' in window;

  const saveSettings = useCallback((next: ReminderSettings) => {
    setSettings(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(next));
    }
  }, []);

  const enableReminders = useCallback(
    async (frequency: ReminderFrequency = settings.frequency): Promise<boolean> => {
      if (!isSupported) {
        return false;
      }
      let permission = window.Notification.permission;
      if (permission === 'default') {
        permission = await window.Notification.requestPermission();
      }
      if (permission !== 'granted') {
        return false;
      }
      saveSettings({ enabled: true, frequency });
      return true;
    },
    [isSupported, saveSettings, settings.frequency]
  );

  const disableReminders = useCallback(() => {
    saveSettings({ enabled: false, frequency: settings.frequency });
  }, [saveSettings, settings.frequency]);

  const setFrequency = useCallback(
    (frequency: ReminderFrequency) => {
      saveSettings({ enabled: settings.enabled, frequency });
    },
    [saveSettings, settings.enabled]
  );

  return {
    isSupported,
    enabled: settings.enabled,
    frequency: settings.frequency,
    enableReminders,
    disableReminders,
    setFrequency
  };
}

```

---

## `frontend/src/hooks/useSavingsMilestone.ts`

```ts
import { useEffect, useRef, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

export type SavingsMilestone = 25 | 50 | 75;

const STORAGE_KEY_PREFIX = 'eparnio:savings-milestone:';

export interface UseSavingsMilestoneOptions {
  goalId: string;
  currentAmount: number;
  targetAmount: number;
  durationMs?: number;
}

export function resolveIntermediateMilestone(
  currentAmount: number,
  targetAmount: number
): SavingsMilestone | null {
  if (targetAmount <= 0 || currentAmount <= 0 || currentAmount >= targetAmount) {
    return null;
  }
  const pct = (currentAmount / targetAmount) * 100;
  if (pct >= 75) return 75;
  if (pct >= 50) return 50;
  if (pct >= 25) return 25;
  return null;
}

function getLastCelebratedMilestone(goalId: string): number {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${goalId}`);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function setLastCelebratedMilestone(goalId: string, milestone: SavingsMilestone): void {
  try {
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${goalId}`, String(milestone));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

/**
 * Détecte le franchissement d'un palier intermédiaire d'épargne (25 %, 50 %, 75 %)
 * lors d'une progression réelle, déclenche un retour haptique `success` et retourne
 * le palier actif pendant quelques secondes pour afficher un message d'encouragement.
 */
export function useSavingsMilestone({
  goalId,
  currentAmount,
  targetAmount,
  durationMs = 4000
}: UseSavingsMilestoneOptions): SavingsMilestone | null {
  const [activeMilestone, setActiveMilestone] = useState<SavingsMilestone | null>(null);
  const currentPct = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
  const prevPctRef = useRef<number>(currentPct);
  const prevGoalIdRef = useRef<string>(goalId);

  useEffect(() => {
    if (prevGoalIdRef.current !== goalId) {
      prevGoalIdRef.current = goalId;
      prevPctRef.current = currentPct;
      setActiveMilestone(null);
      return undefined;
    }

    const prevPct = prevPctRef.current;
    prevPctRef.current = currentPct;

    if (currentPct <= prevPct) {
      return undefined;
    }

    const milestone = resolveIntermediateMilestone(currentAmount, targetAmount);
    if (!milestone) {
      return undefined;
    }

    const lastCelebrated = getLastCelebratedMilestone(goalId);
    if (milestone <= lastCelebrated) {
      return undefined;
    }

    setLastCelebratedMilestone(goalId, milestone);
    triggerHaptic('success');
    setActiveMilestone(milestone);

    const timer = window.setTimeout(() => {
      setActiveMilestone(null);
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [goalId, currentAmount, targetAmount, currentPct, durationMs]);

  return activeMilestone;
}

```

---

## `frontend/src/hooks/useSessionRestore.ts`

```ts
import { useEffect, useState } from 'react';
import { attemptSilentRefresh } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Gère la restauration silencieuse de la session via le cookie HttpOnly
 * (rafraîchissement de page ou retour en ligne) et calcule `canLoadApp`.
 */
export function useSessionRestore(params: {
  isOnline: boolean;
  isAuthenticated: boolean;
  user: { hasCompletedOnboarding?: boolean } | null;
  token: string | null;
}) {
  const { isOnline, isAuthenticated, user, token } = params;
  const isOfflineCachedSession = Boolean(!isOnline && isAuthenticated && user && !token);
  const needsSessionRestore = Boolean(isOnline && isAuthenticated && user && !token);
  const [isRestoringSession, setIsRestoringSession] = useState<boolean>(needsSessionRestore);

  useEffect(() => {
    if (!needsSessionRestore) {
      setIsRestoringSession(false);
      return;
    }
    let cancelled = false;
    setIsRestoringSession(true);
    void attemptSilentRefresh()
      .then((refreshedToken) => {
        if (cancelled) return;
        if (!refreshedToken) {
          useAuthStore.getState().clearSession();
        }
        setIsRestoringSession(false);
      })
      .catch(() => {
        if (!cancelled) {
          useAuthStore.getState().clearSession();
          setIsRestoringSession(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [needsSessionRestore]);

  const canLoadApp = Boolean(
    isAuthenticated && user && (token || isOfflineCachedSession) && user.hasCompletedOnboarding
  );

  return {
    isOfflineCachedSession,
    needsSessionRestore,
    isRestoringSession,
    canLoadApp
  };
}

```

---

## `frontend/src/hooks/useSpeechRecognition.ts`

```ts
import { useCallback, useEffect, useRef, useState } from 'react';
import { getIntlLocale } from '../i18n';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function mapSpeechErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
      return "Accès au micro refusé. Autorisez le micro dans votre navigateur ou utilisez la saisie texte ci-dessus.";
    case 'no-speech':
      return 'Aucune voix détectée. Réessayez ou tapez votre dépense.';
    case 'network':
      return 'La dictée vocale nécessite une connexion sur cet appareil. La saisie texte reste 100 % hors-ligne.';
    case 'audio-capture':
      return 'Aucun microphone détecté sur cet appareil.';
    default:
      return 'Impossible de démarrer la dictée vocale.';
  }
}

export interface UseSpeechRecognitionOptions {
  lang?: string;
  onFinalTranscript?: (transcript: string) => void;
}

export interface UseSpeechRecognitionResult {
  isSupported: boolean;
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export function useSpeechRecognition(
  options: UseSpeechRecognitionOptions = {}
): UseSpeechRecognitionResult {
  const { lang = getIntlLocale(), onFinalTranscript } = options;
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const onFinalRef = useRef(onFinalTranscript);
  onFinalRef.current = onFinalTranscript;

  const isSupported = getSpeechRecognitionConstructor() !== null;
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignorer si déjà arrêté
      }
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setError(null);
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      setError('La dictée vocale n’est pas prise en charge par ce navigateur.');
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignorer
      }
    }

    setError(null);
    setInterimTranscript('');

    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let finalText = '';
      let interimText = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        const text = res[0]?.transcript ?? '';
        if (res.isFinal) {
          finalText += text;
        } else {
          interimText += text;
        }
      }

      setInterimTranscript(interimText.trim());

      if (finalText.trim()) {
        const cleaned = finalText.trim();
        setTranscript(cleaned);
        setInterimTranscript('');
        onFinalRef.current?.(cleaned);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      if (event.error !== 'aborted') {
        setError(mapSpeechErrorMessage(event.error));
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript('');
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setError('Impossible de démarrer la dictée vocale.');
      setIsListening(false);
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignorer
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript
  };
}

```

---

## `frontend/src/hooks/useTouchDragReorder.ts`

```ts
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent
} from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface DragOffset {
  x: number;
  y: number;
}

export interface UseTouchDragReorderOptions {
  items: readonly string[];
  onReorder: (orderedIds: string[]) => void;
  disabled?: boolean;
  /** 'y' pour les listes verticales, 'both' pour les grilles 2 colonnes. */
  axis?: 'y' | 'both';
}

/**
 * Déplace `fromId` à la position de `toId` dans une liste d'identifiants.
 */
export function reorderIds(ids: readonly string[], fromId: string, toId: string): string[] {
  const fromIndex = ids.indexOf(fromId);
  const toIndex = ids.indexOf(toId);
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
    return [...ids];
  }
  const next = [...ids];
  const [moved] = next.splice(fromIndex, 1);
  if (moved === undefined) return [...ids];
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Moteur léger de Drag & Drop tactile (Pointer Events) avec retour haptique
 * et support clavier accessible (↑ / ↓ sur la poignée).
 */
export function useTouchDragReorder({
  items,
  onReorder,
  disabled = false,
  axis = 'y'
}: UseTouchDragReorderOptions) {
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const dragStateRef = useRef<{
    id: string;
    pointerId: number;
    startX: number;
    startY: number;
    overId: string;
  } | null>(null);

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<DragOffset>({ x: 0, y: 0 });

  const registerItemRef = useCallback((id: string) => {
    return (node: HTMLElement | null) => {
      if (node) {
        itemRefs.current.set(id, node);
      } else {
        itemRefs.current.delete(id);
      }
    };
  }, []);

  const findTargetIdAtPoint = useCallback(
    (clientX: number, clientY: number, fallbackId: string): string => {
      let bestId = fallbackId;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const id of items) {
        const el = itemRefs.current.get(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;

        const insideY = clientY >= rect.top && clientY <= rect.bottom;
        const insideX = axis === 'y' || (clientX >= rect.left && clientX <= rect.right);
        if (insideX && insideY) {
          return id;
        }

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist =
          axis === 'y'
            ? Math.abs(clientY - centerY)
            : Math.hypot(clientX - centerX, clientY - centerY);

        if (dist < bestDistance) {
          bestDistance = dist;
          bestId = id;
        }
      }

      return bestId;
    },
    [axis, items]
  );

  const resetDrag = useCallback(() => {
    dragStateRef.current = null;
    setDraggingId(null);
    setOverId(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (id: string) => (event: PointerEvent<HTMLElement>) => {
      if (disabled || items.length < 2) return;
      if (event.button !== 0 && event.pointerType === 'mouse') return;

      event.preventDefault();
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      } catch {
        // Ignore capture errors in synthetic test environments
      }

      dragStateRef.current = {
        id,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        overId: id
      };

      setDraggingId(id);
      setOverId(id);
      setDragOffset({ x: 0, y: 0 });
      triggerHaptic('light');
    },
    [disabled, items.length]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;

      event.preventDefault();
      const dx = axis === 'both' ? event.clientX - active.startX : 0;
      const dy = event.clientY - active.startY;
      setDragOffset({ x: dx, y: dy });

      const nextOverId = findTargetIdAtPoint(event.clientX, event.clientY, active.overId);
      if (nextOverId !== active.overId) {
        active.overId = nextOverId;
        setOverId(nextOverId);
        triggerHaptic('light');
      }
    },
    [axis, findTargetIdAtPoint]
  );

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;

      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
      } catch {
        // Ignore release errors
      }

      const targetId = active.overId;
      const sourceId = active.id;
      resetDrag();

      if (targetId && targetId !== sourceId) {
        const nextOrder = reorderIds(items, sourceId, targetId);
        onReorder(nextOrder);
      }
    },
    [items, onReorder, resetDrag]
  );

  const handlePointerCancel = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;
      resetDrag();
    },
    [resetDrag]
  );

  const handleKeyDown = useCallback(
    (id: string) => (event: KeyboardEvent<HTMLElement>) => {
      if (disabled || items.length < 2) return;
      const currentIndex = items.indexOf(id);
      if (currentIndex === -1) return;

      let targetIndex: number | null = null;
      if (event.key === 'ArrowUp' || (axis === 'both' && event.key === 'ArrowLeft')) {
        targetIndex = currentIndex - 1;
      } else if (event.key === 'ArrowDown' || (axis === 'both' && event.key === 'ArrowRight')) {
        targetIndex = currentIndex + 1;
      }

      if (targetIndex === null || targetIndex < 0 || targetIndex >= items.length) return;
      event.preventDefault();
      const targetId = items[targetIndex];
      if (!targetId) return;
      triggerHaptic('light');
      onReorder(reorderIds(items, id, targetId));
    },
    [axis, disabled, items, onReorder]
  );

  const getHandleProps = useCallback(
    (id: string) => ({
      onPointerDown: handlePointerDown(id),
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onKeyDown: handleKeyDown(id),
      style: { touchAction: 'none' as const }
    }),
    [handleKeyDown, handlePointerCancel, handlePointerDown, handlePointerMove, handlePointerUp]
  );

  const isDragging = draggingId !== null;

  return useMemo(
    () => ({
      draggingId,
      overId,
      dragOffset,
      isDragging,
      registerItemRef,
      getHandleProps
    }),
    [dragOffset, draggingId, getHandleProps, isDragging, overId, registerItemRef]
  );
}

```

---

## `frontend/src/hooks/useUndoableAction.ts`

```ts
import { useCallback, useEffect, useRef, useState } from 'react';

export interface UndoableToastState {
  message: string;
  actionLabel?: string;
  durationMs: number;
  hasAction: boolean;
}

interface PendingUndo {
  timerId: number;
  onUndo: () => void;
  onCommit?: () => void;
}

/**
 * Gère un toast global supportant à la fois les messages simples (3s)
 * et les actions annulables (« Undo » pendant 5s, ex. suppression de transaction ou pointage).
 */
export function useUndoableAction() {
  const [toast, setToast] = useState<UndoableToastState | null>(null);
  const pendingRef = useRef<PendingUndo | null>(null);

  const flushPendingCommit = useCallback(() => {
    const current = pendingRef.current;
    if (!current) return;
    window.clearTimeout(current.timerId);
    pendingRef.current = null;
    current.onCommit?.();
  }, []);

  const dismiss = useCallback(() => {
    flushPendingCommit();
    setToast(null);
  }, [flushPendingCommit]);

  const showMessage = useCallback(
    (message: string, durationMs = 3000) => {
      flushPendingCommit();
      const timerId = window.setTimeout(() => {
        pendingRef.current = null;
        setToast(null);
      }, durationMs);
      pendingRef.current = { timerId, onUndo: () => {} };
      setToast({ message, durationMs, hasAction: false });
    },
    [flushPendingCommit]
  );

  const triggerUndoable = useCallback(
    (options: {
      message: string;
      actionLabel?: string;
      durationMs?: number;
      onUndo: () => void;
      onCommit?: () => void;
    }) => {
      flushPendingCommit();
      const durationMs = options.durationMs ?? 5000;
      const timerId = window.setTimeout(() => {
        const current = pendingRef.current;
        pendingRef.current = null;
        setToast(null);
        current?.onCommit?.();
      }, durationMs);

      pendingRef.current = {
        timerId,
        onUndo: options.onUndo,
        onCommit: options.onCommit
      };

      setToast({
        message: options.message,
        actionLabel: options.actionLabel ?? 'Annuler',
        durationMs,
        hasAction: true
      });
    },
    [flushPendingCommit]
  );

  const handleUndo = useCallback(() => {
    const current = pendingRef.current;
    if (!current) return;
    window.clearTimeout(current.timerId);
    pendingRef.current = null;
    setToast(null);
    current.onUndo();
  }, []);

  useEffect(() => {
    return () => {
      const current = pendingRef.current;
      if (current) {
        window.clearTimeout(current.timerId);
        pendingRef.current = null;
        current.onCommit?.();
      }
    };
  }, []);

  return {
    toast,
    showMessage,
    triggerUndoable,
    handleUndo,
    dismiss
  };
}

```

---

## `frontend/src/services/activity.service.ts`

```ts
import { apiClient } from './api';

export interface BudgetActivityItem {
  id: string;
  budgetId: string;
  actorUserId: string;
  actorName: string;
  actionType: string;
  summary: string;
  createdAt: string;
}

export interface BudgetActivityResponse {
  status: 'ok';
  items: BudgetActivityItem[];
  hasMore: boolean;
  nextCursor: string | null;
}

export async function listBudgetActivity(
  budgetId: string,
  params?: { limit?: number; before?: string },
  signal?: AbortSignal
): Promise<BudgetActivityResponse> {
  const { data } = await apiClient.get<BudgetActivityResponse>(`/budgets/${budgetId}/activity`, {
    params,
    signal
  });
  return data;
}

```

---

## `frontend/src/services/analytics.service.ts`

```ts
import type { PeriodAnalyticsResponse } from '../types/api.types';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  MemberBreakdownItem,
  PeriodAnalytics
} from '../types/budget.types';
import { apiClient } from './api';

const MS_PER_DAY = 86_400_000;

function roundCurrency(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

function roundPercentage(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return rounded === 0 ? 0 : rounded;
}

function toUtcMidnightMs(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/**
 * Récupère l'analyse complète d'une période budgétaire auprès de l'API.
 */
export async function getPeriodAnalytics(
  periodId: string,
  referenceDate?: string
): Promise<PeriodAnalyticsResponse> {
  const { data } = await apiClient.get<PeriodAnalyticsResponse>(`/periods/${periodId}/analytics`, {
    params: referenceDate ? { referenceDate } : undefined
  });
  return data;
}

/**
 * Construit un état analytique synchrone local à partir des données déjà chargées en cache,
 * utilisé pendant le rafraîchissement réseau ou en fallback hors-ligne.
 */
export function buildClientPeriodAnalytics(
  period: BudgetPeriod,
  envelopes: EnvelopeItem[],
  budget?: BudgetSpace | null,
  currentUser?: { id?: string; displayName?: string; avatarEmoji?: string } | null,
  referenceDate: Date = new Date()
): PeriodAnalytics {
  const startDate = new Date(period.startDate);
  const endDate = new Date(period.endDate);
  const startUtc = toUtcMidnightMs(startDate);
  const endUtc = toUtcMidnightMs(endDate);
  const refUtc = toUtcMidnightMs(referenceDate);

  const totalDays = Math.max(1, Math.round((endUtc - startUtc) / MS_PER_DAY) + 1);
  let daysRemaining: number;
  if (refUtc > endUtc) {
    daysRemaining = 0;
  } else if (refUtc <= startUtc) {
    daysRemaining = totalDays;
  } else {
    daysRemaining = Math.max(1, Math.round((endUtc - refUtc) / MS_PER_DAY) + 1);
  }

  const { summary } = period;
  const dailyAmount =
    daysRemaining > 0 ? Math.max(0, roundCurrency(summary.remainingToLive / daysRemaining)) : 0;

  const fixedAmount = roundCurrency(summary.plannedFixedCharges);
  const variableAmount = Math.max(0, roundCurrency(summary.spentVariables));
  const savingsAmount = roundCurrency(summary.plannedSavings);
  const totalOutflows = roundCurrency(fixedAmount + variableAmount + savingsAmount);

  const toOutflowPct = (amount: number) =>
    totalOutflows > 0 ? roundPercentage((amount / totalOutflows) * 100) : 0;
  const toIncomePct = (amount: number) =>
    summary.plannedIncome > 0 ? roundPercentage((amount / summary.plannedIncome) * 100) : 0;

  const members = budget?.members ?? [];
  const rawMemberStats = members.map((member, index) => {
    const isSelf = Boolean(currentUser?.id && member.userId === currentUser.id);
    let incomeContributed = 0;
    let fixedChargesPaid = 0;
    let savingsContributed = 0;

    for (const env of envelopes) {
      if (env.memberId !== member.userId) continue;
      if (env.pillar === 'income') {
        incomeContributed += env.allocatedAmount;
      } else if (env.pillar === 'fixed_charge') {
        fixedChargesPaid += env.allocatedAmount;
      } else if (env.pillar === 'savings') {
        savingsContributed += env.allocatedAmount;
      }
    }

    const safeIncome = roundCurrency(incomeContributed);
    const safeFixed = roundCurrency(fixedChargesPaid);
    const safeSavings = roundCurrency(savingsContributed);
    const expensesPaid = roundCurrency(safeFixed + safeSavings);

    return {
      userId: member.userId,
      displayName: isSelf ? currentUser?.displayName || 'Moi' : `Membre ${index + 1}`,
      avatarEmoji: isSelf ? currentUser?.avatarEmoji || '🧑' : '👤',
      color: member.color,
      role: member.role,
      incomeContributed: safeIncome,
      fixedChargesPaid: safeFixed,
      variableExpensesPaid: 0,
      savingsContributed: safeSavings,
      expensesPaid,
      netBalance: roundCurrency(safeIncome - expensesPaid)
    };
  });

  const totalMembersIncome = rawMemberStats.reduce((sum, m) => sum + m.incomeContributed, 0);
  const totalMembersExpenses = rawMemberStats.reduce((sum, m) => sum + m.expensesPaid, 0);

  const memberBreakdown: MemberBreakdownItem[] = rawMemberStats.map((item) => ({
    ...item,
    incomeSharePercentage:
      totalMembersIncome > 0
        ? roundPercentage((item.incomeContributed / totalMembersIncome) * 100)
        : 0,
    expensesSharePercentage:
      totalMembersExpenses > 0
        ? roundPercentage((item.expensesPaid / totalMembersExpenses) * 100)
        : 0
  }));

  return {
    periodId: period.id,
    budgetId: period.budgetId,
    budgetType: budget?.type ?? 'personal',
    cashFlow: {
      plannedIncome: summary.plannedIncome,
      plannedFixedCharges: summary.plannedFixedCharges,
      plannedEnvelopes: summary.plannedEnvelopes,
      spentVariables: summary.spentVariables,
      plannedSavings: summary.plannedSavings,
      remainingToLive: summary.remainingToLive
    },
    dailyBudget: {
      startDate: period.startDate,
      endDate: period.endDate,
      referenceDate: referenceDate.toISOString(),
      totalDays,
      daysRemaining,
      remainingToLive: summary.remainingToLive,
      dailyAmount
    },
    allocation: {
      totalOutflows,
      plannedIncome: summary.plannedIncome,
      items: [
        {
          key: 'fixed',
          label: 'Fixe',
          color: '#8B5CF6',
          amount: fixedAmount,
          percentage: toOutflowPct(fixedAmount),
          incomeSharePercentage: toIncomePct(fixedAmount)
        },
        {
          key: 'variable',
          label: 'Variable',
          color: '#3B82F6',
          amount: variableAmount,
          percentage: toOutflowPct(variableAmount),
          incomeSharePercentage: toIncomePct(variableAmount)
        },
        {
          key: 'savings',
          label: 'Épargne',
          color: '#22C55E',
          amount: savingsAmount,
          percentage: toOutflowPct(savingsAmount),
          incomeSharePercentage: toIncomePct(savingsAmount)
        }
      ]
    },
    zeroBased: {
      plannedIncome: summary.plannedIncome,
      totalAllocated: roundCurrency(
        summary.plannedFixedCharges + summary.plannedEnvelopes + summary.plannedSavings
      ),
      remainingToAllocate: summary.remainingToAllocate,
      isBalanced:
        summary.plannedIncome > 0 && Math.abs(summary.remainingToAllocate) < 0.01
    },
    memberBreakdown
  };
}

export interface BudgetTrendItem {
  periodId: string;
  year: number;
  month: number;
  label: string;
  plannedIncome: number;
  plannedFixedCharges: number;
  spentVariables: number;
  plannedSavings: number;
}

export async function fetchBudgetTrends(
  budgetId: string,
  months: number = 6
): Promise<{ months: number; items: BudgetTrendItem[] }> {
  const { data } = await apiClient.get<{ months: number; items: BudgetTrendItem[] }>(
    `/budgets/${budgetId}/trends`,
    { params: { months } }
  );
  return data;
}

export interface TagSummaryItem {
  tag: string;
  totalAmount: number;
  count: number;
}

export interface TagEnvelopeBreakdown {
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  amount: number;
  percentage: number;
}

export interface TagMonthlyPoint {
  year: number;
  month: number;
  label: string;
  amount: number;
}

export interface TagTransactionItem {
  id: string;
  label: string;
  amount: number;
  date: string;
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  month: number;
  year: number;
}

export interface TagDetailAnalytics {
  tag: string;
  totalAmount: number;
  count: number;
  byEnvelope: TagEnvelopeBreakdown[];
  byMonth: TagMonthlyPoint[];
  transactions: TagTransactionItem[];
}

export async function getTagsSummary(budgetId: string): Promise<TagSummaryItem[]> {
  const { data } = await apiClient.get<{ status: string; tags: TagSummaryItem[] }>(
    `/budgets/${budgetId}/tags/summary`
  );
  return data.tags;
}

export async function getTagDetailAnalytics(
  budgetId: string,
  tag: string
): Promise<TagDetailAnalytics> {
  const { data } = await apiClient.get<{ status: string; analytics: TagDetailAnalytics }>(
    `/budgets/${budgetId}/tags/${encodeURIComponent(tag)}/analytics`
  );
  return data.analytics;
}

export interface LatteEffectCluster {
  clusterKey: string;
  displayLabel: string;
  count: number;
  averageAmount: number;
  totalAmount: number;
  projectedAnnual: number;
  sampleLabels: string[];
}

export interface FixedChargePriceDrift {
  envelopeId: string;
  name: string;
  baselineAmount: number;
  currentAmount: number;
  delta: number;
  deltaPercent: number;
  consecutiveCycles: number;
  annualImpact: number;
  severity: 'medium' | 'high';
}

export interface ContextualOutlier {
  transactionId: string;
  label: string;
  amount: number;
  envelopeId: string;
  envelopeName: string;
  context: 'weekday' | 'weekend';
  typicalRange: { q1: number; q3: number };
  ratioToMedian: number;
  reason: string;
}

export interface SilentDriftsResponse {
  status: 'ok';
  latteClusters: LatteEffectCluster[];
  priceDrifts: FixedChargePriceDrift[];
  contextualOutliers: ContextualOutlier[];
}

export async function fetchSilentDrifts(
  budgetId: string,
  periodId: string
): Promise<SilentDriftsResponse> {
  const { data } = await apiClient.get<SilentDriftsResponse>(
    `/budgets/${budgetId}/periods/${periodId}/silent-drifts`
  );
  return data;
}

export interface PeakDayInsight {
  dayOfWeek: number;
  dayName: string;
  averageAmount: number;
  ratioToAverage: number;
  transactionCount: number;
}

export interface FrontLoadedEnvelopeInsight {
  envelopeName: string;
  earlySharePercent: number;
  cyclesObserved: number;
}

export interface SeasonalPeakMonth {
  year: number;
  month: number;
  totalSpent: number;
  baselineAmount: number;
  surplusAmount: number;
  seasonalIndex: number;
}

export interface ReimbursementDelayInsight {
  sourceKey: string;
  sourceLabel: string;
  count: number;
  averageDays: number;
  medianDays: number;
}

export interface BehavioralInsightsResponse {
  status: 'ok';
  spendingRhythm: {
    peakDays: PeakDayInsight[];
    frontLoadedEnvelopes: FrontLoadedEnvelopeInsight[];
  };
  seasonality: {
    hasEnoughHistory: boolean;
    monthsAnalyzed: number;
    baselineMonthly: number;
    peakMonths: SeasonalPeakMonth[];
    suggestedMonthlySinkingFund: number;
    annualSurplusTotal: number;
  };
  reimbursementDelays: ReimbursementDelayInsight[];
}

export async function fetchBehavioralInsights(
  budgetId: string,
  periodId: string
): Promise<BehavioralInsightsResponse> {
  const { data } = await apiClient.get<BehavioralInsightsResponse>(
    `/budgets/${budgetId}/periods/${periodId}/behavioral-insights`
  );
  return data;
}

export type RunwayTier = 'critical' | 'fragile' | 'solid' | 'serene';
export type PurchaseVerdict = 'ok' | 'tight' | 'risk';

export interface ResilienceMetricsResponse {
  status: 'ok';
  runway: {
    liquidSavings: number;
    monthlyMinimalCost: number;
    runwayMonths: number;
    tier: RunwayTier;
    nextTargetMonths: number | null;
    amountToNextTarget: number;
  };
  safePurchase: {
    safeMargin: number;
    flexibleRemaining: number;
    remainingFixed: number;
    remainingVariableProjected: number;
    expectedReimbursementsBeforeEnd: number;
    checkAmount: number | null;
    verdict: PurchaseVerdict;
    projectedRemainingAfterPurchase: number;
    reason: string;
  };
}

export async function fetchResilienceMetrics(
  budgetId: string,
  periodId: string,
  checkAmount?: number
): Promise<ResilienceMetricsResponse> {
  const { data } = await apiClient.get<ResilienceMetricsResponse>(
    `/budgets/${budgetId}/periods/${periodId}/resilience`,
    {
      params:
        typeof checkAmount === 'number' && Number.isFinite(checkAmount) && checkAmount > 0
          ? { checkAmount }
          : undefined
    }
  );
  return data;
}

```

---

## `frontend/src/services/api.ts`

```ts
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import type { ApiErrorResponse } from '../types/api.types';

const API_BASE_URL =
  typeof import.meta.env !== 'undefined' && import.meta.env.VITE_API_URL
    ? String(import.meta.env.VITE_API_URL)
    : '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

let refreshPromise: Promise<string | null> | null = null;

export async function attemptSilentRefresh(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<{ status: string; token: string; user: NonNullable<ReturnType<typeof useAuthStore.getState>['user']> }>(
        `${API_BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true }
      )
      .then(({ data }) => {
        if (data.token && data.user) {
          useAuthStore.getState().setSession(data.token, data.user);
          return data.token;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && error.config) {
      const requestUrl = error.config.url ?? '';
      const isAuthEndpoint =
        requestUrl.includes('/auth/login') ||
        requestUrl.includes('/auth/register') ||
        requestUrl.includes('/auth/refresh') ||
        requestUrl.includes('/auth/password');

      const originalConfig = error.config as typeof error.config & { _retried?: boolean };
      if (!isAuthEndpoint && !originalConfig._retried && useAuthStore.getState().isAuthenticated) {
        originalConfig._retried = true;
        const refreshedToken = await attemptSilentRefresh();
        if (refreshedToken) {
          originalConfig.headers.Authorization = `Bearer ${refreshedToken}`;
          return apiClient.request(originalConfig);
        }
        useAuthStore.getState().clearSession();
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Extrait un message d'erreur lisible depuis une erreur Axios ou générique.
 */
export function getApiErrorMessage(
  error: unknown,
  fallback: string = 'Une erreur est survenue'
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    if (data?.details && data.details.length > 0 && data.details[0]?.message) {
      return data.details[0].message;
    }
    if (data?.message) {
      return data.message;
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

```

---

## `frontend/src/services/auth.service.ts`

```ts
import type {
  AuthSessionResponse,
  MessageResponsePayload,
  PasswordUpdateResponse,
  RegenerateRecoveryKeyResponse,
  UserResponsePayload
} from '../types/api.types';
import type { CurrencyCode, ThemeMode, UserProfile } from '../types/budget.types';
import {
  browserSupportsWebAuthn,
  startAuthentication,
  startRegistration,
  type PublicKeyCredentialCreationOptionsJSON,
  type PublicKeyCredentialRequestOptionsJSON
} from '@simplewebauthn/browser';
import { apiClient } from './api';

export interface RegisterPayload {
  email: string;
  password: string;
  displayName: string;
  avatarEmoji?: string;
  budgetStartDay?: number;
  inviteCode?: string;
}

export interface AuthConfigResponse {
  status: 'ok';
  registrationRequiresInviteCode: boolean;
}

export async function fetchAuthConfig(): Promise<AuthConfigResponse> {
  const { data } = await apiClient.get<AuthConfigResponse>('/auth/config');
  return data;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  displayName?: string;
  avatarEmoji?: string;
  hasCompletedOnboarding?: boolean;
  budgetStartDay?: number;
  theme?: ThemeMode;
  currency?: CurrencyCode;
  defaultTab?: import('../types/budget.types').DefaultTabId;
  budgetViewMode?: import('../types/budget.types').BudgetViewMode;
  dashboardLayout?: import('../types/budget.types').DashboardLayout | null;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: import('../types/budget.types').BudgetSubViewId;
  language?: import('../types/budget.types').LanguageCode;
}

export interface UpdatePasswordPayload {
  email?: string;
  currentPassword?: string;
  recoveryKey?: string;
  emailCode?: string;
  newPassword: string;
}

export async function registerUser(payload: RegisterPayload): Promise<AuthSessionResponse> {
  const { data } = await apiClient.post<AuthSessionResponse>('/auth/register', payload);
  return data;
}

export async function loginUser(payload: LoginPayload): Promise<AuthSessionResponse> {
  const { data } = await apiClient.post<AuthSessionResponse>('/auth/login', payload);
  return data;
}

export async function fetchMe(): Promise<UserProfile> {
  const { data } = await apiClient.get<UserResponsePayload>('/auth/me');
  return data.user;
}

export async function updateMe(payload: UpdateProfilePayload): Promise<UserProfile> {
  const { data } = await apiClient.patch<UserResponsePayload>('/auth/me', payload);
  return data.user;
}

export async function regenerateRecoveryKey(): Promise<RegenerateRecoveryKeyResponse> {
  const { data } = await apiClient.post<RegenerateRecoveryKeyResponse>('/auth/recovery-key');
  return data;
}

export async function requestPasswordResetCode(email: string): Promise<MessageResponsePayload> {
  const { data } = await apiClient.post<MessageResponsePayload>('/auth/password/forgot', {
    email
  });
  return data;
}

export async function updatePassword(
  payload: UpdatePasswordPayload
): Promise<PasswordUpdateResponse> {
  const { data } = await apiClient.patch<PasswordUpdateResponse>('/auth/password', payload);
  return data;
}

export { browserSupportsWebAuthn };

/**
 * Enregistre un passkey biométrique (Face ID / Empreinte) pour l'utilisateur connecté.
 */
export async function registerBiometrics(): Promise<{ user: UserProfile }> {
  const { data: optionsData } = await apiClient.post<{
    options: PublicKeyCredentialCreationOptionsJSON;
  }>('/auth/webauthn/register/options');
  const registrationResponse = await startRegistration({ optionsJSON: optionsData.options });
  const { data } = await apiClient.post<{ user: UserProfile }>('/auth/webauthn/register/verify', {
    response: registrationResponse
  });
  return data;
}

/**
 * Supprime les credentials biométriques de l'utilisateur connecté.
 */
export async function removeBiometrics(): Promise<{ user: UserProfile }> {
  const { data } = await apiClient.delete<{ user: UserProfile }>('/auth/webauthn/credentials');
  return data;
}

/**
 * Connecte un utilisateur via son passkey biométrique (Face ID / Empreinte).
 */
export async function loginWithBiometrics(
  email: string
): Promise<{ token: string; user: UserProfile }> {
  const { data: optionsData } = await apiClient.post<{
    options: PublicKeyCredentialRequestOptionsJSON;
  }>('/auth/webauthn/login/options', { email });
  const authResponse = await startAuthentication({ optionsJSON: optionsData.options });
  const { data } = await apiClient.post<{ token: string; user: UserProfile }>(
    '/auth/webauthn/login/verify',
    {
      email,
      response: authResponse
    }
  );
  return data;
}

/**
 * Supprime définitivement le compte connecté et ses données (RGPD Art. 17).
 */
export async function deleteMyAccount(payload: {
  currentPassword: string;
  confirmation: 'SUPPRIMER';
}): Promise<{
  message: string;
  summary: {
    deletedBudgetsCount: number;
    transferredBudgetsCount: number;
    leftSharedBudgetsCount: number;
  };
}> {
  const { data } = await apiClient.delete<{
    status: string;
    message: string;
    summary: {
      deletedBudgetsCount: number;
      transferredBudgetsCount: number;
      leftSharedBudgetsCount: number;
    };
  }>('/auth/me', { data: payload });
  return { message: data.message, summary: data.summary };
}

```

---

## `frontend/src/services/autoBalance.service.ts`

```ts
import { apiClient } from './api';

export interface AutoBalanceTarget {
  envelopeId: string;
  name: string;
  icon: string;
  pillar: 'variable_envelope' | 'savings';
  currentAllocated: number;
  spentOrPaidAmount: number;
  availableMargin: number;
  suggestedDelta: number;
  newAllocated: number;
}

export interface AutoBalanceSuggestion {
  periodId: string;
  remainingToAllocate: number;
  isBalanced: boolean;
  mode: 'surplus' | 'deficit' | 'balanced';
  recommended: AutoBalanceTarget | null;
  alternatives: AutoBalanceTarget[];
}

export async function fetchAutoBalanceSuggestion(
  periodId: string
): Promise<AutoBalanceSuggestion> {
  const { data } = await apiClient.get<{
    status: string;
    suggestion: AutoBalanceSuggestion;
  }>(`/periods/${periodId}/auto-balance/suggestion`);
  return data.suggestion;
}

export async function applyAutoBalance(
  periodId: string,
  targetEnvelopeId: string,
  deltaAmount: number
): Promise<void> {
  await apiClient.post(`/periods/${periodId}/auto-balance/apply`, {
    targetEnvelopeId,
    deltaAmount,
  });
}

```

---

## `frontend/src/services/budget.service.ts`

```ts
import type {
  BudgetInviteResponse,
  BudgetResponsePayload,
  BudgetsListResponse,
  ContributionSplitResponse,
  JoinBudgetResponse,
  MessageResponsePayload,
  RemoveMemberResponse
} from '../types/api.types';
import type {
  AllocationTarget,
  BudgetSpace,
  BudgetType,
  ContributionMode
} from '../types/budget.types';
import { apiClient } from './api';

export interface CreateBudgetPayload {
  name: string;
  type: BudgetType;
  budgetStartDay?: number;
  contributionMode?: ContributionMode;
}

export interface UpdateBudgetPayload {
  name?: string;
  budgetStartDay?: number;
  contributionMode?: ContributionMode;
  allocationTarget?: AllocationTarget;
}

export interface UpdateContributionSplitPayload {
  contributionMode: ContributionMode;
  targetAmount?: number;
  periodId?: string;
  applyToPeriod?: boolean;
  members?: Array<{
    userId: string;
    declaredMonthlyIncome?: number;
    role?: 'editor' | 'viewer';
    customAmount?: number;
  }>;
}

/**
 * Extrait un code d'invitation propre depuis une saisie brute ou une URL `?invite=CODE`.
 */
export function extractInviteCodeFromInput(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  try {
    if (trimmed.includes('://') || trimmed.includes('?invite=')) {
      const parsed = trimmed.startsWith('http')
        ? new URL(trimmed)
        : new URL(trimmed, 'https://eparnio.local');
      const code = parsed.searchParams.get('invite');
      if (code) {
        return code.trim().toUpperCase();
      }
    }
  } catch {
    // Repli sur extraction par expression régulière ci-dessous
  }

  const queryMatch = trimmed.match(/invite=([A-Za-z0-9_-]+)/i);
  if (queryMatch?.[1]) {
    return queryMatch[1].trim().toUpperCase();
  }

  return trimmed.toUpperCase();
}

export async function listBudgets(): Promise<BudgetSpace[]> {
  const { data } = await apiClient.get<BudgetsListResponse>('/budgets');
  return data.budgets;
}

export async function createBudget(payload: CreateBudgetPayload): Promise<BudgetSpace> {
  const { data } = await apiClient.post<BudgetResponsePayload>('/budgets', payload);
  return data.budget;
}

export async function updateBudget(
  budgetId: string,
  payload: UpdateBudgetPayload
): Promise<BudgetSpace> {
  const { data } = await apiClient.patch<BudgetResponsePayload>(`/budgets/${budgetId}`, payload);
  return data.budget;
}

export async function deleteBudget(budgetId: string): Promise<MessageResponsePayload> {
  const { data } = await apiClient.delete<MessageResponsePayload>(`/budgets/${budgetId}`);
  return data;
}

export async function generateBudgetInvite(budgetId: string): Promise<BudgetInviteResponse> {
  const { data } = await apiClient.post<BudgetInviteResponse>(`/budgets/${budgetId}/invite`);
  return data;
}

export async function joinBudgetByCode(inviteCode: string): Promise<JoinBudgetResponse> {
  const cleanCode = extractInviteCodeFromInput(inviteCode);
  const { data } = await apiClient.post<JoinBudgetResponse>(
    `/budgets/join/${encodeURIComponent(cleanCode)}`
  );
  return data;
}

export async function updateContributionSplit(
  budgetId: string,
  payload: UpdateContributionSplitPayload
): Promise<ContributionSplitResponse> {
  const { data } = await apiClient.patch<ContributionSplitResponse>(
    `/budgets/${budgetId}/contribution-split`,
    payload
  );
  return data;
}

export async function removeBudgetMember(
  budgetId: string,
  userId: string
): Promise<RemoveMemberResponse> {
  const { data } = await apiClient.delete<RemoveMemberResponse>(
    `/budgets/${budgetId}/members/${encodeURIComponent(userId)}`
  );
  return data;
}


export async function createQuickTemplate(
  budgetId: string,
  payload: { label: string; envelopeName: string; defaultAmount?: number }
): Promise<import('../types/budget.types').QuickTemplateItem[]> {
  const { data } = await apiClient.post<{
    quickTemplates: import('../types/budget.types').QuickTemplateItem[];
  }>(`/budgets/${budgetId}/quick-templates`, payload);
  return data.quickTemplates;
}

export async function deleteQuickTemplate(
  budgetId: string,
  templateId: string
): Promise<import('../types/budget.types').QuickTemplateItem[]> {
  const { data } = await apiClient.delete<{
    quickTemplates: import('../types/budget.types').QuickTemplateItem[];
  }>(`/budgets/${budgetId}/quick-templates/${templateId}`);
  return data.quickTemplates;
}

```

---

## `frontend/src/services/budgetTemplate.service.ts`

```ts
import { apiClient } from './api';

export type TemplateItemPillar = 'variable_envelope' | 'savings';

export interface BudgetTemplateItem {
  pillar: TemplateItemPillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: string;
  rolloverEnabled?: boolean;
  rolloverMode?: 'positive_only' | 'both';
  order?: number;
}

export interface BudgetTemplate {
  id: string;
  budgetId: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  items: BudgetTemplateItem[];
  totalVariableAmount: number;
  totalSavingsAmount: number;
  totalAllocatedAmount: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateChangeEntry {
  pillar: TemplateItemPillar;
  name: string;
  icon: string;
  color: string;
  status: 'updated' | 'created' | 'reset_to_zero' | 'unchanged';
  previousAmount: number;
  newAmount: number;
  deltaAmount: number;
  spentOrPaidAmount: number;
  exceedsSpent: boolean;
  resetToZero: boolean;
  envelopeId?: string;
}

export interface TemplateSummarySnapshot {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
  remainingToLive: number;
}

export interface ApplyTemplateResult {
  dryRun: boolean;
  template: BudgetTemplate;
  changes: TemplateChangeEntry[];
  summaryBefore: TemplateSummarySnapshot;
  summaryAfter: TemplateSummarySnapshot;
  warnings: string[];
}

export async function fetchBudgetTemplates(budgetId: string): Promise<BudgetTemplate[]> {
  const { data } = await apiClient.get<{ status: string; templates: BudgetTemplate[] }>(
    `/budgets/${budgetId}/templates`
  );
  return data.templates;
}

export async function createBudgetTemplate(
  budgetId: string,
  payload: {
    name: string;
    icon?: string;
    color?: string;
    description?: string;
    sourcePeriodId?: string;
    items?: BudgetTemplateItem[];
  }
): Promise<BudgetTemplate> {
  const { data } = await apiClient.post<{ status: string; template: BudgetTemplate }>(
    `/budgets/${budgetId}/templates`,
    payload
  );
  return data.template;
}

export async function updateBudgetTemplate(
  budgetId: string,
  templateId: string,
  payload: {
    name?: string;
    icon?: string;
    color?: string;
    description?: string | null;
    items?: BudgetTemplateItem[];
  }
): Promise<BudgetTemplate> {
  const { data } = await apiClient.patch<{ status: string; template: BudgetTemplate }>(
    `/budgets/${budgetId}/templates/${templateId}`,
    payload
  );
  return data.template;
}

export async function deleteBudgetTemplate(
  budgetId: string,
  templateId: string
): Promise<void> {
  await apiClient.delete(`/budgets/${budgetId}/templates/${templateId}`);
}

export async function applyBudgetTemplate(
  periodId: string,
  templateId: string,
  dryRun = false
): Promise<ApplyTemplateResult> {
  const { data } = await apiClient.post<{ status: string } & ApplyTemplateResult>(
    `/periods/${periodId}/apply-template`,
    { templateId, dryRun }
  );
  return {
    dryRun: data.dryRun,
    template: data.template,
    changes: data.changes,
    summaryBefore: data.summaryBefore,
    summaryAfter: data.summaryAfter,
    warnings: data.warnings
  };
}

```

---

## `frontend/src/services/calendar.service.ts`

```ts
import { apiClient } from './api';

export type CalendarPillar =
  | 'income'
  | 'fixed_charge'
  | 'variable_expense'
  | 'savings'
  | 'asset';

export interface CalendarMemberInfo {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
}

export interface CalendarEvent {
  id: string;
  kind: 'transaction' | 'envelope';
  pillar: CalendarPillar;
  dateKey: string;
  originalDate: string;
  label: string;
  amount: number;
  emoji: string;
  color: string;
  isPaid: boolean;
  isOverdue: boolean;
  envelopeId: string;
  paidByUserId: string | null;
  paidByUser: CalendarMemberInfo | null;
  recurrenceFrequency?: 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
}

export interface CalendarDay {
  dateKey: string;
  isToday: boolean;
  isPast: boolean;
  isFuture: boolean;
  events: CalendarEvent[];
  netRealized: number;
  netPlanned: number;
  netTotal: number;
}

export interface CashFlowPoint {
  dateKey: string;
  isToday: boolean;
  isFuture: boolean;
  realizedBalance: number | null;
  projectedBalance: number;
  projectedBalanceWithVariablePace: number;
}

export interface UpcomingPeriodicItem {
  envelopeId: string;
  label: string;
  pillar: CalendarPillar;
  amount: number;
  emoji: string;
  color: string;
  recurrenceFrequency: 'quarterly' | 'semiannual' | 'yearly';
  nextDateKey: string;
}

export interface PeriodCalendarData {
  periodId: string;
  budgetId: string;
  startDateKey: string;
  endDateKey: string;
  todayKey: string;
  days: CalendarDay[];
  cashFlowCurve: CashFlowPoint[];
  upcomingPeriodic: UpcomingPeriodicItem[];
  members: CalendarMemberInfo[];
  dailyVariablePace: number;
}

export function formatDateKeyDDMMYYYY(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function formatDateKeyLongFr(dateKey: string): string {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export async function fetchPeriodCalendar(periodId: string): Promise<PeriodCalendarData> {
  const { data } = await apiClient.get<{ status: string; calendar: PeriodCalendarData }>(
    `/periods/${periodId}/calendar`
  );
  return data.calendar;
}

export type ForecastHorizonMonths = 3 | 6 | 12;

export interface ForecastEventSummary {
  label: string;
  emoji: string;
  amount: number;
  pillar: 'income' | 'fixed_charge' | 'savings';
  recurrenceFrequency: 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
}

export interface ForecastPoint {
  dateKey: string;
  projectedBalance: number;
  projectedBalanceWithVariables: number;
  eventsSummary: ForecastEventSummary[];
}

export interface ForecastMajorEvent {
  dateKey: string;
  label: string;
  emoji: string;
  amount: number;
  pillar: 'income' | 'fixed_charge' | 'savings';
  recurrenceFrequency: 'monthly' | 'quarterly' | 'semiannual' | 'yearly';
  kind: 'periodic' | 'recurrence_end';
}

export interface ForecastCheckingAccount {
  id: string;
  name: string;
  icon: string;
  currentBalance: number;
}

export interface CashFlowForecastData {
  budgetId: string;
  months: ForecastHorizonMonths;
  startDateKey: string;
  endDateKey: string;
  startingBalance: number;
  balanceSource: 'checking_account' | 'period_fallback';
  selectedAccountId: string | null;
  checkingAccounts: ForecastCheckingAccount[];
  monthlyVariableBudget: number;
  estimatedNonRecurringIncome: number;
  autoEstimatedNonRecurringIncome: number;
  incomeEstimationSource: 'average_3m' | 'custom' | 'none';
  incomeEstimationMonthsCount: number;
  minBalance: number;
  minBalanceDate: string;
  minBalanceWithVariables: number;
  minBalanceWithVariablesDate: string;
  endBalance: number;
  endBalanceWithVariables: number;
  overdraftDaysCount: number;
  overdraftDaysCountWithVariables: number;
  points: ForecastPoint[];
  majorEvents: ForecastMajorEvent[];
}

export async function fetchCashFlowForecast(
  budgetId: string,
  months: ForecastHorizonMonths,
  accountId?: string,
  estimatedMonthlyIncome?: number
): Promise<CashFlowForecastData> {
  const params: Record<string, string> = { months: String(months) };
  if (accountId) params.accountId = accountId;
  if (typeof estimatedMonthlyIncome === 'number' && Number.isFinite(estimatedMonthlyIncome)) {
    params.estimatedMonthlyIncome = String(estimatedMonthlyIncome);
  }
  const { data } = await apiClient.get<{ status: string; forecast: CashFlowForecastData }>(
    `/budgets/${budgetId}/cashflow-forecast`,
    { params }
  );
  return data.forecast;
}

```

---

## `frontend/src/services/envelope.service.ts`

```ts
import type {
  EnvelopeDeleteResponse,
  EnvelopeMutationResponse,
  EnvelopesListResponse,
  EnvelopesReorderResponse
} from '../types/api.types';
import type { PillarType, RecurrenceFrequency } from '../types/budget.types';
import { apiClient } from './api';

export interface CreateEnvelopePayload {
  pillar: PillarType;
  name: string;
  allocatedAmount: number;
  icon?: string;
  color?: string;
  date?: string;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: 'positive_only' | 'both';
  memberId?: string;
  linkedGoalId?: string;
}

export interface UpdateEnvelopePayload {
  name?: string;
  allocatedAmount?: number;
  icon?: string;
  color?: string;
  date?: string;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: 'positive_only' | 'both';
  order?: number;
  memberId?: string | null;
  linkedGoalId?: string | null;
}

export async function listEnvelopes(
  periodId: string,
  pillar?: PillarType
): Promise<EnvelopesListResponse> {
  const { data } = await apiClient.get<EnvelopesListResponse>(`/periods/${periodId}/envelopes`, {
    params: pillar ? { pillar } : undefined
  });
  return data;
}

export async function createEnvelope(
  periodId: string,
  payload: CreateEnvelopePayload
): Promise<EnvelopeMutationResponse> {
  const { data } = await apiClient.post<EnvelopeMutationResponse>(
    `/periods/${periodId}/envelopes`,
    payload
  );
  return data;
}

export async function updateEnvelope(
  periodId: string,
  envelopeId: string,
  payload: UpdateEnvelopePayload
): Promise<EnvelopeMutationResponse> {
  const { data } = await apiClient.patch<EnvelopeMutationResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}`,
    payload
  );
  return data;
}

export async function reorderEnvelopes(
  periodId: string,
  orderedIds: string[]
): Promise<EnvelopesReorderResponse> {
  const { data } = await apiClient.patch<EnvelopesReorderResponse>(
    `/periods/${periodId}/envelopes/reorder`,
    { orderedIds }
  );
  return data;
}

export async function deleteEnvelope(
  periodId: string,
  envelopeId: string
): Promise<EnvelopeDeleteResponse> {
  const { data } = await apiClient.delete<EnvelopeDeleteResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}`
  );
  return data;
}

export interface BulkPaidEnvelopesResponse {
  status: 'ok';
  updatedCount: number;
  envelopes: import('../types/budget.types').EnvelopeItem[];
  period: import('../types/budget.types').BudgetPeriod;
}

export async function bulkUpdateEnvelopesPaid(
  periodId: string,
  envelopeIds: string[],
  isPaid: boolean
): Promise<BulkPaidEnvelopesResponse> {
  const { data } = await apiClient.patch<BulkPaidEnvelopesResponse>(
    `/periods/${periodId}/envelopes/bulk-paid`,
    { envelopeIds, isPaid }
  );
  return data;
}

export interface TransferEnvelopeBudgetPayload {
  targetEnvelopeId: string;
  transfers: Array<{
    sourceEnvelopeId: string;
    amount: number;
  }>;
}

export interface TransferEnvelopeBudgetResponse {
  status: 'ok';
  targetEnvelope: import('../types/budget.types').EnvelopeItem;
  sourceEnvelopes: import('../types/budget.types').EnvelopeItem[];
  totalTransferred: number;
}

export async function transferEnvelopeBudget(
  periodId: string,
  payload: TransferEnvelopeBudgetPayload
): Promise<TransferEnvelopeBudgetResponse> {
  const { data } = await apiClient.post<TransferEnvelopeBudgetResponse>(
    `/periods/${periodId}/envelopes/transfer`,
    payload
  );
  return data;
}

export interface EnvelopePaceComparisonResponse {
  status: 'ok';
  hasComparison: boolean;
  dayOffset: number;
  isFullPeriod: boolean;
  currentSpent: number;
  previousSpent: number;
  delta: number;
}

export async function fetchEnvelopePaceComparison(
  periodId: string,
  envelopeId: string
): Promise<EnvelopePaceComparisonResponse> {
  const { data } = await apiClient.get<EnvelopePaceComparisonResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/pace-comparison`
  );
  return data;
}

export interface EnvelopeHistoryPoint {
  year: number;
  month: number;
  label: string;
  allocatedAmount: number;
  spentAmount: number;
  isCurrent: boolean;
}

export interface EnvelopeHistoryResponse {
  status: 'ok';
  months: 6 | 12;
  monthsWithData: number;
  averageSpent: number;
  minSpent: number;
  maxSpent: number;
  points: EnvelopeHistoryPoint[];
}

export async function fetchEnvelopeHistory(
  periodId: string,
  envelopeId: string,
  months: 6 | 12 = 6
): Promise<EnvelopeHistoryResponse> {
  const { data } = await apiClient.get<EnvelopeHistoryResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/history`,
    { params: { months } }
  );
  return data;
}

export interface RebalanceSuggestionItem {
  sourceEnvelopeId: string;
  sourceEnvelopeName: string;
  amount: number;
  safeSurplus: number;
  remainingAvailable: number;
  tier: 'safe' | 'watch';
  reasonKey: 'projected_surplus' | 'flexible_surplus' | 'tight_fallback';
  reason: string;
}

export interface EnvelopeRebalanceSuggestionResponse {
  status: 'ok';
  targetEnvelopeId: string;
  targetEnvelopeName: string;
  deficitAmount: number;
  coveredAmount: number;
  uncoveredAmount: number;
  isFullyCovered: boolean;
  elapsedDays: number;
  remainingDays: number;
  totalDays: number;
  suggestions: RebalanceSuggestionItem[];
}

export async function fetchEnvelopeRebalanceSuggestion(
  periodId: string,
  envelopeId: string
): Promise<EnvelopeRebalanceSuggestionResponse> {
  const { data } = await apiClient.get<EnvelopeRebalanceSuggestionResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/rebalance-suggestion`
  );
  return data;
}

```

---

## `frontend/src/services/envelopeSavingsTransfer.service.ts`

```ts
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../types/budget.types';
import { apiClient } from './api';

export type EnvelopeSavingsTransferDirection = 'envelope_to_savings' | 'savings_to_envelope';

export interface EnvelopeSavingsTransferPayload {
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string;
  goalId: string;
  amount: number;
  label?: string;
}

export interface EnvelopeSavingsTransferResponse {
  status: 'ok';
  transfer: {
    direction: EnvelopeSavingsTransferDirection;
    amount: number;
    envelope: EnvelopeItem;
    goal: SavingsGoalItem;
    period: BudgetPeriod;
  };
}

export async function transferEnvelopeSavings(
  periodId: string,
  payload: EnvelopeSavingsTransferPayload
): Promise<EnvelopeSavingsTransferResponse['transfer']> {
  const response = await apiClient.post<EnvelopeSavingsTransferResponse>(
    `/periods/${periodId}/transfers/envelope-savings`,
    payload
  );
  return response.data.transfer;
}

```

---

## `frontend/src/services/export.service.ts`

```ts
import { apiClient } from './api';
import type { BudgetSpace } from '../types/budget.types';

export interface JsonImportPreview {
  budgetName: string;
  schemaVersion: 1 | 2;
  exportedAt: string | null;
  periodsCount: number;
  envelopesCount: number;
  transactionsCount: number;
  goalsCount: number;
  assetsCount: number;
  dateRange: {
    from: string | null;
    to: string | null;
  };
  warnings: string[];
}

export interface JsonImportResponse {
  budget: BudgetSpace;
  summary: {
    periodsCount: number;
    envelopesCount: number;
    transactionsCount: number;
    goalsCount: number;
    assetsCount: number;
  };
}

/**
 * Valide un fichier de sauvegarde JSON côté serveur sans rien écrire en base
 * et retourne un aperçu détaillé de son contenu.
 */
export async function previewJsonBackupImport(
  backupPayload: unknown
): Promise<JsonImportPreview> {
  const { data } = await apiClient.post<{ status: string; preview: JsonImportPreview }>(
    '/budgets/import/json/preview',
    backupPayload
  );
  return data.preview;
}

/**
 * Restaure une sauvegarde JSON en créant un nouvel espace budgétaire.
 */
export async function importJsonBackupCreateNew(
  backupPayload: unknown,
  customName?: string
): Promise<JsonImportResponse> {
  const payload =
    customName && customName.trim().length > 0
      ? { backup: backupPayload, customName: customName.trim() }
      : backupPayload;
  const { data } = await apiClient.post<{ status: string } & JsonImportResponse>(
    '/budgets/import/json',
    payload
  );
  return {
    budget: data.budget,
    summary: data.summary
  };
}

/**
 * Restaure une sauvegarde JSON en remplaçant intégralement un espace existant (owner uniquement).
 */
export async function importJsonBackupReplaceExisting(
  budgetId: string,
  backupPayload: unknown,
  customName?: string
): Promise<JsonImportResponse> {
  const payload =
    customName && customName.trim().length > 0
      ? { backup: backupPayload, customName: customName.trim() }
      : backupPayload;
  const { data } = await apiClient.post<{ status: string } & JsonImportResponse>(
    `/budgets/${budgetId}/import/json`,
    payload
  );
  return {
    budget: data.budget,
    summary: data.summary
  };
}

```

---

## `frontend/src/services/goal.service.ts`

```ts
import type {
  GoalDeleteResponse,
  GoalMutationResponse,
  GoalsListResponse,
  GoalWithdrawalDeleteResponse
} from '../types/api.types';
import { apiClient } from './api';

export interface CreateGoalPayload {
  name: string;
  targetAmount: number;
  initialAmount?: number;
  icon?: string;
  color?: string;
  deadline?: string | null;
  assetAccountId?: string | null;
}

export interface UpdateGoalPayload {
  name?: string;
  targetAmount?: number;
  initialAmount?: number;
  currentAmount?: number;
  icon?: string;
  color?: string;
  deadline?: string | null;
  assetAccountId?: string | null;
  order?: number;
}

export interface CreateGoalWithdrawalPayload {
  amount: number;
  label: string;
  date?: string;
  memberId?: string;
  notes?: string;
}

export interface UpdateGoalWithdrawalPayload {
  amount?: number;
  label?: string;
  date?: string;
  memberId?: string | null;
  notes?: string | null;
}

/**
 * Récupère les objectifs d'épargne d'un budget.
 */
export async function listGoals(budgetId: string): Promise<GoalsListResponse> {
  const { data } = await apiClient.get<GoalsListResponse>(`/budgets/${budgetId}/goals`);
  return data;
}

/**
 * Crée un nouvel objectif d'épargne pour le budget sélectionné.
 */
export async function createGoal(
  budgetId: string,
  payload: CreateGoalPayload
): Promise<GoalMutationResponse> {
  const { data } = await apiClient.post<GoalMutationResponse>(`/budgets/${budgetId}/goals`, payload);
  return data;
}

/**
 * Met à jour un objectif d'épargne existant.
 */
export async function updateGoal(
  budgetId: string,
  goalId: string,
  payload: UpdateGoalPayload
): Promise<GoalMutationResponse> {
  const { data } = await apiClient.patch<GoalMutationResponse>(
    `/budgets/${budgetId}/goals/${goalId}`,
    payload
  );
  return data;
}

/**
 * Supprime un objectif d'épargne (ainsi que ses versements liés).
 */
export async function deleteGoal(budgetId: string, goalId: string): Promise<GoalDeleteResponse> {
  const { data } = await apiClient.delete<GoalDeleteResponse>(
    `/budgets/${budgetId}/goals/${goalId}`
  );
  return data;
}

/**
 * Enregistre un retrait / utilisation sur une cagnotte d'épargne.
 */
export async function createGoalWithdrawal(
  budgetId: string,
  goalId: string,
  payload: CreateGoalWithdrawalPayload
): Promise<GoalMutationResponse> {
  const { data } = await apiClient.post<GoalMutationResponse>(
    `/budgets/${budgetId}/goals/${goalId}/withdrawals`,
    payload
  );
  return data;
}

/**
 * Met à jour un retrait existant d'une cagnotte d'épargne.
 */
export async function updateGoalWithdrawal(
  budgetId: string,
  goalId: string,
  withdrawalId: string,
  payload: UpdateGoalWithdrawalPayload
): Promise<GoalMutationResponse> {
  const { data } = await apiClient.patch<GoalMutationResponse>(
    `/budgets/${budgetId}/goals/${goalId}/withdrawals/${withdrawalId}`,
    payload
  );
  return data;
}

/**
 * Supprime un retrait d'une cagnotte d'épargne.
 */
export async function deleteGoalWithdrawal(
  budgetId: string,
  goalId: string,
  withdrawalId: string
): Promise<GoalWithdrawalDeleteResponse> {
  const { data } = await apiClient.delete<GoalWithdrawalDeleteResponse>(
    `/budgets/${budgetId}/goals/${goalId}/withdrawals/${withdrawalId}`
  );
  return data;
}

```

---

## `frontend/src/services/netWorth.service.ts`

```ts
import { apiClient } from './api';

export type AssetCategory =
  | 'cash'
  | 'investment'
  | 'real_estate'
  | 'crypto'
  | 'liability';

export interface LinkedGoalSummary {
  id: string;
  name: string;
  icon: string;
  currentAmount: number;
}

export interface AssetOperationDTO {
  id: string;
  date: string;
  type: 'add' | 'withdraw' | 'set' | 'transfer_in' | 'transfer_out';
  amount: number;
  label: string;
  balanceAfter: number;
  counterpartyType: 'external' | 'asset' | 'savings_goal' | 'budget_period';
  counterpartyId?: string;
  counterpartyName?: string;
}

export interface AssetAccountDTO {
  id: string;
  budgetId: string;
  name: string;
  category: AssetCategory;
  icon: string;
  color: string;
  currentBalance: number;
  linkedGoals: LinkedGoalSummary[];
  operations?: AssetOperationDTO[];
  updatedAt: string;
}

export interface NetWorthData {
  budgetId: string;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  byCategory: Array<{ category: AssetCategory; label: string; amount: number }>;
  history: Array<{ dateKey: string; netWorth: number }>;
  accounts: AssetAccountDTO[];
}

export async function fetchBudgetNetWorth(budgetId: string): Promise<NetWorthData> {
  const { data } = await apiClient.get<{ status: string; netWorth: NetWorthData }>(
    `/budgets/${budgetId}/net-worth`
  );
  return data.netWorth;
}

export async function createAssetAccount(
  budgetId: string,
  payload: {
    name: string;
    category: AssetCategory;
    icon?: string;
    currentBalance: number;
  }
): Promise<void> {
  await apiClient.post(`/budgets/${budgetId}/assets`, payload);
}

export async function updateAssetAccount(
  budgetId: string,
  assetId: string,
  payload: { currentBalance?: number; name?: string; category?: AssetCategory }
): Promise<void> {
  await apiClient.patch(`/budgets/${budgetId}/assets/${assetId}`, payload);
}

export async function deleteAssetAccount(
  budgetId: string,
  assetId: string
): Promise<void> {
  await apiClient.delete(`/budgets/${budgetId}/assets/${assetId}`);
}

export async function importSavingsGoalsToAssets(
  budgetId: string
): Promise<{ importedCount: number }> {
  const { data } = await apiClient.post<{ status: string; importedCount: number }>(
    `/budgets/${budgetId}/assets/import-goals`
  );
  return { importedCount: data.importedCount };
}

export async function recordAssetOperation(
  budgetId: string,
  assetId: string,
  payload: {
    mode: 'add' | 'withdraw' | 'set';
    amount: number;
    label?: string;
    counterpartyType?: 'external' | 'asset' | 'savings_goal' | 'budget_period';
    counterpartyId?: string;
    periodId?: string;
  }
): Promise<void> {
  await apiClient.post(`/budgets/${budgetId}/assets/${assetId}/operations`, payload);
}

export async function updateCheckingAccountBalance(
  budgetId: string,
  payload: { balance: number; periodId?: string; label?: string }
): Promise<{
  id: string;
  name: string;
  currentBalance: number;
  isCheckingAccount: boolean;
  updatedAt: string;
}> {
  const { data } = await apiClient.put<{
    status: string;
    checkingAccount: {
      id: string;
      name: string;
      currentBalance: number;
      isCheckingAccount: boolean;
      updatedAt: string;
    };
  }>(`/budgets/${budgetId}/checking-balance`, payload);
  return data.checkingAccount;
}

export async function deleteAssetOperation(
  budgetId: string,
  assetId: string,
  operationId: string
): Promise<AssetAccountDTO> {
  const { data } = await apiClient.delete<{ status: string; asset: AssetAccountDTO }>(
    `/budgets/${budgetId}/assets/${assetId}/operations/${operationId}`
  );
  return data.asset;
}

```

---

## `frontend/src/services/notification.service.ts`

```ts
import { apiClient } from './api';

export interface NotificationPreferences {
  dailyReminderEnabled: boolean;
  dailyReminderHour: string;
  upcomingDueAlertEnabled: boolean;
  envelopeThresholdAlertEnabled: boolean;
  envelopeThresholdPercent?: 75 | 80 | 90;
  sharedActivityAlertEnabled?: boolean;
  weeklyDigestEnabled?: boolean;
  weeklyDigestDay?: number;
  weeklyDigestHour?: string;
}

export function isPushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'Notification' in window &&
    'serviceWorker' in navigator &&
    'PushManager' in window
  );
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function subscribeToPushNotifications(): Promise<boolean> {
  if (!isPushSupported()) return false;

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return false;

  const { data } = await apiClient.get<{
    status: string;
    publicKey: string | null;
    configured: boolean;
  }>('/notifications/vapid-public-key');

  if (!data.configured || !data.publicKey) {
    return false;
  }

  const registration = await navigator.serviceWorker.ready;
  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(data.publicKey),
    });
  }

  const json = subscription.toJSON();
  if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
    return false;
  }

  await apiClient.post('/notifications/subscribe', {
    endpoint: json.endpoint,
    keys: {
      p256dh: json.keys.p256dh,
      auth: json.keys.auth,
    },
    userAgent: navigator.userAgent,
  });

  return true;
}

export async function updateNotificationPreferences(
  prefs: Partial<NotificationPreferences>
): Promise<NotificationPreferences> {
  const { data } = await apiClient.patch<{
    status: string;
    notificationPreferences: NotificationPreferences;
  }>('/notifications/preferences', prefs);
  return data.notificationPreferences;
}

export async function sendTestPushNotification(): Promise<{ sent: number }> {
  const { data } = await apiClient.post<{ status: string; sent: number }>(
    '/notifications/test'
  );
  return { sent: data.sent };
}

```

---

## `frontend/src/services/payeeRule.service.ts`

```ts
import { apiClient } from './api';
import type {
  PayeeAmountCondition,
  PayeeMatchType,
  PayeeRule,
  PayeeRuleTransactionType
} from '../utils/applyPayeeRules';

export async function fetchPayeeRules(budgetId: string): Promise<PayeeRule[]> {
  const { data } = await apiClient.get<{ status: string; rules: PayeeRule[] }>(
    `/budgets/${budgetId}/payee-rules`
  );
  return data.rules;
}

export async function createPayeeRule(
  budgetId: string,
  payload: {
    pattern?: string;
    matchType?: PayeeMatchType;
    transactionType?: PayeeRuleTransactionType;
    amountCondition?: PayeeAmountCondition;
    amountMin?: number;
    amountMax?: number;
    targetEnvelopeName?: string;
    renameLabel?: string;
    addTags?: string[];
    autoExcludeFromImport?: boolean;
    isActive?: boolean;
  }
): Promise<PayeeRule> {
  const { data } = await apiClient.post<{ status: string; rule: PayeeRule }>(
    `/budgets/${budgetId}/payee-rules`,
    payload
  );
  return data.rule;
}

export async function updatePayeeRule(
  budgetId: string,
  ruleId: string,
  payload: {
    pattern?: string;
    matchType?: PayeeMatchType;
    transactionType?: PayeeRuleTransactionType;
    amountCondition?: PayeeAmountCondition;
    amountMin?: number | null;
    amountMax?: number | null;
    targetEnvelopeName?: string | null;
    renameLabel?: string | null;
    addTags?: string[];
    autoExcludeFromImport?: boolean;
    isActive?: boolean;
  }
): Promise<PayeeRule> {
  const { data } = await apiClient.patch<{ status: string; rule: PayeeRule }>(
    `/budgets/${budgetId}/payee-rules/${ruleId}`,
    payload
  );
  return data.rule;
}

export async function deletePayeeRule(budgetId: string, ruleId: string): Promise<void> {
  await apiClient.delete(`/budgets/${budgetId}/payee-rules/${ruleId}`);
}

export async function reorderPayeeRules(
  budgetId: string,
  orderedIds: string[]
): Promise<PayeeRule[]> {
  const { data } = await apiClient.patch<{ status: string; rules: PayeeRule[] }>(
    `/budgets/${budgetId}/payee-rules/reorder`,
    { orderedIds }
  );
  return data.rules;
}

export interface ServerCategorySuggestion {
  envelopeId: string;
  envelopeName: string;
  confidence: number;
  source: 'payee_rule' | 'naive_bayes';
  reason: string;
}

export interface PayeeRuleSuggestion {
  pattern: string;
  targetEnvelopeName: string;
  targetEnvelopeId?: string;
  occurrences: number;
  reason: string;
}

export async function suggestCategoryServer(
  budgetId: string,
  payload: { label: string; amount?: number; date?: string }
): Promise<ServerCategorySuggestion | null> {
  const { data } = await apiClient.post<{
    status: string;
    suggestion: ServerCategorySuggestion | null;
  }>(`/budgets/${budgetId}/categorize-suggest`, payload);
  return data.suggestion;
}

export async function fetchPayeeRuleSuggestions(
  budgetId: string
): Promise<PayeeRuleSuggestion[]> {
  const { data } = await apiClient.get<{
    status: string;
    suggestions: PayeeRuleSuggestion[];
  }>(`/budgets/${budgetId}/payee-rules/suggestions`);
  return data.suggestions;
}

```

---

## `frontend/src/services/period.service.ts`

```ts
import type { ClosePeriodResponse, PeriodWithEnvelopesResponse } from '../types/api.types';
import type { PeriodPredictionsResponse } from '../types/prediction.types';
import { apiClient } from './api';

export type CloseEnvelopeAction = 'rollover_next_month' | 'transfer_to_goal' | 'reset_zero';

export interface CloseEnvelopeDecisionPayload {
  envelopeId: string;
  action: CloseEnvelopeAction;
  goalId?: string;
}

export interface CloseNextMonthAdjustmentPayload {
  sourceEnvelopeId: string;
  allocatedAmount: number;
  include?: boolean;
}

export interface ClosePeriodPayload {
  envelopeDecisions?: CloseEnvelopeDecisionPayload[];
  nextMonthAdjustments?: CloseNextMonthAdjustmentPayload[];
}

export async function getCurrentPeriod(budgetId: string): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.get<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/current`
  );
  return data;
}

export async function getPeriodByMonth(
  budgetId: string,
  year: number,
  month: number
): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.get<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/by-month`,
    {
      params: { year, month }
    }
  );
  return data;
}

export async function triggerPeriodRollover(
  budgetId: string,
  periodId: string
): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.post<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/${periodId}/rollover`
  );
  return data;
}

export async function closePeriod(
  budgetId: string,
  periodId: string,
  payload: ClosePeriodPayload
): Promise<ClosePeriodResponse> {
  const { data } = await apiClient.post<ClosePeriodResponse>(
    `/budgets/${budgetId}/periods/${periodId}/close`,
    payload
  );
  return data;
}

export async function reopenPeriod(
  budgetId: string,
  periodId: string
): Promise<{ status: string; period: PeriodWithEnvelopesResponse['period'] }> {
  const { data } = await apiClient.post<{
    status: string;
    period: PeriodWithEnvelopesResponse['period'];
  }>(`/budgets/${budgetId}/periods/${periodId}/reopen`);
  return data;
}

export async function getPeriodPredictions(
  budgetId: string,
  periodId: string
): Promise<PeriodPredictionsResponse> {
  const { data } = await apiClient.get<PeriodPredictionsResponse>(
    `/budgets/${budgetId}/periods/${periodId}/predictions`
  );
  return data;
}

export interface BootstrapCustomEnvelopePayload {
  name: string;
  amount: number;
  icon?: string;
  color?: string;
}

export interface BootstrapSavingsGoalPayload {
  name: string;
  icon?: string;
  color?: string;
}

export interface BootstrapCurrentPeriodPayload {
  monthlyIncome: number;
  fixedAmount: number;
  groceriesAmount: number;
  leisureAmount: number;
  savingsAmount: number;
  locale?: 'fr' | 'en';
  groceriesName?: string;
  leisureName?: string;
  customEnvelopes?: BootstrapCustomEnvelopePayload[];
  savingsGoal?: BootstrapSavingsGoalPayload;
}

export interface BootstrapCurrentPeriodResponse extends PeriodWithEnvelopesResponse {
  bootstrapped: boolean;
}

export async function bootstrapCurrentPeriod(
  budgetId: string,
  payload: BootstrapCurrentPeriodPayload
): Promise<BootstrapCurrentPeriodResponse> {
  const { data } = await apiClient.post<BootstrapCurrentPeriodResponse>(
    `/budgets/${budgetId}/periods/current/bootstrap`,
    payload
  );
  return data;
}

export async function syncRecurringFromPrevious(
  budgetId: string,
  periodId: string
): Promise<{ status: string; addedCount: number }> {
  const { data } = await apiClient.post<{ status: string; addedCount: number }>(
    `/budgets/${budgetId}/periods/${periodId}/sync-recurring`
  );
  return data;
}

```

---

## `frontend/src/services/search.service.ts`

```ts
import { apiClient } from './api';

export type GlobalSearchFilterType =
  | 'all'
  | 'variable_expense'
  | 'fixed_charge'
  | 'income'
  | 'notes';

export interface GlobalSearchItem {
  id: string;
  kind: 'transaction' | 'fixed_charge' | 'income';
  title: string;
  notes?: string;
  tags?: string[];
  amount: number;
  date: string;
  periodId: string;
  month: number;
  year: number;
  envelopeId: string;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
  memberId?: string;
}

export interface SearchBudgetSummary {
  count: number;
  totalAmount: number;
  expensesTotal: number;
  incomesTotal: number;
}

export interface SearchBudgetResponse {
  items: GlobalSearchItem[];
  totalCount: number;
  summary?: SearchBudgetSummary;
}

export async function searchBudgetItems(
  budgetId: string,
  params: {
    q: string;
    tag?: string;
    dateFrom?: string;
    dateTo?: string;
    minAmount?: number;
    maxAmount?: number;
    type?: GlobalSearchFilterType;
    limit?: number;
  }
): Promise<SearchBudgetResponse> {
  const { data } = await apiClient.get<SearchBudgetResponse>(`/budgets/${budgetId}/search`, {
    params: {
      q: params.q,
      ...(params.tag ? { tag: params.tag } : {}),
      ...(params.dateFrom ? { dateFrom: params.dateFrom } : {}),
      ...(params.dateTo ? { dateTo: params.dateTo } : {}),
      ...(params.minAmount !== undefined ? { minAmount: params.minAmount } : {}),
      ...(params.maxAmount !== undefined ? { maxAmount: params.maxAmount } : {}),
      type: params.type ?? 'all',
      limit: params.limit ?? 30
    }
  });
  return data;
}

```

---

## `frontend/src/services/transaction.service.ts`

```ts
import type {
  TransactionDeleteResponse,
  TransactionMutationResponse,
  TransactionsListResponse
} from '../types/api.types';
import type {
  PendingReimbursementItem,
  ReimbursementStatus,
  TransactionType
} from '../types/budget.types';
import { apiClient } from './api';

export interface CreateTransactionPayload {
  envelopeId: string;
  amount: number;
  label: string;
  date?: string;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursementFrom?: string;
}

export interface UpdateTransactionPayload {
  envelopeId?: string;
  amount?: number;
  label?: string;
  date?: string;
  type?: TransactionType;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number | null;
  reimbursementFrom?: string | null;
}

export interface PendingReimbursementsResponse {
  status: 'ok';
  items: PendingReimbursementItem[];
  totalPending: number;
}

export async function listTransactions(
  periodId: string,
  envelopeId?: string
): Promise<TransactionsListResponse> {
  const { data } = await apiClient.get<TransactionsListResponse>(
    `/periods/${periodId}/transactions`,
    {
      params: envelopeId ? { envelopeId } : undefined
    }
  );
  return data;
}

export async function createTransaction(
  periodId: string,
  payload: CreateTransactionPayload
): Promise<TransactionMutationResponse> {
  const { data } = await apiClient.post<TransactionMutationResponse>(
    `/periods/${periodId}/transactions`,
    payload
  );
  return data;
}

export async function updateTransaction(
  periodId: string,
  transactionId: string,
  payload: UpdateTransactionPayload
): Promise<TransactionMutationResponse> {
  const { data } = await apiClient.patch<TransactionMutationResponse>(
    `/periods/${periodId}/transactions/${transactionId}`,
    payload
  );
  return data;
}

export async function deleteTransaction(
  periodId: string,
  transactionId: string,
  scope: 'single' | 'group' = 'single'
): Promise<TransactionDeleteResponse> {
  const query = scope === 'group' ? '?scope=group' : '';
  const { data } = await apiClient.delete<TransactionDeleteResponse>(
    `/periods/${periodId}/transactions/${transactionId}${query}`
  );
  return data;
}

export async function reimburseTransaction(
  periodId: string,
  transactionId: string,
  amount?: number
): Promise<TransactionMutationResponse> {
  const { data } = await apiClient.post<TransactionMutationResponse>(
    `/periods/${periodId}/transactions/${transactionId}/reimburse`,
    amount !== undefined ? { amount } : {}
  );
  return data;
}

export async function listPendingReimbursements(
  budgetId: string
): Promise<PendingReimbursementsResponse> {
  const { data } = await apiClient.get<PendingReimbursementsResponse>(
    `/budgets/${budgetId}/reimbursements/pending`
  );
  return data;
}

export interface ImportTransactionItemPayload {
  envelopeId: string;
  amount: number;
  label: string;
  date: string;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
}

export interface ImportTransactionsResponse {
  status: 'ok';
  importedCount: number;
  skippedDuplicatesCount: number;
  transactions: import('../types/budget.types').TransactionItem[];
  envelopes: import('../types/budget.types').EnvelopeItem[];
  period: import('../types/budget.types').BudgetPeriod;
}

export interface BalanceReconciliationResult {
  theoreticalBalance: number;
  bankBalance: number;
  difference: number;
  status: 'balanced' | 'under' | 'over';
  suggestedAdjustmentAmount: number;
}

export interface ReconcileBalanceResponse {
  status: 'ok';
  reconciliation: BalanceReconciliationResult;
}

export async function importTransactions(
  periodId: string,
  items: ImportTransactionItemPayload[]
): Promise<ImportTransactionsResponse> {
  const { data } = await apiClient.post<ImportTransactionsResponse>(
    `/periods/${periodId}/transactions/import`,
    { items }
  );
  return data;
}

export interface TransactionSuggestion {
  label: string;
  envelopeName: string;
  lastAmount: number;
  count: number;
}

export async function getTransactionSuggestions(
  budgetId: string
): Promise<TransactionSuggestion[]> {
  const { data } = await apiClient.get<{ suggestions: TransactionSuggestion[] }>(
    `/budgets/${budgetId}/transactions/suggestions`
  );
  return data.suggestions;
}


export async function reconcilePeriodBalance(
  periodId: string,
  bankBalance: number
): Promise<ReconcileBalanceResponse> {
  const { data } = await apiClient.post<ReconcileBalanceResponse>(
    `/periods/${periodId}/transactions/reconcile`,
    { bankBalance }
  );
  return data;
}


export interface SplitTransactionPayload {
  label: string;
  date?: string;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  parts: Array<{ envelopeId: string; amount: number }>;
}

export async function splitTransaction(
  periodId: string,
  payload: SplitTransactionPayload
): Promise<{
  status: 'ok';
  splitGroupId: string;
  transactions: import('../types/budget.types').TransactionItem[];
}> {
  const { data } = await apiClient.post<{
    status: 'ok';
    splitGroupId: string;
    transactions: import('../types/budget.types').TransactionItem[];
  }>(`/periods/${periodId}/transactions/split`, payload);
  return data;
}


export interface DetectedAnomalyItem {
  transactionId: string;
  envelopeId: string;
  envelopeName: string;
  label: string;
  amount: number;
  date: string;
  severity: 'info' | 'warning';
  reason: string;
}

export interface EnvelopeAnomalyThreshold {
  median: number;
  historyCount: number;
  warningThreshold: number | null;
}

export interface PeriodAnomaliesResponse {
  status: 'ok';
  anomalies: DetectedAnomalyItem[];
  envelopeThresholds: Record<string, EnvelopeAnomalyThreshold>;
}

export async function getPeriodAnomalies(periodId: string): Promise<PeriodAnomaliesResponse> {
  const { data } = await apiClient.get<PeriodAnomaliesResponse>(
    `/periods/${periodId}/transactions/anomalies`
  );
  return data;
}

export async function dismissTransactionAnomaly(
  periodId: string,
  transactionId: string
): Promise<void> {
  await apiClient.patch(`/periods/${periodId}/transactions/${transactionId}/dismiss-anomaly`);
}

```

---

## `frontend/src/services/weeklyHabit.service.ts`

```ts
import { apiClient } from './api';

export type WeeklyRhythmStatus = 'serene' | 'watch' | 'adjust';

export interface UpcomingFixedChargeItem {
  id: string;
  periodId: string;
  name: string;
  icon: string;
  color: string;
  amount: number;
  dueDate: string;
}

export interface EnvelopeToWatchItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentAmount: number;
  remainingAmount: number;
  consumedPercent: number;
}

export interface WeeklyDigestResult {
  periodId: string | null;
  periodLabel: string;
  remainingToLive: number;
  dailyAllowance: number;
  daysRemaining: number;
  monthProgressPercent: number;
  rhythmStatus: WeeklyRhythmStatus;
  upcomingFixedCharges: UpcomingFixedChargeItem[];
  upcomingFixedTotal: number;
  envelopesToWatch: EnvelopeToWatchItem[];
  positiveNote: string;
}

export type MilestoneCategory =
  | 'zero_based'
  | 'emergency_fund'
  | 'regularity'
  | 'savings'
  | 'serenity';

export interface HabitMilestoneItem {
  id: string;
  category: MilestoneCategory;
  title: string;
  description: string;
  unlocked: boolean;
  progress: number;
  currentValue: number;
  targetValue: number;
}

export interface WeeklyHabitResponse {
  digest: WeeklyDigestResult;
  milestones: HabitMilestoneItem[];
}

export async function fetchBudgetWeeklyHabit(budgetId: string): Promise<WeeklyHabitResponse> {
  const { data } = await apiClient.get<WeeklyHabitResponse>(`/budgets/${budgetId}/weekly-digest`);
  return data;
}

```

---

## `frontend/src/services/wrapped.service.ts`

```ts
import { apiClient } from './api';

export interface WrappedTopEnvelope {
  name: string;
  icon: string;
  color: string;
  totalSpent: number;
}

export interface WrappedBestMonth {
  periodId: string;
  label: string;
  month: number;
  remainingToLive: number;
}

export interface WrappedTagItem {
  tag: string;
  totalSpent: number;
  count: number;
}

export interface WrappedMemberItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  incomeContributed: number;
  expensesPaid: number;
}

export interface AnnualWrappedData {
  budgetId: string;
  budgetName: string;
  budgetType: 'personal' | 'shared';
  year: number;
  availableYears: number[];
  periodsCount: number;
  macro: {
    totalIncome: number;
    totalFixedCharges: number;
    totalVariableSpent: number;
    totalSaved: number;
    savingsRate: number;
  };
  highlights: {
    bestMonth: WrappedBestMonth | null;
    topEnvelopes: WrappedTopEnvelope[];
    bestControlledEnvelope: {
      name: string;
      icon: string;
      usagePercentage: number;
    } | null;
    zeroBasedScore: number;
  };
  topTags: WrappedTagItem[];
  memberBreakdown: WrappedMemberItem[];
  patrimoine?: {
    totalAssets: number;
    totalLiabilities: number;
    netWorth: number;
  };
}

export async function fetchAnnualWrapped(
  budgetId: string,
  year?: number
): Promise<AnnualWrappedData> {
  const query = year ? `?year=${year}` : '';
  const { data } = await apiClient.get<{ status: string; wrapped: AnnualWrappedData }>(
    `/budgets/${budgetId}/wrapped${query}`
  );
  return data.wrapped;
}

```

---

## `frontend/src/utils/activeBalance.ts`

```ts
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

export interface ActiveBalanceMetrics {
  receivedIncome: number;
  paidFixedCharges: number;
  upcomingFixedCharges: number;
  activeBalance: number;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Calcule le solde actif estimé sur le compte bancaire (sans les dépenses fixes futures) :
 * Revenus perçus (✓) − Dépenses fixes payées (✓) − Épargne du mois − Dépenses variables saisies.
 */
export function computeActiveAccountBalance(
  envelopes: EnvelopeItem[],
  summary: Pick<BudgetPeriodSummary, 'plannedSavings' | 'spentVariables'>
): ActiveBalanceMetrics {
  const receivedIncome = round2(
    envelopes
      .filter((item) => item.pillar === 'income' && item.isPaid)
      .reduce((acc, item) => acc + item.allocatedAmount, 0)
  );

  const paidFixedCharges = round2(
    envelopes
      .filter((item) => item.pillar === 'fixed_charge' && item.isPaid)
      .reduce((acc, item) => acc + item.allocatedAmount, 0)
  );

  const upcomingFixedCharges = round2(
    envelopes
      .filter((item) => item.pillar === 'fixed_charge' && !item.isPaid)
      .reduce((acc, item) => acc + item.allocatedAmount, 0)
  );

  const activeBalance = round2(
    receivedIncome - paidFixedCharges - summary.plannedSavings - summary.spentVariables
  );

  return {
    receivedIncome,
    paidFixedCharges,
    upcomingFixedCharges,
    activeBalance
  };
}

```

---

## `frontend/src/utils/androidWidgetBridge.ts`

```ts
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor, registerPlugin } from '@capacitor/core';

/**
 * Pont sécurisé entre React et le plugin natif Android `WidgetBridgePlugin.kt`.
 * Sur navigateur Web / PWA (PC, iOS, Android Chrome), toutes les fonctions sont des no-op silencieux.
 */

export interface AndroidWidgetEnvelopeItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  allocated: number;
  spent: number;
  remaining: number;
  percentUsed: number;
}

export interface AndroidWidgetPayload {
  budgetId?: string;
  dailyBudget: number;
  remainingToLive: number;
  daysRemaining: number;
  budgetName: string;
  isNegative: boolean;
  envelopes?: AndroidWidgetEnvelopeItem[];
}

export interface WidgetEnvelopeSource {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  allocatedAmount: number;
  rolloverAmount?: number;
  spentOrPaidAmount: number;
}

/**
 * Sélectionne jusqu'à `limit` enveloppes prioritaires pour le widget Android « Mes Enveloppes »,
 * en incluant `rolloverAmount` dans le disponible et en triant par taux d'utilisation décroissant.
 */
export function selectTopWidgetEnvelopes(
  envelopes: WidgetEnvelopeSource[],
  limit = 4
): AndroidWidgetEnvelopeItem[] {
  return envelopes
    .map((env) => {
      const allocated =
        Math.round(((env.allocatedAmount || 0) + (env.rolloverAmount || 0)) * 100) / 100;
      const spent = Math.round((env.spentOrPaidAmount || 0) * 100) / 100;
      const remaining = Math.round((allocated - spent) * 100) / 100;
      const percentUsed =
        allocated > 0 ? Math.max(0, Math.round((spent / allocated) * 100)) : spent > 0 ? 100 : 0;
      return {
        id: env.id,
        name: env.name.slice(0, 28),
        icon: env.icon || '💳',
        color: env.color || '#7C3AED',
        allocated,
        spent,
        remaining,
        percentUsed
      };
    })
    .sort((a, b) => b.percentUsed - a.percentUsed || b.allocated - a.allocated)
    .slice(0, Math.max(1, limit));
}

interface NativeWidgetBridgePlugin {
  updateWidgetData: (payload: AndroidWidgetPayload) => Promise<void>;
}

const RegisteredWidgetBridge = registerPlugin<NativeWidgetBridgePlugin>('WidgetBridge');

interface NativeCapacitorGlobal {
  isNativePlatform?: () => boolean;
  Plugins?: {
    WidgetBridge?: NativeWidgetBridgePlugin;
    App?: {
      addListener: (
        eventName: 'appUrlOpen',
        listenerFunc: (event: { url: string }) => void
      ) => Promise<{ remove: () => Promise<void> }>;
      getLaunchUrl?: () => Promise<{ url?: string } | null>;
    };
  };
}

function getCapacitorGlobal(): NativeCapacitorGlobal | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { Capacitor?: NativeCapacitorGlobal }).Capacitor;
}

export function isAndroidNativeApp(): boolean {
  try {
    return Boolean(getCapacitorGlobal()?.isNativePlatform?.() || Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}

/**
 * Synchronise les indicateurs du jour vers les widgets d'écran d'accueil Android.
 * Ne fait rien sur navigateur web.
 */
export async function syncAndroidWidgetData(payload: AndroidWidgetPayload): Promise<boolean> {
  if (!isAndroidNativeApp()) {
    return false;
  }
  const bridge = getCapacitorGlobal()?.Plugins?.WidgetBridge ?? RegisteredWidgetBridge;
  if (!bridge?.updateWidgetData) {
    return false;
  }
  try {
    await bridge.updateWidgetData({
      ...(payload.budgetId ? { budgetId: payload.budgetId } : {}),
      dailyBudget: Math.round(payload.dailyBudget * 100) / 100,
      remainingToLive: Math.round(payload.remainingToLive * 100) / 100,
      daysRemaining: Math.max(0, Math.round(payload.daysRemaining)),
      budgetName: payload.budgetName.slice(0, 40),
      isNegative: Boolean(payload.isNegative),
      ...(payload.envelopes ? { envelopes: payload.envelopes.slice(0, 4) } : {})
    });
    return true;
  } catch {
    return false;
  }
}

let launchUrlConsumed = false;

/**
 * Écoute les deep-links natifs Android (`eparnio://quick-add?...`) déclenchés par les widgets,
 * y compris lors d'un démarrage à froid (cold start via `App.getLaunchUrl()`).
 */
export function subscribeNativeAppUrlOpen(
  onUrlOpen: (url: string) => void
): () => void {
  if (!isAndroidNativeApp()) {
    return () => {};
  }
  const appPlugin = getCapacitorGlobal()?.Plugins?.App ?? CapacitorApp;
  if (!appPlugin?.addListener) {
    return () => {};
  }

  let cleanup: (() => Promise<void>) | null = null;
  let cancelled = false;

  if (!launchUrlConsumed && typeof appPlugin.getLaunchUrl === 'function') {
    launchUrlConsumed = true;
    void appPlugin
      .getLaunchUrl()
      .then((launch) => {
        if (!cancelled && launch?.url) {
          onUrlOpen(launch.url);
        }
      })
      .catch(() => {
        // Ignorer si getLaunchUrl n'est pas disponible
      });
  }

  void appPlugin
    .addListener('appUrlOpen', (event) => {
      if (event?.url) {
        onUrlOpen(event.url);
      }
    })
    .then((handle) => {
      if (cancelled) {
        void handle.remove();
      } else {
        cleanup = handle.remove;
      }
    })
    .catch(() => {
      // Ignorer si le plugin App n'est pas disponible
    });

  return () => {
    cancelled = true;
    if (cleanup) {
      void cleanup();
    }
  };
}

```

---

## `frontend/src/utils/applyPayeeRules.ts`

```ts
export type PayeeMatchType = 'contains' | 'starts_with' | 'exact';
export type PayeeRuleTransactionType = 'all' | 'expense' | 'income';
export type PayeeAmountCondition = 'any' | 'exact' | 'min' | 'max' | 'between';

export interface PayeeRule {
  id: string;
  budgetId: string;
  pattern: string;
  matchType: PayeeMatchType;
  transactionType: PayeeRuleTransactionType;
  amountCondition?: PayeeAmountCondition;
  amountMin?: number;
  amountMax?: number;
  targetEnvelopeName?: string;
  renameLabel?: string;
  addTags: string[];
  autoExcludeFromImport: boolean;
  isActive: boolean;
  order: number;
}

export interface EnvelopeMatchCandidate {
  id: string;
  name: string;
  icon?: string;
}

export interface AppliedPayeeRuleResult {
  matchedRule: PayeeRule;
  resolvedEnvelopeId?: string;
  resolvedEnvelopeName?: string;
  renameLabel?: string;
  addTags: string[];
  autoExcludeFromImport: boolean;
}

export function normalizeRuleText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Nettoie un libellé bancaire brut (`CB MONOPRIX 14/11 75011`, `PRLV SEPA NETFLIX.COM`)
 * pour suggérer un motif propre lors de la création d'une règle à la volée.
 */
export function extractSuggestedPattern(rawLabel: string): string {
  const cleaned = rawLabel
    .replace(/^(cb|carte|paiement\s+psc|paiement\s+cb|prlv\s+sepa|prlv|vir\s+sepa|virement)\s+/i, '')
    .replace(/\b\d{2}\/\d{2}(\/\d{2,4})?\b/g, ' ')
    .replace(/\b\d{4,}\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return (cleaned || rawLabel.trim()).slice(0, 80);
}

function matchesAmountCondition(rule: PayeeRule, amount?: number): boolean {
  const cond = rule.amountCondition ?? 'any';
  if (cond === 'any') return true;
  if (amount === undefined || !Number.isFinite(amount)) return false;

  const absAmount = Math.round(Math.abs(amount) * 100) / 100;
  if (cond === 'exact') {
    return rule.amountMin !== undefined && Math.abs(absAmount - rule.amountMin) < 0.005;
  }
  if (cond === 'min') {
    return rule.amountMin !== undefined && absAmount >= rule.amountMin - 0.001;
  }
  if (cond === 'max') {
    return rule.amountMax !== undefined && absAmount <= rule.amountMax + 0.001;
  }
  if (cond === 'between') {
    return (
      rule.amountMin !== undefined &&
      rule.amountMax !== undefined &&
      absAmount >= rule.amountMin - 0.001 &&
      absAmount <= rule.amountMax + 0.001
    );
  }
  return true;
}

/**
 * Évalue de manière déterministe les règles actives (triées par `order`) sur un libellé brut
 * et/ou un montant, et retourne la première règle correspondante avec l'enveloppe résolue.
 */
export function applyPayeeRules(
  rawLabel: string,
  transactionType: 'expense' | 'income',
  rules: PayeeRule[],
  activeEnvelopes: EnvelopeMatchCandidate[],
  amount?: number
): AppliedPayeeRuleResult | null {
  const normalizedInput = normalizeRuleText(rawLabel);
  const hasAmount = amount !== undefined && Number.isFinite(amount);
  if ((!normalizedInput && !hasAmount) || rules.length === 0) {
    return null;
  }

  const orderedActiveRules = [...rules]
    .filter((r) => {
      if (!r.isActive) return false;
      const hasPattern = Boolean(r.pattern && r.pattern.trim().length > 0);
      const hasAmountRule = Boolean(r.amountCondition && r.amountCondition !== 'any');
      return hasPattern || hasAmountRule;
    })
    .sort((a, b) => a.order - b.order);

  for (const rule of orderedActiveRules) {
    if (rule.transactionType !== 'all' && rule.transactionType !== transactionType) {
      continue;
    }

    const normalizedPattern = normalizeRuleText(rule.pattern ?? '');
    if (normalizedPattern) {
      if (!normalizedInput) continue;
      let isLabelMatch = false;
      if (rule.matchType === 'exact') {
        isLabelMatch = normalizedInput === normalizedPattern;
      } else if (rule.matchType === 'starts_with') {
        isLabelMatch = normalizedInput.startsWith(normalizedPattern);
      } else {
        isLabelMatch = normalizedInput.includes(normalizedPattern);
      }
      if (!isLabelMatch) continue;
    }

    if (!matchesAmountCondition(rule, amount)) {
      continue;
    }

    let resolvedEnvelopeId: string | undefined;
    let resolvedEnvelopeName: string | undefined;
    if (rule.targetEnvelopeName) {
      const targetNorm = normalizeRuleText(rule.targetEnvelopeName);
      const matchedEnv = activeEnvelopes.find(
        (env) => normalizeRuleText(env.name) === targetNorm
      );
      if (matchedEnv) {
        resolvedEnvelopeId = matchedEnv.id;
        resolvedEnvelopeName = matchedEnv.name;
      }
    }

    return {
      matchedRule: rule,
      ...(resolvedEnvelopeId ? { resolvedEnvelopeId, resolvedEnvelopeName } : {}),
      ...(rule.renameLabel ? { renameLabel: rule.renameLabel } : {}),
      addTags: rule.addTags ?? [],
      autoExcludeFromImport: Boolean(rule.autoExcludeFromImport)
    };
  }

  return null;
}

```

---

## `frontend/src/utils/csvParser.ts`

```ts
import type { EnvelopeItem as Envelope, TransactionItem as Transaction } from '../types/budget.types';

export interface ParsedBankOperation {
  id: string;
  date: string; // YYYY-MM-DD
  label: string;
  amount: number; // positive debit amount
  suggestedEnvelopeId: string | null;
  dedupKey: string;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildClientDedupKey(dateIso: string, amount: number, label: string): string {
  const day = dateIso.slice(0, 10);
  return `${day}|${amount.toFixed(2)}|${normalizeText(label)}`;
}

function parseFrenchOrIsoDate(raw: string): string | null {
  const trimmed = raw.trim().replace(/^["']|["']$/g, '');
  if (!trimmed) {
    return null;
  }

  // YYYY-MM-DD or YYYY-MM-DDTHH:mm...
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const frMatch = /^(\d{2})[/-](\d{2})[/-](\d{4})$/.exec(trimmed);
  if (frMatch) {
    return `${frMatch[3]}-${frMatch[2]}-${frMatch[1]}`;
  }

  // OFX YYYYMMDD...
  const ofxMatch = /^(\d{4})(\d{2})(\d{2})/.exec(trimmed);
  if (ofxMatch) {
    return `${ofxMatch[1]}-${ofxMatch[2]}-${ofxMatch[3]}`;
  }

  return null;
}

function parseFrenchAmount(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\s+/g, '')
    .replace(/€/g, '')
    .replace(',', '.');

  if (!cleaned) {
    return null;
  }
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

function splitCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export function suggestEnvelopeForLabel(
  label: string,
  envelopes: Envelope[],
  pastTransactions: Transaction[]
): string | null {
  const normLabel = normalizeText(label);
  if (!normLabel || envelopes.length === 0) {
    return null;
  }

  // 1. Exact or substring match against past transactions
  for (const tx of pastTransactions) {
    const normTx = normalizeText(tx.label);
    if (normTx && (normLabel.includes(normTx) || normTx.includes(normLabel))) {
      if (envelopes.some((env) => env.id === tx.envelopeId)) {
        return tx.envelopeId;
      }
    }
  }

  // 2. Keyword match against envelope names
  for (const env of envelopes) {
    const normEnv = normalizeText(env.name);
    if (normEnv && (normLabel.includes(normEnv) || normEnv.includes(normLabel))) {
      return env.id;
    }
  }

  return null;
}

function parseOfxContent(
  content: string,
  envelopes: Envelope[],
  pastTransactions: Transaction[]
): ParsedBankOperation[] {
  const blocks = content.split(/<STMTTRN>/i).slice(1);
  const operations: ParsedBankOperation[] = [];

  blocks.forEach((block, index) => {
    const dateMatch = /<DTPOSTED>([^<\r\n]+)/i.exec(block);
    const amountMatch = /<TRNAMT>([^<\r\n]+)/i.exec(block);
    const nameMatch = /<NAME>([^<\r\n]+)/i.exec(block);
    const memoMatch = /<MEMO>([^<\r\n]+)/i.exec(block);

    const parsedDate = dateMatch ? parseFrenchOrIsoDate(dateMatch[1]) : null;
    const parsedAmount = amountMatch ? parseFrenchAmount(amountMatch[1]) : null;
    const rawLabel = (nameMatch?.[1] || memoMatch?.[1] || '').trim();

    if (!parsedDate || parsedAmount === null || !rawLabel || parsedAmount >= 0) {
      return;
    }

    const absAmount = Math.round(Math.abs(parsedAmount) * 100) / 100;
    if (absAmount <= 0) {
      return;
    }

    operations.push({
      id: `ofx-${index}-${parsedDate}`,
      date: parsedDate,
      label: rawLabel.slice(0, 100),
      amount: absAmount,
      suggestedEnvelopeId: suggestEnvelopeForLabel(rawLabel, envelopes, pastTransactions),
      dedupKey: buildClientDedupKey(parsedDate, absAmount, rawLabel)
    });
  });

  return operations;
}

export function parseBankStatement(
  content: string,
  envelopes: Envelope[],
  pastTransactions: Transaction[]
): ParsedBankOperation[] {
  const trimmed = content.trim();
  if (!trimmed) {
    return [];
  }

  if (/<OFX>/i.test(trimmed) || /<STMTTRN>/i.test(trimmed)) {
    return parseOfxContent(trimmed, envelopes, pastTransactions);
  }

  const lines = trimmed.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    return [];
  }

  const headerLine = lines[0];
  const delimiter = headerLine.includes(';') ? ';' : ',';
  const headers = splitCsvLine(headerLine, delimiter).map((h) => normalizeText(h));

  const dateIdx = headers.findIndex((h) => h.includes('date'));
  const labelIdx = headers.findIndex(
    (h) => h.includes('libelle') || h.includes('label') || h.includes('description') || h.includes('nom')
  );
  const debitIdx = headers.findIndex((h) => h.includes('debit'));
  const amountIdx = headers.findIndex(
    (h) => h.includes('montant') || h.includes('amount') || h.includes('valeur')
  );

  if (dateIdx === -1 || labelIdx === -1 || (debitIdx === -1 && amountIdx === -1)) {
    return [];
  }

  const operations: ParsedBankOperation[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i], delimiter);
    const parsedDate = parseFrenchOrIsoDate(cols[dateIdx] ?? '');
    const rawLabel = (cols[labelIdx] ?? '').replace(/^["']|["']$/g, '').trim();

    if (!parsedDate || !rawLabel) {
      continue;
    }

    let debitAmount: number | null = null;
    if (debitIdx !== -1 && cols[debitIdx]) {
      const val = parseFrenchAmount(cols[debitIdx]);
      if (val !== null && val !== 0) {
        debitAmount = Math.abs(val);
      }
    } else if (amountIdx !== -1 && cols[amountIdx]) {
      const val = parseFrenchAmount(cols[amountIdx]);
      // Negative amounts in bank CSVs represent expenses/debits
      if (val !== null && val < 0) {
        debitAmount = Math.abs(val);
      }
    }

    if (debitAmount === null || debitAmount <= 0) {
      continue;
    }

    const rounded = Math.round(debitAmount * 100) / 100;
    operations.push({
      id: `csv-${i}-${parsedDate}`,
      date: parsedDate,
      label: rawLabel.slice(0, 100),
      amount: rounded,
      suggestedEnvelopeId: suggestEnvelopeForLabel(rawLabel, envelopes, pastTransactions),
      dedupKey: buildClientDedupKey(parsedDate, rounded, rawLabel)
    });
  }

  return operations;
}

```

---

## `frontend/src/utils/currency.ts`

```ts
/**
 * Arrondit un montant monétaire à 2 décimales de manière déterministe
 * (protégé contre les dérives flottantes IEEE 754 et les valeurs non finies).
 */
export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Additionne une liste de montants monétaires en retournant un total arrondi à 2 décimales.
 */
export function sumCurrency(values: number[]): number {
  return roundCurrency(
    values.reduce((acc, item) => acc + (Number.isFinite(item) ? item : 0), 0)
  );
}

```

---

## `frontend/src/utils/emergencyFund.ts`

```ts
import type { AssetAccountDTO } from '../services/netWorth.service';
import type { SavingsGoalItem } from '../types/budget.types';

/**
 * Calcule le montant total du matelas d'urgence en combinant :
 * - le solde des comptes patrimoniaux de catégorie « cash » (liquidités uniquement),
 * - les objectifs d'épargne qui ne sont PAS déjà liés à un compte liquide (pour éviter le double comptage).
 */
export function computeEmergencyFundAmount(
  goals: Array<Pick<SavingsGoalItem, 'currentAmount' | 'assetAccountId'>>,
  accounts: Array<Pick<AssetAccountDTO, 'id' | 'category' | 'currentBalance'>> = []
): { totalAmount: number; liquidAssetsTotal: number } {
  const cashAccounts = accounts.filter((account) => account.category === 'cash');
  const cashAccountIds = new Set(cashAccounts.map((account) => account.id));

  const liquidAssetsTotal = cashAccounts.reduce(
    (sum, account) => sum + Math.max(0, account.currentBalance),
    0
  );

  const unlinkedGoalsTotal = goals.reduce((sum, goal) => {
    if (goal.assetAccountId && cashAccountIds.has(goal.assetAccountId)) {
      return sum;
    }
    return sum + Math.max(0, goal.currentAmount);
  }, 0);

  return {
    totalAmount: liquidAssetsTotal + unlinkedGoalsTotal,
    liquidAssetsTotal
  };
}

```

---

## `frontend/src/utils/envelopeUsage.ts`

```ts
import type { EnvelopeItem } from '../types/budget.types';

export const ENVELOPE_USAGE_STORAGE_KEY = 'eparnio:envelopeUsage:v1';

interface EnvelopeUsageEntry {
  count: number;
  lastUsedAt: number;
}

type EnvelopeUsageStore = Record<string, Record<string, EnvelopeUsageEntry>>;

function normalizeEnvelopeKey(name: string): string {
  return name.trim().toLowerCase();
}

function readUsageStore(): EnvelopeUsageStore {
  try {
    const raw = window.localStorage.getItem(ENVELOPE_USAGE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as EnvelopeUsageStore;
    }
  } catch {
    // Ignorer les erreurs de stockage privé ou JSON invalide.
  }
  return {};
}

function writeUsageStore(store: EnvelopeUsageStore): void {
  try {
    window.localStorage.setItem(ENVELOPE_USAGE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignorer les erreurs de quota / navigation privée.
  }
}

/**
 * Enregistre l'utilisation d'une enveloppe (clé par nom normalisé et budgetId
 * pour rester persistant d'un mois à l'autre lors de la reconduction).
 */
export function recordEnvelopeUsage(
  envelope: Pick<EnvelopeItem, 'budgetId' | 'name'>,
  now: number = Date.now()
): void {
  const nameKey = normalizeEnvelopeKey(envelope.name);
  if (!nameKey) return;

  const budgetKey = envelope.budgetId || 'default';
  const store = readUsageStore();
  const budgetMap = store[budgetKey] ?? {};
  const previous = budgetMap[nameKey];

  budgetMap[nameKey] = {
    count: (previous?.count ?? 0) + 1,
    lastUsedAt: now
  };
  store[budgetKey] = budgetMap;
  writeUsageStore(store);
}

/**
 * Remonte automatiquement les `topCount` (par défaut 4) enveloppes les plus utilisées
 * en tête de liste, tout en préservant l'ordre d'origine pour les autres.
 */
export function sortEnvelopesByUsage(envelopes: EnvelopeItem[], topCount = 4): EnvelopeItem[] {
  if (envelopes.length <= 1 || topCount <= 0) return envelopes;

  const budgetKey = envelopes[0]?.budgetId || 'default';
  const budgetMap = readUsageStore()[budgetKey];
  if (!budgetMap) return envelopes;

  const usedEntries = envelopes
    .map((env, index) => ({
      env,
      index,
      usage: budgetMap[normalizeEnvelopeKey(env.name)]
    }))
    .filter((entry): entry is { env: EnvelopeItem; index: number; usage: EnvelopeUsageEntry } =>
      Boolean(entry.usage && entry.usage.count > 0)
    );

  if (usedEntries.length === 0) return envelopes;

  usedEntries.sort((a, b) => {
    if (b.usage.count !== a.usage.count) {
      return b.usage.count - a.usage.count;
    }
    if (b.usage.lastUsedAt !== a.usage.lastUsedAt) {
      return b.usage.lastUsedAt - a.usage.lastUsedAt;
    }
    return a.index - b.index;
  });

  const topEnvelopes = usedEntries.slice(0, topCount).map((entry) => entry.env);
  const topIds = new Set(topEnvelopes.map((env) => env.id));
  const remaining = envelopes.filter((env) => !topIds.has(env.id));

  return [...topEnvelopes, ...remaining];
}

```

---

## `frontend/src/utils/exportReport.ts`

```ts
import { apiClient } from "../services/api";
import { sanitizeFilenamePart, triggerBlobDownload } from "./pdf/pdfEngine";

export { sanitizeFilenamePart, triggerBlobDownload, type PdfLanguage } from "./pdf/pdfEngine";
export {
  downloadPeriodPdfReport,
  generatePeriodPdfBytes,
  type PeriodPdfReportInput
} from "./pdf/periodPdfReport";
export {
  downloadAnnualPdfReport,
  generateAnnualPdfBytes,
  type AnnualPdfMonthRow,
  type AnnualPdfReportInput
} from "./pdf/annualPdfReport";

export async function downloadBudgetCsv(
  budgetId: string,
  options: { budgetName: string; periodId?: string; year?: number; periodLabel?: string }
): Promise<string> {
  const params: Record<string, string | number> = {};
  if (options.periodId) {
    params.periodId = options.periodId;
  } else if (options.year) {
    params.year = options.year;
  }

  const { data } = await apiClient.get<string>(`/budgets/${budgetId}/export/csv`, {
    params: Object.keys(params).length > 0 ? params : undefined,
    responseType: 'text',
    transformResponse: [(raw) => raw]
  });

  const rawText = typeof data === 'string' ? data : String(data ?? '');
  const contentWithBom = rawText.startsWith('\uFEFF') ? rawText : `\uFEFF${rawText}`;
  const blob = new Blob([contentWithBom], { type: 'text/csv;charset=utf-8;' });
  const scope = options.periodLabel
    ? sanitizeFilenamePart(options.periodLabel)
    : options.year
      ? String(options.year)
      : 'complet';
  const filename = `eparnio-${sanitizeFilenamePart(options.budgetName)}-${scope}.csv`;
  triggerBlobDownload(blob, filename);
  return filename;
}

/**
 * Télécharge la sauvegarde JSON complète de l'espace budgétaire depuis le backend.
 */
export async function downloadBudgetJsonBackup(
  budgetId: string,
  budgetName: string
): Promise<string> {
  const { data } = await apiClient.get<unknown>(`/budgets/${budgetId}/export/json`);
  const content = JSON.stringify(data, null, 2);
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const filename = `eparnio-backup-${sanitizeFilenamePart(budgetName)}.json`;
  triggerBlobDownload(blob, filename);
  return filename;
}


```

---

## `frontend/src/utils/format.ts`

```ts
import { getIntlLocale } from '../i18n';

/**
 * Formate un montant numérique en euros selon la locale active (`fr-FR` ou `en-US`).
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(getIntlLocale(), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Formate un mois (ex. "Décembre 2025" / "December 2025") à partir d'une date de référence.
 */
export function formatMonthLabel(date: Date): string {
  const formatted = new Intl.DateTimeFormat(getIntlLocale(), {
    month: 'long',
    year: 'numeric'
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Formate une date courte lisible en liste (ex. "10 déc." / "Dec 10").
 */
export function formatShortDate(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  return new Intl.DateTimeFormat(getIntlLocale(), {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC'
  }).format(date);
}

/**
 * Formate une date complète selon la locale active (ex. "10 décembre 2025").
 */
export function formatFullDate(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  return new Intl.DateTimeFormat(getIntlLocale(), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date);
}

/**
 * Convertit une date ISO ou Date vers `YYYY-MM-DD` pour un champ `<input type="date">`.
 */
export function toDateInputValue(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return date.toISOString().slice(0, 10);
}

/**
 * Valide la robustesse d'un nouveau mot de passe (8 car. min., majuscule, minuscule, chiffre).
 */
export function validateStrongPassword(password: string): string | undefined {
  if (!password) {
    return 'Le mot de passe est requis.';
  }
  if (password.length < 8) {
    return 'Le mot de passe doit contenir au moins 8 caractères.';
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre.';
  }
  return undefined;
}

/**
 * Télécharge localement la clé de récupération personnelle au format `.txt` (0 service externe).
 */
export function downloadRecoveryKeyFile(recoveryKey: string, email?: string): void {
  const createdAt = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
    timeStyle: 'short'
  }).format(new Date());

  const content = [
    'EPARNIO — CLÉ DE RÉCUPÉRATION PERSONNELLE',
    '=========================================',
    '',
    ...(email ? [`Compte : ${email}`] : []),
    `Clé de récupération : ${recoveryKey}`,
    `Enregistrée le : ${createdAt}`,
    '',
    'Conservez ce fichier en lieu sûr.',
    'Cette clé permet de réinitialiser votre mot de passe gratuitement sans dépendre d’un service tiers.'
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const canUseObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
  const href = canUseObjectUrl
    ? URL.createObjectURL(blob)
    : `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`;

  const link = document.createElement('a');
  link.href = href;
  link.download = 'eparnio-cle-recuperation.txt';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (canUseObjectUrl) {
    URL.revokeObjectURL(href);
  }
}

```

---

## `frontend/src/utils/goalForecast.ts`

```ts
export type GoalDeadlineStatus = 'ahead' | 'on_track' | 'behind' | null;

export interface GoalForecastInput {
  targetAmount: number;
  currentAmount: number;
  monthlySaved: number;
  deadline?: string;
  /** Versements mensuels récents (jusqu'à 3 derniers mois). Fallback sur monthlySaved si absent. */
  recentMonthlyContributions?: number[];
  /** Montant mensuel simulé (curseur). Si défini, remplace le rythme moyen. */
  simulatedMonthlyAmount?: number;
  referenceDate?: Date;
}

export interface GoalForecastResult {
  status: 'reached' | 'projected' | 'no_pace' | 'no_target';
  remainingAmount: number;
  baseMonthlyPace: number;
  effectiveMonthlyPace: number;
  monthsRemaining: number | null;
  estimatedDateLabel: string | null;
  monthsSavedVsBase: number;
  requiredMonthlyForDeadline: number | null;
  deadlineStatus: GoalDeadlineStatus;
}

const MONTH_SHORT_FR = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.'
];

function formatFutureMonth(referenceDate: Date, monthsToAdd: number): string {
  const date = new Date(
    Date.UTC(referenceDate.getUTCFullYear(), referenceDate.getUTCMonth() + monthsToAdd, 1)
  );
  const monthLabel = MONTH_SHORT_FR[date.getUTCMonth()] ?? '';
  return `${monthLabel} ${date.getUTCFullYear()}`;
}

/**
 * Calcule la projection d'atteinte d'un objectif d'épargne (date estimée, effort mensuel
 * requis pour une échéance, et gain de mois en mode simulation).
 */
export function computeGoalForecast(input: GoalForecastInput): GoalForecastResult {
  const ref = input.referenceDate ?? new Date();
  const target = Math.max(0, input.targetAmount);
  const current = Math.max(0, input.currentAmount);

  if (target <= 0) {
    return {
      status: 'no_target',
      remainingAmount: 0,
      baseMonthlyPace: 0,
      effectiveMonthlyPace: 0,
      monthsRemaining: null,
      estimatedDateLabel: null,
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline: null,
      deadlineStatus: null
    };
  }

  const remainingAmount = Math.max(0, Math.round((target - current) * 100) / 100);

  const validRecent = (input.recentMonthlyContributions ?? []).filter((v) => v > 0);
  const baseMonthlyPace =
    validRecent.length > 0
      ? Math.round((validRecent.reduce((sum, v) => sum + v, 0) / validRecent.length) * 100) / 100
      : Math.max(0, Math.round(input.monthlySaved * 100) / 100);

  const effectiveMonthlyPace =
    input.simulatedMonthlyAmount !== undefined
      ? Math.max(0, Math.round(input.simulatedMonthlyAmount * 100) / 100)
      : baseMonthlyPace;

  if (remainingAmount <= 0) {
    return {
      status: 'reached',
      remainingAmount: 0,
      baseMonthlyPace,
      effectiveMonthlyPace,
      monthsRemaining: 0,
      estimatedDateLabel: 'Objectif atteint',
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline: 0,
      deadlineStatus: 'ahead'
    };
  }

  let requiredMonthlyForDeadline: number | null = null;
  let deadlineStatus: GoalDeadlineStatus = null;
  if (input.deadline) {
    const deadlineDate = new Date(input.deadline);
    if (!Number.isNaN(deadlineDate.getTime())) {
      const monthsUntilDeadline = Math.max(
        1,
        (deadlineDate.getUTCFullYear() - ref.getUTCFullYear()) * 12 +
          (deadlineDate.getUTCMonth() - ref.getUTCMonth())
      );
      requiredMonthlyForDeadline = Math.ceil(remainingAmount / monthsUntilDeadline);
      if (effectiveMonthlyPace >= requiredMonthlyForDeadline * 1.1) {
        deadlineStatus = 'ahead';
      } else if (effectiveMonthlyPace >= requiredMonthlyForDeadline) {
        deadlineStatus = 'on_track';
      } else {
        deadlineStatus = 'behind';
      }
    }
  }

  if (effectiveMonthlyPace <= 0) {
    return {
      status: 'no_pace',
      remainingAmount,
      baseMonthlyPace,
      effectiveMonthlyPace: 0,
      monthsRemaining: null,
      estimatedDateLabel: null,
      monthsSavedVsBase: 0,
      requiredMonthlyForDeadline,
      deadlineStatus
    };
  }

  const monthsRemaining = Math.ceil(remainingAmount / effectiveMonthlyPace);
  const baseMonthsRemaining =
    baseMonthlyPace > 0 ? Math.ceil(remainingAmount / baseMonthlyPace) : null;
  const monthsSavedVsBase =
    baseMonthsRemaining !== null ? Math.max(0, baseMonthsRemaining - monthsRemaining) : 0;

  return {
    status: 'projected',
    remainingAmount,
    baseMonthlyPace,
    effectiveMonthlyPace,
    monthsRemaining,
    estimatedDateLabel: formatFutureMonth(ref, monthsRemaining),
    monthsSavedVsBase,
    requiredMonthlyForDeadline,
    deadlineStatus
  };
}

```

---

## `frontend/src/utils/haptics.ts`

```ts
export type HapticPattern = 'light' | 'medium' | 'success' | 'warning';

const HAPTIC_PATTERNS: Record<HapticPattern, number | number[]> = {
  light: 10,
  medium: 20,
  success: [12, 30, 12],
  warning: [18, 28, 18]
};

/**
 * Déclenche une micro-vibration haptique sur les appareils compatibles
 * (`navigator.vibrate`), sans jamais lever d'erreur si non supporté.
 */
export function triggerHaptic(pattern: HapticPattern = 'light'): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }

  try {
    navigator.vibrate(HAPTIC_PATTERNS[pattern]);
  } catch {
    // Ignore les environnements où navigator.vibrate est bloqué
  }
}

```

---

## `frontend/src/utils/idlePreload.ts`

```ts
/**
 * Précharge des chunks `lazy()` pendant les temps morts du navigateur (`requestIdleCallback`
 * avec repli `setTimeout`) afin d'éliminer les micro-latences au changement d'onglet ou à
 * l'ouverture des tiroirs d'outils, sans bloquer le premier rendu.
 */
export function scheduleIdlePreload(
  loaders: Array<() => Promise<unknown>>,
  timeoutMs = 1500
): () => void {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return () => {};
  }

  const run = () => {
    for (const load of loaders) {
      void load().catch(() => {
        // Ignorer silencieusement en cas de mode hors-ligne ou chunk indisponible.
      });
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    const idleId = window.requestIdleCallback(run, { timeout: timeoutMs });
    return () => {
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
    };
  }

  const timerId = window.setTimeout(run, timeoutMs);
  return () => {
    window.clearTimeout(timerId);
  };
}

```

---

## `frontend/src/utils/lightTheme.ts`

```ts
/**
 * Référentiel figé et immuable des Design Tokens, couleurs et classes du Thème Clair par défaut (Finzee / Eparnio).
 * Sert de source de vérité et de garde-fou anti-régression avant toute extension vers le thème sombre.
 */
export const LIGHT_THEME_TOKENS = {
  surfaces: {
    appBackground: '#F6F7FB',
    appBackgroundClass: 'bg-[#F6F7FB]',
    cardBackground: '#FFFFFF',
    cardBackgroundClass: 'bg-white',
    cardBorder: 'rgba(241, 245, 249, 0.8)',
    cardBorderClass: 'border-slate-100/80',
    cardShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
    cardShadowClass: 'shadow-card',
    sheetBackground: '#FFFFFF',
    sheetBackdrop: 'rgba(15, 23, 42, 0.5)',
    subtleSurface: '#F8FAFC',
    subtleSurfaceClass: 'bg-slate-50',
    mutedSurface: '#F1F5F9',
    mutedSurfaceClass: 'bg-slate-100'
  },
  text: {
    primary: '#0F172A',
    primaryDarkAlt: '#111827',
    primaryClass: 'text-slate-900',
    secondary: '#334155',
    secondaryClass: 'text-slate-700',
    muted: '#64748B',
    mutedAlt: '#6B7280',
    mutedClass: 'text-slate-500',
    inactiveNav: '#94A3B8',
    inactiveNavClass: 'text-slate-400'
  },
  brand: {
    violetPrimary: '#7C3AED',
    allocationFixedViolet: '#8B5CF6',
    avatarViolet: '#8B3DFF',
    actionBlue: '#1D7DFA',
    gaugeBlue: '#3B82F6',
    gaugeTrack: '#E5E7EB'
  },
  semantic: {
    successGreen: '#22C55E',
    warningAmber: '#F59E0B',
    dangerRed: '#EF4444'
  },
  creationSwatches: [
    '#FCE96A',
    '#075985',
    '#16A34A',
    '#6EE7B7',
    '#38BDF8',
    '#4F46E5',
    '#F472B6',
    '#34D399',
    '#FB923C',
    '#F87171',
    '#E879F9',
    '#FBBF24',
    '#14B8A6',
    '#8B5CF6',
    '#EC4899',
    '#64748B',
    '#EF4444',
    '#F97316',
    '#84CC16',
    '#06B6D4',
    '#3B82F6',
    '#A855F7',
    '#F43F5E',
    '#78716C'
  ],
  pastelEnvelopes: {
    mint: { background: '#CBEAD6', ring: '#16A34A', altRing: '#15803D' },
    glacier: { background: '#D6F0F3', ring: '#0EA5E9', deepRing: '#0284C7' },
    powderPink: { background: '#F8D4E6', ring: '#EC4899' },
    vanilla: { background: '#FEF0C7', ring: '#F59E0B' },
    lavender: { background: '#EDE9FE', ring: '#7C3AED' }
  },
  cashFlowBadges: {
    income: 'bg-blue-50 text-blue-600',
    fixed: 'bg-violet-50 text-violet-600',
    variable: 'bg-indigo-50 text-indigo-600',
    savings: 'bg-sky-50 text-sky-600',
    remaining: 'bg-emerald-50 text-emerald-600'
  }
} as const;

```

---

## `frontend/src/utils/microCoachRegistry.ts`

```ts
export type MicroCoachKey =
  | 'first_overspend'
  | 'first_unallocated_income'
  | 'fab_long_press'
  | 'keypad_calculator'
  | 'reimbursement_hint'
  | 'split_expense_hint'
  | 'fixed_charge_check'
  | 'shared_budget_split'
  | 'month_closing_hint'
  | 'envelope_rollover_hint'
  | 'envelope_to_savings_hint'
  | 'subscriptions_hint'
  | 'goal_asset_link_hint'
  | 'privacy_mode_hint'
  | 'command_palette_hint'
  | 'detailed_mode_hint'
  | 'period_swipe_hint'
  | 'offline_mode_hint';

export interface MicroCoachDefinition {
  key: MicroCoachKey;
  /** Plus le nombre est petit, plus le micro-coach est prioritaire si plusieurs sont éligibles. */
  priority: number;
  messageKey: string;
  actionLabelKey?: string;
}

export const MICRO_COACH_REGISTRY: Record<MicroCoachKey, MicroCoachDefinition> = {
  offline_mode_hint: {
    key: 'offline_mode_hint',
    priority: 10,
    messageKey: 'tips.offline_mode_hint'
  },
  first_overspend: {
    key: 'first_overspend',
    priority: 20,
    messageKey: 'tips.first_overspend',
    actionLabelKey: 'actions.cover'
  },
  first_unallocated_income: {
    key: 'first_unallocated_income',
    priority: 30,
    messageKey: 'tips.first_unallocated_income',
    actionLabelKey: 'actions.allocate'
  },
  month_closing_hint: {
    key: 'month_closing_hint',
    priority: 40,
    messageKey: 'tips.month_closing_hint',
    actionLabelKey: 'actions.discover'
  },
  fab_long_press: {
    key: 'fab_long_press',
    priority: 50,
    messageKey: 'tips.fab_long_press'
  },
  fixed_charge_check: {
    key: 'fixed_charge_check',
    priority: 60,
    messageKey: 'tips.fixed_charge_check'
  },
  keypad_calculator: {
    key: 'keypad_calculator',
    priority: 70,
    messageKey: 'tips.keypad_calculator'
  },
  reimbursement_hint: {
    key: 'reimbursement_hint',
    priority: 75,
    messageKey: 'tips.reimbursement_hint'
  },
  split_expense_hint: {
    key: 'split_expense_hint',
    priority: 80,
    messageKey: 'tips.split_expense_hint'
  },
  shared_budget_split: {
    key: 'shared_budget_split',
    priority: 90,
    messageKey: 'tips.shared_budget_split',
    actionLabelKey: 'actions.viewProrata'
  },
  envelope_to_savings_hint: {
    key: 'envelope_to_savings_hint',
    priority: 100,
    messageKey: 'tips.envelope_to_savings_hint',
    actionLabelKey: 'actions.transfer'
  },
  envelope_rollover_hint: {
    key: 'envelope_rollover_hint',
    priority: 110,
    messageKey: 'tips.envelope_rollover_hint'
  },
  subscriptions_hint: {
    key: 'subscriptions_hint',
    priority: 120,
    messageKey: 'tips.subscriptions_hint'
  },
  goal_asset_link_hint: {
    key: 'goal_asset_link_hint',
    priority: 130,
    messageKey: 'tips.goal_asset_link_hint'
  },
  period_swipe_hint: {
    key: 'period_swipe_hint',
    priority: 140,
    messageKey: 'tips.period_swipe_hint'
  },
  command_palette_hint: {
    key: 'command_palette_hint',
    priority: 150,
    messageKey: 'tips.command_palette_hint'
  },
  detailed_mode_hint: {
    key: 'detailed_mode_hint',
    priority: 160,
    messageKey: 'tips.detailed_mode_hint'
  },
  privacy_mode_hint: {
    key: 'privacy_mode_hint',
    priority: 170,
    messageKey: 'tips.privacy_mode_hint'
  }
};

export const ALL_MICRO_COACH_KEYS = Object.keys(MICRO_COACH_REGISTRY) as MicroCoachKey[];

```

---

## `frontend/src/utils/navBadges.ts`

```ts
import type { TabId } from '../components/layout/BottomNav';
import type { EnvelopeItem } from '../types/budget.types';

export type NavBadgeSeverity = 'danger' | 'warning';
export type NavBadgesMap = Partial<Record<TabId, NavBadgeSeverity>>;

const NEAR_LIMIT_RATIO = 0.85;
const DUE_SOON_WINDOW_MS = 48 * 60 * 60 * 1000;

export interface ComputeNavBadgesParams {
  fixedCharges: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  now?: Date;
}

/**
 * Calcule les pastilles d'alerte discrètes de la BottomNav (0 appel réseau) :
 * - `enveloppes` : `'danger'` si au moins une enveloppe est dépassée, sinon `'warning'` si >= 85 %.
 * - `depenses` : `'warning'` si au moins une charge fixe non payée arrive à échéance dans <= 48 h (ou échue).
 */
export function computeNavBadges({
  fixedCharges,
  variableEnvelopes,
  now = new Date()
}: ComputeNavBadgesParams): NavBadgesMap {
  const badges: NavBadgesMap = {};

  let hasOverspentEnvelope = false;
  let hasNearLimitEnvelope = false;

  for (const env of variableEnvelopes) {
    if (env.allocatedAmount <= 0) continue;
    if (env.spentOrPaidAmount > env.allocatedAmount) {
      hasOverspentEnvelope = true;
      break;
    }
    if (env.spentOrPaidAmount / env.allocatedAmount >= NEAR_LIMIT_RATIO) {
      hasNearLimitEnvelope = true;
    }
  }

  if (hasOverspentEnvelope) {
    badges.enveloppes = 'danger';
  } else if (hasNearLimitEnvelope) {
    badges.enveloppes = 'warning';
  }

  const nowMs = now.getTime();
  const limitMs = nowMs + DUE_SOON_WINDOW_MS;

  const hasDueSoonFixedCharge = fixedCharges.some((charge) => {
    if (charge.isPaid || !charge.date) {
      return false;
    }
    const dueMs = new Date(charge.date).getTime();
    if (Number.isNaN(dueMs)) {
      return false;
    }
    return dueMs <= limitMs;
  });

  if (hasDueSoonFixedCharge) {
    badges.depenses = 'warning';
  }

  return badges;
}

```

---

## `frontend/src/utils/offlineQueue.ts`

```ts
export type OfflineActionStatus = 'pending' | 'conflict' | 'failed';

export interface OfflineAction {
  id: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  url: string;
  payload?: unknown;
  createdAt: string;
  userId?: string;
  label?: string;
  status: OfflineActionStatus;
  retryCount: number;
  lastError?: string;
  httpStatus?: number;
}

export type EnqueueOfflineActionInput = Omit<
  OfflineAction,
  'id' | 'createdAt' | 'status' | 'retryCount'
> & {
  status?: OfflineActionStatus;
  retryCount?: number;
};

const OFFLINE_QUEUE_KEY = 'eparnio-offline-queue';
export const OFFLINE_QUEUE_CHANGE_EVENT = 'eparnio-offline-queue-change';

function notifyQueueChange(): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(OFFLINE_QUEUE_CHANGE_EVENT));
  }
}

function normalizeAction(raw: Partial<OfflineAction>): OfflineAction | null {
  if (!raw || typeof raw.id !== 'string' || typeof raw.url !== 'string' || !raw.method) {
    return null;
  }
  return {
    id: raw.id,
    method: raw.method,
    url: raw.url,
    payload: raw.payload,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    userId: typeof raw.userId === 'string' ? raw.userId : undefined,
    label: typeof raw.label === 'string' ? raw.label : undefined,
    status:
      raw.status === 'conflict' || raw.status === 'failed' || raw.status === 'pending'
        ? raw.status
        : 'pending',
    retryCount: typeof raw.retryCount === 'number' && Number.isFinite(raw.retryCount) ? raw.retryCount : 0,
    lastError: typeof raw.lastError === 'string' ? raw.lastError : undefined,
    httpStatus: typeof raw.httpStatus === 'number' ? raw.httpStatus : undefined
  };
}

function readAllOfflineActions(): OfflineAction[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map((item) => normalizeAction(item as Partial<OfflineAction>))
      .filter((item): item is OfflineAction => item !== null);
  } catch {
    return [];
  }
}

function writeAllOfflineActions(actions: OfflineAction[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(actions));
  notifyQueueChange();
}

export function getOfflineQueue(userId?: string): OfflineAction[] {
  const all = readAllOfflineActions();
  if (!userId) {
    return all;
  }
  return all.filter((item) => !item.userId || item.userId === userId);
}

export function enqueueOfflineAction(action: EnqueueOfflineActionInput): OfflineAction {
  const nextItem: OfflineAction = {
    ...action,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: action.status ?? 'pending',
    retryCount: action.retryCount ?? 0
  };
  const current = readAllOfflineActions();
  current.push(nextItem);
  writeAllOfflineActions(current);
  return nextItem;
}

export function updateOfflineAction(
  id: string,
  patch: Partial<Omit<OfflineAction, 'id' | 'createdAt'>>
): OfflineAction | null {
  const current = readAllOfflineActions();
  let updated: OfflineAction | null = null;
  const next = current.map((item) => {
    if (item.id !== id) {
      return item;
    }
    updated = { ...item, ...patch };
    return updated;
  });
  if (!updated) {
    return null;
  }
  writeAllOfflineActions(next);
  return updated;
}

export function removeOfflineAction(id: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  const filtered = readAllOfflineActions().filter((item) => item.id !== id);
  writeAllOfflineActions(filtered);
}

export function clearOfflineQueue(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.removeItem(OFFLINE_QUEUE_KEY);
  notifyQueueChange();
}

```

---

## `frontend/src/utils/parseNaturalExpense.ts`

```ts
import type { TransactionSuggestion } from '../services/transaction.service';
import type { BudgetMember, EnvelopeItem } from '../types/budget.types';

export interface ParseNaturalExpenseContext {
  envelopes: Array<Pick<EnvelopeItem, 'id' | 'name' | 'icon'>>;
  suggestions?: Array<Pick<TransactionSuggestion, 'label' | 'envelopeName'>>;
  members?: Array<Pick<BudgetMember, 'userId' | 'displayName'>>;
  isSharedBudget?: boolean;
  /** Date de référence (par défaut aujourd'hui) pour les expressions relatives (« hier », « lundi »). */
  referenceDate?: Date;
}

export interface ParsedNaturalExpense {
  rawInput: string;
  amount?: number;
  label?: string;
  envelopeId?: string;
  envelopeName?: string;
  envelopeMatchedBy?: 'direct' | 'suggestion';
  date?: string;
  dateLabel?: string;
  paidByUserId?: string;
  paidByName?: string;
  tags: string[];
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDays(base: Date, deltaDays: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  next.setDate(next.getDate() + deltaDays);
  return next;
}

const WEEKDAY_MAP: Record<string, number> = {
  dimanche: 0,
  lundi: 1,
  mardi: 2,
  mercredi: 3,
  jeudi: 4,
  vendredi: 5,
  samedi: 6
};

const STOP_WORDS = new Set([
  'a',
  'au',
  'aux',
  'chez',
  'pour',
  'dans',
  'de',
  'du',
  'des',
  'en',
  'le',
  'la',
  'les',
  'un',
  'une',
  'sur',
  'par',
  'et'
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Parse une phrase en langage naturel (dictée vocale ou saisie texte libre)
 * pour pré-remplir une dépense dans le Quick-Add, 100 % en local.
 *
 * Exemples :
 * - « 42,50 euros Carrefour courses hier »
 * - « 42€50 boulangerie #matin »
 * - « 15 balles resto payé par Julie »
 */
export function parseNaturalExpense(
  rawInput: string,
  context: ParseNaturalExpenseContext
): ParsedNaturalExpense {
  const trimmed = rawInput.trim();
  const result: ParsedNaturalExpense = {
    rawInput: trimmed,
    tags: []
  };

  if (!trimmed) {
    return result;
  }

  let working = trimmed;

  // 1. Extraction des #tags
  const tagMatches = working.matchAll(/#([a-zA-ZÀ-ÿ0-9_-]+)/g);
  const seenTags = new Set<string>();
  for (const match of tagMatches) {
    const tag = match[1].trim().toLowerCase();
    if (tag && !seenTags.has(tag)) {
      seenTags.add(tag);
      result.tags.push(tag);
    }
  }
  working = working.replace(/#[a-zA-ZÀ-ÿ0-9_-]+/g, ' ');

  // 2. Extraction du montant (formats parlés & écrits FR)
  // 2a. Forme « 42 euros 50 » ou « 42€50 »
  const spokenEuroCentsRegex =
    /(?:^|\s)(\d{1,6})\s*(?:€|euros?|balles?)\s*(\d{1,2})(?=\s|$|[.,;!?])/i;
  // 2b. Forme classique « 42,50 € », « 42.50 euros », « 15 balles », « 42,50 »
  const standardAmountRegex =
    /(?:^|\s)(\d{1,6}(?:[.,]\d{1,2})?)\s*(?:€|euros?|eur|balles?)?(?=\s|$|[.,;!?])/i;

  const spokenMatch = working.match(spokenEuroCentsRegex);
  if (spokenMatch) {
    const euros = Number.parseInt(spokenMatch[1], 10);
    const centsRaw = spokenMatch[2].padEnd(2, '0').slice(0, 2);
    const cents = Number.parseInt(centsRaw, 10);
    const parsed = Math.round((euros + cents / 100) * 100) / 100;
    if (Number.isFinite(parsed) && parsed > 0) {
      result.amount = parsed;
      working = working.replace(spokenMatch[0], ' ');
    }
  } else {
    const standardMatch = working.match(standardAmountRegex);
    if (standardMatch) {
      const parsed = Number.parseFloat(standardMatch[1].replace(',', '.'));
      if (Number.isFinite(parsed) && parsed > 0) {
        result.amount = Math.round(parsed * 100) / 100;
        working = working.replace(standardMatch[0], ' ');
      }
    }
  }

  // 3. Extraction de la date relative
  const refDate = context.referenceDate ?? new Date();
  if (/\bavant[- ]hier\b/i.test(working)) {
    result.date = formatIsoDate(shiftDays(refDate, -2));
    result.dateLabel = 'Avant-hier';
    working = working.replace(/\bavant[- ]hier\b/gi, ' ');
  } else if (/\bhier\b/i.test(working)) {
    result.date = formatIsoDate(shiftDays(refDate, -1));
    result.dateLabel = 'Hier';
    working = working.replace(/\bhier\b/gi, ' ');
  } else if (/\baujourd['’]?hui\b/i.test(working)) {
    result.date = formatIsoDate(refDate);
    result.dateLabel = "Aujourd'hui";
    working = working.replace(/\baujourd['’]?hui\b/gi, ' ');
  } else {
    const weekdayMatch = working.match(
      /\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/i
    );
    if (weekdayMatch) {
      const dayKey = weekdayMatch[1].toLowerCase();
      const targetDay = WEEKDAY_MAP[dayKey];
      const currentDay = refDate.getDay();
      let diff = currentDay - targetDay;
      if (diff <= 0) {
        diff += 7;
      }
      result.date = formatIsoDate(shiftDays(refDate, -diff));
      result.dateLabel = capitalizeFirst(dayKey);
      working = working.replace(weekdayMatch[0], ' ');
    }
  }

  // 4. Extraction du payeur en budget commun (« payé par Julie » / « par Julie »)
  if (context.isSharedBudget && context.members && context.members.length > 0) {
    const paidByMatch = working.match(/\b(?:pay[eé]e?\s+)?par\s+([a-zA-ZÀ-ÿ-]+)\b/i);
    if (paidByMatch) {
      const spokenName = normalizeText(paidByMatch[1]);
      const matchedMember = context.members.find((member) => {
        const memberNorm = normalizeText(member.displayName ?? '');
        if (!memberNorm) return false;
        const firstName = memberNorm.split(/\s+/)[0] ?? memberNorm;
        return memberNorm === spokenName || firstName === spokenName || memberNorm.startsWith(spokenName);
      });
      if (matchedMember) {
        result.paidByUserId = matchedMember.userId;
        result.paidByName = matchedMember.displayName;
        working = working.replace(paidByMatch[0], ' ');
      }
    }
  }

  // 5. Détection de l'enveloppe — Niveau 1 : correspondance directe sur le nom d'enveloppe
  const normalizedWorking = normalizeText(working);
  const workingTokens = normalizedWorking.split(/[^a-z0-9]+/).filter(Boolean);

  // Trier par longueur décroissante pour privilégier les noms composés
  const sortedEnvelopes = [...context.envelopes].sort(
    (a, b) => normalizeText(b.name).length - normalizeText(a.name).length
  );

  for (const envelope of sortedEnvelopes) {
    const envNorm = normalizeText(envelope.name);
    if (!envNorm) continue;

    // 5a. Correspondance exacte de l'expression complète
    const fullRegex = new RegExp(`(^|\\s)${escapeRegExp(envNorm)}s?(?=\\s|$)`, 'i');
    if (fullRegex.test(normalizedWorking)) {
      result.envelopeId = envelope.id;
      result.envelopeName = envelope.name;
      result.envelopeMatchedBy = 'direct';
      // Retirer le mot correspondant dans working (en gérant les accents via tokenisation)
      const envWords = envNorm.split(/\s+/).filter(Boolean);
      for (const word of envWords) {
        working = removeNormalizedWord(working, word);
      }
      break;
    }

    // 5b. Correspondance sur un token significatif (ex. « course » -> « Courses », « resto » -> « Restaurants »)
    const matchedToken = workingTokens.find((token) => {
      if (token.length < 4) return false;
      const expandedToken = token === 'resto' || token === 'restos' ? 'restaurant' : token;
      return (
        envNorm === expandedToken ||
        envNorm === `${expandedToken}s` ||
        `${envNorm}s` === expandedToken ||
        envNorm.startsWith(expandedToken) ||
        expandedToken.startsWith(envNorm)
      );
    });
    if (matchedToken) {
      result.envelopeId = envelope.id;
      result.envelopeName = envelope.name;
      result.envelopeMatchedBy = 'direct';
      working = removeNormalizedWord(working, matchedToken);
      break;
    }
  }

  // 6. Nettoyage du libellé restant
  const cleanedLabel = cleanRemainingLabel(working);
  if (cleanedLabel) {
    result.label = capitalizeFirst(cleanedLabel);
  }

  // 7. Détection de l'enveloppe — Niveau 2 : fallback via l'historique des suggestions
  if (!result.envelopeId && result.label && context.suggestions && context.suggestions.length > 0) {
    const labelNorm = normalizeText(result.label);
    const matchedSuggestion = context.suggestions.find((suggestion) => {
      const sugNorm = normalizeText(suggestion.label);
      return sugNorm === labelNorm || sugNorm.includes(labelNorm) || labelNorm.includes(sugNorm);
    });
    if (matchedSuggestion) {
      const targetEnvNorm = normalizeText(matchedSuggestion.envelopeName);
      const matchedEnv = context.envelopes.find(
        (env) => normalizeText(env.name) === targetEnvNorm
      );
      if (matchedEnv) {
        result.envelopeId = matchedEnv.id;
        result.envelopeName = matchedEnv.name;
        result.envelopeMatchedBy = 'suggestion';
      }
    }
  }

  return result;
}

function removeNormalizedWord(source: string, normalizedTarget: string): string {
  const words = source.split(/\s+/);
  let removed = false;
  const kept = words.filter((word) => {
    if (removed) return true;
    const clean = normalizeText(word.replace(/[.,;!?]+$/g, ''));
    if (
      clean === normalizedTarget ||
      clean === `${normalizedTarget}s` ||
      `${clean}s` === normalizedTarget
    ) {
      removed = true;
      return false;
    }
    return true;
  });
  return kept.join(' ');
}

function cleanRemainingLabel(raw: string): string {
  const tokens = raw
    .replace(/[.,;!?]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  // Retirer les mots de liaison en début et fin de libellé uniquement
  while (tokens.length > 0 && STOP_WORDS.has(normalizeText(tokens[0]))) {
    tokens.shift();
  }
  while (tokens.length > 0 && STOP_WORDS.has(normalizeText(tokens[tokens.length - 1]))) {
    tokens.pop();
  }

  return tokens.join(' ').trim();
}

```

---

## `frontend/src/utils/parseReceiptText.ts`

```ts
export type ReceiptConfidence = 'high' | 'medium' | 'low';

export interface ParsedReceipt {
  amount: number | null;
  candidateAmounts: number[];
  merchant: string | null;
  date: string | null;
  rawText: string;
  confidence: ReceiptConfidence;
}

const TOTAL_KEYWORDS = [
  'NET A PAYER',
  'TOTAL A PAYER',
  'MONTANT TTC',
  'TOTAL TTC',
  'A PAYER',
  'TOTAL',
  'CARTE BANCAIRE',
  'CB',
  'REGLEMENT',
  'SOMME'
];

const EXCLUDED_AMOUNT_KEYWORDS = [
  'TVA',
  'SOUS-TOTAL',
  'SOUS TOTAL',
  'RENDU',
  'ESPECES',
  'REMISE',
  'ECONOMIE',
  'POINTS',
  'FIDELITE',
  'SIRET',
  'SIREN',
  'TEL',
  'CODE',
  'TICKET',
  'CAISSE'
];

const IGNORED_MERCHANT_KEYWORDS = [
  'BIENVENUE',
  'MERCI',
  'TICKET',
  'CAISSE',
  'DUPLICATA',
  'FACTURE',
  'SIRET',
  'SIREN',
  'RCS',
  'TVA',
  'TEL',
  'TELEPHONE',
  'WWW.',
  'HTTP',
  'RUE ',
  'AVENUE ',
  'BOULEVARD ',
  'BD ',
  'IMPASSE ',
  'PLACE ',
  'CEDEX',
  'FRANCE'
];

const FRENCH_MONTHS: Record<string, number> = {
  janv: 1,
  janvier: 1,
  fev: 2,
  fevr: 2,
  fevrier: 2,
  mars: 3,
  avr: 4,
  avril: 4,
  mai: 5,
  juin: 6,
  juil: 7,
  juillet: 7,
  aout: 8,
  sept: 9,
  septembre: 9,
  oct: 10,
  octobre: 10,
  nov: 11,
  novembre: 11,
  dec: 12,
  decembre: 12
};

function stripAccents(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function normalizeForMatch(value: string): string {
  return stripAccents(value).toUpperCase().replace(/\s+/g, ' ').trim();
}

function fixOcrNumericGlitches(token: string): string {
  return token
    .replace(/[Oo]/g, '0')
    .replace(/[Il|]/g, '1')
    .replace(/\s+/g, '')
    .replace(',', '.');
}

function extractAmountsFromLine(line: string): number[] {
  // Capture les montants type 42,80 / 42.80 / 1 240,50 / 42,8O
  const matches = line.match(/(?:\d{1,3}(?:[\s\u00A0]\d{3})*|\d+)[.,]\s*[0-9OoIl]{2}(?!\d)/g);
  if (!matches) {
    return [];
  }

  const results: number[] = [];
  for (const raw of matches) {
    const cleaned = fixOcrNumericGlitches(raw);
    const parsed = Number.parseFloat(cleaned);
    if (Number.isFinite(parsed) && parsed > 0 && parsed < 50_000) {
      results.push(Math.round(parsed * 100) / 100);
    }
  }
  return results;
}

function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function extractMerchant(lines: string[]): string | null {
  const candidates = lines.slice(0, 6);

  for (const rawLine of candidates) {
    const cleaned = rawLine
      .replace(/\b(SAS|SARL|EURL|SA|SNC|SASU)\b/gi, '')
      .replace(/[^a-zA-ZÀ-ÿ0-9'&\-\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (cleaned.length < 2) continue;

    // Ignorer les lignes majoritairement numériques (téléphone, code postal, date, SIRET)
    const lettersCount = (cleaned.match(/[a-zA-ZÀ-ÿ]/g) ?? []).length;
    if (lettersCount < 2 || lettersCount / cleaned.length < 0.45) continue;

    // Ignorer les codes postaux français (5 chiffres)
    if (/\b\d{5}\b/.test(cleaned)) continue;

    const normalized = normalizeForMatch(cleaned);
    if (IGNORED_MERCHANT_KEYWORDS.some((kw) => normalized.includes(kw))) {
      continue;
    }

    return toTitleCase(cleaned).slice(0, 60);
  }

  return null;
}

function isReasonableDate(year: number, month: number, day: number, referenceDate: Date): boolean {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const candidate = new Date(Date.UTC(year, month - 1, day));
  if (
    candidate.getUTCFullYear() !== year ||
    candidate.getUTCMonth() !== month - 1 ||
    candidate.getUTCDate() !== day
  ) {
    return false;
  }

  const minYear = referenceDate.getUTCFullYear() - 2;
  const maxMs = referenceDate.getTime() + 7 * 86_400_000;
  return year >= minYear && candidate.getTime() <= maxMs;
}

function formatIsoDate(year: number, month: number, day: number): string {
  const y = String(year).padStart(4, '0');
  const m = String(month).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function extractDate(text: string, referenceDate: Date): string | null {
  // 1. Formats numériques JJ/MM/AAAA, JJ-MM-AAAA, JJ.MM.AAAA, JJ/MM/AA
  const numericRegex = /\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/g;
  let match: RegExpExecArray | null;
  while ((match = numericRegex.exec(text)) !== null) {
    const day = Number.parseInt(match[1], 10);
    const month = Number.parseInt(match[2], 10);
    let year = Number.parseInt(match[3], 10);
    if (year < 100) {
      year += 2000;
    }
    if (isReasonableDate(year, month, day, referenceDate)) {
      return formatIsoDate(year, month, day);
    }
  }

  // 2. Format textuel français : "26 nov. 2026" ou "26 novembre 2026"
  const normalizedText = stripAccents(text).toLowerCase();
  const textualRegex = /\b(\d{1,2})\s+([a-z]{3,9})\.?\s+(\d{4})\b/g;
  while ((match = textualRegex.exec(normalizedText)) !== null) {
    const day = Number.parseInt(match[1], 10);
    const monthKey = match[2];
    const year = Number.parseInt(match[3], 10);
    const month = FRENCH_MONTHS[monthKey];
    if (month && isReasonableDate(year, month, day, referenceDate)) {
      return formatIsoDate(year, month, day);
    }
  }

  return null;
}

/**
 * Parse le texte brut issu d'un OCR de ticket de caisse français.
 * 100 % pur et testable unitairement.
 */
export function parseReceiptText(
  rawText: string,
  referenceDate: Date = new Date()
): ParsedReceipt {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      amount: null,
      candidateAmounts: [],
      merchant: null,
      date: null,
      rawText,
      confidence: 'low'
    };
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const scoredAmounts: Array<{ amount: number; score: number }> = [];
  let hasKeywordMatch = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const amounts = extractAmountsFromLine(line);
    if (amounts.length === 0) continue;

    const normalized = normalizeForMatch(line);
    const isExcluded = EXCLUDED_AMOUNT_KEYWORDS.some((kw) => normalized.includes(kw));
    const keywordIndex = TOTAL_KEYWORDS.findIndex((kw) => normalized.includes(kw));

    for (const amount of amounts) {
      let score = 1;
      if (keywordIndex !== -1 && !isExcluded) {
        // Plus le mot-clé est précis (tôt dans TOTAL_KEYWORDS), plus le score est élevé
        score = 100 - keywordIndex * 5 + (i / Math.max(1, lines.length)) * 10;
        hasKeywordMatch = true;
      } else if (isExcluded) {
        score = -10;
      } else {
        // Bonus léger pour les lignes vers la fin du ticket et les montants plus grands
        score = 10 + (i / Math.max(1, lines.length)) * 5 + Math.min(amount / 100, 10);
      }

      scoredAmounts.push({ amount, score });
    }
  }

  const positiveScored = scoredAmounts
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.amount - a.amount);

  const candidateAmounts: number[] = [];
  for (const entry of positiveScored) {
    if (!candidateAmounts.includes(entry.amount)) {
      candidateAmounts.push(entry.amount);
    }
    if (candidateAmounts.length >= 3) break;
  }

  const amount = candidateAmounts[0] ?? null;
  const merchant = extractMerchant(lines);
  const date = extractDate(trimmed, referenceDate);

  const confidence: ReceiptConfidence =
    amount !== null && hasKeywordMatch
      ? 'high'
      : amount !== null
        ? 'medium'
        : 'low';

  return {
    amount,
    candidateAmounts,
    merchant,
    date,
    rawText,
    confidence
  };
}

```

---

## `frontend/src/utils/pdf/annualPdfReport.ts`

```ts
import type { NetWorthData } from "../../services/netWorth.service";
import type {
  WrappedMemberItem,
  WrappedTagItem,
  WrappedTopEnvelope
} from "../../services/wrapped.service";
import type { SavingsGoalItem } from "../../types/budget.types";
import {
  assemblePdfDocument,
  formatPdfCurrency,
  PDF_COPY,
  resolvePdfLanguage,
  sanitizeFilenamePart,
  triggerBlobDownload,
  truncatePdfText,
  type PdfLanguage,
  type PdfLineSpec
} from "./pdfEngine";

export interface AnnualPdfMonthRow {
  label: string;
  plannedIncome: number;
  plannedFixedCharges: number;
  spentVariables: number;
  plannedSavings: number;
}

export interface AnnualPdfSubscriptionItem {
  name: string;
  annualCost: number;
}

export interface AnnualPdfReportInput {
  budgetName: string;
  year: number;
  months: AnnualPdfMonthRow[];
  netWorth?: NetWorthData;
  goals?: SavingsGoalItem[];
  topEnvelopes?: WrappedTopEnvelope[];
  topTags?: WrappedTagItem[];
  memberBreakdown?: WrappedMemberItem[];
  subscriptions?: AnnualPdfSubscriptionItem[];
  language?: PdfLanguage;
  generatedAt?: Date;
}

export function generateAnnualPdfBytes(input: AnnualPdfReportInput): Uint8Array {
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const generatedAt = input.generatedAt ?? new Date();
  const dateStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(generatedAt);

  const totalIncome = input.months.reduce((s, m) => s + m.plannedIncome, 0);
  const totalFixed = input.months.reduce((s, m) => s + m.plannedFixedCharges, 0);
  const totalVariables = input.months.reduce((s, m) => s + m.spentVariables, 0);
  const totalSavings = input.months.reduce((s, m) => s + m.plannedSavings, 0);
  const totalOutflows = totalFixed + totalVariables;
  const savingsRate = totalIncome > 0 ? Math.round((totalSavings / totalIncome) * 1000) / 10 : 0;
  const monthCount = Math.max(1, input.months.length);

  const specs: PdfLineSpec[] = [
    {
      text: `${copy.spaceLabel} : ${input.budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 9.5,
      spacingAfter: 18,
      colorRgb: [0.39, 0.45, 0.55]
    }
  ];

  // Graphique d'évolution mensuelle (Revenus vs Dépenses)
  if (input.months.length > 1) {
    specs.push({
      text: copy.annualChartSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
      text: copy.annualChartSection,
      font: 'F1',
      size: 8.5,
      spacingAfter: 96,
      barChart: {
        items: input.months.map((m) => ({
          label: m.label,
          primary: m.plannedIncome,
          secondary: m.plannedFixedCharges + m.spentVariables
        })),
        primaryLabel: copy.annualIncomeLegend,
        secondaryLabel: copy.annualOutflowsLegend,
        primaryColor: [0.06, 0.45, 0.9],
        secondaryColor: [0.49, 0.23, 0.93]
      }
    });
  }

  // Tableau mois par mois
  specs.push({
    text: copy.annualBreakdownSection,
    font: 'F2',
    size: 12,
    spacingAfter: 18
  });
  specs.push({
    text: `${copy.monthCol} | ${copy.incomeCol} | ${copy.fixedCol} | ${copy.varCol} | ${copy.savingsCol} | ${copy.balanceShortCol}`,
    font: 'F2',
    size: 8.5,
    spacingAfter: 16,
    tableRow: {
      isHeader: true,
      cells: [
        { text: copy.monthCol, x: 52, bold: true },
        { text: copy.incomeCol, x: 218, align: 'right', bold: true },
        { text: copy.fixedCol, x: 298, align: 'right', bold: true },
        { text: copy.varCol, x: 378, align: 'right', bold: true },
        { text: copy.savingsCol, x: 458, align: 'right', bold: true },
        { text: copy.balanceShortCol, x: 540, align: 'right', bold: true }
      ]
    }
  });

  input.months.forEach((m, idx) => {
    const net = m.plannedIncome - m.plannedFixedCharges - m.spentVariables - m.plannedSavings;
    specs.push({
      text: `${m.label} : ${formatPdfCurrency(m.plannedIncome)}`,
      font: 'F1',
      size: 8.5,
      spacingAfter: 15,
      tableRow: {
        isZebra: idx % 2 === 1,
        cells: [
          { text: truncatePdfText(m.label, 14), x: 52 },
          { text: formatPdfCurrency(m.plannedIncome), x: 218, align: 'right' },
          { text: formatPdfCurrency(m.plannedFixedCharges), x: 298, align: 'right' },
          { text: formatPdfCurrency(m.spentVariables), x: 378, align: 'right' },
          { text: formatPdfCurrency(m.plannedSavings), x: 458, align: 'right' },
          {
            text: formatPdfCurrency(net),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb: net < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    });
  });

  const annualNet = totalIncome - totalFixed - totalVariables - totalSavings;
  specs.push({
    text: `${copy.annualTotalRow} : ${formatPdfCurrency(totalIncome)}`,
    font: 'F2',
    size: 8.5,
    spacingAfter: 15,
    tableRow: {
      isHeader: true,
      isFooter: true,
      cells: [
        { text: copy.annualTotalRow, x: 52, bold: true },
        { text: formatPdfCurrency(totalIncome), x: 218, align: 'right', bold: true },
        { text: formatPdfCurrency(totalFixed), x: 298, align: 'right', bold: true },
        { text: formatPdfCurrency(totalVariables), x: 378, align: 'right', bold: true },
        { text: formatPdfCurrency(totalSavings), x: 458, align: 'right', bold: true },
        {
          text: formatPdfCurrency(annualNet),
          x: 540,
          align: 'right',
          bold: true,
          colorRgb: annualNet < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
        }
      ]
    }
  });

  if (input.months.length > 0) {
    const avgNet = annualNet / monthCount;
    specs.push({
      text: `${copy.annualAverageRow} : ${formatPdfCurrency(totalIncome / monthCount)}`,
      font: 'F1',
      size: 8.5,
      spacingAfter: 20,
      tableRow: {
        isZebra: true,
        isFooter: true,
        cells: [
          { text: copy.annualAverageRow, x: 52, bold: true, colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalIncome / monthCount), x: 218, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalFixed / monthCount), x: 298, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalVariables / monthCount), x: 378, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalSavings / monthCount), x: 458, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          {
            text: formatPdfCurrency(avgNet),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb: avgNet < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    });
  }

  // Top enveloppes de l'année
  if (input.topEnvelopes && input.topEnvelopes.length > 0) {
    const topTotal = input.topEnvelopes.reduce((s, e) => s + e.totalSpent, 0);
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualTopEnvelopesSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.envelopeCol} | ${copy.shareCol} | ${copy.spentCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.envelopeCol, x: 54, bold: true },
          { text: copy.shareCol, x: 425, align: 'right', bold: true },
          { text: copy.spentCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.topEnvelopes.forEach((env, idx) => {
      const sharePct = topTotal > 0 ? Math.round((env.totalSpent / topTotal) * 1000) / 10 : 0;
      specs.push({
        text: `${env.name} : ${formatPdfCurrency(env.totalSpent)} (${sharePct} %)`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(env.name, 38), x: 54, bold: true },
            { text: `${sharePct} %`, x: 425, align: 'right', colorRgb: [0.45, 0.5, 0.58] },
            { text: formatPdfCurrency(env.totalSpent), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Top tags de l'année
  if (input.topTags && input.topTags.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualTopTagsSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.labelCol} | ${copy.countCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.labelCol, x: 54, bold: true },
          { text: copy.countCol, x: 425, align: 'right', bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.topTags.forEach((item, idx) => {
      specs.push({
        text: `#${item.tag} (${item.count}) : ${formatPdfCurrency(item.totalSpent)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(`#${item.tag}`, 38), x: 54, bold: true },
            { text: String(item.count), x: 425, align: 'right', colorRgb: [0.45, 0.5, 0.58] },
            { text: formatPdfCurrency(item.totalSpent), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Bilan annuel par membre (budget partagé)
  if (input.memberBreakdown && input.memberBreakdown.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualMemberSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.memberCol} | ${copy.contributionsCol} | ${copy.expensesCol} | ${copy.netBalanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.memberCol, x: 54, bold: true },
          { text: copy.contributionsCol, x: 340, align: 'right', bold: true },
          { text: copy.expensesCol, x: 440, align: 'right', bold: true },
          { text: copy.netBalanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.memberBreakdown.forEach((member, idx) => {
      const net = member.incomeContributed - member.expensesPaid;
      specs.push({
        text: `${member.displayName} : ${formatPdfCurrency(member.incomeContributed)} | ${formatPdfCurrency(member.expensesPaid)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(member.displayName, 30), x: 54, bold: true },
            { text: formatPdfCurrency(member.incomeContributed), x: 340, align: 'right' },
            { text: formatPdfCurrency(member.expensesPaid), x: 440, align: 'right' },
            {
              text: formatPdfCurrency(net),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: net < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Abonnements récurrents (coût annualisé)
  if (input.subscriptions && input.subscriptions.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualSubscriptionsSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.labelCol} | ${copy.annualCostCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.labelCol, x: 54, bold: true },
          { text: copy.annualCostCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.subscriptions.forEach((sub, idx) => {
      specs.push({
        text: `${sub.name} : ${formatPdfCurrency(sub.annualCost)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(sub.name, 42), x: 54 },
            { text: formatPdfCurrency(sub.annualCost), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Objectifs d'épargne
  if (input.goals && input.goals.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({
      text: copy.goalsSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
      text: `${copy.goalCol} | ${copy.savedCol} | ${copy.targetCol} | ${copy.progressCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.goalCol, x: 54, bold: true },
          { text: copy.savedCol, x: 350, align: 'right', bold: true },
          { text: copy.targetCol, x: 455, align: 'right', bold: true },
          { text: copy.progressCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.goals.forEach((goal, idx) => {
      const pct = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;
      specs.push({
        text: `${goal.name} : ${pct}%`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(goal.name, 34), x: 54, bold: true },
            { text: formatPdfCurrency(goal.currentAmount), x: 350, align: 'right' },
            { text: formatPdfCurrency(goal.targetAmount), x: 455, align: 'right' },
            { text: `${pct} %`, x: 540, align: 'right', bold: true, colorRgb: [0.09, 0.64, 0.29] }
          ]
        }
      });
    });
  }

  // Patrimoine Net
  if (input.netWorth && input.netWorth.accounts.length > 0) {
    specs.push({ text: '', font: 'F1', size: 10, spacingAfter: 10 });
    specs.push({
      text: `${copy.netWorthSection} (${formatPdfCurrency(input.netWorth.netWorth)})`,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
      text: `${copy.accountCol} | ${copy.categoryCol} | ${copy.balanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.accountCol, x: 54, bold: true },
          { text: copy.categoryCol, x: 280, bold: true },
          { text: copy.balanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.netWorth.accounts.forEach((acc, idx) => {
      const sign = acc.category === 'liability' ? '-' : '';
      const catLabel = copy.categories[acc.category] ?? acc.category;
      specs.push({
        text: `${acc.name} (${catLabel})`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(acc.name, 34), x: 54 },
            { text: catLabel, x: 280, colorRgb: [0.45, 0.5, 0.58] },
            {
              text: `${sign}${formatPdfCurrency(acc.currentBalance)}`,
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: acc.category === 'liability' ? [0.86, 0.15, 0.15] : [0.06, 0.09, 0.16]
            }
          ]
        }
      });
    });
  }

  return assemblePdfDocument(specs, {
    title: `${copy.annualTitle} ${input.year}`,
    subtitle: `${input.budgetName}  |  ${input.year}`,
    language: lang,
    kpis: [
      {
        label: copy.kpiAnnualIncome,
        value: formatPdfCurrency(totalIncome),
        accent: [0.06, 0.45, 0.9]
      },
      {
        label: copy.kpiAnnualOutflows,
        value: formatPdfCurrency(totalOutflows),
        accent: [0.49, 0.23, 0.93]
      },
      {
        label: copy.kpiAnnualSavings,
        value: formatPdfCurrency(totalSavings),
        accent: [0.09, 0.64, 0.29]
      },
      {
        label: copy.kpiSavingsRate,
        value: `${savingsRate} %`,
        accent: [0.23, 0.51, 0.96]
      }
    ]
  });
}

export function downloadAnnualPdfReport(input: AnnualPdfReportInput): string {
  const bytes = generateAnnualPdfBytes(input);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const filename = `eparnio-bilan-annuel-${sanitizeFilenamePart(input.budgetName)}-${input.year}.pdf`;
  triggerBlobDownload(blob, filename);
  return filename;
}

```

---

## `frontend/src/utils/pdf/pdfEngine.ts`

```ts
import { getLanguage } from "../../i18n";
import { formatCurrency } from "../format";

export type PdfLanguage = "fr" | "en";

export function resolvePdfLanguage(explicit?: PdfLanguage): PdfLanguage {
  if (explicit === 'en' || explicit === 'fr') return explicit;
  return getLanguage() === 'en' ? 'en' : 'fr';
}

export function truncatePdfText(raw: string, maxLength: number): string {
  const cleaned = sanitizePdfText(raw).trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, Math.max(1, maxLength - 1))}…`;
}

export const PDF_COPY = {
  fr: {
    monthlyTitle: 'EPARNIO — Bilan budgétaire',
    annualTitle: 'EPARNIO — Bilan annuel',
    spaceLabel: 'Espace',
    generatedOn: 'Généré le',
    cashFlowSection: 'Entrées et sorties d’argent',
    itemCol: 'Poste',
    amountCol: 'Montant',
    plannedIncome: 'Revenus prévus',
    fixedCharges: 'Dépenses fixes',
    variableEnvelopes: 'Enveloppes variables allouées',
    spentSuffix: 'dépensé',
    monthlySavings: 'Épargne du mois',
    remainingToLive: 'Reste à vivre',
    estimatedCheckingBalance: 'Solde estimé en compte (pointé)',
    zeroBasedRemaining: 'Restant à répartir (Base Zéro)',
    dailyBudget: 'Budget quotidien conseillé',
    daysRemaining: 'jours restants',
    serenityScore: 'Indice de Sérénité Budgétaire',
    allocationSection: 'Répartition des sorties',
    incomesSection: 'Revenus du mois',
    variableEnvelopesSection: 'Enveloppes budgétaires',
    monthlySavingsSection: 'Versements d’épargne du mois',
    fixedChargesSection: 'Dépenses fixes',
    memberBreakdownSection: 'Bilan par membre (Budget commun)',
    transactionsSection: 'Détail des dépenses variables',
    transactionsByEnvelopeSection: 'Dépenses regroupées par enveloppe',
    dateCol: 'Date',
    labelCol: 'Libellé',
    envelopeCol: 'Enveloppe',
    statusCol: 'Statut',
    noteCol: 'Note / Détails',
    allocatedCol: 'Alloué',
    spentCol: 'Dépensé',
    remainingCol: 'Restant',
    memberCol: 'Membre',
    contributionsCol: 'Apports',
    expensesCol: 'Dépenses',
    netBalanceCol: 'Solde net',
    paidStatus: 'Payée',
    receivedStatus: 'Reçu',
    upcomingStatus: 'À venir',
    rolloverShort: 'report',
    reimbursementExpected: 'Remb. attendu',
    reimbursementPartial: 'Remb. partiel',
    reimbursementDone: 'Remboursé',
    netLabel: 'net',
    splitTag: 'Partagé',
    subtotalLabel: 'Sous-total',
    kpiIncome: 'Revenus',
    kpiFixed: 'Fixes',
    kpiVariables: 'Variables',
    kpiRemaining: 'Reste à vivre',
    kpiAnnualIncome: 'Revenus annuels',
    kpiAnnualOutflows: 'Dépenses totales',
    kpiAnnualSavings: 'Épargne cumulée',
    kpiSavingsRate: 'Taux d’épargne',
    netWorthSection: 'Patrimoine Net',
    accountCol: 'Compte',
    categoryCol: 'Catégorie',
    balanceCol: 'Solde',
    annualBreakdownSection: 'Synthèse mois par mois',
    annualChartSection: 'Évolution mensuelle (Revenus vs Dépenses)',
    annualIncomeLegend: 'Revenus',
    annualOutflowsLegend: 'Dépenses (Fixes + Variables)',
    annualTopEnvelopesSection: 'Top enveloppes de l’année',
    annualTopTagsSection: 'Top tags de l’année',
    annualMemberSection: 'Bilan annuel par membre (Budget commun)',
    annualSubscriptionsSection: 'Abonnements récurrents (coût annualisé)',
    annualTotalRow: 'Total annuel',
    annualAverageRow: 'Moyenne mensuelle',
    monthCol: 'Mois',
    incomeCol: 'Revenus',
    fixedCol: 'Fixes',
    varCol: 'Variables',
    savingsCol: 'Épargne',
    balanceShortCol: 'Solde',
    shareCol: 'Part',
    countCol: 'Opérations',
    annualCostCol: 'Coût / an',
    goalsSection: 'Objectifs d’épargne',
    goalCol: 'Objectif',
    savedCol: 'Épargné',
    targetCol: 'Cible',
    progressCol: 'Avancement',
    footerLeft: 'Document généré localement par Eparnio',
    pageLabel: 'Page',
    categories: {
      cash: 'Liquidités',
      investment: 'Investissements',
      real_estate: 'Immobilier',
      crypto: 'Crypto',
      liability: 'Passif / Dette'
    } as Record<string, string>
  },
  en: {
    monthlyTitle: 'EPARNIO — Monthly Budget Report',
    annualTitle: 'EPARNIO — Annual Budget Report',
    spaceLabel: 'Space',
    generatedOn: 'Generated on',
    cashFlowSection: 'Cash flow summary',
    itemCol: 'Item',
    amountCol: 'Amount',
    plannedIncome: 'Planned income',
    fixedCharges: 'Fixed expenses',
    variableEnvelopes: 'Variable envelopes allocated',
    spentSuffix: 'spent',
    monthlySavings: 'Monthly savings',
    remainingToLive: 'Remaining to live',
    estimatedCheckingBalance: 'Estimated checking balance (cleared)',
    zeroBasedRemaining: 'Left to assign (Zero-Based)',
    dailyBudget: 'Suggested daily budget',
    daysRemaining: 'days left',
    serenityScore: 'Budget Serenity Index',
    allocationSection: 'Spending breakdown',
    incomesSection: 'Monthly income',
    variableEnvelopesSection: 'Budget envelopes',
    monthlySavingsSection: 'Monthly savings allocations',
    fixedChargesSection: 'Fixed expenses',
    memberBreakdownSection: 'Member breakdown (Shared budget)',
    transactionsSection: 'Variable expenses detail',
    transactionsByEnvelopeSection: 'Expenses grouped by envelope',
    dateCol: 'Date',
    labelCol: 'Label',
    envelopeCol: 'Envelope',
    statusCol: 'Status',
    noteCol: 'Note / Details',
    allocatedCol: 'Allocated',
    spentCol: 'Spent',
    remainingCol: 'Remaining',
    memberCol: 'Member',
    contributionsCol: 'Income',
    expensesCol: 'Expenses',
    netBalanceCol: 'Net balance',
    paidStatus: 'Paid',
    receivedStatus: 'Received',
    upcomingStatus: 'Upcoming',
    rolloverShort: 'rollover',
    reimbursementExpected: 'Reimb. pending',
    reimbursementPartial: 'Partial reimb.',
    reimbursementDone: 'Reimbursed',
    netLabel: 'net',
    splitTag: 'Split',
    subtotalLabel: 'Subtotal',
    kpiIncome: 'Income',
    kpiFixed: 'Fixed',
    kpiVariables: 'Variables',
    kpiRemaining: 'Remaining',
    kpiAnnualIncome: 'Annual income',
    kpiAnnualOutflows: 'Total expenses',
    kpiAnnualSavings: 'Total savings',
    kpiSavingsRate: 'Savings rate',
    netWorthSection: 'Net Worth',
    accountCol: 'Account',
    categoryCol: 'Category',
    balanceCol: 'Balance',
    annualBreakdownSection: 'Month-by-month breakdown',
    annualChartSection: 'Monthly trend (Income vs Expenses)',
    annualIncomeLegend: 'Income',
    annualOutflowsLegend: 'Expenses (Fixed + Variables)',
    annualTopEnvelopesSection: 'Top envelopes of the year',
    annualTopTagsSection: 'Top tags of the year',
    annualMemberSection: 'Annual member breakdown (Shared budget)',
    annualSubscriptionsSection: 'Recurring subscriptions (annualized)',
    annualTotalRow: 'Annual total',
    annualAverageRow: 'Monthly average',
    monthCol: 'Month',
    incomeCol: 'Income',
    fixedCol: 'Fixed',
    varCol: 'Variables',
    savingsCol: 'Savings',
    balanceShortCol: 'Net',
    shareCol: 'Share',
    countCol: 'Count',
    annualCostCol: 'Annual cost',
    goalsSection: 'Savings goals',
    goalCol: 'Goal',
    savedCol: 'Saved',
    targetCol: 'Target',
    progressCol: 'Progress',
    footerLeft: 'Generated locally by Eparnio',
    pageLabel: 'Page',
    categories: {
      cash: 'Cash',
      investment: 'Investments',
      real_estate: 'Real estate',
      crypto: 'Crypto',
      liability: 'Liability / Debt'
    } as Record<string, string>
  }
} as const;

const WIN_ANSI_EXTRAS: Record<number, number> = {
  0x20ac: 0x80, // €
  0x201a: 0x82,
  0x201e: 0x84,
  0x2026: 0x85, // …
  0x2018: 0x91,
  0x2019: 0x92, // ’
  0x201c: 0x93,
  0x201d: 0x94,
  0x2022: 0x95, // •
  0x2013: 0x96, // –
  0x2014: 0x97, // —
  0x0152: 0x8c, // Œ
  0x0153: 0x9c // œ
};

export function sanitizePdfText(raw: string): string {
  return raw
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/\u2192/g, '->')
    .replace(/\r?\n/g, ' ');
}

function encodeWinAnsiPdfLiteralBytes(raw: string): number[] {
  const cleaned = sanitizePdfText(raw);
  const bytes: number[] = [];

  for (const ch of cleaned) {
    const code = ch.codePointAt(0);
    if (code === undefined) continue;

    let byte: number | undefined;
    if (code >= 0x20 && code <= 0x7e) {
      byte = code;
    } else if (code >= 0xa0 && code <= 0xff) {
      byte = code;
    } else if (WIN_ANSI_EXTRAS[code] !== undefined) {
      byte = WIN_ANSI_EXTRAS[code];
    }

    if (byte === undefined) {
      // Ignore les emojis / symboles hors jeu WinAnsi sans casser le PDF
      continue;
    }

    if (byte === 0x28 || byte === 0x29 || byte === 0x5c) {
      bytes.push(0x5c); // '\'
    }
    bytes.push(byte);
  }

  // Supprimer les espaces superflus en début si un emoji ouvrait la chaîne
  while (bytes.length > 0 && bytes[0] === 0x20) {
    bytes.shift();
  }
  return bytes;
}

function appendAscii(target: number[], text: string): void {
  for (let i = 0; i < text.length; i++) {
    target.push(text.charCodeAt(i) & 0xff);
  }
}

export function formatPdfCurrency(value: number): string {
  return sanitizePdfText(formatCurrency(value));
}


export function sanitizeFilenamePart(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  return normalized || 'budget';
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof document === 'undefined') return;
  const canUseObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
  const href = canUseObjectUrl ? URL.createObjectURL(blob) : '';
  if (!href) return;

  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(href);
  }, 100);
}

export interface PdfTableCell {
  text: string;
  x: number;
  align?: 'left' | 'right';
  bold?: boolean;
  colorRgb?: readonly [number, number, number];
}

export interface PdfBarChartItem {
  label: string;
  primary: number;
  secondary: number;
}

export interface PdfLineSpec {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spacingAfter: number;
  colorRgb?: readonly [number, number, number];
  keepWithNext?: boolean;
  tableRow?: {
    cells: PdfTableCell[];
    isHeader?: boolean;
    isFooter?: boolean;
    isZebra?: boolean;
  };
  stackedBar?: Array<{
    ratio: number;
    colorRgb: readonly [number, number, number];
  }>;
  pieChart?: Array<{
    label: string;
    percentage: number;
    colorRgb: readonly [number, number, number];
  }>;
  barChart?: {
    items: PdfBarChartItem[];
    primaryLabel: string;
    secondaryLabel: string;
    primaryColor: readonly [number, number, number];
    secondaryColor: readonly [number, number, number];
  };
}

export function formatPdfDateFr(rawDate: string | undefined): string {
  if (!rawDate) return '';
  const isoDay = rawDate.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDay);
  if (!match) return isoDay;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function drawFilledRect(
  bytes: number[],
  x: number,
  y: number,
  w: number,
  h: number,
  rgb: readonly [number, number, number]
): void {
  appendAscii(
    bytes,
    `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg\n${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f\n`
  );
}

function estimateTextWidth(text: string, font: 'F1' | 'F2', size: number): number {
  const cleaned = sanitizePdfText(text);
  let units = 0;
  for (const ch of cleaned) {
    if ('ilI.,;:\' !|'.includes(ch)) {
      units += 0.28;
    } else if ('fjt()[]/\\-'.includes(ch)) {
      units += 0.34;
    } else if ('mwMW%€@'.includes(ch)) {
      units += 0.78;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.66;
    } else {
      units += 0.54;
    }
  }
  const boldFactor = font === 'F2' ? 1.04 : 1.0;
  return units * size * boldFactor;
}

function drawTextAt(
  bytes: number[],
  text: string,
  x: number,
  y: number,
  font: 'F1' | 'F2',
  size: number,
  rgb: readonly [number, number, number],
  align: 'left' | 'right' = 'left'
): void {
  const resolvedX = align === 'right' ? Math.max(48, x - estimateTextWidth(text, font, size)) : x;
  appendAscii(bytes, 'BT\n');
  appendAscii(bytes, `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg\n`);
  appendAscii(bytes, `/${font} ${size} Tf\n`);
  appendAscii(bytes, `1 0 0 1 ${resolvedX.toFixed(1)} ${y.toFixed(1)} Tm\n`);
  bytes.push(0x28);
  bytes.push(...encodeWinAnsiPdfLiteralBytes(text));
  appendAscii(bytes, ') Tj\nET\n');
}

function drawBarChart(
  bytes: number[],
  x: number,
  topY: number,
  width: number,
  height: number,
  chart: NonNullable<PdfLineSpec['barChart']>
): void {
  const { items, primaryLabel, secondaryLabel, primaryColor, secondaryColor } = chart;
  if (items.length === 0) return;

  const maxVal = Math.max(
    1,
    ...items.map((item) => Math.max(0, item.primary, item.secondary))
  );
  const chartBottom = topY - height;

  // Legend at top
  drawFilledRect(bytes, x, topY + 2, 8, 8, primaryColor);
  drawTextAt(bytes, primaryLabel, x + 12, topY + 2, 'F1', 8, [0.25, 0.31, 0.4]);
  drawFilledRect(bytes, x + 110, topY + 2, 8, 8, secondaryColor);
  drawTextAt(bytes, secondaryLabel, x + 122, topY + 2, 'F1', 8, [0.25, 0.31, 0.4]);

  // Baseline
  drawFilledRect(bytes, x, chartBottom, width, 0.8, [0.82, 0.85, 0.9]);

  const slotWidth = width / items.length;
  const barWidth = Math.min(12, Math.max(4, (slotWidth - 8) / 2));
  const usableHeight = Math.max(20, height - 16);

  items.forEach((item, idx) => {
    const slotCenter = x + slotWidth * idx + slotWidth / 2;
    const h1 = (Math.max(0, item.primary) / maxVal) * usableHeight;
    const h2 = (Math.max(0, item.secondary) / maxVal) * usableHeight;

    if (h1 > 0.5) {
      drawFilledRect(bytes, slotCenter - barWidth - 1, chartBottom + 1, barWidth, h1, primaryColor);
    }
    if (h2 > 0.5) {
      drawFilledRect(bytes, slotCenter + 1, chartBottom + 1, barWidth, h2, secondaryColor);
    }

    const shortLabel = truncatePdfText(item.label, 4);
    drawTextAt(
      bytes,
      shortLabel,
      slotCenter - estimateTextWidth(shortLabel, 'F1', 7) / 2,
      chartBottom - 10,
      'F1',
      7,
      [0.39, 0.45, 0.55]
    );
  });
}

function drawPieChart(
  bytes: number[],
  cx: number,
  cy: number,
  radius: number,
  slices: Array<{ label: string; percentage: number; colorRgb: readonly [number, number, number] }>
): void {
  const total = slices.reduce((sum, s) => sum + Math.max(0, s.percentage), 0);
  if (total <= 0) return;

  let startAngle = Math.PI / 2;
  const stepsPerFullCircle = 48;

  for (const slice of slices) {
    const ratio = Math.max(0, slice.percentage) / total;
    if (ratio <= 0.001) continue;
    const sweep = ratio * Math.PI * 2;
    const steps = Math.max(3, Math.ceil((sweep / (Math.PI * 2)) * stepsPerFullCircle));

    appendAscii(
      bytes,
      `${slice.colorRgb[0].toFixed(3)} ${slice.colorRgb[1].toFixed(3)} ${slice.colorRgb[2].toFixed(3)} rg\n`
    );
    appendAscii(bytes, `${cx.toFixed(1)} ${cy.toFixed(1)} m\n`);
    for (let i = 0; i <= steps; i += 1) {
      const angle = startAngle - (sweep * i) / steps;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      appendAscii(bytes, `${px.toFixed(1)} ${py.toFixed(1)} l\n`);
    }
    appendAscii(bytes, 'h f\n');
    startAngle -= sweep;
  }

  const innerR = radius * 0.52;
  appendAscii(bytes, '1.000 1.000 1.000 rg\n');
  appendAscii(bytes, `${(cx + innerR).toFixed(1)} ${cy.toFixed(1)} m\n`);
  for (let i = 1; i <= stepsPerFullCircle; i += 1) {
    const angle = (Math.PI * 2 * i) / stepsPerFullCircle;
    appendAscii(
      bytes,
      `${(cx + innerR * Math.cos(angle)).toFixed(1)} ${(cy + innerR * Math.sin(angle)).toFixed(1)} l\n`
    );
  }
  appendAscii(bytes, 'h f\n');

  slices.forEach((slice, idx) => {
    const ly = cy + radius - 10 - idx * 14;
    drawFilledRect(bytes, cx + radius + 16, ly - 1, 8, 8, slice.colorRgb);
    drawTextAt(
      bytes,
      `${slice.label} : ${slice.percentage.toFixed(1)} %`,
      cx + radius + 28,
      ly,
      'F1',
      9.5,
      [0.06, 0.09, 0.16]
    );
  });
}

export interface PdfBannerOptions {
  title: string;
  subtitle: string;
  language?: PdfLanguage;
  kpis: Array<{ label: string; value: string; accent: [number, number, number] }>;
}

function buildPdfPageContentBytes(
  lines: Array<{ spec: PdfLineSpec; y: number }>,
  banner?: PdfBannerOptions,
  isFirstPage = false,
  pageNumber?: number,
  totalPages?: number
): number[] {
  const bytes: number[] = [];

  if (isFirstPage && banner) {
    drawFilledRect(bytes, 0, 766, 595, 76, [0.486, 0.227, 0.929]);
    drawTextAt(bytes, banner.title, 48, 808, 'F2', 18, [1, 1, 1]);
    drawTextAt(bytes, banner.subtitle, 48, 784, 'F1', 11, [0.93, 0.9, 1]);

    banner.kpis.slice(0, 4).forEach((kpi, idx) => {
      const cardX = 48 + idx * 126;
      const cardY = 696;
      drawFilledRect(bytes, cardX, cardY, 118, 52, [0.97, 0.98, 0.99]);
      drawFilledRect(bytes, cardX, cardY + 49, 118, 3, kpi.accent);
      drawTextAt(bytes, kpi.label, cardX + 10, cardY + 32, 'F1', 8.5, [0.39, 0.45, 0.55]);
      drawTextAt(bytes, kpi.value, cardX + 10, cardY + 14, 'F2', 11, [0.06, 0.09, 0.16]);
    });
  }

  for (const { spec, y } of lines) {
    if (!spec.text) continue;
    if (spec.pieChart) {
      drawPieChart(bytes, 92, y - 34, 34, spec.pieChart);
      continue;
    }
    if (spec.barChart) {
      drawBarChart(bytes, 48, y - 4, 499, 76, spec.barChart);
      continue;
    }
    if (spec.stackedBar) {
      drawFilledRect(bytes, 48, y - 2, 499, 12, [0.92, 0.94, 0.96]);
      let barX = 48;
      for (const seg of spec.stackedBar) {
        const segW = Math.max(0, seg.ratio * 499);
        if (segW > 0.5) {
          drawFilledRect(bytes, barX, y - 2, segW, 12, seg.colorRgb);
          barX += segW;
        }
      }
      continue;
    }
    if (spec.tableRow) {
      if (spec.tableRow.isHeader) {
        drawFilledRect(bytes, 48, y - 4, 499, 16, [0.91, 0.93, 0.96]);
      } else if (spec.tableRow.isZebra) {
        drawFilledRect(bytes, 48, y - 4, 499, 15, [0.97, 0.98, 0.99]);
      }
      for (const cell of spec.tableRow.cells) {
        drawTextAt(
          bytes,
          cell.text,
          cell.x,
          y,
          cell.bold ? 'F2' : 'F1',
          spec.size,
          cell.colorRgb ?? [0.06, 0.09, 0.16],
          cell.align ?? 'left'
        );
      }
      continue;
    }
    if (spec.font === 'F2' && spec.size >= 12) {
      drawFilledRect(bytes, 48, y - 4, 499, 18, [0.95, 0.96, 0.98]);
      drawFilledRect(bytes, 48, y - 4, 3, 18, [0.486, 0.227, 0.929]);
      drawTextAt(bytes, spec.text, 56, y, spec.font, spec.size, [0.12, 0.16, 0.24]);
      continue;
    }
    const rgb = spec.colorRgb ?? [0.06, 0.09, 0.16];
    drawTextAt(bytes, spec.text, 48, y, spec.font, spec.size, rgb);
  }

  const lang = resolvePdfLanguage(banner?.language);
  const copy = PDF_COPY[lang];
  drawTextAt(bytes, copy.footerLeft, 48, 28, 'F1', 8, [0.58, 0.64, 0.72]);
  if (pageNumber && totalPages) {
    drawTextAt(
      bytes,
      `${copy.pageLabel} ${pageNumber} / ${totalPages}`,
      490,
      28,
      'F1',
      8,
      [0.58, 0.64, 0.72]
    );
  }

  return bytes;
}

export function assemblePdfDocument(specs: PdfLineSpec[], banner: PdfBannerOptions): Uint8Array {
  const pages: Array<Array<{ spec: PdfLineSpec; y: number }>> = [[]];
  let currentY = 668;
  const bottomMargin = 54;
  let activeTableHeader: PdfLineSpec | null = null;

  for (let i = 0; i < specs.length; i += 1) {
    const spec = specs[i]!;
    const isSectionTitle = !spec.tableRow && spec.font === 'F2' && spec.size >= 12;
    const isTableHeader = Boolean(spec.tableRow?.isHeader && !spec.tableRow?.isFooter);

    let requiredSpace = spec.spacingAfter;
    if (isSectionTitle || spec.keepWithNext) {
      const next1 = specs[i + 1];
      const next2 = specs[i + 2];
      if (next1) requiredSpace += next1.spacingAfter;
      if (isSectionTitle && next1?.tableRow?.isHeader && next2) {
        requiredSpace += next2.spacingAfter;
      }
    } else if (isTableHeader && specs[i + 1]) {
      requiredSpace += specs[i + 1]!.spacingAfter;
    }

    if (currentY - requiredSpace < bottomMargin && pages[pages.length - 1]!.length > 0) {
      pages.push([]);
      currentY = 790;
      if (spec.tableRow && !isTableHeader && activeTableHeader) {
        pages[pages.length - 1]!.push({ spec: activeTableHeader, y: currentY });
        currentY -= activeTableHeader.spacingAfter;
      }
    }

    if (isTableHeader) {
      activeTableHeader = spec;
    } else if (!spec.tableRow) {
      activeTableHeader = null;
    }

    pages[pages.length - 1]!.push({ spec, y: currentY });
    currentY -= spec.spacingAfter;
  }

  const objects: number[][] = [];
  const firstPageObjId = 5;
  const pageObjIds = pages.map((_, index) => firstPageObjId + index * 2);

  const catalogObj: number[] = [];
  appendAscii(catalogObj, '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(catalogObj);

  const pagesObj: number[] = [];
  appendAscii(
    pagesObj,
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push(pagesObj);

  const fontRegularObj: number[] = [];
  appendAscii(
    fontRegularObj,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(fontRegularObj);

  const fontBoldObj: number[] = [];
  appendAscii(
    fontBoldObj,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(fontBoldObj);

  pages.forEach((pageLines, index) => {
    const pageId = firstPageObjId + index * 2;
    const contentId = pageId + 1;

    const pageObj: number[] = [];
    appendAscii(
      pageObj,
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(pageObj);

    const streamBytes = buildPdfPageContentBytes(
      pageLines,
      banner,
      index === 0,
      index + 1,
      pages.length
    );
    const contentObj: number[] = [];
    appendAscii(contentObj, `${contentId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
    contentObj.push(...streamBytes);
    appendAscii(contentObj, 'endstream\nendobj\n');
    objects.push(contentObj);
  });

  const pdfBytes: number[] = [];
  appendAscii(pdfBytes, '%PDF-1.4\n');

  const offsets: number[] = [0];
  for (const objBytes of objects) {
    offsets.push(pdfBytes.length);
    pdfBytes.push(...objBytes);
  }

  const xrefOffset = pdfBytes.length;
  appendAscii(pdfBytes, `xref\n0 ${objects.length + 1}\n`);
  appendAscii(pdfBytes, '0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    const padded = String(offsets[i]).padStart(10, '0');
    appendAscii(pdfBytes, `${padded} 00000 n \n`);
  }

  appendAscii(
    pdfBytes,
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  return new Uint8Array(pdfBytes);
}

```

---

## `frontend/src/utils/pdf/periodPdfReport.ts`

```ts
import type { NetWorthData } from "../../services/netWorth.service";
import type {
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem,
  TransactionItem
} from "../../types/budget.types";
import {
  assemblePdfDocument,
  formatPdfCurrency,
  formatPdfDateFr,
  PDF_COPY,
  resolvePdfLanguage,
  sanitizeFilenamePart,
  triggerBlobDownload,
  truncatePdfText,
  type PdfLanguage,
  type PdfLineSpec
} from "./pdfEngine";

export interface PeriodPdfReportInput {
  budgetName: string;
  periodLabel: string;
  analytics: PeriodAnalytics;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  transactions?: TransactionItem[];
  netWorth?: NetWorthData;
  serenity?: {
    score: number;
    status: string;
  };
  language?: PdfLanguage;
  generatedAt?: Date;
}

function roundCurrency(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

function computeEstimatedCheckingBalance(
  envelopes: EnvelopeItem[],
  spentVariables: number
): number | null {
  const hasPaidItems = envelopes.some(
    (e) => (e.pillar === 'income' || e.pillar === 'fixed_charge' || e.pillar === 'savings') && e.isPaid
  );
  if (!hasPaidItems) return null;

  let paidIncome = 0;
  let paidFixed = 0;
  let paidSavings = 0;
  for (const env of envelopes) {
    if (!env.isPaid) continue;
    if (env.pillar === 'income') paidIncome += env.allocatedAmount;
    else if (env.pillar === 'fixed_charge') paidFixed += env.allocatedAmount;
    else if (env.pillar === 'savings') paidSavings += env.allocatedAmount;
  }
  return roundCurrency(paidIncome - paidFixed - paidSavings - spentVariables);
}

function buildTransactionDetailNote(
  tx: TransactionItem,
  copy: (typeof PDF_COPY)[PdfLanguage],
  memberNameById: Map<string, string>,
  isShared: boolean
): string {
  const parts: string[] = [];

  if (isShared && tx.paidByUserId) {
    const payer = memberNameById.get(tx.paidByUserId);
    if (payer) parts.push(payer);
  }

  if (tx.reimbursementStatus && tx.reimbursementStatus !== 'none') {
    const reimbursed = tx.reimbursedAmount ?? 0;
    const netCost = Math.max(0, roundCurrency(tx.amount - reimbursed));
    if (tx.reimbursementStatus === 'reimbursed') {
      parts.push(`${copy.reimbursementDone} (${copy.netLabel} ${formatPdfCurrency(netCost)})`);
    } else if (tx.reimbursementStatus === 'partial') {
      parts.push(`${copy.reimbursementPartial} (${copy.netLabel} ${formatPdfCurrency(netCost)})`);
    } else {
      parts.push(copy.reimbursementExpected);
    }
  }

  if (tx.splitGroupId) {
    parts.push(copy.splitTag);
  }

  if (tx.tags && tx.tags.length > 0) {
    parts.push(tx.tags.slice(0, 2).map((t) => `#${t}`).join(' '));
  }

  if (tx.notes) {
    parts.push(tx.notes);
  }

  return parts.length > 0 ? truncatePdfText(parts.join(' · '), 48) : '-';
}

function buildReportLineSpecs(input: PeriodPdfReportInput): PdfLineSpec[] {
  const { budgetName, analytics, envelopes, goals } = input;
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const generatedAt = input.generatedAt ?? new Date();
  const dateStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(generatedAt);

  const estimatedChecking = computeEstimatedCheckingBalance(
    envelopes,
    analytics.cashFlow.spentVariables
  );

  const lines: PdfLineSpec[] = [
    {
      text: `${copy.spaceLabel} : ${budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 9.5,
      spacingAfter: 18,
      colorRgb: [0.39, 0.45, 0.55]
    },
    {
      text: copy.cashFlowSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18,
      colorRgb: [0.06, 0.09, 0.16]
    },
    {
      text: `${copy.itemCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.itemCol, x: 54, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.plannedIncome} : ${formatPdfCurrency(analytics.cashFlow.plannedIncome)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        cells: [
          { text: copy.plannedIncome, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedIncome), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.fixedCharges} : ${formatPdfCurrency(analytics.cashFlow.plannedFixedCharges)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: true,
        cells: [
          { text: copy.fixedCharges, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedFixedCharges), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.variableEnvelopes} : ${formatPdfCurrency(analytics.cashFlow.plannedEnvelopes)} (${copy.spentSuffix} : ${formatPdfCurrency(analytics.cashFlow.spentVariables)})`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        cells: [
          {
            text: `${copy.variableEnvelopes} (${copy.spentSuffix} : ${formatPdfCurrency(analytics.cashFlow.spentVariables)})`,
            x: 54
          },
          { text: formatPdfCurrency(analytics.cashFlow.plannedEnvelopes), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.monthlySavings} : ${formatPdfCurrency(analytics.cashFlow.plannedSavings)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: true,
        cells: [
          { text: copy.monthlySavings, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedSavings), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.remainingToLive} : ${formatPdfCurrency(analytics.cashFlow.remainingToLive)}`,
      font: 'F2',
      size: 9.5,
      spacingAfter: 16,
      tableRow: {
        cells: [
          { text: copy.remainingToLive, x: 54, bold: true, colorRgb: [0.09, 0.64, 0.29] },
          {
            text: formatPdfCurrency(analytics.cashFlow.remainingToLive),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb:
              analytics.cashFlow.remainingToLive < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    },
    ...(estimatedChecking !== null
      ? [
          {
            text: `${copy.estimatedCheckingBalance} : ${formatPdfCurrency(estimatedChecking)}`,
            font: 'F1' as const,
            size: 9,
            spacingAfter: 15,
            tableRow: {
              isZebra: true,
              cells: [
                { text: copy.estimatedCheckingBalance, x: 54 },
                {
                  text: formatPdfCurrency(estimatedChecking),
                  x: 540,
                  align: 'right' as const,
                  bold: true,
                  colorRgb:
                    estimatedChecking < 0
                      ? ([0.86, 0.15, 0.15] as const)
                      : ([0.06, 0.09, 0.16] as const)
                }
              ]
            }
          }
        ]
      : []),
    {
      text: `${copy.zeroBasedRemaining} : ${formatPdfCurrency(analytics.zeroBased.remainingToAllocate)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: estimatedChecking === null,
        cells: [
          { text: copy.zeroBasedRemaining, x: 54 },
          { text: formatPdfCurrency(analytics.zeroBased.remainingToAllocate), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.dailyBudget} : ${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
      font: 'F1',
      size: 9,
      spacingAfter: input.serenity ? 15 : 20,
      tableRow: {
        isZebra: estimatedChecking !== null,
        cells: [
          {
            text: `${copy.dailyBudget} (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
            x: 54
          },
          { text: `${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j`, x: 540, align: 'right', bold: true }
        ]
      }
    },
    ...(input.serenity
      ? [
          {
            text: `${copy.serenityScore} : ${Math.round(input.serenity.score)} / 100 (${input.serenity.status})`,
            font: 'F2' as const,
            size: 9,
            spacingAfter: 20,
            tableRow: {
              isZebra: estimatedChecking === null,
              cells: [
                { text: copy.serenityScore, x: 54, bold: true },
                {
                  text: `${Math.round(input.serenity.score)} / 100 — ${truncatePdfText(input.serenity.status, 18)}`,
                  x: 540,
                  align: 'right' as const,
                  bold: true,
                  colorRgb: [0.486, 0.227, 0.929] as const
                }
              ]
            }
          }
        ]
      : []),
    {
      text: copy.allocationSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    },
    {
      text: copy.allocationSection,
      font: 'F1',
      size: 9,
      spacingAfter: 82,
      pieChart: analytics.allocation.items.map((item, idx) => ({
        label: item.label,
        percentage: item.percentage,
        colorRgb:
          idx === 0
            ? ([0.545, 0.361, 0.965] as const)
            : idx === 1
              ? ([0.231, 0.51, 0.965] as const)
              : ([0.133, 0.773, 0.369] as const)
      }))
    }
  ];

  // Revenus du mois
  const incomes = envelopes
    .filter((env) => env.pillar === 'income')
    .sort((a, b) => a.order - b.order);
  if (incomes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.incomesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    incomes.forEach((inc, idx) => {
      const statusLabel = inc.isPaid ? copy.receivedStatus : copy.upcomingStatus;
      const incDate = formatPdfDateFr(inc.date) || '-';
      lines.push({
        text: `${incDate} | ${inc.name} | ${statusLabel} | ${formatPdfCurrency(inc.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: incDate, x: 54 },
            { text: truncatePdfText(inc.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: inc.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(inc.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Enveloppes variables
  const variableEnvelopes = envelopes
    .filter((item) => item.pillar === 'variable_envelope')
    .sort((a, b) => a.order - b.order);

  if (variableEnvelopes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.variableEnvelopesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.envelopeCol} | ${copy.allocatedCol} | ${copy.spentCol} | ${copy.remainingCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.envelopeCol, x: 54, bold: true },
          { text: copy.allocatedCol, x: 350, align: 'right', bold: true },
          { text: copy.spentCol, x: 445, align: 'right', bold: true },
          { text: copy.remainingCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    variableEnvelopes.forEach((env, idx) => {
      const rollover = env.rolloverAmount ?? 0;
      const available = roundCurrency(env.allocatedAmount + rollover);
      const remaining = roundCurrency(available - env.spentOrPaidAmount);
      const rolloverSuffix =
        Math.abs(rollover) >= 0.01
          ? ` (${rollover > 0 ? '+' : ''}${formatPdfCurrency(rollover)} ${copy.rolloverShort})`
          : '';
      const envDisplayName = truncatePdfText(`${env.name}${rolloverSuffix}`, 36);
      lines.push({
        text: `${envDisplayName} : ${copy.allocatedCol} ${formatPdfCurrency(available)} | ${copy.spentCol} ${formatPdfCurrency(env.spentOrPaidAmount)} | ${copy.remainingCol} ${formatPdfCurrency(remaining)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: envDisplayName, x: 54, bold: true },
            { text: formatPdfCurrency(available), x: 350, align: 'right' },
            { text: formatPdfCurrency(env.spentOrPaidAmount), x: 445, align: 'right' },
            {
              text: formatPdfCurrency(remaining),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: remaining < 0 ? [0.88, 0.11, 0.28] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Versements d'épargne du mois
  const savingsEnvelopes = envelopes
    .filter((env) => env.pillar === 'savings')
    .sort((a, b) => a.order - b.order);
  if (savingsEnvelopes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.monthlySavingsSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    savingsEnvelopes.forEach((sav, idx) => {
      const statusLabel = sav.isPaid ? copy.paidStatus : copy.upcomingStatus;
      const savDate = formatPdfDateFr(sav.date) || '-';
      lines.push({
        text: `${savDate} | ${sav.name} | ${statusLabel} | ${formatPdfCurrency(sav.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: savDate, x: 54 },
            { text: truncatePdfText(sav.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: sav.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(sav.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Objectifs d'épargne
  if (goals.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.goalsSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.goalCol} | ${copy.savedCol} | ${copy.targetCol} | ${copy.progressCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.goalCol, x: 54, bold: true },
          { text: copy.savedCol, x: 350, align: 'right', bold: true },
          { text: copy.targetCol, x: 455, align: 'right', bold: true },
          { text: copy.progressCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    goals.forEach((goal, idx) => {
      const pct =
        goal.targetAmount > 0 ? Math.round((goal.currentAmount / goal.targetAmount) * 100) : 0;
      lines.push({
        text: `${goal.name} : ${formatPdfCurrency(goal.currentAmount)} / ${formatPdfCurrency(goal.targetAmount)} (${pct} %)`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(goal.name, 34), x: 54, bold: true },
            { text: formatPdfCurrency(goal.currentAmount), x: 350, align: 'right' },
            { text: formatPdfCurrency(goal.targetAmount), x: 455, align: 'right' },
            { text: `${pct} %`, x: 540, align: 'right', bold: true, colorRgb: [0.06, 0.45, 0.9] }
          ]
        }
      });
    });
  }

  // Bilan par membre (Budget commun) en tableau
  if (analytics.budgetType === 'shared' && analytics.memberBreakdown.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.memberBreakdownSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.memberCol} | ${copy.contributionsCol} | ${copy.expensesCol} | ${copy.netBalanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.memberCol, x: 54, bold: true },
          { text: copy.contributionsCol, x: 340, align: 'right', bold: true },
          { text: copy.expensesCol, x: 440, align: 'right', bold: true },
          { text: copy.netBalanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    analytics.memberBreakdown.forEach((member, idx) => {
      lines.push({
        text: `${member.displayName} : ${formatPdfCurrency(member.incomeContributed)} (${member.incomeSharePercentage} %) | ${formatPdfCurrency(member.expensesPaid)} | ${formatPdfCurrency(member.netBalance)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(`${member.displayName} (${member.incomeSharePercentage} %)`, 30), x: 54, bold: true },
            { text: formatPdfCurrency(member.incomeContributed), x: 340, align: 'right' },
            { text: formatPdfCurrency(member.expensesPaid), x: 440, align: 'right' },
            {
              text: formatPdfCurrency(member.netBalance),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: member.netBalance < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Dépenses fixes
  const fixedCharges = envelopes
    .filter((env) => env.pillar === 'fixed_charge')
    .sort((a, b) => a.order - b.order);
  if (fixedCharges.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.fixedChargesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    fixedCharges.forEach((fc, idx) => {
      const statusLabel = fc.isPaid ? copy.paidStatus : copy.upcomingStatus;
      const fcDate = formatPdfDateFr(fc.date) || '-';
      lines.push({
        text: `${fcDate} | ${fc.name} | ${statusLabel} | ${formatPdfCurrency(fc.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: fcDate, x: 54 },
            { text: truncatePdfText(fc.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: fc.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(fc.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Détail des dépenses variables regroupées par enveloppe (sans duplication)
  if (input.transactions && input.transactions.length > 0) {
    const envelopeNameById = new Map(envelopes.map((e) => [e.id, e.name]));
    const memberNameById = new Map(
      analytics.memberBreakdown.map((m) => [m.userId, m.displayName])
    );
    const isShared = analytics.budgetType === 'shared';
    const sortedTxs = [...input.transactions].sort((a, b) => b.date.localeCompare(a.date));

    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({
      text: copy.transactionsByEnvelopeSection,
      font: 'F2',
      size: 12,
      spacingAfter: 16
    });

    const txsByEnvelope = new Map<string, TransactionItem[]>();
    for (const tx of sortedTxs) {
      const list = txsByEnvelope.get(tx.envelopeId) ?? [];
      list.push(tx);
      txsByEnvelope.set(tx.envelopeId, list);
    }

    for (const [envId, envTxs] of txsByEnvelope.entries()) {
      const envName = envelopeNameById.get(envId) ?? copy.envelopeCol;
      const envNetTotal = roundCurrency(
        envTxs.reduce((sum, tx) => sum + Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)), 0)
      );

      lines.push({
        text: envName,
        font: 'F2',
        size: 10.5,
        colorRgb: [0.486, 0.227, 0.929],
        spacingAfter: 15,
        keepWithNext: true
      });
      lines.push({
        text: `${copy.dateCol} | ${copy.labelCol} | ${copy.noteCol} | ${copy.amountCol}`,
        font: 'F2',
        size: 8.5,
        spacingAfter: 16,
        tableRow: {
          isHeader: true,
          cells: [
            { text: copy.dateCol, x: 54, bold: true },
            { text: copy.labelCol, x: 120, bold: true },
            { text: copy.noteCol, x: 280, bold: true },
            { text: copy.amountCol, x: 540, align: 'right', bold: true }
          ]
        }
      });

      envTxs.forEach((tx, idx) => {
        const txDate = formatPdfDateFr(tx.date);
        const detailNote = buildTransactionDetailNote(tx, copy, memberNameById, isShared);
        lines.push({
          text: `${txDate} | ${tx.label} : ${formatPdfCurrency(tx.amount)}`,
          font: 'F1',
          size: 8.5,
          spacingAfter: 15,
          tableRow: {
            isZebra: idx % 2 === 1,
            cells: [
              { text: txDate, x: 54 },
              { text: truncatePdfText(tx.label, 30), x: 120 },
              { text: detailNote, x: 280, colorRgb: [0.45, 0.5, 0.58] },
              { text: formatPdfCurrency(tx.amount), x: 540, align: 'right', bold: true }
            ]
          }
        });
      });

      lines.push({
        text: `${copy.subtotalLabel} ${envName} : ${formatPdfCurrency(envNetTotal)}`,
        font: 'F2',
        size: 8.5,
        spacingAfter: 18,
        tableRow: {
          isHeader: true,
          isFooter: true,
          cells: [
            { text: `${copy.subtotalLabel} (${envTxs.length})`, x: 54, bold: true },
            { text: formatPdfCurrency(envNetTotal), x: 540, align: 'right', bold: true }
          ]
        }
      });
    }
  }

  // Patrimoine Net
  if (input.netWorth && input.netWorth.accounts.length > 0) {
    lines.push({ text: '', font: 'F1', size: 10, spacingAfter: 10 });
    lines.push({
      text: `${copy.netWorthSection} (${formatPdfCurrency(input.netWorth.netWorth)})`,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: `${copy.accountCol} | ${copy.categoryCol} | ${copy.balanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.accountCol, x: 54, bold: true },
          { text: copy.categoryCol, x: 280, bold: true },
          { text: copy.balanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.netWorth.accounts.forEach((acc, idx) => {
      const sign = acc.category === 'liability' ? '-' : '';
      const catLabel = copy.categories[acc.category] ?? acc.category;
      const balanceText = `${sign}${formatPdfCurrency(acc.currentBalance)}`;
      lines.push({
        text: `${acc.name} (${catLabel}) : ${balanceText}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(acc.name, 34), x: 54 },
            { text: catLabel, x: 280, colorRgb: [0.45, 0.5, 0.58] },
            {
              text: balanceText,
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: acc.category === 'liability' ? [0.86, 0.15, 0.15] : [0.06, 0.09, 0.16]
            }
          ]
        }
      });
    });
  }

  return lines;
}

export function generatePeriodPdfBytes(input: PeriodPdfReportInput): Uint8Array {
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const specs = buildReportLineSpecs(input);
  return assemblePdfDocument(specs, {
    title: copy.monthlyTitle,
    subtitle: `${input.budgetName}  |  ${input.periodLabel}`,
    language: lang,
    kpis: [
      {
        label: copy.kpiIncome,
        value: formatPdfCurrency(input.analytics.cashFlow.plannedIncome),
        accent: [0.06, 0.45, 0.9]
      },
      {
        label: copy.kpiFixed,
        value: formatPdfCurrency(input.analytics.cashFlow.plannedFixedCharges),
        accent: [0.49, 0.23, 0.93]
      },
      {
        label: copy.kpiVariables,
        value: formatPdfCurrency(input.analytics.cashFlow.spentVariables),
        accent: [0.23, 0.51, 0.96]
      },
      {
        label: copy.kpiRemaining,
        value: formatPdfCurrency(input.analytics.cashFlow.remainingToLive),
        accent: [0.09, 0.64, 0.29]
      }
    ]
  });
}

export function downloadPeriodPdfReport(input: PeriodPdfReportInput): string {
  const bytes = generatePeriodPdfBytes(input);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const filename = `eparnio-bilan-${sanitizeFilenamePart(input.budgetName)}-${sanitizeFilenamePart(input.periodLabel)}.pdf`;
  triggerBlobDownload(blob, filename);
  return filename;
}

```

---

## `frontend/src/utils/preprocessReceiptImage.ts`

```ts
const MAX_RECEIPT_WIDTH = 1400;

/**
 * Charge une image locale, la redimensionne (<= 1400px), la convertit en niveaux de gris
 * et renforce le contraste sur un canvas hors-écran pour améliorer la lecture OCR
 * des tickets de caisse thermiques.
 */
export async function preprocessReceiptImage(file: Blob): Promise<Blob> {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return file;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const naturalWidth = img.naturalWidth || img.width;
    const naturalHeight = img.naturalHeight || img.height;

    if (!naturalWidth || !naturalHeight) {
      return file;
    }

    const scale = naturalWidth > MAX_RECEIPT_WIDTH ? MAX_RECEIPT_WIDTH / naturalWidth : 1;
    const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return file;
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const imageData = ctx.getImageData(0, 0, targetWidth, targetHeight);
    const data = imageData.data;

    let minLum = 255;
    let maxLum = 0;
    const luminances = new Uint8Array(data.length / 4);

    for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
      const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
      luminances[p] = lum;
      if (lum < minLum) minLum = lum;
      if (lum > maxLum) maxLum = lum;
    }

    const range = Math.max(1, maxLum - minLum);
    for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
      // Étirement d'histogramme + contraste doux
      const stretched = ((luminances[p] - minLum) / range) * 255;
      const contrasted = Math.max(0, Math.min(255, Math.round((stretched - 128) * 1.25 + 128)));
      data[i] = contrasted;
      data[i + 1] = contrasted;
      data[i + 2] = contrasted;
    }

    ctx.putImageData(imageData, 0, 0);

    const processedBlob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });

    // Libération explicite du buffer canvas
    canvas.width = 0;
    canvas.height = 0;

    return processedBlob ?? file;
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Impossible de charger l'image du ticket."));
    img.src = src;
  });
}

```

---

## `frontend/src/utils/progressiveDisclosure.ts`

```ts
import type { TabId } from '../components/layout/BottomNav';
import type { BudgetPeriodSummary, BudgetViewMode, EnvelopeItem } from '../types/budget.types';

export const PROGRESSIVE_DISCLOSURE_STORAGE_KEY = 'eparnio_progressive_disclosure_v1';

export type GettingStartedStepId = 'income' | 'fixed_charge' | 'envelopes' | 'zero_based';

export type ContextualNudgeId = 'month_closing' | 'pilotage_preset' | 'quick_templates';

export interface ProgressiveDisclosureState {
  checklistDismissed: boolean;
  dismissedNudges: ContextualNudgeId[];
  alwaysShowAdvancedFormOptions: boolean;
}

const DEFAULT_STATE: ProgressiveDisclosureState = {
  checklistDismissed: false,
  dismissedNudges: [],
  alwaysShowAdvancedFormOptions: false
};

export function loadProgressiveDisclosureState(): ProgressiveDisclosureState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ...DEFAULT_STATE };
  }
  try {
    const raw = window.localStorage.getItem(PROGRESSIVE_DISCLOSURE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<ProgressiveDisclosureState>;
    return {
      checklistDismissed: Boolean(parsed.checklistDismissed),
      dismissedNudges: Array.isArray(parsed.dismissedNudges)
        ? (parsed.dismissedNudges.filter(
            (id): id is ContextualNudgeId =>
              id === 'month_closing' || id === 'pilotage_preset' || id === 'quick_templates'
          ) as ContextualNudgeId[])
        : [],
      alwaysShowAdvancedFormOptions: Boolean(parsed.alwaysShowAdvancedFormOptions)
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgressiveDisclosureState(
  patch: Partial<ProgressiveDisclosureState>
): ProgressiveDisclosureState {
  const current = loadProgressiveDisclosureState();
  const next: ProgressiveDisclosureState = {
    checklistDismissed: patch.checklistDismissed ?? current.checklistDismissed,
    dismissedNudges: patch.dismissedNudges ?? current.dismissedNudges,
    alwaysShowAdvancedFormOptions:
      patch.alwaysShowAdvancedFormOptions ?? current.alwaysShowAdvancedFormOptions
  };
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(PROGRESSIVE_DISCLOSURE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function dismissChecklist(): ProgressiveDisclosureState {
  return saveProgressiveDisclosureState({ checklistDismissed: true });
}

export function dismissNudge(nudgeId: ContextualNudgeId): ProgressiveDisclosureState {
  const current = loadProgressiveDisclosureState();
  const nextDismissed = Array.from(new Set([...current.dismissedNudges, nudgeId]));
  return saveProgressiveDisclosureState({ dismissedNudges: nextDismissed });
}

export function setAlwaysShowAdvancedFormOptions(enabled: boolean): ProgressiveDisclosureState {
  return saveProgressiveDisclosureState({ alwaysShowAdvancedFormOptions: enabled });
}

export interface GettingStartedStep {
  id: GettingStartedStepId;
  done: boolean;
  targetTab: TabId;
}

export interface GettingStartedChecklistResult {
  steps: GettingStartedStep[];
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
}

export function computeGettingStartedChecklist(input: {
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  summary: Pick<BudgetPeriodSummary, 'plannedIncome' | 'remainingToAllocate'>;
}): GettingStartedChecklistResult {
  const hasIncome =
    input.summary.plannedIncome > 0 ||
    input.envelopes.some((env) => env.pillar === 'income' && env.allocatedAmount > 0);
  const hasFixedCharge = input.envelopes.some((env) => env.pillar === 'fixed_charge');
  const hasEnvelopes = input.variableEnvelopes.length >= 2;
  const isZeroBasedBalanced = hasIncome && Math.abs(input.summary.remainingToAllocate) < 0.01;

  const steps: GettingStartedStep[] = [
    { id: 'income', done: hasIncome, targetTab: 'revenus' },
    { id: 'fixed_charge', done: hasFixedCharge, targetTab: 'depenses' },
    { id: 'envelopes', done: hasEnvelopes, targetTab: 'enveloppes' },
    { id: 'zero_based', done: isZeroBasedBalanced, targetTab: 'budget' }
  ];

  const completedCount = steps.filter((step) => step.done).length;
  return {
    steps,
    completedCount,
    totalCount: steps.length,
    isComplete: completedCount === steps.length
  };
}

export interface ContextualNudgeInput {
  trendsCount: number;
  remainingDays: number;
  isPeriodClosed: boolean;
  totalVariableSpent: number;
  hasQuickTemplates: boolean;
  budgetViewMode: BudgetViewMode;
  dismissedIds: readonly ContextualNudgeId[];
}

export function selectContextualNudge(input: ContextualNudgeInput): ContextualNudgeId | null {
  const dismissed = new Set<ContextualNudgeId>(input.dismissedIds);

  if (input.remainingDays <= 2 && !input.isPeriodClosed && !dismissed.has('month_closing')) {
    return 'month_closing';
  }

  if (
    input.trendsCount >= 3 &&
    input.budgetViewMode === 'essential' &&
    !dismissed.has('pilotage_preset')
  ) {
    return 'pilotage_preset';
  }

  if (
    input.totalVariableSpent > 0 &&
    !input.hasQuickTemplates &&
    !dismissed.has('quick_templates')
  ) {
    return 'quick_templates';
  }

  return null;
}

export type TopBudgetBannerId =
  | 'period_closed'
  | 'getting_started'
  | 'anomalies'
  | 'wrapped_annual'
  | 'contextual_nudge';

export interface TopBudgetBannerInput {
  isPeriodClosed: boolean;
  showGettingStarted: boolean;
  hasAnomalies: boolean;
  showWrappedBanner?: boolean;
  activeNudge: ContextualNudgeId | null;
}

/**
 * Arbitre un slot unique de bandeau contextuel prioritaire en haut de `Budget → Synthèse`
 * afin d'éviter l'empilement simultané de plusieurs bandeaux (« effet mille-feuille »).
 */
export function selectTopBudgetBanner(input: TopBudgetBannerInput): TopBudgetBannerId | null {
  if (input.isPeriodClosed) return 'period_closed';
  if (input.showGettingStarted) return 'getting_started';
  if (input.hasAnomalies) return 'anomalies';
  if (input.showWrappedBanner) return 'wrapped_annual';
  if (input.activeNudge) return 'contextual_nudge';
  return null;
}

/**
 * Détermine si un rituel budgétaire est recommandé (clôture de mois à J-5 ou saison Wrapped déc./janv.).
 */
export function hasRecommendedBudgetRitual(input: {
  isPeriodClosed: boolean;
  daysRemaining: number;
  periodMonth?: number;
}): boolean {
  const isClosingWindow = !input.isPeriodClosed && input.daysRemaining <= 5;
  const isWrappedSeason = input.periodMonth === 12 || input.periodMonth === 1;
  return isClosingWindow || isWrappedSeason;
}

```

---

## `frontend/src/utils/pwaDiagnostics.ts`

```ts
export const LAST_SYNC_STORAGE_KEY = 'eparnio_last_sync_at';

export type ServiceWorkerStatus = 'active' | 'waiting' | 'installing' | 'none' | 'unsupported';

export interface StorageDiagnostics {
  supported: boolean;
  usageBytes: number | null;
  quotaBytes: number | null;
  percentUsed: number | null;
  indexedDbBytes: number | null;
  cacheBytes: number | null;
  persisted: boolean | null;
}

export interface ServiceWorkerDiagnostics {
  supported: boolean;
  status: ServiceWorkerStatus;
  scope: string | null;
}

export interface PwaDiagnosticsSnapshot {
  collectedAt: string;
  isOnline: boolean;
  displayMode: 'standalone' | 'browser';
  lastSyncedAt: string | null;
  pendingCount: number;
  conflictCount: number;
  storage: StorageDiagnostics;
  serviceWorker: ServiceWorkerDiagnostics;
}

interface StorageEstimateWithDetails extends StorageEstimate {
  usageDetails?: {
    indexedDB?: number;
    caches?: number;
  };
}

export function recordLastSyncTimestamp(isoDate: string = new Date().toISOString()): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LAST_SYNC_STORAGE_KEY, isoDate);
    }
  } catch {
    // Stockage indisponible (navigation privée stricte)
  }
}

export function getLastSyncTimestamp(): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(LAST_SYNC_STORAGE_KEY);
    }
  } catch {
    // Stockage indisponible
  }
  return null;
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) {
    return '—';
  }
  if (bytes < 1024) return `${Math.round(bytes)} o`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1).replace('.', ',')} Ko`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1).replace('.', ',')} Mo`;
  const gb = mb / 1024;
  return `${gb.toFixed(2).replace('.', ',')} Go`;
}

export function detectDisplayMode(): 'standalone' | 'browser' {
  if (typeof window === 'undefined') return 'browser';
  const nav = navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return 'standalone';
  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return 'standalone';
    }
  }
  return 'browser';
}

export async function collectPwaDiagnostics(options: {
  isOnline: boolean;
  pendingCount: number;
  conflictCount: number;
}): Promise<PwaDiagnosticsSnapshot> {
  const storage: StorageDiagnostics = {
    supported: false,
    usageBytes: null,
    quotaBytes: null,
    percentUsed: null,
    indexedDbBytes: null,
    cacheBytes: null,
    persisted: null
  };

  if (typeof navigator !== 'undefined' && navigator.storage) {
    if (typeof navigator.storage.estimate === 'function') {
      try {
        const estimate = (await navigator.storage.estimate()) as StorageEstimateWithDetails;
        storage.supported = true;
        storage.usageBytes = typeof estimate.usage === 'number' ? estimate.usage : null;
        storage.quotaBytes = typeof estimate.quota === 'number' ? estimate.quota : null;
        if (
          storage.usageBytes !== null &&
          storage.quotaBytes !== null &&
          storage.quotaBytes > 0
        ) {
          storage.percentUsed = Math.min(
            100,
            Math.round((storage.usageBytes / storage.quotaBytes) * 1000) / 10
          );
        }
        if (estimate.usageDetails) {
          if (typeof estimate.usageDetails.indexedDB === 'number') {
            storage.indexedDbBytes = estimate.usageDetails.indexedDB;
          }
          if (typeof estimate.usageDetails.caches === 'number') {
            storage.cacheBytes = estimate.usageDetails.caches;
          }
        }
      } catch {
        storage.supported = false;
      }
    }

    if (typeof navigator.storage.persisted === 'function') {
      try {
        storage.persisted = await navigator.storage.persisted();
      } catch {
        storage.persisted = null;
      }
    }
  }

  const serviceWorker: ServiceWorkerDiagnostics = {
    supported: false,
    status: 'unsupported',
    scope: null
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && navigator.serviceWorker) {
    serviceWorker.supported = true;
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration) {
        serviceWorker.status = 'none';
      } else {
        serviceWorker.scope = registration.scope ?? null;
        if (registration.waiting) {
          serviceWorker.status = 'waiting';
        } else if (registration.installing) {
          serviceWorker.status = 'installing';
        } else if (registration.active) {
          serviceWorker.status = 'active';
        } else {
          serviceWorker.status = 'none';
        }
      }
    } catch {
      serviceWorker.status = 'none';
    }
  }

  return {
    collectedAt: new Date().toISOString(),
    isOnline: options.isOnline,
    displayMode: detectDisplayMode(),
    lastSyncedAt: getLastSyncTimestamp(),
    pendingCount: options.pendingCount,
    conflictCount: options.conflictCount,
    storage,
    serviceWorker
  };
}

export async function checkForServiceWorkerUpdate(): Promise<
  'update_available' | 'up_to_date' | 'unsupported'
> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return 'unsupported';
  }
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) return 'unsupported';
    await registration.update();
    if (registration.waiting || registration.installing) {
      return 'update_available';
    }
    return 'up_to_date';
  } catch {
    return 'unsupported';
  }
}

export async function applyWaitingServiceWorker(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return false;
  }
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

/**
 * Vide uniquement les caches d'assets statiques (Cache Storage) et invalide le cache mémoire React Query,
 * sans toucher à localStorage, à la session ni à la file hors-ligne.
 */
export async function refreshAppCacheSafely(clearQueryCache?: () => Promise<void> | void): Promise<number> {
  let deletedCaches = 0;
  if (typeof window !== 'undefined' && 'caches' in window && window.caches) {
    try {
      const keys = await window.caches.keys();
      await Promise.all(
        keys.map(async (key) => {
          const deleted = await window.caches.delete(key);
          if (deleted) deletedCaches += 1;
        })
      );
    } catch {
      // Cache Storage indisponible
    }
  }
  if (clearQueryCache) {
    await clearQueryCache();
  }
  return deletedCaches;
}

export function buildAnonymizedDiagnosticReport(snapshot: PwaDiagnosticsSnapshot): string {
  return JSON.stringify(
    {
      app: 'Eparnio',
      collectedAt: snapshot.collectedAt,
      displayMode: snapshot.displayMode,
      isOnline: snapshot.isOnline,
      lastSyncedAt: snapshot.lastSyncedAt,
      offlineQueue: {
        pendingCount: snapshot.pendingCount,
        conflictCount: snapshot.conflictCount
      },
      storage: snapshot.storage,
      serviceWorker: {
        supported: snapshot.serviceWorker.supported,
        status: snapshot.serviceWorker.status
      }
    },
    null,
    2
  );
}

```

---

## `frontend/src/utils/qrCode.ts`

```ts
interface QrVersionSpec {
  version: number;
  size: number;
  dataCodewords: number;
  eccCodewords: number;
  alignmentCenters: readonly number[];
}

const QR_VERSIONS_L: readonly QrVersionSpec[] = [
  { version: 1, size: 21, dataCodewords: 19, eccCodewords: 7, alignmentCenters: [] },
  { version: 2, size: 25, dataCodewords: 34, eccCodewords: 10, alignmentCenters: [6, 18] },
  { version: 3, size: 29, dataCodewords: 55, eccCodewords: 15, alignmentCenters: [6, 22] },
  { version: 4, size: 33, dataCodewords: 80, eccCodewords: 20, alignmentCenters: [6, 26] },
  { version: 5, size: 37, dataCodewords: 108, eccCodewords: 26, alignmentCenters: [6, 30] }
] as const;

// Format string Level L + Mask 0 : 0b111011111000100 (MSB -> LSB)
const FORMAT_BITS_L_MASK_0 = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0] as const;

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) {
      x ^= 0x11d;
    }
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMultiply(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function buildReedSolomonGenerator(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i += 1) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMultiply(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function computeEccBytes(data: Uint8Array, eccCount: number): Uint8Array {
  const generator = buildReedSolomonGenerator(eccCount);
  const buffer = new Uint8Array(data.length + eccCount);
  buffer.set(data, 0);

  for (let i = 0; i < data.length; i += 1) {
    const factor = buffer[i];
    if (factor === 0) continue;
    for (let j = 0; j < generator.length; j += 1) {
      buffer[i + j] ^= gfMultiply(generator[j], factor);
    }
  }

  return buffer.slice(data.length);
}

function selectVersionForBytes(byteLength: number): QrVersionSpec {
  for (const spec of QR_VERSIONS_L) {
    // 4 bits mode + 8 bits length + payload + 4 bits terminateur
    const maxBytes = Math.floor((spec.dataCodewords * 8 - 12) / 8);
    if (byteLength <= maxBytes) {
      return spec;
    }
  }
  return QR_VERSIONS_L[QR_VERSIONS_L.length - 1];
}

function encodeByteCodewords(bytes: Uint8Array, spec: QrVersionSpec): Uint8Array {
  const maxBytes = Math.floor((spec.dataCodewords * 8 - 12) / 8);
  const clipped = bytes.slice(0, maxBytes);

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Mode octet
  pushBits(clipped.length, 8);
  for (const byte of clipped) {
    pushBits(byte, 8);
  }

  const maxBits = spec.dataCodewords * 8;
  const terminatorLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < terminatorLen; i += 1) {
    bits.push(0);
  }
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const codewords = new Uint8Array(spec.dataCodewords);
  const byteCount = Math.floor(bits.length / 8);
  for (let i = 0; i < byteCount; i += 1) {
    let val = 0;
    for (let b = 0; b < 8; b += 1) {
      val = (val << 1) | bits[i * 8 + b];
    }
    codewords[i] = val;
  }

  const pads = [0xec, 0x11];
  for (let i = byteCount; i < spec.dataCodewords; i += 1) {
    codewords[i] = pads[(i - byteCount) % 2];
  }

  return codewords;
}

/**
 * Génère la matrice booléenne d'un QR Code ISO 18004 (niveau L, masque 0) côté client, sans dépendance externe.
 */
export function buildQrMatrix(content: string): boolean[][] {
  const inputBytes = new TextEncoder().encode(content || 'eparnio');
  const spec = selectVersionForBytes(inputBytes.length);
  const size = spec.size;

  const modules: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const setFunctionModule = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = dark;
    reserved[r][c] = true;
  };

  const drawFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const onOuterBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const inInnerSquare = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFunctionModule(rr, cc, inBox && (onOuterBorder || inInnerSquare));
      }
    }
  };

  const drawAlignment = (centerR: number, centerC: number) => {
    if (reserved[centerR]?.[centerC]) return;
    for (let r = -2; r <= 2; r += 1) {
      for (let c = -2; c <= 2; c += 1) {
        const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        setFunctionModule(centerR + r, centerC + c, dark);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i += 1) {
    setFunctionModule(6, i, i % 2 === 0);
    setFunctionModule(i, 6, i % 2 === 0);
  }

  if (spec.alignmentCenters.length > 0) {
    for (const r of spec.alignmentCenters) {
      for (const c of spec.alignmentCenters) {
        drawAlignment(r, c);
      }
    }
  }

  // Réserve des zones d'information de format + dark module
  for (let i = 0; i <= 8; i += 1) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = size - 8; i < size; i += 1) {
    reserved[8][i] = true;
    reserved[i][8] = true;
  }
  setFunctionModule(4 * spec.version + 9, 8, true);

  // Remplissage des données + Reed-Solomon
  const data = encodeByteCodewords(inputBytes, spec);
  const ecc = computeEccBytes(data, spec.eccCodewords);
  const allBytes = new Uint8Array(data.length + ecc.length);
  allBytes.set(data, 0);
  allBytes.set(ecc, data.length);

  let bitIndex = 0;
  const totalBits = allBytes.length * 8;
  let upward = true;

  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5;
    for (let step = 0; step < size; step += 1) {
      const r = upward ? size - 1 - step : step;
      for (let offset = 0; offset < 2; offset += 1) {
        const c = rightCol - offset;
        if (reserved[r][c]) continue;
        let bit = false;
        if (bitIndex < totalBits) {
          const byteVal = allBytes[bitIndex >> 3];
          bit = ((byteVal >> (7 - (bitIndex & 7))) & 1) === 1;
          bitIndex += 1;
        }
        // Masque 0 : (r + c) % 2 === 0
        modules[r][c] = (r + c) % 2 === 0 ? !bit : bit;
      }
    }
    upward = !upward;
  }

  // Écriture des bits de format autour des finders
  const fmt = FORMAT_BITS_L_MASK_0;
  const coordsTopLeft = [
    [8, 0],
    [8, 1],
    [8, 2],
    [8, 3],
    [8, 4],
    [8, 5],
    [8, 7],
    [8, 8],
    [7, 8],
    [5, 8],
    [4, 8],
    [3, 8],
    [2, 8],
    [1, 8],
    [0, 8]
  ] as const;

  for (let i = 0; i < 15; i += 1) {
    const dark = fmt[i] === 1;
    const [r1, c1] = coordsTopLeft[i];
    modules[r1][c1] = dark;

    if (i < 7) {
      modules[size - 1 - i][8] = dark;
    } else {
      modules[8][size - 15 + i] = dark;
    }
  }

  return modules;
}

```

---

## `frontend/src/utils/queryInvalidation.ts`

```ts
import type { QueryClient } from '@tanstack/react-query';

export type BudgetCacheScope = 'period' | 'goals' | 'budget';

const SCOPE_KEYS: Record<BudgetCacheScope, readonly string[]> = {
  period: [
    'period',
    'envelopes',
    'transactions',
    'analytics',
    'period-anomalies',
    'weekly-habit'
  ],
  goals: ['goals', 'period', 'analytics', 'net-worth'],
  budget: [
    'budgets',
    'period',
    'envelopes',
    'transactions',
    'goals',
    'analytics',
    'trends',
    'net-worth',
    'period-anomalies',
    'weekly-habit',
    'budget-activity'
  ]
};

/**
 * Centralise les invalidations TanStack Query par domaine métier
 * tout en préservant strictement les préfixes de clés existants.
 */
export async function invalidateBudgetCaches(
  queryClient: QueryClient,
  scope: BudgetCacheScope
): Promise<void> {
  const keys = SCOPE_KEYS[scope];
  await Promise.all(keys.map((key) => queryClient.invalidateQueries({ queryKey: [key] })));
}

```

---

## `frontend/src/utils/quickAddDeepLink.ts`

```ts
import { parseNaturalExpense } from './parseNaturalExpense';

export const EPARNIO_PENDING_QUICK_ADD_KEY = 'eparnio_pending_quick_add_v1';

export type QuickAddLaunchMode = 'voice' | 'ocr';

export interface QuickAddPrefill {
  source: 'deep_link' | 'share_target' | 'shortcut';
  mode?: QuickAddLaunchMode;
  amount?: number;
  label?: string;
  envelopeName?: string;
  envelopeId?: string;
  budgetId?: string;
  date?: string;
  tags?: string[];
  notes?: string;
  rawText?: string;
}

function parseAmountParam(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const cleaned = raw
    .replace(/[€$£]/g, '')
    .replace(/\b(eur|euros?)\b/gi, '')
    .replace(/\s+/g, '')
    .replace(',', '.')
    .trim();
  if (!cleaned) return undefined;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0 || num > 1_000_000) {
    return undefined;
  }
  return Math.round(num * 100) / 100;
}

function parseDateParam(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return undefined;
  const parsed = new Date(`${trimmed}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return trimmed;
}

function parseTagsParam(raw: string | null): string[] | undefined {
  if (!raw) return undefined;
  const tags = raw
    .split(/[,;]+/)
    .map((t) => t.trim().replace(/^#+/, '').replace(/\s+/g, '-').toLowerCase().slice(0, 40))
    .filter(Boolean)
    .slice(0, 5);
  return tags.length > 0 ? Array.from(new Set(tags)) : undefined;
}

/**
 * Analyse une URL `/quick-add` (mode structuré Apple Pay / Raccourcis ou mode texte libre Share Target)
 * et retourne un objet `QuickAddPrefill` sécurisé (jamais de soumission automatique).
 */
export function parseQuickAddUrlParams(
  pathname: string,
  search: string
): QuickAddPrefill | null {
  const normalizedPath = pathname.replace(/\/+$/, '');
  if (normalizedPath !== '/quick-add') {
    return null;
  }

  const params = new URLSearchParams(search);
  const rawMode = params.get('mode')?.trim().toLowerCase();
  const mode: QuickAddLaunchMode | undefined =
    rawMode === 'voice' || rawMode === 'ocr' ? rawMode : undefined;
  const rawAmount = params.get('amount');
  const rawLabel = params.get('label')?.trim().slice(0, 160) || undefined;
  const rawEnvelope = params.get('envelope')?.trim().slice(0, 120) || undefined;
  const rawEnvelopeId = params.get('envelopeId')?.trim().slice(0, 80) || undefined;
  const rawBudgetId = params.get('budgetId')?.trim().slice(0, 80) || undefined;
  const rawDate = parseDateParam(params.get('date'));
  const rawTags = parseTagsParam(params.get('tags'));
  const rawNotes = params.get('notes')?.trim().slice(0, 300) || undefined;

  const sharedText = [params.get('title'), params.get('text')]
    .map((v) => v?.trim())
    .filter(Boolean)
    .join(' ')
    .trim();

  const amount = parseAmountParam(rawAmount);

  // Mode texte libre / Web Share Target
  if (sharedText && amount === undefined && !rawLabel) {
    const parsedNatural = parseNaturalExpense(sharedText, {
      envelopes: [],
      suggestions: [],
      members: [],
      isSharedBudget: false
    });
    return {
      source: 'share_target',
      ...(parsedNatural.amount !== undefined ? { amount: parsedNatural.amount } : {}),
      ...(parsedNatural.label ? { label: parsedNatural.label.slice(0, 160) } : {}),
      ...(parsedNatural.date ? { date: parsedNatural.date } : {}),
      ...(parsedNatural.tags && parsedNatural.tags.length > 0
        ? { tags: parsedNatural.tags }
        : {}),
      rawText: sharedText.slice(0, 300)
    };
  }

  // Mode structuré (Apple Pay / Raccourcis / Widgets Android) ou raccourci d'icône vide
  const hasAnyStructuredField = Boolean(
    mode ||
      amount !== undefined ||
      rawLabel ||
      rawEnvelope ||
      rawEnvelopeId ||
      rawBudgetId ||
      rawDate ||
      rawTags ||
      rawNotes
  );

  return {
    source: hasAnyStructuredField ? 'deep_link' : 'shortcut',
    ...(mode ? { mode } : {}),
    ...(amount !== undefined ? { amount } : {}),
    ...(rawLabel ? { label: rawLabel } : {}),
    ...(rawEnvelope ? { envelopeName: rawEnvelope } : {}),
    ...(rawEnvelopeId ? { envelopeId: rawEnvelopeId } : {}),
    ...(rawBudgetId ? { budgetId: rawBudgetId } : {}),
    ...(rawDate ? { date: rawDate } : {}),
    ...(rawTags ? { tags: rawTags } : {}),
    ...(rawNotes ? { notes: rawNotes } : {})
  };
}

/**
 * Analyse une URL de deep-link natif Android (`eparnio://quick-add?mode=voice|ocr&...`).
 */
export function parseNativeQuickAddUrl(rawUrl: string): QuickAddPrefill | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'eparnio:' && parsed.hostname === 'quick-add') {
      return parseQuickAddUrlParams('/quick-add', parsed.search);
    }
    return parseQuickAddUrlParams(parsed.pathname, parsed.search);
  } catch {
    return null;
  }
}

/**
 * Conserve temporairement un deep-link en `sessionStorage` si l'utilisateur doit d'abord se reconnecter.
 */
export function savePendingQuickAddPrefill(prefill: QuickAddPrefill): void {
  try {
    sessionStorage.setItem(EPARNIO_PENDING_QUICK_ADD_KEY, JSON.stringify(prefill));
  } catch {
    // Ignorer si sessionStorage est indisponible
  }
}

/**
 * Lit et supprime immédiatement le deep-link en attente depuis `sessionStorage`.
 */
export function consumePendingQuickAddPrefill(): QuickAddPrefill | null {
  try {
    const raw = sessionStorage.getItem(EPARNIO_PENDING_QUICK_ADD_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(EPARNIO_PENDING_QUICK_ADD_KEY);
    const parsed = JSON.parse(raw) as QuickAddPrefill;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Nettoie `/quick-add?...` de la barre d'adresse pour éviter toute réouverture au rechargement.
 */
export function clearQuickAddUrl(): void {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/quick-add')) {
    window.history.replaceState({}, '', '/');
  }
}

```

---

## `frontend/src/utils/rebalanceSuggestions.ts`

```ts
import type { EnvelopeItem } from '../types/budget.types';
import { roundCurrency } from './currency';

export interface RebalanceCandidate {
  envelope: EnvelopeItem;
  available: number;
  isBuffer: boolean;
}

export interface RebalanceTransferStep {
  envelope: EnvelopeItem;
  amount: number;
  remainingAfter: number;
}

export interface RebalancePlan {
  deficit: number;
  totalAvailable: number;
  canFullyCover: boolean;
  coveredAmount: number;
  recommendedSteps: RebalanceTransferStep[];
  candidates: RebalanceCandidate[];
}

const BUFFER_KEYWORDS = ['imprevu', 'divers', 'tampon', 'securite', 'marge', 'libre'];

function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function isBufferEnvelopeName(name: string): boolean {
  const normalized = normalizeName(name);
  return BUFFER_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

/**
 * Calcule le plan recommandé de rééquilibrage (« Roll with the Punches »)
 * pour combler le dépassement d'une enveloppe cible depuis les enveloppes excédentaires.
 */
export function computeRebalancePlan(
  targetEnvelope: EnvelopeItem,
  allEnvelopes: EnvelopeItem[]
): RebalancePlan {
  const targetAvailable = roundCurrency(
    targetEnvelope.allocatedAmount + (targetEnvelope.rolloverAmount ?? 0)
  );
  const deficit = roundCurrency(Math.max(0, targetEnvelope.spentOrPaidAmount - targetAvailable));

  const candidates: RebalanceCandidate[] = allEnvelopes
    .filter((env) => {
      if (env.id === targetEnvelope.id || env.pillar !== 'variable_envelope') return false;
      const envAvailable = roundCurrency(
        env.allocatedAmount + (env.rolloverAmount ?? 0) - env.spentOrPaidAmount
      );
      return envAvailable > 0;
    })
    .map((envelope) => ({
      envelope,
      available: roundCurrency(
        envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
      ),
      isBuffer: isBufferEnvelopeName(envelope.name)
    }))
    .sort((a, b) => {
      if (a.isBuffer !== b.isBuffer) {
        return a.isBuffer ? -1 : 1;
      }
      return b.available - a.available;
    });

  const totalAvailable = roundCurrency(
    candidates.reduce((sum, item) => sum + item.available, 0)
  );

  if (deficit <= 0 || candidates.length === 0) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: deficit === 0,
      coveredAmount: 0,
      recommendedSteps: [],
      candidates
    };
  }

  // 1. Priorité absolue : une enveloppe tampon capable de couvrir 100 % du déficit
  const fullBuffer = candidates.find((c) => c.isBuffer && c.available >= deficit);
  if (fullBuffer) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: true,
      coveredAmount: deficit,
      recommendedSteps: [
        {
          envelope: fullBuffer.envelope,
          amount: deficit,
          remainingAfter: roundCurrency(fullBuffer.available - deficit)
        }
      ],
      candidates
    };
  }

  // 2. Sinon : une seule enveloppe capable de couvrir 100 % du déficit (plus gros excédent)
  const fullSingle = candidates.find((c) => c.available >= deficit);
  if (fullSingle) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: true,
      coveredAmount: deficit,
      recommendedSteps: [
        {
          envelope: fullSingle.envelope,
          amount: deficit,
          remainingAfter: roundCurrency(fullSingle.available - deficit)
        }
      ],
      candidates
    };
  }

  // 3. Sinon : plan combiné multi-enveloppes (tampons d'abord, puis plus gros excédents)
  const steps: RebalanceTransferStep[] = [];
  let remainingDeficit = deficit;

  for (const candidate of candidates) {
    if (remainingDeficit <= 0) break;
    const take = roundCurrency(Math.min(candidate.available, remainingDeficit));
    if (take <= 0) continue;
    steps.push({
      envelope: candidate.envelope,
      amount: take,
      remainingAfter: roundCurrency(candidate.available - take)
    });
    remainingDeficit = roundCurrency(remainingDeficit - take);
  }

  const coveredAmount = roundCurrency(deficit - remainingDeficit);

  return {
    deficit,
    totalAvailable,
    canFullyCover: remainingDeficit <= 0.001,
    coveredAmount,
    recommendedSteps: steps,
    candidates
  };
}

```

---

## `frontend/src/utils/receiptOcr.ts`

```ts
import { parseReceiptText, type ParsedReceipt } from './parseReceiptText';
import { preprocessReceiptImage } from './preprocessReceiptImage';

const OCR_TIMEOUT_MS = 20_000;

export interface ScanReceiptOptions {
  onProgress?: (percent: number) => void;
  signal?: AbortSignal;
}

/**
 * Exécute l'OCR 100 % local sur un fichier image via tesseract.js (chargé en lazy-load).
 * Aucun envoi réseau de l'image : tout reste dans le navigateur.
 */
export async function scanReceiptFile(
  file: File | Blob,
  options: ScanReceiptOptions = {}
): Promise<ParsedReceipt> {
  const { onProgress, signal } = options;

  if (signal?.aborted) {
    throw new DOMException('Analyse annulée.', 'AbortError');
  }

  onProgress?.(5);
  const processedBlob = await preprocessReceiptImage(file);

  if (signal?.aborted) {
    throw new DOMException('Analyse annulée.', 'AbortError');
  }

  onProgress?.(15);

  const tesseract = await import('tesseract.js');
  const worker = await tesseract.createWorker('fra', 1, {
    logger: (message: { status?: string; progress?: number }) => {
      if (message.status === 'recognizing text' && typeof message.progress === 'number') {
        const mapped = Math.min(98, Math.max(20, Math.round(20 + message.progress * 78)));
        onProgress?.(mapped);
      }
    }
  });

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let aborted = false;

  const handleAbort = () => {
    aborted = true;
    void worker.terminate();
  };

  signal?.addEventListener('abort', handleAbort, { once: true });

  try {
    const recognitionPromise = worker.recognize(processedBlob);
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => {
        void worker.terminate();
        reject(new Error("L'analyse du ticket a pris trop de temps. Réessayez avec une photo plus nette."));
      }, OCR_TIMEOUT_MS);
    });

    const result = await Promise.race([recognitionPromise, timeoutPromise]);

    if (aborted || signal?.aborted) {
      throw new DOMException('Analyse annulée.', 'AbortError');
    }

    onProgress?.(100);
    const rawText = result?.data?.text ?? '';
    return parseReceiptText(rawText);
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    signal?.removeEventListener('abort', handleAbort);
    try {
      await worker.terminate();
    } catch {
      // Worker déjà terminé
    }
  }
}

```

---

## `frontend/src/utils/reconcileBalance.ts`

```ts
const STORAGE_PREFIX = 'eparnio_reconcile_v1_';

export interface ReconcileUnpaidItem {
  id: string;
  name: string;
  icon?: string;
  pillar: 'income' | 'fixed_charge';
  amount: number;
  date?: string | null;
}

export interface ReconcileTransactionItem {
  id: string;
  label: string;
  amount: number;
  date?: string | null;
  envelopeName?: string;
  envelopeIcon?: string;
  type?: string;
}

export interface ReconciliationMatchItem {
  id: string;
  label: string;
  icon?: string;
  amount: number;
  pillar?: 'income' | 'fixed_charge';
  date?: string | null;
  envelopeName?: string;
}

export interface ReconciliationMatch {
  kind: 'unpaid_income' | 'unpaid_fixed_charge' | 'recent_transaction' | 'unpaid_pair';
  items: ReconciliationMatchItem[];
  totalAmount: number;
  exact: boolean;
}

export interface ReconciliationState {
  openingBalance: number;
  lastReconciledAt: string | null;
}

export function roundReconcileCurrency(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Calcule l'écart entre le solde réel affiché par la banque et le solde estimé Eparnio
 * (augmenté de l'éventuel solde de départ du mois).
 * - gap === 0 : comptes alignés
 * - gap < 0   : moins d'argent en banque que prévu (charge fixe non pointée ou dépense oubliée)
 * - gap > 0   : plus d'argent en banque que prévu (revenu non pointé, paiement carte pas encore débité, ou doublon)
 */
export function computeReconciliationGap(
  actualBankBalance: number,
  estimatedBankBalance: number,
  openingBalance = 0
): number {
  return roundReconcileCurrency(actualBankBalance - (openingBalance + estimatedBankBalance));
}

function amountsMatch(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.005;
}

/**
 * Recherche des pistes exactes expliquant l'écart de rapprochement parmi :
 * - les charges fixes / revenus non pointés (1 élément ou combinaison de 2 éléments),
 * - les transactions récentes (doublon ou débit carte en attente).
 */
export function findReconciliationMatches(
  gap: number,
  unpaidItems: ReconcileUnpaidItem[],
  recentTransactions: ReconcileTransactionItem[] = []
): ReconciliationMatch[] {
  const roundedGap = roundReconcileCurrency(gap);
  if (roundedGap === 0) return [];

  const absGap = Math.abs(roundedGap);
  const matches: ReconciliationMatch[] = [];

  if (roundedGap < 0) {
    const unpaidFixed = unpaidItems.filter((item) => item.pillar === 'fixed_charge' && item.amount > 0);

    // 1. Correspondance exacte sur une charge fixe non pointée
    for (const item of unpaidFixed) {
      if (amountsMatch(item.amount, absGap)) {
        matches.push({
          kind: 'unpaid_fixed_charge',
          items: [
            {
              id: item.id,
              label: item.name,
              icon: item.icon,
              amount: item.amount,
              pillar: 'fixed_charge',
              date: item.date
            }
          ],
          totalAmount: item.amount,
          exact: true
        });
      }
    }

    // 2. Combinaison de 2 charges fixes non pointées (max 2 suggestions)
    let pairCount = 0;
    for (let i = 0; i < unpaidFixed.length && pairCount < 2; i += 1) {
      for (let j = i + 1; j < unpaidFixed.length && pairCount < 2; j += 1) {
        const sum = roundReconcileCurrency(unpaidFixed[i].amount + unpaidFixed[j].amount);
        if (amountsMatch(sum, absGap)) {
          matches.push({
            kind: 'unpaid_pair',
            items: [
              {
                id: unpaidFixed[i].id,
                label: unpaidFixed[i].name,
                icon: unpaidFixed[i].icon,
                amount: unpaidFixed[i].amount,
                pillar: 'fixed_charge',
                date: unpaidFixed[i].date
              },
              {
                id: unpaidFixed[j].id,
                label: unpaidFixed[j].name,
                icon: unpaidFixed[j].icon,
                amount: unpaidFixed[j].amount,
                pillar: 'fixed_charge',
                date: unpaidFixed[j].date
              }
            ],
            totalAmount: sum,
            exact: true
          });
          pairCount += 1;
        }
      }
    }
  } else {
    const unpaidIncomes = unpaidItems.filter((item) => item.pillar === 'income' && item.amount > 0);

    // 1. Correspondance exacte sur un revenu non pointé
    for (const item of unpaidIncomes) {
      if (amountsMatch(item.amount, absGap)) {
        matches.push({
          kind: 'unpaid_income',
          items: [
            {
              id: item.id,
              label: item.name,
              icon: item.icon,
              amount: item.amount,
              pillar: 'income',
              date: item.date
            }
          ],
          totalAmount: item.amount,
          exact: true
        });
      }
    }

    // 2. Dépense récente du même montant (paiement carte pas encore débité ou doublon)
    let txCount = 0;
    for (const tx of recentTransactions) {
      if (txCount >= 3) break;
      if (tx.type === 'income') continue;
      if (amountsMatch(tx.amount, absGap)) {
        matches.push({
          kind: 'recent_transaction',
          items: [
            {
              id: tx.id,
              label: tx.label,
              icon: tx.envelopeIcon,
              amount: tx.amount,
              date: tx.date,
              envelopeName: tx.envelopeName
            }
          ],
          totalAmount: tx.amount,
          exact: true
        });
        txCount += 1;
      }
    }

    // 3. Combinaison de 2 revenus non pointés
    let pairCount = 0;
    for (let i = 0; i < unpaidIncomes.length && pairCount < 2; i += 1) {
      for (let j = i + 1; j < unpaidIncomes.length && pairCount < 2; j += 1) {
        const sum = roundReconcileCurrency(unpaidIncomes[i].amount + unpaidIncomes[j].amount);
        if (amountsMatch(sum, absGap)) {
          matches.push({
            kind: 'unpaid_pair',
            items: [
              {
                id: unpaidIncomes[i].id,
                label: unpaidIncomes[i].name,
                icon: unpaidIncomes[i].icon,
                amount: unpaidIncomes[i].amount,
                pillar: 'income',
                date: unpaidIncomes[i].date
              },
              {
                id: unpaidIncomes[j].id,
                label: unpaidIncomes[j].name,
                icon: unpaidIncomes[j].icon,
                amount: unpaidIncomes[j].amount,
                pillar: 'income',
                date: unpaidIncomes[j].date
              }
            ],
            totalAmount: sum,
            exact: true
          });
          pairCount += 1;
        }
      }
    }
  }

  return matches;
}

export function loadReconciliationState(periodId: string): ReconciliationState {
  if (!periodId || typeof window === 'undefined') {
    return { openingBalance: 0, lastReconciledAt: null };
  }
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${periodId}`);
    if (!raw) return { openingBalance: 0, lastReconciledAt: null };
    const parsed = JSON.parse(raw) as Partial<ReconciliationState>;
    const openingBalance =
      typeof parsed.openingBalance === 'number' && Number.isFinite(parsed.openingBalance)
        ? roundReconcileCurrency(parsed.openingBalance)
        : 0;
    const lastReconciledAt =
      typeof parsed.lastReconciledAt === 'string' && parsed.lastReconciledAt.length > 0
        ? parsed.lastReconciledAt
        : null;
    return { openingBalance, lastReconciledAt };
  } catch {
    return { openingBalance: 0, lastReconciledAt: null };
  }
}

export function saveReconciliationState(
  periodId: string,
  patch: Partial<ReconciliationState>
): ReconciliationState {
  const current = loadReconciliationState(periodId);
  const next: ReconciliationState = {
    openingBalance:
      patch.openingBalance !== undefined
        ? roundReconcileCurrency(patch.openingBalance)
        : current.openingBalance,
    lastReconciledAt:
      patch.lastReconciledAt !== undefined ? patch.lastReconciledAt : current.lastReconciledAt
  };
  if (periodId && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${periodId}`, JSON.stringify(next));
    } catch {
      // Ignore quota / private browsing errors
    }
  }
  return next;
}

export function isRecentlyReconciled(
  lastReconciledAt: string | null,
  now: Date = new Date()
): boolean {
  if (!lastReconciledAt) return false;
  const date = new Date(lastReconciledAt);
  if (Number.isNaN(date.getTime())) return false;
  const diffMs = now.getTime() - date.getTime();
  return diffMs >= 0 && diffMs <= 7 * 24 * 60 * 60 * 1000;
}

```

---

## `frontend/src/utils/smartCategorizer.ts`

```ts
import type { EnvelopeItem } from '../types/budget.types';
import { applyPayeeRules, type PayeeRule } from './applyPayeeRules';

export type CategorizationSource = 'rule' | 'history' | 'dictionary';

export interface SmartCategorizationResult {
  envelopeId: string;
  confidence: number;
  source: CategorizationSource;
  matchedKeyword?: string;
}

export interface HistoricalTransactionSample {
  label: string;
  envelopeId: string;
  type?: 'expense' | 'income';
}

export interface SuggestEnvelopeOptions {
  rawLabel: string;
  amount?: number;
  transactionType?: 'expense' | 'income';
  envelopes: EnvelopeItem[];
  history?: HistoricalTransactionSample[];
  rules?: PayeeRule[];
  minConfidence?: number;
}

const DEFAULT_MIN_CONFIDENCE = 0.65;

const NOISE_TOKENS = new Set([
  'cb',
  'carte',
  'fact',
  'facture',
  'paiement',
  'prlv',
  'prelevement',
  'virement',
  'vir',
  'sepa',
  'ach',
  'achat',
  'sarl',
  'sas',
  'eurl',
  'france',
  'fr',
  'paris',
  'lyon',
  'marseille',
  'toulouse',
  'bordeaux',
  'nantes',
  'lille'
]);

/**
 * Dictionnaire compact FR/EN : associe des familles d'enveloppes (alias de noms)
 * à des mots-clés de commerçants courants.
 */
const CATEGORY_DICTIONARY: ReadonlyArray<{
  envelopeAliases: readonly string[];
  keywords: readonly string[];
}> = [
  {
    envelopeAliases: ['courses', 'alimentation', 'supermarche', 'groceries', 'food', 'epicerie'],
    keywords: [
      'carrefour',
      'leclerc',
      'lidl',
      'aldi',
      'monoprix',
      'franprix',
      'intermarche',
      'auchan',
      'super u',
      'hyper u',
      'casino',
      'picard',
      'biocoop',
      'naturalia',
      'grand frais',
      'cora',
      'match',
      'boulangerie',
      'boucherie',
      'fromagerie',
      'primeur',
      'marche',
      'bakery',
      'supermarket',
      'grocery',
      'trader joes',
      'whole foods'
    ]
  },
  {
    envelopeAliases: ['restaurant', 'restaurants', 'restau', 'resto', 'sorties', 'dining', 'eating out'],
    keywords: [
      'mcdonalds',
      'mcdo',
      'burger king',
      'kfc',
      'subway',
      'dominos',
      'uber eats',
      'ubereats',
      'deliveroo',
      'just eat',
      'starbucks',
      'paul',
      'brasserie',
      'bistrot',
      'pizzeria',
      'sushi',
      'kebab',
      'tacos',
      'creperie',
      'cafe',
      'coffee',
      'restaurant',
      'resto',
      'bar',
      'pub'
    ]
  },
  {
    envelopeAliases: ['transport', 'transports', 'deplacement', 'voiture', 'auto', 'mobility', 'car', 'fuel'],
    keywords: [
      'sncf',
      'ratp',
      'navigo',
      'uber',
      'bolt',
      'freenow',
      'blablacar',
      'totalenergies',
      'total',
      'shell',
      'esso',
      'bp',
      'peage',
      'vinci autoroutes',
      'sanef',
      'aprr',
      'parking',
      'indigo',
      'lime',
      'dott',
      'tier',
      'velib',
      'essence',
      'carburant',
      'diesel',
      'station',
      'garage',
      'norauto',
      'feu vert',
      'midas',
      'gas',
      'metro',
      'train',
      'airline',
      'air france',
      'easyjet',
      'ryanair'
    ]
  },
  {
    envelopeAliases: ['sante', 'medical', 'pharmacie', 'health', 'healthcare', 'pharmacy'],
    keywords: [
      'pharmacie',
      'pharmacy',
      'doctolib',
      'medecin',
      'dentiste',
      'ophtalmo',
      'osteo',
      'kine',
      'laboratoire',
      'biogroup',
      'synlab',
      'hopital',
      'clinique',
      'mutuelle',
      'optique',
      'afflelou',
      'krys',
      'opticien',
      'ameli'
    ]
  },
  {
    envelopeAliases: ['loisirs', 'divertissement', 'culture', 'sport', 'entertainment', 'fun', 'leisure'],
    keywords: [
      'cinema',
      'ugc',
      'pathe',
      'gaumont',
      'mk2',
      'fnac',
      'cultura',
      'decathlon',
      'basic fit',
      'fitness park',
      'salle de sport',
      'gym',
      'steam',
      'playstation',
      'nintendo',
      'xbox',
      'ticketmaster',
      'concert',
      'musee',
      'bowling',
      'piscine',
      'sport'
    ]
  },
  {
    envelopeAliases: ['shopping', 'vetements', 'habillement', 'mode', 'clothes', 'maison', 'home'],
    keywords: [
      'amazon',
      'zara',
      'h&m',
      'uniqlo',
      'mango',
      'kiabi',
      'celio',
      'galeries lafayette',
      'ikea',
      'leroy merlin',
      'castorama',
      'bricorama',
      'action',
      'gifi',
      'sephora',
      'nocibe',
      'yves rocher',
      'vinted',
      'zalando',
      'asos',
      'shein',
      'cdiscount',
      'boulanger',
      'darty',
      'apple'
    ]
  },
  {
    envelopeAliases: ['abonnements', 'abonnement', 'subscriptions', 'telecom', 'internet', 'logement'],
    keywords: [
      'netflix',
      'spotify',
      'disney',
      'prime video',
      'canal',
      'deezer',
      'apple music',
      'youtube',
      'orange',
      'sfr',
      'bouygues',
      'free mobile',
      'free',
      'sosh',
      'edf',
      'engie',
      'total energie',
      'veolia',
      'loyer',
      'assurance',
      'maif',
      'macif',
      'axa',
      'allianz',
      'luko'
    ]
  },
  {
    envelopeAliases: ['epargne', 'savings', 'placement', 'investissement'],
    keywords: ['livret a', 'ldds', 'pel', 'pea', 'assurance vie', 'epargne', 'savings']
  }
];

/**
 * Normalise un libellé de ticket ou bancaire pour faciliter le matching lexical.
 */
export function normalizeMerchantLabel(rawLabel: string): string {
  return rawLabel
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b\d{1,2}[/.-]\d{1,2}([/.-]\d{2,4})?\b/g, ' ')
    .replace(/['’*]/g, ' ')
    .replace(/[^a-z0-9\s&]/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(normalized: string): string[] {
  if (!normalized) return [];
  return normalized
    .split(' ')
    .filter((token) => token.length >= 2 && !NOISE_TOKENS.has(token));
}

function tokenSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  const minLen = Math.min(a.length, b.length);
  const maxLen = Math.max(a.length, b.length);
  if (minLen >= 4 && (a.startsWith(b) || b.startsWith(a))) {
    const ratio = minLen / maxLen;
    if (ratio >= 0.4) {
      return Math.max(0.7, ratio);
    }
  }
  return 0;
}

function findMatchingEnvelopeByAliases(
  envelopes: EnvelopeItem[],
  aliases: readonly string[]
): EnvelopeItem | null {
  for (const envelope of envelopes) {
    const envNorm = normalizeMerchantLabel(envelope.name);
    if (!envNorm) continue;
    for (const alias of aliases) {
      if (envNorm === alias || envNorm.includes(alias) || alias.includes(envNorm)) {
        return envelope;
      }
    }
  }
  return null;
}

/**
 * Suggère une enveloppe en 100 % local avec la cascade déterministe :
 * 1) Payee Rules explicites
 * 2) Historique personnel (matching exact ou fuzzy sur les tokens)
 * 3) Dictionnaire FR/EN embarqué
 */
export function suggestEnvelope({
  rawLabel,
  amount,
  transactionType = 'expense',
  envelopes,
  history = [],
  rules = [],
  minConfidence = DEFAULT_MIN_CONFIDENCE
}: SuggestEnvelopeOptions): SmartCategorizationResult | null {
  if (!rawLabel.trim() || envelopes.length === 0) {
    return null;
  }

  // 1) Payee Rules explicites (priorité absolue)
  if (rules.length > 0) {
    const ruleResult = applyPayeeRules(rawLabel, transactionType, rules, envelopes, amount);
    if (ruleResult?.resolvedEnvelopeId) {
      return {
        envelopeId: ruleResult.resolvedEnvelopeId,
        confidence: 1,
        source: 'rule'
      };
    }
  }

  const normalized = normalizeMerchantLabel(rawLabel);
  const queryTokens = tokenize(normalized);
  if (!normalized || queryTokens.length === 0) {
    return null;
  }

  const validEnvelopeIds = new Set(envelopes.map((e) => e.id));

  // 2) Historique personnel (vote pondéré par fréquence et similarité)
  const historyVotes = new Map<
    string,
    { weightedSum: number; bestScore: number; count: number; matchedKeyword?: string }
  >();

  for (const item of history) {
    if (item.type && item.type !== transactionType) continue;
    if (!validEnvelopeIds.has(item.envelopeId)) continue;

    const histNorm = normalizeMerchantLabel(item.label);
    if (!histNorm) continue;

    let score = 0;
    let matchedToken: string | undefined;

    if (histNorm === normalized) {
      score = 0.96;
      matchedToken = item.label;
    } else {
      const histTokens = tokenize(histNorm);
      if (histTokens.length === 0) continue;

      let totalBest = 0;
      for (const qToken of queryTokens) {
        let bestForToken = 0;
        for (const hToken of histTokens) {
          const sim = tokenSimilarity(qToken, hToken);
          if (sim > bestForToken) {
            bestForToken = sim;
            if (sim >= 0.7) matchedToken = hToken;
          }
        }
        totalBest += bestForToken;
      }

      score = Math.min(0.92, totalBest / queryTokens.length);
    }

    if (score >= minConfidence) {
      const current = historyVotes.get(item.envelopeId);
      if (current) {
        current.weightedSum += score;
        current.count += 1;
        if (score > current.bestScore) {
          current.bestScore = score;
          current.matchedKeyword = matchedToken;
        }
      } else {
        historyVotes.set(item.envelopeId, {
          weightedSum: score,
          bestScore: score,
          count: 1,
          matchedKeyword: matchedToken
        });
      }
    }
  }

  let bestHistory: { envelopeId: string; score: number; matchedKeyword?: string } | null = null;
  let bestWeightedSum = 0;
  for (const [envelopeId, vote] of historyVotes.entries()) {
    if (vote.weightedSum > bestWeightedSum) {
      bestWeightedSum = vote.weightedSum;
      bestHistory = {
        envelopeId,
        score: vote.bestScore,
        matchedKeyword: vote.matchedKeyword
      };
    }
  }

  if (bestHistory && bestHistory.score >= minConfidence) {
    return {
      envelopeId: bestHistory.envelopeId,
      confidence: Math.round(bestHistory.score * 100) / 100,
      source: 'history',
      matchedKeyword: bestHistory.matchedKeyword
    };
  }

  // 2.5) Correspondance directe avec le nom d'une enveloppe de l'utilisateur (sur limite de mot)
  // (ex. "Carrefour - Carburant" doit privilégier l'enveloppe "Carburant" sur "Courses",
  // sans que "Sport" ne matche "passeport")
  for (const env of envelopes) {
    const envNorm = normalizeMerchantLabel(env.name);
    if (!envNorm || envNorm.length < 4) continue;
    const escaped = envNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`).test(normalized)) {
      return {
        envelopeId: env.id,
        confidence: 0.88,
        source: 'dictionary',
        matchedKeyword: env.name
      };
    }
  }

  // 3) Dictionnaire FR/EN embarqué
  for (const entry of CATEGORY_DICTIONARY) {
    const matchedEnv = findMatchingEnvelopeByAliases(envelopes, entry.envelopeAliases);
    if (!matchedEnv) continue;

    for (const keyword of entry.keywords) {
      if (keyword.includes(' ')) {
        if (normalized.includes(keyword)) {
          const confidence = 0.85;
          if (confidence >= minConfidence) {
            return {
              envelopeId: matchedEnv.id,
              confidence,
              source: 'dictionary',
              matchedKeyword: keyword
            };
          }
        }
      } else {
        for (const qToken of queryTokens) {
          const sim = tokenSimilarity(qToken, keyword);
          if (sim >= 0.7) {
            const confidence = sim === 1 ? 0.82 : 0.72;
            if (confidence >= minConfidence) {
              return {
                envelopeId: matchedEnv.id,
                confidence,
                source: 'dictionary',
                matchedKeyword: keyword
              };
            }
          }
        }
      }
    }
  }

  return null;
}

```

---

## `frontend/src/utils/subscriptionUtils.ts`

```ts
import type { EnvelopeItem, RecurrenceFrequency } from '../types/budget.types';

const SUBSCRIPTION_KEYWORDS = [
  'netflix',
  'spotify',
  'deezer',
  'disney',
  'amazon prime',
  'prime video',
  'canal',
  'apple tv',
  'apple music',
  'apple one',
  'icloud',
  'youtube',
  'crunchyroll',
  'chatgpt',
  'openai',
  'claude',
  'notion',
  'adobe',
  'microsoft 365',
  'google one',
  'dropbox',
  'nordvpn',
  'proton',
  'basic-fit',
  'basic fit',
  'fitness',
  'salle de sport',
  'gym',
  'free mobile',
  'freebox',
  'orange',
  'sosh',
  'sfr',
  'red by sfr',
  'bouygues',
  'b&you',
  'fibre',
  'box internet',
  'forfait',
  'navigo',
  'playstation',
  'xbox',
  'nintendo',
  'abonnement',
  'subscription'
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Détecte localement si un libellé de dépense fixe correspond probablement à un abonnement.
 */
export function isLikelySubscriptionName(name: string): boolean {
  const normalized = normalizeText(name);
  if (normalized.length < 3) return false;
  return SUBSCRIPTION_KEYWORDS.some((kw) => normalized.includes(kw));
}

const ANNUAL_MULTIPLIERS: Record<RecurrenceFrequency, number> = {
  monthly: 12,
  quarterly: 4,
  semiannual: 2,
  yearly: 1
};

export function computeAnnualizedCost(
  amount: number,
  frequency: RecurrenceFrequency = 'monthly'
): number {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const multiplier = ANNUAL_MULTIPLIERS[frequency] ?? 12;
  return Math.round(safeAmount * multiplier * 100) / 100;
}

export function computeMonthlyEquivalentCost(
  amount: number,
  frequency: RecurrenceFrequency = 'monthly'
): number {
  return Math.round((computeAnnualizedCost(amount, frequency) / 12) * 100) / 100;
}

export interface SubscriptionSummaryItem {
  envelope: EnvelopeItem;
  monthlyCost: number;
  annualCost: number;
}

export interface SubscriptionsSummary {
  items: SubscriptionSummaryItem[];
  count: number;
  totalMonthly: number;
  totalAnnual: number;
  incomeSharePercentage: number;
}

export function summarizeSubscriptions(
  fixedCharges: EnvelopeItem[],
  plannedIncome: number
): SubscriptionsSummary {
  const items: SubscriptionSummaryItem[] = fixedCharges
    .filter((item) => item.pillar === 'fixed_charge' && Boolean(item.isSubscription))
    .map((envelope) => {
      const freq = envelope.recurrenceFrequency ?? 'monthly';
      return {
        envelope,
        monthlyCost: computeMonthlyEquivalentCost(envelope.allocatedAmount, freq),
        annualCost: computeAnnualizedCost(envelope.allocatedAmount, freq)
      };
    })
    .sort((a, b) => b.annualCost - a.annualCost);

  const totalAnnual =
    Math.round(items.reduce((sum, item) => sum + item.annualCost, 0) * 100) / 100;
  const totalMonthly =
    Math.round(items.reduce((sum, item) => sum + item.monthlyCost, 0) * 100) / 100;
  const incomeSharePercentage =
    plannedIncome > 0 ? Math.round((totalMonthly / plannedIncome) * 1000) / 10 : 0;

  return {
    items,
    count: items.length,
    totalMonthly,
    totalAnnual,
    incomeSharePercentage
  };
}

```

---

## `frontend/src/utils/todayView.ts`

```ts
import type { EnvelopeItem } from '../types/budget.types';

export interface UpcomingFixedChargeInfo {
  envelope: EnvelopeItem;
  daysUntilDue: number;
}

/**
 * Sélectionne jusqu'à `limit` enveloppes variables pour la vue « Aujourd'hui » :
 * 1. Priorité aux enveloppes épinglées par l'utilisateur (correspondance par nom insensible à la casse).
 * 2. Complétion automatique avec les enveloppes les plus actives / proches du plafond,
 *    puis par budget alloué décroissant.
 */
export function selectTopDailyEnvelopes(
  variableEnvelopes: EnvelopeItem[],
  pinnedNames: string[] = [],
  limit = 3
): EnvelopeItem[] {
  if (variableEnvelopes.length === 0 || limit <= 0) {
    return [];
  }

  const normalizedPinned = pinnedNames
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

  const selected: EnvelopeItem[] = [];
  const selectedIds = new Set<string>();

  for (const pinned of normalizedPinned) {
    if (selected.length >= limit) break;
    const match = variableEnvelopes.find(
      (env) => !selectedIds.has(env.id) && env.name.trim().toLowerCase() === pinned
    );
    if (match) {
      selected.push(match);
      selectedIds.add(match.id);
    }
  }

  if (selected.length < limit) {
    const remaining = variableEnvelopes
      .filter((env) => !selectedIds.has(env.id))
      .sort((a, b) => {
        const availA = a.allocatedAmount + (a.rolloverAmount ?? 0);
        const availB = b.allocatedAmount + (b.rolloverAmount ?? 0);
        const ratioA = availA > 0 ? a.spentOrPaidAmount / availA : 0;
        const ratioB = availB > 0 ? b.spentOrPaidAmount / availB : 0;
        if (Math.abs(ratioB - ratioA) > 0.01) {
          return ratioB - ratioA;
        }
        return availB - availA;
      });

    for (const env of remaining) {
      if (selected.length >= limit) break;
      selected.push(env);
      selectedIds.add(env.id);
    }
  }

  return selected;
}

/**
 * Retourne la prochaine charge fixe non payée dont l'échéance tombe dans les `windowDays`
 * prochains jours (ou déjà en retard), sinon `null`.
 */
export function getNextUpcomingFixedCharge(
  fixedCharges: EnvelopeItem[],
  referenceDate: Date = new Date(),
  windowDays = 5
): UpcomingFixedChargeInfo | null {
  const startOfToday = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );

  let best: UpcomingFixedChargeInfo | null = null;

  for (const charge of fixedCharges) {
    if (charge.isPaid || !charge.date) continue;
    const parsed = new Date(charge.date);
    if (Number.isNaN(parsed.getTime())) continue;

    const dueUtc = Date.UTC(
      parsed.getUTCFullYear(),
      parsed.getUTCMonth(),
      parsed.getUTCDate()
    );
    const daysUntilDue = Math.round((dueUtc - startOfToday) / 86_400_000);

    if (daysUntilDue <= windowDays) {
      if (!best || daysUntilDue < best.daysUntilDue) {
        best = { envelope: charge, daysUntilDue };
      }
    }
  }

  return best;
}

```

---

## `frontend/src/utils/viewTransition.ts`

```ts
/**
 * Exécute une mise à jour d'état UI dans la View Transitions API lorsqu'elle est
 * supportée par le navigateur et que l'utilisateur n'a pas activé `prefers-reduced-motion`.
 * Repli synchrone transparent dans le cas contraire.
 */
export function runViewTransition(update: () => void): void {
  if (typeof document === 'undefined') {
    update();
    return;
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => unknown;
  };

  if (!prefersReducedMotion && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(() => {
      update();
    });
    return;
  }

  update();
}

```
