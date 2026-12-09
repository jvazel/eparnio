import { useEffect } from 'react';
import { extractInviteCodeFromInput } from '../services/budget.service';

export interface UseInviteDeepLinkParams {
  canLoadApp: boolean;
  joinInitialCode: string;
  setJoinInitialCode: (code: string) => void;
  setIsJoinOpen: (open: boolean) => void;
}

/**
 * Détecte un code d'invitation (?invite=...) dans l'URL ou sessionStorage
 * et ouvre automatiquement la modale de jonction dès que l'utilisateur est connecté.
 */
export function useInviteDeepLink({
  canLoadApp,
  joinInitialCode,
  setJoinInitialCode,
  setIsJoinOpen
}: UseInviteDeepLinkParams) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const inviteParam = params.get('invite');
    if (inviteParam) {
      const clean = extractInviteCodeFromInput(inviteParam);
      if (clean) {
        sessionStorage.setItem('eparnio_pending_invite', clean);
        setJoinInitialCode(clean);
      }
      params.delete('invite');
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    } else {
      const stored = sessionStorage.getItem('eparnio_pending_invite');
      if (stored) {
        setJoinInitialCode(stored);
      }
    }
  }, [setJoinInitialCode]);

  useEffect(() => {
    if (canLoadApp && joinInitialCode) {
      setIsJoinOpen(true);
    }
  }, [canLoadApp, joinInitialCode, setIsJoinOpen]);

  const handleCloseJoinSheet = () => {
    setIsJoinOpen(false);
    setJoinInitialCode('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('eparnio_pending_invite');
    }
  };

  return { handleCloseJoinSheet };
}
