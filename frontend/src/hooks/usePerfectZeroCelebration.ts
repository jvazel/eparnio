import { useEffect, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

const STORAGE_KEY_PREFIX = 'eparnio:perfect-zero-celebrated:';

export interface UsePerfectZeroCelebrationOptions {
  periodId?: string;
  remainingToAllocate: number;
  plannedIncome?: number;
  isPeriodClosed?: boolean;
  durationMs?: number;
}

export interface PerfectZeroCelebrationState {
  isCelebrating: boolean;
  showConfetti: boolean;
}

function hasCelebratedPeriod(periodId: string): boolean {
  try {
    return window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${periodId}`) === '1';
  } catch {
    return false;
  }
}

function markPeriodCelebrated(periodId: string): void {
  try {
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${periodId}`, '1');
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Déclenche une micro-célébration unique par période (haptique + shimmer + micro-confettis)
 * lorsque le budget atteint exactement 0,00 € restant à répartir pour la première fois du mois.
 */
export function usePerfectZeroCelebration({
  periodId,
  remainingToAllocate,
  plannedIncome = 0,
  isPeriodClosed = false,
  durationMs = 2200
}: UsePerfectZeroCelebrationOptions): PerfectZeroCelebrationState {
  const [state, setState] = useState<PerfectZeroCelebrationState>({
    isCelebrating: false,
    showConfetti: false
  });

  const isPerfectZero =
    Boolean(periodId) &&
    !isPeriodClosed &&
    plannedIncome >= 0.01 &&
    Math.abs(remainingToAllocate) < 0.01;

  useEffect(() => {
    if (!isPerfectZero || !periodId) return;
    if (hasCelebratedPeriod(periodId)) return;

    markPeriodCelebrated(periodId);
    triggerHaptic('success');

    const reducedMotion = prefersReducedMotion();
    setState({
      isCelebrating: true,
      showConfetti: !reducedMotion
    });

    const timer = window.setTimeout(() => {
      setState({ isCelebrating: false, showConfetti: false });
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [isPerfectZero, periodId, durationMs]);

  return state;
}
