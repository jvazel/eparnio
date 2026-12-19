import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PredictionsSheet } from '../features/budget/PredictionsSheet';
import { getPeriodPredictions } from '../services/period.service';
import type { PeriodPredictionsResult } from '../types/prediction.types';

vi.mock('../services/period.service', () => ({
  getPeriodPredictions: vi.fn()
}));

const mockPredictions: PeriodPredictionsResult = {
  periodId: 'period-1',
  budgetId: 'budget-1',
  hasEnoughHistory: true,
  completedMonthsCount: 4,
  confidence: 'medium',
  landing: {
    daysElapsed: 15,
    daysTotal: 30,
    daysRemaining: 15,
    unpaidFixedChargesRemaining: 450,
    currentRemainingToLive: 900,
    projectedRemainingToLive: 650,
    atRiskEnvelopesCount: 1,
    envelopes: [
      {
        envelopeId: 'env-1',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 350,
        rolloverAmount: 0,
        effectiveBudget: 350,
        currentSpent: 280,
        projectedSpent: 450,
        projectedDelta: -100,
        willOverrun: true,
        estimatedOverrunDate: '2026-04-22',
        confidence: 'medium'
      }
    ]
  },
  nextMonthCalibration: [
    {
      envelopeId: 'env-1',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      currentAllocated: 350,
      suggestedAllocated: 420,
      delta: 70,
      monthsUsed: 4,
      seasonalAdjusted: false,
      reasonCode: 'weighted_median',
      confidence: 'medium'
    }
  ],
  incomeRange: {
    hasVariableIncome: true,
    monthsUsed: 4,
    conservative: 2100,
    median: 2600,
    optimistic: 3100,
    plannedFixedCharges: 1100,
    coversFixedCharges: true,
    safetyMargin: 1000
  },
  hiddenRecurring: [
    {
      key: 'spotify duo',
      label: 'Spotify Duo',
      envelopeId: 'env-2',
      envelopeName: 'Loisirs',
      averageAmount: 15,
      occurrences: 3,
      monthsSpan: 3,
      estimatedDayOfMonth: 12,
      lastDate: '2026-04-12',
      pillar: 'variable_envelope'
    }
  ]
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('PredictionsSheet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche l’atterrissage, le calibrage et permet d’appliquer la sélection', async () => {
    vi.mocked(getPeriodPredictions).mockResolvedValue({
      status: 'ok',
      predictions: mockPredictions
    });
    const onApplyCalibration = vi.fn().mockResolvedValue(undefined);
    const onMarkRecurring = vi.fn().mockResolvedValue(undefined);

    renderWithQuery(
      <PredictionsSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        periodId="period-1"
        onApplyCalibration={onApplyCalibration}
        onMarkRecurring={onMarkRecurring}
      />
    );

    // Onglet Atterrissage par défaut
    expect(await screen.findByText('Courses')).toBeInTheDocument();
    expect(screen.getByText(/15 j restants/i)).toBeInTheDocument();

    // Basculer sur Calibrage et appliquer
    fireEvent.click(screen.getByRole('tab', { name: /Calibrage/i }));
    const applyBtn = await screen.findByRole('button', { name: /Appliquer à cette période \(1\)/i });
    fireEvent.click(applyBtn);

    await waitFor(() => {
      expect(onApplyCalibration).toHaveBeenCalledWith([
        { envelopeId: 'env-1', suggestedAllocated: 420 }
      ]);
    });

    // Basculer sur Revenus & Récurrences et marquer récurrent
    fireEvent.click(screen.getByRole('tab', { name: /Revenus/i }));
    expect(await screen.findByText('Spotify Duo')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Marquer récurrent/i }));

    await waitFor(() => {
      expect(onMarkRecurring).toHaveBeenCalledWith(mockPredictions.hiddenRecurring[0]);
    });
  });

  it('affiche le bandeau Cold Start lorsque l’historique est insuffisant', async () => {
    vi.mocked(getPeriodPredictions).mockResolvedValue({
      status: 'ok',
      predictions: {
        ...mockPredictions,
        hasEnoughHistory: false,
        completedMonthsCount: 1
      }
    });

    renderWithQuery(
      <PredictionsSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        periodId="period-1"
      />
    );

    expect(await screen.findByText(/Apprentissage en cours \(1\/2 mois complets\)/i)).toBeInTheDocument();
  });
});
