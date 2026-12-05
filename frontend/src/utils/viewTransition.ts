/**
 * Exécute une mise à jour d'état UI dans la View Transitions API lorsqu'elle est
 * supportée par le navigateur et que l'utilisateur n'a pas activé `prefers-reduced-motion`.
 * Repli synchrone transparent dans le cas contraire.
 */
export function runViewTransition(update: () => void): void {
  if (typeof document === 'undefined') {
    update();
    return;
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => unknown;
  };

  if (!prefersReducedMotion && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(() => {
      update();
    });
    return;
  }

  update();
}
