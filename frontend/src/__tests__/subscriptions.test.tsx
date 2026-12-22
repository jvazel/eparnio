import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { SubscriptionsSummaryCard } from '../features/budget/SubscriptionsSummaryCard';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';
import {
  computeAnnualizedCost,
  isLikelySubscriptionName,
  summarizeSubscriptions
} from '../utils/subscriptionUtils';

const sampleSummary: BudgetPeriodSummary = {
  plannedIncome: 3000,
  plannedFixedCharges: 1100,
  plannedEnvelopes: 800,
  plannedSavings: 400,
  spentVariables: 200,
  remainingToAllocate: 700,
  remainingToLive: 1300
};

const sampleFixedCharges: EnvelopeItem[] = [
  {
    id: 'fc-loyer',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Loyer',
    icon: '🏠',
    color: '#8B5CF6',
    allocatedAmount: 900,
    spentOrPaidAmount: 900,
    date: '2026-12-01T12:00:00.000Z',
    isRecurring: true,
    isSubscription: false,
    recurrenceFrequency: 'monthly',
    isPaid: true,
    order: 0
  },
  {
    id: 'fc-netflix',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Netflix',
    icon: '🍿',
    color: '#EF4444',
    allocatedAmount: 13.49,
    spentOrPaidAmount: 0,
    date: '2026-12-05T12:00:00.000Z',
    isRecurring: true,
    isSubscription: true,
    recurrenceFrequency: 'monthly',
    isPaid: false,
    order: 1
  },
  {
    id: 'fc-prime',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Amazon Prime',
    icon: '📦',
    color: '#3B82F6',
    allocatedAmount: 69.9,
    spentOrPaidAmount: 69.9,
    date: '2026-12-10T12:00:00.000Z',
    isRecurring: true,
    isSubscription: true,
    recurrenceFrequency: 'yearly',
    isPaid: true,
    order: 2
  }
];

describe('Étape 95 — Vue Dédiée Abonnements (coût annuel & simulateur)', () => {
  it('détecte les libellés d’abonnements et calcule les coûts annuels par fréquence', () => {
    expect(isLikelySubscriptionName('Netflix Standard')).toBe(true);
    expect(isLikelySubscriptionName('Basic-Fit Duo')).toBe(true);
    expect(isLikelySubscriptionName('Loyer appartement')).toBe(false);

    expect(computeAnnualizedCost(13.49, 'monthly')).toBe(161.88);
    expect(computeAnnualizedCost(30, 'quarterly')).toBe(120);
    expect(computeAnnualizedCost(50, 'semiannual')).toBe(100);
    expect(computeAnnualizedCost(69.9, 'yearly')).toBe(69.9);

    const summary = summarizeSubscriptions(sampleFixedCharges, 3000);
    expect(summary.count).toBe(2);
    expect(summary.totalAnnual).toBe(231.78);
    expect(summary.items[0]?.envelope.name).toBe('Netflix');
  });

  it('affiche la synthèse annuelle et simule les économies de résiliation', async () => {
    const user = userEvent.setup();
    render(
      <SubscriptionsSummaryCard
        fixedCharges={sampleFixedCharges}
        plannedIncome={3000}
      />
    );

    expect(screen.getByText(/231,78\s*€/)).toBeInTheDocument();
    expect(screen.getByText(/Simulateur de résiliation/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Netflix/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/161,88/);
  });

  it('expose l’onglet Abonnements (2) dans FixedChargesList', async () => {
    const user = userEvent.setup();
    render(
      <FixedChargesList
        items={sampleFixedCharges}
        summary={sampleSummary}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /Tout voir/i }));
    expect(screen.getByRole('button', { name: 'Toutes' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'À venir' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Payées' })).toBeInTheDocument();
  });
});
