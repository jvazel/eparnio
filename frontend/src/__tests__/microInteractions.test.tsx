import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedAmount } from '../components/ui/AnimatedAmount';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import { SavingsGoalCard } from '../features/savings/SavingsGoalsList';
import type { SavingsGoalItem } from '../types/budget.types';

describe('Étape 133 — Micro-interactions & Célébrations Base Zéro', () => {
  it('affiche le montant formaté avec tabular-nums et respecte prefers-reduced-motion', () => {
    const matchMediaMock = vi.fn().mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    });
    vi.stubGlobal('matchMedia', matchMediaMock);

    const { rerender, container } = render(<AnimatedAmount value={1200} />);
    const span = container.querySelector('span');
    expect(span).toHaveAttribute('data-sensitive-amount', 'true');
    expect(span?.className).toContain('tabular-nums');
    expect(span?.textContent).toMatch(/1\s?200,00\s?€/);

    rerender(<AnimatedAmount value={950} />);
    expect(span?.textContent).toMatch(/950,00\s?€/);

    vi.unstubAllGlobals();
  });

  it('déclenche la célébration Base Zéro uniquement sur transition vers 0 € (pas au montage initial)', () => {
    const { rerender } = render(
      <ZeroBasedBanner remainingToAllocate={0} plannedIncome={2500} />
    );
    const initialBanner = screen.getByRole('status');
    expect(initialBanner).not.toHaveAttribute('data-celebrating', 'true');

    rerender(<ZeroBasedBanner remainingToAllocate={150} plannedIncome={2500} />);
    expect(screen.getByRole('status')).not.toHaveAttribute('data-celebrating', 'true');

    rerender(<ZeroBasedBanner remainingToAllocate={0} plannedIncome={2500} />);
    const balancedBanner = screen.getByRole('status');
    expect(balancedBanner).toHaveAttribute('data-celebrating', 'true');
    expect(balancedBanner.className).toContain('animate-eparnio-celebrate');
  });

  it('déclenche la célébration sur SavingsGoalCard lorsqu’un objectif atteint 100 %', () => {
    const baseGoal: SavingsGoalItem = {
      id: 'goal-1',
      budgetId: 'budget-1',
      name: 'Voyage Japon',
      targetAmount: 1000,
      initialAmount: 0,
      currentAmount: 800,
      icon: '✈️',
      color: '#10B981',
      order: 0,
      withdrawals: []
    };

    const { rerender, container } = render(
      <SavingsGoalCard
        goal={baseGoal}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(container.querySelector('.animate-eparnio-celebrate')).toBeNull();

    rerender(
      <SavingsGoalCard
        goal={{ ...baseGoal, currentAmount: 1000 }}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(container.querySelector('.animate-eparnio-celebrate')).not.toBeNull();
  });
});
