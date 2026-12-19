import { X } from 'lucide-react';
import { type ReactNode, type TouchEvent, useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

const SWIPE_DISMISS_THRESHOLD_PX = 80;

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  headerActions?: ReactNode;
  errorMessage?: string | null;
  size?: 'default' | 'full';
}

/**
 * Tiroir modal tactile glissant depuis le bas reposant sur `<dialog closedby="any">`
 * avec repli automatique pour les navigateurs ne supportant pas encore `closedBy`.
 */
export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  footer,
  headerActions,
  errorMessage,
  size = 'default'
}: BottomSheetProps) {
  const { t } = useTranslation('common');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpenRef = useRef(isOpen);
  const onCloseRef = useRef(onClose);
  const isProgrammaticCloseRef = useRef(false);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [shouldRenderChildren, setShouldRenderChildren] = useState(isOpen);
  const [viewportMaxHeight, setViewportMaxHeight] = useState<number | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || !window.visualViewport) {
      setViewportMaxHeight(null);
      return;
    }

    const vv = window.visualViewport;
    const syncViewport = () => {
      const keyboardOpen = window.innerHeight - vv.height > 80;
      setViewportMaxHeight(keyboardOpen ? Math.max(260, Math.round(vv.height * 0.94)) : null);
    };

    syncViewport();
    vv.addEventListener('resize', syncViewport);
    return () => {
      vv.removeEventListener('resize', syncViewport);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShouldRenderChildren(true);
      return;
    }
    const timer = window.setTimeout(() => setShouldRenderChildren(false), 320);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  isOpenRef.current = isOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setIsClosing(false);
      if (!dialog.open) {
        setDragOffsetY(0);
        setIsDragging(false);
        dragStartYRef.current = null;
        previousActiveElementRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        isProgrammaticCloseRef.current = false;
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
      return;
    }

    if (dialog.open) {
      setIsClosing(true);
      const timer = window.setTimeout(() => {
        isProgrammaticCloseRef.current = true;
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
        setIsClosing(false);
        previousActiveElementRef.current?.focus();
        previousActiveElementRef.current = null;
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpenRef.current) {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const wasProgrammatic = isProgrammaticCloseRef.current;
      isProgrammaticCloseRef.current = false;
      // Ignore les événements 'close' natifs (souvent asynchrones) provoqués par un changement de prop isOpen=false.
      if (wasProgrammatic || !isOpenRef.current) {
        return;
      }
      onCloseRef.current();
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      if (isOpenRef.current) {
        onCloseRef.current();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    let handleFallbackClick: ((event: MouseEvent) => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleFallbackClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (isDialogContent) return;
        if (typeof dialog.close === 'function') {
          isProgrammaticCloseRef.current = false;
          dialog.close();
        } else if (isOpenRef.current) {
          onCloseRef.current();
        }
      };
      dialog.addEventListener('click', handleFallbackClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      if (handleFallbackClick) {
        dialog.removeEventListener('click', handleFallbackClick);
      }
    };
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    dragStartYRef.current = touch.clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const touch = event.touches[0];
    if (!touch) return;
    const deltaY = touch.clientY - dragStartYRef.current;
    setDragOffsetY(deltaY > 0 ? deltaY : 0);
  };

  const handleTouchEnd = () => {
    if (dragStartYRef.current === null) return;
    const shouldDismiss = dragOffsetY >= SWIPE_DISMISS_THRESHOLD_PX;
    dragStartYRef.current = null;
    setIsDragging(false);
    setDragOffsetY(0);
    if (shouldDismiss && isOpenRef.current) {
      onCloseRef.current();
    }
  };

  const isFull = size === 'full';
  const dialogStyle =
    dragOffsetY > 0 || viewportMaxHeight !== null
      ? {
          ...(dragOffsetY > 0 ? { transform: `translateY(${dragOffsetY}px)` } : {}),
          ...(viewportMaxHeight !== null ? { maxHeight: `${viewportMaxHeight}px` } : {})
        }
      : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-sheet-size={size}
      data-closing={isClosing ? 'true' : undefined}
      className={`eparnio-sheet ${isFull ? 'eparnio-sheet-full' : ''} ${isDragging ? 'eparnio-sheet-dragging' : ''} ${isClosing ? 'eparnio-sheet-closing' : ''}`}
      style={dialogStyle}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div
        className={`flex min-h-0 flex-col ${isFull ? 'h-full max-h-[94dvh]' : 'max-h-[90dvh]'}`}
        style={viewportMaxHeight !== null ? { maxHeight: `${viewportMaxHeight}px` } : undefined}
      >
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="shrink-0 touch-none select-none px-5 pt-5 pb-2"
        >
          <div
            className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700"
            aria-hidden="true"
          />
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {title}
            </h2>
            <div className="flex shrink-0 items-center gap-1.5">
              {headerActions}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onClose();
                }}
                aria-label={t('closeSheet')}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          {errorMessage && shouldRenderChildren ? (
            <p
              role="alert"
              data-testid="bottom-sheet-error"
              className="mt-2 rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/50 dark:text-red-300"
            >
              {errorMessage}
            </p>
          ) : null}
        </div>
        <div
          className={`flex-1 overflow-y-auto overscroll-contain px-5 ${
            footer ? 'pb-4' : 'pb-[calc(1.5rem+env(safe-area-inset-bottom))]'
          }`}
        >
          {shouldRenderChildren ? children : null}
        </div>
        {footer && shouldRenderChildren ? (
          <div
            data-testid="bottom-sheet-footer"
            className="shrink-0 border-t border-slate-100 bg-white/95 px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
          >
            {footer}
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
