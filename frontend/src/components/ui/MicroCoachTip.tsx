import { Lightbulb, X } from 'lucide-react';
import { useTranslation } from '../../i18n';

export interface MicroCoachTipProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
  className?: string;
  testId?: string;
}

/**
 * Pilule/carte discrète de micro-coach contextuel « Just-in-Time ».
 * Non bloquante, accessible (bouton fermer >= 44x44px), compatible thèmes clair/sombre.
 */
export function MicroCoachTip({
  message,
  actionLabel,
  onAction,
  onDismiss,
  className = '',
  testId = 'micro-coach-tip'
}: MicroCoachTipProps) {
  const { t } = useTranslation('microCoach');

  const handleActionClick = () => {
    onDismiss();
    onAction?.();
  };

  return (
    <aside
      role="status"
      aria-live="polite"
      data-testid={testId}
      className={`flex items-center gap-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/90 px-3 py-2 text-xs text-slate-700 shadow-sm transition-opacity duration-200 motion-reduce:transition-none dark:border-violet-800/60 dark:bg-violet-950/50 dark:text-slate-200 ${className}`.trim()}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-eparnio-violet dark:bg-violet-900/70 dark:text-violet-300"
        aria-hidden="true"
      >
        <Lightbulb className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1 leading-snug">
        <p className="font-medium">{message}</p>
        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={handleActionClick}
            className="mt-1 inline-flex items-center font-semibold text-eparnio-violet underline decoration-violet-300 underline-offset-2 hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label={t('dismissAria')}
        className="-mr-1.5 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-violet-100/80 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-violet-900/50 dark:hover:text-slate-200"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
