import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Loader2, Lock } from 'lucide-react';
import { useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { BottomSheet } from '../ui/BottomSheet';

const SHORT_MONTHS_FR = [
  'Janv.',
  'Févr.',
  'Mars',
  'Avr.',
  'Mai',
  'Juin',
  'Juil.',
  'Août',
  'Sept.',
  'Oct.',
  'Nov.',
  'Déc.'
] as const;

const SHORT_MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
] as const;

export interface PeriodSelectorProps {
  label: string;
  isClosed?: boolean;
  isLoading?: boolean;
  selectedYear?: number;
  selectedMonth?: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelectPeriod?: (year: number, month: number) => void;
}

/**
 * Sélecteur de cycle mensuel sous forme de pilule blanche `< Mois Année >`.
 */
export function PeriodSelector({
  label,
  isClosed = false,
  isLoading = false,
  selectedYear,
  selectedMonth,
  onPrevious,
  onNext,
  onSelectPeriod
}: PeriodSelectorProps) {
  const { t, language } = useTranslation('common');
  const isEn = language === 'en';
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const activeYear = selectedYear ?? currentYear;
  const activeMonth = selectedMonth ?? currentMonth;
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(activeYear);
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
          onClick={() => {
            triggerHaptic('light');
            onPrevious();
          }}
          aria-label={t('period.previousMonth')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {onSelectPeriod ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setPickerYear(activeYear);
              setIsPickerOpen(true);
            }}
            aria-label={isEn ? `Choose period (${label})` : `Choisir une période (${label})`}
            aria-haspopup="dialog"
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-base font-bold text-slate-900 transition-colors hover:bg-slate-50 active:scale-95 dark:text-slate-50 dark:hover:bg-slate-800 ${
              isLoading ? 'opacity-60' : 'opacity-100'
            }`}
          >
            <span>{label}</span>
            {isLoading ? (
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-violet-500"
                aria-label={t('period.loading')}
              />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            )}
          </button>
        ) : (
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
        )}

        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onNext();
          }}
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

      {onSelectPeriod ? (
        <BottomSheet
          isOpen={isPickerOpen}
          onClose={() => setIsPickerOpen(false)}
          title={isEn ? 'Choose a period' : 'Choisir une période'}
        >
          <div className="space-y-4 pb-2">
            <div className="flex items-center justify-between rounded-2xl bg-slate-100/80 px-2 py-1.5 dark:bg-slate-800/80">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y - 1);
                }}
                aria-label={isEn ? 'Previous year' : 'Année précédente'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50 active:scale-95 dark:bg-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <span className="text-base font-bold text-slate-900 dark:text-slate-50">
                {pickerYear}
              </span>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y + 1);
                }}
                aria-label={isEn ? 'Next year' : 'Année suivante'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50 active:scale-95 dark:bg-slate-700 dark:text-slate-200"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(isEn ? SHORT_MONTHS_EN : SHORT_MONTHS_FR).map((monthName, idx) => {
                const monthNumber = idx + 1;
                const isSelected = pickerYear === activeYear && monthNumber === activeMonth;
                const isCurrent = pickerYear === currentYear && monthNumber === currentMonth;

                return (
                  <button
                    key={monthNumber}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      triggerHaptic('light');
                      onSelectPeriod(pickerYear, monthNumber);
                      setIsPickerOpen(false);
                    }}
                    className={`relative inline-flex min-h-11 items-center justify-center rounded-2xl px-2 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-[#7C3AED] text-white shadow-sm'
                        : isCurrent
                          ? 'border border-violet-300 bg-violet-50/70 text-violet-700 hover:bg-violet-100/70 dark:border-violet-600 dark:bg-violet-950/40 dark:text-violet-300'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{monthName}</span>
                    {isCurrent && !isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#7C3AED] dark:bg-violet-400"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {activeYear !== currentYear || activeMonth !== currentMonth ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onSelectPeriod(currentYear, currentMonth);
                  setIsPickerOpen(false);
                }}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-sm font-semibold text-violet-700 transition-colors hover:bg-violet-100/70 active:scale-[0.99] dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-300"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Back to current month' : 'Revenir au mois actuel'}</span>
              </button>
            ) : null}
          </div>
        </BottomSheet>
      ) : null}
    </div>
  );
}
