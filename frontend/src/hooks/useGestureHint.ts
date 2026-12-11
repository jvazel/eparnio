import { useEffect, useState } from 'react';

export type GestureHintKey =
  | 'swipe_transaction_left'
  | 'swipe_checkable_right'
  | 'drag_reorder_handle';

const STORAGE_PREFIX = 'eparnio_gesture_hint_';

function hasSeenHint(key: GestureHintKey): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    return window.localStorage.getItem(`${STORAGE_PREFIX}${key}`) === '1';
  } catch {
    return true;
  }
}

export function markGestureHintSeen(key: GestureHintKey): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, '1');
    }
  } catch {
    // Stockage indisponible
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Déclenche une micro-animation « peek » une seule fois par utilisateur
 * pour faire découvrir un geste tactile (swipe-to-action), tout en respectant `prefers-reduced-motion`.
 */
export function useGestureHint(key: GestureHintKey, enabled: boolean): boolean {
  const [shouldPeek, setShouldPeek] = useState(false);

  useEffect(() => {
    if (!enabled || prefersReducedMotion() || hasSeenHint(key)) {
      return undefined;
    }

    const startTimer = window.setTimeout(() => {
      setShouldPeek(true);
      markGestureHintSeen(key);
    }, 350);

    const stopTimer = window.setTimeout(() => {
      setShouldPeek(false);
    }, 1350);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [key, enabled]);

  return shouldPeek;
}
