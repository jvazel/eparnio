import { useEffect } from 'react';
import { changeLanguage } from '../i18n';

/**
 * Synchronise le thème (classe `dark`, `colorScheme`, `dataset.theme`)
 * et la langue préférée de l'utilisateur avec le DOM et le moteur i18n.
 */
export function useAppThemeSync(theme?: 'light' | 'dark', language?: string) {
  const activeTheme = theme ?? 'light';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', activeTheme === 'dark');
    root.style.colorScheme = activeTheme;
    if (theme) {
      root.dataset.theme = theme;
    }
  }, [activeTheme, theme]);

  useEffect(() => {
    if (language === 'fr' || language === 'en') {
      changeLanguage(language);
    }
  }, [language]);
}
