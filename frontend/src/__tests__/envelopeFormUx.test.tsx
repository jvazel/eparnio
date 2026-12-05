import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('Étape 109 — Refonte UI/UX de la création d’une enveloppe variable', () => {
  it('affiche l’aperçu pastel temps réel, pré-remplit via chip 1-tap, déplie l’apparence et affiche le repère hebdomadaire', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={300}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Aperçu pastel temps réel présent
    const preview = screen.getByTestId('envelope-live-preview');
    expect(preview).toBeInTheDocument();

    // Tap sur le chip 1-tap Courses
    await user.click(screen.getByRole('button', { name: /Courses/i }));
    expect(preview).toHaveTextContent('Courses');

    // Remplissage du montant via Solder -> affiche le repère hebdomadaire ≈ X €/sem
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    const weeklyHint = screen.getByTestId('envelope-weekly-hint');
    expect(weeklyHint).toHaveTextContent(/\/sem/);

    // Pastille icône/couleur déplie le sélecteur d'emoji + couleurs
    const iconBtn = screen.getByRole('button', { name: "Modifier l'icône et la couleur" });
    expect(iconBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(iconBtn);
    expect(iconBtn).toHaveAttribute('aria-expanded', 'true');

    // Validation via le bouton sticky avec montant
    await user.click(screen.getByRole('button', { name: /Ajouter · 300,00\s*€/i }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        allocatedAmount: 300
      })
    );
  });
});
