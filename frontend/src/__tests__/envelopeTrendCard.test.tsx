import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeTrendCard } from '../features/transactions/EnvelopeTrendCard';
import type { EnvelopeHistoryResponse } from '../services/envelope.service';

const sampleHistory: EnvelopeHistoryResponse = {
  status: 'ok',
  months: 6,
  monthsWithData: 3,
  averageSpent: 320,
  minSpent: 280,
  maxSpent: 360,
  points: [
    { year: 2026, month: 10, label: 'Oct', allocatedAmount: 350, spentAmount: 280, isCurrent: false },
    { year: 2026, month: 11, label: 'Nov', allocatedAmount: 350, spentAmount: 360, isCurrent: false },
    { year: 2026, month: 12, label: 'Déc', allocatedAmount: 350, spentAmount: 320, isCurrent: true }
  ]
};

describe('EnvelopeTrendCard (Étape 175)', () => {
  it('ne s’affiche pas lorsqu’il y a moins de 2 mois de données', () => {
    const { container } = render(
      <EnvelopeTrendCard
        history={{ ...sampleHistory, monthsWithData: 1, points: [sampleHistory.points[2]] }}
        months={6}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('affiche la moyenne mensuelle, la sparkline et permet de sélectionner un mois', () => {
    render(<EnvelopeTrendCard history={sampleHistory} months={6} accentColor="#7C3AED" />);

    expect(screen.getByTestId('envelope-trend-card')).toBeInTheDocument();
    expect(screen.getByText(/Tendance \(6 mois\)/i)).toBeInTheDocument();
    expect(screen.getByTestId('envelope-trend-selected')).toHaveTextContent('Déc 2026 (en cours)');

    fireEvent.click(screen.getByRole('button', { name: 'Oct' }));
    expect(screen.getByTestId('envelope-trend-selected')).toHaveTextContent('Oct 2026');
  });

  it('déclenche onChangeMonths lors du passage de 6M à 12M', () => {
    const onChangeMonths = vi.fn();
    render(
      <EnvelopeTrendCard
        history={sampleHistory}
        months={6}
        onChangeMonths={onChangeMonths}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: '12M' }));
    expect(onChangeMonths).toHaveBeenCalledWith(12);
  });
});
