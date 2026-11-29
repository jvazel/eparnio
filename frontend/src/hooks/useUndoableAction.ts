import { useCallback, useEffect, useRef, useState } from 'react';

export interface UndoableToastState {
  message: string;
  actionLabel?: string;
  durationMs: number;
  hasAction: boolean;
}

interface PendingUndo {
  timerId: number;
  onUndo: () => void;
  onCommit?: () => void;
}

/**
 * Gère un toast global supportant à la fois les messages simples (3s)
 * et les actions annulables (« Undo » pendant 5s, ex. suppression de transaction ou pointage).
 */
export function useUndoableAction() {
  const [toast, setToast] = useState<UndoableToastState | null>(null);
  const pendingRef = useRef<PendingUndo | null>(null);

  const flushPendingCommit = useCallback(() => {
    const current = pendingRef.current;
    if (!current) return;
    window.clearTimeout(current.timerId);
    pendingRef.current = null;
    current.onCommit?.();
  }, []);

  const dismiss = useCallback(() => {
    flushPendingCommit();
    setToast(null);
  }, [flushPendingCommit]);

  const showMessage = useCallback(
    (message: string, durationMs = 3000) => {
      flushPendingCommit();
      const timerId = window.setTimeout(() => {
        pendingRef.current = null;
        setToast(null);
      }, durationMs);
      pendingRef.current = { timerId, onUndo: () => {} };
      setToast({ message, durationMs, hasAction: false });
    },
    [flushPendingCommit]
  );

  const triggerUndoable = useCallback(
    (options: {
      message: string;
      actionLabel?: string;
      durationMs?: number;
      onUndo: () => void;
      onCommit?: () => void;
    }) => {
      flushPendingCommit();
      const durationMs = options.durationMs ?? 5000;
      const timerId = window.setTimeout(() => {
        const current = pendingRef.current;
        pendingRef.current = null;
        setToast(null);
        current?.onCommit?.();
      }, durationMs);

      pendingRef.current = {
        timerId,
        onUndo: options.onUndo,
        onCommit: options.onCommit
      };

      setToast({
        message: options.message,
        actionLabel: options.actionLabel ?? 'Annuler',
        durationMs,
        hasAction: true
      });
    },
    [flushPendingCommit]
  );

  const handleUndo = useCallback(() => {
    const current = pendingRef.current;
    if (!current) return;
    window.clearTimeout(current.timerId);
    pendingRef.current = null;
    setToast(null);
    current.onUndo();
  }, []);

  useEffect(() => {
    return () => {
      const current = pendingRef.current;
      if (current) {
        window.clearTimeout(current.timerId);
        pendingRef.current = null;
        current.onCommit?.();
      }
    };
  }, []);

  return {
    toast,
    showMessage,
    triggerUndoable,
    handleUndo,
    dismiss
  };
}
