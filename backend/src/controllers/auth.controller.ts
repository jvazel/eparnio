import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { env } from '../config/env';
import {
  clearAuthCookies,
  parseCookieHeader,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
  verifyRefreshToken
} from '../middlewares/auth.middleware';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetResponse } from '../models/Budget.model';
import {
  BUDGET_SUB_VIEW_IDS,
  DASHBOARD_SUB_VIEW_IDS,
  DASHBOARD_WIDGET_IDS,
  toUserResponse,
  UserModel
} from '../models/User.model';
import {
  authenticateUser,
  buildRecoveryKeyHint,
  deleteUserAccount,
  generateRecoveryKey,
  getUserByIdOrFail,
  normalizeRecoveryKey,
  regenerateUserRecoveryKey,
  registerUser,
  sendUserPasswordResetCode,
  updateUserPassword,
  updateUserProfile
} from '../services/auth.service';

export { buildRecoveryKeyHint, generateRecoveryKey, normalizeRecoveryKey };

export const strongPasswordSchema = z
  .string()
  .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
  .max(128, 'Le mot de passe est trop long')
  .regex(/[A-Z]/, 'Le mot de passe doit contenir au moins une majuscule')
  .regex(/[a-z]/, 'Le mot de passe doit contenir au moins une minuscule')
  .regex(/[0-9]/, 'Le mot de passe doit contenir au moins un chiffre');

export const registerSchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide').toLowerCase(),
  password: strongPasswordSchema,
  displayName: z
    .string()
    .trim()
    .min(1, 'Le prénom ou pseudo est requis')
    .max(60, 'Le prénom ou pseudo ne doit pas dépasser 60 caractères'),
  avatarEmoji: z.string().trim().min(1).max(16).optional(),
  budgetStartDay: z.coerce.number().int().min(1).max(31).optional(),
  inviteCode: z.string().trim().max(128).optional()
});

export const loginSchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide').toLowerCase(),
  password: z.string().min(1, 'Le mot de passe est requis')
});

const dashboardWidgetIdSchema = z.enum(DASHBOARD_WIDGET_IDS);
const dashboardSubViewIdSchema = z.enum(DASHBOARD_SUB_VIEW_IDS);

const dashboardLayoutSchema = z
  .object({
    order: z
      .array(dashboardWidgetIdSchema)
      .max(DASHBOARD_WIDGET_IDS.length)
      .transform((items) => Array.from(new Set(items)))
      .optional(),
    hidden: z
      .array(dashboardWidgetIdSchema)
      .max(DASHBOARD_WIDGET_IDS.length)
      .transform((items) => Array.from(new Set(items)))
      .optional(),
    hiddenSubViews: z
      .array(dashboardSubViewIdSchema)
      .max(DASHBOARD_SUB_VIEW_IDS.length)
      .transform((items) => Array.from(new Set(items)))
      .optional()
  })
  .nullable();

export const updateProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, 'Le prénom ou pseudo ne peut pas être vide')
    .max(60)
    .optional(),
  avatarEmoji: z.string().trim().min(1).max(16).optional(),
  hasCompletedOnboarding: z.boolean().optional(),
  budgetStartDay: z.coerce.number().int().min(1).max(31).optional(),
  theme: z.enum(['light', 'dark']).optional(),
  defaultTab: z.enum(['revenus', 'depenses', 'enveloppes', 'epargne', 'budget']).optional(),
  budgetViewMode: z.enum(['essential', 'advanced']).optional(),
  dashboardLayout: dashboardLayoutSchema.optional(),
  pinnedEnvelopeNames: z
    .array(z.string().trim().min(1).max(60))
    .max(3, 'Vous pouvez épingler au maximum 3 enveloppes')
    .transform((items) => Array.from(new Set(items)))
    .optional(),
  defaultBudgetSubView: z.enum(BUDGET_SUB_VIEW_IDS).optional(),
  language: z.enum(['fr', 'en']).optional(),
  currency: z.literal('EUR').optional()
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide').toLowerCase()
});

export const updatePasswordSchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide').toLowerCase().optional(),
  currentPassword: z.string().min(1, 'Le mot de passe actuel ne peut pas être vide').optional(),
  recoveryKey: z.string().trim().min(4, 'Clé de récupération invalide').max(32).optional(),
  emailCode: z.string().trim().regex(/^\d{6}$/, 'Le code e-mail doit contenir 6 chiffres').optional(),
  newPassword: strongPasswordSchema
});

export const deleteAccountSchema = z.object({
  currentPassword: z.string().min(1, 'Le mot de passe actuel est requis'),
  confirmation: z.literal('SUPPRIMER', {
    error: 'Veuillez saisir exactement « SUPPRIMER » pour confirmer'
  })
});

export function getAuthConfig(_req: Request, res: Response): void {
  res.json({
    status: 'ok',
    registrationRequiresInviteCode: Boolean(env.REGISTRATION_INVITE_CODE)
  });
}

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const payload = req.body as z.infer<typeof registerSchema>;
    const { user, defaultBudget, recoveryKey } = await registerUser(payload);

    const { accessToken: token } = setAuthCookies(res, {
      id: user._id.toString(),
      email: user.email,
      tokenVersion: user.tokenVersion ?? 0
    });

    res.status(201).json({
      status: 'ok',
      token,
      recoveryKey,
      user: toUserResponse(user),
      defaultBudget: toBudgetResponse(defaultBudget)
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body as z.infer<typeof loginSchema>;
    const user = await authenticateUser(email, password);

    const { accessToken: token } = setAuthCookies(res, {
      id: user._id.toString(),
      email: user.email,
      tokenVersion: user.tokenVersion ?? 0
    });

    res.status(200).json({
      status: 'ok',
      token,
      user: toUserResponse(user)
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await getUserByIdOrFail(req.user?.id);
    res.status(200).json({ status: 'ok', user: toUserResponse(user) });
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const payload = req.body as z.infer<typeof updateProfileSchema>;
    const user = await updateUserProfile(req.user?.id, payload);
    res.status(200).json({ status: 'ok', user: toUserResponse(user) });
  } catch (err) {
    next(err);
  }
}

export async function regenerateRecoveryKey(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { user, recoveryKey } = await regenerateUserRecoveryKey(req.user?.id);
    res.status(200).json({
      status: 'ok',
      recoveryKey,
      user: toUserResponse(user)
    });
  } catch (err) {
    next(err);
  }
}

export async function requestPasswordResetEmailCode(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email } = req.body as z.infer<typeof forgotPasswordSchema>;
    const { ttlMinutes } = await sendUserPasswordResetCode(email);

    res.status(200).json({
      status: 'ok',
      message: `Si un compte existe pour cette adresse, un code à 6 chiffres (valable ${ttlMinutes} min) a été envoyé par e-mail.`
    });
  } catch (err) {
    next(err);
  }
}

export async function updatePassword(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = req.body as z.infer<typeof updatePasswordSchema>;
    const { user, shouldRefreshSession } = await updateUserPassword({
      authenticatedUserId: req.user?.id,
      ...payload
    });

    let refreshedToken: string | undefined;
    if (shouldRefreshSession) {
      const { accessToken } = setAuthCookies(res, {
        id: user._id.toString(),
        email: user.email,
        tokenVersion: user.tokenVersion
      });
      refreshedToken = accessToken;
    }

    res.status(200).json({
      status: 'ok',
      message: 'Mot de passe mis à jour avec succès',
      ...(refreshedToken ? { token: refreshedToken } : {})
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { currentPassword } = req.body as z.infer<typeof deleteAccountSchema>;
    const summary = await deleteUserAccount(req.user?.id, currentPassword);
    clearAuthCookies(res);

    res.status(200).json({
      status: 'ok',
      message: 'Votre compte et vos données ont été supprimés définitivement.',
      summary
    });
  } catch (err) {
    next(err);
  }
}

export async function refreshSession(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const cookies = parseCookieHeader(req.headers.cookie);
    const refreshToken = cookies[REFRESH_COOKIE_NAME];
    if (!refreshToken) {
      throw new AppError('Refresh token manquant', 401);
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await UserModel.findById(decoded.id);
    if (!user) {
      clearAuthCookies(res);
      throw new AppError('Compte introuvable ou supprimé', 401);
    }

    if ((user.tokenVersion ?? 0) !== (decoded.tokenVersion ?? 0)) {
      clearAuthCookies(res);
      throw new AppError('Session révoquée. Veuillez vous reconnecter.', 401);
    }

    const { accessToken } = setAuthCookies(res, {
      id: user._id.toString(),
      email: user.email,
      tokenVersion: user.tokenVersion ?? 0
    });

    res.status(200).json({
      status: 'ok',
      token: accessToken,
      user: toUserResponse(user)
    });
  } catch (err) {
    next(err);
  }
}

export function logout(_req: Request, res: Response): void {
  clearAuthCookies(res);
  res.status(200).json({
    status: 'ok',
    message: 'Déconnexion réussie'
  });
}
