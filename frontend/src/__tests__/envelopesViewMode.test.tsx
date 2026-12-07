import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ENVELOPES_VIEW_MODE_STORAGE_KEY,
  EnvelopesList
} from '../features/budget/EnvelopesList';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

const SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 3000,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 900,
  spentVariables: 470,
  plannedSavings: 500,
  remainingToAllocate: 600,
  remainingToLive: 1030
};

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 500,
    spentOrPaidAmount: 200,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#EC4899',
    allocatedAmount: 200,
    spentOrPaidAmount: 220,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 1
  },
  {
    id: 'env-3',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Loisirs',
    icon: '🎉',
    color: '#F59E0B',
    allocatedAmount: 200,
    spentOrPaidAmount: 50,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 2
  }
];

const FOUR_ENVELOPES: EnvelopeItem[] = [
  ...ENVELOPES,
  {
    id: 'env-4',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Santé',
    icon: '🩺',
    color: '#10B981',
    allocatedAmount: 100,
    spentOrPaidAmount: 10,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 3
  }
];

describe('Étapes 111 & 126 — EnvelopesList : Grille | Liste compacte & Tri à la demande', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('bascule entre Grille et Liste compacte et persiste le choix en localStorage', () => {
    const onCoverOverspend = vi.fn();
    render(
      <EnvelopesList
        items={ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onCoverOverspend={onCoverOverspend}
      />
    );

    const gridBtn = screen.getByRole('button', { name: /Vue grille/i });
    const listBtn = screen.getByRole('button', { name: /Vue liste compacte/i });
    expect(gridBtn).toHaveAttribute('aria-pressed', 'true');
    expect(listBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(listBtn);
    expect(listBtn).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(ENVELOPES_VIEW_MODE_STORAGE_KEY)).toBe('list');

    // En mode liste compacte, les pourcentages et le bouton Couvrir sont visibles
    expect(screen.getByText('40 %')).toBeInTheDocument();
    expect(screen.getByText('110 %')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Couvrir/i }));
    expect(onCoverOverspend).toHaveBeenCalledWith(ENVELOPES[1]);
  });

  it('masque le tri avec moins de 4 enveloppes et masque Grille/Liste avec 1 seule enveloppe', () => {
    const { rerender } = render(
      <EnvelopesList
        items={ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // 3 enveloppes : pas de bouton Trier ni de chips de tri
    expect(screen.queryByRole('button', { name: /Trier les enveloppes/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Restant$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vue grille/i })).toBeInTheDocument();

    // 1 seule enveloppe : pas de switch Grille/Liste non plus
    rerender(
      <EnvelopesList
        items={[ENVELOPES[0]]}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );
    expect(screen.queryByRole('button', { name: /Vue grille/i })).not.toBeInTheDocument();
  });

  it('affiche le bouton Trier dès 4 enveloppes, déplie les options au clic et trie correctement', () => {
    render(
      <EnvelopesList
        items={FOUR_ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // Par défaut : le bouton Trier est présent mais les chips sont repliés
    const sortToggleBtn = screen.getByRole('button', { name: /Trier les enveloppes/i });
    expect(sortToggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(sortToggleBtn).toHaveTextContent('Trier');
    expect(screen.queryByRole('button', { name: /^Restant$/i })).not.toBeInTheDocument();

    // Bascule en mode liste pour vérifier l'ordre des noms rendus
    fireEvent.click(screen.getByRole('button', { name: /Vue liste compacte/i }));

    // Dépliage du tri
    fireEvent.click(sortToggleBtn);
    expect(sortToggleBtn).toHaveAttribute('aria-expanded', 'true');

    // Tri par Restant croissant : Sorties (-20), Santé (90), Loisirs (150), Courses (300)
    fireEvent.click(screen.getByRole('button', { name: /^Restant$/i }));
    expect(sortToggleBtn).toHaveTextContent('Restant');
    const headingsAfterRemaining = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterRemaining).toEqual(['Sorties', 'Santé', 'Loisirs', 'Courses']);

    // Tri par % utilisé décroissant : Sorties (110%), Courses (40%), Loisirs (25%), Santé (10%)
    fireEvent.click(screen.getByRole('button', { name: /% utilisé/i }));
    expect(sortToggleBtn).toHaveTextContent('% utilisé');
    const headingsAfterPercent = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterPercent).toEqual(['Sorties', 'Courses', 'Loisirs', 'Santé']);

    // Tri par Budget décroissant : Courses (500) en tête
    fireEvent.click(screen.getByRole('button', { name: /^Budget$/i }));
    expect(sortToggleBtn).toHaveTextContent('Budget');
    const headingsAfterBudget = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterBudget[0]).toBe('Courses');
  });
});
