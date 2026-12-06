import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CashFlowProjectionChart } from '../features/budget/CashFlowProjectionChart';
import { applyWhatIfToForecast } from '../features/budget/whatIfForecast';
import * as calendarService from '../services/calendar.service';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="recharts-container">{children}</div>
  ),
  LineChart: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Line: ({ dataKey }: { dataKey?: string }) => <div data-testid={`line-${dataKey}`} />,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  ReferenceLine: () => null,
}));

const samplePoints = [
  { dateKey: '2026-01-01', projectedValue: 1000 },
  { dateKey: '2026-02-01', projectedValue: 900 },
  { dateKey: '2026-03-01', projectedValue: 800 },
  { dateKey: '2026-04-01', projectedValue: 700 },
];

describe('applyWhatIfToForecast (Étape 117)', () => {
  it('détecte un nouveau découvert avec un crédit/abonnement mensuel', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'recurring_expense',
      amount: 300,
    });
    expect(res.simulatedMinBalance).toBeLessThan(0);
    expect(res.triggersNewOverdraft).toBe(true);
    expect(res.simulatedMinBalanceDate).toBe('2026-04-01');
  });

  it('applique un achat ponctuel sans cumul mensuel', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'one_off',
      amount: 500,
    });
    expect(res.points[0].simulatedValue).toBe(500);
    expect(res.simulatedEndBalance).toBe(200);
    expect(res.triggersNewOverdraft).toBe(false);
  });

  it('augmente le solde avec un revenu mensuel simulé', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'recurring_income',
      amount: 200,
    });
    expect(res.simulatedEndBalance).toBeGreaterThan(700);
    expect(res.triggersNewOverdraft).toBe(false);
  });
});

describe('CashFlowProjectionChart — Couplage « Et si… ? » (Étape 117)', () => {
  it('superpose la courbe simulatedValue et affiche le verdict découvert', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      budgetId: 'b1',
      months: 3,
      startDateKey: '2026-01-01',
      endDateKey: '2026-04-01',
      startingBalance: 1000,
      balanceSource: 'checking_account',
      selectedAccountId: null,
      checkingAccounts: [],
      monthlyVariableBudget: 0,
      estimatedNonRecurringIncome: 0,
      autoEstimatedNonRecurringIncome: 0,
      incomeEstimationSource: 'none',
      incomeEstimationMonthsCount: 0,
      minBalance: 700,
      minBalanceDate: '2026-04-01',
      minBalanceWithVariables: 700,
      minBalanceWithVariablesDate: '2026-04-01',
      endBalance: 700,
      endBalanceWithVariables: 700,
      overdraftDaysCount: 0,
      overdraftDaysCountWithVariables: 0,
      points: samplePoints.map((pt) => ({
        dateKey: pt.dateKey,
        projectedBalance: pt.projectedValue,
        projectedBalanceWithVariables: pt.projectedValue,
        eventsSummary: [],
      })),
      majorEvents: [],
    });

    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <CashFlowProjectionChart
          budgetId="b1"
          curve={[
            {
              dateKey: '2026-01-01',
              isToday: true,
              isFuture: false,
              realizedBalance: 1000,
              projectedBalance: 1000,
              projectedBalanceWithVariablePace: 1000,
            },
          ]}
          dailyVariablePace={0}
        />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(screen.getByText(/Simuler un impact/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/Simuler un impact/));
    fireEvent.change(screen.getByLabelText('Montant de la simulation'), {
      target: { value: '300' },
    });

    expect(screen.getByTestId('line-simulatedValue')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Cette simulation fait passer votre solde à'
    );
  });
});
