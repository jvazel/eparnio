import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { env } from '../config/env';

const RECOVERY_KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Génère une clé de récupération personnelle au format `EPAR-XXXX-XXXX`.
 */
export function generateRecoveryKey(): string {
  const bytes = crypto.randomBytes(8);
  let raw = '';
  for (let i = 0; i < 8; i += 1) {
    raw += RECOVERY_KEY_ALPHABET[bytes[i] % RECOVERY_KEY_ALPHABET.length];
  }
  return `EPAR-${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
}

/**
 * Normalise une clé de récupération saisie par l'utilisateur (majuscules, alphanumérique uniquement).
 */
export function normalizeRecoveryKey(rawKey: string): string {
  return rawKey.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Construit un indice masqué (`EPAR-••••-XXXX`) stockable en base sans exposer la clé.
 */
export function buildRecoveryKeyHint(key: string): string {
  return `EPAR-••••-${key.slice(-4)}`;
}

/**
 * Vérifie en temps constant le code d'invitation de production (`REGISTRATION_INVITE_CODE`).
 */
export function isValidRegistrationInviteCode(
  providedCode: string | undefined,
  expectedCode: string | undefined = env.REGISTRATION_INVITE_CODE
): boolean {
  if (!expectedCode) {
    return true;
  }
  const actual = (providedCode ?? '').trim();
  if (!actual) {
    return false;
  }
  const expectedBuf = Buffer.from(expectedCode, 'utf8');
  const actualBuf = Buffer.from(actual, 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

/**
 * Hashe un secret (mot de passe ou clé de récupération) avec le coût bcrypt configuré.
 */
export async function hashSecret(plainText: string): Promise<string> {
  return bcrypt.hash(plainText, env.BCRYPT_SALT_ROUNDS);
}

/**
 * Compare un secret en clair avec son empreinte bcrypt.
 */
export async function verifySecret(plainText: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainText, hash);
}
