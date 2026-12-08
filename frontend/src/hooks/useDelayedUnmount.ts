import { useEffect, useState } from 'react';

/**
 * Maintient un composant monté pendant `delayMs` après passage de `isOpen` à `false`
 * afin de laisser la transition CSS de fermeture (glissement haut → bas) se jouer jusqu'au bout.
 */
export function useDelayedUnmount(isOpen: boolean, delayMs = 320): boolean {
  const [shouldMount, setShouldMount] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldMount(true);
      return;
    }
    if (!shouldMount) return;
    const timer = window.setTimeout(() => setShouldMount(false), delayMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, delayMs, shouldMount]);

  return isOpen || shouldMount;
}
