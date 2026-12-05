import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  EmptyStateIllustration,
  type EmptyStateVariant
} from '../components/ui/EmptyStateIllustration';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { IncomeList } from '../features/budget/IncomeList';
import { SavingsGoalsList } from '../features/savings/SavingsGoalsList';
import type { BudgetPeriodSummary } from '../types/budget.types';

const emptySummary: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

describe('Étape 104 — États vides illustrés (EmptyStateIllustration)', () => {
  it('rend les 5 variantes SVG pastel avec aria-hidden="true"', () => {
    const variants: EmptyStateVariant[] = [
      'revenues',
      'fixed_charges',
      'envelopes',
      'savings',
      'trends'
    ];

    for (const variant of variants) {
      const { unmount } = render(<EmptyStateIllustration variant={variant} />);
      const svg = screen.getByTestId(`empty-illustration-${variant}`);
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      unmount();
    }
  });

  it('affiche l’illustration dans les états vides de Revenus, Dépenses fixes, Enveloppes et Épargne', () => {
    const noop = vi.fn();

    const { unmount: unmountIncome } = render(
      <IncomeList
        items={[]}
        summary={emptySummary}
        onAddIncome={noop}
        onEditIncome={noop}
        onTogglePaid={noop}
        onReorder={noop}
        onDeleteIncome={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-revenues')).toBeInTheDocument();
    unmountIncome();

    const { unmount: unmountFixed } = render(
      <FixedChargesList
        items={[]}
        summary={emptySummary}
        onAddFixedCharge={noop}
        onEditFixedCharge={noop}
        onTogglePaid={noop}
        onReorder={noop}
        onDeleteFixedCharge={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-fixed_charges')).toBeInTheDocument();
    unmountFixed();

    const { unmount: unmountEnvelopes } = render(
      <EnvelopesList
        items={[]}
        summary={emptySummary}
        onAddEnvelope={noop}
        onSelectEnvelope={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-envelopes')).toBeInTheDocument();
    unmountEnvelopes();

    render(
      <QueryClientProvider client={new QueryClient()}>
        <SavingsGoalsList
          goals={[]}
          savingsEnvelopes={[]}
          summary={emptySummary}
          onAddGoal={noop}
          onEditGoal={noop}
          onDeleteGoal={noop}
          onAddContribution={noop}
          onEditContribution={noop}
          onDeleteContribution={noop}
        />
      </QueryClientProvider>
    );
    expect(screen.getByTestId('empty-illustration-savings')).toBeInTheDocument();
  });
});
