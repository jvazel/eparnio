import { AppError } from '../middlewares/error.middleware';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { roundCurrency } from './zeroBasedBudget.service';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface RebalanceCandidateInput {
  id: string;
  name: string;
  pillar: IEnvelope['pillar'];
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverAmount?: number;
  allocationCategory?: 'needs' | 'wants' | 'savings';
}

export interface RebalanceSuggestionItem {
  sourceEnvelopeId: string;
  sourceEnvelopeName: string;
  amount: number;
  safeSurplus: number;
  remainingAvailable: number;
  tier: 'safe' | 'watch';
  reasonKey: 'projected_surplus' | 'flexible_surplus' | 'tight_fallback';
  reason: string;
}

export interface RebalanceSuggestionResult {
  targetEnvelopeId: string;
  targetEnvelopeName: string;
  deficitAmount: number;
  coveredAmount: number;
  uncoveredAmount: number;
  isFullyCovered: boolean;
  elapsedDays: number;
  remainingDays: number;
  totalDays: number;
  suggestions: RebalanceSuggestionItem[];
}

interface ScoredCandidate {
  input: RebalanceCandidateInput;
  availableBudget: number;
  remaining: number;
  projectedSpend: number;
  safeSurplus: number;
  score: number;
  isFlexible: boolean;
}

/**
 * Calcule de manière pure et déterministe le meilleur plan de rééquilibrage
 * à delta nul pour combler une enveloppe déficitaire.
 *
 * Algorithme glouton en 2 passes :
 * - Passe 1 : prélèvement dans `safeSurplus` (excédent projeté en fin de cycle).
 * - Passe 2 : si le déficit n'est pas totalement couvert, fallback dans le reste
 *   disponible (`remaining - safeSurplus`), marqué `tier: 'watch'`.
 */
export function computeRebalanceSuggestion(params: {
  target: RebalanceCandidateInput;
  envelopes: RebalanceCandidateInput[];
  periodStart: Date;
  periodEnd: Date;
  now?: Date;
}): RebalanceSuggestionResult {
  const { target, envelopes, periodStart, periodEnd, now = new Date() } = params;

  const startMs = new Date(periodStart).getTime();
  const endMs = new Date(periodEnd).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / DAY_MS));
  const rawElapsed = Math.floor((now.getTime() - startMs) / DAY_MS) + 1;
  const elapsedDays = Math.max(1, Math.min(totalDays, rawElapsed));
  const remainingDays = Math.max(0, totalDays - elapsedDays);

  const targetBudget = roundCurrency(
    (target.allocatedAmount ?? 0) + (target.rolloverAmount ?? 0)
  );
  const targetSpent = roundCurrency(target.spentOrPaidAmount ?? 0);
  const deficitAmount = roundCurrency(Math.max(0, targetSpent - targetBudget));

  if (deficitAmount <= 0) {
    return {
      targetEnvelopeId: target.id,
      targetEnvelopeName: target.name,
      deficitAmount: 0,
      coveredAmount: 0,
      uncoveredAmount: 0,
      isFullyCovered: true,
      elapsedDays,
      remainingDays,
      totalDays,
      suggestions: []
    };
  }

  const scored: ScoredCandidate[] = [];

  for (const env of envelopes) {
    if (env.id === target.id) continue;
    // Par défaut on ne prélève que sur les enveloppes variables (jamais les fixes ni l'épargne)
    if (env.pillar !== 'variable_envelope') continue;

    const availableBudget = roundCurrency(
      (env.allocatedAmount ?? 0) + (env.rolloverAmount ?? 0)
    );
    const spent = roundCurrency(env.spentOrPaidAmount ?? 0);
    const remaining = roundCurrency(availableBudget - spent);

    if (remaining <= 0) continue;

    // En tout début de cycle (< 3 jours), on évite les pics de vélocité artificiels
    // en utilisant une projection linéaire basée sur la part du cycle écoulée.
    let projectedSpend: number;
    if (elapsedDays < 3) {
      projectedSpend = availableBudget * 0.85;
    } else if (remainingDays === 0) {
      projectedSpend = spent;
    } else {
      projectedSpend = spent + (spent / elapsedDays) * remainingDays;
    }

    const safeSurplus = roundCurrency(Math.max(0, availableBudget - projectedSpend));
    const clampedSafeSurplus = Math.min(remaining, safeSurplus);

    const isFlexible = env.allocationCategory !== 'needs';
    const surplusRatio = availableBudget > 0 ? clampedSafeSurplus / availableBudget : 0;
    const remainingRatio = availableBudget > 0 ? remaining / availableBudget : 0;

    // Score de priorité : bonus flexible + ratio d'excédent sûr + ratio de reste réel
    const score = (isFlexible ? 0.35 : 0) + surplusRatio * 0.45 + remainingRatio * 0.2;

    scored.push({
      input: env,
      availableBudget,
      remaining,
      projectedSpend: roundCurrency(projectedSpend),
      safeSurplus: clampedSafeSurplus,
      score,
      isFlexible
    });
  }

  // Tri décroissant par score de priorité (avec départage stable par marge sûre puis nom)
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.safeSurplus !== a.safeSurplus) return b.safeSurplus - a.safeSurplus;
    return a.input.name.localeCompare(b.input.name);
  });

  const suggestionMap = new Map<string, RebalanceSuggestionItem>();
  let remainingDeficit = deficitAmount;

  // Passe 1 : prélèvement dans safeSurplus uniquement (sans risque de débordement)
  for (const candidate of scored) {
    if (remainingDeficit <= 0) break;
    if (candidate.safeSurplus <= 0) continue;

    const take = roundCurrency(Math.min(remainingDeficit, candidate.safeSurplus));
    if (take <= 0) continue;

    const reasonKey = candidate.isFlexible ? 'flexible_surplus' : 'projected_surplus';
    const reason = candidate.isFlexible
      ? `Enveloppe flexible avec excédent projeté de ${candidate.safeSurplus.toFixed(2)} €`
      : `Excédent projeté de ${candidate.safeSurplus.toFixed(2)} € en fin de cycle`;

    suggestionMap.set(candidate.input.id, {
      sourceEnvelopeId: candidate.input.id,
      sourceEnvelopeName: candidate.input.name,
      amount: take,
      safeSurplus: candidate.safeSurplus,
      remainingAvailable: candidate.remaining,
      tier: 'safe',
      reasonKey,
      reason
    });

    remainingDeficit = roundCurrency(remainingDeficit - take);
  }

  // Passe 2 : fallback dans le reste réel (au-delà du safeSurplus) si nécessaire
  if (remainingDeficit > 0) {
    for (const candidate of scored) {
      if (remainingDeficit <= 0) break;
      const alreadyTaken = suggestionMap.get(candidate.input.id)?.amount ?? 0;
      const extraAvailable = roundCurrency(Math.max(0, candidate.remaining - alreadyTaken));
      if (extraAvailable <= 0) continue;

      const take = roundCurrency(Math.min(remainingDeficit, extraAvailable));
      if (take <= 0) continue;

      const existing = suggestionMap.get(candidate.input.id);
      if (existing) {
        existing.amount = roundCurrency(existing.amount + take);
        existing.tier = 'watch';
        existing.reasonKey = 'tight_fallback';
        existing.reason = `Inclut un prélèvement de précaution (reste serré en fin de cycle)`;
      } else {
        suggestionMap.set(candidate.input.id, {
          sourceEnvelopeId: candidate.input.id,
          sourceEnvelopeName: candidate.input.name,
          amount: take,
          safeSurplus: candidate.safeSurplus,
          remainingAvailable: candidate.remaining,
          tier: 'watch',
          reasonKey: 'tight_fallback',
          reason: `À surveiller : reste disponible de ${candidate.remaining.toFixed(2)} €`
        });
      }

      remainingDeficit = roundCurrency(remainingDeficit - take);
    }
  }

  const suggestions = Array.from(suggestionMap.values());
  const coveredAmount = roundCurrency(
    suggestions.reduce((sum, item) => sum + item.amount, 0)
  );
  const uncoveredAmount = roundCurrency(Math.max(0, deficitAmount - coveredAmount));

  return {
    targetEnvelopeId: target.id,
    targetEnvelopeName: target.name,
    deficitAmount,
    coveredAmount,
    uncoveredAmount,
    isFullyCovered: uncoveredAmount <= 0,
    elapsedDays,
    remainingDays,
    totalDays,
    suggestions
  };
}

export async function getRebalanceSuggestionForEnvelope(params: {
  periodId: string;
  envelopeId: string;
  userId?: string;
  now?: Date;
}): Promise<RebalanceSuggestionResult> {
  const { periodId, envelopeId, userId, now } = params;

  const period: IBudgetPeriod | null = await BudgetPeriodModel.findById(periodId);
  if (!period) {
    throw new AppError('Période introuvable', 404);
  }

  await assertBudgetAccess(period.budgetId.toString(), userId);

  const envelopes = await EnvelopeModel.find({ budgetPeriodId: period._id })
    .select('_id name pillar allocatedAmount spentOrPaidAmount rolloverAmount')
    .lean();

  const mapped: RebalanceCandidateInput[] = envelopes.map((env) => ({
    id: env._id.toString(),
    name: env.name,
    pillar: env.pillar,
    allocatedAmount: env.allocatedAmount ?? 0,
    spentOrPaidAmount: env.spentOrPaidAmount ?? 0,
    rolloverAmount: env.rolloverAmount ?? 0
  }));

  const target = mapped.find((env) => env.id === envelopeId);
  if (!target) {
    throw new AppError('Enveloppe introuvable', 404);
  }

  return computeRebalanceSuggestion({
    target,
    envelopes: mapped,
    periodStart: period.startDate,
    periodEnd: period.endDate,
    now
  });
}
