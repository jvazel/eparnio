import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { env } from '../config/env';
import { invalidateTokenVersionCache } from '../middlewares/auth.middleware';
import { AppError } from '../middlewares/error.middleware';
import { BudgetModel, type IBudget } from '../models/Budget.model';
import {
  UserModel,
  type BudgetSubViewId,
  type IDashboardLayout,
  type IUser
} from '../models/User.model';
import { deleteUserAccountCascade } from './accountDeletion.service';
import { sendPasswordResetCodeEmail } from './email.service';

const RECOVERY_KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export interface RegisterUserInput {
  email: string;
  password: string;
  displayName: string;
  avatarEmoji?: string;
  budgetStartDay?: number;
  inviteCode?: string;
}

export interface UpdateUserProfileInput {
  displayName?: string;
  avatarEmoji?: string;
  hasCompletedOnboarding?: boolean;
  budgetStartDay?: number;
  theme?: 'light' | 'dark';
  defaultTab?: 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
  budgetViewMode?: 'essential' | 'advanced';
  dashboardLayout?: IDashboardLayout | null;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: 'fr' | 'en';
  currency?: 'EUR';
}

export interface UpdateUserPasswordInput {
  authenticatedUserId?: string;
  email?: string;
  currentPassword?: string;
  recoveryKey?: string;
  emailCode?: string;
  newPassword: string;
}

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

/**
 * Inscrit un nouvel utilisateur et crée automatiquement son premier `Budget Perso`.
 */
export async function registerUser(
  input: RegisterUserInput
): Promise<{ user: IUser; defaultBudget: IBudget; recoveryKey: string }> {
  if (!isValidRegistrationInviteCode(input.inviteCode)) {
    throw new AppError("Code d'accès d'inscription invalide ou manquant", 403);
  }

  const existingUser = await UserModel.findOne({ email: input.email });
  if (existingUser) {
    throw new AppError('Un compte existe déjà avec cette adresse e-mail', 409);
  }

  const passwordHash = await hashSecret(input.password);
  const recoveryKey = generateRecoveryKey();
  const recoveryKeyHash = await hashSecret(normalizeRecoveryKey(recoveryKey));
  const recoveryKeyHint = buildRecoveryKeyHint(recoveryKey);
  const startDay = input.budgetStartDay ?? 1;

  const user = await UserModel.create({
    email: input.email,
    passwordHash,
    recoveryKeyHash,
    recoveryKeyHint,
    tokenVersion: 0,
    displayName: input.displayName,
    avatarEmoji: input.avatarEmoji ?? '🧑',
    hasCompletedOnboarding: false,
    preferences: {
      currency: 'EUR',
      budgetStartDay: startDay,
      theme: 'light'
    }
  });

  const defaultBudget = await BudgetModel.create({
    name: 'Budget Perso',
    type: 'personal',
    ownerId: user._id,
    contributionMode: 'equal_50_50',
    members: [
      {
        userId: user._id,
        role: 'owner',
        color: '#7C3AED',
        declaredMonthlyIncome: 0,
        joinedAt: new Date()
      }
    ],
    budgetStartDay: startDay
  });

  return { user, defaultBudget, recoveryKey };
}

/**
 * Vérifie les identifiants e-mail/mot de passe et retourne l'utilisateur authentifié.
 */
export async function authenticateUser(email: string, password: string): Promise<IUser> {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new AppError('E-mail ou mot de passe incorrect', 401);
  }

  const isValid = await verifySecret(password, user.passwordHash);
  if (!isValid) {
    throw new AppError('E-mail ou mot de passe incorrect', 401);
  }

  return user;
}

/**
 * Récupère un utilisateur par son identifiant ou lève une erreur 404.
 */
export async function getUserByIdOrFail(userId: string | undefined): Promise<IUser> {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new AppError('Utilisateur introuvable', 404);
  }
  return user;
}

/**
 * Met à jour le profil, l'état d'onboarding et les préférences de l'utilisateur.
 */
export async function updateUserProfile(
  userId: string | undefined,
  payload: UpdateUserProfileInput
): Promise<IUser> {
  const user = await getUserByIdOrFail(userId);

  if (payload.displayName !== undefined) user.displayName = payload.displayName;
  if (payload.avatarEmoji !== undefined) user.avatarEmoji = payload.avatarEmoji;
  if (payload.hasCompletedOnboarding !== undefined) {
    user.hasCompletedOnboarding = payload.hasCompletedOnboarding;
  }
  if (payload.budgetStartDay !== undefined) {
    user.preferences.budgetStartDay = payload.budgetStartDay;
  }
  if (payload.theme !== undefined) user.preferences.theme = payload.theme;
  if (payload.currency !== undefined) user.preferences.currency = payload.currency;
  if (payload.defaultTab !== undefined) user.preferences.defaultTab = payload.defaultTab;
  if (payload.budgetViewMode !== undefined) {
    user.preferences.budgetViewMode = payload.budgetViewMode;
  }
  if (payload.dashboardLayout !== undefined) {
    if (payload.dashboardLayout === null) {
      user.preferences.dashboardLayout = undefined;
    } else {
      user.preferences.dashboardLayout = {
        ...(payload.dashboardLayout.order !== undefined
          ? { order: payload.dashboardLayout.order }
          : {}),
        ...(payload.dashboardLayout.hidden !== undefined
          ? { hidden: payload.dashboardLayout.hidden }
          : {}),
        ...(payload.dashboardLayout.hiddenSubViews !== undefined
          ? { hiddenSubViews: payload.dashboardLayout.hiddenSubViews }
          : {})
      };
    }
    user.markModified('preferences');
  }
  if (payload.pinnedEnvelopeNames !== undefined) {
    user.preferences.pinnedEnvelopeNames = payload.pinnedEnvelopeNames;
    user.markModified('preferences');
  }
  if (payload.defaultBudgetSubView !== undefined) {
    user.preferences.defaultBudgetSubView = payload.defaultBudgetSubView;
  }
  if (payload.language !== undefined) user.preferences.language = payload.language;

  await user.save();

  if (payload.budgetStartDay !== undefined) {
    const primaryPersonalBudget = await BudgetModel.findOne({
      ownerId: user._id,
      type: 'personal'
    }).sort({ createdAt: 1 });

    if (primaryPersonalBudget) {
      primaryPersonalBudget.budgetStartDay = payload.budgetStartDay;
      await primaryPersonalBudget.save();
    }
  }

  return user;
}

/**
 * Génère une nouvelle clé de récupération personnelle et révoque la précédente.
 */
export async function regenerateUserRecoveryKey(
  userId: string | undefined
): Promise<{ user: IUser; recoveryKey: string }> {
  const user = await getUserByIdOrFail(userId);
  const recoveryKey = generateRecoveryKey();
  user.recoveryKeyHash = await hashSecret(normalizeRecoveryKey(recoveryKey));
  user.recoveryKeyHint = buildRecoveryKeyHint(recoveryKey);
  await user.save();
  return { user, recoveryKey };
}

/**
 * Génère et envoie un code de réinitialisation à 6 chiffres par e-mail (réponse neutre).
 */
export async function sendUserPasswordResetCode(email: string): Promise<{ ttlMinutes: number }> {
  const user = await UserModel.findOne({ email });
  const ttlMinutes = env.PASSWORD_RESET_CODE_TTL_MINUTES;

  if (user) {
    const code = crypto.randomInt(100000, 1000000).toString();
    user.resetEmailCodeHash = await hashSecret(code);
    user.resetEmailCodeExpiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
    user.resetEmailCodeAttempts = 0;
    await user.save();

    await sendPasswordResetCodeEmail({
      to: user.email,
      displayName: user.displayName,
      code,
      ttlMinutes
    });
  }

  return { ttlMinutes };
}

async function applyNewPasswordAndRevokeSessions(user: IUser, newPassword: string): Promise<void> {
  user.passwordHash = await hashSecret(newPassword);
  user.resetEmailCodeHash = undefined;
  user.resetEmailCodeExpiresAt = undefined;
  user.resetEmailCodeAttempts = 0;
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  await user.save();
  invalidateTokenVersionCache(user._id.toString());
}

/**
 * Met à jour le mot de passe (session active ou réinitialisation par clé/code e-mail/mot de passe actuel)
 * et incrémente `tokenVersion`.
 */
export async function updateUserPassword(
  input: UpdateUserPasswordInput
): Promise<{ user: IUser; shouldRefreshSession: boolean }> {
  const { authenticatedUserId, email, currentPassword, recoveryKey, emailCode, newPassword } =
    input;

  if (authenticatedUserId) {
    if (!currentPassword) {
      throw new AppError('Le mot de passe actuel est requis', 400);
    }
    const user = await getUserByIdOrFail(authenticatedUserId);
    const matches = await verifySecret(currentPassword, user.passwordHash);
    if (!matches) {
      throw new AppError('Mot de passe actuel incorrect', 401);
    }

    await applyNewPasswordAndRevokeSessions(user, newPassword);
    return { user, shouldRefreshSession: true };
  }

  if (!email) {
    throw new AppError('L’adresse e-mail est requise pour réinitialiser le mot de passe', 400);
  }

  if (!recoveryKey && !emailCode && !currentPassword) {
    throw new AppError(
      'La clé de récupération, le code e-mail ou le mot de passe actuel est requis pour réinitialiser le mot de passe',
      401
    );
  }

  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new AppError(
      recoveryKey
        ? 'Clé de récupération invalide'
        : emailCode
          ? 'Code de réinitialisation invalide ou expiré'
          : 'E-mail ou mot de passe actuel incorrect',
      401
    );
  }

  if (recoveryKey) {
    const normalized = normalizeRecoveryKey(recoveryKey);
    const matchesRecovery =
      Boolean(user.recoveryKeyHash) && (await verifySecret(normalized, user.recoveryKeyHash!));
    if (!matchesRecovery) {
      throw new AppError('Clé de récupération invalide', 401);
    }
  } else if (emailCode) {
    if (!user.resetEmailCodeHash || !user.resetEmailCodeExpiresAt) {
      throw new AppError('Code de réinitialisation invalide ou expiré', 401);
    }

    if (user.resetEmailCodeExpiresAt.getTime() < Date.now()) {
      user.resetEmailCodeHash = undefined;
      user.resetEmailCodeExpiresAt = undefined;
      user.resetEmailCodeAttempts = 0;
      await user.save();
      throw new AppError(
        'Le code de réinitialisation a expiré. Demandez un nouveau code par e-mail.',
        410
      );
    }

    const maxAttempts = env.PASSWORD_RESET_MAX_ATTEMPTS;

    if ((user.resetEmailCodeAttempts ?? 0) >= maxAttempts) {
      user.resetEmailCodeHash = undefined;
      user.resetEmailCodeExpiresAt = undefined;
      user.resetEmailCodeAttempts = 0;
      await user.save();
      throw new AppError(
        'Trop de tentatives erronées. Veuillez demander un nouveau code par e-mail.',
        429
      );
    }

    const matchesCode = await verifySecret(emailCode, user.resetEmailCodeHash);
    if (!matchesCode) {
      user.resetEmailCodeAttempts = (user.resetEmailCodeAttempts ?? 0) + 1;
      if (user.resetEmailCodeAttempts >= maxAttempts) {
        user.resetEmailCodeHash = undefined;
        user.resetEmailCodeExpiresAt = undefined;
        user.resetEmailCodeAttempts = 0;
        await user.save();
        throw new AppError(
          'Trop de tentatives erronées. Veuillez demander un nouveau code par e-mail.',
          429
        );
      }
      await user.save();
      throw new AppError('Code de réinitialisation invalide', 401);
    }
  } else if (currentPassword) {
    const matchesCurrent = await verifySecret(currentPassword, user.passwordHash);
    if (!matchesCurrent) {
      throw new AppError('Mot de passe actuel incorrect', 401);
    }
  }

  await applyNewPasswordAndRevokeSessions(user, newPassword);
  return { user, shouldRefreshSession: false };
}

/**
 * Vérifie le mot de passe actuel et supprime définitivement le compte et ses données (RGPD Art. 17).
 */
export async function deleteUserAccount(userId: string | undefined, currentPassword: string) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  const user = await getUserByIdOrFail(userId);
  const matchesPassword = await verifySecret(currentPassword, user.passwordHash);
  if (!matchesPassword) {
    throw new AppError('Mot de passe actuel incorrect', 401);
  }

  const summary = await deleteUserAccountCascade(user._id.toString());
  invalidateTokenVersionCache(user._id.toString());
  return summary;
}
