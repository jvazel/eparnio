import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('Étape 106 — Refonte UI/UX de l’ajout d’une dépense fixe', () => {
  it('active Récurrent par défaut avec switch pilule Mensuelle/Ponctuelle et bouton sticky avec montant', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="fixed_charge"
        currentRemainingToAllocate={850}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Mensuelle active par défaut
    const mensuelleBtn = screen.getByRole('button', { name: 'Mensuelle' });
    const ponctuelleBtn = screen.getByRole('button', { name: 'Ponctuelle' });
    expect(mensuelleBtn).toHaveAttribute('aria-pressed', 'true');
    expect(ponctuelleBtn).toHaveAttribute('aria-pressed', 'false');

    // Bouton Solder remplit exactement 850 € et affiche 0 € équilibré ✓
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    expect(screen.getByTestId('live-remaining-to-allocate')).toHaveTextContent('0 € équilibré ✓');

    // Bouton sticky affiche le montant
    const submitBtn = screen.getByRole('button', { name: /Ajouter · 850,00\s*€/i });
    expect(submitBtn).toBeInTheDocument();

    // Focus sur le champ Nom replie automatiquement le pavé numérique
    const nameInput = screen.getByLabelText(/Nom/i);
    await user.click(nameInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    await user.type(nameInput, 'Loyer');
    await user.click(submitBtn);

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 850,
        isRecurring: true
      })
    );
  });

  it('permet de déplier l’apparence [🏠], basculer en Ponctuelle et voir le badge ≈ X €/an sur Abonnement', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="fixed_charge"
        currentRemainingToAllocate={500}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Pastille icône/couleur déplie le sélecteur d'emoji + couleurs
    const iconBtn = screen.getByRole('button', { name: "Modifier l'icône et la couleur" });
    expect(iconBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(iconBtn);
    expect(iconBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisie d'un montant via Solder puis détection auto d'abonnement Netflix
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    await user.type(screen.getByLabelText(/Nom/i), 'Netflix');

    // Le bloc Plus d'options s'ouvre et affiche le badge ≈ €/an
    const annualBadge = await screen.findByTestId('subscription-annual-badge');
    expect(annualBadge).toHaveTextContent(/\/an/);

    // Bascule vers Ponctuelle
    await user.click(screen.getByRole('button', { name: 'Ponctuelle' }));
    expect(screen.getByRole('button', { name: 'Ponctuelle' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});
