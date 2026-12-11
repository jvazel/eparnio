import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type { TransactionItem } from '../types/budget.types';

const SAMPLE_TX: TransactionItem = {
  id: 'tx-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  envelopeId: 'env-1',
  authorId: 'user-1',
  amount: 14.5,
  label: 'Boulangerie',
  date: '2026-12-01T10:00:00.000Z',
  type: 'expense',
  paidByUserId: 'user-1',
  notes: 'Pain + croissants',
  tags: ['matin']
};

describe('TransactionHistory — action rapide Dupliquer aujourd’hui', () => {
  it('affiche le bouton Dupliquer lors de la sélection et appelle onDuplicateTransaction', async () => {
    const onDuplicate = vi.fn().mockResolvedValue(undefined);
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        onEditTransaction={onEdit}
        onDuplicateTransaction={onDuplicate}
        onDeleteTransaction={onDelete}
      />
    );

    // Non affiché avant sélection
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();

    // Sélection de la ligne
    fireEvent.click(screen.getByText('Boulangerie'));

    const duplicateButton = screen.getByRole('button', { name: /Dupliquer Boulangerie/i });
    expect(duplicateButton).toBeInTheDocument();

    fireEvent.click(duplicateButton);

    await waitFor(() => {
      expect(onDuplicate).toHaveBeenCalledTimes(1);
      expect(onDuplicate).toHaveBeenCalledWith(SAMPLE_TX);
    });

    // La barre d'actions se referme après duplication
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();
  });

  it('n’affiche pas le bouton Dupliquer si onDuplicateTransaction n’est pas fourni (période clôturée)', () => {
    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Boulangerie'));
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Modifier Boulangerie/i })).toBeInTheDocument();
  });

  it('désactive le bouton Dupliquer lorsque isDuplicating est vrai', () => {
    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        isDuplicating={true}
        onEditTransaction={vi.fn()}
        onDuplicateTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Boulangerie'));
    expect(screen.getByRole('button', { name: /Dupliquer Boulangerie/i })).toBeDisabled();
  });
});
