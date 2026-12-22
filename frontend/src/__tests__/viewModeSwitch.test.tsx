import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import { ViewModePillBar } from '../features/analytics/ViewModePillBar';

describe('Étape 101 — Unification & Bascule Mode Essentiel ↔ Mode Détaillé', () => {
  it('affiche ViewModePillBar en mode Essentiel et bascule vers Détaillé en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModePillBar budgetViewMode="essential" onSwitchMode={onSwitchMode} />);

    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });

    expect(essentialBtn).toHaveAttribute('aria-pressed', 'true');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(detailedBtn);
    expect(onSwitchMode).toHaveBeenCalledWith('advanced');
  });

  it('affiche ViewModePillBar en mode Détaillé et revient au mode Essentiel en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModePillBar budgetViewMode="advanced" onSwitchMode={onSwitchMode} />);

    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });

    expect(essentialBtn).toHaveAttribute('aria-pressed', 'false');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(essentialBtn);
    expect(onSwitchMode).toHaveBeenCalledWith('essential');
  });

  it('ouvre la personnalisation du tableau de bord depuis ViewModePillBar', () => {
    const onOpenCustomize = vi.fn();
    render(
      <ViewModePillBar
        budgetViewMode="essential"
        onSwitchMode={vi.fn()}
        onOpenCustomize={onOpenCustomize}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Personnaliser/i }));
    expect(onOpenCustomize).toHaveBeenCalledTimes(1);
  });

  it('affiche les sous-onglets et cartes d’analyse dans BudgetDashboardConfigSheet et enregistre', async () => {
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

    expect(screen.getByText('Sous-onglets affichés')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Essentiel/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Santé/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('switch', { name: /Calendrier/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));

    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
