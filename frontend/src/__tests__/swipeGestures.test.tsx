import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import type { EnvelopeItem } from '../types/budget.types';

const sampleItem: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'fixed_charge',
  name: 'Loyer',
  icon: '🏠',
  color: '#38BDF8',
  allocatedAmount: 850,
  spentOrPaidAmount: 0,
  rolloverEnabled: false,
  rolloverMode: 'positive_only',
  rolloverAmount: 0,
  date: '2026-03-05T00:00:00.000Z',
  isRecurring: true,
  recurrenceFrequency: 'monthly',
  isPaid: false,
  order: 0,
  createdAt: '2026-03-01T00:00:00.000Z',
  updatedAt: '2026-03-01T00:00:00.000Z'
};

describe('Gestes tactiles natifs (Swipe — Étape 116)', () => {
  it('déclenche onTogglePaid sur CheckableListCard après un swipe droite >= 64px', () => {
    const onTogglePaid = vi.fn();
    const onEdit = vi.fn();

    const { container } = render(
      <CheckableListCard item={sampleItem} onEdit={onEdit} onTogglePaid={onTogglePaid} />
    );

    const swipeRoot = container.firstElementChild as HTMLElement;
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 20, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 100, clientY: 104 }] });
    fireEvent.touchEnd(swipeRoot);

    expect(onTogglePaid).toHaveBeenCalledTimes(1);
    expect(onTogglePaid).toHaveBeenCalledWith(sampleItem);
    expect(onEdit).not.toHaveBeenCalled();
  });

  it('ignore un swipe vertical ou trop court sur CheckableListCard', () => {
    const onTogglePaid = vi.fn();
    const { container } = render(
      <CheckableListCard item={sampleItem} onEdit={vi.fn()} onTogglePaid={onTogglePaid} />
    );

    const swipeRoot = container.firstElementChild as HTMLElement;
    // Scroll vertical
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 50, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 60, clientY: 200 }] });
    fireEvent.touchEnd(swipeRoot);
    expect(onTogglePaid).not.toHaveBeenCalled();

    // Swipe horizontal trop court (< 64px)
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 50, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 85, clientY: 102 }] });
    fireEvent.touchEnd(swipeRoot);
    expect(onTogglePaid).not.toHaveBeenCalled();
  });

  it('navigue vers le mois précédent (swipe droite) et suivant (swipe gauche) sur PeriodSelector', () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();

    render(
      <PeriodSelector
        label="Mars 2026"
        onPrevious={onPrevious}
        onNext={onNext}
      />
    );

    const pill = screen.getByText('Mars 2026').closest('div') as HTMLElement;

    // Swipe vers la droite -> mois précédent
    fireEvent.touchStart(pill, { touches: [{ clientX: 40, clientY: 50 }] });
    fireEvent.touchMove(pill, { touches: [{ clientX: 110, clientY: 52 }] });
    fireEvent.touchEnd(pill);
    expect(onPrevious).toHaveBeenCalledTimes(1);

    // Swipe vers la gauche -> mois suivant
    fireEvent.touchStart(pill, { touches: [{ clientX: 140, clientY: 50 }] });
    fireEvent.touchMove(pill, { touches: [{ clientX: 60, clientY: 52 }] });
    fireEvent.touchEnd(pill);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
