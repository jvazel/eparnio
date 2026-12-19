import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import {
  ALL_DASHBOARD_WIDGET_IDS,
  isDashboardWidgetVisible,
  resolveDashboardLayout
} from '../features/analytics/dashboardWidgets';

describe('Étape 90 — Dashboard modulable (dashboardWidgets & BudgetDashboardConfigSheet)', () => {
  it('résout les presets par défaut selon budgetViewMode et intègre les nouveaux widgets', () => {
    const essential = resolveDashboardLayout(undefined, 'essential');
    expect(essential.isCustom).toBe(false);
    expect(essential.visibleOrder).toContain('cash_flow');
    expect(essential.visibleOrder).toContain('daily_budget');
    expect(essential.visibleOrder).toContain('zero_based_banner');
    expect(essential.visibleOrder).not.toContain('allocation_donut');
    expect(essential.visibleOrder).not.toContain('serenity_score');
    expect(essential.visibleOrder).not.toContain('trends');

    const advanced = resolveDashboardLayout(undefined, 'advanced');
    expect(advanced.isCustom).toBe(false);
    expect(advanced.visibleOrder).toContain('allocation_donut');
    expect(advanced.visibleOrder).toContain('serenity_score');
    expect(advanced.visibleOrder).toContain('envelope_recalibration');
    expect(advanced.visibleOrder).toContain('trends');
    expect(advanced.visibleOrder).not.toContain('habit_milestones');
    expect(advanced.visibleOrder).not.toContain('weekly_digest');

    const custom = resolveDashboardLayout(
      {
        order: ['daily_budget', 'cash_flow', 'daily_budget'],
        hidden: ['trends'],
        hiddenSubViews: ['patrimoine']
      },
      'essential'
    );
    expect(custom.isCustom).toBe(true);
    expect(custom.order[0]).toBe('daily_budget');
    expect(custom.order[1]).toBe('cash_flow');
    expect(custom.order.length).toBe(ALL_DASHBOARD_WIDGET_IDS.length);
    expect(isDashboardWidgetVisible('trends', { hidden: ['trends'] }, 'advanced')).toBe(false);
    expect(isDashboardWidgetVisible('cash_flow', { hidden: ['trends'] }, 'advanced')).toBe(true);
  });

  it('permet de masquer une carte, réordonner, masquer Calendrier et enregistrer', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={onClose}
        budgetViewMode="advanced"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    // Masquer le sous-onglet Calendrier
    fireEvent.click(screen.getByRole('switch', { name: 'Calendrier' }));

    // Monter "Budget quotidien" en 1re position (onglet Essentiel actif par défaut)
    fireEvent.click(screen.getByRole('button', { name: 'Monter Budget quotidien' }));

    // Basculer sur l'onglet Tendances pour masquer "Tendances multi-mois"
    fireEvent.click(screen.getByRole('tab', { name: /Tendances/i }));
    fireEvent.click(screen.getByRole('switch', { name: /Masquer Tendances multi-mois/i }));

    // Enregistrer
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer la disposition/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    const saved = onSave.mock.calls[0]?.[0];
    expect(saved.order[0]).toBe('daily_budget');
    expect(saved.hidden).toContain('trends');
    expect(saved.hiddenSubViews).toEqual(['calendrier']);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('permet de réinitialiser la disposition par défaut', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={onClose}
        budgetViewMode="essential"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Réinitialiser par défaut/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledWith(null));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
