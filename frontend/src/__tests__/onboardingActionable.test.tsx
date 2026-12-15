import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ActivationChecklistCard } from '../features/analytics/ActivationChecklistCard';
import { OnboardingWizard } from '../features/auth/OnboardingWizard';
import { useAuthStore } from '../store/useAuthStore';
import { GettingStartedMiniBar } from '../features/analytics/GettingStartedMiniBar';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import type { BudgetPeriodSummary } from '../types/budget.types';
import type { GettingStartedChecklistResult } from '../utils/progressiveDisclosure';

const EMPTY_SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Étape 100 — Premier Lancement & Onboarding Actionnable', () => {
  it('affiche GettingStartedMiniBar et navigue vers la prochaine étape non complétée', () => {
    const onNavigate = vi.fn();
    const onDismiss = vi.fn();
    const checklist: GettingStartedChecklistResult = {
      completedCount: 1,
      totalCount: 4,
      isComplete: false,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: false, targetTab: 'depenses' },
        { id: 'envelopes', done: false, targetTab: 'enveloppes' },
        { id: 'zero_based', done: false, targetTab: 'budget' }
      ]
    };

    render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={onNavigate}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText(/Premiers pas 1\/4/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Ajouter une charge fixe/i));
    expect(onNavigate).toHaveBeenCalledWith('depenses');

    fireEvent.click(screen.getByRole('button', { name: /Masquer les premiers pas/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('ne rend rien dans GettingStartedMiniBar lorsque la checklist est complète', () => {
    const checklist: GettingStartedChecklistResult = {
      completedCount: 4,
      totalCount: 4,
      isComplete: true,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: true, targetTab: 'depenses' },
        { id: 'envelopes', done: true, targetTab: 'enveloppes' },
        { id: 'zero_based', done: true, targetTab: 'budget' }
      ]
    };

    const { container } = render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={vi.fn()}
        onDismiss={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('propose des chips 1-tap dans l’état vide de EnvelopesList', () => {
    const onAddEnvelope = vi.fn();
    const onAddEnvelopePreset = vi.fn();

    renderWithQuery(
      <EnvelopesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddEnvelope={onAddEnvelope}
        onAddEnvelopePreset={onAddEnvelopePreset}
        onSelectEnvelope={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Courses/i }));
    expect(onAddEnvelopePreset).toHaveBeenCalledWith({
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6'
    });
  });

  it('propose des chips 1-tap dans l’état vide de FixedChargesList', () => {
    const onAddFixedCharge = vi.fn();
    const onAddFixedChargePreset = vi.fn();

    renderWithQuery(
      <FixedChargesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddFixedCharge={onAddFixedCharge}
        onAddFixedChargePreset={onAddFixedChargePreset}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Loyer/i }));
    expect(onAddFixedChargePreset).toHaveBeenCalledWith({
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      isRecurring: true
    });
  });

  it('affiche une alerte rouge en cas de dépassement dans le simulateur étape 4 et permet un ajustement automatique', () => {
    renderWithQuery(<OnboardingWizard />);

    // Étape 1 -> 2 -> 3 -> 4
    fireEvent.click(screen.getByRole('button', { name: /découvrir les 4 piliers/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Suivant$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simuler mon 1er mois/i }));

    // Par défaut : 2000 revenus, 800 + 400 + 300 + 500 = 2000 (équilibré à 0 €)
    const groceriesInput = screen.getByLabelText(/Courses \(€\)/i);
    fireEvent.change(groceriesInput, { target: { value: '600' } });

    // Dépassement de 200 €
    expect(screen.getByRole('alert')).toHaveTextContent(/200,00 €/i);
    const validateBtn = screen.getByRole('button', { name: /Valider mon 0 €/i });
    expect(validateBtn).toBeDisabled();

    // Ajustement automatique en 1 clic
    fireEvent.click(screen.getByRole('button', { name: /Ajuster automatiquement/i }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(validateBtn).toBeEnabled();

    // Ajout d'une enveloppe personnalisée et sélection d'un objectif d'épargne
    fireEvent.click(screen.getByRole('button', { name: /Ajouter une enveloppe/i }));
    expect(screen.getByPlaceholderText(/Ex\. Transport/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vacances/i })).toBeInTheDocument();
  });

  it('adapte les montants et enveloppes selon le profil de démarrage choisi (Couple / Étudiant)', () => {
    renderWithQuery(<OnboardingWizard />);

    fireEvent.click(screen.getByRole('button', { name: /découvrir les 4 piliers/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Suivant$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simuler mon 1er mois/i }));

    // Profil Étudiant : pré-remplit 900 € de revenus + enveloppe Transports
    fireEvent.click(screen.getByRole('button', { name: /Étudiant/i }));
    expect(screen.getByDisplayValue('900')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Transports')).toBeInTheDocument();

    // Profil Couple : propose la création d'un budget commun lors de la célébration
    fireEvent.click(screen.getByRole('button', { name: /Couple/i }));
    expect(screen.getByDisplayValue('3200')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Valider mon 0 €/i }));
    expect(screen.getByText(/Créer un budget commun/i)).toBeInTheDocument();
  });

  it('affiche ActivationChecklistCard, coche automatiquement les étapes réalisées et peut être fermée', () => {
    window.localStorage.clear();
    const onNavigate = vi.fn();
    const onOpenQuickAdd = vi.fn();

    render(
      <ActivationChecklistCard
        envelopes={[
          {
            id: 'env-1',
            budgetId: 'b-1',
            budgetPeriodId: 'p-1',
            pillar: 'income',
            name: 'Salaire',
            icon: '💵',
            color: '#22C55E',
            allocatedAmount: 2000,
            spentOrPaidAmount: 2000,
            date: '2026-12-01',
            isRecurring: true,
            recurrenceFrequency: 'monthly',
            isPaid: true,
            rolloverAmount: 0,
            order: 0
          }
        ]}
        summary={{ plannedIncome: 2000, spentVariables: 0 }}
        onNavigateToTab={onNavigate}
        onOpenQuickAdd={onOpenQuickAdd}
      />
    );

    expect(screen.getByText(/Premiers pas · 1\/3/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Saisir ta 1re dépense/i }));
    expect(onOpenQuickAdd).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Fermer la checklist Premiers pas/i }));
    expect(screen.queryByText(/Premiers pas · 1\/3/i)).not.toBeInTheDocument();
  });

  it('affiche 4 étapes dans la barre de progression et sécurise la clé de récupération à l’étape 1', () => {
    useAuthStore.getState().setLastRecoveryKey('EPAR-1234-5678-ABCD');
    try {
      renderWithQuery(<OnboardingWizard />);

      // 4 étapes dans la barre de progression
      expect(screen.getByText(/4\. 1er mois/i)).toBeInTheDocument();

      // Bouton Suivant bloqué tant que la clé n'est pas confirmée
      const nextBtn = screen.getByRole('button', { name: /découvrir les 4 piliers/i });
      expect(nextBtn).toBeDisabled();

      // Cocher la case débloque le bouton Suivant
      fireEvent.click(screen.getByRole('checkbox', { name: /J’ai bien sauvegardé ma clé/i }));
      expect(nextBtn).toBeEnabled();
    } finally {
      useAuthStore.getState().setLastRecoveryKey(null);
    }
  });
});
