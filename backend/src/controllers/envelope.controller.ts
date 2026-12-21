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
