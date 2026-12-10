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
