import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReconcileBalanceSheet } from '../features/budget/ReconcileBalanceSheet';
import type { EnvelopeItem } from '../types/budget.types';

vi.mock('../services/transaction.service', () => ({
  listTransactions: vi.fn().mockResolvedValue({
    transactions: [
      {
        id: 'tx-1',
        envelopeId: 'env-var-1',
        label: 'Courses Carrefour',
        amount: 42.5,
        date: '2026-12-14',
        type: 'expense'
      }
    ]
  })
}));

vi.mock('../utils/haptics', () => ({
  triggerHaptic: vi.fn()
}));

import { triggerHaptic } from '../utils/haptics';

function renderWithQueryClient(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-fixed-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'fixed_charge',
    name: 'Spotify',
    icon: '🎵',
    color: '#16A34A',
    date: '2026-12-10',
    allocatedAmount: 14.5,
    spentOrPaidAmount: 0,
    isRecurring: true,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-income-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'income',
    name: 'Prime',
    icon: '💵',
    color: '#3B82F6',
    date: '2026-12-05',
    allocatedAmount: 100,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    order: 1
  }
];

describe('ReconcileBalanceSheet (Étape 180)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it('celebrates aligned balance with success haptic when gap is 0', async () => {
    const onReconciled = vi.fn();
    renderWithQueryClient(
      <ReconcileBalanceSheet
        isOpen={true}
        onClose={vi.fn()}
        periodId="p1"
        estimatedBalance={1200}
        envelopes={sampleEnvelopes}
        onReconciled={onReconciled}
      />
    );

    const input = screen.getByLabelText(/Solde réel affiché par votre banque/i);
    fireEvent.change(input, { target: { value: '1200' } });

    expect(await screen.findByText(/Comptes alignés/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(triggerHaptic).toHaveBeenCalledWith('success');
      expect(onReconciled).toHaveBeenCalledTimes(1);
    });
  });

  it('highlights exact unpaid fixed charge match and allows 1-tap check-off', async () => {
    const onToggleEnvelopePaid = vi.fn().mockResolvedValue(undefined);
    const onQuickAddExpense = vi.fn();
    const onClose = vi.fn();

    renderWithQueryClient(
      <ReconcileBalanceSheet
        isOpen={true}
        onClose={onClose}
        periodId="p1"
        estimatedBalance={1200}
        envelopes={sampleEnvelopes}
        onToggleEnvelopePaid={onToggleEnvelopePaid}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const input = screen.getByLabelText(/Solde réel affiché par votre banque/i);
    fireEvent.change(input, { target: { value: '1185,50' } });

    expect(await screen.findByTestId('reconcile-match-card')).toBeInTheDocument();
    expect(screen.getByText(/Pistes probables/i)).toBeInTheDocument();

    // Cliquer sur "Pointer" dans la piste probable
    fireEvent.click(screen.getByRole('button', { name: /^Pointer$/i }));
    await waitFor(() => {
      expect(onToggleEnvelopePaid).toHaveBeenCalledWith(sampleEnvelopes[0]);
    });

    // Vérifier le raccourci d'ajout de dépense pré-rempli
    const addBtn = screen.getByRole('button', { name: /Saisir une dépense de/i });
    fireEvent.click(addBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(14.5);
  });
});
