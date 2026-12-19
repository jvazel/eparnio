import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { TopHeader } from '../components/layout/TopHeader';
import { OfflineQueueSheet } from '../components/pwa/OfflineQueueSheet';
import { BottomSheet } from '../components/ui/BottomSheet';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { OnboardingStep4Form } from '../features/auth/onboarding/OnboardingStep4Form';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import { GoalContributionSheet } from '../features/savings/GoalContributionSheet';
import { GoalWithdrawalSheet } from '../features/savings/GoalWithdrawalSheet';
import { ContributionCalculatorSheet } from '../features/shared-budget/ContributionCalculatorSheet';
import { InvitePartnerSheet } from '../features/shared-budget/InvitePartnerSheet';
import { useAuthStore } from '../store/useAuthStore';
import { EnvelopesTab } from '../features/tabs/EnvelopesTab';
import { FixedChargesTab } from '../features/tabs/FixedChargesTab';
import { RevenuesTab } from '../features/tabs/RevenuesTab';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type {
  BudgetPeriodSummary,
  EnvelopeItem,
  PeriodAnalytics,
  TransactionItem
} from '../types/budget.types';

const SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 800,
  plannedSavings: 700,
  spentVariables: 200,
  remainingToAllocate: 0,
  remainingToLive: 600
};

const ENVELOPE: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'b-1',
  budgetPeriodId: 'period-1',
  order: 0,
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#10B981',
  allocatedAmount: 300,
  spentOrPaidAmount: 100,
  rolloverAmount: 0,
  isRecurring: true,
  isPaid: false,
  date: '2026-11-05'
};

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('UX Friction Regressions', () => {
  it('preserves reimbursementStatus when editing an existing transaction', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const initialTx: TransactionItem = {
      id: 'tx-1',
      budgetId: 'b-1',
      budgetPeriodId: 'period-1',
      authorId: 'u-1',
      paidByUserId: 'u-1',
      envelopeId: 'env-1',
      type: 'expense',
      amount: 50,
      label: 'Pharmacie',
      date: '2026-11-10T12:00:00.000Z',
      reimbursementStatus: 'partial',
      reimbursementExpectedAmount: 40,
      reimbursedAmount: 20,
      reimbursementFrom: 'Mutuelle'
    };

    renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        initialTransaction={initialTx}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    const labelInput = screen.getByDisplayValue('Pharmacie');
    await user.clear(labelInput);
    await user.type(labelInput, 'Pharmacie centre');

    await user.click(screen.getByRole('button', { name: /Enregistrer/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        label: 'Pharmacie centre',
        reimbursementStatus: 'partial',
        reimbursementExpectedAmount: 40,
        reimbursementFrom: 'Mutuelle'
      })
    );
  });

  it('uses inputMode="none" for custom keypad and closes keypad when focusing advanced options', () => {
    const { container } = renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    const amountInput = screen.getByLabelText('Montant en euros');
    expect(amountInput).toHaveAttribute('inputmode', 'none');
    expect(screen.getByText('7')).toBeInTheDocument();

    const advancedToggle = screen.getByRole('button', { name: /Options avancées/i });
    fireEvent.click(advancedToggle);
    const notesInput = container.querySelector('textarea');
    expect(notesInput).not.toBeNull();
    fireEvent.focus(notesInput!);

    expect(screen.queryByText('7')).not.toBeInTheDocument();
  });

  it('constrains BottomSheet inner container height with min-h-0', () => {
    render(
      <BottomSheet isOpen onClose={vi.fn()} title="Test Sheet" footer={<button type="button">OK</button>}>
        <p>Contenu</p>
      </BottomSheet>
    );

    const dialog = document.querySelector('dialog.eparnio-sheet');
    expect(dialog).not.toBeNull();
    const innerWrapper = dialog?.firstElementChild as HTMLElement | null;
    expect(innerWrapper?.className).toContain('min-h-0');
  });

  it('renders a Reopen month CTA in MonthlyInsights when period is closed', async () => {
    const user = userEvent.setup();
    const onOpenMonthClosing = vi.fn();
    const analytics = {
      periodId: 'period-1',
      year: 2026,
      month: 11,
      zeroBased: {
        plannedIncome: 2500,
        plannedFixedCharges: 1000,
        plannedVariableEnvelopes: 800,
        plannedSavings: 700,
        remainingToAllocate: 0,
        remainingToLive: 600
      },
      cashFlow: {
        totalInflows: 2500,
        totalOutflows: 1900,
        netCashFlow: 600,
        savingsRate: 28
      },
      allocationRatio: {
        needsPercent: 40,
        wantsPercent: 32,
        savingsPercent: 28,
        needsAmount: 1000,
        wantsAmount: 800,
        savingsAmount: 700
      },
      dailyBudget: {
        remainingToLive: 600,
        daysRemaining: 10,
        dailyAllowance: 60,
        cycleTotalDays: 30,
        daysElapsed: 20,
        isCurrentPeriod: true
      },
      envelopesBreakdown: [],
      monthlyTrend: [],
      envelopesComparison: []
    } as unknown as PeriodAnalytics;

    render(
      <MonthlyInsights
        analytics={analytics}
        isPeriodClosed
        periodClosedAt="2026-11-30T10:00:00.000Z"
        onOpenMonthClosing={onOpenMonthClosing}
      />
    );

    const reopenBtn = screen.getByRole('button', { name: /Rouvrir le mois/i });
    await user.click(reopenBtn);
    expect(onOpenMonthClosing).toHaveBeenCalledTimes(1);
  });

  it('locks RevenuesTab and FixedChargesTab lists when isPeriodClosed is true', () => {
    const { container: revContainer } = render(
      <RevenuesTab
        items={[]}
        summary={SUMMARY}
        isPeriodClosed
        onAddIncome={vi.fn()}
        onEditIncome={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteIncome={vi.fn()}
      />
    );
    expect(revContainer.querySelector('[aria-disabled="true"]')).not.toBeNull();

    const { container: fixedContainer } = render(
      <FixedChargesTab
        items={[]}
        summary={SUMMARY}
        activeBalance={500}
        isPeriodClosed
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onBulkTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );
    expect(fixedContainer.querySelector('[aria-disabled="true"]')).not.toBeNull();
  });

  it('applies safe-area top padding and mobile-friendly input font size in GlobalSearchModal', () => {
    const { container } = render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        onClose={vi.fn()}
        onSelectResult={vi.fn()}
      />
    );

    const header = container.querySelector('.border-b');
    expect(header?.className).toContain('env(safe-area-inset-top)');
    const searchInput = screen.getByRole('searchbox');
    expect(searchInput.className).toContain('text-base');
  });

  it('respects rolloverAmount before triggering overspend micro-coach in EnvelopesTab', () => {
    const envelopeWithRollover: EnvelopeItem = {
      ...ENVELOPE,
      allocatedAmount: 200,
      rolloverAmount: 100,
      spentOrPaidAmount: 250
    };

    render(
      <EnvelopesTab
        items={[envelopeWithRollover]}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    expect(screen.queryByTestId('micro-coach-overspend')).not.toBeInTheDocument();
  });

  it('filters FixedChargesList items to subscriptions when Abonnements tab is selected', async () => {
    const user = userEvent.setup();
    const rent: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-1',
      pillar: 'fixed_charge',
      name: 'Loyer',
      isSubscription: false
    };
    const spotify: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-2',
      pillar: 'fixed_charge',
      name: 'Spotify',
      isSubscription: true
    };

    render(
      <FixedChargesList
        items={[rent, spotify]}
        summary={SUMMARY}
        activeBalance={500}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );

    expect(screen.getByText('Loyer')).toBeInTheDocument();
    expect(screen.getByText('Spotify')).toBeInTheDocument();

    const subsTab = screen.getByRole('tab', { name: /Abonnements/i });
    await user.click(subsTab);

    expect(screen.getAllByText('Spotify').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('Loyer')).not.toBeInTheDocument();
  });

  it('renders empty string instead of 0 when clearing OnboardingStep4Form numeric inputs', () => {
    const setMonthlyIncome = vi.fn();
    render(
      <OnboardingStep4Form
        isCelebrating={false}
        setIsCelebrating={vi.fn()}
        isSaving={false}
        selectedProfile="solo"
        handleSelectProfile={vi.fn()}
        createSharedForCouple={false}
        setCreateSharedForCouple={vi.fn()}
        monthlyIncome={0}
        setMonthlyIncome={setMonthlyIncome}
        fixedAmount={0}
        setFixedAmount={vi.fn()}
        groceriesName="Courses"
        setGroceriesName={vi.fn()}
        groceriesAmount={0}
        setGroceriesAmount={vi.fn()}
        leisureName="Loisirs"
        setLeisureName={vi.fn()}
        leisureAmount={0}
        setLeisureAmount={vi.fn()}
        customEnvelopes={[]}
        handleAddCustomEnvelope={vi.fn()}
        handleUpdateCustomEnvelope={vi.fn()}
        handleRemoveCustomEnvelope={vi.fn()}
        savingsAmount={0}
        setSavingsAmount={vi.fn()}
        savingsGoalPreset="emergency"
        setSavingsGoalPreset={vi.fn()}
        handleAutoAdjustOverBudget={vi.fn()}
        finishOnboarding={vi.fn().mockResolvedValue(undefined)}
        handleFinish={vi.fn().mockResolvedValue(undefined)}
        onPreviousStep={vi.fn()}
      />
    );

    const incomeInput = screen.getByLabelText(/Revenus/i);
    expect(incomeInput).toHaveAttribute('inputmode', 'decimal');
    expect(incomeInput).toHaveValue(null);
    fireEvent.change(incomeInput, { target: { value: '2500' } });
    expect(setMonthlyIncome).toHaveBeenCalledWith(2500);
  });

  it('triggers budget switcher when tapping activeBudgetName in TopHeader', async () => {
    const user = userEvent.setup();
    const onProfileClick = vi.fn();
    const onBudgetSwitcherClick = vi.fn();

    render(
      <TopHeader
        firstName="Alex"
        avatarEmoji="🧑"
        activeBudgetName="Budget Perso"
        onProfileClick={onProfileClick}
        onBudgetSwitcherClick={onBudgetSwitcherClick}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Budget Perso' }));
    expect(onBudgetSwitcherClick).toHaveBeenCalledTimes(1);
    expect(onProfileClick).not.toHaveBeenCalled();
  });

  it('hides the paid check button in CheckableListCard during manage mode', () => {
    const item: EnvelopeItem = {
      ...ENVELOPE,
      pillar: 'fixed_charge',
      name: 'Internet'
    };

    render(
      <CheckableListCard
        item={item}
        isManageMode
        onEdit={vi.fn()}
        onTogglePaid={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { pressed: false })).not.toBeInTheDocument();
  });

  it('keeps grid-cols-5 in BottomNav even when actionSlot is omitted on closed periods', () => {
    const { container } = render(
      <BottomNav activeTab="budget" onChange={vi.fn()} />
    );

    const list = container.querySelector('ul');
    expect(list?.className).toContain('grid-cols-5');
  });

  it('shows a Check income shortcut in ZeroBasedBanner when over-allocated', async () => {
    const user = userEvent.setup();
    const onNavigateToTab = vi.fn();

    render(
      <ZeroBasedBanner
        plannedIncome={2000}
        remainingToAllocate={-150}
        currentTab="enveloppes"
        onNavigateToTab={onNavigateToTab}
      />
    );

    const incomeBtn = screen.getByRole('button', { name: /Vérifier les revenus/i });
    await user.click(incomeBtn);
    expect(onNavigateToTab).toHaveBeenCalledWith('revenus');
  });

  it('requires 2-step confirmation before discarding an offline action and hides raw HTTP verb', async () => {
    const user = userEvent.setup();
    const onDiscardAction = vi.fn();

    render(
      <OfflineQueueSheet
        isOpen
        onClose={vi.fn()}
        isOnline={false}
        isSyncing={false}
        onSyncAll={vi.fn()}
        onRetryAction={vi.fn()}
        onDiscardAction={onDiscardAction}
        actions={[
          {
            id: 'act-1',
            userId: 'u-1',
            method: 'POST',
            url: '/transactions',
            label: 'Boulangerie 4,50 €',
            createdAt: '2026-11-10T12:30:00.000Z',
            status: 'pending',
            retryCount: 0
          }
        ]}
      />
    );

    expect(screen.queryByText(/POST/)).not.toBeInTheDocument();
    const firstDiscardBtn = screen.getByRole('button', { name: /Ignorer|Supprimer/i });
    await user.click(firstDiscardBtn);
    expect(onDiscardAction).not.toHaveBeenCalled();

    const confirmBtn = screen.getByRole('button', { name: /Confirmer/i });
    await user.click(confirmBtn);
    expect(onDiscardAction).toHaveBeenCalledWith('act-1');
  });

  it('renders sticky footer submit buttons in GoalContributionSheet and GoalWithdrawalSheet', () => {
    const goal = {
      id: 'goal-1',
      budgetId: 'b-1',
      name: 'Vacances',
      icon: '🏖️',
      color: '#10B981',
      targetAmount: 1000,
      initialAmount: 200,
      currentAmount: 400,
      totalContributions: 200,
      totalWithdrawals: 0,
      withdrawals: [],
      order: 0
    };

    const { unmount } = render(
      <GoalContributionSheet
        isOpen
        goal={goal}
        currentRemainingToAllocate={0}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(document.querySelector('button[form="goal-contribution-form"]')).not.toBeNull();
    unmount();

    render(
      <GoalWithdrawalSheet
        isOpen
        goal={goal}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(document.querySelector('button[form="goal-withdrawal-form"]')).not.toBeNull();
  });

  it('supports dark mode in InvitePartnerSheet and decimal comma input in ContributionCalculatorSheet', () => {
    const { unmount } = renderWithQueryClient(
      <InvitePartnerSheet isOpen onClose={vi.fn()} onJoined={vi.fn()} />
    );
    const codeInput = screen.getByLabelText(/Code ou lien/i);
    expect(codeInput.className).toContain('dark:bg-slate-800');
    unmount();

    renderWithQueryClient(
      <ContributionCalculatorSheet
        isOpen
        budget={{
          id: 'b-1',
          name: 'Commun',
          type: 'shared',
          ownerId: 'u-1',
          budgetStartDay: 1,
          members: [
            {
              userId: 'u-1',
              displayName: 'Alex',
              avatarEmoji: '🧑',
              role: 'owner',
              color: '#7C3AED',
              declaredMonthlyIncome: 2500,
              joinedAt: '2026-01-01T00:00:00.000Z'
            }
          ],
          contributionMode: 'equal_50_50'
        }}
        defaultTargetAmount={1500}
        onClose={vi.fn()}
      />
    );
    const targetInput = document.getElementById('calc-target-amount');
    expect(targetInput).toHaveAttribute('type', 'text');
    expect(targetInput).toHaveAttribute('inputmode', 'decimal');
    expect(targetInput?.className).toContain('dark:bg-slate-800');
  });

  it('reverts unsaved theme preview when ProfileSheet closes without saving', () => {
    const user = {
      id: 'u-1',
      email: 'alex@example.com',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR' as const,
        theme: 'light' as const,
        language: 'fr' as const,
        budgetStartDay: 1,
        defaultTab: 'depenses' as const
      }
    };

    useAuthStore.setState({ user });
    document.documentElement.classList.remove('dark');

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });
    const { rerender } = render(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen onClose={vi.fn()} />
      </QueryClientProvider>
    );

    // Simulate user previewing dark mode without saving
    document.documentElement.classList.add('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Close sheet without saving
    rerender(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen={false} onClose={vi.fn()} />
      </QueryClientProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('renders validation error in always-visible BottomSheet slot on invalid submit', async () => {
    const user = userEvent.setup();

    renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /Ajouter/i }));
    const alert = screen.getByTestId('bottom-sheet-error');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveAttribute('role', 'alert');
  });

  it('renders TransactionHistory actions below the row instead of crushing narrow viewports', async () => {
    const user = userEvent.setup();
    const tx: TransactionItem = {
      id: 'tx-row-1',
      budgetId: 'b-1',
      budgetPeriodId: 'period-1',
      authorId: 'u-1',
      paidByUserId: 'u-1',
      envelopeId: 'env-1',
      type: 'expense',
      amount: 18.5,
      label: 'Supermarché Bio du Quartier',
      date: '2026-11-10T12:00:00.000Z'
    };

    render(
      <TransactionHistory
        transactions={[tx]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    await user.click(screen.getByText('Supermarché Bio du Quartier'));
    const actionBar = screen.getByTestId('tx-actions-tx-row-1');
    expect(actionBar.className).toContain('border-t');
  });

  it('hides Reconduire button in FixedChargesList when items exist outside manage mode', () => {
    const rent: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-1',
      pillar: 'fixed_charge',
      name: 'Loyer'
    };

    render(
      <FixedChargesList
        items={[rent]}
        summary={SUMMARY}
        activeBalance={500}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { name: /Reconduire le mois précédent/i })).not.toBeInTheDocument();
  });
});
