import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { BottomSheet } from '../components/ui/BottomSheet';
import { PastelEnvelopeCard } from '../components/ui/PastelEnvelopeCard';
import { ActivityFeedSheet } from '../features/shared-budget/ActivityFeedSheet';
import type { EnvelopeItem } from '../types/budget.types';

describe('Polish UI/UX Mobile-First — Étape 82', () => {
  it('tronque proprement un prénom long dans TopHeader avec les 4 boutons actifs', () => {
    render(
      <TopHeader
        firstName="Jean-Baptiste-Alexandre"
        activeBudgetName="Budget Commun Vacances 2026"
        onSearchClick={vi.fn()}
        onTogglePrivacyMode={vi.fn()}
        onActivityClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    const greeting = screen.getByText('Bonjour Jean-Baptiste-Alexandre');
    expect(greeting).toHaveClass('truncate');
    expect(screen.getByRole('button', { name: 'Rechercher dans le budget' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Masquer les montants' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Activité du budget commun' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "Changer d'espace budget" })).toBeInTheDocument();
  });

  it('affiche des Skeletons animés dans ActivityFeedSheet en cours de chargement', () => {
    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={[]} isLoading />);
    expect(screen.getByLabelText('Chargement de l’activité')).toBeInTheDocument();
  });

  it('affiche le bouton Combler sur PastelEnvelopeCard en dépassement sans ouvrir le détail', () => {
    const onSelect = vi.fn();
    const onCover = vi.fn();
    const envelope = {
      id: 'env-1',
      budgetId: 'b-1',
      budgetPeriodId: 'p-1',
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 200,
      spentOrPaidAmount: 230,
      isRecurring: false,
      isPaid: false,
      order: 0
    } as EnvelopeItem;

    render(
      <PastelEnvelopeCard
        envelope={envelope}
        onSelect={onSelect}
        onCoverOverspend={onCover}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Combler' }));
    expect(onCover).toHaveBeenCalledWith(envelope);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('ferme BottomSheet sur Escape', () => {
    const onClose = vi.fn();
    render(
      <BottomSheet isOpen onClose={onClose} title="Test tiroir">
        <p>Contenu</p>
      </BottomSheet>
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
