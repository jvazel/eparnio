import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ActionToast } from '../components/ui/ActionToast';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { useUndoableAction } from '../hooks/useUndoableAction';

function ExplodingChild(): JSX.Element {
  throw new Error('Boom test');
}

function UndoHarness({
  onUndo,
  onCommit
}: {
  onUndo: () => void;
  onCommit: () => void;
}) {
  const { toast, triggerUndoable, handleUndo, dismiss } = useUndoableAction();

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          triggerUndoable({
            message: 'Dépense « Café » supprimée',
            onUndo,
            onCommit,
            durationMs: 5000
          })
        }
      >
        Déclencher
      </button>
      <ActionToast
        message={toast?.message ?? null}
        actionLabel={toast?.actionLabel}
        onAction={toast?.hasAction ? handleUndo : undefined}
        durationMs={toast?.durationMs}
        onDismiss={dismiss}
      />
    </div>
  );
}

describe('Résilience UI : ErrorBoundary & ActionToast Undo (Étape 78)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('capture une erreur enfant dans ErrorBoundary et propose le rechargement', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onReset = vi.fn();

    render(
      <ErrorBoundary onReset={onReset}>
        <ExplodingChild />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Une erreur inattendue est survenue')).toBeInTheDocument();
    expect(screen.queryByText(/Boom test/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Recharger l’application/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  it('annule l’action si l’utilisateur clique sur Annuler dans les 5 secondes', () => {
    vi.useFakeTimers();
    const onUndo = vi.fn();
    const onCommit = vi.fn();

    render(<UndoHarness onUndo={onUndo} onCommit={onCommit} />);

    fireEvent.click(screen.getByRole('button', { name: 'Déclencher' }));
    expect(screen.getByRole('status')).toHaveTextContent('Dépense « Café » supprimée');

    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onCommit).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('exécute le commit définitif à l’expiration des 5 secondes sans annulation', () => {
    vi.useFakeTimers();
    const onUndo = vi.fn();
    const onCommit = vi.fn();

    render(<UndoHarness onUndo={onUndo} onCommit={onCommit} />);

    fireEvent.click(screen.getByRole('button', { name: 'Déclencher' }));
    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onUndo).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
