import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetSubViewSwitcher } from '../features/budget/BudgetSubViewSwitcher';
import { SavingsTab } from '../features/tabs/SavingsTab';
import { EMPTY_SUMMARY } from '../hooks/useBudgetQueries';

vi.mock('../features/budget/BudgetPatrimoineView', () => ({
  BudgetPatrimoineView: ({ budgetId }: { budgetId: string }) => (
    <div data-testid="mock-patrimoine-view">Patrimoine:{budgetId}</div>
  )
}));

describe('Étape 169 — Simplification sous-navigation Budget & Patrimoine dans Épargne', () => {
  it('n’allume pas le point violet du bouton Outils uniquement pour un layout personnalisé', () => {
    const onChangeSubView = vi.fn();
    const onOpenTools = vi.fn();

    const { rerender } = render(
      <BudgetSubViewSwitcher
        visibleSubViews={['aujourdhui', 'synthese', 'calendrier']}
        activeSubView="aujourdhui"
        onChangeSubView={onChangeSubView}
        isCustomLayout={true}
        hasRecommendedRitual={false}
        onOpenTools={onOpenTools}
      />
    );

    expect(screen.queryByTestId('budget-tools-indicator')).toBeNull();
    expect(screen.queryByText('Patrimoine')).toBeNull();

    rerender(
      <BudgetSubViewSwitcher
        visibleSubViews={['aujourdhui', 'synthese', 'calendrier']}
        activeSubView="aujourdhui"
        onChangeSubView={onChangeSubView}
        isCustomLayout={false}
        hasRecommendedRitual={true}
        onOpenTools={onOpenTools}
      />
    );

    expect(screen.getByTestId('budget-tools-indicator')).toBeInTheDocument();
  });

  it('permet de basculer entre Objectifs et Patrimoine dans SavingsTab', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });
    render(
      <QueryClientProvider client={queryClient}>
        <SavingsTab
          activeBudgetId="budget-1"
          activePeriodId="period-1"
          goals={[]}
          savingsEnvelopes={[]}
          summary={EMPTY_SUMMARY}
          members={[]}
          currentUserId="user-1"
          isSharedBudget={false}
          onAddGoal={vi.fn()}
          onEditGoal={vi.fn()}
          onDeleteGoal={vi.fn()}
          onAddContribution={vi.fn()}
          onEditContribution={vi.fn()}
          onDeleteContribution={vi.fn()}
          onAddWithdrawal={vi.fn()}
          onEditWithdrawal={vi.fn()}
          onDeleteWithdrawal={vi.fn()}
        />
      </QueryClientProvider>
    );

    const patrimoineBtn = screen.getByRole('button', { name: 'Patrimoine' });
    fireEvent.click(patrimoineBtn);

    expect(await screen.findByTestId('mock-patrimoine-view')).toHaveTextContent(
      'Patrimoine:budget-1'
    );
  });
});
