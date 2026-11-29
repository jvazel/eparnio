import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { toBudgetPeriodResponse, type BudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { EnvelopeModel, toEnvelopeResponse, type EnvelopeResponse } from '../models/Envelope.model';
import { assertPeriodAccess } from './budgetAccess.service';
import { emitBudgetActivity } from './realtime.service';
import { recalculatePeriodSummary } from './remainingToLive.service';
import { roundCurrency } from './zeroBasedBudget.service';

export interface EnvelopeTransferItemInput {
  sourceEnvelopeId: string;
  amount: number;
}

export interface TransferEnvelopeBudgetInput {
  periodId: string;
  userId?: string;
  targetEnvelopeId: string;
  transfers: EnvelopeTransferItemInput[];
}

export interface TransferEnvelopeBudgetResult {
  targetEnvelope: EnvelopeResponse;
  sourceEnvelopes: EnvelopeResponse[];
  totalTransferred: number;
  periodSummary: BudgetPeriodResponse['summary'];
}

/**
 * Valide les règles métier pures d'un transfert de plafond entre enveloppes variables.
 */
export function validateTransferAmounts(
  targetEnvelopeId: string,
  transfers: EnvelopeTransferItemInput[]
): EnvelopeTransferItemInput[] {
  if (transfers.length === 0) {
    throw new AppError('Au moins une enveloppe source est requise pour le transfert', 400);
  }

  const seenSources = new Set<string>();
  const normalized: EnvelopeTransferItemInput[] = [];

  for (const item of transfers) {
    if (item.sourceEnvelopeId === targetEnvelopeId) {
      throw new AppError('L’enveloppe source et l’enveloppe cible doivent être différentes', 400);
    }
    if (seenSources.has(item.sourceEnvelopeId)) {
      throw new AppError('Chaque enveloppe source ne peut apparaître qu’une seule fois', 400);
    }
    const rounded = roundCurrency(item.amount);
    if (!Number.isFinite(rounded) || rounded <= 0) {
      throw new AppError('Le montant transféré doit être strictement positif', 400);
    }
    seenSources.add(item.sourceEnvelopeId);
    normalized.push({ sourceEnvelopeId: item.sourceEnvelopeId, amount: rounded });
  }

  return normalized;
}

/**
 * Transfère des plafonds budgétaires depuis une ou plusieurs enveloppes variables excédentaires
 * vers une enveloppe cible de la même période (delta net nul sur le Budget Base Zéro).
 */
export async function transferEnvelopeBudget(
  input: TransferEnvelopeBudgetInput
): Promise<TransferEnvelopeBudgetResult> {
  const { period, budget } = await assertPeriodAccess(input.periodId, input.userId, {
    requireWrite: true
  });

  const normalizedTransfers = validateTransferAmounts(input.targetEnvelopeId, input.transfers);

  const allIds = [
    new Types.ObjectId(input.targetEnvelopeId),
    ...normalizedTransfers.map((item) => new Types.ObjectId(item.sourceEnvelopeId))
  ];

  const envelopes = await EnvelopeModel.find({
    _id: { $in: allIds },
    budgetPeriodId: period._id
  });

  const byId = new Map(envelopes.map((env) => [env._id.toString(), env]));

  const target = byId.get(input.targetEnvelopeId);
  if (!target) {
    throw new AppError('Enveloppe cible introuvable dans cette période', 404);
  }
  if (target.pillar !== 'variable_envelope') {
    throw new AppError('Le rééquilibrage s’applique uniquement aux enveloppes variables', 400);
  }

  const sourceDocs = normalizedTransfers.map((item) => {
    const source = byId.get(item.sourceEnvelopeId);
    if (!source) {
      throw new AppError('Enveloppe source introuvable dans cette période', 404);
    }
    if (source.pillar !== 'variable_envelope') {
      throw new AppError('Les enveloppes sources doivent être des enveloppes variables', 400);
    }
    const available = roundCurrency(source.allocatedAmount - source.spentOrPaidAmount);
    if (item.amount > available + 0.001) {
      throw new AppError(
        `Excédent insuffisant sur l’enveloppe « ${source.name} » (disponible : ${available.toFixed(2)} €)`,
        400
      );
    }
    return { source, amount: item.amount };
  });

  let totalTransferred = 0;
  for (const { source, amount } of sourceDocs) {
    source.allocatedAmount = roundCurrency(Math.max(0, source.allocatedAmount - amount));
    totalTransferred = roundCurrency(totalTransferred + amount);
    await source.save();
  }

  target.allocatedAmount = roundCurrency(target.allocatedAmount + totalTransferred);
  await target.save();

  const updatedPeriod = await recalculatePeriodSummary(period._id);
  const periodResponse = toBudgetPeriodResponse(updatedPeriod);

  if (input.userId) {
    emitBudgetActivity({
      budgetId: budget._id.toString(),
      periodId: period._id.toString(),
      actorUserId: input.userId,
      actorName: 'Un membre',
      type: 'envelope.updated',
      summary: `Rééquilibrage : +${totalTransferred.toFixed(2)} € transférés vers ${target.name}`,
      invalidateKeys: ['envelopes', 'period', 'analytics']
    });
  }

  return {
    targetEnvelope: toEnvelopeResponse(target),
    sourceEnvelopes: sourceDocs.map(({ source }) => toEnvelopeResponse(source)),
    totalTransferred,
    periodSummary: periodResponse.summary
  };
}
