import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ActivityFeedSheet } from '../features/shared-budget/ActivityFeedSheet';
import type { BudgetActivityItem } from '../services/activity.service';

function makeItem(
  id: string,
  actionType: BudgetActivityItem['actionType'],
  daysAgo: number,
  summary: string
): BudgetActivityItem {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    id,
    budgetId: 'b-1',
    actorUserId: 'u-1',
    actorName: 'Johann',
    actionType,
    summary,
    createdAt: date.toISOString()
  };
}

describe('Étape 110 — ActivityFeedSheet (filtres & anti-surcharge)', () => {
  it('filtre par catégorie (Dépenses / Enveloppes / Épargne) et replie les anciennes activités au-delà de 10 entrées', async () => {
    const user = userEvent.setup();
    const items: BudgetActivityItem[] = [
      makeItem('1', 'transaction_added', 0, 'a ajouté Carrefour (45,00 €)'),
      makeItem('2', 'envelope_paid_toggled', 0, 'a pointé Loyer (850,00 €)'),
      makeItem('3', 'goal_contributed', 0, 'a versé Vacances (100,00 €)'),
      ...Array.from({ length: 9 }, (_, i) =>
        makeItem(`old-${i}`, 'transaction_added', 10, `ancienne dépense ${i}`)
      )
    ];

    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={items} />);

    // Plus de 10 entrées -> les 9 anciennes sont repliées par défaut
    expect(screen.getByText(/a ajouté Carrefour/)).toBeInTheDocument();
    expect(screen.queryByText(/ancienne dépense 0/)).not.toBeInTheDocument();

    const expandBtn = screen.getByRole('button', { name: /Afficher 9 activités plus anciennes/i });
    await user.click(expandBtn);
    expect(screen.getByText(/ancienne dépense 0/)).toBeInTheDocument();

    // Filtrage sur Enveloppes
    await user.click(screen.getByRole('button', { name: 'Enveloppes' }));
    expect(screen.getByText(/a pointé Loyer/)).toBeInTheDocument();
    expect(screen.queryByText(/a ajouté Carrefour/)).not.toBeInTheDocument();
  });
});
