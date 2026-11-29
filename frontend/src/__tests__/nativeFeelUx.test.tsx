import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { DonutSummaryCard } from '../components/ui/DonutChart';
import { RingGauge } from '../components/ui/RingGauge';

describe('Finitions UX « App Native » — Étape 86', () => {
  it('marque les montants de RingGauge et DonutSummaryCard avec data-sensitive-amount="true"', () => {
    const { container } = render(
      <div>
        <RingGauge value={420} max={500} label="Reste" />
        <DonutSummaryCard
          title="Revenus"
          total={2500}
          items={[{ id: '1', label: 'Salaire', amount: 2500, color: '#3B82F6' }]}
        />
      </div>
    );

    const sensitiveNodes = container.querySelectorAll('[data-sensitive-amount="true"]');
    expect(sensitiveNodes.length).toBeGreaterThanOrEqual(2);
  });

  it('affiche l’indicateur de chargement et aria-busy sur PeriodSelector quand isLoading=true', () => {
    const { container } = render(
      <PeriodSelector
        label="Novembre 2026"
        isLoading
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />
    );

    expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
    expect(screen.getByLabelText('Chargement de la période')).toBeInTheDocument();
  });
});
