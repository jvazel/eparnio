import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeRecalibrationCard } from '../features/analytics/EnvelopeRecalibrationCard';

describe('Étape 88 — EnvelopeRecalibrationCard', () => {
  it('affiche les suggestions de recalibrage et applique un nouveau plafond en 1 tap', async () => {
    const onApply = vi.fn().mockResolvedValue(undefined);

    render(
      <EnvelopeRecalibrationCard
        suggestions={[
          {
            envelopeId: 'env-1',
            name: 'Courses',
            icon: '🛒',
            color: '#16A34A',
            currentAllocated: 300,
            average3mSpent: 412,
            suggestedAllocated: 410,
            deltaAmount: 110,
            deltaPercent: 37,
            direction: 'underestimated',
            historyMonthsCount: 3
          }
        ]}
        onApplySuggestion={onApply}
      />
    );

    expect(screen.getByText('Recalibrage intelligent')).toBeInTheDocument();
    expect(screen.getByText('Courses')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Appliquer' }));

    await waitFor(() => {
      expect(onApply).toHaveBeenCalledWith('env-1', 410);
    });
    expect(screen.getByText('Appliqué')).toBeInTheDocument();
  });
});
