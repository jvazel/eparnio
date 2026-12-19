import type {
  BudgetViewMode,
  DashboardLayout,
  DashboardSubViewId,
  DashboardWidgetId
} from '../../types/budget.types';

export type DashboardPresetId = 'essential' | 'pilotage' | 'complete';

export type DashboardSectionId = 'essential' | 'health' | 'trends' | 'tools';

export interface DashboardWidgetDefinition {
  id: DashboardWidgetId;
  label: string;
  description: string;
  category: 'essential' | 'pilotage' | 'advanced';
  section: DashboardSectionId;
  requiresSharedBudget?: boolean;
  defaultVisibleInEssential: boolean;
  hiddenFromConfig?: boolean;
}

export const DASHBOARD_SECTION_ORDER: readonly DashboardSectionId[] = [
  'essential',
  'health',
  'trends',
  'tools'
] as const;

export const DASHBOARD_WIDGET_REGISTRY: readonly DashboardWidgetDefinition[] = [
  {
    id: 'cash_flow',
    label: 'Entrées et sorties',
    description: 'Synthèse Revenus, Fixes, Variables, Épargne et Restant',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'daily_budget',
    label: 'Budget quotidien',
    description: 'Jours restants et montant disponible par jour',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'zero_based_banner',
    label: 'Équilibre Base Zéro',
    description: 'Reste à attribuer et assistant d’équilibrage 1 tap',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'allocation_donut',
    label: 'Répartition 50/30/20',
    description: 'Part des dépenses par rapport aux revenus et cibles',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'serenity_score',
    label: 'Indice de Sérénité',
    description: 'Score budgétaire 0–100 et conseils bienveillants',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'envelope_breakdown',
    label: 'Détails des enveloppes',
    description: 'Répartition du budget consommé par enveloppe',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'envelope_recalibration',
    label: 'Recalibrage intelligent',
    description: 'Suggestions d’ajustement basées sur les 3 derniers mois',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'envelopes_at_risk',
    label: 'Enveloppes sous tension',
    description: 'Alertes sur les enveloppes proches du plafond',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'pace_projection',
    label: 'Projection fin de mois',
    description: 'Rythme de dépense (burn rate) et atterrissage estimé',
    category: 'pilotage',
    section: 'trends',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'trends',
    label: 'Tendances multi-mois',
    description: 'Évolution des flux sur les derniers mois',
    category: 'pilotage',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'anomalies',
    label: 'Dépenses atypiques',
    description: 'Détection préventive des écarts inhabituels',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'tags',
    label: 'Suivi par tags',
    description: 'Croisement multi-enveloppes par étiquettes #',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'member_breakdown',
    label: 'Bilan par membre',
    description: 'Apports et dépenses de chacun en budget commun',
    category: 'essential',
    section: 'essential',
    requiresSharedBudget: true,
    defaultVisibleInEssential: true
  },
  {
    id: 'shared_activity',
    label: 'Activité partagée',
    description: 'Dernières actions du foyer en budget commun',
    category: 'essential',
    section: 'essential',
    requiresSharedBudget: true,
    defaultVisibleInEssential: true
  },
  {
    id: 'weekly_digest',
    label: 'Point du dimanche',
    description: 'Bilan hebdomadaire bienveillant',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'habit_milestones',
    label: 'Jalons de régularité',
    description: 'Suivi de vos habitudes de saisie',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'checking_account',
    label: 'Solde du compte courant',
    description: 'Réconciliation manuelle avec votre compte',
    category: 'advanced',
    section: 'essential',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'reimbursements',
    label: 'Remboursements en attente',
    description: 'Suivi des dépenses avancées et recrédit d’enveloppe en 1 tap',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'export_actions',
    label: 'Export & sauvegarde',
    description: 'Export CSV, PDF et sauvegarde JSON',
    category: 'advanced',
    section: 'tools',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  }
] as const;

export const WIDGET_SECTION_MAP: Record<DashboardWidgetId, DashboardSectionId> =
  DASHBOARD_WIDGET_REGISTRY.reduce(
    (acc, widget) => {
      acc[widget.id] = widget.section;
      return acc;
    },
    {} as Record<DashboardWidgetId, DashboardSectionId>
  );

export const ALL_DASHBOARD_WIDGET_IDS: readonly DashboardWidgetId[] =
  DASHBOARD_WIDGET_REGISTRY.map((item) => item.id);

export const DASHBOARD_SUB_VIEWS: readonly { id: DashboardSubViewId; label: string }[] = [
  { id: 'calendrier', label: 'Calendrier' }
] as const;

const ESSENTIAL_VISIBLE_IDS: readonly DashboardWidgetId[] = [
  'cash_flow',
  'daily_budget',
  'zero_based_banner',
  'member_breakdown',
  'shared_activity'
];

const PILOTAGE_VISIBLE_IDS: readonly DashboardWidgetId[] = [
  ...ESSENTIAL_VISIBLE_IDS,
  'allocation_donut',
  'serenity_score',
  'envelope_breakdown',
  'envelope_recalibration',
  'trends',
  'anomalies',
  'reimbursements'
];

export const DASHBOARD_PRESETS: Record<
  DashboardPresetId,
  { label: string; description: string; layout: Required<DashboardLayout> }
> = {
  essential: {
    label: 'Essentiel',
    description: 'Les 3 cartes clés pour piloter votre mois',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: ALL_DASHBOARD_WIDGET_IDS.filter((id) => !ESSENTIAL_VISIBLE_IDS.includes(id)),
      hiddenSubViews: ['calendrier', 'patrimoine']
    }
  },
  pilotage: {
    label: 'Pilotage',
    description: 'Essentiel + Enveloppes, Recalibrage & Tendances',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: ALL_DASHBOARD_WIDGET_IDS.filter((id) => !PILOTAGE_VISIBLE_IDS.includes(id)),
      hiddenSubViews: []
    }
  },
  complete: {
    label: 'Complet',
    description: 'Toutes les cartes d’analyse activées',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: [],
      hiddenSubViews: []
    }
  }
};

export interface ResolvedDashboardLayout {
  order: DashboardWidgetId[];
  hiddenSet: Set<DashboardWidgetId>;
  visibleOrder: DashboardWidgetId[];
  hiddenSubViews: DashboardSubViewId[];
  isCustom: boolean;
}

/**
 * Résout l'ordre et la visibilité effective des widgets du dashboard Budget,
 * en garantissant la rétrocompatibilité avec `budgetViewMode` et l'intégration
 * automatique de tout nouveau widget ajouté au registre.
 */
export function resolveDashboardLayout(
  dashboardLayout: DashboardLayout | undefined,
  budgetViewMode: BudgetViewMode = 'essential'
): ResolvedDashboardLayout {
  const validSet = new Set<DashboardWidgetId>(ALL_DASHBOARD_WIDGET_IDS);
  const isCustom = Boolean(
    dashboardLayout &&
      (dashboardLayout.order !== undefined ||
        dashboardLayout.hidden !== undefined ||
        dashboardLayout.hiddenSubViews !== undefined)
  );

  const basePreset =
    budgetViewMode === 'advanced' ? DASHBOARD_PRESETS.pilotage.layout : DASHBOARD_PRESETS.essential.layout;

  const rawOrder = dashboardLayout?.order ?? basePreset.order;
  const dedupedOrder: DashboardWidgetId[] = [];
  const seen = new Set<DashboardWidgetId>();

  for (const id of rawOrder) {
    if (validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      dedupedOrder.push(id);
    }
  }

  for (const id of ALL_DASHBOARD_WIDGET_IDS) {
    if (!seen.has(id)) {
      seen.add(id);
      dedupedOrder.push(id);
    }
  }

  const rawHidden = dashboardLayout?.hidden ?? basePreset.hidden;
  const hiddenSet = new Set<DashboardWidgetId>(rawHidden.filter((id) => validSet.has(id)));
  const visibleOrder = dedupedOrder.filter((id) => !hiddenSet.has(id));
  const hiddenSubViews = Array.from(
    new Set(dashboardLayout?.hiddenSubViews ?? basePreset.hiddenSubViews)
  );

  return {
    order: dedupedOrder,
    hiddenSet,
    visibleOrder,
    hiddenSubViews,
    isCustom
  };
}

export function isDashboardWidgetVisible(
  widgetId: DashboardWidgetId,
  dashboardLayout: DashboardLayout | undefined,
  budgetViewMode: BudgetViewMode = 'essential'
): boolean {
  const resolved = resolveDashboardLayout(dashboardLayout, budgetViewMode);
  return !resolved.hiddenSet.has(widgetId);
}
