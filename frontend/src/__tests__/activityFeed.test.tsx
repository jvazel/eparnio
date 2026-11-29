import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import {
  ActivityFeedSheet,
  formatRelativeTimeFr
} from '../features/shared-budget/ActivityFeedSheet';
import type { BudgetActivityItem } from '../services/activity.service';

describe('Fil d’activité récente en Budget Commun — Étape 80', () => {
  it('formate correctement les horodatages relatifs en français', () => {
    const now = new Date('2026-11-29T15:00:00.000Z');
    expect(formatRelativeTimeFr('2026-11-29T14:59:40.000Z', now)).toBe('À l’instant');
    expect(formatRelativeTimeFr('2026-11-29T14:48:00.000Z', now)).toBe('il y a 12 min');
    expect(formatRelativeTimeFr('2026-11-29T13:00:00.000Z', now)).toBe('il y a 2 h');
    expect(formatRelativeTimeFr('2026-11-28T13:00:00.000Z', now)).toBe('Hier');
  });

  it('affiche les activités groupées et le bouton Charger plus', () => {
    const now = new Date();
    const items: BudgetActivityItem[] = [
      {
        id: 'act-1',
        budgetId: 'b-1',
        actorUserId: 'u-2',
        actorName: 'Marie',
        actionType: 'transaction_added',
        summary: 'a ajouté 38,50 € dans Courses',
        createdAt: now.toISOString()
      }
    ];
    const onLoadMore = vi.fn();

    render(
      <ActivityFeedSheet
        isOpen
        onClose={vi.fn()}
        items={items}
        hasMore
        onLoadMore={onLoadMore}
      />
    );

    expect(screen.getByText('Activité du budget commun')).toBeInTheDocument();
    expect(screen.getByText('Aujourd’hui')).toBeInTheDocument();
    expect(screen.getByText('Marie')).toBeInTheDocument();
    expect(screen.getByText(/a ajouté 38,50 € dans Courses/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Charger plus' }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('affiche l’état vide bienveillant quand aucune activité n’est présente', () => {
    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={[]} />);
    expect(screen.getByText('Aucune activité récente sur ce budget commun')).toBeInTheDocument();
  });

  it('affiche la cloche et la pastille non-lue dans TopHeader uniquement quand activée', () => {
    const onActivityClick = vi.fn();
    render(
      <TopHeader
        firstName="Alex"
        onActivityClick={onActivityClick}
        hasUnreadActivity
      />
    );

    expect(screen.getByLabelText('Nouvelle activité non lue')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Activité du budget commun' }));
    expect(onActivityClick).toHaveBeenCalledTimes(1);
  });
});
