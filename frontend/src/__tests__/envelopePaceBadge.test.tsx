import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeDetailPage } from '../features/transactions/EnvelopeDetailPage';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPE: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#7C3AED',
  allocatedAmount: 400,
  spentOrPaidAmount: 142,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: 0
};

function renderPage(paceComparison: Parameters<typeof EnvelopeDetailPage>[0]['paceComparison']) {
  return render(
    <EnvelopeDetailPage
      envelope={ENVELOPE}
      allEnvelopes={[ENVELOPE]}
      transactions={[]}
      paceComparison={paceComparison}
      members={[]}
      currentUserId="user-1"
      isSharedBudget={false}
      onBack={vi.fn()}
      onAddExpense={vi.fn()}
      onEditExpense={vi.fn()}
      onDeleteExpense={vi.fn()}
      onEditEnvelope={vi.fn()}
      onRebalanceEnvelope={vi.fn()}
      onDeleteEnvelope={vi.fn()}
    />
  );
}

describe('EnvelopeDetailPage — repère discret vs mois dernier', () => {
  it('affiche la pilule verte quand on dépense moins que le mois dernier à J+11', () => {
    renderPage({
      status: 'ok',
      hasComparison: true,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 142,
      previousSpent: 160,
      delta: -18
    });

    const badge = screen.getByTestId('envelope-pace-badge');
    expect(badge).toHaveTextContent(/18,00/);
    expect(badge).toHaveTextContent(/vs mois dernier à J\+11/);
    expect(badge.className).toContain('emerald');
  });

  it('affiche la pilule ambre quand on dépense plus vite que le mois dernier', () => {
    renderPage({
      status: 'ok',
      hasComparison: true,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 184.5,
      previousSpent: 160,
      delta: 24.5
    });

    const badge = screen.getByTestId('envelope-pace-badge');
    expect(badge).toHaveTextContent(/\+24,50/);
    expect(badge.className).toContain('amber');
  });

  it('n’affiche aucune pilule si hasComparison est false', () => {
    renderPage({
      status: 'ok',
      hasComparison: false,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 0,
      previousSpent: 0,
      delta: 0
    });

    expect(screen.queryByTestId('envelope-pace-badge')).not.toBeInTheDocument();
  });
});
