import { useEffect, useRef, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

export type SavingsMilestone = 25 | 50 | 75;

const STORAGE_KEY_PREFIX = 'eparnio:savings-milestone:';

export interface UseSavingsMilestoneOptions {
  goalId: string;
  currentAmount: number;
  targetAmount: number;
  durationMs?: number;
}

export function resolveIntermediateMilestone(
  currentAmount: number,
  targetAmount: number
): SavingsMilestone | null {
  if (targetAmount <= 0 || currentAmount <= 0 || currentAmount >= targetAmount) {
    return null;
  }
  const pct = (currentAmount / targetAmount) * 100;
  if (pct >= 75) return 75;
  if (pct >= 50) return 50;
  if (pct >= 25) return 25;
  return null;
}

function getLastCelebratedMilestone(goalId: string): number {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${goalId}`);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function setLastCelebratedMilestone(goalId: string, milestone: SavingsMilestone): void {
  try {
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${goalId}`, String(milestone));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

/**
 * Détecte le franchissement d'un palier intermédiaire d'épargne (25 %, 50 %, 75 %)
 * lors d'une progression réelle, déclenche un retour haptique `success` et retourne
 * le palier actif pendant quelques secondes pour afficher un message d'encouragement.
 */
export function useSavingsMilestone({
  goalId,
  currentAmount,
  targetAmount,
  durationMs = 4000
}: UseSavingsMilestoneOptions): SavingsMilestone | null {
  const [activeMilestone, setActiveMilestone] = useState<SavingsMilestone | null>(null);
  const currentPct = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
  const prevPctRef = useRef<number>(currentPct);
  const prevGoalIdRef = useRef<string>(goalId);

  useEffect(() => {
    if (prevGoalIdRef.current !== goalId) {
      prevGoalIdRef.current = goalId;
      prevPctRef.current = currentPct;
      setActiveMilestone(null);
      return undefined;
    }

    const prevPct = prevPctRef.current;
    prevPctRef.current = currentPct;

    if (currentPct <= prevPct) {
      return undefined;
    }

    const milestone = resolveIntermediateMilestone(currentAmount, targetAmount);
    if (!milestone) {
      return undefined;
    }

    const lastCelebrated = getLastCelebratedMilestone(goalId);
    if (milestone <= lastCelebrated) {
      return undefined;
    }

    setLastCelebratedMilestone(goalId, milestone);
    triggerHaptic('success');
    setActiveMilestone(milestone);

    const timer = window.setTimeout(() => {
      setActiveMilestone(null);
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [goalId, currentAmount, targetAmount, currentPct, durationMs]);

  return activeMilestone;
}
