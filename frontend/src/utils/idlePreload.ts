/**
 * Précharge des chunks `lazy()` pendant les temps morts du navigateur (`requestIdleCallback`
 * avec repli `setTimeout`) afin d'éliminer les micro-latences au changement d'onglet ou à
 * l'ouverture des tiroirs d'outils, sans bloquer le premier rendu.
 */
export function scheduleIdlePreload(
  loaders: Array<() => Promise<unknown>>,
  timeoutMs = 1500
): () => void {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return () => {};
  }

  const run = () => {
    for (const load of loaders) {
      void load().catch(() => {
        // Ignorer silencieusement en cas de mode hors-ligne ou chunk indisponible.
      });
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    const idleId = window.requestIdleCallback(run, { timeout: timeoutMs });
    return () => {
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
    };
  }

  const timerId = window.setTimeout(run, timeoutMs);
  return () => {
    window.clearTimeout(timerId);
  };
}
