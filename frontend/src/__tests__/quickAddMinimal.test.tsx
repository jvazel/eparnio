import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { QuickAddExpenseSheet } from '../features/transactions/QuickAddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    date: '2026-12-01',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 400,
    spentOrPaidAmount: 120,
    isRecurring: false,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    date: '2026-12-01',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#EC4899',
    allocatedAmount: 150,
    spentOrPaidAmount: 40,
    isRecurring: false,
    isPaid: false,
    order: 1
  }
];

describe('AddExpenseSheet unifié — Vue minimaliste & Options avancées (Étape 123)', () => {
  it('affiche uniquement Montant, chips enveloppes, Libellé, Valider et Options avancées repliées par défaut', () => {
    render(
      <QuickAddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        onSplitSubmit={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    // Enveloppes en chips horizontaux (role=radio)
    const coursesChip = screen.getByRole('radio', { name: /Courses/i });
    const sortiesChip = screen.getByRole('radio', { name: /Sorties/i });
    expect(coursesChip).toHaveAttribute('aria-checked', 'true');
    expect(sortiesChip).toHaveAttribute('aria-checked', 'false');

    // Accordéon Options avancées fermé par défaut
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');

    // Panneaux avancés masqués par défaut
    expect(screen.queryByText(/Aujourd’hui/i)).not.toBeInTheDocument();
  });

  it('déplie Options avancées à la demande et permet la soumission après sélection d’un chip', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <QuickAddExpenseSheet
        isOpen
        onClose={onClose}
        envelopes={ENVELOPES}
        onSplitSubmit={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Déplier Options avancées (Date, Split, OCR, Voix, Notes & Tags)
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    fireEvent.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /Répartir sur plusieurs enveloppes/i })).toBeInTheDocument();

    // Sélectionner l'enveloppe Sorties via chip, saisir montant et libellé, puis soumettre
    fireEvent.click(screen.getByRole('radio', { name: /Sorties/i }));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('5'));
    fireEvent.change(screen.getByLabelText(/Nom/i), { target: { value: 'Bistro' } });

    fireEvent.click(screen.getByRole('button', { name: /Ajouter/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          envelopeId: 'env-2',
          amount: 25,
          label: 'Bistro'
        })
      );
    });
  });
});
