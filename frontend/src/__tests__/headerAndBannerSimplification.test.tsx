import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { useAuthStore } from '../store/useAuthStore';
import type { UserProfile } from '../types/budget.types';

const mockUser: UserProfile = {
  id: 'u1',
  email: 'alex@eparnio.fr',
  displayName: 'Alex',
  avatarEmoji: '🧑',
  hasCompletedOnboarding: true,
  preferences: {
    budgetStartDay: 1,
    currency: 'EUR',
    theme: 'light',
    budgetViewMode: 'essential'
  }
};

describe('Étape 127 — Allègement de TopHeader & Mode discret dans ProfileSheet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ token: 'tok', user: mockUser });
  });

  it('masque le bouton Mode discret dans TopHeader quand inactif et l’affiche en 1 tap quand actif', () => {
    const onTogglePrivacyMode = vi.fn();
    const { rerender } = render(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        isPrivacyMode={false}
        onTogglePrivacyMode={onTogglePrivacyMode}
        onSearchClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    // Inactif : bouton Mode discret masqué du header
    expect(screen.queryByRole('button', { name: /Masquer les montants|Afficher les montants/i })).not.toBeInTheDocument();

    // Actif : badge/bouton violet affiché pour désactiver en 1 tap
    rerender(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        isPrivacyMode={true}
        onTogglePrivacyMode={onTogglePrivacyMode}
        onSearchClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    const disableBtn = screen.getByRole('button', { name: /Afficher les montants/i });
    expect(disableBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(disableBtn);
    expect(onTogglePrivacyMode).toHaveBeenCalledTimes(1);
  });

  it('affiche le switch Mode discret dans ProfileSheet et déclenche onTogglePrivacyMode', () => {
    const onTogglePrivacyMode = vi.fn();
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={client}>
        <ProfileSheet
          isOpen
          onClose={vi.fn()}
          isPrivacyMode={false}
          onTogglePrivacyMode={onTogglePrivacyMode}
        />
      </QueryClientProvider>
    );

    const privacySwitch = screen.getByRole('switch', { name: /Mode discret/i });
    expect(privacySwitch).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(privacySwitch);
    expect(onTogglePrivacyMode).toHaveBeenCalledTimes(1);
  });

  it('affiche un bouton dédié avec icône distincte (Layers) pour changer d’espace budget — Étape 129', () => {
    const onProfileClick = vi.fn();
    const onBudgetSwitcherClick = vi.fn();

    render(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        onProfileClick={onProfileClick}
        onBudgetSwitcherClick={onBudgetSwitcherClick}
      />
    );

    const profileBtn = screen.getByRole('button', { name: /Alex/i });
    const switcherBtn = screen.getByRole('button', { name: /Changer d'espace budget/i });

    expect(switcherBtn.querySelector('svg.lucide-layers')).toBeInTheDocument();

    fireEvent.click(profileBtn);
    expect(onProfileClick).toHaveBeenCalledTimes(1);

    fireEvent.click(switcherBtn);
    expect(onBudgetSwitcherClick).toHaveBeenCalledTimes(1);
  });

  it('ouvre le sélecteur rapide de mois/année au clic sur la période — Étape 130', () => {
    const onSelectPeriod = vi.fn();

    render(
      <PeriodSelector
        label="Mars 2025"
        selectedYear={2025}
        selectedMonth={3}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        onSelectPeriod={onSelectPeriod}
      />
    );

    const periodBtn = screen.getByRole('button', { name: /Choisir une période/i });
    fireEvent.click(periodBtn);

    expect(screen.getByText('Choisir une période')).toBeInTheDocument();
    expect(screen.getByText('2025')).toBeInTheDocument();

    // Changer d'année puis choisir Octobre
    fireEvent.click(screen.getByRole('button', { name: 'Année suivante' }));
    expect(screen.getByText('2026')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Oct.' }));
    expect(onSelectPeriod).toHaveBeenCalledWith(2026, 10);
  });
});
