import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GettingStartedMiniBar } from '../features/analytics/GettingStartedMiniBar';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import type { BudgetPeriodSummary } from '../types/budget.types';
import type { GettingStartedChecklistResult } from '../utils/progressiveDisclosure';

const EMPTY_SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Étape 100 — Premier Lancement & Onboarding Actionnable', () => {
  it('affiche GettingStartedMiniBar et navigue vers la prochaine étape non complétée', () => {
    const onNavigate = vi.fn();
    const onDismiss = vi.fn();
    const checklist: GettingStartedChecklistResult = {
      completedCount: 1,
      totalCount: 4,
      isComplete: false,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: false, targetTab: 'depenses' },
        { id: 'envelopes', done: false, targetTab: 'enveloppes' },
        { id: 'zero_based', done: false, targetTab: 'budget' }
      ]
    };

    render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={onNavigate}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText(/Premiers pas 1\/4/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Ajouter une charge fixe/i));
    expect(onNavigate).toHaveBeenCalledWith('depenses');

    fireEvent.click(screen.getByRole('button', { name: /Masquer les premiers pas/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('ne rend rien dans GettingStartedMiniBar lorsque la checklist est complète', () => {
    const checklist: GettingStartedChecklistResult = {
      completedCount: 4,
      totalCount: 4,
      isComplete: true,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: true, targetTab: 'depenses' },
        { id: 'envelopes', done: true, targetTab: 'enveloppes' },
        { id: 'zero_based', done: true, targetTab: 'budget' }
      ]
    };

    const { container } = render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={vi.fn()}
        onDismiss={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('propose des chips 1-tap dans l’état vide de EnvelopesList', () => {
    const onAddEnvelope = vi.fn();
    const onAddEnvelopePreset = vi.fn();

    renderWithQuery(
      <EnvelopesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddEnvelope={onAddEnvelope}
        onAddEnvelopePreset={onAddEnvelopePreset}
        onSelectEnvelope={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Courses/i }));
    expect(onAddEnvelopePreset).toHaveBeenCalledWith({
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6'
    });
  });

  it('propose des chips 1-tap dans l’état vide de FixedChargesList', () => {
    const onAddFixedCharge = vi.fn();
    const onAddFixedChargePreset = vi.fn();

    renderWithQuery(
      <FixedChargesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddFixedCharge={onAddFixedCharge}
        onAddFixedChargePreset={onAddFixedChargePreset}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Loyer/i }));
    expect(onAddFixedChargePreset).toHaveBeenCalledWith({
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      isRecurring: true
    });
  });
});
