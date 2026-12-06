import { ChevronLeft, ChevronRight, Loader2, Lock } from 'lucide-react';
import { useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

export interface PeriodSelectorProps {
  label: string;
  isClosed?: boolean;
  isLoading?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/**
 * Sélecteur de cycle mensuel sous forme de pilule blanche `< Mois Année >`.
 */
export function PeriodSelector({
  label,
  isClosed = false,
  isLoading = false,
  onPrevious,
  onNext
}: PeriodSelectorProps) {
  const { t } = useTranslation('common');
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);
  const lastDxRef = useRef(0);

  const SWIPE_THRESHOLD = 50;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, axis: null };
    lastDxRef.current = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (start.axis === null && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (start.axis === 'x') {
      lastDxRef.current = dx;
      setDragOffset(Math.max(-24, Math.min(24, dx * 0.35)));
    }
  };

  const handleTouchEnd = () => {
    const dx = lastDxRef.current;
    if (dx >= SWIPE_THRESHOLD) {
      triggerHaptic('light');
      onPrevious();
    } else if (dx <= -SWIPE_THRESHOLD) {
      triggerHaptic('light');
      onNext();
    }
    touchStartRef.current = null;
    lastDxRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <div className="px-4 py-2">
      <div
        aria-busy={isLoading}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{
          transform: dragOffset !== 0 ? `translateX(${dragOffset}px)` : undefined
        }}
        className={`flex items-center justify-between rounded-2xl border border-slate-100/80 bg-white px-3 py-1.5 shadow-card dark:border-slate-800 dark:bg-slate-900 ${
          isDragging ? '' : 'transition-transform duration-200 ease-out'
        }`}
      >
        <button
          type="button"
          onClick={onPrevious}
          aria-label={t('period.previousMonth')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <span
          className={`inline-flex items-center gap-1.5 text-base font-bold text-slate-900 transition-opacity dark:text-slate-50 ${
            isLoading ? 'opacity-60' : 'opacity-100'
          }`}
        >
          {label}
          {isLoading && (
            <Loader2
              className="h-3.5 w-3.5 animate-spin text-violet-500"
              aria-label={t('period.loading')}
            />
          )}
        </span>

        <button
          type="button"
          onClick={onNext}
          aria-label={t('period.nextMonth')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {isClosed ? (
        <div className="mt-1.5 flex justify-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {t('period.closed')}
          </span>
        </div>
      ) : null}
    </div>
  );
}
