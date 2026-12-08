import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContextualNudgeBanner } from '../features/analytics/ContextualNudgeBanner';
import { resolveDashboardLayout } from '../features/analytics/dashboardWidgets';
import { GettingStartedCard } from '../features/analytics/GettingStartedCard';
import { CreationFormModal } from '../features/budget/CreationFormModal';
import type { EnvelopeItem } from '../types/budget.types';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  loadProgressiveDisclosureState,
  PROGRESSIVE_DISCLOSURE_STORAGE_KEY,
  selectContextualNudge,
  selectTopBudgetBanner
} from '../utils/progressiveDisclosure';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 300,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    date: '2026-12-01',
    order: 0,
    ...overrides
  };
}

describe('Étape 98 — Dévoilement progressif (Progressive Disclosure)', () => {
  beforeEach(() => {
    window.localStorage.removeItem(PROGRESSIVE_DISCLOSURE_STORAGE_KEY);
  });

  it('calcule correctement la checklist Premiers pas (0/4 → 4/4)', () => {
    const empty = computeGettingStartedChecklist({
      envelopes: [],
      variableEnvelopes: [],
      summary: { plannedIncome: 0, remainingToAllocate: 0 }
    });
    expect(empty.completedCount).toBe(0);
    expect(empty.isComplete).toBe(false);

    const partial = computeGettingStartedChecklist({
      envelopes: [
        makeEnvelope({ id: 'inc-1', pillar: 'income', allocatedAmount: 2500 }),
        makeEnvelope({ id: 'fix-1', pillar: 'fixed_charge', allocatedAmount: 900 })
      ],
      variableEnvelopes: [makeEnvelope({ id: 'var-1' })],
      summary: { plannedIncome: 2500, remainingToAllocate: 1300 }
    });
    expect(partial.completedCount).toBe(2);
    expect(partial.isComplete).toBe(false);

    const full = computeGettingStartedChecklist({
      envelopes: [
        makeEnvelope({ id: 'inc-1', pillar: 'income', allocatedAmount: 2500 }),
        makeEnvelope({ id: 'fix-1', pillar: 'fixed_charge', allocatedAmount: 900 })
      ],
      variableEnvelopes: [
        makeEnvelope({ id: 'var-1', allocatedAmount: 800 }),
        makeEnvelope({ id: 'var-2', allocatedAmount: 800 })
      ],
      summary: { plannedIncome: 2500, remainingToAllocate: 0 }
    });
    expect(full.completedCount).toBe(4);
    expect(full.isComplete).toBe(true);
  });

  it('sélectionne au maximum 1 nudge par priorité et respecte les nudges ignorés', () => {
    expect(
      selectContextualNudge({
        trendsCount: 4,
        remainingDays: 1,
        isPeriodClosed: false,
        totalVariableSpent: 200,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBe('month_closing');

    expect(
      selectContextualNudge({
        trendsCount: 4,
        remainingDays: 1,
        isPeriodClosed: false,
        totalVariableSpent: 200,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: ['month_closing']
      })
    ).toBe('pilotage_preset');

    expect(
      selectContextualNudge({
        trendsCount: 1,
        remainingDays: 15,
        isPeriodClosed: false,
        totalVariableSpent: 50,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBe('quick_templates');

    expect(
      selectContextualNudge({
        trendsCount: 1,
        remainingDays: 15,
        isPeriodClosed: false,
        totalVariableSpent: 50,
        hasQuickTemplates: true,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBeNull();
  });

  it('persiste les dismissals dans localStorage', () => {
    dismissChecklist();
    dismissNudge('pilotage_preset');
    const state = loadProgressiveDisclosureState();
    expect(state.checklistDismissed).toBe(true);
    expect(state.dismissedNudges).toContain('pilotage_preset');
  });

  it('masque Calendrier et Patrimoine par défaut en mode Essentiel sans disposition personnalisée', () => {
    const essential = resolveDashboardLayout(undefined, 'essential');
    expect(essential.hiddenSubViews).toEqual(['calendrier', 'patrimoine']);

    const advanced = resolveDashboardLayout(undefined, 'advanced');
    expect(advanced.hiddenSubViews).toEqual([]);
  });

  it('affiche GettingStartedCard, redirige au clic et se masque sur X', () => {
    const onNavigate = vi.fn();
    const onDismiss = vi.fn();
    const checklist = computeGettingStartedChecklist({
      envelopes: [],
      variableEnvelopes: [],
      summary: { plannedIncome: 0, remainingToAllocate: 0 }
    });

    render(
      <GettingStartedCard
        checklist={checklist}
        onNavigateToTab={onNavigate}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText('Premiers pas')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Ajouter ton premier revenu'));
    expect(onNavigate).toHaveBeenCalledWith('revenus');

    fireEvent.click(screen.getByRole('button', { name: /Masquer les premiers pas/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('affiche ContextualNudgeBanner et déclenche CTA ou fermeture', () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();

    render(
      <ContextualNudgeBanner
        nudgeId="pilotage_preset"
        onAction={onAction}
        onDismiss={onDismiss}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Activer Pilotage/i }));
    expect(onAction).toHaveBeenCalledWith('pilotage_preset');

    fireEvent.click(screen.getByRole('button', { name: /Ignorer cette astuce/i }));
    expect(onDismiss).toHaveBeenCalledWith('pilotage_preset');
  });

  it('replie les Options avancées (rollover) par défaut en création dans CreationFormModal et les ouvre en édition si actives', () => {
    const { rerender } = render(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        onClose={vi.fn()}
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />
    );

    const toggleBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    rerender(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        initialItem={makeEnvelope({ rolloverEnabled: true, rolloverMode: 'both' })}
        onClose={vi.fn()}
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />
    );

    expect(screen.getByRole('button', { name: /Options avancées/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('arbitre un seul bandeau prioritaire (slot unique) dans selectTopBudgetBanner', () => {
    expect(
      selectTopBudgetBanner({
        isPeriodClosed: true,
        showGettingStarted: true,
        hasAnomalies: true,
        activeNudge: 'month_closing'
      })
    ).toBe('period_closed');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: true,
        hasAnomalies: true,
        activeNudge: 'pilotage_preset'
      })
    ).toBe('getting_started');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: true,
        activeNudge: 'pilotage_preset'
      })
    ).toBe('anomalies');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: false,
        activeNudge: 'quick_templates'
      })
    ).toBe('contextual_nudge');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: false,
        activeNudge: null
      })
    ).toBeNull();
  });
});
