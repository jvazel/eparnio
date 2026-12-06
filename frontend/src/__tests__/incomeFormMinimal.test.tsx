import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('CreationFormModal — Popin Revenu minimaliste (Étape 121)', () => {
  it('affiche les suggestions 1-tap, pré-remplit Salaire (mensuel), masque les options avancées par défaut et soumet', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <CreationFormModal
        isOpen
        onClose={onClose}
        pillar="income"
        currentRemainingToAllocate={0}
        onSubmit={onSubmit}
      />
    );

    // Suggestions 1-tap présentes
    const salaireChip = screen.getByRole('button', { name: /Salaire/i });
    expect(salaireChip).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Prime/i })).toBeInTheDocument();

    // Options avancées repliées par défaut
    const moreBtn = screen.getByRole('button', { name: /Plus d’options/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');

    // Clic sur le chip Salaire -> remplit le nom et active Mensuel
    fireEvent.click(salaireChip);
    expect(screen.getByRole('button', { name: 'Mensuel' })).toHaveAttribute('aria-pressed', 'true');

    // Déplier Plus d'options
    fireEvent.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisir un montant et soumettre
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('0'));
    fireEvent.click(screen.getByText('0'));

    fireEvent.click(screen.getByRole('button', { name: /ajouter/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          pillar: 'income',
          name: 'Salaire',
          allocatedAmount: 2500,
          isRecurring: true
        })
      );
    });
  });
});
