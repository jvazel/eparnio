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

describe('Étape 111 — EnvelopesList : Grille | Liste compacte & Tri rapide', () => {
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

  it('trie les enveloppes par Restant, % utilisé et Budget dans les 2 modes', () => {
    render(
      <EnvelopesList
        items={ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // Bascule en mode liste pour vérifier l'ordre des noms rendus
    fireEvent.click(screen.getByRole('button', { name: /Vue liste compacte/i }));

    // Tri par Restant croissant : Sorties (-20) puis Loisirs (150) puis Courses (300)
    fireEvent.click(screen.getByRole('button', { name: /^Restant$/i }));
    const headingsAfterRemaining = screen
      .getAllByText(/Courses|Sorties|Loisirs/)
      .map((el) => el.textContent);
    expect(headingsAfterRemaining).toEqual(['Sorties', 'Loisirs', 'Courses']);

    // Tri par % utilisé décroissant : Sorties (110%) puis Courses (40%) puis Loisirs (25%)
    fireEvent.click(screen.getByRole('button', { name: /% utilisé/i }));
    const headingsAfterPercent = screen
      .getAllByText(/Courses|Sorties|Loisirs/)
      .map((el) => el.textContent);
    expect(headingsAfterPercent).toEqual(['Sorties', 'Courses', 'Loisirs']);

    // Tri par Budget décroissant : Courses (500) en tête
    fireEvent.click(screen.getByRole('button', { name: /^Budget$/i }));
    const headingsAfterBudget = screen
      .getAllByText(/Courses|Sorties|Loisirs/)
      .map((el) => el.textContent);
    expect(headingsAfterBudget[0]).toBe('Courses');
  });
});
