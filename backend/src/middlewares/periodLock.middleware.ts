import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { AppError } from './error.middleware';

/**
 * Empêche toute modification (création/édition/suppression d'enveloppes ou de transactions)
 * sur une période budgétaire déjà clôturée (`closedAt` défini).
 */
export async function requireOpenPeriod(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const periodId = req.params.periodId;
    if (typeof periodId !== 'string' || !mongoose.Types.ObjectId.isValid(periodId)) {
      return next();
    }

    const period = await BudgetPeriodModel.findById(periodId).select('closedAt').lean();
    if (period?.closedAt) {
      return next(
        new AppError(
          'Ce mois est clôturé (lecture seule). Rouvrez-le pour effectuer des modifications.',
          409,
          'PERIOD_CLOSED'
        )
      );
    }

    next();
  } catch (err) {
    next(err);
  }
}
