import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { TopHeader } from '../components/layout/TopHeader';
import { markGestureHintSeen, useGestureHint, type GestureHintKey } from '../hooks/useGestureHint';

function Probe({
  hintKey = 'swipe_transaction_left',
  enabled = true
}: {
  hintKey?: GestureHintKey;
  enabled?: boolean;
}) {
  const peeking = useGestureHint(hintKey, enabled);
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

  it('déclenche le peek drag_reorder_handle une seule fois puis persiste dans localStorage', () => {
    vi.useFakeTimers();
    render(<Probe hintKey="drag_reorder_handle" />);

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('peeking');
    expect(window.localStorage.getItem('eparnio_gesture_hint_drag_reorder_handle')).toBe('1');
  });
});

describe('BottomNav — retour en haut de page sur tap de l’onglet actif', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('remonte en douceur en haut de page quand la page est scrollée', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    Object.defineProperty(window, 'scrollY', { value: 240, configurable: true });
    const onChange = vi.fn();

    render(<BottomNav activeTab="enveloppes" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Enveloppes/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('ne fait rien si la page est déjà en haut', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    const onChange = vi.fn();

    render(<BottomNav activeTab="enveloppes" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Enveloppes/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(scrollToSpy).not.toHaveBeenCalled();
  });
});
