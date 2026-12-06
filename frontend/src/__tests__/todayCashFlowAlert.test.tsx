import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetTodayView } from '../features/budget/BudgetTodayView';
import * as calendarService from '../services/calendar.service';

const baseForecast: calendarService.CashFlowForecastData = {
  budgetId: 'b1',
  months: 3,
  startDateKey: '2026-03-01',
  endDateKey: '2026-06-01',
  startingBalance: 1000,
  balanceSource: 'checking_account',
  selectedAccountId: null,
  checkingAccounts: [],
  monthlyVariableBudget: 400,
  estimatedNonRecurringIncome: 0,
  autoEstimatedNonRecurringIncome: 0,
  incomeEstimationSource: 'none',
  incomeEstimationMonthsCount: 0,
  minBalance: 500,
  minBalanceDate: '2026-03-20',
  minBalanceWithVariables: 300,
  minBalanceWithVariablesDate: '2026-03-20',
  endBalance: 900,
  endBalanceWithVariables: 600,
  overdraftDaysCount: 0,
  overdraftDaysCountWithVariables: 0,
  points: [],
  majorEvents: [],
};

function renderToday(onGoToCalendar = vi.fn()) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return {
    onGoToCalendar,
    ...render(
      <QueryClientProvider client={client}>
        <BudgetTodayView
          budgetId="b1"
          onGoToCalendar={onGoToCalendar}
          dailyBudget={{
            startDate: '2026-03-01',
            endDate: '2026-03-31',
            referenceDate: '2026-03-16',
            totalDays: 31,
            daysRemaining: 15,
            dailyAmount: 35,
            remainingToLive: 525,
          }}
          remainingToAllocate={0}
          variableEnvelopes={[]}
          fixedCharges={[]}
        />
      </QueryClientProvider>
    ),
  };
}

describe('BudgetTodayView — Alerte Préventive de Trésorerie (Étape 118)', () => {
  it('affiche une alerte découvert rouge avec bouton Voir la courbe', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      ...baseForecast,
      minBalanceWithVariables: -145,
      minBalanceWithVariablesDate: '2026-03-18',
    });

    const { onGoToCalendar } = renderToday();

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Risque de découvert');
      expect(screen.getByRole('alert')).toHaveTextContent('18/03/2026');
    });

    fireEvent.click(screen.getByRole('button', { name: 'Voir la courbe →' }));
    expect(onGoToCalendar).toHaveBeenCalledTimes(1);
  });

  it('affiche une alerte échéance ambre si une grosse échéance périodique arrive sous 30 jours', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      ...baseForecast,
      majorEvents: [
        {
          dateKey: '2026-03-20',
          label: 'Assurance auto',
          emoji: '🚗',
          amount: -600,
          pillar: 'fixed_charge',
          recurrenceFrequency: 'yearly',
          kind: 'periodic',
        },
      ],
    });

    renderToday();

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Échéance à venir');
      expect(screen.getByRole('alert')).toHaveTextContent('Assurance auto');
      expect(screen.getByRole('alert')).toHaveTextContent('20/03/2026');
    });
  });

  it('ne rend aucune alerte si le solde reste positif et aucune échéance sous 30 jours', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue(baseForecast);

    renderToday();

    await waitFor(() => {
      expect(calendarService.fetchCashFlowForecast).toHaveBeenCalled();
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
