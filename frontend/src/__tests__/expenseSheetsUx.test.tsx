import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#22C55E',
    allocatedAmount: 400,
    spentOrPaidAmount: 100,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#F59E0B',
    allocatedAmount: 150,
    spentOrPaidAmount: 50,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 1
  }
];

describe('Étape 108 — Refonte UI/UX QuickAddExpenseSheet & AddExpenseSheet', () => {
  it('AddExpenseSheet : replie le pavé au focus du libellé, gère Aujourd’hui/Hier et affiche le montant sur le bouton sticky', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={sampleEnvelopes[0]}
        envelopes={sampleEnvelopes}
        onSubmit={onSubmit}
      />
    );

    // Pastille dynamique visible
    expect(screen.getByTestId('live-remaining-in-envelope')).toBeInTheDocument();

    // Saisie d'un montant via le pavé numérique (42)
    await user.click(screen.getByRole('button', { name: 'Chiffre 4' }));
    await user.click(screen.getByRole('button', { name: 'Chiffre 2' }));

    // Bouton sticky affiche le montant
    expect(screen.getByRole('button', { name: /Ajouter · 42,00\s*€/i })).toBeInTheDocument();

    // Focus sur le libellé replie automatiquement le pavé
    const labelInput = screen.getByLabelText(/Nom/i);
    await user.click(labelInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    // Déplier Options avancées pour accéder à la sélection 1-tap Hier
    await user.click(screen.getByRole('button', { name: /Options avancées/i }));
    const hierBtn = screen.getByRole('button', { name: 'Hier' });
    await user.click(hierBtn);
    expect(hierBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('QuickAddExpenseSheet : déplie la dictée au tap, replie le pavé au focus du libellé et affiche le montant sur le bouton sticky', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelopes={sampleEnvelopes}
        onSubmit={onSubmit}
      />
    );

    // Options avancées repliées par défaut, dépliables au tap
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisie d'un montant via le pavé (25) — rouvre le pavé si replié par Options avancées
    const keypadToggle = screen.getByRole('button', { name: /Clavier/i });
    if (keypadToggle.getAttribute('aria-expanded') === 'false') {
      await user.click(keypadToggle);
    }
    await user.click(screen.getByRole('button', { name: 'Chiffre 2' }));
    await user.click(screen.getByRole('button', { name: 'Chiffre 5' }));

    // Bouton sticky affiche le montant
    expect(screen.getByRole('button', { name: /25,00\s*€/i })).toBeInTheDocument();

    // Focus sur le libellé replie le pavé
    const labelInput = screen.getByLabelText(/Nom/i);
    await user.click(labelInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});
