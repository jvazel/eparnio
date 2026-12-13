import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BottomNav, BOTTOM_NAV_ITEMS } from '../components/layout/BottomNav';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import { RevenuesTab } from '../features/tabs/RevenuesTab';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2850,
  plannedFixedCharges: 1200,
  plannedEnvelopes: 800,
  plannedSavings: 450,
  spentVariables: 320,
  remainingToAllocate: 400,
  remainingToLive: 880
};

const mockIncome: EnvelopeItem = {
  id: 'inc-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'income',
  name: 'Salaire',
  icon: '💶',
  color: '#16A34A',
  allocatedAmount: 2850,
  spentOrPaidAmount: 2850,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: true,
  isPaid: true,
  order: 0
};

describe('Étape 172 — BottomNav 4 onglets symétriques, + centré & Retour Budget depuis Revenus', () => {
  it('rend exactement 4 onglets symétriques autour du bouton + centré dans BottomNav', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onQuickAdd = vi.fn();

    expect(BOTTOM_NAV_ITEMS.map((item) => item.id)).toEqual([
      'budget',
      'enveloppes',
      'depenses',
      'epargne'
    ]);

    const { container } = render(
      <BottomNav
        activeTab="budget"
        onChange={onChange}
        actionSlot={
          <QuickAddButton variant="docked" onClick={onQuickAdd} ariaLabel="Ajouter une dépense" />
        }
      />
    );

    const listItems = container.querySelectorAll('nav ul > li');
    expect(listItems).toHaveLength(5);

    // Le 3e élément (index 2) est le bouton + centré dans la barre
    const centerButton = listItems[2].querySelector('button');
    expect(centerButton).toHaveAttribute('aria-label', 'Ajouter une dépense');

    await user.click(centerButton!);
    expect(onQuickAdd).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Fixes' }));
    expect(onChange).toHaveBeenCalledWith('depenses');
  });

  it('affiche le bouton Retour au Budget dans RevenuesTab lorsque onBackToBudget est fourni', async () => {
    const user = userEvent.setup();
    const onBackToBudget = vi.fn();

    render(
      <RevenuesTab
        items={[mockIncome]}
        summary={mockSummary}
        onAddIncome={vi.fn()}
        onEditIncome={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteIncome={vi.fn()}
        onBackToBudget={onBackToBudget}
      />
    );

    const backBtn = screen.getByRole('button', { name: 'Retour au Budget' });
    await user.click(backBtn);
    expect(onBackToBudget).toHaveBeenCalledTimes(1);
  });
});
