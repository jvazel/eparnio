import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent
} from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface DragOffset {
  x: number;
  y: number;
}

export interface UseTouchDragReorderOptions {
  items: readonly string[];
  onReorder: (orderedIds: string[]) => void;
  disabled?: boolean;
  /** 'y' pour les listes verticales, 'both' pour les grilles 2 colonnes. */
  axis?: 'y' | 'both';
}

/**
 * Déplace `fromId` à la position de `toId` dans une liste d'identifiants.
 */
export function reorderIds(ids: readonly string[], fromId: string, toId: string): string[] {
  const fromIndex = ids.indexOf(fromId);
  const toIndex = ids.indexOf(toId);
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
    return [...ids];
  }
  const next = [...ids];
  const [moved] = next.splice(fromIndex, 1);
  if (moved === undefined) return [...ids];
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Moteur léger de Drag & Drop tactile (Pointer Events) avec retour haptique
 * et support clavier accessible (↑ / ↓ sur la poignée).
 */
export function useTouchDragReorder({
  items,
  onReorder,
  disabled = false,
  axis = 'y'
}: UseTouchDragReorderOptions) {
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const dragStateRef = useRef<{
    id: string;
    pointerId: number;
    startX: number;
    startY: number;
    overId: string;
  } | null>(null);

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<DragOffset>({ x: 0, y: 0 });

  const registerItemRef = useCallback((id: string) => {
    return (node: HTMLElement | null) => {
      if (node) {
        itemRefs.current.set(id, node);
      } else {
        itemRefs.current.delete(id);
      }
    };
  }, []);

  const findTargetIdAtPoint = useCallback(
    (clientX: number, clientY: number, fallbackId: string): string => {
      let bestId = fallbackId;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const id of items) {
        const el = itemRefs.current.get(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;

        const insideY = clientY >= rect.top && clientY <= rect.bottom;
        const insideX = axis === 'y' || (clientX >= rect.left && clientX <= rect.right);
        if (insideX && insideY) {
          return id;
        }

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist =
          axis === 'y'
            ? Math.abs(clientY - centerY)
            : Math.hypot(clientX - centerX, clientY - centerY);

        if (dist < bestDistance) {
          bestDistance = dist;
          bestId = id;
        }
      }

      return bestId;
    },
    [axis, items]
  );

  const resetDrag = useCallback(() => {
    dragStateRef.current = null;
    setDraggingId(null);
    setOverId(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (id: string) => (event: PointerEvent<HTMLElement>) => {
      if (disabled || items.length < 2) return;
      if (event.button !== 0 && event.pointerType === 'mouse') return;

      event.preventDefault();
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      } catch {
        // Ignore capture errors in synthetic test environments
      }

      dragStateRef.current = {
        id,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        overId: id
      };

      setDraggingId(id);
      setOverId(id);
      setDragOffset({ x: 0, y: 0 });
      triggerHaptic('light');
    },
    [disabled, items.length]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;

      event.preventDefault();
      const dx = axis === 'both' ? event.clientX - active.startX : 0;
      const dy = event.clientY - active.startY;
      setDragOffset({ x: dx, y: dy });

      const nextOverId = findTargetIdAtPoint(event.clientX, event.clientY, active.overId);
      if (nextOverId !== active.overId) {
        active.overId = nextOverId;
        setOverId(nextOverId);
        triggerHaptic('light');
      }
    },
    [axis, findTargetIdAtPoint]
  );

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;

      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
      } catch {
        // Ignore release errors
      }

      const targetId = active.overId;
      const sourceId = active.id;
      resetDrag();

      if (targetId && targetId !== sourceId) {
        const nextOrder = reorderIds(items, sourceId, targetId);
        onReorder(nextOrder);
      }
    },
    [items, onReorder, resetDrag]
  );

  const handlePointerCancel = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const active = dragStateRef.current;
      if (!active || active.pointerId !== event.pointerId) return;
      resetDrag();
    },
    [resetDrag]
  );

  const handleKeyDown = useCallback(
    (id: string) => (event: KeyboardEvent<HTMLElement>) => {
      if (disabled || items.length < 2) return;
      const currentIndex = items.indexOf(id);
      if (currentIndex === -1) return;

      let targetIndex: number | null = null;
      if (event.key === 'ArrowUp' || (axis === 'both' && event.key === 'ArrowLeft')) {
        targetIndex = currentIndex - 1;
      } else if (event.key === 'ArrowDown' || (axis === 'both' && event.key === 'ArrowRight')) {
        targetIndex = currentIndex + 1;
      }

      if (targetIndex === null || targetIndex < 0 || targetIndex >= items.length) return;
      event.preventDefault();
      const targetId = items[targetIndex];
      if (!targetId) return;
      triggerHaptic('light');
      onReorder(reorderIds(items, id, targetId));
    },
    [axis, disabled, items, onReorder]
  );

  const getHandleProps = useCallback(
    (id: string) => ({
      onPointerDown: handlePointerDown(id),
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onKeyDown: handleKeyDown(id),
      style: { touchAction: 'none' as const }
    }),
    [handleKeyDown, handlePointerCancel, handlePointerDown, handlePointerMove, handlePointerUp]
  );

  const isDragging = draggingId !== null;

  return useMemo(
    () => ({
      draggingId,
      overId,
      dragOffset,
      isDragging,
      registerItemRef,
      getHandleProps
    }),
    [dragOffset, draggingId, getHandleProps, isDragging, overId, registerItemRef]
  );
}
