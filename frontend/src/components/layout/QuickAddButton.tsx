import { ChevronRight, MailPlus, Plus, Receipt } from 'lucide-react';
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

const LONG_PRESS_DELAY_MS = 380;

/**
 * Coordonnées relatives (en px) des 3 satellites en arc de cercle au-dessus et à gauche du FAB
 * (positionné en bas à droite de l'écran mobile, optimisé pour le pouce droit).
 */
const RADIAL_OFFSETS_FLOATING: ReadonlyArray<{ x: number; y: number }> = [
  { x: -10, y: -96 }, // 12h (haut)
  { x: -74, y: -70 }, // 10h30 (diagonale)
  { x: -100, y: -6 }  // 9h (gauche)
];

/**
 * Coordonnées en éventail symétrique au-dessus du bouton `+` centré dans la BottomNav.
 */
const RADIAL_OFFSETS_DOCKED: ReadonlyArray<{ x: number; y: number }> = [
  { x: -74, y: -74 }, // 10h (gauche)
  { x: 0, y: -102 },  // 12h (haut centre)
  { x: 74, y: -74 }   // 2h (droite)
];

export interface QuickAddMenuAction {
  label: string;
  description?: string;
  icon?: ReactNode;
  onClick: () => void;
  primary?: boolean;
}

export interface QuickAddRadialAction {
  id: string;
  label: string;
  icon: ReactNode;
  accentClass?: string;
  onClick: () => void;
}

export interface QuickAddButtonProps {
  visible?: boolean;
  onClick: () => void;
  ariaLabel?: string;
  menuActions?: QuickAddMenuAction[];
  radialActions?: QuickAddRadialAction[];
  variant?: 'floating' | 'docked';
}

/**
 * Bouton flottant d'action rapide (+ bleu) centré dans la zone mobile au-dessus de la BottomNav.
 */
export function QuickAddButton({
  visible = true,
  onClick,
  ariaLabel,
  menuActions,
  radialActions,
  variant = 'floating'
}: QuickAddButtonProps) {
  const { t } = useTranslation('common');
  const resolvedAriaLabel = ariaLabel ?? t('quickAdd.defaultAria');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRadialOpen, setIsRadialOpen] = useState(false);
  const longPressTimerRef = useRef<number | null>(null);
  const didLongPressRef = useRef(false);

  const hasMenu = Boolean(menuActions && menuActions.length > 0);
  const hasRadial = Boolean(radialActions && radialActions.length > 0);

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isRadialOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsRadialOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRadialOpen]);

  useEffect(() => clearLongPressTimer, []);

  if (!visible) return null;

  const [isPressing, setIsPressing] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!hasRadial || isRadialOpen) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    didLongPressRef.current = false;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    setIsPressing(true);
    clearLongPressTimer();
    longPressTimerRef.current = window.setTimeout(() => {
      didLongPressRef.current = true;
      longPressTimerRef.current = null;
      pointerStartRef.current = null;
      setIsPressing(false);
      triggerHaptic('medium');
      setIsMenuOpen(false);
      setIsRadialOpen(true);
    }, LONG_PRESS_DELAY_MS);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!pointerStartRef.current || longPressTimerRef.current === null) return;
    const dx = event.clientX - pointerStartRef.current.x;
    const dy = event.clientY - pointerStartRef.current.y;
    if (Math.hypot(dx, dy) > 16) {
      clearLongPressTimer();
      pointerStartRef.current = null;
      setIsPressing(false);
    }
  };

  const handlePointerEnd = () => {
    clearLongPressTimer();
    pointerStartRef.current = null;
    setIsPressing(false);
  };

  const handleMainClick = () => {
    if (didLongPressRef.current) {
      didLongPressRef.current = false;
      return;
    }
    triggerHaptic('light');
    if (isRadialOpen) {
      setIsRadialOpen(false);
      return;
    }
    if (hasMenu) {
      setIsMenuOpen((prev) => !prev);
      return;
    }
    onClick();
  };

  const isAnyOpen = (hasMenu && isMenuOpen) || (hasRadial && isRadialOpen);
  const isDocked = variant === 'docked';

  const radialOffsets = isDocked ? RADIAL_OFFSETS_DOCKED : RADIAL_OFFSETS_FLOATING;

  const buttonAndRadial = (
    <div className="relative">
      {hasRadial && isRadialOpen && (
        <div
          role="menu"
          aria-label={t('quickAdd.menuAria')}
          className={`pointer-events-none absolute bottom-0 z-30 ${
            isDocked ? 'left-1/2 -translate-x-1/2' : 'right-0'
          }`}
        >
          {radialActions!.slice(0, 3).map((action, index) => {
            const offset = radialOffsets[index] ?? radialOffsets[0];
            return (
              <button
                key={action.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  triggerHaptic('medium');
                  setIsRadialOpen(false);
                  action.onClick();
                }}
                style={{
                  transform: isDocked
                    ? `translate(calc(-50% + ${offset.x}px), ${offset.y}px)`
                    : `translate(${offset.x}px, ${offset.y}px)`
                }}
                className={`animate-eparnio-fade-in pointer-events-auto absolute bottom-1 flex flex-col items-center gap-1 transition-transform duration-200 active:scale-95 ${
                  isDocked ? 'left-1/2' : 'right-1'
                }`}
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-2 ring-white/90 dark:ring-slate-900 ${
                    action.accentClass ??
                    'bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {action.icon}
                </span>
                <span className="whitespace-nowrap rounded-full bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm dark:bg-slate-100/95 dark:text-slate-900">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={handleMainClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onContextMenu={(event) => {
          if (hasRadial) event.preventDefault();
        }}
        aria-label={resolvedAriaLabel}
        aria-expanded={hasMenu || hasRadial ? isAnyOpen : undefined}
        className={`${
          isDocked
            ? 'pointer-events-auto relative z-30 inline-flex h-12 w-12 touch-none select-none items-center justify-center rounded-full bg-gradient-to-tr from-eparnio-blue via-indigo-500 to-eparnio-violet text-white shadow-[0_6px_16px_-2px_rgba(29,125,250,0.45)] transition-transform duration-200 hover:brightness-110 active:scale-95'
            : 'pointer-events-auto inline-flex h-14 w-14 touch-none select-none items-center justify-center rounded-full bg-eparnio-blue text-white shadow-lg transition-transform duration-200 hover:bg-blue-600 active:scale-95'
        } ${isPressing && hasRadial ? 'scale-110 ring-4 ring-violet-400/40' : ''}`}
      >
        <Plus
          className={`${isDocked ? 'h-6 w-6' : 'h-7 w-7'} transition-transform duration-200 ${
            isAnyOpen ? 'rotate-45' : ''
          }`}
          strokeWidth={2.5}
        />
      </button>
    </div>
  );

  if (isDocked) {
    return (
      <>
        {isAnyOpen && (
          <div
            aria-hidden="true"
            onClick={() => {
              setIsMenuOpen(false);
              setIsRadialOpen(false);
            }}
            className="fixed inset-0 z-20 bg-slate-950/25 backdrop-blur-[2px] transition-opacity"
          />
        )}
        {buttonAndRadial}
      </>
    );
  }

  return (
    <>
      {isAnyOpen && (
        <div
          aria-hidden="true"
          onClick={() => {
            setIsMenuOpen(false);
            setIsRadialOpen(false);
          }}
          className="fixed inset-0 z-20 bg-slate-950/25 backdrop-blur-[2px] transition-opacity"
        />
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-30 mx-auto flex max-w-md flex-col items-end gap-2.5 px-4 pb-safe">
        {hasMenu && isMenuOpen && (
          <div
            role="menu"
            aria-label={t('quickAdd.menuAria')}
            className="animate-eparnio-sheet-up pointer-events-auto flex w-64 flex-col gap-1.5 rounded-3xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/95"
          >
            {menuActions!.map((action) => {
              const defaultIcon = action.primary ? (
                <Receipt className="h-4 w-4" aria-hidden="true" />
              ) : (
                <MailPlus className="h-4 w-4" aria-hidden="true" />
              );
              const defaultDescription = action.primary
                ? t('quickAdd.primaryDesc')
                : t('quickAdd.secondaryDesc');

              return (
                <button
                  key={action.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    triggerHaptic('medium');
                    setIsMenuOpen(false);
                    action.onClick();
                  }}
                  className="group flex min-h-12 items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors hover:bg-slate-100/90 active:scale-[0.98] dark:hover:bg-slate-800/90"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      action.primary
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300'
                        : 'bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300'
                    }`}
                  >
                    {action.icon ?? defaultIcon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                      {action.label}
                    </span>
                    <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {action.description ?? defaultDescription}
                    </span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 dark:text-slate-600"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}

        {buttonAndRadial}
      </div>
    </>
  );
}
