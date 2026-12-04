import { ChevronDown } from 'lucide-react';
import { type ReactNode, useEffect, useId, useState } from 'react';

export const COLLAPSIBLE_SECTION_STORAGE_PREFIX = 'eparnio_budget_section_';

function readStoredOpenState(storageKey: string, defaultOpen: boolean): boolean {
  if (typeof window === 'undefined') {
    return defaultOpen;
  }
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return defaultOpen;
  } catch {
    return defaultOpen;
  }
}

function writeStoredOpenState(storageKey: string, isOpen: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(storageKey, String(isOpen));
  } catch {
    // Ignorer les erreurs de stockage en navigation privée restreinte.
  }
}

export interface CollapsibleSectionProps {
  sectionId: string;
  title: string;
  icon: ReactNode;
  summary?: string;
  alertBadge?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Section pliable accessible pour regrouper les cartes analytiques de `Budget → Synthèse`
 * avec résumé dynamique ou badge d'alerte lorsqu'elle est repliée, et mémorisation en session.
 */
export function CollapsibleSection({
  sectionId,
  title,
  icon,
  summary,
  alertBadge,
  defaultOpen = false,
  children
}: CollapsibleSectionProps) {
  const storageKey = `${COLLAPSIBLE_SECTION_STORAGE_PREFIX}${sectionId}`;
  const panelId = useId();
  const [isOpen, setIsOpen] = useState<boolean>(() =>
    readStoredOpenState(storageKey, defaultOpen)
  );

  useEffect(() => {
    setIsOpen(readStoredOpenState(storageKey, defaultOpen));
  }, [storageKey, defaultOpen]);

  const toggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      writeStoredOpenState(storageKey, next);
      return next;
    });
  };

  return (
    <section
      aria-label={title}
      data-testid={`collapsible-section-${sectionId}`}
      className="space-y-3"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-left shadow-sm transition-colors hover:border-violet-200 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-700/70"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
            aria-hidden="true"
          >
            {icon}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
              {title}
            </p>
            {!isOpen && summary ? (
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {summary}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!isOpen && alertBadge ? (
            <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600 dark:bg-red-950/70 dark:text-red-300">
              {alertBadge}
            </span>
          ) : null}
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 dark:text-slate-500 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {isOpen ? (
        <div id={panelId} className="space-y-4">
          {children}
        </div>
      ) : null}
    </section>
  );
}
