import type { EnvelopeItem } from '../types/budget.types';

export interface UpcomingFixedChargeInfo {
  envelope: EnvelopeItem;
  daysUntilDue: number;
}

/**
 * Sélectionne jusqu'à `limit` enveloppes variables pour la vue « Aujourd'hui » :
 * 1. Priorité aux enveloppes épinglées par l'utilisateur (correspondance par nom insensible à la casse).
 * 2. Complétion automatique avec les enveloppes les plus actives / proches du plafond,
 *    puis par budget alloué décroissant.
 */
export function selectTopDailyEnvelopes(
  variableEnvelopes: EnvelopeItem[],
  pinnedNames: string[] = [],
  limit = 3
): EnvelopeItem[] {
  if (variableEnvelopes.length === 0 || limit <= 0) {
    return [];
  }

  const normalizedPinned = pinnedNames
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

  const selected: EnvelopeItem[] = [];
  const selectedIds = new Set<string>();

  for (const pinned of normalizedPinned) {
    if (selected.length >= limit) break;
    const match = variableEnvelopes.find(
      (env) => !selectedIds.has(env.id) && env.name.trim().toLowerCase() === pinned
    );
    if (match) {
      selected.push(match);
      selectedIds.add(match.id);
    }
  }

  if (selected.length < limit) {
    const remaining = variableEnvelopes
      .filter((env) => !selectedIds.has(env.id))
      .sort((a, b) => {
        const availA = a.allocatedAmount + (a.rolloverAmount ?? 0);
        const availB = b.allocatedAmount + (b.rolloverAmount ?? 0);
        const ratioA = availA > 0 ? a.spentOrPaidAmount / availA : 0;
        const ratioB = availB > 0 ? b.spentOrPaidAmount / availB : 0;
        if (Math.abs(ratioB - ratioA) > 0.01) {
          return ratioB - ratioA;
        }
        return availB - availA;
      });

    for (const env of remaining) {
      if (selected.length >= limit) break;
      selected.push(env);
      selectedIds.add(env.id);
    }
  }

  return selected;
}

/**
 * Retourne la prochaine charge fixe non payée dont l'échéance tombe dans les `windowDays`
 * prochains jours (ou déjà en retard), sinon `null`.
 */
export function getNextUpcomingFixedCharge(
  fixedCharges: EnvelopeItem[],
  referenceDate: Date = new Date(),
  windowDays = 5
): UpcomingFixedChargeInfo | null {
  const startOfToday = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );

  let best: UpcomingFixedChargeInfo | null = null;

  for (const charge of fixedCharges) {
    if (charge.isPaid || !charge.date) continue;
    const parsed = new Date(charge.date);
    if (Number.isNaN(parsed.getTime())) continue;

    const dueUtc = Date.UTC(
      parsed.getUTCFullYear(),
      parsed.getUTCMonth(),
      parsed.getUTCDate()
    );
    const daysUntilDue = Math.round((dueUtc - startOfToday) / 86_400_000);

    if (daysUntilDue <= windowDays) {
      if (!best || daysUntilDue < best.daysUntilDue) {
        best = { envelope: charge, daysUntilDue };
      }
    }
  }

  return best;
}
