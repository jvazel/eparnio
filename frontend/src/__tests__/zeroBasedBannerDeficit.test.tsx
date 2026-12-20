import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import type { EnvelopeItem } from '../types/budget.types';

function makeEnvelope(overrides: Partial<EnvelopeItem> & { id: string; name: string }): EnvelopeItem {
  return {
    icon: '🛒',
    color: '#7C3AED',
    pillar: 'variable_envelope',
    allocatedAmount: 0,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    sortOrder: 0,
    rolloverMode: 'disabled',
    rolloverAmount: 0,
    ...overrides
  } as EnvelopeItem;
}

describe('ZeroBasedBanner — réduction en cas de restant à répartir négatif', () => {
  it('déplie les enveloppes triées par marge disponible et réduit en 1 tap', async () => {
    const user = userEvent.setup();
    const onAutoBalanceToEnvelope = vi.fn().mockResolvedValue(undefined);

    const envCourses = makeEnvelope({
      id: 'env-courses',
      name: 'Courses',
      icon: '🛒',
      allocatedAmount: 400,
      spentOrPaidAmount: 100
    });
    const envLoisirs = makeEnvelope({
      id: 'env-loisirs',
      name: 'Loisirs',
      icon: '🎉',
      allocatedAmount: 150,
      spentOrPaidAmount: 70
    });
    const envPlein = makeEnvelope({
      id: 'env-plein',
      name: 'Transport',
      icon: '🚇',
      allocatedAmount: 80,
      spentOrPaidAmount: 80
    });

    render(
      <ZeroBasedBanner
        remainingToAllocate={-120}
        plannedIncome={2000}
        variableEnvelopes={[envLoisirs, envPlein, envCourses]}
        onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
      />
    );

    const toggle = screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i });
    await user.click(toggle);

    // Transport n'a aucune marge disponible et ne doit pas apparaître
    expect(screen.queryByRole('button', { name: /Transport/i })).not.toBeInTheDocument();

    const coursesBtn = screen.getByRole('button', { name: /Courses/i });
    const loisirsBtn = screen.getByRole('button', { name: /Loisirs/i });

    // Courses (marge 300 €) doit apparaître avant Loisirs (marge 80 €)
    expect(coursesBtn.compareDocumentPosition(loisirsBtn) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    // Loisirs plafonné à 70 € dépensés → laisse -40,00 €
    expect(loisirsBtn.textContent).toContain('Reste −40,00');

    // Clic sur Courses → réduction de -120 € + message de confirmation
    await user.click(coursesBtn);
    await waitFor(() => {
      expect(onAutoBalanceToEnvelope).toHaveBeenCalledWith(envCourses, -120);
    });
    expect(
      screen.getByText(/Courses réduit de 120,00\s€ \(nouveau budget : 280,00\s€\)\./i)
    ).toBeInTheDocument();
  });

  it('affiche un message explicite quand aucune enveloppe n’a de marge disponible', async () => {
    const user = userEvent.setup();
    const envPlein = makeEnvelope({
      id: 'env-plein',
      name: 'Courses',
      allocatedAmount: 200,
      spentOrPaidAmount: 200
    });

    render(
      <ZeroBasedBanner
        remainingToAllocate={-50}
        plannedIncome={1000}
        variableEnvelopes={[envPlein]}
        onAutoBalanceToEnvelope={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i }));
    expect(
      screen.getByText(/Toutes les enveloppes variables ont déjà atteint leur montant dépensé/i)
    ).toBeInTheDocument();
  });
});
