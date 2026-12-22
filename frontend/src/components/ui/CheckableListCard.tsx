import { ArrowDown, ArrowUp, Check, GripVertical, RefreshCw, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import type { HTMLAttributes, TouchEvent } from 'react';
import { useGestureHint } from '../../hooks/useGestureHint';
import { triggerHaptic } from '../../utils/haptics';
import {
  getRecurrenceBadges,
  getRecurrenceFrequencyLabel
} from '../../features/budget/recurrence';
import type { EnvelopeItem } from '../../types/budget.types';
import { translate } from '../../i18n';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface CheckableListCardProps {
  item: EnvelopeItem;
  isManageMode?: boolean;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  onEdit: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onMoveUp?: (item: EnvelopeItem) => void;
  onMoveDown?: (item: EnvelopeItem) => void;
  onDelete?: (item: EnvelopeItem) => void;
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
  itemRef?: (node: HTMLElement | null) => void;
  isDragging?: boolean;
  isDropTarget?: boolean;
  dragOffsetY?: number;
}

/**
 * Carte horizontale d'historique (Revenus & Dépenses fixes) avec anneau emoji,
 * indicateur récurrent 🔄, tap pour éditer et pastille de pointage `✓` verte/grise.
 */
export function CheckableListCard({
  item,
  isManageMode = false,
  canMoveUp = false,
  canMoveDown = false,
  onEdit,
  onTogglePaid,
  onMoveUp,
  onMoveDown,
  onDelete,
  dragHandleProps,
  itemRef,
  isDragging = false,
  isDropTarget = false,
  dragOffsetY = 0
}: CheckableListCardProps) {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const shouldPeekSwipe = useGestureHint('swipe_checkable_right', !canMoveUp && !isManageMode);
  const isPeeking = shouldPeekSwipe && swipeOffset === 0;
  const touchStartRef = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);
  const didSwipeRef = useRef(false);

  const SWIPE_THRESHOLD = 64;
  const MAX_SWIPE = 96;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isManageMode || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, axis: null };
    didSwipeRef.current = false;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || isManageMode || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (start.axis === null && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (start.axis === 'x' && dx > 0) {
      setSwipeOffset(Math.min(MAX_SWIPE, dx));
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset >= SWIPE_THRESHOLD && !isManageMode) {
      didSwipeRef.current = true;
      triggerHaptic('medium');
      onTogglePaid(item);
    }
    touchStartRef.current = null;
    setIsSwiping(false);
    setSwipeOffset(0);
  };

  const paidActionLabel = item.isPaid
    ? translate('common.checkable.markPending', { name: item.name })
    : item.pillar === 'income'
      ? translate('common.checkable.markReceived', { name: item.name })
      : translate('common.checkable.markPaid', { name: item.name });

  const recurrenceBadges = getRecurrenceBadges(item);
  const recurrenceTitle = item.isRecurring
    ? translate('common.checkable.recurrenceTitle', {
        frequency: getRecurrenceFrequencyLabel(item.recurrenceFrequency)
      })
    : undefined;

  return (
    <div
      ref={itemRef}
      style={isDragging ? { transform: `translate3d(0, ${dragOffsetY}px, 0)` } : undefined}
      className={`relative overflow-hidden rounded-2xl transition-shadow ${
        isDragging
          ? 'z-20 scale-[1.02] shadow-lg ring-2 ring-[#7C3AED]'
          : isDropTarget
            ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
            : ''
      }`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Fond révélé lors du swipe horizontal vers la droite */}
      {(swipeOffset > 0 || isPeeking) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center pl-5 text-white transition-colors ${
            item.isPaid ? 'bg-amber-500' : 'bg-emerald-500'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/80 transition-transform ${
              swipeOffset >= SWIPE_THRESHOLD ? 'scale-110 bg-white/20' : 'scale-95'
            }`}
          >
            <Check className="h-4 w-4 stroke-[2.5]" />
          </span>
        </div>
      )}

      <div
        style={{
          transform: swipeOffset > 0 ? `translateX(${swipeOffset}px)` : undefined
        }}
        className={`relative rounded-2xl border border-slate-100/80 bg-white px-3.5 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900 ${
          isSwiping ? '' : 'transition-transform duration-200 ease-out'
        } ${isPeeking ? 'animate-eparnio-peek-right' : ''}`}
      >
        <div className={`flex items-center gap-3 ${isManageMode ? '' : 'pr-9'}`}>
          {isManageMode && dragHandleProps ? (
            <button
              type="button"
              {...dragHandleProps}
              aria-label={translate('common.reorder.dragHandleAria', { name: item.name })}
              title={translate('common.reorder.dragHandleTitle')}
              className="inline-flex h-10 w-7 shrink-0 cursor-grab items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <GripVertical className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              if (didSwipeRef.current) {
                didSwipeRef.current = false;
                return;
              }
              onEdit(item);
            }}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
            aria-label={`Modifier ${item.name}`}
          >
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] bg-white text-xl dark:bg-slate-800"
            style={{ borderColor: item.color }}
            aria-hidden="true"
          >
            {item.icon}
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
              {item.name}
            </p>
            <p className="mt-0.5 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {formatCurrency(item.allocatedAmount)}
              </span>{' '}
              - {formatFullDate(item.date)}
            </p>
            {recurrenceBadges.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {recurrenceBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
        </button>

        {isManageMode ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onMoveUp?.(item)}
              disabled={!canMoveUp}
              aria-label={`Monter ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 disabled:opacity-30 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onMoveDown?.(item)}
              disabled={!canMoveDown}
              aria-label={`Descendre ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 disabled:opacity-30 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(item)}
              aria-label={`Supprimer ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/60 dark:text-red-300 dark:hover:bg-red-900/60"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ) : item.isRecurring ? (
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 dark:bg-slate-800 dark:text-slate-300"
            title={recurrenceTitle}
            aria-label={translate('common.a11y.recurringItem')}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      {!isManageMode && (
        <button
          type="button"
          onClick={() => {
            triggerHaptic('medium');
            onTogglePaid(item);
          }}
          aria-pressed={item.isPaid}
          aria-label={paidActionLabel}
          className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-colors ${
              item.isPaid
                ? 'animate-eparnio-check-pop border-[#22C55E] bg-[#22C55E] text-white'
                : 'border-slate-300 bg-white text-slate-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-500'
            }`}
          >
            <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </span>
        </button>
      )}
      </div>
    </div>
  );
}
