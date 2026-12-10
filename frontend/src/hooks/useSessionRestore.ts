import { useEffect, useState } from 'react';
import { attemptSilentRefresh } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Gère la restauration silencieuse de la session via le cookie HttpOnly
 * (rafraîchissement de page ou retour en ligne) et calcule `canLoadApp`.
 */
export function useSessionRestore(params: {
  isOnline: boolean;
  isAuthenticated: boolean;
  user: { hasCompletedOnboarding?: boolean } | null;
  token: string | null;
}) {
  const { isOnline, isAuthenticated, user, token } = params;
  const isOfflineCachedSession = Boolean(!isOnline && isAuthenticated && user && !token);
  const needsSessionRestore = Boolean(isOnline && isAuthenticated && user && !token);
  const [isRestoringSession, setIsRestoringSession] = useState<boolean>(needsSessionRestore);

  useEffect(() => {
    if (!needsSessionRestore) {
      setIsRestoringSession(false);
      return;
    }
    let cancelled = false;
    setIsRestoringSession(true);
    void attemptSilentRefresh()
      .then((refreshedToken) => {
        if (cancelled) return;
        if (!refreshedToken) {
          useAuthStore.getState().clearSession();
        }
        setIsRestoringSession(false);
      })
      .catch(() => {
        if (!cancelled) {
          useAuthStore.getState().clearSession();
          setIsRestoringSession(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [needsSessionRestore]);

  const canLoadApp = Boolean(
    isAuthenticated && user && (token || isOfflineCachedSession) && user.hasCompletedOnboarding
  );

  return {
    isOfflineCachedSession,
    needsSessionRestore,
    isRestoringSession,
    canLoadApp
  };
}
