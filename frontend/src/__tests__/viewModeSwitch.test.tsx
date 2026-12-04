import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import { ViewModeSwitchCard } from '../features/analytics/ViewModeSwitchCard';

describe('Étape 101 — Unification & Bascule Mode Essentiel ↔ Mode Détaillé', () => {
  it('affiche ViewModeSwitchCard en mode Essentiel et bascule vers Détaillé en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModeSwitchCard budgetViewMode="essential" onSwitchMode={onSwitchMode} />);

    expect(screen.getByText(/Mode Essentiel actif/i)).toBeInTheDocument();
    expect(screen.getByText(/tendances multi-mois/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Passer en mode Détaillé/i }));
    expect(onSwitchMode).toHaveBeenCalledWith('advanced');
  });

  it('affiche ViewModeSwitchCard en mode Détaillé et revient au mode Essentiel en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModeSwitchCard budgetViewMode="advanced" onSwitchMode={onSwitchMode} />);

    expect(screen.getByText(/Mode Détaillé actif/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Revenir au mode Essentiel/i }));
    expect(onSwitchMode).toHaveBeenCalledWith('essential');
  });

  it('synchronise budgetViewMode lors de la sélection d’un preset dans BudgetDashboardConfigSheet', async () => {
    const onSave = vi.fn();
    render(
      <BudgetDashboardConfigSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetViewMode="essential"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Complet/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));

    expect(onSave).toHaveBeenCalledWith(expect.any(Object), 'advanced');
  });
});
