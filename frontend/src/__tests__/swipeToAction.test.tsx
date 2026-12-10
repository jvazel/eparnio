import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type { EnvelopeItem, TransactionItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';

const mockTx: TransactionItem = {
  id: 'tx-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  envelopeId: 'env-1',
  authorId: 'u-1',
  paidByUserId: 'u-1',
  amount: 34.5,
  label: 'Boulangerie',
  date: '2026-12-10',
  type: 'expense'
};

const mockFixedCharge: EnvelopeItem = {
  id: 'fc-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  name: 'Loyer',
  pillar: 'fixed_charge',
  allocatedAmount: 850,
  spentOrPaidAmount: 0,
  icon: '🏠',
  color: '#7C3AED',
  date: '2026-12-05',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('Étape 163 — Gestes tactiles Swipe-to-Action', () => {
  it('TransactionHistory révèle Modifier/Supprimer au swipe vers la gauche avec haptique puis referme au swipe vers la droite', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <TransactionHistory
        transactions={[mockTx]}
        onEditTransaction={onEdit}
        onDeleteTransaction={onDelete}
      />
    );

    const row = screen.getByRole('listitem');
    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();

    fireEvent.touchStart(row, { touches: [{ clientX: 200, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 120, clientY: 52 }] });
    fireEvent.touchEnd(row);

    expect(hapticSpy).toHaveBeenCalledWith('light');
    expect(screen.getByRole('button', { name: /Modifier Boulangerie/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Supprimer Boulangerie/i })).toBeInTheDocument();

    // Swipe vers la droite pour refermer
    fireEvent.touchStart(row, { touches: [{ clientX: 100, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 150, clientY: 50 }] });
    fireEvent.touchEnd(row);

    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();
    hapticSpy.mockRestore();
  });

  it('TransactionHistory ignore un geste vertical (scroll) sans révéler les actions', () => {
    render(
      <TransactionHistory
        transactions={[mockTx]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    const row = screen.getByRole('listitem');
    fireEvent.touchStart(row, { touches: [{ clientX: 150, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 145, clientY: 140 }] });
    fireEvent.touchEnd(row);

    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();
  });

  it('CheckableListCard pointe une dépense fixe au swipe vers la droite avec haptique', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onTogglePaid = vi.fn();

    const { container } = render(
      <CheckableListCard
        item={mockFixedCharge}
        onEdit={vi.fn()}
        onTogglePaid={onTogglePaid}
      />
    );

    const cardWrapper = container.firstElementChild as HTMLElement;
    fireEvent.touchStart(cardWrapper, { touches: [{ clientX: 20, clientY: 40 }] });
    fireEvent.touchMove(cardWrapper, { touches: [{ clientX: 100, clientY: 42 }] });
    fireEvent.touchEnd(cardWrapper);

    expect(hapticSpy).toHaveBeenCalledWith('medium');
    expect(onTogglePaid).toHaveBeenCalledWith(mockFixedCharge);
    hapticSpy.mockRestore();
  });
});
