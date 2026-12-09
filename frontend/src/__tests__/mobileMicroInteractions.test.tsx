import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { MobileShell } from '../components/layout/MobileShell';
import type { EnvelopeItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';
import { computeNavBadges } from '../utils/navBadges';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 200,
    spentOrPaidAmount: 0,
    date: '2026-12-01T00:00:00.000Z',
    isRecurring: false,
    isPaid: false,
    order: 0,
    ...overrides
  };
}

describe('Étape 159 — Micro-Interactions Mobile-First (Pull-to-Refresh & Badges BottomNav)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      configurable: true
    });
  });

  it('calcule correctement les badges BottomNav selon les dépassements et échéances ≤ 48h', () => {
    const now = new Date('2026-12-09T12:00:00.000Z');

    // Aucun dépassement ni échéance proche
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-1',
            pillar: 'fixed_charge',
            isPaid: false,
            date: '2026-12-15T00:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 100 })],
        now
      })
    ).toEqual({});

    // Enveloppe >= 85% (warning) + charge fixe payée (ignorée)
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-paid',
            pillar: 'fixed_charge',
            isPaid: true,
            date: '2026-12-10T00:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 175 })],
        now
      })
    ).toEqual({ enveloppes: 'warning' });

    // Enveloppe dépassée (danger) + charge fixe non payée à J+1 (warning)
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-soon',
            pillar: 'fixed_charge',
            isPaid: false,
            date: '2026-12-10T18:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 220 })],
        now
      })
    ).toEqual({ enveloppes: 'danger', depenses: 'warning' });
  });

  it('affiche les pastilles et labels accessibles dans BottomNav', () => {
    render(
      <BottomNav
        activeTab="budget"
        onChange={vi.fn()}
        badges={{ enveloppes: 'danger', depenses: 'warning' }}
      />
    );

    const envBadge = screen.getByTestId('nav-badge-enveloppes');
    expect(envBadge).toHaveAttribute('data-severity', 'danger');

    const depBadge = screen.getByTestId('nav-badge-depenses');
    expect(depBadge).toHaveAttribute('data-severity', 'warning');

    expect(screen.getByRole('button', { name: /Enveloppes — alerte dépassement/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Dépenses — attention requise/i })).toBeInTheDocument();
  });

  it('déclenche onRefresh et le retour haptique léger au Pull-to-Refresh au-dessus du seuil', async () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onRefresh = vi.fn().mockResolvedValue(undefined);

    const { container } = render(
      <MobileShell
        firstName="Johann"
        periodLabel="Décembre 2026"
        activeTab="enveloppes"
        sectionTitle="Dépenses variables"
        sectionDescription="Vos enveloppes"
        onTabChange={vi.fn()}
        onPreviousPeriod={vi.fn()}
        onNextPeriod={vi.fn()}
        onRefresh={onRefresh}
      >
        <div>Contenu</div>
      </MobileShell>
    );

    const shell = container.firstElementChild as HTMLElement;

    // Geste sous le seuil : ne déclenche pas onRefresh
    fireEvent.touchStart(shell, { touches: [{ clientY: 100 }] });
    fireEvent.touchMove(shell, { touches: [{ clientY: 150 }] });
    fireEvent.touchEnd(shell);
    expect(onRefresh).not.toHaveBeenCalled();

    // Geste au-dessus du seuil (delta = 160 * 0.45 = 72 >= 56)
    fireEvent.touchStart(shell, { touches: [{ clientY: 100 }] });
    fireEvent.touchMove(shell, { touches: [{ clientY: 260 }] });
    expect(hapticSpy).toHaveBeenCalledWith('light');
    expect(screen.getByText(/Relâcher pour actualiser/i)).toBeInTheDocument();

    fireEvent.touchEnd(shell);

    await waitFor(() => {
      expect(onRefresh).toHaveBeenCalledTimes(1);
    });
  });
});
