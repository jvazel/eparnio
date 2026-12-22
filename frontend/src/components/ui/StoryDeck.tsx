import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, type TouchEvent, useRef } from 'react';

export type StoryTone = 'emerald' | 'sky' | 'amber' | 'violet';

export interface StorySlide {
  id: string;
  tone: StoryTone;
  eyebrow?: string;
  title: string;
  content: ReactNode;
}

export interface StoryDeckProps {
  slides: readonly StorySlide[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  finalAction?: ReactNode;
  prevLabel?: string;
  nextLabel?: string;
}

const TONE_STYLES: Record<StoryTone, string> = {
  emerald:
    'border-emerald-200/80 bg-gradient-to-b from-emerald-50/90 via-white to-white dark:border-emerald-900/60 dark:from-emerald-950/50 dark:via-slate-900 dark:to-slate-900',
  sky: 'border-sky-200/80 bg-gradient-to-b from-sky-50/90 via-white to-white dark:border-sky-900/60 dark:from-sky-950/50 dark:via-slate-900 dark:to-slate-900',
  amber:
    'border-amber-200/80 bg-gradient-to-b from-amber-50/90 via-white to-white dark:border-amber-900/60 dark:from-amber-950/50 dark:via-slate-900 dark:to-slate-900',
  violet:
    'border-violet-200/80 bg-gradient-to-b from-violet-50/90 via-white to-white dark:border-violet-900/60 dark:from-violet-950/50 dark:via-slate-900 dark:to-slate-900'
};

const SWIPE_THRESHOLD_PX = 40;

/**
 * Conteneur de cartes swipables au format « Stories » (barre de progression segmentée,
 * swipe horizontal, clavier et boutons Précédent / Suivant).
 */
export function StoryDeck({
  slides,
  activeIndex,
  onChangeIndex,
  finalAction,
  prevLabel = 'Précédent',
  nextLabel = 'Suivant'
}: StoryDeckProps) {
  const touchStartXRef = useRef<number | null>(null);
  const clampedIndex = Math.max(0, Math.min(activeIndex, slides.length - 1));
  const currentSlide = slides[clampedIndex];

  if (!currentSlide) return null;

  const isFirst = clampedIndex === 0;
  const isLast = clampedIndex === slides.length - 1;

  const goPrev = () => {
    if (!isFirst) onChangeIndex(clampedIndex - 1);
  };

  const goNext = () => {
    if (!isLast) onChangeIndex(clampedIndex + 1);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartXRef.current;
      if (deltaX <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (deltaX >= SWIPE_THRESHOLD_PX) {
        goPrev();
      }
    }
    touchStartXRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <div
      data-testid="story-deck"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-4 focus:outline-none"
    >
      {/* Barre de progression segmentée */}
      <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={clampedIndex + 1} aria-valuemin={1} aria-valuemax={slides.length}>
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`${index + 1} / ${slides.length} — ${slide.title}`}
            onClick={() => onChangeIndex(index)}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
          >
            <span
              className={`block h-full rounded-full transition-all duration-200 ${
                index <= clampedIndex
                  ? 'w-full bg-violet-600 dark:bg-violet-400'
                  : 'w-0 bg-transparent'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Carte Story active */}
      <div
        key={currentSlide.id}
        data-testid={`story-slide-${currentSlide.id}`}
        className={`animate-eparnio-fade-in min-h-[260px] rounded-3xl border p-5 shadow-sm ${TONE_STYLES[currentSlide.tone]}`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          {currentSlide.eyebrow ? (
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {currentSlide.eyebrow}
            </span>
          ) : (
            <span />
          )}
          <span className="text-[11px] font-semibold tabular-nums text-slate-400 dark:text-slate-500">
            {clampedIndex + 1} / {slides.length}
          </span>
        </div>

        <h3 className="mb-4 text-lg font-extrabold text-slate-900 dark:text-slate-50">
          {currentSlide.title}
        </h3>

        <div>{currentSlide.content}</div>
      </div>

      {/* Barre de navigation inférieure */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          className="inline-flex min-h-11 items-center gap-1 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{prevLabel}</span>
        </button>

        {isLast && finalAction ? (
          <div className="flex-1">{finalAction}</div>
        ) : (
          <button
            type="button"
            onClick={goNext}
            disabled={isLast}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-2xl bg-eparnio-blue px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 disabled:opacity-40"
          >
            <span>{nextLabel}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
