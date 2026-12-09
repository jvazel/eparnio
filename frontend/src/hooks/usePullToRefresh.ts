import { useCallback, useRef, useState, type TouchEvent } from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface UsePullToRefreshOptions {
  onRefresh?: () => Promise<void> | void;
  disabled?: boolean;
  thresholdPx?: number;
  maxPullPx?: number;
}

export interface UsePullToRefreshResult {
  pullDistance: number;
  isPulling: boolean;
  isRefreshing: boolean;
  isReadyToRefresh: boolean;
  handlers: {
    onTouchStart: (event: TouchEvent<HTMLElement>) => void;
    onTouchMove: (event: TouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
  };
}

/**
 * Hook tactile Pull-to-Refresh Mobile-First :
 * s'active uniquement quand `window.scrollY <= 0`, avec amortissement élastique
 * et retour haptique léger unique au franchissement du seuil.
 */
export function usePullToRefresh({
  onRefresh,
  disabled = false,
  thresholdPx = 56,
  maxPullPx = 78
}: UsePullToRefreshOptions): UsePullToRefreshResult {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startYRef = useRef<number | null>(null);
  const hasTriggeredHapticRef = useRef(false);
  const isRefreshingRef = useRef(false);

  const resetPull = useCallback(() => {
    startYRef.current = null;
    hasTriggeredHapticRef.current = false;
    setPullDistance(0);
  }, []);

  const onTouchStart = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (disabled || !onRefresh || isRefreshingRef.current) {
        return;
      }
      if (typeof window !== 'undefined' && window.scrollY > 0) {
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;
      startYRef.current = touch.clientY;
      hasTriggeredHapticRef.current = false;
    },
    [disabled, onRefresh]
  );

  const onTouchMove = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      if (startYRef.current === null || disabled || !onRefresh || isRefreshingRef.current) {
        return;
      }
      if (typeof window !== 'undefined' && window.scrollY > 0) {
        resetPull();
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;

      const rawDelta = touch.clientY - startYRef.current;
      if (rawDelta <= 0) {
        setPullDistance(0);
        hasTriggeredHapticRef.current = false;
        return;
      }

      const damped = Math.min(rawDelta * 0.45, maxPullPx);
      setPullDistance(damped);

      if (damped >= thresholdPx && !hasTriggeredHapticRef.current) {
        hasTriggeredHapticRef.current = true;
        triggerHaptic('light');
      } else if (damped < thresholdPx && hasTriggeredHapticRef.current) {
        hasTriggeredHapticRef.current = false;
      }
    },
    [disabled, maxPullPx, onRefresh, resetPull, thresholdPx]
  );

  const finishGesture = useCallback(() => {
    if (startYRef.current === null) {
      return;
    }
    const shouldRefresh = pullDistance >= thresholdPx && Boolean(onRefresh) && !isRefreshingRef.current;
    startYRef.current = null;
    hasTriggeredHapticRef.current = false;

    if (!shouldRefresh || !onRefresh) {
      setPullDistance(0);
      return;
    }

    isRefreshingRef.current = true;
    setIsRefreshing(true);
    setPullDistance(thresholdPx);

    Promise.resolve(onRefresh())
      .catch(() => {
        // Erreurs réseau gérées par React Query
      })
      .finally(() => {
        isRefreshingRef.current = false;
        setIsRefreshing(false);
        setPullDistance(0);
      });
  }, [onRefresh, pullDistance, thresholdPx]);

  return {
    pullDistance,
    isPulling: pullDistance > 0,
    isRefreshing,
    isReadyToRefresh: pullDistance >= thresholdPx,
    handlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd: finishGesture,
      onTouchCancel: resetPull
    }
  };
}
