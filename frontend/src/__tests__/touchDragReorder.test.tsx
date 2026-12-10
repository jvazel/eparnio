import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { reorderIds, useTouchDragReorder } from '../hooks/useTouchDragReorder';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 800,
  plannedSavings: 700,
  spentVariables: 250,
  remainingToAllocate: 0,
  remainingToLive: 550
};

const mockEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Courses',
    pillar: 'variable_envelope',
    allocatedAmount: 400,
    spentOrPaidAmount: 120,
    icon: '🛒',
    color: '#3B82F6',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Restaurants',
    pillar: 'variable_envelope',
    allocatedAmount: 200,
    spentOrPaidAmount: 80,
    icon: '🍽️',
    color: '#EC4899',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 1
  },
  {
    id: 'env-3',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Transports',
    pillar: 'variable_envelope',
    allocatedAmount: 200,
    spentOrPaidAmount: 50,
    icon: '🚗',
    color: '#6366F1',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 2
  }
];

function DragHarness({
  ids,
  onReorder
}: {
  ids: string[];
  onReorder: (next: string[]) => void;
}) {
  const { draggingId, overId, registerItemRef, getHandleProps } = useTouchDragReorder({
    items: ids,
    onReorder,
    axis: 'y'
  });

  return (
    <div>
      {ids.map((id, idx) => (
        <div
          key={id}
          data-testid={`item-${id}`}
          data-dragging={draggingId === id ? 'true' : 'false'}
          data-over={overId === id ? 'true' : 'false'}
          ref={(node) => {
            if (node) {
              node.getBoundingClientRect = () =>
                ({
                  top: idx * 60,
                  bottom: (idx + 1) * 60,
                  left: 0,
                  right: 300,
                  width: 300,
                  height: 60,
                  x: 0,
                  y: idx * 60,
                  toJSON: () => ({})
                }) as DOMRect;
            }
            registerItemRef(id)(node);
          }}
        >
          <button type="button" data-testid={`handle-${id}`} {...getHandleProps(id)}>
            {id}
          </button>
        </div>
      ))}
    </div>
  );
}

describe('Étape 161 — Drag & Drop tactile pour réorganiser', () => {
  it('reorderIds déplace un identifiant vers la position cible sans muter le tableau', () => {
    const initial = ['a', 'b', 'c', 'd'];
    expect(reorderIds(initial, 'a', 'c')).toEqual(['b', 'c', 'a', 'd']);
    expect(reorderIds(initial, 'd', 'b')).toEqual(['a', 'd', 'b', 'c']);
    expect(reorderIds(initial, 'b', 'b')).toEqual(['a', 'b', 'c', 'd']);
    expect(initial).toEqual(['a', 'b', 'c', 'd']);
  });

  it('useTouchDragReorder réordonne sur pointerdown -> pointermove -> pointerup avec haptique', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onReorder = vi.fn();

    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent(
      handleA,
      new MouseEvent('pointerdown', { bubbles: true, clientX: 50, clientY: 20, button: 0 })
    );
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'true');
    expect(hapticSpy).toHaveBeenCalledWith('light');

    // Déplacement vers l'élément c (y = 140 dans [120, 180])
    fireEvent(
      handleA,
      new MouseEvent('pointermove', { bubbles: true, clientX: 50, clientY: 140 })
    );
    expect(screen.getByTestId('item-c')).toHaveAttribute('data-over', 'true');

    fireEvent(
      handleA,
      new MouseEvent('pointerup', { bubbles: true, clientX: 50, clientY: 140 })
    );
    expect(onReorder).toHaveBeenCalledWith(['b', 'c', 'a']);
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'false');

    hapticSpy.mockRestore();
  });

  it('useTouchDragReorder annule proprement sur pointercancel sans appeler onReorder', () => {
    const onReorder = vi.fn();
    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent.pointerDown(handleA, { pointerId: 1, clientX: 50, clientY: 20, button: 0 });
    fireEvent.pointerMove(handleA, { pointerId: 1, clientX: 50, clientY: 140 });
    fireEvent.pointerCancel(handleA, { pointerId: 1 });

    expect(onReorder).not.toHaveBeenCalled();
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'false');
  });

  it('useTouchDragReorder supporte le réordonnancement clavier (ArrowDown / ArrowUp)', () => {
    const onReorder = vi.fn();
    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent.keyDown(handleA, { key: 'ArrowDown' });
    expect(onReorder).toHaveBeenCalledWith(['b', 'a', 'c']);
  });

  it('EnvelopesList active le mode réorganisation et persiste le nouvel ordre via onReorder', () => {
    const onReorder = vi.fn();
    render(
      <EnvelopesList
        items={mockEnvelopes}
        summary={mockSummary}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onReorder={onReorder}
      />
    );

    const reorderButton = screen.getByRole('button', { name: /Réorganiser les enveloppes/i });
    fireEvent.click(reorderButton);

    const coursesHandle = screen.getByRole('button', { name: /Réorganiser Courses/i });
    fireEvent.keyDown(coursesHandle, { key: 'ArrowRight' });

    expect(onReorder).toHaveBeenCalledWith(['env-2', 'env-1', 'env-3']);
  });

  it('BudgetDashboardConfigSheet expose une poignée de réorganisation tactile sur les widgets', () => {
    const onSave = vi.fn();
    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={vi.fn()}
        budgetViewMode="advanced"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    const handles = screen.getAllByRole('button', { name: /Réorganiser /i });
    expect(handles.length).toBeGreaterThanOrEqual(2);

    // Déplace le premier widget d'un cran vers le bas au clavier
    fireEvent.keyDown(handles[0]!, { key: 'ArrowDown' });
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
