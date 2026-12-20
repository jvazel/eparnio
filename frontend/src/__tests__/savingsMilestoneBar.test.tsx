import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  getNextMilestone,
  MilestoneProgressBar
} from '../components/ui/MilestoneProgressBar';
import { SavingsGoalCard } from '../features/savings/SavingsGoalCard';
import type { SavingsGoalItem } from '../types/budget.types';

function createGoal(overrides: Partial<SavingsGoalItem> = {}): SavingsGoalItem {
  return {
    id: 'goal-1',
    budgetId: 'budget-1',
    name: 'Vacances été',
    icon: '🏖️',
    color: '#7C3AED',
    targetAmount: 1000,
    initialAmount: 0,
    currentAmount: 400,
    order: 0,
    ...overrides
  };
}

describe('MilestoneProgressBar', () => {
  it('exposes accessible progressbar attributes', () => {
    render(<MilestoneProgressBar value={350} max={1000} label="Vacances été" />);
    const bar = screen.getByRole('progressbar', { name: 'Vacances été' });
    expect(bar).toHaveAttribute('aria-valuenow', '35');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('fills 4 segments proportionally at 0%, 12.5%, 25%, 60%, and 100%', () => {
    const { rerender } = render(<MilestoneProgressBar value={0} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '0%' });

    rerender(<MilestoneProgressBar value={125} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '50%' });
    expect(screen.getByTestId('milestone-segment-50').firstChild).toHaveStyle({ width: '0%' });

    rerender(<MilestoneProgressBar value={250} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '100%' });
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'false');

    rerender(<MilestoneProgressBar value={600} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-75')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-75').firstChild).toHaveStyle({ width: '40%' });

    rerender(<MilestoneProgressBar value={1000} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-100')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-100').firstChild).toHaveStyle({ width: '100%' });
  });
});

describe('getNextMilestone', () => {
  it('computes the next milestone percentage and remaining amount', () => {
    expect(getNextMilestone(0, 1000)).toEqual({ percent: 25, remainingAmount: 250 });
    expect(getNextMilestone(250, 1000)).toEqual({ percent: 50, remainingAmount: 250 });
    expect(getNextMilestone(380, 1000)).toEqual({ percent: 50, remainingAmount: 120 });
    expect(getNextMilestone(750, 1000)).toEqual({ percent: 100, remainingAmount: 250 });
  });

  it('returns null when goal is completed or target is invalid', () => {
    expect(getNextMilestone(1000, 1000)).toBeNull();
    expect(getNextMilestone(1200, 1000)).toBeNull();
    expect(getNextMilestone(0, 0)).toBeNull();
  });
});

describe('SavingsGoalCard segmented milestone bar', () => {
  it('displays the segmented bar and next milestone amount with privacy-amount', () => {
    render(
      <SavingsGoalCard
        goal={createGoal({ currentAmount: 380, targetAmount: 1000 })}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'false');

    const hint = screen.getByTestId('savings-next-milestone');
    expect(hint).toHaveTextContent('50 %');
    expect(hint.querySelector('.privacy-amount')).not.toBeNull();
  });

  it('hides the next milestone line when goal is already completed', () => {
    render(
      <SavingsGoalCard
        goal={createGoal({ currentAmount: 1000, targetAmount: 1000 })}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(screen.getByTestId('milestone-segment-100')).toHaveAttribute('data-reached', 'true');
    expect(screen.queryByTestId('savings-next-milestone')).not.toBeInTheDocument();
  });
});
