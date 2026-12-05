import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MonthComparatorSheet } from '../features/analytics/MonthComparatorSheet';
import * as periodService from '../services/period.service';
import type { PeriodWithEnvelopesResponse } from '../types/api.types';

function makePeriodResponse(
  year: number,
  month: number,
  income: number,
  fixed: number,
  coursesSpent: number,
  sortiesSpent: number
): PeriodWithEnvelopesResponse {
  const spentVariables = coursesSpent + sortiesSpent;
  return {
    status: 'ok',
    period: {
      id: `p-${year}-${month}`,
      budgetId: 'b1',
      year,
      month,
      label: `${month}/${year}`,
      startDate: `${year}-${String(month).padStart(2, '0')}-01`,
      endDate: `${year}-${String(month).padStart(2, '0')}-28`,
      summary: {
        plannedIncome: income,
        plannedFixedCharges: fixed,
        plannedEnvelopes: 600,
        plannedSavings: 400,
        spentVariables,
        remainingToAllocate: 0,
        remainingToLive: income - fixed - spentVariables - 400
      }
    },
    envelopes: [
      {
        id: `env-c-${year}-${month}`,
        budgetId: 'b1',
        budgetPeriodId: `p-${year}-${month}`,
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#3B82F6',
        allocatedAmount: 400,
        spentOrPaidAmount: coursesSpent,
        date: `${year}-${String(month).padStart(2, '0')}-01`,
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      {
        id: `env-s-${year}-${month}`,
        budgetId: 'b1',
        budgetPeriodId: `p-${year}-${month}`,
        pillar: 'variable_envelope',
        name: 'Sorties',
        icon: '🍽️',
        color: '#EC4899',
        allocatedAmount: 200,
        spentOrPaidAmount: sortiesSpent,
        date: `${year}-${String(month).padStart(2, '0')}-01`,
        isRecurring: true,
        isPaid: false,
        order: 1
      }
    ]
  };
}

function renderWithQueryClient(ui: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Étape 113 — MonthComparatorSheet (Comparateur libre de 2 mois)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('charge Mois A et Mois B, calcule les écarts, filtre Hausses/Baisses et permet d’inverser ou changer de mois', async () => {
    const spy = vi
      .spyOn(periodService, 'getPeriodByMonth')
      .mockImplementation(async (_budgetId, year, month) => {
        if (year === 2026 && month === 12) {
          return makePeriodResponse(2026, 12, 3500, 1100, 310, 190);
        }
        if (year === 2026 && month === 11) {
          return makePeriodResponse(2026, 11, 3200, 1050, 420, 120);
        }
        return makePeriodResponse(year, month, 3000, 1000, 350, 100);
      });

    renderWithQueryClient(
      <MonthComparatorSheet
        isOpen
        onClose={vi.fn()}
        budgetId="b1"
        initialYear={2026}
        initialMonth={12}
      />
    );

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2026, 12);
      expect(spy).toHaveBeenCalledWith('b1', 2026, 11);
    });

    // Synthèse et enveloppes visibles
    expect(await screen.findByText('Courses')).toBeInTheDocument();
    expect(screen.getByText('Sorties')).toBeInTheDocument();

    // Filtre Hausses : Sorties (+70 €) reste, Courses (-110 €) est masquée
    fireEvent.click(screen.getByRole('button', { name: 'Hausses' }));
    expect(screen.getByText('Sorties')).toBeInTheDocument();
    expect(screen.queryByText('Courses')).not.toBeInTheDocument();

    // Filtre Baisses : Courses (-110 €) reste, Sorties est masquée
    fireEvent.click(screen.getByRole('button', { name: 'Baisses' }));
    expect(screen.getByText('Courses')).toBeInTheDocument();
    expect(screen.queryByText('Sorties')).not.toBeInTheDocument();

    // Raccourci An dernier -> charge décembre 2025
    fireEvent.click(screen.getByRole('button', { name: 'An dernier' }));
    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2025, 12);
    });

    // Inversion des 2 mois
    fireEvent.click(screen.getByRole('button', { name: /Inverser les deux mois/i }));
    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2025, 12);
    });
  });
});
