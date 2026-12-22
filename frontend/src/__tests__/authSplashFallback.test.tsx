import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSplashFallback } from '../features/app/AuthSplashFallback';
import {
  getSplashTips,
  LAST_SPLASH_TIP_STORAGE_KEY
} from '../features/app/splashTips';
import { changeLanguage } from '../i18n';

describe('AuthSplashFallback (Étape 166)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    changeLanguage('fr');
  });

  afterEach(() => {
    vi.useRealTimers();
    window.localStorage.clear();
    changeLanguage('fr');
  });

  it('affiche le logo SVG Eparnio sans carte d’astuce avant 1,5 s (anti-flash)', () => {
    render(<AuthSplashFallback />);

    expect(screen.getByTestId('eparnio-splash-logo')).toBeInTheDocument();
    expect(screen.getByText('Eparnio')).toBeInTheDocument();
    expect(screen.queryByTestId('splash-tip-card')).not.toBeInTheDocument();
    expect(screen.queryByText('€')).not.toBeInTheDocument();
  });

  it('affiche le statut de connexion et une astuce après 1,5 s, puis le message de réveil serveur après 6 s', () => {
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Connexion à votre espace…')).toBeInTheDocument();
    expect(screen.getByTestId('splash-tip-card')).toBeInTheDocument();
    expect(screen.getByText('Budget Base Zéro')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(4500);
    });

    expect(
      screen.getByText('Le serveur se réveille, encore quelques secondes…')
    ).toBeInTheDocument();
  });

  it('passe à l’astuce suivante au tap, tourne automatiquement toutes les 9 s et mémorise dans localStorage', () => {
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    const card = screen.getByTestId('splash-tip-card');
    expect(screen.getByText('1/41')).toBeInTheDocument();

    fireEvent.click(card);
    expect(screen.getByText('2/41')).toBeInTheDocument();
    expect(screen.getByText('Tableau de bord Budget unifié')).toBeInTheDocument();
    expect(window.localStorage.getItem(LAST_SPLASH_TIP_STORAGE_KEY)).toBe('1');

    act(() => {
      vi.advanceTimersByTime(9000);
    });

    expect(screen.getByText('3/41')).toBeInTheDocument();
    expect(screen.getByText('Clôture de fin de mois')).toBeInTheDocument();
  });

  it('reprend à l’astuce suivante lors d’une nouvelle ouverture grâce à localStorage', () => {
    window.localStorage.setItem(LAST_SPLASH_TIP_STORAGE_KEY, '4');

    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('6/41')).toBeInTheDocument();
    expect(screen.getByText('Prédictions & Calibrage')).toBeInTheDocument();
  });

  it('supporte la parité FR / EN avec 41 astuces dans chaque langue', () => {
    const frTips = getSplashTips('fr');
    const enTips = getSplashTips('en');
    expect(frTips).toHaveLength(41);
    expect(enTips).toHaveLength(41);
    expect(frTips.map((t) => t.id)).toEqual(enTips.map((t) => t.id));

    changeLanguage('en');
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Connecting to your workspace…')).toBeInTheDocument();
    expect(screen.getByText('Zero-Based Budget')).toBeInTheDocument();
    expect(screen.getByText('Tap for another tip')).toBeInTheDocument();
  });
});
