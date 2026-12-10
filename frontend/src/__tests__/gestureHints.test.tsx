import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { markGestureHintSeen, useGestureHint } from '../hooks/useGestureHint';

function Probe({ enabled = true }: { enabled?: boolean }) {
  const peeking = useGestureHint('swipe_transaction_left', enabled);
  return <div data-testid="peek-state">{peeking ? 'peeking' : 'idle'}</div>;
}

describe('Découvrabilité des gestes avancés (useGestureHint & TopHeader ⌘K)', () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('déclenche le peek une seule fois puis persiste dans localStorage', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Probe />);

    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('peeking');
    expect(window.localStorage.getItem('eparnio_gesture_hint_swipe_transaction_left')).toBe('1');

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');

    unmount();

    // 2e montage : ne doit plus se redéclencher
    render(<Probe />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');
  });

  it('ne déclenche pas le peek si déjà marqué vu', () => {
    vi.useFakeTimers();
    markGestureHintSeen('swipe_transaction_left');
    render(<Probe />);
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');
  });

  it("n'affiche pas le badge clavier ⌘K à côté de l'icône de recherche dans TopHeader", () => {
    render(<TopHeader firstName="Camille" onSearchClick={() => {}} />);
    expect(screen.queryByText('⌘K')).not.toBeInTheDocument();
  });
});
