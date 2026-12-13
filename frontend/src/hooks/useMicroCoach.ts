import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import {
  ALL_MICRO_COACH_KEYS,
  MICRO_COACH_REGISTRY,
  type MicroCoachKey
} from '../utils/microCoachRegistry';

const STORAGE_PREFIX = 'eparnio_coach_';

type Listener = () => void;
const listeners = new Set<Listener>();
const activeCandidates = new Map<MicroCoachKey, number>();
let storeVersion = 0;

function notify(): void {
  storeVersion += 1;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): number {
  return storeVersion;
}

function buildStorageKey(key: MicroCoachKey, userId?: string | null): string {
  const scope = userId && userId.trim().length > 0 ? userId.trim() : 'anon';
  return `${STORAGE_PREFIX}${scope}_${key}`;
}

export function hasSeenMicroCoach(key: MicroCoachKey, userId?: string | null): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    return window.localStorage.getItem(buildStorageKey(key, userId)) === '1';
  } catch {
    return true;
  }
}

export function markMicroCoachSeen(key: MicroCoachKey, userId?: string | null): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(buildStorageKey(key, userId), '1');
    }
  } catch {
    // Stockage indisponible
  }
  activeCandidates.delete(key);
  notify();
}

export function resetAllMicroCoaches(userId?: string | null): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      for (const key of ALL_MICRO_COACH_KEYS) {
        window.localStorage.removeItem(buildStorageKey(key, userId));
      }
    }
  } catch {
    // Stockage indisponible
  }
  notify();
}

/** Utilitaire pour les tests unitaires afin de repartir d'un état propre en mémoire. */
export function clearActiveMicroCoachCandidates(): void {
  activeCandidates.clear();
  notify();
}

function getWinningCandidateKey(userId?: string | null): MicroCoachKey | null {
  let winner: MicroCoachKey | null = null;
  let bestPriority = Number.POSITIVE_INFINITY;

  for (const [candidateKey, count] of activeCandidates.entries()) {
    if (count <= 0) continue;
    if (hasSeenMicroCoach(candidateKey, userId)) continue;
    const priority = MICRO_COACH_REGISTRY[candidateKey]?.priority ?? 999;
    if (priority < bestPriority) {
      bestPriority = priority;
      winner = candidateKey;
    }
  }

  return winner;
}

export interface UseMicroCoachResult {
  isVisible: boolean;
  dismiss: () => void;
}

/**
 * Gère un micro-coach contextuel « Just-in-Time » :
 * - Affiché une seule fois par utilisateur (`localStorage` scopé par `userId`),
 * - Au maximum 1 micro-coach visible simultanément sur l'écran (sélection par priorité).
 */
export function useMicroCoach(
  key: MicroCoachKey,
  enabled: boolean,
  explicitUserId?: string | null
): UseMicroCoachResult {
  const storeUserId = useAuthStore((state) => state.user?.id ?? null);
  const userId = explicitUserId !== undefined ? explicitUserId : storeUserId;

  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    if (!enabled || hasSeenMicroCoach(key, userId)) {
      return undefined;
    }

    activeCandidates.set(key, (activeCandidates.get(key) ?? 0) + 1);
    notify();

    return () => {
      const nextCount = (activeCandidates.get(key) ?? 1) - 1;
      if (nextCount <= 0) {
        activeCandidates.delete(key);
      } else {
        activeCandidates.set(key, nextCount);
      }
      notify();
    };
  }, [key, enabled, userId]);

  const dismiss = useCallback(() => {
    markMicroCoachSeen(key, userId);
  }, [key, userId]);

  const isVisible =
    enabled && !hasSeenMicroCoach(key, userId) && getWinningCandidateKey(userId) === key;

  return { isVisible, dismiss };
}
