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
            aria-label={t('period.choosePeriodAria', { label })}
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
          title={t('period.choosePeriod')}
        >
          <div className="space-y-4 pb-2">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-1.5 shadow-inner dark:border-slate-700/80 dark:bg-slate-800/60">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y - 1);
                }}
                aria-label={t('period.previousYear')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:bg-slate-700/90 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
                  {pickerYear}
                </span>
                {pickerYear === currentYear ? (
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {isEn ? 'Current year' : 'Année en cours'}
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y + 1);
                }}
                aria-label={t('period.nextYear')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:bg-slate-700/90 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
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
                    className={`relative inline-flex min-h-12 flex-col items-center justify-center rounded-2xl px-2 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-gradient-to-tr from-eparnio-blue via-indigo-500 to-eparnio-violet text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-500/20'
                        : isCurrent
                          ? 'border border-violet-300 bg-violet-50/80 text-violet-700 shadow-sm hover:bg-violet-100/80 dark:border-violet-600/80 dark:bg-violet-950/40 dark:text-violet-300'
                          : 'border border-slate-200/70 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="tabular-nums">{monthName}</span>
                    {isCurrent && !isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-eparnio-violet dark:bg-violet-400"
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
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-violet-200/90 bg-gradient-to-r from-violet-50 to-blue-50 px-4 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition-all hover:from-violet-100 hover:to-blue-100 active:scale-[0.99] dark:border-violet-800/80 dark:from-violet-950/50 dark:to-blue-950/40 dark:text-violet-200"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t('period.backToCurrentMonth')}</span>
              </button>
            ) : null}
          </div>
        </BottomSheet>
      ) : null}
    </div>
  );
}
