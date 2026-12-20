import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AssetHistoryView } from '../features/budget/patrimoine/AssetHistoryView';
import type { AssetAccountDTO } from '../services/netWorth.service';

function buildAccount(): AssetAccountDTO {
  const now = new Date();
  const currentMonthDate = new Date(now.getFullYear(), now.getMonth(), 10, 12, 0, 0).toISOString();
  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 15, 12, 0, 0).toISOString();
  const lastYearDate = new Date(now.getFullYear() - 1, 2, 5, 12, 0, 0).toISOString();

  return {
    id: 'asset-1',
    budgetId: 'budget-1',
    name: 'Livret A',
    category: 'cash',
    icon: '🏦',
    color: '#10B981',
    currentBalance: 2450,
    linkedGoals: [],
    updatedAt: currentMonthDate,
    operations: [
      {
        id: 'op-1',
        date: currentMonthDate,
        type: 'add',
        amount: 300,
        label: 'Versement mensuel',
        balanceAfter: 2450,
        counterpartyType: 'external',
        counterpartyName: 'Compte courant'
      },
      {
        id: 'op-2',
        date: prevMonthDate,
        type: 'withdraw',
        amount: 150,
        label: 'Retrait vacances',
        balanceAfter: 2150,
        counterpartyType: 'external'
      },
      {
        id: 'op-3',
        date: lastYearDate,
        type: 'transfer_in',
        amount: 500,
        label: 'Virement prime',
        balanceAfter: 2300,
        counterpartyType: 'asset',
        counterpartyName: 'LDDS'
      }
    ]
  };
}

describe('AssetHistoryView', () => {
  it('affiche par défaut tous les mouvements tous mois confondus et les totaux', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    expect(screen.getByText('Livret A')).toBeInTheDocument();
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.getByText('Virement prime')).toBeInTheDocument();
    expect(screen.getByText('3 opérations')).toBeInTheDocument();
  });

  it('filtre par type, par recherche et permet de réinitialiser les filtres', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Sorties/i }));
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.queryByText('Versement mensuel')).not.toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Rechercher/i);
    fireEvent.change(searchInput, { target: { value: 'introuvable' } });
    expect(screen.getByText(/Aucune opération correspondante/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Réinitialiser les filtres/i }));
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.getByText('Virement prime')).toBeInTheDocument();
  });

  it('filtre par plage de dates (Ce mois et Plage personnalisée)', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ce mois' }));
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.queryByText('Retrait vacances')).not.toBeInTheDocument();
    expect(screen.queryByText('Virement prime')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Plage' }));
    expect(screen.getByLabelText('Du')).toBeInTheDocument();
    expect(screen.getByLabelText('Au')).toBeInTheDocument();
  });

  it('exige une confirmation en 2 temps avant de supprimer une opération', () => {
    const onDeleteOperation = vi.fn();
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={onDeleteOperation}
      />
    );

    const deleteBtn = screen.getByRole('button', {
      name: /Supprimer l'opération Versement mensuel/i
    });
    fireEvent.click(deleteBtn);
    expect(onDeleteOperation).not.toHaveBeenCalled();

    const confirmBtn = screen.getByRole('button', {
      name: /Supprimer l'opération Versement mensuel/i
    });
    fireEvent.click(confirmBtn);
    expect(onDeleteOperation).toHaveBeenCalledTimes(1);
    expect(onDeleteOperation).toHaveBeenCalledWith('asset-1', 'op-1');
  });
});
