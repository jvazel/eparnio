import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GoalForecastSheet } from '../features/savings/GoalForecastSheet';
import { computeGoalForecast } from '../utils/goalForecast';

describe('Étape 89 — computeGoalForecast & GoalForecastSheet', () => {
  it('calcule la date estimée d’atteinte et le gain de mois en simulation', () => {
    const ref = new Date('2026-11-15T12:00:00Z');
    const base = computeGoalForecast({
      targetAmount: 2000,
      currentAmount: 500,
      monthlySaved: 150,
      referenceDate: ref
    });

    expect(base.status).toBe('projected');
    expect(base.monthsRemaining).toBe(10);
    expect(base.estimatedDateLabel).toBe('sept. 2027');

    const sim = computeGoalForecast({
      targetAmount: 2000,
      currentAmount: 500,
      monthlySaved: 150,
      simulatedMonthlyAmount: 250,
      referenceDate: ref
    });

    expect(sim.monthsRemaining).toBe(6);
    expect(sim.monthsSavedVsBase).toBe(4);
    expect(sim.estimatedDateLabel).toBe('mai 2027');
  });

  it('gère les cas limites (objectif atteint et rythme nul)', () => {
    const reached = computeGoalForecast({
      targetAmount: 1000,
      currentAmount: 1000,
      monthlySaved: 100
    });
    expect(reached.status).toBe('reached');

    const noPace = computeGoalForecast({
      targetAmount: 1000,
      currentAmount: 200,
      monthlySaved: 0
    });
    expect(noPace.status).toBe('no_pace');
    expect(noPace.estimatedDateLabel).toBeNull();
  });

  it('permet de simuler un versement mensuel dans GoalForecastSheet', () => {
    const onApply = vi.fn();
    const onClose = vi.fn();

    render(
      <GoalForecastSheet
        isOpen
        onClose={onClose}
        monthlySaved={100}
        onApplyContribution={onApply}
        goal={{
          id: 'g1',
          budgetId: 'b1',
          name: 'Voyage Bali',
          icon: '✈️',
          color: '#3B82F6',
          targetAmount: 2000,
          initialAmount: 0,
          currentAmount: 500,
          order: 0
        }}
      />
    );

    expect(screen.getByText(/Simuler · Voyage Bali/)).toBeInTheDocument();
    const plusBtn = screen.getByRole('button', {
      name: /Augmenter le versement simulé de 10 €/i
    });
    fireEvent.click(plusBtn);

    expect(screen.getByText(/\+10 €/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Faire un versement maintenant/i }));
    expect(onClose).toHaveBeenCalled();
    expect(onApply).toHaveBeenCalled();
  });
});
