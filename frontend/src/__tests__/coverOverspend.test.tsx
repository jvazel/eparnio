import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CoverOverspendSheet } from '../features/budget/CoverOverspendSheet';
import type { EnvelopeItem } from '../types/budget.types';
import { computeRebalancePlan } from '../utils/rebalanceSuggestions';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 300,
    spentOrPaidAmount: 340,
    isRecurring: false,
    isPaid: false,
    order: 0,
    ...overrides
  } as EnvelopeItem;
}

describe('Rééquilibrage d’enveloppe en 1 tap — Étape 79', () => {
  it('priorise l’enveloppe tampon (Imprévus) si elle couvre le déficit', () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 340 });
    const resto = makeEnvelope({ id: 'resto', name: 'Restaurants', allocatedAmount: 200, spentOrPaidAmount: 50 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', icon: '🛡️', allocatedAmount: 100, spentOrPaidAmount: 20 });

    const plan = computeRebalancePlan(target, [target, resto, imprevus]);

    expect(plan.deficit).toBe(40);
    expect(plan.canFullyCover).toBe(true);
    expect(plan.recommendedSteps).toHaveLength(1);
    expect(plan.recommendedSteps[0].envelope.id).toBe('imprevus');
    expect(plan.recommendedSteps[0].amount).toBe(40);
    expect(plan.recommendedSteps[0].remainingAfter).toBe(40);
  });

  it('propose un plan multi-enveloppes si aucune source unique ne suffit', () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 380 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', allocatedAmount: 50, spentOrPaidAmount: 0 });
    const loisirs = makeEnvelope({ id: 'loisirs', name: 'Loisirs', allocatedAmount: 60, spentOrPaidAmount: 10 });

    const plan = computeRebalancePlan(target, [target, imprevus, loisirs]);

    expect(plan.deficit).toBe(80);
    expect(plan.canFullyCover).toBe(true);
    expect(plan.recommendedSteps).toHaveLength(2);
    expect(plan.recommendedSteps[0]).toMatchObject({ amount: 50 });
    expect(plan.recommendedSteps[1]).toMatchObject({ amount: 30 });
  });

  it('permet de combler le dépassement en 1 tap depuis CoverOverspendSheet', async () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 325 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', icon: '🛡️', allocatedAmount: 100, spentOrPaidAmount: 10 });
    const onConfirm = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <CoverOverspendSheet
        isOpen
        onClose={onClose}
        targetEnvelope={target}
        allEnvelopes={[target, imprevus]}
        onConfirmTransfer={onConfirm}
      />
    );

    expect(screen.getByText('Combler le dépassement')).toBeInTheDocument();
    const submitBtn = screen.getByRole('button', { name: /Combler \(\+25/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(onConfirm).toHaveBeenCalledWith([{ sourceEnvelopeId: 'imprevus', amount: 25 }]);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
