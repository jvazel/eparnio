import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import {
  changeLanguage,
  getIntlLocale,
  isLanguageLoaded,
  loadLanguageResources,
  resources,
  translate
} from '../i18n';
import { formatMonthLabel } from '../utils/format';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe('Étape 92 & 99.4 — Internationalisation (i18n FR/EN & Lazy-Loading EN)', () => {
  afterEach(() => {
    changeLanguage('fr');
  });

  it('charge le dictionnaire FR par défaut et charge EN à la demande', async () => {
    expect(isLanguageLoaded('fr')).toBe(true);
    await loadLanguageResources('en');
    expect(isLanguageLoaded('en')).toBe(true);
  });

  it('garantit une parité stricte de toutes les clés entre FR et EN', async () => {
    await loadLanguageResources('en');
    const frKeys = collectKeys(resources.fr);
    const enKeys = collectKeys(resources.en);
    expect(enKeys).toEqual(frKeys);
    expect(frKeys.length).toBeGreaterThan(1000);
  });

  it('interpole les variables et adapte le formatage des dates selon la langue active', async () => {
    await loadLanguageResources('en');
    expect(translate('common.greeting', { name: 'Alex' }, 'fr')).toBe('Bonjour Alex');
    expect(translate('common.greeting', { name: 'Alex' }, 'en')).toBe('Hello Alex');

    changeLanguage('fr');
    expect(getIntlLocale()).toBe('fr-FR');
    expect(formatMonthLabel(new Date('2025-12-15T12:00:00.000Z'))).toBe('Décembre 2025');

    changeLanguage('en');
    expect(getIntlLocale()).toBe('en-US');
    expect(formatMonthLabel(new Date('2025-12-15T12:00:00.000Z'))).toBe('December 2025');
  });

  it('met à jour dynamiquement les libellés de BottomNav au changement de langue', async () => {
    render(<BottomNav activeTab="budget" onChange={vi.fn()} />);

    expect(screen.getByText('Budget')).toBeInTheDocument();
    expect(screen.getByText('Enveloppes')).toBeInTheDocument();
    expect(screen.getByText('Fixes')).toBeInTheDocument();
    expect(screen.getByText('Epargne')).toBeInTheDocument();

    act(() => {
      changeLanguage('en');
    });

    await waitFor(() => {
      expect(screen.getByText('Envelopes')).toBeInTheDocument();
      expect(screen.getByText('Fixed')).toBeInTheDocument();
      expect(screen.getByText('Savings')).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe('en');
  });
});
