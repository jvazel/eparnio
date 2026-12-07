import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetTodayView } from '../features/budget/BudgetTodayView';
import type { EnvelopeItem } from '../types/budget.types';
import { getNextUpcomingFixedCharge, selectTopDailyEnvelopes } from '../utils/todayView';

function renderWithQuery(ui: ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: overrides.id ?? 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: overrides.pillar ?? 'variable_envelope',
    name: overrides.name ?? 'Courses',
    icon: overrides.icon ?? '🛒',
    color: overrides.color ?? '#3B82F6',
    allocatedAmount: overrides.allocatedAmount ?? 400,
    spentOrPaidAmount: overrides.spentOrPaidAmount ?? 100,
    date: overrides.date ?? '2026-12-01T00:00:00.000Z',
    isRecurring: false,
    isPaid: overrides.isPaid ?? false,
    order: 0,
    ...overrides
  };
}

describe("Étape 91 — Vue Aujourd'hui (todayView & BudgetTodayView)", () => {
  it('sélectionne en priorité les enveloppes épinglées puis complète jusqu’à 3', () => {
    const envs = [
      makeEnvelope({ id: '1', name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 100 }),
      makeEnvelope({ id: '2', name: 'Sorties', allocatedAmount: 200, spentOrPaidAmount: 180 }),
      makeEnvelope({ id: '3', name: 'Carburant', allocatedAmount: 150, spentOrPaidAmount: 30 }),
      makeEnvelope({ id: '4', name: 'Loisirs', allocatedAmount: 100, spentOrPaidAmount: 0 })
    ];

    const selected = selectTopDailyEnvelopes(envs, ['Loisirs'], 3);
    expect(selected.map((e) => e.name)).toEqual(['Loisirs', 'Sorties', 'Courses']);
  });

  it('retourne la prochaine charge fixe non payée sous 5 jours', () => {
    const ref = new Date('2026-12-01T12:00:00.000Z');
    const charges = [
      makeEnvelope({
        id: 'f1',
        pillar: 'fixed_charge',
        name: 'Internet',
        isPaid: true,
        date: '2026-12-02T00:00:00.000Z'
      }),
      makeEnvelope({
        id: 'f2',
        pillar: 'fixed_charge',
        name: 'Loyer',
        isPaid: false,
        date: '2026-12-03T00:00:00.000Z'
      }),
      makeEnvelope({
        id: 'f3',
        pillar: 'fixed_charge',
        name: 'Assurance',
        isPaid: false,
        date: '2026-12-20T00:00:00.000Z'
      })
    ];

    const next = getNextUpcomingFixedCharge(charges, ref, 5);
    expect(next?.envelope.name).toBe('Loyer');
    expect(next?.daysUntilDue).toBe(2);
  });

  it('affiche le Hero, les 3 enveloppes, la prochaine charge fixe et déclenche les actions', () => {
    const onSelectEnvelopeForExpense = vi.fn();
    const onToggleFixedChargePaid = vi.fn();
    const onOpenQuickAdd = vi.fn();
    const todayIso = new Date().toISOString();

    const variableEnvelopes = [
      makeEnvelope({ id: 'v1', name: 'Courses', allocatedAmount: 400, spentOrPaidAmount: 150 }),
      makeEnvelope({ id: 'v2', name: 'Sorties', allocatedAmount: 150, spentOrPaidAmount: 50 })
    ];
    const fixedCharges = [
      makeEnvelope({
        id: 'f1',
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 850,
        isPaid: false,
        date: todayIso
      })
    ];

    renderWithQuery(
      <BudgetTodayView
        dailyBudget={{
          daysRemaining: 12,
          totalDays: 30,
          dailyAmount: 28.5,
          remainingToLive: 342,
          startDate: todayIso,
          endDate: todayIso,
          referenceDate: todayIso
        }}
        remainingToAllocate={0}
        variableEnvelopes={variableEnvelopes}
        fixedCharges={fixedCharges}
        onSelectEnvelopeForExpense={onSelectEnvelopeForExpense}
        onToggleFixedChargePaid={onToggleFixedChargePaid}
        onOpenQuickAdd={onOpenQuickAdd}
      />
    );

    expect(screen.getByText(/Budget du jour disponible/i)).toBeInTheDocument();
    expect(screen.getByText(/J-12 avant la fin du cycle/i)).toBeInTheDocument();
    expect(screen.getByText(/Équilibre 0 € ✓/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Courses'));
    expect(onSelectEnvelopeForExpense).toHaveBeenCalledWith(variableEnvelopes[0]);

    fireEvent.click(screen.getByRole('button', { name: /Pointer Loyer comme payée/i }));
    expect(onToggleFixedChargePaid).toHaveBeenCalledWith(fixedCharges[0]);

    fireEvent.click(screen.getByRole('button', { name: /Saisir une dépense/i }));
    expect(onOpenQuickAdd).toHaveBeenCalledTimes(1);
  });

  it('affiche les Favoris 1-Tap sur la Vue Aujourd’hui et permet la saisie instantanée + Annuler', async () => {
    const onInstantQuickAdd = vi.fn().mockResolvedValue({ transactionId: 'tx-99' });
    const onUndoInstantQuickAdd = vi.fn().mockResolvedValue(undefined);
    const coursesEnv = makeEnvelope({ id: 'env-1', name: 'Courses', icon: '🛒', allocatedAmount: 400, spentOrPaidAmount: 100 });

    renderWithQuery(
      <BudgetTodayView
        dailyBudget={{
          startDate: '2026-12-01T00:00:00.000Z',
          endDate: '2026-12-31T23:59:59.999Z',
          referenceDate: '2026-12-10T12:00:00.000Z',
          totalDays: 31,
          daysRemaining: 21,
          remainingToLive: 630,
          dailyAmount: 30
        }}
        remainingToAllocate={0}
        variableEnvelopes={[coursesEnv]}
        fixedCharges={[]}
        quickTemplates={[
          { id: 'tpl-1', label: 'Boulangerie', envelopeName: 'Courses', defaultAmount: 4.5, order: 0 }
        ]}
        onInstantQuickAdd={onInstantQuickAdd}
        onUndoInstantQuickAdd={onUndoInstantQuickAdd}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Boulangerie/i }));
    expect(onInstantQuickAdd).toHaveBeenCalledTimes(1);

    const toast = await screen.findByRole('status');
    expect(toast).toHaveTextContent(/Boulangerie/);

    fireEvent.click(screen.getByRole('button', { name: /Annuler/i }));
    expect(onUndoInstantQuickAdd).toHaveBeenCalledWith('tx-99');
  });
});
