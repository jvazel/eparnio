import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeSavingsTransferSheet } from '../features/budget/EnvelopeSavingsTransferSheet';
import type { EnvelopeItem, SavingsGoalItem } from '../types/budget.types';

const mockEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    name: 'Courses',
    pillar: 'variable_envelope',
    allocatedAmount: 400,
    spentOrPaidAmount: 300,
    icon: '🛒',
    color: '#3B82F6',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  }
];

const mockGoals: SavingsGoalItem[] = [
  {
    id: 'goal-1',
    budgetId: 'b-1',
    name: 'Fonds d’urgence',
    targetAmount: 2000,
    initialAmount: 500,
    currentAmount: 500,
    icon: '🛡️',
    color: '#10B981',
    withdrawals: [],
    order: 0
  }
];

describe('Étape 162 — EnvelopeSavingsTransferSheet', () => {
  it('pré-remplit le surplus disponible, applique la puce 50 % et soumet le transfert Enveloppe → Épargne', async () => {
    const onSubmit = vi.fn();

    render(
      <EnvelopeSavingsTransferSheet
        isOpen
        onClose={vi.fn()}
        envelopes={mockEnvelopes}
        goals={mockGoals}
        initialDirection="envelope_to_savings"
        initialEnvelopeId="env-1"
        onSubmit={onSubmit}
      />
    );

    const amountInput = screen.getByLabelText(/Montant à transférer/i) as HTMLInputElement;
    expect(amountInput.value).toBe('100');

    fireEvent.click(screen.getByRole('button', { name: '50 %' }));
    expect(amountInput.value).toBe('50');

    expect(screen.getByText(/Base Zéro préservée/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Transférer$/i }));
    expect(onSubmit).toHaveBeenCalledWith({
      direction: 'envelope_to_savings',
      envelopeId: 'env-1',
      goalId: 'goal-1',
      amount: 50
    });
  });

  it('permet de basculer en sens Épargne → Enveloppe et de transférer depuis un objectif', () => {
    const onSubmit = vi.fn();

    render(
      <EnvelopeSavingsTransferSheet
        isOpen
        onClose={vi.fn()}
        envelopes={mockEnvelopes}
        goals={mockGoals}
        initialDirection="envelope_to_savings"
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: /Épargne → Enveloppe/i }));
    const amountInput = screen.getByLabelText(/Montant à transférer/i);
    fireEvent.change(amountInput, { target: { value: '120' } });

    fireEvent.click(screen.getByRole('button', { name: /^Transférer$/i }));
    expect(onSubmit).toHaveBeenCalledWith({
      direction: 'savings_to_envelope',
      envelopeId: 'env-1',
      goalId: 'goal-1',
      amount: 120
    });
  });
});
