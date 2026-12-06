import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PastelEnvelopeCard } from '../components/ui/PastelEnvelopeCard';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPE: EnvelopeItem = {
  id: 'env-courses',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#16A34A',
  allocatedAmount: 400,
  spentOrPaidAmount: 120,
  date: '2026-12-01',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('PastelEnvelopeCard — Saisie directe 1-tap & appui long (Étape 122)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('ouvre le détail au clic normal et la saisie rapide au clic sur le bouton + sans ouvrir le détail', () => {
    const onSelect = vi.fn();
    const onQuickAddExpense = vi.fn();

    render(
      <PastelEnvelopeCard
        envelope={ENVELOPE}
        onSelect={onSelect}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const plusBtn = screen.getByRole('button', { name: 'Ajouter une dépense dans Courses' });
    fireEvent.click(plusBtn);

    expect(onQuickAddExpense).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(ENVELOPE);
    expect(onSelect).not.toHaveBeenCalled();

    const cardBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    fireEvent.click(cardBtn);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(ENVELOPE);
  });

  it('déclenche onQuickAddExpense sur appui long (>= 450ms) sans ouvrir le détail', () => {
    vi.useFakeTimers();
    const onSelect = vi.fn();
    const onQuickAddExpense = vi.fn();

    render(
      <PastelEnvelopeCard
        envelope={ENVELOPE}
        onSelect={onSelect}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const cardBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    fireEvent.touchStart(cardBtn, { touches: [{ clientX: 50, clientY: 50 }] });

    act(() => {
      vi.advanceTimersByTime(460);
    });

    fireEvent.touchEnd(cardBtn);
    fireEvent.click(cardBtn);

    expect(onQuickAddExpense).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(ENVELOPE);
    expect(onSelect).not.toHaveBeenCalled();
  });
});
