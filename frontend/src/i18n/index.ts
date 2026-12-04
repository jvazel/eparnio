import { useSyncExternalStore } from 'react';
import { analyticsDomainFr } from '../locales/domains/analyticsDomain';
import { authDomainFr } from '../locales/domains/authDomain';
import { budgetToolsDomainFr } from '../locales/domains/budgetToolsDomain';
import { savingsSharedDomainFr } from '../locales/domains/savingsSharedDomain';
import { transactionsDomainFr } from '../locales/domains/transactionsDomain';
import { fr, type TranslationSchema } from '../locales/fr';
import type { LanguageCode } from '../types/budget.types';

export const LANGUAGE_STORAGE_KEY = 'eparnio_language';

const frResources: Record<string, unknown> = {
  ...fr,
  authDomain: authDomainFr,
  transactionsDomain: transactionsDomainFr,
  savingsSharedDomain: savingsSharedDomainFr,
  analyticsDomain: analyticsDomainFr,
  budgetToolsDomain: budgetToolsDomainFr
};

export const resources: Record<LanguageCode, Record<string, unknown>> = {
  fr: frResources,
  en: {}
};

export type TranslationNamespace =
  | keyof TranslationSchema
  | 'authDomain'
  | 'transactionsDomain'
  | 'savingsSharedDomain'
  | 'analyticsDomain'
  | 'budgetToolsDomain';

type Listener = () => void;
const listeners = new Set<Listener>();

let enLoaded = false;
let enLoadPromise: Promise<void> | null = null;
let snapshotVersion = 0;

function notifyListeners(): void {
  snapshotVersion += 1;
  listeners.forEach((listener) => listener());
}

export function isLanguageLoaded(lang: LanguageCode): boolean {
  if (lang === 'fr') return true;
  return enLoaded;
}

export async function loadLanguageResources(lang: LanguageCode): Promise<void> {
  if (lang === 'fr' || enLoaded) return;
  if (!enLoadPromise) {
    enLoadPromise = import('./enResources')
      .then((mod) => {
        resources.en = mod.enResources;
        enLoaded = true;
        notifyListeners();
      })
      .finally(() => {
        enLoadPromise = null;
      });
  }
  return enLoadPromise;
}

function detectInitialLanguage(): LanguageCode {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === 'fr' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignorer les erreurs de stockage privé.
    }
  }
  return 'fr';
}

let currentLanguage: LanguageCode = detectInitialLanguage();

function applyDocumentLang(lang: LanguageCode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

applyDocumentLang(currentLanguage);
if (currentLanguage === 'en') {
  void loadLanguageResources('en');
}

export function getLanguage(): LanguageCode {
  return currentLanguage;
}

function getSnapshot(): string {
  return `${currentLanguage}:${snapshotVersion}`;
}

export function getIntlLocale(lang: LanguageCode = currentLanguage): string {
  return lang === 'en' ? 'en-US' : 'fr-FR';
}

export function changeLanguage(lang: LanguageCode): void {
  if (lang !== 'fr' && lang !== 'en') return;
  if (lang === 'en' && !enLoaded) {
    void loadLanguageResources('en');
  }
  if (currentLanguage === lang) {
    applyDocumentLang(lang);
    return;
  }
  currentLanguage = lang;
  applyDocumentLang(lang);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignorer les erreurs de stockage privé.
    }
  }
  notifyListeners();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function lookupPath(obj: unknown, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function translate(
  key: string,
  params?: Record<string, string | number>,
  lang: LanguageCode = currentLanguage
): string {
  const dict = resources[lang] ?? resources.fr;
  let template = lookupPath(dict, key) ?? lookupPath(resources.fr, key) ?? key;

  if (params) {
    for (const [paramKey, paramValue] of Object.entries(params)) {
      template = template.replace(new RegExp(`\\{\\{${paramKey}\\}\\}`, 'g'), String(paramValue));
    }
  }

  return template;
}

export function useTranslation(namespace?: TranslationNamespace) {
  useSyncExternalStore(subscribe, getSnapshot, () => 'fr:0');
  const language = currentLanguage;

  const t = (key: string, params?: Record<string, string | number>): string => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return translate(fullKey, params, language);
  };

  return {
    t,
    language,
    changeLanguage
  };
}
