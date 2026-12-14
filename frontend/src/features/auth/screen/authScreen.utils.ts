export type AuthMode = 'login' | 'register' | 'reset-password';

export interface FieldErrors {
  displayName?: string;
  email?: string;
  recoveryKey?: string;
  password?: string;
}

export const AVATAR_EMOJIS = [
  '🧑', '👩', '👨', '🧔', '👩‍💻', '👨‍💻', '🦊', '🐱',
  '🐶', '🐼', '🦁', '🦉', '🚀', '🌟', '💼', '🎯'
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REMEMBERED_EMAIL_STORAGE_KEY = 'eparnio_remembered_email';

export function readRememberedEmail(): string {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function persistRememberedEmail(shouldRemember: boolean, value: string): void {
  try {
    const trimmed = value.trim();
    if (shouldRemember && trimmed) {
      localStorage.setItem(REMEMBERED_EMAIL_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(REMEMBERED_EMAIL_STORAGE_KEY);
    }
  } catch {
    // Ignorer si localStorage est indisponible
  }
}
