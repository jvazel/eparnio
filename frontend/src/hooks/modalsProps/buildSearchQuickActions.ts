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
