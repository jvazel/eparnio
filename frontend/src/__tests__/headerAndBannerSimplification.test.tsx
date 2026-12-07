import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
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
});
