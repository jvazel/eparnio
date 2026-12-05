import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BudgetSwitcherOverlay } from '../components/layout/BudgetSwitcher';
import { BottomSheet } from '../components/ui/BottomSheet';
import { runViewTransition } from '../utils/viewTransition';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Étape 105 — Transitions fluides (runViewTransition & classes spring)', () => {
  it('utilise document.startViewTransition quand disponible et que reduced-motion est inactif', () => {
    const startViewTransition = vi.fn((cb: () => void) => cb());
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: startViewTransition
    });
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: false
    } as MediaQueryList);

    const update = vi.fn();
    runViewTransition(update);

    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(1);

    // Nettoyage
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: undefined
    });
  });

  it('bascule en repli synchrone lorsque prefers-reduced-motion est actif ou startViewTransition absent', () => {
    const startViewTransition = vi.fn((cb: () => void) => cb());
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: startViewTransition
    });
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true
    } as MediaQueryList);

    const update = vi.fn();
    runViewTransition(update);

    expect(startViewTransition).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledTimes(1);

    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: undefined
    });
  });

  it('applique les classes d’animation spring sur BottomSheet et BudgetSwitcherOverlay', () => {
    const { container } = render(
      <BottomSheet isOpen onClose={vi.fn()} title="Mon tiroir">
        <p>Contenu</p>
      </BottomSheet>
    );
    const dialog = container.querySelector('dialog');
    expect(dialog).toHaveClass('animate-eparnio-sheet-up');

    const { container: switcherContainer } = render(
      <BudgetSwitcherOverlay
        isOpen
        budgets={[
          {
            id: 'b-1',
            ownerId: 'u-1',
            name: 'Budget Perso',
            type: 'personal',
            budgetStartDay: 1,
            contributionMode: 'custom',
            members: []
          }
        ]}
        activeBudgetId="b-1"
        onClose={vi.fn()}
        onSelectBudget={vi.fn()}
        onCreateNewBudget={vi.fn()}
        onOpenSettings={vi.fn()}
      />
    );
    expect(screen.getByText('Budget Perso')).toBeInTheDocument();
    expect(switcherContainer.querySelector('.animate-eparnio-overlay-in')).toBeInTheDocument();
  });
});
