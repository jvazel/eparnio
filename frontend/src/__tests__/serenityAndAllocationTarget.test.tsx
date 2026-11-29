import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AllocationDonutCard } from '../features/analytics/AllocationDonut';
import {
  AllocationTargetSheet,
  rebalanceAllocationPercentages
} from '../features/analytics/AllocationTargetSheet';
import { SerenityDetailSheet } from '../features/analytics/SerenityDetailSheet';
import { SerenityScoreCard } from '../features/analytics/SerenityScoreCard';
import type { SerenityScoreAnalytics } from '../types/budget.types';

const sampleSerenity: SerenityScoreAnalytics = {
  status: 'ready',
  score: 76,
  level: 'solide',
  levelLabel: 'Solide',
  levelDescription: 'De très bonnes bases, encore 1 ou 2 ajustements.',
  deltaFromPreviousMonth: 6,
  pillars: [
    {
      key: 'zero_based',
      label: 'Équilibre Base Zéro',
      score: 20,
      maxScore: 20,
      detail: 'Équilibré à 0,00 €'
    },
    {
      key: 'envelopes',
      label: 'Maîtrise des enveloppes',
      score: 16,
      maxScore: 20,
      detail: '1 enveloppe dépassée'
    },
    {
      key: 'allocation',
      label: 'Répartition vs Ma Cible',
      score: 18,
      maxScore: 20,
      detail: 'Aligné avec votre cible 50/30/20'
    },
    {
      key: 'savings',
      label: "Effort d'épargne",
      score: 14,
      maxScore: 20,
      detail: '14 % épargnés (cible 20 %)'
    },
    {
      key: 'runway',
      label: 'Matelas de sécurité',
      score: 8,
      maxScore: 10,
      detail: '2.4 mois de matelas'
    }
  ],
  tips: [
    {
      pillarKey: 'savings',
      message: "Ajoutez 120 € d'épargne ce mois-ci (+6 pts)",
      potentialGain: 6,
      actionTab: 'savings'
    }
  ],
  allocationComparison: {
    target: { preset: 'classic', fixedPct: 50, variablePct: 30, savingsPct: 20 },
    actual: { fixedPct: 52, variablePct: 34, savingsPct: 14 }
  },
  history: [
    { periodId: 'p1', month: 10, year: 2026, label: 'oct. 26', score: 70 },
    { periodId: 'p2', month: 11, year: 2026, label: 'nov. 26', score: 76 }
  ]
};

describe('Étape 87 — Indice de Sérénité & Répartition Cible Personnalisable', () => {
  it('maintient strictement un total de 100 % lors du rééquilibrage automatique', () => {
    const next = rebalanceAllocationPercentages(
      { fixedPct: 50, variablePct: 30, savingsPct: 20 },
      'fixedPct',
      60
    );
    expect(next.fixedPct + next.variablePct + next.savingsPct).toBe(100);
    expect(next.fixedPct).toBe(60);

    const locked = rebalanceAllocationPercentages(
      { fixedPct: 60, variablePct: 25, savingsPct: 15 },
      'savingsPct',
      25,
      'fixedPct'
    );
    expect(locked.fixedPct).toBe(60);
    expect(locked.savingsPct).toBe(25);
    expect(locked.variablePct).toBe(15);
  });

  it('permet de choisir un profil type ou de sauvegarder une cible personnalisée dans AllocationTargetSheet', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <AllocationTargetSheet
        isOpen
        onClose={onClose}
        plannedIncome={3000}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByText(/Loyer élevé/i));
    expect(screen.getByText('65 %')).toBeInTheDocument();
    expect(screen.getByText('25 %')).toBeInTheDocument();
    expect(screen.getByText('10 %')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enregistrer ma cible/i }));
    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        preset: 'tight',
        fixedPct: 65,
        variablePct: 25,
        savingsPct: 10
      });
    });
    expect(onClose).toHaveBeenCalled();
  });

  it('affiche la cible personnalisée et le bouton d’édition dans AllocationDonutCard', () => {
    const onEditTarget = vi.fn();
    render(
      <AllocationDonutCard
        allocation={{
          totalOutflows: 2000,
          plannedIncome: 2500,
          items: [
            {
              key: 'fixed',
              label: 'Fixe',
              color: '#8B5CF6',
              amount: 1200,
              percentage: 60,
              incomeSharePercentage: 48
            },
            {
              key: 'variable',
              label: 'Variable',
              color: '#3B82F6',
              amount: 500,
              percentage: 25,
              incomeSharePercentage: 20
            },
            {
              key: 'savings',
              label: 'Épargne',
              color: '#22C55E',
              amount: 300,
              percentage: 15,
              incomeSharePercentage: 12
            }
          ]
        }}
        allocationTarget={{ preset: 'tight', fixedPct: 65, variablePct: 25, savingsPct: 10 }}
        onEditTarget={onEditTarget}
      />
    );

    expect(screen.getByText(/Cible 65\/25\/10/)).toBeInTheDocument();
    expect(screen.getByText(/\(cible 65%\)/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Modifier ma répartition cible/i }));
    expect(onEditTarget).toHaveBeenCalledTimes(1);
  });

  it('affiche SerenityScoreCard et SerenityDetailSheet avec les 5 piliers et les conseils', () => {
    const onOpenDetail = vi.fn();
    render(<SerenityScoreCard serenityScore={sampleSerenity} onOpenDetail={onOpenDetail} />);

    expect(screen.getByText('76')).toBeInTheDocument();
    expect(screen.getByText('Solide')).toBeInTheDocument();
    expect(screen.getByText(/\+6 pts vs mois dernier/)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Ouvrir le détail de l'indice de sérénité/i })
    );
    expect(onOpenDetail).toHaveBeenCalledTimes(1);

    render(
      <SerenityDetailSheet
        isOpen
        onClose={vi.fn()}
        serenityScore={sampleSerenity}
        onEditAllocationTarget={vi.fn()}
      />
    );

    expect(screen.getByText('76 / 100')).toBeInTheDocument();
    expect(screen.getByText('Équilibre Base Zéro')).toBeInTheDocument();
    expect(screen.getByText(/Réel vs Ma cible \(50\/30\/20\)/)).toBeInTheDocument();
  });
});
