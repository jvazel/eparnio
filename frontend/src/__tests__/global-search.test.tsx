import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import * as searchService from '../services/search.service';

describe('GlobalSearchModal', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('affiche les résultats groupés par mois et déclenche onSelectResult au clic', async () => {
    const searchSpy = vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      totalCount: 1,
      items: [
        {
          id: 'tx-1',
          kind: 'transaction',
          title: 'Achat Casque Audio',
          notes: 'Garantie 2 ans',
          amount: 129.9,
          date: '2026-07-14T12:00:00.000Z',
          periodId: 'p-1',
          month: 7,
          year: 2026,
          envelopeId: 'env-1',
          envelopeName: 'Loisirs',
          envelopeIcon: '🎧',
          envelopeColor: '#8B5CF6'
        }
      ]
    });

    const onSelectResult = vi.fn();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        onClose={onClose}
        onSelectResult={onSelectResult}
      />
    );

    const input = screen.getByLabelText('Rechercher un libellé, une note ou un montant');
    fireEvent.change(input, { target: { value: 'Garantie' } });

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledWith('budget-1', {
        q: 'Garantie',
        type: 'all',
        limit: 50
      });
    });

    expect(await screen.findByText('Juillet 2026')).toBeInTheDocument();
    expect(screen.getByText('Achat Casque Audio')).toBeInTheDocument();
    expect(screen.getByText('« Garantie 2 ans »')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Achat Casque Audio'));
    expect(onSelectResult).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Étape 112 — applique un raccourci 1-tap (> 50 €), retire la pilule, filtre par membre et trie par montant', async () => {
    const searchSpy = vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      totalCount: 2,
      items: [
        {
          id: 'tx-1',
          kind: 'transaction',
          title: 'Courses Bio',
          amount: 65,
          date: '2026-12-03T12:00:00.000Z',
          periodId: 'p-1',
          month: 12,
          year: 2026,
          envelopeId: 'env-1',
          envelopeName: 'Courses',
          envelopeIcon: '🛒',
          envelopeColor: '#3B82F6',
          memberId: 'u-1'
        },
        {
          id: 'tx-2',
          kind: 'transaction',
          title: 'Restaurant',
          amount: 120,
          date: '2026-12-01T12:00:00.000Z',
          periodId: 'p-1',
          month: 12,
          year: 2026,
          envelopeId: 'env-2',
          envelopeName: 'Sorties',
          envelopeIcon: '🍽️',
          envelopeColor: '#EC4899',
          memberId: 'u-2'
        }
      ],
      summary: {
        count: 2,
        totalAmount: 185,
        expensesTotal: 185,
        incomesTotal: 0
      }
    });

    render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        isSharedBudget
        members={[
          { userId: 'u-1', firstName: 'Johann', color: '#7C3AED' },
          { userId: 'u-2', firstName: 'Camille', color: '#EC4899' }
        ]}
        onClose={vi.fn()}
        onSelectResult={vi.fn()}
      />
    );

    // Raccourci 1-tap > 50 €
    fireEvent.click(screen.getByRole('button', { name: '> 50 €' }));

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledWith(
        'budget-1',
        expect.objectContaining({ minAmount: 50 })
      );
    });

    expect(await screen.findByText('Courses Bio')).toBeInTheDocument();
    expect(screen.getByText('Restaurant')).toBeInTheDocument();

    // Tri par Montant ↓ : Restaurant (120 €) avant Courses Bio (65 €)
    fireEvent.click(screen.getByRole('button', { name: 'Montant ↓' }));
    const orderedTitles = screen
      .getAllByText(/Courses Bio|Restaurant/)
      .map((el) => el.textContent);
    expect(orderedTitles).toEqual(['Restaurant', 'Courses Bio']);

    // Filtre par membre (Johann) : seul Courses Bio reste affiché
    fireEvent.click(screen.getByRole('button', { name: 'Johann' }));
    expect(screen.getByText('Courses Bio')).toBeInTheDocument();
    expect(screen.queryByText('Restaurant')).not.toBeInTheDocument();

    // Retirer la pilule ≥ 50 € via le bouton ×
    fireEvent.click(screen.getByRole('button', { name: /Retirer le montant minimum/i }));
    expect(screen.queryByText('≥ 50 €')).not.toBeInTheDocument();
  });
});
