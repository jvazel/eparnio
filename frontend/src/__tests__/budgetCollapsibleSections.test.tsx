import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BudgetKpiStrip } from '../features/analytics/BudgetKpiStrip';
import {
  COLLAPSIBLE_SECTION_STORAGE_PREFIX,
  CollapsibleSection
} from '../features/analytics/CollapsibleSection';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import type { EnvelopeItem, PeriodAnalytics } from '../types/budget.types';

const sampleAnalytics: PeriodAnalytics = {
  periodId: 'period-1',
  budgetId: 'budget-1',
  budgetType: 'personal',
  cashFlow: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 1200,
    spentVariables: 400,
    plannedSavings: 600,
    remainingToLive: 800
  },
  dailyBudget: {
    startDate: '2025-11-01T00:00:00.000Z',
    endDate: '2025-11-30T23:59:59.999Z',
    referenceDate: '2025-11-11T12:00:00.000Z',
    totalDays: 30,
    daysRemaining: 20,
    remainingToLive: 800,
    dailyAmount: 40
  },
  allocation: {
    totalOutflows: 2200,
    plannedIncome: 3000,
    items: [
      { key: 'fixed', label: 'Fixe', color: '#8B5CF6', amount: 1200, percentage: 54.5, incomeSharePercentage: 40 },
      { key: 'variable', label: 'Variable', color: '#3B82F6', amount: 400, percentage: 18.2, incomeSharePercentage: 13.3 },
      { key: 'savings', label: 'Épargne', color: '#22C55E', amount: 600, percentage: 27.3, incomeSharePercentage: 20 }
    ]
  },
  zeroBased: {
    plannedIncome: 3000,
    totalAllocated: 3000,
    remainingToAllocate: 0,
    isBalanced: true
  },
  memberBreakdown: [],
  serenityScore: {
    status: 'ready',
    score: 84,
    level: 'serein',
    levelLabel: 'Serein',
    levelDescription: 'Budget bien maîtrisé',
    deltaFromPreviousMonth: 4,
    pillars: [],
    allocationComparison: {
      actual: { fixedPct: 40, variablePct: 40, savingsPct: 20 },
      target: { fixedPct: 50, variablePct: 30, savingsPct: 20, preset: 'classic' }
    },
    tips: [],
    history: []
  }
};

const envelopeAtRisk: EnvelopeItem = {
  id: 'env-risk',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#22C55E',
  allocatedAmount: 400,
  spentOrPaidAmount: 380,
  isRecurring: false,
  isPaid: false,
  date: '2025-11-01T00:00:00.000Z',
  order: 0
};

afterEach(() => {
  sessionStorage.clear();
  vi.clearAllMocks();
});

describe('Étape 103 — BudgetKpiStrip & CollapsibleSection', () => {
  it('affiche les KPIs essentiels en mode Essentiel et ajoute Sérénité + Solde en mode Détaillé', async () => {
    const user = userEvent.setup();
    const onSelectSerenity = vi.fn();
    const onSelectReconcile = vi.fn();

    const { rerender } = render(
      <BudgetKpiStrip
        analytics={sampleAnalytics}
        budgetViewMode="essential"
        activeBalance={1450}
        showCheckingKpi
        onSelectSerenity={onSelectSerenity}
        onSelectReconcile={onSelectReconcile}
      />
    );

    expect(screen.getByTestId('budget-kpi-strip')).toBeInTheDocument();
    expect(screen.getByText('Reste à vivre')).toBeInTheDocument();
    expect(screen.getByText('Budget / jour')).toBeInTheDocument();
    expect(screen.getByText('0 € ✓')).toBeInTheDocument();
    expect(screen.queryByText('84/100')).not.toBeInTheDocument();
    expect(screen.queryByText('Solde estimé')).not.toBeInTheDocument();

    rerender(
      <BudgetKpiStrip
        analytics={sampleAnalytics}
        budgetViewMode="advanced"
        activeBalance={1450}
        showCheckingKpi
        onSelectSerenity={onSelectSerenity}
        onSelectReconcile={onSelectReconcile}
      />
    );

    await user.click(screen.getByRole('button', { name: /Sérénité/i }));
    expect(onSelectSerenity).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Solde estimé/i }));
    expect(onSelectReconcile).toHaveBeenCalledTimes(1);
  });

  it('persiste l’état ouvert/plié de CollapsibleSection dans sessionStorage et affiche le badge d’alerte', async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <CollapsibleSection
        sectionId="health"
        title="Santé & Enveloppes"
        icon={<span>❤️</span>}
        summary="Répartition, enveloppes et sérénité"
        alertBadge="2 alertes"
        defaultOpen={false}
      >
        <div>Contenu santé</div>
      </CollapsibleSection>
    );

    const toggleBtn = screen.getByRole('button', { name: /Santé & Enveloppes/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('2 alertes')).toBeInTheDocument();
    expect(screen.queryByText('Contenu santé')).not.toBeInTheDocument();

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Contenu santé')).toBeInTheDocument();
    expect(sessionStorage.getItem(`${COLLAPSIBLE_SECTION_STORAGE_PREFIX}health`)).toBe('true');

    unmount();
    render(
      <CollapsibleSection
        sectionId="health"
        title="Santé & Enveloppes"
        icon={<span>❤️</span>}
        defaultOpen={false}
      >
        <div>Contenu santé</div>
      </CollapsibleSection>
    );
    expect(screen.getByText('Contenu santé')).toBeInTheDocument();
  });

  it('affiche le mode Essentiel sans accordéon et affiche le badge d’alerte + Outils en mode Détaillé', async () => {
    const user = userEvent.setup();
    const onOpenWhatIf = vi.fn();
    const onOpenWrapped = vi.fn();

    const { rerender } = render(
      <MonthlyInsights
        analytics={sampleAnalytics}
        envelopes={[envelopeAtRisk]}
        budgetViewMode="essential"
        onOpenWhatIf={onOpenWhatIf}
        onOpenWrapped={onOpenWrapped}
      />
    );

    expect(screen.queryByTestId('budget-kpi-strip')).not.toBeInTheDocument();
    expect(screen.queryByTestId('collapsible-section-health')).not.toBeInTheDocument();
    expect(screen.getByText("Entrées et sorties d'argent")).toBeInTheDocument();

    rerender(
      <MonthlyInsights
        analytics={sampleAnalytics}
        envelopes={[envelopeAtRisk]}
        budgetViewMode="advanced"
        onOpenWhatIf={onOpenWhatIf}
        onOpenWrapped={onOpenWrapped}
      />
    );

    expect(screen.getByTestId('budget-kpi-strip')).toBeInTheDocument();

    expect(screen.getByRole('tab', { name: /Essentiel/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Santé/i })).toBeInTheDocument();
    expect(screen.getByText('1 alerte')).toBeInTheDocument();

    const toolsTab = screen.getByRole('tab', { name: /Outils/i });
    await user.click(toolsTab);
    await user.click(screen.getByRole('button', { name: /Simuler un achat/i }));
    await user.click(screen.getByRole('button', { name: /Bilan annuel/i }));

    expect(onOpenWhatIf).toHaveBeenCalledTimes(1);
    expect(onOpenWrapped).toHaveBeenCalledTimes(1);
  });
});
