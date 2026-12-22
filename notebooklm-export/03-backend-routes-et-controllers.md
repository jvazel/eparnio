# Eparnio — Backend Routes & Controllers

> Export généré automatiquement pour NotebookLM — **28 fichiers**.

## Table des matières

- `backend/src/controllers/analytics.controller.ts`
- `backend/src/controllers/auth.controller.ts`
- `backend/src/controllers/budget.controller.ts`
- `backend/src/controllers/budgetTemplate.controller.ts`
- `backend/src/controllers/cashFlowForecast.controller.ts`
- `backend/src/controllers/envelope.controller.ts`
- `backend/src/controllers/export.controller.ts`
- `backend/src/controllers/goal.controller.ts`
- `backend/src/controllers/netWorth.controller.ts`
- `backend/src/controllers/notification.controller.ts`
- `backend/src/controllers/payeeRule.controller.ts`
- `backend/src/controllers/period.controller.ts`
- `backend/src/controllers/realtime.controller.ts`
- `backend/src/controllers/search.controller.ts`
- `backend/src/controllers/transaction.controller.ts`
- `backend/src/controllers/webauthn.controller.ts`
- `backend/src/controllers/weeklyHabit.controller.ts`
- `backend/src/routes/auth.routes.ts`
- `backend/src/routes/budget.routes.ts`
- `backend/src/routes/budgetData.routes.ts`
- `backend/src/routes/docs.routes.ts`
- `backend/src/routes/envelope.routes.ts`
- `backend/src/routes/goal.routes.ts`
- `backend/src/routes/index.ts`
- `backend/src/routes/notification.routes.ts`
- `backend/src/routes/period.routes.ts`
- `backend/src/routes/periodActions.routes.ts`
- `backend/src/routes/transaction.routes.ts`

---

## `backend/src/controllers/analytics.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  computeAllocationBreakdown,
  computeBudgetTagDetailForUser,
  computeBudgetTagsSummaryForUser,
  computeBudgetTrends,
  computeBudgetWrappedForUser,
  computeDailyBudgetMetrics,
  computePeriodAnalytics,
  computePeriodCalendarForUser,
  type AllocationBreakdown,
  type AllocationSlice,
  type DailyBudgetMetrics,
  type MemberBreakdownItem
} from '../services/analytics.service';

export {
  computeAllocationBreakdown,
  computeDailyBudgetMetrics,
  type AllocationBreakdown,
  type AllocationSlice,
  type DailyBudgetMetrics,
  type MemberBreakdownItem
};

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const periodAnalyticsParamsSchema = z.object({
  periodId: objectIdSchema
});

export const periodAnalyticsQuerySchema = z.object({
  referenceDate: z.string().datetime({ offset: true }).optional()
});

const trendsQuerySchema = z.object({
  months: z.coerce.number().int().min(1).max(36).default(6)
});

/**
 * Retourne l'analyse complète d'une période budgétaire pour l'onglet « Budget »
 * (Entrées et sorties d'argent, Budget quotidien, Part des dépenses, Base Zéro et Bilan par membre).
 */
export async function getPeriodAnalytics(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodAnalyticsParamsSchema>;
    const { referenceDate } = req.query as z.infer<typeof periodAnalyticsQuerySchema>;

    const analytics = await computePeriodAnalytics(periodId, req.user?.id, referenceDate);
    res.status(200).json({ status: 'ok', analytics });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/budgets/:budgetId/trends?months=6
 * Retourne l'historique mensuel (Revenus, Fixes, Variables, Épargne) sur N mois.
 */
export async function getBudgetTrends(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const budgetId = String(req.params.budgetId);
    const { months } = trendsQuerySchema.parse(req.query);

    const result = await computeBudgetTrends(budgetId, months);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getTagsSummary(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { id } = req.params as { id: string };
    const tags = await computeBudgetTagsSummaryForUser(id, userId);
    res.status(200).json({ status: 'ok', tags });
  } catch (err) {
    next(err);
  }
}

export async function getTagDetailAnalytics(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { id, tag } = req.params as { id: string; tag: string };
    const analytics = await computeBudgetTagDetailForUser(id, userId, tag);
    res.status(200).json({ status: 'ok', analytics });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodCalendarHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { periodId } = req.params as { periodId: string };
    const referenceDateParam = req.query.referenceDate as string | undefined;
    const calendar = await computePeriodCalendarForUser(periodId, userId, referenceDateParam);
    res.status(200).json({ status: 'ok', calendar });
  } catch (err) {
    next(err);
  }
}

export async function getBudgetWrappedHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { budgetId } = req.params as { budgetId: string };
    const yearParam = req.query.year as string | undefined;
    const wrapped = await computeBudgetWrappedForUser(budgetId, userId, yearParam);
    res.status(200).json({ status: 'ok', wrapped });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/auth.controller.ts`

```ts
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

```

---

## `backend/src/controllers/budget.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetModel } from '../models/Budget.model';
import { BudgetActivityModel } from '../models/BudgetActivity.model';
import { BudgetPeriodModel, toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { BudgetTemplateModel } from '../models/BudgetTemplate.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PayeeRuleModel } from '../models/PayeeRule.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import { TransactionModel } from '../models/Transaction.model';
import {
  buildBudgetResponseWithUsers,
  buildBudgetsListResponseWithUsers,
  generateOrRegenerateInviteCode,
  joinBudgetByInviteCode,
  removeBudgetMember,
  updateBudgetContributionSplit
} from '../services/invite.service';
import { withOptionalTransaction } from '../utils/dbTransaction';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const budgetIdParamsSchema = z.object({
  id: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant de budget invalide')
});

export const inviteCodeParamsSchema = z.object({
  inviteCode: z
    .string()
    .trim()
    .min(4, 'Le code d’invitation est trop court')
    .max(32, 'Le code d’invitation est trop long')
});

export const removeMemberParamsSchema = z.object({
  id: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant de budget invalide'),
  userId: objectIdSchema
});

export const createBudgetSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Le nom de l’espace budget est requis')
    .max(60, 'Le nom ne doit pas dépasser 60 caractères'),
  type: z.enum(['personal', 'shared']).default('personal'),
  budgetStartDay: z.coerce.number().int().min(1).max(31).default(1),
  contributionMode: z.enum(['equal_50_50', 'income_prorata', 'custom']).default('equal_50_50')
});

export const allocationTargetSchema = z
  .object({
    preset: z.enum(['classic', 'tight', 'saver', 'custom']),
    fixedPct: z.coerce.number().int().min(0).max(100),
    variablePct: z.coerce.number().int().min(0).max(100),
    savingsPct: z.coerce.number().int().min(0).max(100)
  })
  .refine(
    (data) => data.fixedPct + data.variablePct + data.savingsPct === 100,
    'La somme des pourcentages (Fixes + Variables + Épargne) doit être égale à 100 %'
  );

export const updateBudgetSchema = z.object({
  name: z.string().trim().min(1, 'Le nom ne peut pas être vide').max(60).optional(),
  budgetStartDay: z.coerce.number().int().min(1).max(31).optional(),
  contributionMode: z.enum(['equal_50_50', 'income_prorata', 'custom']).optional(),
  allocationTarget: allocationTargetSchema.optional()
});

export const contributionSplitBodySchema = z.object({
  contributionMode: z.enum(['equal_50_50', 'income_prorata', 'custom']),
  targetAmount: z.coerce.number().min(0).max(10_000_000).optional(),
  periodId: objectIdSchema.optional(),
  applyToPeriod: z.boolean().optional(),
  members: z
    .array(
      z.object({
        userId: objectIdSchema,
        declaredMonthlyIncome: z.coerce.number().min(0).max(10_000_000).optional(),
        role: z.enum(['editor', 'viewer']).optional(),
        customAmount: z.coerce.number().min(0).max(10_000_000).optional()
      })
    )
    .optional()
});

/**
 * Liste tous les espaces budgétaires auxquels appartient l'utilisateur connecté.
 */
export async function listBudgets(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;
    const budgets = await BudgetModel.find({ 'members.userId': userId }).sort({ createdAt: 1 });

    res.status(200).json({
      status: 'ok',
      budgets: await buildBudgetsListResponseWithUsers(budgets)
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Crée un nouvel espace budgétaire (personnel ou partagé) dont l'utilisateur est propriétaire.
 */
export async function createBudget(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;
    const { name, type, budgetStartDay, contributionMode } = req.body as z.infer<
      typeof createBudgetSchema
    >;

    const budget = await BudgetModel.create({
      name,
      type,
      ownerId: userId,
      contributionMode,
      members: [
        {
          userId,
          role: 'owner',
          color: '#7C3AED',
          declaredMonthlyIncome: 0,
          joinedAt: new Date()
        }
      ],
      budgetStartDay
    });

    res.status(201).json({
      status: 'ok',
      budget: await buildBudgetResponseWithUsers(budget)
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour le nom, le jour de début de cycle ou le mode de répartition d'un budget.
 */
export async function updateBudget(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;
    const payload = req.body as z.infer<typeof updateBudgetSchema>;

    const budget = await BudgetModel.findById(id);
    if (!budget) {
      throw new AppError('Espace budgétaire introuvable', 404);
    }

    const member = budget.members.find((m) => m.userId.toString() === userId);
    if (!member || member.role === 'viewer') {
      throw new AppError('Vous n’avez pas les droits pour modifier cet espace budgétaire', 403);
    }

    if (payload.name !== undefined) {
      budget.name = payload.name;
    }
    if (payload.budgetStartDay !== undefined) {
      budget.budgetStartDay = payload.budgetStartDay;
    }
    if (payload.contributionMode !== undefined) {
      budget.contributionMode = payload.contributionMode;
    }
    if (payload.allocationTarget !== undefined) {
      budget.allocationTarget = payload.allocationTarget;
    }

    await budget.save();

    res.status(200).json({
      status: 'ok',
      budget: await buildBudgetResponseWithUsers(budget)
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un espace budgétaire secondaire (réservé au propriétaire et impossible pour le dernier espace).
 */
export async function deleteBudget(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;

    const budget = await BudgetModel.findById(id);
    if (!budget) {
      throw new AppError('Espace budgétaire introuvable', 404);
    }

    if (budget.ownerId.toString() !== userId) {
      throw new AppError('Seul le propriétaire peut supprimer cet espace budgétaire', 403);
    }

    const accessibleCount = await BudgetModel.countDocuments({ 'members.userId': userId });
    if (accessibleCount <= 1) {
      throw new AppError('Impossible de supprimer votre dernier espace budgétaire', 400);
    }

    await withOptionalTransaction(async (session) => {
      const opts = session ? { session } : {};
      await TransactionModel.deleteMany({ budgetId: budget._id }, opts);
      await EnvelopeModel.deleteMany({ budgetId: budget._id }, opts);
      await SavingsGoalModel.deleteMany({ budgetId: budget._id }, opts);
      await AssetAccountModel.deleteMany({ budgetId: budget._id }, opts);
      await BudgetPeriodModel.deleteMany({ budgetId: budget._id }, opts);
      await BudgetTemplateModel.deleteMany({ budgetId: budget._id }, opts);
      await PayeeRuleModel.deleteMany({ budgetId: budget._id }, opts);
      await BudgetActivityModel.deleteMany({ budgetId: budget._id }, opts);
      await budget.deleteOne(opts);
    });

    res.status(200).json({
      status: 'ok',
      message: 'Espace budgétaire supprimé'
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Génère ou régénère un code d'invitation unique pour partager l'espace budgétaire.
 */
export async function generateInvite(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;
    const result = await generateOrRegenerateInviteCode(id, req.user?.id);

    res.status(200).json({
      status: 'ok',
      inviteCode: result.inviteCode,
      inviteExpiresAt: result.inviteExpiresAt,
      budget: result.budget
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Permet à un utilisateur authentifié de rejoindre un budget partagé via son code d'invitation.
 */
export async function joinBudget(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { inviteCode } = req.params as z.infer<typeof inviteCodeParamsSchema>;
    const result = await joinBudgetByInviteCode(inviteCode, req.user?.id);

    res.status(200).json({
      status: 'ok',
      alreadyMember: result.alreadyMember,
      budget: result.budget
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Calcule et sauvegarde la répartition 50/50 ou au prorata des revenus des membres.
 */
export async function updateContributionSplit(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;
    const payload = req.body as z.infer<typeof contributionSplitBodySchema>;
    const result = await updateBudgetContributionSplit(id, req.user?.id, payload);

    res.status(200).json({
      status: 'ok',
      budget: result.budget,
      split: result.split,
      ...(result.period ? { period: toBudgetPeriodResponse(result.period) } : {})
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retire un membre d'un budget partagé (par le propriétaire ou départ volontaire).
 */
export async function removeMember(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id, userId } = req.params as z.infer<typeof removeMemberParamsSchema>;
    const result = await removeBudgetMember(id, req.user?.id, userId);

    res.status(200).json({
      status: 'ok',
      removedUserId: result.removedUserId,
      budget: result.budget
    });
  } catch (err) {
    next(err);
  }
}


export const createQuickTemplateBodySchema = z.object({
  label: z.string().trim().min(1, 'Le libellé est requis').max(60),
  envelopeName: z.string().trim().min(1, 'Le nom d’enveloppe est requis').max(60),
  defaultAmount: z.coerce.number().positive().optional()
});

export const quickTemplateParamsSchema = z.object({
  id: objectIdSchema,
  templateId: objectIdSchema
});

export async function createQuickTemplate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;
    const body = req.body as z.infer<typeof createQuickTemplateBodySchema>;

    const { assertBudgetAccess } = await import('../services/budgetAccess.service');
    const { toBudgetResponse } = await import('../models/Budget.model');
    const { budget } = await assertBudgetAccess(id, req.user?.id, { requireWrite: true });

    const normalizedEnvelopeName = body.envelopeName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

    const nextOrder = budget.quickTemplates.length;
    budget.quickTemplates.push({
      _id: new Types.ObjectId(),
      label: body.label.trim(),
      envelopeName: normalizedEnvelopeName,
      ...(body.defaultAmount !== undefined ? { defaultAmount: Math.round(body.defaultAmount * 100) / 100 } : {}),
      order: nextOrder
    });

    await budget.save();

    res.status(201).json({
      status: 'ok',
      quickTemplates: toBudgetResponse(budget).quickTemplates
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteQuickTemplate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id, templateId } = req.params as z.infer<typeof quickTemplateParamsSchema>;
    const { assertBudgetAccess } = await import('../services/budgetAccess.service');
    const { toBudgetResponse } = await import('../models/Budget.model');
    const { budget } = await assertBudgetAccess(id, req.user?.id, { requireWrite: true });

    const beforeCount = budget.quickTemplates.length;
    budget.quickTemplates = budget.quickTemplates.filter(
      (tpl: { _id: { toString(): string } }) => tpl._id.toString() !== templateId
    );

    if (budget.quickTemplates.length === beforeCount) {
      throw new AppError('Modèle favori introuvable', 404);
    }

    await budget.save();

    res.status(200).json({
      status: 'ok',
      quickTemplates: toBudgetResponse(budget).quickTemplates
    });
  } catch (err) {
    next(err);
  }
}

export const listBudgetActivityQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).optional(),
  before: z.string().datetime().optional()
});

/**
 * Retourne le fil d'activité récente d'un budget commun (pagination par curseur `before`).
 */
export async function getBudgetActivity(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof budgetIdParamsSchema>;
    const { limit, before } = req.query as z.infer<typeof listBudgetActivityQuerySchema>;
    const { listBudgetActivity } = await import('../services/activity.service');

    const result = await listBudgetActivity({
      budgetId: id,
      userId: req.user?.id,
      limit,
      before
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/budgetTemplate.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import {
  BudgetTemplateModel,
  toBudgetTemplateResponse,
  type IBudgetTemplateItem
} from '../models/BudgetTemplate.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import {
  buildTemplateItemsFromPeriod,
  previewOrApplyTemplate
} from '../services/budgetTemplate.service';

const objectIdSchema = z
  .string()
  .refine((v) => Types.ObjectId.isValid(v), 'Identifiant invalide');

export const templateBudgetParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const templateItemParamsSchema = z.object({
  budgetId: objectIdSchema,
  templateId: objectIdSchema
});

export const applyTemplateParamsSchema = z.object({
  periodId: objectIdSchema
});

const templateItemBodySchema = z.object({
  pillar: z.enum(['variable_envelope', 'savings']),
  name: z.string().trim().min(1, 'Le nom du poste est requis').max(120),
  icon: z.string().trim().max(16).optional().default('💡'),
  color: z.string().trim().max(32).optional().default('#38BDF8'),
  allocatedAmount: z
    .number()
    .refine((v) => Number.isFinite(v) && v >= 0, 'Le montant doit être positif ou nul'),
  linkedGoalId: objectIdSchema.optional(),
  rolloverEnabled: z.boolean().optional(),
  rolloverMode: z.enum(['positive_only', 'both']).optional(),
  order: z.number().int().min(0).optional()
});

export const createBudgetTemplateBodySchema = z
  .object({
    name: z.string().trim().min(1, 'Le nom du scénario est requis').max(60),
    icon: z.string().trim().max(16).optional().default('🎭'),
    color: z.string().trim().max(32).optional().default('#7C3AED'),
    description: z.string().trim().max(160).optional(),
    sourcePeriodId: objectIdSchema.optional(),
    items: z.array(templateItemBodySchema).max(100).optional()
  })
  .refine((data) => Boolean(data.sourcePeriodId) || Array.isArray(data.items), {
    message: 'Fournissez soit une période source (`sourcePeriodId`), soit une liste `items`.'
  });

export const updateBudgetTemplateBodySchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  icon: z.string().trim().max(16).optional(),
  color: z.string().trim().max(32).optional(),
  description: z.string().trim().max(160).nullable().optional(),
  items: z.array(templateItemBodySchema).max(100).optional()
});

export const applyBudgetTemplateBodySchema = z.object({
  templateId: objectIdSchema,
  dryRun: z.boolean().optional().default(false)
});

function assertCanWrite(role?: string, isOwner?: boolean): void {
  if (isOwner) return;
  if (role === 'viewer') {
    throw new AppError('Accès en lecture seule : vous ne pouvez pas modifier ce budget', 403);
  }
}

export async function listBudgetTemplates(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof templateBudgetParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);

    const templates = await BudgetTemplateModel.find({ budgetId: budget._id }).sort({
      updatedAt: -1,
      name: 1
    });

    res.status(200).json({
      status: 'ok',
      templates: templates.map(toBudgetTemplateResponse)
    });
  } catch (err) {
    next(err);
  }
}

export async function createBudgetTemplate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId } = req.params as z.infer<typeof templateBudgetParamsSchema>;
    const body = req.body as z.infer<typeof createBudgetTemplateBodySchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    let items: IBudgetTemplateItem[];
    if (body.sourcePeriodId) {
      items = await buildTemplateItemsFromPeriod(budget._id, body.sourcePeriodId);
    } else {
      items = (body.items ?? []).map((item, idx) => ({
        pillar: item.pillar,
        name: item.name,
        icon: item.icon ?? '💡',
        color: item.color ?? '#38BDF8',
        allocatedAmount: item.allocatedAmount,
        ...(item.linkedGoalId ? { linkedGoalId: new Types.ObjectId(item.linkedGoalId) } : {}),
        ...(item.rolloverEnabled !== undefined ? { rolloverEnabled: item.rolloverEnabled } : {}),
        ...(item.rolloverMode ? { rolloverMode: item.rolloverMode } : {}),
        order: item.order ?? idx
      }));
    }

    const created = await BudgetTemplateModel.create({
      budgetId: budget._id,
      name: body.name,
      icon: body.icon ?? '🎭',
      color: body.color ?? '#7C3AED',
      ...(body.description ? { description: body.description } : {}),
      items,
      createdBy: new Types.ObjectId(req.user.id)
    });

    res.status(201).json({
      status: 'ok',
      template: toBudgetTemplateResponse(created)
    });
  } catch (err) {
    next(err);
  }
}

export async function updateBudgetTemplate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId, templateId } = req.params as z.infer<typeof templateItemParamsSchema>;
    const body = req.body as z.infer<typeof updateBudgetTemplateBodySchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    const existing = await BudgetTemplateModel.findOne({
      _id: templateId,
      budgetId: budget._id
    });
    if (!existing) {
      throw new AppError('Scénario de budget introuvable', 404);
    }

    if (body.name !== undefined) existing.name = body.name;
    if (body.icon !== undefined) existing.icon = body.icon;
    if (body.color !== undefined) existing.color = body.color;
    if (body.description !== undefined) {
      existing.description = body.description === null ? undefined : body.description;
    }
    if (body.items !== undefined) {
      existing.items = body.items.map((item, idx) => ({
        pillar: item.pillar,
        name: item.name,
        icon: item.icon ?? '💡',
        color: item.color ?? '#38BDF8',
        allocatedAmount: item.allocatedAmount,
        ...(item.linkedGoalId ? { linkedGoalId: new Types.ObjectId(item.linkedGoalId) } : {}),
        ...(item.rolloverEnabled !== undefined ? { rolloverEnabled: item.rolloverEnabled } : {}),
        ...(item.rolloverMode ? { rolloverMode: item.rolloverMode } : {}),
        order: item.order ?? idx
      }));
    }

    await existing.save();

    res.status(200).json({
      status: 'ok',
      template: toBudgetTemplateResponse(existing)
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteBudgetTemplate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId, templateId } = req.params as z.infer<typeof templateItemParamsSchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    const deleted = await BudgetTemplateModel.findOneAndDelete({
      _id: templateId,
      budgetId: budget._id
    });
    if (!deleted) {
      throw new AppError('Scénario de budget introuvable', 404);
    }

    res.status(200).json({
      status: 'ok',
      deletedId: templateId
    });
  } catch (err) {
    next(err);
  }
}

export async function applyBudgetTemplateHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { periodId } = req.params as z.infer<typeof applyTemplateParamsSchema>;
    const { templateId, dryRun } = req.body as z.infer<typeof applyBudgetTemplateBodySchema>;

    const period = await BudgetPeriodModel.findById(periodId);
    if (!period) {
      throw new AppError('Période budgétaire introuvable', 404);
    }

    const { budget, member } = await assertBudgetAccess(period.budgetId.toString(), req.user.id);
    if (!dryRun) {
      assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);
    }

    const result = await previewOrApplyTemplate({
      budgetId: budget._id,
      periodId: period._id,
      templateId,
      dryRun: Boolean(dryRun)
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/cashFlowForecast.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import {
  getCashFlowForecast,
  type ForecastHorizonMonths,
} from '../services/cashFlowForecast.service';

export const cashFlowForecastParamsSchema = z.object({
  budgetId: z.string().regex(/^[a-f\d]{24}$/i, 'Identifiant de budget invalide'),
});

export const cashFlowForecastQuerySchema = z.object({
  months: z
    .enum(['3', '6', '12'])
    .optional()
    .default('3')
    .transform((v) => Number(v) as ForecastHorizonMonths),
  accountId: z
    .string()
    .regex(/^[a-f\d]{24}$/i, 'Identifiant de compte invalide')
    .optional(),
  estimatedMonthlyIncome: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, 'Revenu mensuel estimé invalide')
    .optional(),
});

export async function getCashFlowForecastHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof cashFlowForecastParamsSchema>;
    const rawMonths = Number(req.query.months ?? 3);
    const months = (rawMonths === 6 || rawMonths === 12 ? rawMonths : 3) as ForecastHorizonMonths;
    const accountId =
      typeof req.query.accountId === 'string' && req.query.accountId.length > 0
        ? req.query.accountId
        : undefined;
    const rawEst = req.query.estimatedMonthlyIncome;
    const estimatedMonthlyIncome =
      typeof rawEst === 'string' && rawEst.length > 0 && Number.isFinite(Number(rawEst))
        ? Number(rawEst)
        : undefined;
    const forecast = await getCashFlowForecast(
      budgetId,
      req.user!.id,
      months,
      accountId,
      new Date(),
      estimatedMonthlyIncome
    );
    res.status(200).json({ status: 'ok', forecast });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/envelope.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  bulkUpdateEnvelopesPaidForPeriod,
  createEnvelopeForPeriod,
  deleteEnvelopeForPeriod,
  getEnvelopeHistoryForPeriod,
  getEnvelopePaceComparisonForPeriod,
  listEnvelopesForPeriod,
  reorderEnvelopesForPeriod,
  updateEnvelopeForPeriod
} from '../services/envelope.service';
import { transferEnvelopeBudget } from '../services/envelopeRebalance.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

const pillarEnum = z.enum(['income', 'fixed_charge', 'variable_envelope', 'savings']);
const recurrenceFrequencyEnum = z.enum(['monthly', 'quarterly', 'semiannual', 'yearly']);

export const periodParamsSchema = z.object({
  periodId: objectIdSchema
});

export const envelopeItemParamsSchema = z.object({
  periodId: objectIdSchema,
  id: objectIdSchema
});

export const listEnvelopesQuerySchema = z.object({
  pillar: pillarEnum.optional()
});

export const createEnvelopeBodySchema = z.object({
  pillar: pillarEnum,
  name: z
    .string()
    .trim()
    .min(1, 'Le nom est requis')
    .max(80, 'Le nom ne doit pas dépasser 80 caractères'),
  allocatedAmount: z.coerce.number().min(0, 'Le montant doit être positif ou nul'),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  date: z.coerce.date().optional(),
  isRecurring: z.boolean().optional(),
  isSubscription: z.boolean().optional(),
  recurrenceFrequency: recurrenceFrequencyEnum.optional(),
  recurrenceEndDate: z.coerce.date().nullable().optional(),
  recurrenceRemainingCount: z.coerce.number().int().min(1).max(600).nullable().optional(),
  isPaid: z.boolean().optional(),
  rolloverEnabled: z.boolean().optional(),
  rolloverMode: z.enum(['positive_only', 'both']).optional(),
  memberId: objectIdSchema.optional(),
  linkedGoalId: objectIdSchema.optional()
});

export const updateEnvelopeBodySchema = z.object({
  name: z.string().trim().min(1, 'Le nom ne peut pas être vide').max(80).optional(),
  allocatedAmount: z.coerce.number().min(0, 'Le montant doit être positif ou nul').optional(),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  date: z.coerce.date().optional(),
  isRecurring: z.boolean().optional(),
  isSubscription: z.boolean().optional(),
  recurrenceFrequency: recurrenceFrequencyEnum.optional(),
  recurrenceEndDate: z.coerce.date().nullable().optional(),
  recurrenceRemainingCount: z.coerce.number().int().min(1).max(600).nullable().optional(),
  isPaid: z.boolean().optional(),
  rolloverEnabled: z.boolean().optional(),
  rolloverMode: z.enum(['positive_only', 'both']).optional(),
  order: z.coerce.number().int().min(0).optional(),
  memberId: objectIdSchema.nullable().optional(),
  linkedGoalId: objectIdSchema.nullable().optional()
});

export const reorderEnvelopesBodySchema = z.object({
  orderedIds: z.array(objectIdSchema).min(1, 'La liste des éléments à réorganiser est requise')
});

export const bulkUpdateEnvelopesPaidBodySchema = z.object({
  envelopeIds: z.array(objectIdSchema).min(1).max(100),
  isPaid: z.boolean()
});

export const transferEnvelopeBudgetBodySchema = z.object({
  targetEnvelopeId: objectIdSchema,
  transfers: z
    .array(
      z.object({
        sourceEnvelopeId: objectIdSchema,
        amount: z.coerce
          .number()
          .finite('Montant invalide')
          .positive('Le montant doit être strictement positif')
      })
    )
    .min(1, 'Au moins une enveloppe source est requise')
    .max(20, 'Trop d’enveloppes sources dans un seul transfert')
});

export const envelopeHistoryQuerySchema = z.object({
  months: z
    .preprocess((val) => (val === undefined ? 6 : Number(val)), z.union([z.literal(6), z.literal(12)]))
    .optional()
    .default(6)
});

/**
 * Liste les postes/enveloppes d'une période, filtrables par pilier, triés par `order`.
 */
export async function listEnvelopes(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodParamsSchema>;
    const { pillar } = req.query as z.infer<typeof listEnvelopesQuerySchema>;

    const result = await listEnvelopesForPeriod({
      periodId,
      userId: req.user?.id,
      pillar
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Crée un nouveau poste (revenu, charge fixe, enveloppe ou épargne) et recalcule le Base Zéro.
 */
export async function createEnvelope(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodParamsSchema>;
    const payload = req.body as z.infer<typeof createEnvelopeBodySchema>;

    const result = await createEnvelopeForPeriod({
      periodId,
      userId: req.user?.id,
      payload
    });

    res.status(201).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour un poste budgétaire (montant, nom, date, icône, couleur, récurrence, pointage `isPaid`)
 * et recalcule les agrégats de la période.
 */
export async function updateEnvelope(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof envelopeItemParamsSchema>;
    const payload = req.body as z.infer<typeof updateEnvelopeBodySchema>;

    const result = await updateEnvelopeForPeriod({
      periodId,
      id,
      userId: req.user?.id,
      payload
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Réorganise l'ordre d'affichage des postes via la liste ordonnée d'identifiants.
 */
export async function reorderEnvelopes(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodParamsSchema>;
    const { orderedIds } = req.body as z.infer<typeof reorderEnvelopesBodySchema>;

    const result = await reorderEnvelopesForPeriod({
      periodId,
      userId: req.user?.id,
      orderedIds
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un poste budgétaire et met à jour les agrégats `remainingToAllocate` et `remainingToLive`.
 */
export async function deleteEnvelope(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof envelopeItemParamsSchema>;
    const rawIsPaid = (req.body as { isPaid?: unknown } | undefined)?.isPaid;

    const result = await deleteEnvelopeForPeriod({
      periodId,
      id,
      userId: req.user?.id,
      rawIsPaid
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Pointe ou dépointe en lot plusieurs charges fixes (ex. « Pointer jusqu'à aujourd'hui »)
 * en une seule opération cohérente avec recalcul de la période.
 */
export async function bulkUpdateEnvelopesPaid(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodParamsSchema>;
    const { envelopeIds, isPaid } = req.body as z.infer<
      typeof bulkUpdateEnvelopesPaidBodySchema
    >;

    const result = await bulkUpdateEnvelopesPaidForPeriod({
      periodId,
      userId: req.user?.id,
      envelopeIds,
      isPaid
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Transfère des plafonds budgétaires depuis une ou plusieurs enveloppes variables excédentaires
 * vers une enveloppe cible (rééquilibrage Base Zéro en 1 tap).
 */
export async function transferEnvelopeBudgetHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof periodParamsSchema>;
    const { targetEnvelopeId, transfers } = req.body as z.infer<
      typeof transferEnvelopeBudgetBodySchema
    >;

    const result = await transferEnvelopeBudget({
      periodId,
      userId: req.user?.id,
      targetEnvelopeId,
      transfers
    });

    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retourne l'historique des dépenses et plafonds d'une enveloppe sur 6 ou 12 mois.
 */
export async function getEnvelopeHistory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof envelopeItemParamsSchema>;
    const parsedQuery = envelopeHistoryQuerySchema.parse(req.query);

    const history = await getEnvelopeHistoryForPeriod({
      periodId,
      id,
      userId: req.user?.id,
      months: parsedQuery.months
    });

    res.status(200).json({
      status: 'ok',
      ...history
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retourne la comparaison de rythme de dépense d'une enveloppe par rapport
 * au mois précédent à la même date du cycle.
 */
export async function getEnvelopePaceComparison(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof envelopeItemParamsSchema>;

    const comparison = await getEnvelopePaceComparisonForPeriod({
      periodId,
      id,
      userId: req.user?.id
    });

    res.status(200).json({
      status: 'ok',
      ...comparison
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retourne le plan optimal de rééquilibrage (solveur « Combler ») pour une enveloppe déficitaire.
 */
export async function getEnvelopeRebalanceSuggestion(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof envelopeItemParamsSchema>;
    const { getRebalanceSuggestionForEnvelope } = await import(
      '../services/rebalanceSolver.service'
    );

    const suggestion = await getRebalanceSuggestionForEnvelope({
      periodId,
      envelopeId: id,
      userId: req.user?.id
    });

    res.status(200).json({
      status: 'ok',
      ...suggestion
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/export.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  buildBudgetCsvExport,
  buildBudgetJsonExport,
  escapeCsvCell,
  importBudgetJsonBackupCreateNew,
  importBudgetJsonBackupReplaceExisting,
  previewBudgetJsonBackup,
  sanitizeDownloadSlug
} from '../services/export.service';

export { escapeCsvCell, sanitizeDownloadSlug };

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const exportBudgetParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const exportCsvQuerySchema = z.object({
  periodId: objectIdSchema.optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional()
});

/**
 * Exporte les mouvements financiers d'un budget au format CSV UTF-8 avec BOM (compatible Excel),
 * filtrable par `periodId` ou `year`.
 */
export async function exportBudgetCsv(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof exportBudgetParamsSchema>;
    const { periodId, year } = req.query as unknown as z.infer<typeof exportCsvQuerySchema>;

    const { csvContent, filename } = await buildBudgetCsvExport({
      budgetId,
      userId: req.user?.id,
      periodId,
      year
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.status(200).send(csvContent);
  } catch (err) {
    next(err);
  }
}

/**
 * Exporte une sauvegarde JSON structurée et complète de l'espace budgétaire
 * (métadonnées, périodes, enveloppes, transactions, objectifs d'épargne, retraits et comptes patrimoniaux).
 */
export async function exportBudgetJson(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof exportBudgetParamsSchema>;
    const { filename, payload } = await buildBudgetJsonExport(budgetId, req.user?.id);

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.status(200).json(payload);
  } catch (err) {
    next(err);
  }
}

/**
 * Valide un fichier de sauvegarde JSON sans aucune écriture en base
 * et retourne un aperçu détaillé de son contenu.
 */
export async function previewBudgetJsonImport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const preview = previewBudgetJsonBackup(req.body);
    res.status(200).json({
      status: 'ok',
      preview
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Restaure une sauvegarde JSON en créant un nouvel espace budgétaire (`create_new`).
 */
export async function importBudgetJsonCreateNew(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await importBudgetJsonBackupCreateNew(req.body, req.user?.id);
    res.status(201).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Restaure une sauvegarde JSON en remplaçant intégralement un espace budgétaire existant (`replace_existing`, owner uniquement).
 */
export async function importBudgetJsonReplaceExisting(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof exportBudgetParamsSchema>;
    const result = await importBudgetJsonBackupReplaceExisting(
      req.body,
      budgetId,
      req.user?.id
    );
    res.status(200).json({
      status: 'ok',
      ...result
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/goal.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  addBudgetGoalWithdrawal,
  createBudgetGoal,
  deleteBudgetGoal,
  deleteBudgetGoalWithdrawal,
  listBudgetGoals,
  updateBudgetGoal,
  updateBudgetGoalWithdrawal
} from '../services/goal.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

const optionalDeadlineSchema = z.preprocess(
  (value) => (value === '' ? null : value),
  z.coerce.date().nullable().optional()
);

export const goalBudgetParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const goalItemParamsSchema = z.object({
  budgetId: objectIdSchema,
  id: objectIdSchema
});

export const goalWithdrawalParamsSchema = z.object({
  budgetId: objectIdSchema,
  id: objectIdSchema,
  withdrawalId: objectIdSchema
});

export const createWithdrawalBodySchema = z.object({
  amount: z.coerce.number().positive('Le montant du retrait doit être strictement positif'),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé du retrait est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  memberId: objectIdSchema.optional(),
  notes: z.string().trim().max(300, 'Les notes ne doivent pas dépasser 300 caractères').optional()
});

export const updateWithdrawalBodySchema = z.object({
  amount: z.coerce
    .number()
    .positive('Le montant du retrait doit être strictement positif')
    .optional(),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé ne peut pas être vide')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères')
    .optional(),
  date: z.coerce.date().optional(),
  memberId: objectIdSchema.nullable().optional(),
  notes: z
    .string()
    .trim()
    .max(300, 'Les notes ne doivent pas dépasser 300 caractères')
    .nullable()
    .optional()
});

export const createGoalBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Le nom de l’objectif est requis')
    .max(80, 'Le nom ne doit pas dépasser 80 caractères'),
  targetAmount: z.coerce.number().positive('Le montant cible doit être strictement positif'),
  initialAmount: z.coerce.number().min(0, 'Le montant initial doit être positif ou nul').optional(),
  currentAmount: z.coerce.number().min(0, 'Le montant actuel doit être positif ou nul').optional(),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  deadline: optionalDeadlineSchema,
  assetAccountId: objectIdSchema.nullable().optional()
});

export const updateGoalBodySchema = z.object({
  name: z.string().trim().min(1, 'Le nom ne peut pas être vide').max(80).optional(),
  targetAmount: z.coerce
    .number()
    .positive('Le montant cible doit être strictement positif')
    .optional(),
  initialAmount: z.coerce.number().min(0, 'Le montant initial doit être positif ou nul').optional(),
  currentAmount: z.coerce.number().min(0, 'Le montant actuel doit être positif ou nul').optional(),
  icon: z.string().trim().min(1).max(16).optional(),
  color: z.string().trim().min(1).max(32).optional(),
  deadline: optionalDeadlineSchema,
  assetAccountId: objectIdSchema.nullable().optional(),
  order: z.coerce.number().int().min(0).optional()
});

/**
 * Liste tous les objectifs d'épargne d'un budget, triés par `order`.
 */
export async function listGoals(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof goalBudgetParamsSchema>;
    const goals = await listBudgetGoals(budgetId, req.user?.id);

    res.status(200).json({
      status: 'ok',
      goals
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Crée un nouvel objectif d'épargne pour le budget actif.
 */
export async function createGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof goalBudgetParamsSchema>;
    const payload = req.body as z.infer<typeof createGoalBodySchema>;
    const goal = await createBudgetGoal(budgetId, req.user?.id, payload);

    res.status(201).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour un objectif d'épargne et resynchronise son montant cumulé.
 */
export async function updateGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    const payload = req.body as z.infer<typeof updateGoalBodySchema>;
    const goal = await updateBudgetGoal(budgetId, id, req.user?.id, payload);

    res.status(200).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un objectif d'épargne ainsi que les versements liés et recalcule les périodes affectées.
 */
export async function deleteGoal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    await deleteBudgetGoal(budgetId, id, req.user?.id);

    res.status(200).json({
      status: 'ok',
      deletedId: id
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Enregistre un retrait / utilisation sur une cagnotte d'épargne sans altérer le Reste à vivre du mois.
 */
export async function addGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id } = req.params as z.infer<typeof goalItemParamsSchema>;
    const payload = req.body as z.infer<typeof createWithdrawalBodySchema>;
    const goal = await addBudgetGoalWithdrawal(budgetId, id, req.user?.id, payload);

    res.status(201).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Met à jour un retrait existant sur une cagnotte d'épargne et recalcule `currentAmount`.
 */
export async function updateGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id, withdrawalId } = req.params as z.infer<typeof goalWithdrawalParamsSchema>;
    const payload = req.body as z.infer<typeof updateWithdrawalBodySchema>;
    const goal = await updateBudgetGoalWithdrawal(
      budgetId,
      id,
      withdrawalId,
      req.user?.id,
      payload
    );

    res.status(200).json({
      status: 'ok',
      goal
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Supprime un retrait d'une cagnotte d'épargne et rétablit `currentAmount`.
 */
export async function deleteGoalWithdrawal(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, id, withdrawalId } = req.params as z.infer<typeof goalWithdrawalParamsSchema>;
    const goal = await deleteBudgetGoalWithdrawal(budgetId, id, withdrawalId, req.user?.id);

    res.status(200).json({
      status: 'ok',
      deletedId: withdrawalId,
      goal
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/netWorth.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import { recalculatePeriodSummary } from '../services/remainingToLive.service';
import {
  createAssetAccount,
  deleteAssetAccount,
  deleteAssetOperation,
  getBudgetNetWorth,
  importSavingsGoalsToAssets,
  recordAssetOperation,
  updateAssetAccount,
} from '../services/netWorth.service';

export const createAssetSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.enum(['cash', 'investment', 'real_estate', 'crypto', 'liability']),
  icon: z.string().trim().optional(),
  color: z.string().trim().optional(),
  currentBalance: z.number().min(0),
});

export const updateAssetSchema = createAssetSchema.partial();

export const recordAssetOperationSchema = z.object({
  mode: z.enum(['add', 'withdraw', 'set']),
  amount: z.number().min(0),
  label: z.string().trim().max(120).optional(),
  counterpartyType: z
    .enum(['external', 'asset', 'savings_goal', 'budget_period'])
    .optional(),
  counterpartyId: z.string().optional(),
  periodId: z.string().optional(),
});

export async function getNetWorthHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId } = req.params as { budgetId: string };
    const netWorth = await getBudgetNetWorth(budgetId, userId);
    res.status(200).json({ status: 'ok', netWorth });
  } catch (err) {
    next(err);
  }
}

export async function createAssetHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId } = req.params as { budgetId: string };
    const payload = req.body as z.infer<typeof createAssetSchema>;
    const asset = await createAssetAccount(budgetId, userId, payload);
    res.status(201).json({ status: 'ok', asset });
  } catch (err) {
    next(err);
  }
}

export async function updateAssetHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId, assetId } = req.params as { budgetId: string; assetId: string };
    const payload = req.body as z.infer<typeof updateAssetSchema>;
    const asset = await updateAssetAccount(budgetId, assetId, userId, payload);
    res.status(200).json({ status: 'ok', asset });
  } catch (err) {
    next(err);
  }
}

export async function deleteAssetHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId, assetId } = req.params as { budgetId: string; assetId: string };
    await deleteAssetAccount(budgetId, assetId, userId);
    res.status(200).json({ status: 'ok' });
  } catch (err) {
    next(err);
  }
}

export async function deleteAssetOperationHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId, assetId, operationId } = req.params as {
      budgetId: string;
      assetId: string;
      operationId: string;
    };
    const asset = await deleteAssetOperation(budgetId, assetId, operationId, userId);
    res.status(200).json({ status: 'ok', asset });
  } catch (err) {
    next(err);
  }
}

export async function importGoalsToAssetsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId } = req.params as { budgetId: string };
    const result = await importSavingsGoalsToAssets(budgetId, userId);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function recordAssetOperationHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { budgetId, assetId } = req.params as { budgetId: string; assetId: string };
    const payload = req.body as z.infer<typeof recordAssetOperationSchema>;
    const asset = await recordAssetOperation(budgetId, assetId, userId, payload);
    res.status(200).json({ status: 'ok', asset });
  } catch (err) {
    next(err);
  }
}

export const updateCheckingBalanceSchema = z.object({
  balance: z.number().refine((v) => Number.isFinite(v), 'Solde invalide'),
  periodId: z.string().optional(),
  label: z.string().trim().max(120).optional()
});

/**
 * Ajuste directement le solde disponible (Reste à vivre) de la période active
 * en créant une ligne « Ajustement de solde » (revenu si positif, charge si négatif),
 * ou met à jour le compte courant patrimonial si `periodId` n'est pas fourni.
 */
export async function updateCheckingBalanceHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError('Authentification requise.', 401);
    }

    const { budgetId } = req.params as { budgetId: string };
    const { balance, periodId, label } = req.body as z.infer<typeof updateCheckingBalanceSchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, userId);

    if (budget.ownerId.toString() !== userId && member?.role === 'viewer') {
      throw new AppError('Accès en lecture seule : impossible de modifier le solde', 403);
    }

    const roundedBalance = Math.round(balance * 100) / 100;
    const now = new Date();

    if (periodId) {
      const period = await BudgetPeriodModel.findOne({ _id: periodId, budgetId: budget._id });
      if (!period) {
        throw new AppError('Période budgétaire introuvable sur ce budget', 404);
      }

      const beforePeriod = await recalculatePeriodSummary(period._id);
      const periodEnvelopes = await EnvelopeModel.find({ budgetPeriodId: period._id })
        .select('pillar allocatedAmount isPaid')
        .lean();
      const receivedIncome = periodEnvelopes
        .filter((e) => e.pillar === 'income' && e.isPaid)
        .reduce((acc, e) => acc + (e.allocatedAmount || 0), 0);
      const paidFixedCharges = periodEnvelopes
        .filter((e) => e.pillar === 'fixed_charge' && e.isPaid)
        .reduce((acc, e) => acc + (e.allocatedAmount || 0), 0);
      const currentActiveBalance =
        Math.round(
          (receivedIncome -
            paidFixedCharges -
            beforePeriod.summary.plannedSavings -
            beforePeriod.summary.spentVariables) *
            100
        ) / 100;
      const delta = Math.round((roundedBalance - currentActiveBalance) * 100) / 100;

      if (Math.abs(delta) >= 0.01) {
        await EnvelopeModel.create({
          budgetId: budget._id,
          budgetPeriodId: period._id,
          pillar: delta > 0 ? 'income' : 'fixed_charge',
          name: label || 'Ajustement de solde',
          icon: '⚖️',
          color: delta > 0 ? '#2563EB' : '#F59E0B',
          allocatedAmount: Math.abs(delta),
          spentOrPaidAmount: Math.abs(delta),
          date: now,
          isRecurring: false,
          recurrenceFrequency: 'monthly',
          isPaid: true
        });
      }

      await recalculatePeriodSummary(period._id);

      res.status(200).json({
        status: 'ok',
        checkingAccount: {
          id: period._id.toString(),
          name: budget.name,
          currentBalance: roundedBalance,
          delta,
          isCheckingAccount: true,
          updatedAt: now.toISOString()
        }
      });
      return;
    }

    let account = await AssetAccountModel.findOne({
      budgetId: budget._id,
      isCheckingAccount: true
    });

    if (account) {
      account.currentBalance = roundedBalance;
      account.history.push({ date: now, balance: roundedBalance });
      account.operations.push({
        date: now,
        type: 'set',
        amount: roundedBalance,
        label: label || 'Mise à jour du solde',
        balanceAfter: roundedBalance,
        counterpartyType: 'external'
      });
      await account.save();
    } else {
      account = await AssetAccountModel.create({
        budgetId: budget._id,
        name: 'Compte courant',
        category: 'cash',
        icon: '🏦',
        color: '#2563EB',
        isCheckingAccount: true,
        currentBalance: roundedBalance,
        history: [{ date: now, balance: roundedBalance }],
        operations: [
          {
            date: now,
            type: 'set',
            amount: roundedBalance,
            label: label || 'Solde initial du compte courant',
            balanceAfter: roundedBalance,
            counterpartyType: 'external'
          }
        ]
      });
    }

    res.status(200).json({
      status: 'ok',
      checkingAccount: {
        id: account._id.toString(),
        name: account.name,
        currentBalance: account.currentBalance,
        isCheckingAccount: true,
        updatedAt: account.updatedAt.toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/notification.controller.ts`

```ts
import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { env } from '../config/env';
import { PushSubscriptionModel } from '../models/PushSubscription.model';
import { UserModel } from '../models/User.model';
import {
  checkAndSendDailyReminders,
  checkAndSendDueAlerts,
  checkAndSendEnvelopeThresholdAlerts,
  checkAndSendWeeklyDigestPush,
  sendPushToUser
} from '../services/pushNotification.service';

const ALLOWED_PUSH_HOST_EXACT = new Set([
  'fcm.googleapis.com',
  'android.googleapis.com',
  'updates.push.services.mozilla.com',
  'updates-autopush.stage.mozaws.net',
  'web.push.apple.com',
]);

const ALLOWED_PUSH_HOST_SUFFIXES = [
  '.push.apple.com',
  '.notify.windows.com',
  '.push.services.mozilla.com',
];

/**
 * Vérifie qu'un endpoint Web Push utilise HTTPS et cible un fournisseur push officiel
 * afin d'empêcher toute attaque SSRF vers le réseau interne ou des hôtes arbitraires.
 */
export function isAllowedPushEndpoint(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (ALLOWED_PUSH_HOST_EXACT.has(host)) return true;
    return ALLOWED_PUSH_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix));
  } catch {
    return false;
  }
}

export const subscribeSchema = z.object({
  endpoint: z
    .string()
    .url()
    .refine(isAllowedPushEndpoint, 'Endpoint Web Push non autorisé (HTTPS et fournisseur officiel requis)'),
  keys: z.object({
    p256dh: z.string().min(1),
    auth: z.string().min(1),
  }),
  userAgent: z.string().optional(),
});

export const unsubscribeSchema = z.object({
  endpoint: z.string().url(),
});

export const notificationPreferencesSchema = z.object({
  dailyReminderEnabled: z.boolean().optional(),
  dailyReminderHour: z
    .string()
    .regex(/^\d{2}:\d{2}$/, 'Format HH:MM requis')
    .optional(),
  upcomingDueAlertEnabled: z.boolean().optional(),
  envelopeThresholdAlertEnabled: z.boolean().optional(),
  envelopeThresholdPercent: z.union([z.literal(75), z.literal(80), z.literal(90)]).optional(),
  sharedActivityAlertEnabled: z.boolean().optional(),
  weeklyDigestEnabled: z.boolean().optional(),
  weeklyDigestDay: z.number().int().min(0).max(6).optional(),
  weeklyDigestHour: z
    .string()
    .regex(/^\d{2}:\d{2}$/, 'Format HH:MM requis')
    .optional(),
});

export async function getVapidPublicKey(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    res.status(200).json({
      status: 'ok',
      publicKey: env.VAPID_PUBLIC_KEY || null,
      configured: Boolean(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY),
    });
  } catch (err) {
    next(err);
  }
}

export async function subscribePush(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { endpoint, keys, userAgent } = req.body as z.infer<typeof subscribeSchema>;

    await PushSubscriptionModel.findOneAndUpdate(
      { endpoint },
      { userId, endpoint, keys, userAgent },
      { upsert: true, new: true }
    );

    res.status(201).json({ status: 'ok', message: 'Abonnement push enregistré.' });
  } catch (err) {
    next(err);
  }
}

export async function unsubscribePush(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { endpoint } = req.body as z.infer<typeof unsubscribeSchema>;
    await PushSubscriptionModel.deleteOne({ userId, endpoint });

    res.status(200).json({ status: 'ok', message: 'Abonnement push supprimé.' });
  } catch (err) {
    next(err);
  }
}

export async function updateNotificationPreferences(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const updates = req.body as z.infer<typeof notificationPreferencesSchema>;
    const user = await UserModel.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'Utilisateur introuvable.' });
      return;
    }

    const current = user.notificationPreferences ?? {
      dailyReminderEnabled: false,
      dailyReminderHour: '20:00',
      upcomingDueAlertEnabled: true,
      envelopeThresholdAlertEnabled: true,
      sharedActivityAlertEnabled: true,
    };

    user.notificationPreferences = {
      dailyReminderEnabled: updates.dailyReminderEnabled ?? current.dailyReminderEnabled,
      dailyReminderHour: updates.dailyReminderHour ?? current.dailyReminderHour,
      upcomingDueAlertEnabled: updates.upcomingDueAlertEnabled ?? current.upcomingDueAlertEnabled,
      envelopeThresholdAlertEnabled:
        updates.envelopeThresholdAlertEnabled ?? current.envelopeThresholdAlertEnabled,
      envelopeThresholdPercent:
        updates.envelopeThresholdPercent ?? current.envelopeThresholdPercent ?? 80,
      sharedActivityAlertEnabled:
        updates.sharedActivityAlertEnabled ?? current.sharedActivityAlertEnabled ?? true,
      weeklyDigestEnabled:
        updates.weeklyDigestEnabled ?? current.weeklyDigestEnabled ?? false,
      weeklyDigestDay: updates.weeklyDigestDay ?? current.weeklyDigestDay ?? 0,
      weeklyDigestHour: updates.weeklyDigestHour ?? current.weeklyDigestHour ?? '18:00',
    };

    await user.save();

    res.status(200).json({
      status: 'ok',
      notificationPreferences: user.notificationPreferences,
    });
  } catch (err) {
    next(err);
  }
}

export async function sendTestNotification(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const result = await sendPushToUser(userId, {
      title: 'Notification test Eparnio',
      body: 'Vos rappels push PWA fonctionnent correctement !',
      url: '/?tab=budget',
      tag: 'eparnio-test',
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

/**
 * Endpoint déclenchable par un cron externe (GitHub Actions / cron-job.org sur Render Free Tier),
 * protégé par l'en-tête `X-Cron-Secret` (comparaison à temps constant).
 */
export async function runNotificationCron(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const expectedSecret =
      process.env.CRON_SECRET !== undefined ? process.env.CRON_SECRET : env.CRON_SECRET;
    if (!expectedSecret) {
      res.status(503).json({ message: 'CRON_SECRET non configuré sur le serveur.' });
      return;
    }

    const provided = String(req.headers['x-cron-secret'] ?? '');
    const expectedBuf = Buffer.from(expectedSecret, 'utf8');
    const providedBuf = Buffer.from(provided, 'utf8');
    if (
      providedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(providedBuf, expectedBuf)
    ) {
      res.status(401).json({ message: 'Secret cron invalide.' });
      return;
    }

    const now = new Date();
    const cronTimeZone = process.env.CRON_TIMEZONE || 'Europe/Paris';
    const localHour = new Intl.DateTimeFormat('fr-FR', {
      timeZone: cronTimeZone,
      hour: '2-digit',
      hourCycle: 'h23'
    })
      .format(now)
      .replace(/\D/g, '')
      .padStart(2, '0');
    const hourStr = `${localHour}:00`;
    const [dueAlerts, thresholdAlerts, dailyReminders, weeklyDigests] = await Promise.all([
      checkAndSendDueAlerts(now),
      checkAndSendEnvelopeThresholdAlerts(now),
      checkAndSendDailyReminders(hourStr),
      checkAndSendWeeklyDigestPush(now)
    ]);

    res.status(200).json({
      status: 'ok',
      dueAlerts,
      thresholdAlerts,
      dailyReminders,
      weeklyDigests
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/payeeRule.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import { PayeeRuleModel, toPayeeRuleResponse } from '../models/PayeeRule.model';
import { assertBudgetAccess } from '../services/budgetAccess.service';

const MAX_RULES_PER_BUDGET = 100;

const objectIdSchema = z
  .string()
  .refine((v) => Types.ObjectId.isValid(v), 'Identifiant invalide');

export const payeeRuleBudgetParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const payeeRuleItemParamsSchema = z.object({
  budgetId: objectIdSchema,
  ruleId: objectIdSchema
});

function normalizeTags(tags?: string[]): string[] {
  if (!tags) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of tags) {
    const cleaned = raw.trim().replace(/^#+/, '').replace(/\s+/g, '-').toLowerCase().slice(0, 40);
    if (cleaned && !seen.has(cleaned)) {
      seen.add(cleaned);
      result.push(cleaned);
    }
    if (result.length >= 5) break;
  }
  return result;
}

export const createPayeeRuleBodySchema = z
  .object({
    pattern: z.string().trim().max(80).optional().default(''),
    matchType: z.enum(['contains', 'starts_with', 'exact']).optional().default('contains'),
    transactionType: z.enum(['all', 'expense', 'income']).optional().default('all'),
    amountCondition: z
      .enum(['any', 'exact', 'min', 'max', 'between'])
      .optional()
      .default('any'),
    amountMin: z.coerce.number().finite().min(0).max(1_000_000).optional(),
    amountMax: z.coerce.number().finite().min(0).max(1_000_000).optional(),
    targetEnvelopeName: z.string().trim().max(120).optional(),
    renameLabel: z.string().trim().max(80).optional(),
    addTags: z.array(z.string().trim().min(1).max(40)).max(5).optional().default([]),
    autoExcludeFromImport: z.boolean().optional().default(false),
    isActive: z.boolean().optional().default(true)
  })
  .refine(
    (data) => Boolean(data.pattern && data.pattern.length > 0) || data.amountCondition !== 'any',
    {
      message: 'Définissez au moins un critère (libellé ou condition sur le montant).'
    }
  )
  .refine(
    (data) => {
      if (data.amountCondition === 'exact' || data.amountCondition === 'min') {
        return data.amountMin !== undefined;
      }
      if (data.amountCondition === 'max') {
        return data.amountMax !== undefined;
      }
      if (data.amountCondition === 'between') {
        return (
          data.amountMin !== undefined &&
          data.amountMax !== undefined &&
          data.amountMin <= data.amountMax
        );
      }
      return true;
    },
    {
      message: 'Condition sur le montant invalide (vérifiez les bornes saisies).'
    }
  )
  .refine(
    (data) =>
      Boolean(data.targetEnvelopeName && data.targetEnvelopeName.length > 0) ||
      Boolean(data.renameLabel && data.renameLabel.length > 0) ||
      (data.addTags && data.addTags.length > 0) ||
      Boolean(data.autoExcludeFromImport),
    {
      message:
        'Définissez au moins une action (enveloppe cible, renommage, tag ou exclusion à l’import).'
    }
  );

export const updatePayeeRuleBodySchema = z.object({
  pattern: z.string().trim().max(80).optional(),
  matchType: z.enum(['contains', 'starts_with', 'exact']).optional(),
  transactionType: z.enum(['all', 'expense', 'income']).optional(),
  amountCondition: z.enum(['any', 'exact', 'min', 'max', 'between']).optional(),
  amountMin: z.coerce.number().finite().min(0).max(1_000_000).nullable().optional(),
  amountMax: z.coerce.number().finite().min(0).max(1_000_000).nullable().optional(),
  targetEnvelopeName: z.string().trim().max(120).nullable().optional(),
  renameLabel: z.string().trim().max(80).nullable().optional(),
  addTags: z.array(z.string().trim().min(1).max(40)).max(5).optional(),
  autoExcludeFromImport: z.boolean().optional(),
  isActive: z.boolean().optional()
});

export const reorderPayeeRulesBodySchema = z.object({
  orderedIds: z.array(objectIdSchema).min(1).max(MAX_RULES_PER_BUDGET)
});

export const categorizeSuggestBodySchema = z.object({
  label: z.string().trim().min(1, 'Libellé requis').max(160),
  amount: z.coerce.number().finite().min(0).max(1_000_000).optional(),
  date: z.string().trim().optional()
});

function assertCanWrite(role?: string, isOwner?: boolean): void {
  if (isOwner) return;
  if (role === 'viewer') {
    throw new AppError('Accès en lecture seule : vous ne pouvez pas modifier ces règles', 403);
  }
}

export async function listPayeeRules(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof payeeRuleBudgetParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);

    const rules = await PayeeRuleModel.find({ budgetId: budget._id }).sort({
      order: 1,
      createdAt: 1
    });

    res.status(200).json({
      status: 'ok',
      rules: rules.map(toPayeeRuleResponse)
    });
  } catch (err) {
    next(err);
  }
}

export async function createPayeeRule(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId } = req.params as z.infer<typeof payeeRuleBudgetParamsSchema>;
    const body = req.body as z.infer<typeof createPayeeRuleBodySchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    const existingCount = await PayeeRuleModel.countDocuments({ budgetId: budget._id });
    if (existingCount >= MAX_RULES_PER_BUDGET) {
      throw new AppError(`Limite atteinte (${MAX_RULES_PER_BUDGET} règles par budget).`, 400);
    }

    const created = await PayeeRuleModel.create({
      budgetId: budget._id,
      pattern: body.pattern ?? '',
      matchType: body.matchType ?? 'contains',
      transactionType: body.transactionType ?? 'all',
      amountCondition: body.amountCondition ?? 'any',
      ...(body.amountCondition !== 'any' && body.amountMin !== undefined
        ? { amountMin: body.amountMin }
        : {}),
      ...(body.amountCondition !== 'any' && body.amountMax !== undefined
        ? { amountMax: body.amountMax }
        : {}),
      ...(body.targetEnvelopeName ? { targetEnvelopeName: body.targetEnvelopeName } : {}),
      ...(body.renameLabel ? { renameLabel: body.renameLabel } : {}),
      addTags: normalizeTags(body.addTags),
      autoExcludeFromImport: Boolean(body.autoExcludeFromImport),
      isActive: body.isActive ?? true,
      order: existingCount,
      createdBy: new Types.ObjectId(req.user.id)
    });

    res.status(201).json({
      status: 'ok',
      rule: toPayeeRuleResponse(created)
    });
  } catch (err) {
    next(err);
  }
}

export async function updatePayeeRule(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId, ruleId } = req.params as z.infer<typeof payeeRuleItemParamsSchema>;
    const body = req.body as z.infer<typeof updatePayeeRuleBodySchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    const existing = await PayeeRuleModel.findOne({ _id: ruleId, budgetId: budget._id });
    if (!existing) {
      throw new AppError('Règle introuvable', 404);
    }

    if (body.pattern !== undefined) existing.pattern = body.pattern;
    if (body.matchType !== undefined) existing.matchType = body.matchType;
    if (body.transactionType !== undefined) existing.transactionType = body.transactionType;
    if (body.amountCondition !== undefined) {
      existing.amountCondition = body.amountCondition;
      if (body.amountCondition === 'any') {
        existing.amountMin = undefined;
        existing.amountMax = undefined;
      }
    }
    if (body.amountMin !== undefined) {
      existing.amountMin = body.amountMin === null ? undefined : body.amountMin;
    }
    if (body.amountMax !== undefined) {
      existing.amountMax = body.amountMax === null ? undefined : body.amountMax;
    }
    if (body.targetEnvelopeName !== undefined) {
      existing.targetEnvelopeName =
        body.targetEnvelopeName === null || body.targetEnvelopeName === ''
          ? undefined
          : body.targetEnvelopeName;
    }
    if (body.renameLabel !== undefined) {
      existing.renameLabel =
        body.renameLabel === null || body.renameLabel === '' ? undefined : body.renameLabel;
    }
    if (body.addTags !== undefined) existing.addTags = normalizeTags(body.addTags);
    if (body.autoExcludeFromImport !== undefined) {
      existing.autoExcludeFromImport = body.autoExcludeFromImport;
    }
    if (body.isActive !== undefined) existing.isActive = body.isActive;

    await existing.save();

    res.status(200).json({
      status: 'ok',
      rule: toPayeeRuleResponse(existing)
    });
  } catch (err) {
    next(err);
  }
}

export async function deletePayeeRule(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId, ruleId } = req.params as z.infer<typeof payeeRuleItemParamsSchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    const deleted = await PayeeRuleModel.findOneAndDelete({ _id: ruleId, budgetId: budget._id });
    if (!deleted) {
      throw new AppError('Règle introuvable', 404);
    }

    res.status(200).json({
      status: 'ok',
      deletedId: ruleId
    });
  } catch (err) {
    next(err);
  }
}

export async function reorderPayeeRules(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId } = req.params as z.infer<typeof payeeRuleBudgetParamsSchema>;
    const { orderedIds } = req.body as z.infer<typeof reorderPayeeRulesBodySchema>;
    const { budget, member } = await assertBudgetAccess(budgetId, req.user.id);
    assertCanWrite(member?.role, budget.ownerId.toString() === req.user.id);

    await Promise.all(
      orderedIds.map((id, index) =>
        PayeeRuleModel.updateOne(
          { _id: id, budgetId: budget._id },
          { $set: { order: index } }
        )
      )
    );

    const updated = await PayeeRuleModel.find({ budgetId: budget._id }).sort({
      order: 1,
      createdAt: 1
    });

    res.status(200).json({
      status: 'ok',
      rules: updated.map(toPayeeRuleResponse)
    });
  } catch (err) {
    next(err);
  }
}

export async function suggestCategoryHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof payeeRuleBudgetParamsSchema>;
    const body = req.body as z.infer<typeof categorizeSuggestBodySchema>;
    const { suggestCategoryForBudget } = await import('../services/smartCategorizer.service');

    const suggestion = await suggestCategoryForBudget({
      budgetId,
      userId: req.user?.id,
      input: {
        label: body.label,
        amount: body.amount,
        date: body.date
      }
    });

    res.status(200).json({
      status: 'ok',
      suggestion
    });
  } catch (err) {
    next(err);
  }
}

export async function listPayeeRuleSuggestionsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof payeeRuleBudgetParamsSchema>;
    const { getPayeeRuleSuggestionsForBudget } = await import(
      '../services/smartCategorizer.service'
    );

    const suggestions = await getPayeeRuleSuggestionsForBudget({
      budgetId,
      userId: req.user?.id
    });

    res.status(200).json({
      status: 'ok',
      suggestions
    });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/period.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { toEnvelopeResponse } from '../models/Envelope.model';
import { toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import { executeEnvelopeSavingsTransfer } from '../services/envelopeSavingsTransfer.service';
import {
  bootstrapBudgetCurrentPeriod,
  createBudgetPeriod,
  findBudgetPeriodOrFail,
  getOrInitCurrentPeriod,
  getOrInitPeriodByMonth,
  reopenBudgetPeriod,
  rolloverBudgetPeriod,
  syncRecurringEnvelopesFromPrevious
} from '../services/period.service';
import { closePeriodAndRollover } from '../services/periodRollover.service';
import { getPeriodPredictions } from '../services/prediction.service';
import {
  applyAutoBalance,
  getAutoBalanceSuggestion
} from '../services/zeroBasedAutoBalance.service';

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

export const budgetPeriodParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const periodRolloverParamsSchema = z.object({
  budgetId: objectIdSchema,
  periodId: objectIdSchema
});

export const byMonthQuerySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12)
});

export const createPeriodBodySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12)
});

export const bootstrapCurrentPeriodBodySchema = z.object({
  monthlyIncome: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  fixedAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  groceriesAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  leisureAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  savingsAmount: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  locale: z.enum(['fr', 'en']).optional().default('fr'),
  groceriesName: z.string().trim().min(1).max(60).optional(),
  leisureName: z.string().trim().min(1).max(60).optional(),
  customEnvelopes: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        amount: z.coerce.number().finite().min(0).max(1_000_000),
        icon: z.string().trim().min(1).max(12).optional(),
        color: z.string().trim().min(4).max(20).optional()
      })
    )
    .max(6)
    .optional(),
  savingsGoal: z
    .object({
      name: z.string().trim().min(1).max(60),
      icon: z.string().trim().min(1).max(12).optional(),
      color: z.string().trim().min(4).max(20).optional()
    })
    .optional()
});

export const closePeriodBodySchema = z.object({
  envelopeDecisions: z
    .array(
      z
        .object({
          envelopeId: objectIdSchema,
          action: z.enum(['rollover_next_month', 'transfer_to_goal', 'reset_zero']),
          goalId: objectIdSchema.optional()
        })
        .refine((item) => item.action !== 'transfer_to_goal' || Boolean(item.goalId), {
          message: 'Un objectif d’épargne cible est requis pour transférer un surplus'
        })
    )
    .optional(),
  nextMonthAdjustments: z
    .array(
      z.object({
        sourceEnvelopeId: objectIdSchema,
        allocatedAmount: z.coerce.number().min(0, 'Le montant doit être positif ou nul'),
        include: z.boolean().optional()
      })
    )
    .optional()
});

export const envelopeSavingsTransferBodySchema = z.object({
  direction: z.enum(['envelope_to_savings', 'savings_to_envelope']),
  envelopeId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’enveloppe invalide'),
  goalId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’objectif d’épargne invalide'),
  amount: z.coerce
    .number()
    .positive('Le montant du transfert doit être strictement positif')
    .max(1_000_000_000, 'Montant hors limites'),
  label: z.string().trim().max(100, 'Le libellé ne doit pas dépasser 100 caractères').optional()
});

export const applyAutoBalanceBodySchema = z.object({
  targetEnvelopeId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’enveloppe cible invalide'),
  deltaAmount: z
    .number()
    .refine((value) => Number.isFinite(value), 'Montant d’ajustement invalide')
    .refine((value) => Math.abs(value) <= 1_000_000_000, 'Montant d’ajustement hors limites')
});

export async function getCurrentPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);
    const result = await getOrInitCurrentPeriod(budget);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodByMonth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { year, month } = req.query as unknown as z.infer<typeof byMonthQuerySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id);
    const result = await getOrInitPeriodByMonth(budget, year, month);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function createPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const { year, month } = req.body as z.infer<typeof createPeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const result = await createBudgetPeriod(budget, year, month);
    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function triggerRollover(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const result = await rolloverBudgetPeriod(budget, periodId);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function closePeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const payload = req.body as z.infer<typeof closePeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const sourcePeriod = await findBudgetPeriodOrFail(
      budget._id,
      periodId,
      'Période source introuvable pour cet espace budgétaire'
    );

    const result = await closePeriodAndRollover({
      budget,
      sourcePeriod,
      actorUserId: req.user?.id,
      envelopeDecisions: payload.envelopeDecisions,
      nextMonthAdjustments: payload.nextMonthAdjustments
    });

    res.status(200).json({
      status: 'ok',
      closedPeriod: toBudgetPeriodResponse(result.closedPeriod),
      nextPeriod: toBudgetPeriodResponse(result.nextPeriod),
      nextEnvelopes: result.nextEnvelopes.map(toEnvelopeResponse),
      updatedGoals: result.updatedGoals.map(toSavingsGoalResponse),
      transferredTotal: result.transferredTotal
    });
  } catch (err) {
    next(err);
  }
}

export async function reopenPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });
    const period = await reopenBudgetPeriod(budget, periodId);
    res.status(200).json({ status: 'ok', period });
  } catch (err) {
    next(err);
  }
}

export async function syncRecurringFromPrevious(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as { budgetId: string; periodId: string };
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const { addedCount } = await syncRecurringEnvelopesFromPrevious({
      budgetId,
      periodId,
      userId
    });
    res.status(200).json({ status: 'ok', addedCount });
  } catch (err) {
    next(err);
  }
}

export async function getAutoBalanceSuggestionHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { periodId } = req.params as { periodId: string };
    const suggestion = await getAutoBalanceSuggestion(periodId, userId);
    res.status(200).json({ status: 'ok', suggestion });
  } catch (err) {
    next(err);
  }
}

export async function envelopeSavingsTransferHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { periodId } = req.params as { periodId: string };
    const body = req.body as z.infer<typeof envelopeSavingsTransferBodySchema>;
    const transfer = await executeEnvelopeSavingsTransfer({
      periodId,
      userId,
      direction: body.direction,
      envelopeId: body.envelopeId,
      goalId: body.goalId,
      amount: body.amount,
      label: body.label
    });
    res.status(200).json({ status: 'ok', transfer });
  } catch (err) {
    next(err);
  }
}

export async function applyAutoBalanceHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const { periodId } = req.params as { periodId: string };
    const { targetEnvelopeId, deltaAmount } = req.body as z.infer<
      typeof applyAutoBalanceBodySchema
    >;
    const result = await applyAutoBalance(periodId, userId, targetEnvelopeId, deltaAmount);
    res.status(200).json({ status: 'ok', result });
  } catch (err) {
    next(err);
  }
}

export async function bootstrapCurrentPeriod(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
    const payload = req.body as z.infer<typeof bootstrapCurrentPeriodBodySchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: true });

    const result = await bootstrapBudgetCurrentPeriod(budget, payload);
    res.status(result.bootstrapped ? 201 : 200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodPredictionsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId, periodId } = req.params as z.infer<typeof periodRolloverParamsSchema>;
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }
    const predictions = await getPeriodPredictions(budgetId, periodId, userId);
    res.status(200).json({ status: 'ok', predictions });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/realtime.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../middlewares/error.middleware';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import { registerRealtimeClient } from '../services/realtime.service';

export const realtimeEventsParamsSchema = z.object({
  budgetId: z.string().refine((v) => Types.ObjectId.isValid(v), 'Identifiant de budget invalide')
});

/**
 * Ouvre un flux Server-Sent Events (SSE) authentifié pour recevoir en direct
 * les mises à jour d'un espace budgétaire (personnel ou partagé).
 */
export async function streamBudgetEvents(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user?.id) {
      throw new AppError('Authentification requise', 401);
    }

    const { budgetId } = req.params as z.infer<typeof realtimeEventsParamsSchema>;
    const { budget } = await assertBudgetAccess(budgetId, req.user.id);

    const cleanup = registerRealtimeClient(budget._id.toString(), req.user.id, res);
    req.on('close', cleanup);
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/search.controller.ts`

```ts
import type { Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { BudgetModel } from '../models/Budget.model';
import {
  type GlobalSearchFilterType,
  searchBudgetItems
} from '../services/search.service';

export const searchBudgetParamsSchema = z.object({
  id: z.string().refine((val) => Types.ObjectId.isValid(val), 'Identifiant de budget invalide')
});

export const searchBudgetQuerySchema = z.object({
  q: z.string().max(120).optional().default(''),
  tag: z.string().max(40).optional(),
  dateFrom: z.string().max(32).optional(),
  dateTo: z.string().max(32).optional(),
  minAmount: z.coerce.number().min(0).optional(),
  maxAmount: z.coerce.number().min(0).optional(),
  type: z
    .enum(['all', 'variable_expense', 'fixed_charge', 'income', 'notes'])
    .optional()
    .default('all'),
  limit: z.coerce.number().int().min(1).max(50).optional().default(30)
});

export async function searchBudget(req: Request, res: Response): Promise<void> {
  const userId = req.user?.id;
  if (!userId) {
    res.status(401).json({ message: 'Authentification requise.' });
    return;
  }

  const { id } = req.params as z.infer<typeof searchBudgetParamsSchema>;
  const { q, tag, dateFrom, dateTo, minAmount, maxAmount, type, limit } =
    searchBudgetQuerySchema.parse(req.query);

  const budget = await BudgetModel.findOne({
    _id: new Types.ObjectId(id),
    'members.userId': new Types.ObjectId(userId)
  })
    .select('_id')
    .lean();

  if (!budget) {
    res.status(404).json({ message: 'Budget introuvable.' });
    return;
  }

  const result = await searchBudgetItems({
    budgetId: id,
    query: q,
    ...(tag ? { tag } : {}),
    ...(dateFrom ? { dateFrom } : {}),
    ...(dateTo ? { dateTo } : {}),
    ...(minAmount !== undefined ? { minAmount } : {}),
    ...(maxAmount !== undefined ? { maxAmount } : {}),
    type: type as GlobalSearchFilterType,
    limit
  });

  res.json(result);
}

```

---

## `backend/src/controllers/transaction.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import { toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { toTransactionResponse } from '../models/Transaction.model';
import { detectPeriodAnomalies } from '../services/anomalyDetection.service';
import { assertBudgetAccess, assertPeriodAccess } from '../services/budgetAccess.service';
import { computeBalanceReconciliation, importTransactionsBatch } from '../services/csvImport.service';
import {
  createPeriodTransaction,
  deletePeriodTransaction,
  dismissPeriodTransactionAnomaly,
  findPeriodTransactions,
  getBudgetPendingReimbursements,
  getBudgetTransactionSuggestions,
  normalizeTags,
  reimbursePeriodTransaction,
  splitPeriodTransaction,
  updatePeriodTransaction
} from '../services/transaction.service';

export { normalizeTags };

const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant invalide');

const transactionTypeEnum = z.enum(['expense', 'income', 'transfer']);
const reimbursementStatusEnum = z.enum(['none', 'expected', 'partial', 'reimbursed']);

export const transactionPeriodParamsSchema = z.object({
  periodId: objectIdSchema
});

export const transactionItemParamsSchema = z.object({
  periodId: objectIdSchema,
  id: objectIdSchema
});

export const listTransactionsQuerySchema = z.object({
  envelopeId: objectIdSchema.optional(),
  type: transactionTypeEnum.optional(),
  authorId: objectIdSchema.optional(),
  paidByUserId: objectIdSchema.optional()
});

export const createTransactionBodySchema = z.object({
  envelopeId: objectIdSchema,
  amount: z.coerce.number().positive('Le montant doit être strictement positif'),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  type: transactionTypeEnum.optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z.string().trim().max(300, 'Les notes ne doivent pas dépasser 300 caractères').optional(),
  tags: z.array(z.string().trim().max(32)).max(5).optional(),
  reimbursementStatus: reimbursementStatusEnum.optional(),
  reimbursementExpectedAmount: z.coerce.number().min(0).optional(),
  reimbursementFrom: z.string().trim().max(80).optional()
});

export const updateTransactionBodySchema = z.object({
  envelopeId: objectIdSchema.optional(),
  amount: z.coerce.number().positive('Le montant doit être strictement positif').optional(),
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé ne peut pas être vide')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères')
    .optional(),
  date: z.coerce.date().optional(),
  type: transactionTypeEnum.optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z
    .string()
    .trim()
    .max(300, 'Les notes ne doivent pas dépasser 300 caractères')
    .nullable()
    .optional(),
  tags: z.array(z.string().trim().max(32)).max(5).optional(),
  reimbursementStatus: reimbursementStatusEnum.optional(),
  reimbursementExpectedAmount: z.coerce.number().min(0).nullable().optional(),
  reimbursementFrom: z.string().trim().max(80).nullable().optional()
});

export const reimburseTransactionBodySchema = z.object({
  amount: z.coerce.number().positive('Le montant du remboursement doit être strictement positif').optional()
});

export const pendingReimbursementsParamsSchema = z.object({
  budgetId: objectIdSchema
});

export const importTransactionsBodySchema = z.object({
  items: z
    .array(
      z.object({
        envelopeId: objectIdSchema,
        amount: z.coerce.number().positive('Le montant doit être strictement positif'),
        label: z
          .string()
          .trim()
          .min(1, 'Le libellé est requis')
          .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
        date: z.coerce.date(),
        paidByUserId: objectIdSchema.optional(),
        notes: z.string().trim().max(300).optional(),
        tags: z.array(z.string().trim().max(32)).max(5).optional()
      })
    )
    .max(500, 'Maximum 500 transactions par import')
});

export const reconcileBalanceBodySchema = z.object({
  bankBalance: z.coerce.number().finite('Le solde bancaire est invalide')
});

export const transactionSuggestionsParamsSchema = z.object({
  id: objectIdSchema
});

export const splitTransactionBodySchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, 'Le libellé est requis')
    .max(100, 'Le libellé ne doit pas dépasser 100 caractères'),
  date: z.coerce.date().optional(),
  paidByUserId: objectIdSchema.optional(),
  notes: z.string().trim().max(300).optional(),
  parts: z
    .array(
      z.object({
        envelopeId: objectIdSchema,
        amount: z.coerce.number().positive('Chaque part doit être strictement positive')
      })
    )
    .min(2, 'Un fractionnement nécessite au moins 2 enveloppes')
});

export async function listTransactions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const query = req.query as z.infer<typeof listTransactionsQuerySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id);

    const transactions = await findPeriodTransactions({
      budgetPeriodId: period._id,
      envelopeId: query.envelopeId,
      type: query.type,
      authorId: query.authorId,
      paidByUserId: query.paidByUserId
    });

    res.status(200).json({
      status: 'ok',
      transactions: transactions.map(toTransactionResponse)
    });
  } catch (err) {
    next(err);
  }
}

export async function createTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const payload = req.body as z.infer<typeof createTransactionBodySchema>;
    const { period, budget } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await createPeriodTransaction({
      budget,
      period,
      userId: req.user!.id,
      payload
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function updateTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const payload = req.body as z.infer<typeof updateTransactionBodySchema>;
    const { period, budget } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await updatePeriodTransaction({
      budget,
      period,
      transactionId: id,
      userId: req.user!.id,
      payload
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function importTransactions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const body = req.body as z.infer<typeof importTransactionsBodySchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await importTransactionsBatch({
      budget,
      periodId: period._id,
      userId: req.user!.id,
      items: body.items
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function reconcilePeriodBalance(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const { bankBalance } = req.body as z.infer<typeof reconcileBalanceBodySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: false
    });

    const periodResponse = toBudgetPeriodResponse(period);
    const reconciliation = computeBalanceReconciliation(
      periodResponse.summary.remainingToLive,
      bankBalance
    );

    res.status(200).json({ status: 'ok', reconciliation });
  } catch (err) {
    next(err);
  }
}

export async function deleteTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await deletePeriodTransaction({
      period,
      transactionId: id,
      userId: req.user!.id,
      scope: req.query.scope === 'group' ? 'group' : 'single'
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getTransactionSuggestions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params as z.infer<typeof transactionSuggestionsParamsSchema>;
    await assertBudgetAccess(id, req.user?.id, { requireWrite: false });

    const suggestions = await getBudgetTransactionSuggestions(id);
    res.status(200).json({ status: 'ok', suggestions });
  } catch (err) {
    next(err);
  }
}

export async function splitTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const body = req.body as z.infer<typeof splitTransactionBodySchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await splitPeriodTransaction({
      budget,
      period,
      userId: req.user!.id,
      body
    });

    res.status(201).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getPeriodAnomalies(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId } = req.params as z.infer<typeof transactionPeriodParamsSchema>;
    const { budget, period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: false
    });

    const result = await detectPeriodAnomalies({
      budgetId: budget._id,
      periodId: period._id
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function dismissTransactionAnomaly(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await dismissPeriodTransactionAnomaly({
      periodId: period._id,
      transactionId: id
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function reimburseTransaction(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { periodId, id } = req.params as z.infer<typeof transactionItemParamsSchema>;
    const payload = req.body as z.infer<typeof reimburseTransactionBodySchema>;
    const { period } = await assertPeriodAccess(periodId, req.user?.id, {
      requireWrite: true
    });

    const result = await reimbursePeriodTransaction({
      period,
      transactionId: id,
      userId: req.user!.id,
      amount: payload.amount
    });

    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

export async function listPendingReimbursements(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { budgetId } = req.params as z.infer<typeof pendingReimbursementsParamsSchema>;
    await assertBudgetAccess(budgetId, req.user?.id, { requireWrite: false });

    const result = await getBudgetPendingReimbursements(budgetId);
    res.status(200).json({ status: 'ok', ...result });
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/controllers/webauthn.controller.ts`

```ts
import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
  type AuthenticatorTransport,
  type RegistrationResponseJSON,
  type AuthenticationResponseJSON
} from '@simplewebauthn/server';
import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { env } from '../config/env';
import { setAuthCookies } from '../middlewares/auth.middleware';
import { AppError } from '../middlewares/error.middleware';
import { toUserResponse, UserModel } from '../models/User.model';

const CHALLENGE_TTL_MS = 5 * 60 * 1000;

const emailSchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide')
});

const loginVerifySchema = z.object({
  email: z.string().trim().email('Adresse e-mail invalide'),
  response: z.custom<AuthenticationResponseJSON>((val) => Boolean(val && typeof val === 'object'))
});

function getAllowedWebAuthnOrigins(): string[] {
  return env.CORS_ORIGIN.split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
    .flatMap((entry) => {
      try {
        return [new URL(entry).origin];
      } catch {
        return [];
      }
    });
}

function resolveRpConfig(req: Request): { rpName: string; rpID: string; origin: string } {
  const allowedOrigins = getAllowedWebAuthnOrigins();
  const fallbackOrigin = allowedOrigins[0] ?? 'http://localhost:5173';
  const originHeader = req.headers.origin;

  let origin = fallbackOrigin;
  if (typeof originHeader === 'string' && originHeader.trim().length > 0) {
    let normalizedHeader: string | null = null;
    try {
      normalizedHeader = new URL(originHeader.trim()).origin;
    } catch {
      normalizedHeader = null;
    }
    if (!normalizedHeader || !allowedOrigins.includes(normalizedHeader)) {
      throw new AppError('Origine WebAuthn non autorisée', 403);
    }
    origin = normalizedHeader;
  }

  let rpID = 'localhost';
  try {
    rpID = new URL(origin).hostname;
  } catch {
    rpID = 'localhost';
  }
  return {
    rpName: 'Eparnio',
    rpID,
    origin
  };
}

/**
 * POST /api/auth/webauthn/register/options
 * Génère les options WebAuthn pour enregistrer un passkey (Face ID / Empreinte).
 */
export async function getWebAuthnRegisterOptions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError('Authentification requise', 401);
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      throw new AppError('Utilisateur introuvable', 404);
    }

    const { rpName, rpID } = resolveRpConfig(req);
    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userName: user.email,
      userDisplayName: user.displayName,
      attestationType: 'none',
      excludeCredentials: user.webauthnCredentials.map((cred) => ({
        id: cred.credentialId,
        transports: (cred.transports ?? []) as AuthenticatorTransport[]
      })),
      authenticatorSelection: {
        residentKey: 'preferred',
        userVerification: 'preferred',
        authenticatorAttachment: 'platform'
      }
    });

    user.webauthnChallenge = options.challenge;
    user.webauthnChallengeExpiresAt = new Date(Date.now() + CHALLENGE_TTL_MS);
    await user.save();

    res.json({ options });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/webauthn/register/verify
 * Vérifie la réponse d'enregistrement WebAuthn et sauvegarde le credential.
 */
export async function verifyWebAuthnRegister(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError('Authentification requise', 401);
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      throw new AppError('Utilisateur introuvable', 404);
    }

    if (
      !user.webauthnChallenge ||
      !user.webauthnChallengeExpiresAt ||
      user.webauthnChallengeExpiresAt.getTime() < Date.now()
    ) {
      throw new AppError('Challenge biométrique expiré, veuillez réessayer', 400);
    }

    const { rpID, origin } = resolveRpConfig(req);
    const body = req.body as { response?: RegistrationResponseJSON };
    if (!body?.response) {
      throw new AppError('Réponse WebAuthn manquante', 400);
    }

    const verification = await verifyRegistrationResponse({
      response: body.response,
      expectedChallenge: user.webauthnChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID
    });

    if (!verification.verified || !verification.registrationInfo) {
      throw new AppError('Vérification biométrique échouée', 400);
    }

    const { credential } = verification.registrationInfo;
    user.webauthnCredentials.push({
      credentialId: credential.id,
      publicKey: Buffer.from(credential.publicKey).toString('base64url'),
      counter: credential.counter,
      transports: credential.transports ?? []
    });
    user.webauthnChallenge = undefined;
    user.webauthnChallengeExpiresAt = undefined;
    await user.save();

    res.json({ user: toUserResponse(user) });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/auth/webauthn/credentials
 * Supprime les credentials biométriques de l'utilisateur connecté.
 */
export async function deleteWebAuthnCredentials(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError('Authentification requise', 401);
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      throw new AppError('Utilisateur introuvable', 404);
    }

    user.webauthnCredentials = [];
    user.webauthnChallenge = undefined;
    user.webauthnChallengeExpiresAt = undefined;
    await user.save();

    res.json({ user: toUserResponse(user) });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/webauthn/login/options
 * Génère le challenge d'authentification biométrique pour un e-mail donné.
 */
export async function getWebAuthnLoginOptions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email } = emailSchema.parse(req.body);
    const { rpID } = resolveRpConfig(req);
    const user = await UserModel.findOne({ email: email.toLowerCase() });

    if (!user || user.webauthnCredentials.length === 0) {
      // Réponse factice indiscernable (anti-énumération de comptes / passkeys).
      const decoyCredentialId = crypto.randomBytes(32).toString('base64url');
      const decoyOptions = await generateAuthenticationOptions({
        rpID,
        userVerification: 'preferred',
        allowCredentials: [
          {
            id: decoyCredentialId,
            transports: ['internal']
          }
        ]
      });
      res.json({ options: decoyOptions });
      return;
    }

    const options = await generateAuthenticationOptions({
      rpID,
      userVerification: 'preferred',
      allowCredentials: user.webauthnCredentials.map((cred) => ({
        id: cred.credentialId,
        transports: (cred.transports ?? []) as AuthenticatorTransport[]
      }))
    });

    user.webauthnChallenge = options.challenge;
    user.webauthnChallengeExpiresAt = new Date(Date.now() + CHALLENGE_TTL_MS);
    await user.save();

    res.json({ options });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/webauthn/login/verify
 * Vérifie la signature biométrique et retourne un JWT de session.
 */
export async function verifyWebAuthnLogin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email, response } = loginVerifySchema.parse(req.body);
    const user = await UserModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new AppError('Identifiants biométriques invalides', 401);
    }

    if (
      !user.webauthnChallenge ||
      !user.webauthnChallengeExpiresAt ||
      user.webauthnChallengeExpiresAt.getTime() < Date.now()
    ) {
      throw new AppError('Challenge biométrique expiré, veuillez réessayer', 400);
    }

    const cred = user.webauthnCredentials.find((c) => c.credentialId === response.id);
    if (!cred) {
      throw new AppError('Identifiants biométriques invalides', 401);
    }

    const { rpID, origin } = resolveRpConfig(req);
    const verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: user.webauthnChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      credential: {
        id: cred.credentialId,
        publicKey: Buffer.from(cred.publicKey, 'base64url'),
        counter: cred.counter,
        transports: (cred.transports ?? []) as AuthenticatorTransport[]
      }
    });

    if (!verification.verified) {
      throw new AppError('Authentification biométrique refusée', 401);
    }

    cred.counter = verification.authenticationInfo.newCounter;
    user.webauthnChallenge = undefined;
    user.webauthnChallengeExpiresAt = undefined;
    await user.save();

    const { accessToken: token } = setAuthCookies(res, {
      id: user._id.toString(),
      email: user.email,
      tokenVersion: user.tokenVersion ?? 0
    });
    res.json({
      token,
      user: toUserResponse(user)
    });
  } catch (error) {
    next(error);
  }
}

```

---

## `backend/src/controllers/weeklyHabit.controller.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import { assertBudgetAccess } from '../services/budgetAccess.service';
import { getBudgetWeeklyHabit } from '../services/weeklyHabit.service';

export async function getWeeklyDigestHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    const budgetId = String(req.params.budgetId ?? '');

    if (!userId) {
      res.status(401).json({ message: 'Authentification requise.' });
      return;
    }

    const budget = await assertBudgetAccess(budgetId, userId);
    if (!budget) {
      res.status(403).json({ message: 'Accès refusé à cet espace budgétaire.' });
      return;
    }

    const data = await getBudgetWeeklyHabit(budgetId);
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

```

---

## `backend/src/routes/auth.routes.ts`

```ts
import { Router } from 'express';
import {
  deleteAccountSchema,
  deleteMe,
  forgotPasswordSchema,
  getAuthConfig,
  getMe,
  login,
  loginSchema,
  logout,
  refreshSession,
  regenerateRecoveryKey,
  register,
  registerSchema,
  requestPasswordResetEmailCode,
  updateMe,
  updatePassword,
  updatePasswordSchema,
  updateProfileSchema
} from '../controllers/auth.controller';
import {
  deleteWebAuthnCredentials,
  getWebAuthnLoginOptions,
  getWebAuthnRegisterOptions,
  verifyWebAuthnLogin,
  verifyWebAuthnRegister
} from '../controllers/webauthn.controller';
import { optionalAuth, requireAuth } from '../middlewares/auth.middleware';
import { authRateLimiter } from '../middlewares/rateLimit.middleware';
import { validate } from '../middlewares/validate.middleware';

const authRouter = Router();

authRouter.get('/config', getAuthConfig);
authRouter.post('/register', authRateLimiter, validate({ body: registerSchema }), register);
authRouter.post('/login', authRateLimiter, validate({ body: loginSchema }), login);
authRouter.post('/refresh', authRateLimiter, refreshSession);
authRouter.post('/logout', logout);
authRouter.get('/me', requireAuth, getMe);
authRouter.patch('/me', requireAuth, validate({ body: updateProfileSchema }), updateMe);
authRouter.delete(
  '/me',
  authRateLimiter,
  requireAuth,
  validate({ body: deleteAccountSchema }),
  deleteMe
);
authRouter.post('/recovery-key', requireAuth, regenerateRecoveryKey);
authRouter.post(
  '/password/forgot',
  authRateLimiter,
  validate({ body: forgotPasswordSchema }),
  requestPasswordResetEmailCode
);
authRouter.patch(
  '/password',
  authRateLimiter,
  optionalAuth,
  validate({ body: updatePasswordSchema }),
  updatePassword
);
authRouter.post('/webauthn/register/options', requireAuth, getWebAuthnRegisterOptions);
authRouter.post('/webauthn/register/verify', requireAuth, verifyWebAuthnRegister);
authRouter.delete('/webauthn/credentials', requireAuth, deleteWebAuthnCredentials);
authRouter.post('/webauthn/login/options', authRateLimiter, getWebAuthnLoginOptions);
authRouter.post('/webauthn/login/verify', authRateLimiter, verifyWebAuthnLogin);

export { authRouter };

```

---

## `backend/src/routes/budget.routes.ts`

```ts
import { Router } from 'express';
import { Types } from 'mongoose';
import { z } from 'zod';
import {
  createAssetHandler,
  createAssetSchema,
  deleteAssetHandler,
  deleteAssetOperationHandler,
  getNetWorthHandler,
  importGoalsToAssetsHandler,
  recordAssetOperationHandler,
  recordAssetOperationSchema,
  updateAssetHandler,
  updateAssetSchema,
  updateCheckingBalanceHandler,
  updateCheckingBalanceSchema,
} from '../controllers/netWorth.controller';
import {
  getBudgetTrends,
  getBudgetWrappedHandler,
  getTagDetailAnalytics,
  getTagsSummary
} from '../controllers/analytics.controller';
import { getBehavioralInsightsForPeriod } from '../services/behavioralInsights.service';
import { getResilienceMetricsForPeriod } from '../services/resilience.service';
import { computeSilentDriftsForPeriod } from '../services/silentDrift.service';
import { getWeeklyDigestHandler } from '../controllers/weeklyHabit.controller';
import {
  searchBudget,
  searchBudgetParamsSchema
} from '../controllers/search.controller';
import {
  getTransactionSuggestions,
  transactionSuggestionsParamsSchema
} from '../controllers/transaction.controller';
import {
  budgetIdParamsSchema,
  contributionSplitBodySchema,
  createBudget,
  createBudgetSchema,
  createQuickTemplate,
  createQuickTemplateBodySchema,
  deleteBudget,
  deleteQuickTemplate,
  generateInvite,
  getBudgetActivity,
  inviteCodeParamsSchema,
  joinBudget,
  listBudgetActivityQuerySchema,
  listBudgets,
  quickTemplateParamsSchema,
  removeMember,
  removeMemberParamsSchema,
  updateBudget,
  updateBudgetSchema,
  updateContributionSplit
} from '../controllers/budget.controller';
import {
  createBudgetTemplate,
  createBudgetTemplateBodySchema,
  deleteBudgetTemplate,
  listBudgetTemplates,
  templateBudgetParamsSchema,
  templateItemParamsSchema,
  updateBudgetTemplate,
  updateBudgetTemplateBodySchema
} from '../controllers/budgetTemplate.controller';
import {
  categorizeSuggestBodySchema,
  createPayeeRule,
  createPayeeRuleBodySchema,
  deletePayeeRule,
  listPayeeRules,
  listPayeeRuleSuggestionsHandler,
  payeeRuleBudgetParamsSchema,
  payeeRuleItemParamsSchema,
  reorderPayeeRules,
  reorderPayeeRulesBodySchema,
  suggestCategoryHandler,
  updatePayeeRule,
  updatePayeeRuleBodySchema
} from '../controllers/payeeRule.controller';
import {
  realtimeEventsParamsSchema,
  streamBudgetEvents
} from '../controllers/realtime.controller';
import {
  listPendingReimbursements,
  pendingReimbursementsParamsSchema
} from '../controllers/transaction.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { inviteJoinRateLimiter } from '../middlewares/rateLimit.middleware';
import { validate } from '../middlewares/validate.middleware';

const budgetRouter = Router();

budgetRouter.use(requireAuth);

budgetRouter.get('/', listBudgets);
budgetRouter.post('/', validate({ body: createBudgetSchema }), createBudget);
budgetRouter.post(
  '/join/:inviteCode',
  inviteJoinRateLimiter,
  validate({ params: inviteCodeParamsSchema }),
  joinBudget
);
budgetRouter.get(
  '/:id/activity',
  validate({ params: budgetIdParamsSchema, query: listBudgetActivityQuerySchema }),
  getBudgetActivity
);
budgetRouter.post(
  '/:id/invite',
  validate({ params: budgetIdParamsSchema }),
  generateInvite
);
budgetRouter.patch(
  '/:id/contribution-split',
  validate({ params: budgetIdParamsSchema, body: contributionSplitBodySchema }),
  updateContributionSplit
);
budgetRouter.delete(
  '/:id/members/:userId',
  validate({ params: removeMemberParamsSchema }),
  removeMember
);
budgetRouter.patch(
  '/:id',
  validate({ params: budgetIdParamsSchema, body: updateBudgetSchema }),
  updateBudget
);
budgetRouter.delete('/:id', validate({ params: budgetIdParamsSchema }), deleteBudget);

const budgetParamObjectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), 'Identifiant de budget invalide');

const budgetIdParamSchema = z.object({
  budgetId: budgetParamObjectIdSchema
});

const budgetAssetParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  assetId: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’actif invalide')
});

const budgetAssetOperationParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  assetId: z.string().refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’actif invalide'),
  operationId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant d’opération invalide')
});

const tagDetailAnalyticsParamsSchema = z.object({
  id: budgetParamObjectIdSchema,
  tag: z.string().trim().min(1, 'Le tag est requis').max(64)
});

const budgetPeriodParamsSchema = z.object({
  budgetId: budgetParamObjectIdSchema,
  periodId: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), 'Identifiant de période invalide')
});

budgetRouter.get('/:budgetId/trends', validate({ params: budgetIdParamSchema }), getBudgetTrends);
budgetRouter.get(
  '/:budgetId/periods/:periodId/silent-drifts',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const result = await computeSilentDriftsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/periods/:periodId/behavioral-insights',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const result = await getBehavioralInsightsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/periods/:periodId/resilience',
  validate({ params: budgetPeriodParamsSchema }),
  async (req, res, next) => {
    try {
      const { budgetId, periodId } = req.params as z.infer<typeof budgetPeriodParamsSchema>;
      const rawAmount = req.query.checkAmount;
      const parsedAmount =
        typeof rawAmount === 'string' && rawAmount.trim() !== ''
          ? Number(rawAmount)
          : undefined;
      const result = await getResilienceMetricsForPeriod({
        budgetId,
        periodId,
        userId: req.user?.id,
        checkAmount: Number.isFinite(parsedAmount) ? parsedAmount : undefined
      });
      res.status(200).json({ status: 'ok', ...result });
    } catch (err) {
      next(err);
    }
  }
);
budgetRouter.get(
  '/:budgetId/weekly-digest',
  validate({ params: budgetIdParamSchema }),
  getWeeklyDigestHandler
);
budgetRouter.get(
  '/:budgetId/wrapped',
  validate({ params: budgetIdParamSchema }),
  getBudgetWrappedHandler
);
budgetRouter.get(
  '/:budgetId/net-worth',
  validate({ params: budgetIdParamSchema }),
  getNetWorthHandler
);
budgetRouter.put(
  '/:budgetId/checking-balance',
  validate({ params: budgetIdParamSchema, body: updateCheckingBalanceSchema }),
  updateCheckingBalanceHandler
);
budgetRouter.post(
  '/:budgetId/assets',
  validate({ params: budgetIdParamSchema, body: createAssetSchema }),
  createAssetHandler
);
budgetRouter.patch(
  '/:budgetId/assets/:assetId',
  validate({ params: budgetAssetParamsSchema, body: updateAssetSchema }),
  updateAssetHandler
);
budgetRouter.delete(
  '/:budgetId/assets/:assetId',
  validate({ params: budgetAssetParamsSchema }),
  deleteAssetHandler
);
budgetRouter.post(
  '/:budgetId/assets/import-goals',
  validate({ params: budgetIdParamSchema }),
  importGoalsToAssetsHandler
);
budgetRouter.post(
  '/:budgetId/assets/:assetId/operations',
  validate({ params: budgetAssetParamsSchema, body: recordAssetOperationSchema }),
  recordAssetOperationHandler
);
budgetRouter.delete(
  '/:budgetId/assets/:assetId/operations/:operationId',
  validate({ params: budgetAssetOperationParamsSchema }),
  deleteAssetOperationHandler
);

budgetRouter.get(
  '/:id/search',
  validate({ params: searchBudgetParamsSchema }),
  searchBudget
);
budgetRouter.get(
  '/:id/tags/summary',
  validate({ params: searchBudgetParamsSchema }),
  getTagsSummary
);
budgetRouter.get(
  '/:id/tags/:tag/analytics',
  validate({ params: tagDetailAnalyticsParamsSchema }),
  getTagDetailAnalytics
);

budgetRouter.get(
  '/:id/transactions/suggestions',
  validate({ params: transactionSuggestionsParamsSchema }),
  getTransactionSuggestions
);
budgetRouter.post(
  '/:id/quick-templates',
  validate({ params: budgetIdParamsSchema, body: createQuickTemplateBodySchema }),
  createQuickTemplate
);
budgetRouter.delete(
  '/:id/quick-templates/:templateId',
  validate({ params: quickTemplateParamsSchema }),
  deleteQuickTemplate
);

budgetRouter.get(
  '/:budgetId/events',
  validate({ params: realtimeEventsParamsSchema }),
  streamBudgetEvents
);
budgetRouter.get(
  '/:budgetId/reimbursements/pending',
  validate({ params: pendingReimbursementsParamsSchema }),
  listPendingReimbursements
);
budgetRouter.get(
  '/:budgetId/templates',
  validate({ params: templateBudgetParamsSchema }),
  listBudgetTemplates
);
budgetRouter.post(
  '/:budgetId/templates',
  validate({ params: templateBudgetParamsSchema, body: createBudgetTemplateBodySchema }),
  createBudgetTemplate
);
budgetRouter.patch(
  '/:budgetId/templates/:templateId',
  validate({ params: templateItemParamsSchema, body: updateBudgetTemplateBodySchema }),
  updateBudgetTemplate
);
budgetRouter.delete(
  '/:budgetId/templates/:templateId',
  validate({ params: templateItemParamsSchema }),
  deleteBudgetTemplate
);

budgetRouter.post(
  '/:budgetId/categorize-suggest',
  validate({ params: payeeRuleBudgetParamsSchema, body: categorizeSuggestBodySchema }),
  suggestCategoryHandler
);
budgetRouter.get(
  '/:budgetId/payee-rules/suggestions',
  validate({ params: payeeRuleBudgetParamsSchema }),
  listPayeeRuleSuggestionsHandler
);
budgetRouter.get(
  '/:budgetId/payee-rules',
  validate({ params: payeeRuleBudgetParamsSchema }),
  listPayeeRules
);
budgetRouter.post(
  '/:budgetId/payee-rules',
  validate({ params: payeeRuleBudgetParamsSchema, body: createPayeeRuleBodySchema }),
  createPayeeRule
);
budgetRouter.patch(
  '/:budgetId/payee-rules/reorder',
  validate({ params: payeeRuleBudgetParamsSchema, body: reorderPayeeRulesBodySchema }),
  reorderPayeeRules
);
budgetRouter.patch(
  '/:budgetId/payee-rules/:ruleId',
  validate({ params: payeeRuleItemParamsSchema, body: updatePayeeRuleBodySchema }),
  updatePayeeRule
);
budgetRouter.delete(
  '/:budgetId/payee-rules/:ruleId',
  validate({ params: payeeRuleItemParamsSchema }),
  deletePayeeRule
);

export { budgetRouter };

```

---

## `backend/src/routes/budgetData.routes.ts`

```ts
import { Router } from 'express';
import {
  cashFlowForecastParamsSchema,
  cashFlowForecastQuerySchema,
  getCashFlowForecastHandler
} from '../controllers/cashFlowForecast.controller';
import {
  exportBudgetCsv,
  exportBudgetJson,
  exportBudgetParamsSchema,
  exportCsvQuerySchema,
  importBudgetJsonCreateNew,
  importBudgetJsonReplaceExisting,
  previewBudgetJsonImport
} from '../controllers/export.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { importRateLimiter } from '../middlewares/rateLimit.middleware';
import { validate } from '../middlewares/validate.middleware';

const budgetDataRouter = Router();

budgetDataRouter.use(requireAuth);

budgetDataRouter.post('/import/json/preview', importRateLimiter, previewBudgetJsonImport);
budgetDataRouter.post('/import/json', importRateLimiter, importBudgetJsonCreateNew);
budgetDataRouter.post(
  '/:budgetId/import/json',
  importRateLimiter,
  validate({ params: exportBudgetParamsSchema }),
  importBudgetJsonReplaceExisting
);
budgetDataRouter.get(
  '/:budgetId/export/csv',
  validate({ params: exportBudgetParamsSchema, query: exportCsvQuerySchema }),
  exportBudgetCsv
);
budgetDataRouter.get(
  '/:budgetId/export/json',
  validate({ params: exportBudgetParamsSchema }),
  exportBudgetJson
);
budgetDataRouter.get(
  '/:budgetId/cashflow-forecast',
  validate({ params: cashFlowForecastParamsSchema, query: cashFlowForecastQuerySchema }),
  getCashFlowForecastHandler
);

export { budgetDataRouter };

```

---

## `backend/src/routes/docs.routes.ts`

```ts
import { Router } from 'express';
import { buildOpenApiSpec } from '../services/openapi.service';

const docsRouter = Router();

const SWAGGER_UI_HTML = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Eparnio API — OpenAPI / Swagger</title>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"
    />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: '/api/docs/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        persistAuthorization: true
      });
    </script>
  </body>
</html>`;

docsRouter.get('/openapi.json', (_req, res) => {
  res.status(200).json(buildOpenApiSpec('/api'));
});

docsRouter.get('/', (_req, res) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: https://cdn.jsdelivr.net;"
  );
  res.type('html').status(200).send(SWAGGER_UI_HTML);
});

export { docsRouter };

```

---

## `backend/src/routes/envelope.routes.ts`

```ts
import { Router } from 'express';
import {
  bulkUpdateEnvelopesPaid,
  bulkUpdateEnvelopesPaidBodySchema,
  createEnvelope,
  createEnvelopeBodySchema,
  deleteEnvelope,
  envelopeHistoryQuerySchema,
  envelopeItemParamsSchema,
  getEnvelopeHistory,
  getEnvelopePaceComparison,
  getEnvelopeRebalanceSuggestion,
  listEnvelopes,
  listEnvelopesQuerySchema,
  periodParamsSchema,
  reorderEnvelopes,
  reorderEnvelopesBodySchema,
  transferEnvelopeBudgetBodySchema,
  transferEnvelopeBudgetHandler,
  updateEnvelope,
  updateEnvelopeBodySchema
} from '../controllers/envelope.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireOpenPeriod } from '../middlewares/periodLock.middleware';
import { validate } from '../middlewares/validate.middleware';

const envelopeRouter = Router({ mergeParams: true });

envelopeRouter.use(requireAuth);

envelopeRouter.get(
  '/',
  validate({ params: periodParamsSchema, query: listEnvelopesQuerySchema }),
  listEnvelopes
);
envelopeRouter.post(
  '/',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: createEnvelopeBodySchema }),
  createEnvelope
);
envelopeRouter.patch(
  '/reorder',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: reorderEnvelopesBodySchema }),
  reorderEnvelopes
);
envelopeRouter.patch(
  '/bulk-paid',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: bulkUpdateEnvelopesPaidBodySchema }),
  bulkUpdateEnvelopesPaid
);
envelopeRouter.post(
  '/transfer',
  requireOpenPeriod,
  validate({ params: periodParamsSchema, body: transferEnvelopeBudgetBodySchema }),
  transferEnvelopeBudgetHandler
);
envelopeRouter.get(
  '/:id/pace-comparison',
  validate({ params: envelopeItemParamsSchema }),
  getEnvelopePaceComparison
);
envelopeRouter.get(
  '/:id/rebalance-suggestion',
  validate({ params: envelopeItemParamsSchema }),
  getEnvelopeRebalanceSuggestion
);
envelopeRouter.get(
  '/:id/history',
  validate({ params: envelopeItemParamsSchema, query: envelopeHistoryQuerySchema }),
  getEnvelopeHistory
);
envelopeRouter.patch(
  '/:id',
  requireOpenPeriod,
  validate({ params: envelopeItemParamsSchema, body: updateEnvelopeBodySchema }),
  updateEnvelope
);
envelopeRouter.delete(
  '/:id',
  requireOpenPeriod,
  validate({ params: envelopeItemParamsSchema }),
  deleteEnvelope
);

export { envelopeRouter };

```

---

## `backend/src/routes/goal.routes.ts`

```ts
import { Router } from 'express';
import {
  addGoalWithdrawal,
  createGoal,
  createGoalBodySchema,
  createWithdrawalBodySchema,
  deleteGoal,
  deleteGoalWithdrawal,
  goalBudgetParamsSchema,
  goalItemParamsSchema,
  goalWithdrawalParamsSchema,
  listGoals,
  updateGoal,
  updateGoalBodySchema,
  updateGoalWithdrawal,
  updateWithdrawalBodySchema
} from '../controllers/goal.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const goalRouter = Router({ mergeParams: true });

goalRouter.use(requireAuth);

goalRouter.get('/', validate({ params: goalBudgetParamsSchema }), listGoals);
goalRouter.post(
  '/',
  validate({ params: goalBudgetParamsSchema, body: createGoalBodySchema }),
  createGoal
);
goalRouter.patch(
  '/:id',
  validate({ params: goalItemParamsSchema, body: updateGoalBodySchema }),
  updateGoal
);
goalRouter.delete('/:id', validate({ params: goalItemParamsSchema }), deleteGoal);

goalRouter.post(
  '/:id/withdrawals',
  validate({ params: goalItemParamsSchema, body: createWithdrawalBodySchema }),
  addGoalWithdrawal
);
goalRouter.patch(
  '/:id/withdrawals/:withdrawalId',
  validate({ params: goalWithdrawalParamsSchema, body: updateWithdrawalBodySchema }),
  updateGoalWithdrawal
);
goalRouter.delete(
  '/:id/withdrawals/:withdrawalId',
  validate({ params: goalWithdrawalParamsSchema }),
  deleteGoalWithdrawal
);

export { goalRouter };

```

---

## `backend/src/routes/index.ts`

```ts
import { Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { env } from '../config/env';
import { validate } from '../middlewares/validate.middleware';
import { authRouter } from './auth.routes';
import { budgetRouter } from './budget.routes';
import { budgetDataRouter } from './budgetData.routes';
import { docsRouter } from './docs.routes';
import { envelopeRouter } from './envelope.routes';
import { goalRouter } from './goal.routes';
import { notificationRouter } from './notification.routes';
import { periodRouter } from './period.routes';
import { periodActionsRouter } from './periodActions.routes';
import { transactionRouter } from './transaction.routes';

const apiRouter = Router();

const echoBodySchema = z.object({
  message: z.string().trim().min(1, 'Le message est requis')
});

apiRouter.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'Eparnio API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

if (env.NODE_ENV !== 'production') {
  apiRouter.post('/health/echo', validate({ body: echoBodySchema }), (req, res) => {
    const { message } = req.body as z.infer<typeof echoBodySchema>;
    res.status(200).json({
      status: 'ok',
      echo: message
    });
  });
  apiRouter.use('/docs', docsRouter);
}

apiRouter.use('/auth', authRouter);
apiRouter.use('/budgets', budgetDataRouter);
apiRouter.use('/budgets', budgetRouter);
apiRouter.use('/budgets/:budgetId/goals', goalRouter);
apiRouter.use('/notifications', notificationRouter);
apiRouter.use('/budgets/:budgetId/periods', periodRouter);
apiRouter.use('/periods/:periodId/envelopes', envelopeRouter);
apiRouter.use('/periods/:periodId/transactions', transactionRouter);
apiRouter.use('/periods/:periodId', periodActionsRouter);

export { apiRouter };

```

---

## `backend/src/routes/notification.routes.ts`

```ts
import { Router } from 'express';
import {
  getVapidPublicKey,
  notificationPreferencesSchema,
  runNotificationCron,
  sendTestNotification,
  subscribePush,
  subscribeSchema,
  unsubscribePush,
  unsubscribeSchema,
  updateNotificationPreferences,
} from '../controllers/notification.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const notificationRouter = Router();

notificationRouter.post('/cron/run', runNotificationCron);

notificationRouter.use(requireAuth);

notificationRouter.get('/vapid-public-key', getVapidPublicKey);
notificationRouter.post('/subscribe', validate({ body: subscribeSchema }), subscribePush);
notificationRouter.delete('/unsubscribe', validate({ body: unsubscribeSchema }), unsubscribePush);
notificationRouter.patch(
  '/preferences',
  validate({ body: notificationPreferencesSchema }),
  updateNotificationPreferences
);
notificationRouter.post('/test', sendTestNotification);

export { notificationRouter };

```

---

## `backend/src/routes/period.routes.ts`

```ts
import { Router } from 'express';
import {
  bootstrapCurrentPeriod,
  bootstrapCurrentPeriodBodySchema,
  budgetPeriodParamsSchema,
  byMonthQuerySchema,
  closePeriod,
  closePeriodBodySchema,
  createPeriod,
  createPeriodBodySchema,
  getCurrentPeriod,
  getPeriodByMonth,
  getPeriodPredictionsHandler,
  periodRolloverParamsSchema,
  reopenPeriod,
  syncRecurringFromPrevious,
  triggerRollover
} from '../controllers/period.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const periodRouter = Router({ mergeParams: true });

periodRouter.use(requireAuth);

periodRouter.get('/current', validate({ params: budgetPeriodParamsSchema }), getCurrentPeriod);
periodRouter.post(
  '/current/bootstrap',
  validate({ params: budgetPeriodParamsSchema, body: bootstrapCurrentPeriodBodySchema }),
  bootstrapCurrentPeriod
);
periodRouter.get(
  '/by-month',
  validate({ params: budgetPeriodParamsSchema, query: byMonthQuerySchema }),
  getPeriodByMonth
);
periodRouter.post(
  '/',
  validate({ params: budgetPeriodParamsSchema, body: createPeriodBodySchema }),
  createPeriod
);
periodRouter.post(
  '/:periodId/rollover',
  validate({ params: periodRolloverParamsSchema }),
  triggerRollover
);
periodRouter.post(
  '/:periodId/close',
  validate({ params: periodRolloverParamsSchema, body: closePeriodBodySchema }),
  closePeriod
);
periodRouter.post(
  '/:periodId/reopen',
  validate({ params: periodRolloverParamsSchema }),
  reopenPeriod
);

periodRouter.post(
  '/:periodId/sync-recurring',
  validate({ params: periodRolloverParamsSchema }),
  syncRecurringFromPrevious
);

periodRouter.get(
  '/:periodId/predictions',
  validate({ params: periodRolloverParamsSchema }),
  getPeriodPredictionsHandler
);

export { periodRouter };

```

---

## `backend/src/routes/periodActions.routes.ts`

```ts
import { Router } from 'express';
import {
  getPeriodAnalytics,
  getPeriodCalendarHandler,
  periodAnalyticsParamsSchema,
  periodAnalyticsQuerySchema
} from '../controllers/analytics.controller';
import {
  applyBudgetTemplateBodySchema,
  applyBudgetTemplateHandler,
  applyTemplateParamsSchema
} from '../controllers/budgetTemplate.controller';
import {
  applyAutoBalanceBodySchema,
  applyAutoBalanceHandler,
  envelopeSavingsTransferBodySchema,
  envelopeSavingsTransferHandler,
  getAutoBalanceSuggestionHandler
} from '../controllers/period.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const periodActionsRouter = Router({ mergeParams: true });

periodActionsRouter.use(requireAuth);

periodActionsRouter.get(
  '/analytics',
  validate({ params: periodAnalyticsParamsSchema, query: periodAnalyticsQuerySchema }),
  getPeriodAnalytics
);
periodActionsRouter.get(
  '/calendar',
  validate({ params: periodAnalyticsParamsSchema, query: periodAnalyticsQuerySchema }),
  getPeriodCalendarHandler
);
periodActionsRouter.get(
  '/auto-balance/suggestion',
  validate({ params: periodAnalyticsParamsSchema }),
  getAutoBalanceSuggestionHandler
);
periodActionsRouter.post(
  '/auto-balance/apply',
  validate({ params: periodAnalyticsParamsSchema, body: applyAutoBalanceBodySchema }),
  applyAutoBalanceHandler
);
periodActionsRouter.post(
  '/transfers/envelope-savings',
  validate({ params: periodAnalyticsParamsSchema, body: envelopeSavingsTransferBodySchema }),
  envelopeSavingsTransferHandler
);
periodActionsRouter.post(
  '/apply-template',
  validate({ params: applyTemplateParamsSchema, body: applyBudgetTemplateBodySchema }),
  applyBudgetTemplateHandler
);

export { periodActionsRouter };

```

---

## `backend/src/routes/transaction.routes.ts`

```ts
import { Router } from 'express';
import {
  createTransaction,
  createTransactionBodySchema,
  deleteTransaction,
  dismissTransactionAnomaly,
  getPeriodAnomalies,
  importTransactions,
  importTransactionsBodySchema,
  listTransactions,
  listTransactionsQuerySchema,
  reconcileBalanceBodySchema,
  reconcilePeriodBalance,
  reimburseTransaction,
  reimburseTransactionBodySchema,
  splitTransaction,
  splitTransactionBodySchema,
  transactionItemParamsSchema,
  transactionPeriodParamsSchema,
  updateTransaction,
  updateTransactionBodySchema
} from '../controllers/transaction.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireOpenPeriod } from '../middlewares/periodLock.middleware';
import { validate } from '../middlewares/validate.middleware';

const transactionRouter = Router({ mergeParams: true });

transactionRouter.use(requireAuth);

transactionRouter.get(
  '/',
  validate({ params: transactionPeriodParamsSchema, query: listTransactionsQuerySchema }),
  listTransactions
);
transactionRouter.post(
  '/',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: createTransactionBodySchema }),
  createTransaction
);
transactionRouter.post(
  '/import',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: importTransactionsBodySchema }),
  importTransactions
);
transactionRouter.post(
  '/reconcile',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: reconcileBalanceBodySchema }),
  reconcilePeriodBalance
);
transactionRouter.post(
  '/split',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: splitTransactionBodySchema }),
  splitTransaction
);
transactionRouter.patch(
  '/:id',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema, body: updateTransactionBodySchema }),
  updateTransaction
);
transactionRouter.delete(
  '/:id',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema }),
  deleteTransaction
);

transactionRouter.get(
  '/anomalies',
  validate({ params: transactionPeriodParamsSchema }),
  getPeriodAnomalies
);
transactionRouter.patch(
  '/:id/dismiss-anomaly',
  validate({ params: transactionItemParamsSchema }),
  dismissTransactionAnomaly
);
transactionRouter.post(
  '/:id/reimburse',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema, body: reimburseTransactionBodySchema }),
  reimburseTransaction
);

export { transactionRouter };

```
