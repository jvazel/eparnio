import { useCallback, useEffect, useState } from 'react';
import { triggerHaptic } from '../utils/haptics';

const STORAGE_KEY = 'eparnio_privacy_mode';

function readInitialPrivacyMode(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Gère le Mode Discret / Confidentialité (floutage instantané des montants)
 * avec persistance locale (`localStorage`), classe globale `privacy-mode` sur `<html>`
 * et raccourci clavier `Alt + H`.
 */
export function usePrivacyMode() {
  const [isPrivacyMode, setIsPrivacyMode] = useState<boolean>(readInitialPrivacyMode);

  useEffect(() => {
    document.documentElement.classList.toggle('privacy-mode', isPrivacyMode);
    try {
      localStorage.setItem(STORAGE_KEY, String(isPrivacyMode));
    } catch {
      // Stockage local indisponible (navigation privée stricte)
    }
  }, [isPrivacyMode]);

  const togglePrivacyMode = useCallback(() => {
    triggerHaptic('light');
    setIsPrivacyMode((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key.toLowerCase() !== 'h') return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      togglePrivacyMode();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePrivacyMode]);

  return {
    isPrivacyMode,
    setIsPrivacyMode,
    togglePrivacyMode
  };
}
