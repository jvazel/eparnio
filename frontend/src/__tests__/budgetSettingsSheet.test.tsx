import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BudgetSettingsSheet } from '../features/budget/BudgetSettingsSheet';
import type { BudgetSpace } from '../types/budget.types';

const sharedBudget: BudgetSpace = {
  id: 'budget-shared-1',
  name: 'Budget Couple',
  type: 'shared',
  ownerId: 'user-1',
  budgetStartDay: 25,
  contributionMode: 'income_prorata',
  inviteCode: 'INVITE123',
  members: [
    { userId: 'user-1', role: 'owner', color: '#7C3AED', declaredMonthlyIncome: 2500, joinedAt: '2026-01-01T00:00:00.000Z' },
    { userId: 'user-2', role: 'editor', color: '#3B82F6', declaredMonthlyIncome: 2000, joinedAt: '2026-01-02T00:00:00.000Z' }
  ]
};

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('BudgetSettingsSheet — Refonte UI/UX (Étape 131)', () => {
  it('affiche le bandeau identité, les chips de cycle, désactive Enregistrer tant que non modifié et isole la Zone de danger', async () => {
    const user = userEvent.setup();
    const onOpenCalculator = vi.fn();

    renderWithQuery(
      <BudgetSettingsSheet
        isOpen={true}
        onClose={vi.fn()}
        budget={sharedBudget}
        canDelete={true}
        currentUserId="user-1"
        onBudgetCreated={vi.fn()}
        onBudgetDeleted={vi.fn()}
        onOpenCalculator={onOpenCalculator}
        budgetViewMode="advanced"
      />
    );

    // Bandeau identité
    expect(screen.getByText('Budget Couple')).toBeInTheDocument();
    expect(screen.getByText('Partagé · 2 membres')).toBeInTheDocument();
    expect(screen.getByText('Cycle du 25 au 24')).toBeInTheDocument();

    // Compteur sur l'onglet Membres
    expect(screen.getByRole('tab', { name: 'Membres (2)' })).toBeInTheDocument();

    // Aperçu du cycle & bouton Enregistrer désactivé tant que non modifié
    expect(screen.getByText('Votre mois budgétaire ira du 25 au 24.')).toBeInTheDocument();
    const saveButton = screen.getByRole('button', { name: 'Enregistrer les modifications' });
    expect(saveButton).toBeDisabled();

    // Cliquer sur le chip rapide "1er" met à jour l'aperçu et active Enregistrer
    await user.click(screen.getByRole('button', { name: '1er' }));
    expect(
      screen.getByText('Votre mois budgétaire suit le mois calendaire (du 1er au dernier jour).')
    ).toBeInTheDocument();
    expect(saveButton).toBeEnabled();

    // Zone de danger isolée et absence de "Créer un nouvel espace budget"
    expect(screen.getByText('Zone de danger')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Créer un nouvel espace budget' })
    ).not.toBeInTheDocument();

    // Le Calculateur 50/50 & Prorata n'est plus dans Général mais dans Membres
    expect(screen.queryByText('Calculateur 50/50 & Prorata')).not.toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Membres (2)' }));
    const calcButton = screen.getByRole('button', { name: /Calculateur 50\/50 & Prorata/i });
    expect(calcButton).toBeInTheDocument();
    await user.click(calcButton);
    expect(onOpenCalculator).toHaveBeenCalledWith(sharedBudget);
  });

  it('regroupe les actions de l’onglet Données en 2 sections (Rapports & Exports / Sauvegarde & Restauration)', async () => {
    const user = userEvent.setup();

    renderWithQuery(
      <BudgetSettingsSheet
        isOpen={true}
        onClose={vi.fn()}
        budget={sharedBudget}
        canDelete={false}
        currentUserId="user-1"
        onBudgetCreated={vi.fn()}
        onBudgetDeleted={vi.fn()}
        budgetViewMode="advanced"
      />
    );

    await user.click(screen.getByRole('tab', { name: 'Données' }));
    expect(screen.getByText('Rapports & Exports')).toBeInTheDocument();
    expect(screen.getByText('Sauvegarde & Restauration')).toBeInTheDocument();
  });
});
