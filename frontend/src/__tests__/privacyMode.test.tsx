import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { usePrivacyMode } from '../hooks/usePrivacyMode';

function PrivacyHarness() {
  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();
  return (
    <TopHeader
      firstName="Alex"
      isPrivacyMode={isPrivacyMode}
      onTogglePrivacyMode={togglePrivacyMode}
    />
  );
}

describe('Mode Discret / Confidentialité — Étape 81', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('privacy-mode');
  });

  it('bascule la classe privacy-mode, aria-pressed et persiste dans localStorage', () => {
    render(<PrivacyHarness />);

    expect(screen.queryByRole('button', { name: 'Masquer les montants' })).not.toBeInTheDocument();
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(false);

    fireEvent.keyDown(window, { key: 'h', altKey: true });

    const activeBtn = screen.getByRole('button', { name: 'Afficher les montants' });
    expect(activeBtn).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(true);
    expect(localStorage.getItem('eparnio_privacy_mode')).toBe('true');

    fireEvent.click(activeBtn);
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(false);
    expect(localStorage.getItem('eparnio_privacy_mode')).toBe('false');
  });

  it('supporte le raccourci clavier Alt + H hors champ de saisie', () => {
    render(<PrivacyHarness />);

    fireEvent.keyDown(window, { key: 'h', altKey: true });
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(true);

    fireEvent.keyDown(window, { key: 'h', altKey: true });
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(false);
  });
});
