import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DASHBOARD_WIDGET_REGISTRY } from '../features/analytics/dashboardWidgets';
import { PendingReimbursementsCard } from '../features/analytics/PendingReimbursementsCard';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import * as transactionService from '../services/transaction.service';
import type { EnvelopeItem, TransactionItem } from '../types/budget.types';

const sampleEnvelope: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  pillar: 'variable_envelope',
  name: 'Sorties',
  icon: '🍽️',
  color: '#3B82F6',
  allocatedAmount: 300,
  spentOrPaidAmount: 80,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: false,
  isPaid: false,
  order: 0
};

describe('Étape 160 — Remboursements & Dépenses avancées (UI, Dashboard & Mode Discret)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('enregistre le widget reimbursements dans le paramétrage du dashboard (masqué par défaut en Essentiel)', () => {
    const widget = DASHBOARD_WIDGET_REGISTRY.find((w) => w.id === 'reimbursements');
    expect(widget).toBeDefined();
    expect(widget?.defaultVisibleInEssential).toBe(false);
    expect(widget?.hiddenFromConfig).toBeFalsy();
  });

  it('masque les champs de remboursement par défaut dans AddExpenseSheet pour préserver la saisie rapide', () => {
    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={sampleEnvelope}
        envelopes={[sampleEnvelope]}
        onSubmit={vi.fn()}
      />
    );

    // Par défaut (saisie rapide) : le champ "Remboursement attendu" n'est pas visible
    expect(screen.queryByText(/Remboursement attendu/i)).not.toBeInTheDocument();

    // En ouvrant "Options avancées", la case apparaît
    fireEvent.click(screen.getByRole('button', { name: /options avancées|advanced options/i }));
    expect(screen.getByText(/Remboursement attendu/i)).toBeInTheDocument();
  });

  it('affiche les pastilles de remboursement avec classe privacy-amount dans TransactionHistory', () => {
    const transactions: TransactionItem[] = [
      {
        id: 'tx-1',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        envelopeId: 'env-1',
        authorId: 'u-1',
        paidByUserId: 'u-1',
        type: 'expense',
        amount: 80,
        label: 'Resto amis',
        date: '2026-12-09T12:00:00.000Z',
        reimbursementStatus: 'expected',
        reimbursementExpectedAmount: 60,
        reimbursedAmount: 0,
        reimbursementFrom: 'Alex'
      },
      {
        id: 'tx-2',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        envelopeId: 'env-1',
        authorId: 'u-1',
        paidByUserId: 'u-1',
        type: 'expense',
        amount: 40,
        label: 'Pharmacie',
        date: '2026-12-08T12:00:00.000Z',
        reimbursementStatus: 'reimbursed',
        reimbursementExpectedAmount: 40,
        reimbursedAmount: 40
      }
    ];

    const { container } = render(
      <TransactionHistory
        transactions={transactions}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    expect(screen.getByText(/Alex/)).toBeInTheDocument();
    expect(screen.getByText(/✓ Remboursé/)).toBeInTheDocument();
    expect(container.querySelector('.privacy-amount')).not.toBeNull();
  });

  it('affiche PendingReimbursementsCard avec support mode discret et permet d’encaisser en 1 tap', async () => {
    vi.spyOn(transactionService, 'listPendingReimbursements').mockResolvedValue({
      status: 'ok',
      totalPending: 60,
      items: [
        {
          id: 'tx-1',
          budgetId: 'b-1',
          budgetPeriodId: 'p-1',
          envelopeId: 'env-1',
          authorId: 'u-1',
          paidByUserId: 'u-1',
          type: 'expense',
          amount: 80,
          label: 'Resto amis',
          date: '2026-12-09T12:00:00.000Z',
          reimbursementStatus: 'expected',
          reimbursementExpectedAmount: 60,
          reimbursedAmount: 0,
          reimbursementFrom: 'Alex',
          remainingAmount: 60,
          envelopeName: 'Sorties',
          envelopeIcon: '🍽️',
          envelopeColor: '#3B82F6'
        }
      ]
    });

    const reimburseSpy = vi
      .spyOn(transactionService, 'reimburseTransaction')
      .mockResolvedValue({ status: 'ok' } as never);

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <PendingReimbursementsCard budgetId="b-1" />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Remboursements en attente')).toBeInTheDocument();
      expect(screen.getByText('Resto amis')).toBeInTheDocument();
    });

    // Vérifie que les montants portent bien la classe privacy-amount pour le mode discret
    expect(container.querySelectorAll('.privacy-amount').length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('button', { name: /Reçu/i }));

    await waitFor(() => {
      expect(reimburseSpy).toHaveBeenCalledWith('p-1', 'tx-1');
    });
  });
});
