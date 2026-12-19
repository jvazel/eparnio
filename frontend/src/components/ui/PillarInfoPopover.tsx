import { Info } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export interface PillarInfoPopoverProps {
  title: string;
  description: string;
  compact?: boolean;
}

/**
 * Titre de vue centré avec icône `ⓘ` ouvrant une bulle d'aide pédagogique via l'API Popover native.
 * En mode `compact`, affiche uniquement le bouton `ⓘ` (44×44 px) pour économiser de la hauteur sur mobile.
 */
export function PillarInfoPopover({ title, description, compact = false }: PillarInfoPopoverProps) {
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const supportsNativePopover =
    typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;

  const handleInfoClick = () => {
    if (!supportsNativePopover) {
      setFallbackOpen((prev) => !prev);
      return;
    }

    const popoverEl = popoverRef.current as (HTMLDivElement & { togglePopover?: () => void }) | null;
    if (popoverEl && typeof popoverEl.togglePopover === 'function') {
      popoverEl.togglePopover();
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          onClick={handleInfoClick}
          aria-label={`Informations sur ${title}`}
          aria-expanded={!supportsNativePopover ? fallbackOpen : undefined}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-slate-200/60 dark:text-slate-100 dark:hover:bg-slate-800/80"
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-white dark:bg-violet-500 dark:text-white">
            <Info className="h-3 w-3" strokeWidth={2.5} />
          </span>
        </button>
        {!compact ? (
          <h1 className="-ml-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            {title}
          </h1>
        ) : null}
      </div>

      <div
        ref={popoverRef}
        id={popoverId}
        role="region"
        aria-label={`Aide ${title}`}
        {...({ popover: 'auto' } as Record<string, string>)}
        className={`mt-1 max-w-xs rounded-2xl border border-slate-200 bg-white p-3.5 text-center text-xs leading-relaxed text-slate-600 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 ${
          supportsNativePopover ? '' : fallbackOpen ? 'block' : 'hidden'
        }`.trim()}
      >
        {description}
      </div>
    </div>
  );
}
