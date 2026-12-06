import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CashFlowProjectionChart } from '../features/budget/CashFlowProjectionChart';
import * as calendarService from '../services/calendar.service';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="recharts-container">{children}</div>
  ),
  LineChart: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  ReferenceLine: () => null,
}));

const sampleCycleCurve: calendarService.CashFlowPoint[] = [
  {
    dateKey: '2026-01-01',
    isToday: true,
    isFuture: false,
    realizedBalance: 500,
    projectedBalance: 500,
    projectedBalanceWithVariablePace: 500,
  },
  {
    dateKey: '2026-01-31',
    isToday: false,
    isFuture: true,
    realizedBalance: null,
    projectedBalance: 800,
    projectedBalanceWithVariablePace: 600,
  },
];

const mockForecast3m: calendarService.CashFlowForecastData = {
  budgetId: 'budget-1',
  months: 3,
  startDateKey: '2026-01-01',
  endDateKey: '2026-04-01',
  startingBalance: 1000,
  balanceSource: 'checking_account',
  selectedAccountId: null,
  checkingAccounts: [{ id: 'acc-1', name: 'Compte Courant', icon: '💳', currentBalance: 1000 }],
  monthlyVariableBudget: 400,
  estimatedNonRecurringIncome: 2400,
  autoEstimatedNonRecurringIncome: 2400,
  incomeEstimationSource: 'average_3m',
  incomeEstimationMonthsCount: 3,
  minBalance: 200,
  minBalanceDate: '2026-02-10',
  minBalanceWithVariables: -145,
  minBalanceWithVariablesDate: '2026-03-18',
  endBalance: 1800,
  endBalanceWithVariables: 600,
  overdraftDaysCount: 0,
  overdraftDaysCountWithVariables: 5,
  points: [
    {
      dateKey: '2026-01-01',
      projectedBalance: 1000,
      projectedBalanceWithVariables: 1000,
      eventsSummary: [],
    },
    {
      dateKey: '2026-03-18',
      projectedBalance: 200,
      projectedBalanceWithVariables: -145,
      eventsSummary: [
        {
          label: 'Assurance auto',
          emoji: '🚗',
          amount: -600,
          pillar: 'fixed_charge',
          recurrenceFrequency: 'yearly',
        },
      ],
    },
  ],
  majorEvents: [
    {
      dateKey: '2026-03-18',
      label: 'Assurance auto',
      emoji: '🚗',
      amount: -600,
      pillar: 'fixed_charge',
      recurrenceFrequency: 'yearly',
      kind: 'periodic',
    },
  ],
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('CashFlowProjectionChart (Multi-mois 3 / 6 / 12 mois)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('bascule sur 3 mois, affiche l’alerte découvert, les échéances majeures et gère le toggle variables', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue(mockForecast3m);

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    expect(screen.getByText('Trésorerie projetée sur le cycle')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 3, undefined, undefined);
      expect(screen.getByRole('alert')).toHaveTextContent('Risque de découvert détecté');
    });

    // Par défaut includeVariablesMultiMonth = true -> minBalanceWithVariables = -145 (< 0)
    expect(screen.getByRole('alert')).toHaveTextContent('18/03/2026');
    expect(screen.getByText('Échéances majeures à venir')).toBeInTheDocument();
    expect(screen.getByText('Assurance auto')).toBeInTheDocument();

    // Désactiver les enveloppes variables -> minBalance = 200 (plus d'alerte découvert)
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('permet de basculer sur 6 mois et 12 mois', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue({ ...mockForecast3m, months: 12 });

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: '12 mois' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 12, undefined, undefined);
      expect(screen.getByText('Projection de solde sur 12 mois')).toBeInTheDocument();
    });
  });

  it('permet de modifier puis réinitialiser le revenu mensuel estimé', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue(mockForecast3m);

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(screen.getByText(/moy\. 3 mois/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Modifier' }));
    const input = screen.getByLabelText('Revenu mensuel estimé');
    fireEvent.change(input, { target: { value: '2000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Appliquer' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 3, undefined, 2000);
    });
  });
});
