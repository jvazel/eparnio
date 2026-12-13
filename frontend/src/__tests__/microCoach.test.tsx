import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MicroCoachTip } from '../components/ui/MicroCoachTip';
import { EnvelopesTab } from '../features/tabs/EnvelopesTab';
import {
  clearActiveMicroCoachCandidates,
  hasSeenMicroCoach,
  resetAllMicroCoaches,
  useMicroCoach
} from '../hooks/useMicroCoach';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

function DualCoachHarness({ userId = 'user-1' }: { userId?: string }) {
  const highPriority = useMicroCoach('first_overspend', true, userId);
  const lowerPriority = useMicroCoach('detailed_mode_hint', true, userId);

  return (
    <div>
      {highPriority.isVisible ? (
        <MicroCoachTip
          testId="coach-high"
          message="Astuce prioritaire"
          actionLabel="Combler"
          onAction={() => undefined}
          onDismiss={highPriority.dismiss}
        />
      ) : null}
      {lowerPriority.isVisible ? (
        <MicroCoachTip
          testId="coach-low"
          message="Astuce secondaire"
          onDismiss={lowerPriority.dismiss}
        />
      ) : null}
    </div>
  );
}

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 500,
  spentVariables: 620,
  plannedSavings: 400,
  remainingToAllocate: 0,
  remainingToLive: 480
};

const overspentEnvelope: EnvelopeItem = {
  id: 'env-courses',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  name: 'Courses',
  pillar: 'variable_envelope',
  icon: '🛒',
  color: '#1D7DFA',
  allocatedAmount: 400,
  spentOrPaidAmount: 450,
  date: '2026-12-01',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('Micro-coachs contextuels Just-in-Time', () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearActiveMicroCoachCandidates();
  });

  it('affiche un seul micro-coach à la fois (par priorité) puis le suivant après fermeture', () => {
    render(<DualCoachHarness userId="user-1" />);

    expect(screen.getByTestId('coach-high')).toBeInTheDocument();
    expect(screen.queryByTestId('coach-low')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /fermer cette astuce/i }));

    expect(hasSeenMicroCoach('first_overspend', 'user-1')).toBe(true);
    expect(screen.queryByTestId('coach-high')).not.toBeInTheDocument();
    expect(screen.getByTestId('coach-low')).toBeInTheDocument();
  });

  it('isole la persistance par userId et permet de réinitialiser toutes les astuces', () => {
    const { rerender } = render(<DualCoachHarness userId="user-a" />);

    fireEvent.click(screen.getByRole('button', { name: /fermer cette astuce/i }));
    expect(hasSeenMicroCoach('first_overspend', 'user-a')).toBe(true);
    expect(hasSeenMicroCoach('first_overspend', 'user-b')).toBe(false);

    rerender(<DualCoachHarness userId="user-b" />);
    expect(screen.getByTestId('coach-high')).toBeInTheDocument();

    act(() => {
      resetAllMicroCoaches('user-a');
    });
    expect(hasSeenMicroCoach('first_overspend', 'user-a')).toBe(false);
  });

  it('affiche le micro-coach de dépassement dans EnvelopesTab et déclenche Combler', () => {
    const onCoverOverspend = vi.fn();

    render(
      <EnvelopesTab
        items={[overspentEnvelope]}
        summary={mockSummary}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onCoverOverspend={onCoverOverspend}
      />
    );

    const coach = screen.getByTestId('micro-coach-overspend');
    expect(coach).toBeInTheDocument();

    fireEvent.click(within(coach).getByRole('button', { name: 'Combler' }));

    expect(onCoverOverspend).toHaveBeenCalledWith(overspentEnvelope);
    expect(screen.queryByTestId('micro-coach-overspend')).not.toBeInTheDocument();
  });
});
