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
