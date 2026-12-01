import { describe, expect, it } from 'vitest';
import { buildPasswordResetEmailContent } from '../services/email.service';

describe('Étape 92 — Internationalisation Backend (e-mails FR / EN)', () => {
  it('génère le contenu de réinitialisation en français par défaut et en anglais sur demande', () => {
    const frMail = buildPasswordResetEmailContent({
      displayName: 'Alex',
      code: '123456',
      ttlMinutes: 15,
      language: 'fr'
    });
    expect(frMail.subject).toContain('Code de réinitialisation');
    expect(frMail.text).toContain('Bonjour Alex');
    expect(frMail.text).toContain('123456');

    const enMail = buildPasswordResetEmailContent({
      displayName: 'Alex',
      code: '654321',
      ttlMinutes: 15,
      language: 'en'
    });
    expect(enMail.subject).toContain('password reset code');
    expect(enMail.text).toContain('Hello Alex');
    expect(enMail.text).toContain('654321');
  });
});
