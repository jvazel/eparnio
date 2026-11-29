import { useEffect, useState } from 'react';

export interface ActionToastProps {
  message: string | null;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
  onDismiss?: () => void;
}

/**
 * Toast d'information et d'action (ex. « Annuler » pendant 5 secondes) positionné
 * au-dessus de la BottomNav, accessible (`role="status"`, `aria-live="polite"`) et
 * compatible modes clair & sombre.
 */
export function ActionToast({
  message,
  actionLabel,
  onAction,
  durationMs = 5000,
  onDismiss
}: ActionToastProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!message || !onAction) {
      setProgress(100);
      return;
    }

    setProgress(100);
    const frame = window.requestAnimationFrame(() => {
      setProgress(0);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [message, onAction, durationMs]);

  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/95 text-white shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-800/95"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="text-xs font-semibold leading-snug">{message}</span>
        <div className="flex shrink-0 items-center gap-2">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-sky-300 transition hover:bg-white/25 active:scale-95"
            >
              {actionLabel}
            </button>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fermer la notification"
              className="rounded-lg p-1 text-slate-400 transition hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {onAction && (
        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-sky-400 transition-[width] ease-linear"
            style={{
              width: `${progress}%`,
              transitionDuration: `${durationMs}ms`
            }}
          />
        </div>
      )}
    </div>
  );
}
