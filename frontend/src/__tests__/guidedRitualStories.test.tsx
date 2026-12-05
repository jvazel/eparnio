import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StoryDeck } from '../components/ui/StoryDeck';
import { WeeklyDigestSheet } from '../features/analytics/WeeklyDigestSheet';
import { MonthClosingWizard } from '../features/budget/MonthClosingWizard';
import type { WeeklyDigestResult } from '../services/weeklyHabit.service';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../types/budget.types';

const sampleDigest: WeeklyDigestResult = {
  periodId: 'p-1',
  periodLabel: 'Novembre 2025',
  monthProgressPercent: 60,
  daysRemaining: 12,
  remainingToLive: 480,
  dailyAllowance: 40,
  rhythmStatus: 'serene',
  positiveNote: 'Beau rythme cette semaine !',
  upcomingFixedTotal: 19.99,
  upcomingFixedCharges: [
    {
      id: 'fc-1',
      periodId: 'p-1',
      name: 'Internet Fibre',
      icon: '🌐',
      color: '#3B82F6',
      amount: 19.99,
      dueDate: '2025-11-20T00:00:00.000Z'
    }
  ],
  envelopesToWatch: [
    {
      id: 'env-1',
      name: 'Courses',
      icon: '🛒',
      color: '#22C55E',
      allocatedAmount: 400,
      spentAmount: 320,
      remainingAmount: 80,
      consumedPercent: 80
    }
  ]
};

const samplePeriod: BudgetPeriod = {
  id: 'p-nov',
  budgetId: 'b-1',
  year: 2025,
  month: 11,
  label: 'Novembre 2025',
  startDate: '2025-11-01T00:00:00.000Z',
  endDate: '2025-11-30T23:59:59.999Z',
  summary: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 1000,
    plannedSavings: 800,
    spentVariables: 850,
    remainingToAllocate: 0,
    remainingToLive: 150
  }
};

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-nov',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#22C55E',
    allocatedAmount: 500,
    spentOrPaidAmount: 350,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 0
  }
];

const sampleGoals: SavingsGoalItem[] = [
  {
    id: 'goal-1',
    budgetId: 'b-1',
    name: 'Vacances',
    icon: '✈️',
    color: '#3B82F6',
    targetAmount: 2000,
    initialAmount: 0,
    currentAmount: 500,
    order: 0
  }
];

describe('Étape 107 — Rituels guidés en format Stories', () => {
  it('navigue dans StoryDeck au clic et au clavier (ArrowRight / ArrowLeft)', async () => {
    const user = userEvent.setup();
    const onChangeIndex = vi.fn();

    render(
      <StoryDeck
        slides={[
          { id: 's1', tone: 'emerald', title: 'Slide 1', content: <p>Contenu 1</p> },
          { id: 's2', tone: 'sky', title: 'Slide 2', content: <p>Contenu 2</p> }
        ]}
        activeIndex={0}
        onChangeIndex={onChangeIndex}
      />
    );

    expect(screen.getByText('Slide 1')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(onChangeIndex).toHaveBeenCalledWith(1);

    fireEvent.keyDown(screen.getByTestId('story-deck'), { key: 'ArrowRight' });
    expect(onChangeIndex).toHaveBeenCalledTimes(2);
  });

  it('parcourt les 3 stories de WeeklyDigestSheet et permet le pointage 1 tap', async () => {
    const user = userEvent.setup();
    const onMarkPaid = vi.fn();
    const onClose = vi.fn();

    render(
      <WeeklyDigestSheet
        isOpen
        onClose={onClose}
        digest={sampleDigest}
        onMarkFixedChargePaid={onMarkPaid}
      />
    );

    // Slide 1/3 : Cap de la semaine
    expect(screen.getByTestId('story-slide-weekly-cap')).toBeInTheDocument();
    expect(screen.getByText('Beau rythme cette semaine !')).toBeInTheDocument();

    // Slide 2/3 : Charges 7 jours + pointage ✓
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-weekly-fixed')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Pointer Internet Fibre/i }));
    expect(onMarkPaid).toHaveBeenCalledWith('p-1', 'fc-1');

    // Slide 3/3 : Enveloppes + bouton final
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-weekly-envelopes')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /bonne semaine/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('parcourt les 4 stories de MonthClosingWizard et confirme la clôture ou bascule en mode détaillé', async () => {
    const user = userEvent.setup();
    const onConfirmClose = vi.fn().mockResolvedValue(undefined);

    render(
      <MonthClosingWizard
        isOpen
        onClose={vi.fn()}
        period={samplePeriod}
        envelopes={sampleEnvelopes}
        goals={sampleGoals}
        onConfirmClose={onConfirmClose}
      />
    );

    // Slide 1/4 : Ce qui a bien marché
    expect(screen.getByTestId('story-slide-closing-wins')).toBeInTheDocument();

    // Slide 2/4 : Enveloppe à ajuster
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-closing-adjust')).toBeInTheDocument();

    // Slide 3/4 : Décision sur le surplus
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-closing-surplus')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Remettre les enveloppes à zéro/i }));

    // Slide 4/4 : Confirmation
    await user.click(screen.getByRole('button', { name: 'Suivant' }));
    expect(screen.getByTestId('story-slide-closing-confirm')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Clôturer et démarrer/i }));
    expect(onConfirmClose).toHaveBeenCalledTimes(1);

    // Bascule vers mode détaillé
    await user.click(screen.getByRole('button', { name: /Passer en mode détaillé/i }));
    expect(screen.getByRole('button', { name: /Revenir aux Stories guidées/i })).toBeInTheDocument();
  });
});
