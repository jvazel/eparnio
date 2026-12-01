import { useSyncExternalStore } from 'react';
import {
  analyticsDomainEn,
  analyticsDomainFr
} from '../locales/domains/analyticsDomain';
import { authDomainEn, authDomainFr } from '../locales/domains/authDomain';
import {
  budgetToolsDomainEn,
  budgetToolsDomainFr
} from '../locales/domains/budgetToolsDomain';
import {
  savingsSharedDomainEn,
  savingsSharedDomainFr
} from '../locales/domains/savingsSharedDomain';
import {
  transactionsDomainEn,
  transactionsDomainFr
} from '../locales/domains/transactionsDomain';
import { en } from '../locales/en';
import { fr, type TranslationSchema } from '../locales/fr';
import type { LanguageCode } from '../types/budget.types';

export const LANGUAGE_STORAGE_KEY = 'eparnio_language';

export const resources: Record<LanguageCode, Record<string, unknown>> = {
  fr: {
    ...fr,
    authDomain: authDomainFr,
    transactionsDomain: transactionsDomainFr,
    savingsSharedDomain: savingsSharedDomainFr,
    analyticsDomain: analyticsDomainFr,
    budgetToolsDomain: budgetToolsDomainFr
  },
  en: {
    ...(en as unknown as TranslationSchema),
    authDomain: authDomainEn,
    transactionsDomain: transactionsDomainEn,
    savingsSharedDomain: savingsSharedDomainEn,
    analyticsDomain: analyticsDomainEn,
    budgetToolsDomain: budgetToolsDomainEn
  }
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

export function getLanguage(): LanguageCode {
  return currentLanguage;
}

export function getIntlLocale(lang: LanguageCode = currentLanguage): string {
  return lang === 'en' ? 'en-US' : 'fr-FR';
}

export function changeLanguage(lang: LanguageCode): void {
  if (lang !== 'fr' && lang !== 'en') return;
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
  listeners.forEach((listener) => listener());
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
  const language = useSyncExternalStore(subscribe, getLanguage, () => 'fr' as LanguageCode);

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
