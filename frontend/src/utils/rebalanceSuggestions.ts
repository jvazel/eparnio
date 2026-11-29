import type { EnvelopeItem } from '../types/budget.types';
import { roundCurrency } from './currency';

export interface RebalanceCandidate {
  envelope: EnvelopeItem;
  available: number;
  isBuffer: boolean;
}

export interface RebalanceTransferStep {
  envelope: EnvelopeItem;
  amount: number;
  remainingAfter: number;
}

export interface RebalancePlan {
  deficit: number;
  totalAvailable: number;
  canFullyCover: boolean;
  coveredAmount: number;
  recommendedSteps: RebalanceTransferStep[];
  candidates: RebalanceCandidate[];
}

const BUFFER_KEYWORDS = ['imprevu', 'divers', 'tampon', 'securite', 'marge', 'libre'];

function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function isBufferEnvelopeName(name: string): boolean {
  const normalized = normalizeName(name);
  return BUFFER_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

/**
 * Calcule le plan recommandé de rééquilibrage (« Roll with the Punches »)
 * pour combler le dépassement d'une enveloppe cible depuis les enveloppes excédentaires.
 */
export function computeRebalancePlan(
  targetEnvelope: EnvelopeItem,
  allEnvelopes: EnvelopeItem[]
): RebalancePlan {
  const targetAvailable = roundCurrency(
    targetEnvelope.allocatedAmount + (targetEnvelope.rolloverAmount ?? 0)
  );
  const deficit = roundCurrency(Math.max(0, targetEnvelope.spentOrPaidAmount - targetAvailable));

  const candidates: RebalanceCandidate[] = allEnvelopes
    .filter((env) => {
      if (env.id === targetEnvelope.id || env.pillar !== 'variable_envelope') return false;
      const envAvailable = roundCurrency(
        env.allocatedAmount + (env.rolloverAmount ?? 0) - env.spentOrPaidAmount
      );
      return envAvailable > 0;
    })
    .map((envelope) => ({
      envelope,
      available: roundCurrency(
        envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
      ),
      isBuffer: isBufferEnvelopeName(envelope.name)
    }))
    .sort((a, b) => {
      if (a.isBuffer !== b.isBuffer) {
        return a.isBuffer ? -1 : 1;
      }
      return b.available - a.available;
    });

  const totalAvailable = roundCurrency(
    candidates.reduce((sum, item) => sum + item.available, 0)
  );

  if (deficit <= 0 || candidates.length === 0) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: deficit === 0,
      coveredAmount: 0,
      recommendedSteps: [],
      candidates
    };
  }

  // 1. Priorité absolue : une enveloppe tampon capable de couvrir 100 % du déficit
  const fullBuffer = candidates.find((c) => c.isBuffer && c.available >= deficit);
  if (fullBuffer) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: true,
      coveredAmount: deficit,
      recommendedSteps: [
        {
          envelope: fullBuffer.envelope,
          amount: deficit,
          remainingAfter: roundCurrency(fullBuffer.available - deficit)
        }
      ],
      candidates
    };
  }

  // 2. Sinon : une seule enveloppe capable de couvrir 100 % du déficit (plus gros excédent)
  const fullSingle = candidates.find((c) => c.available >= deficit);
  if (fullSingle) {
    return {
      deficit,
      totalAvailable,
      canFullyCover: true,
      coveredAmount: deficit,
      recommendedSteps: [
        {
          envelope: fullSingle.envelope,
          amount: deficit,
          remainingAfter: roundCurrency(fullSingle.available - deficit)
        }
      ],
      candidates
    };
  }

  // 3. Sinon : plan combiné multi-enveloppes (tampons d'abord, puis plus gros excédents)
  const steps: RebalanceTransferStep[] = [];
  let remainingDeficit = deficit;

  for (const candidate of candidates) {
    if (remainingDeficit <= 0) break;
    const take = roundCurrency(Math.min(candidate.available, remainingDeficit));
    if (take <= 0) continue;
    steps.push({
      envelope: candidate.envelope,
      amount: take,
      remainingAfter: roundCurrency(candidate.available - take)
    });
    remainingDeficit = roundCurrency(remainingDeficit - take);
  }

  const coveredAmount = roundCurrency(deficit - remainingDeficit);

  return {
    deficit,
    totalAvailable,
    canFullyCover: remainingDeficit <= 0.001,
    coveredAmount,
    recommendedSteps: steps,
    candidates
  };
}
