import type { TabId } from '../components/layout/BottomNav';
import type { EnvelopeItem } from '../types/budget.types';

export type NavBadgeSeverity = 'danger' | 'warning';
export type NavBadgesMap = Partial<Record<TabId, NavBadgeSeverity>>;

const NEAR_LIMIT_RATIO = 0.85;
const DUE_SOON_WINDOW_MS = 48 * 60 * 60 * 1000;

export interface ComputeNavBadgesParams {
  fixedCharges: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  now?: Date;
}

/**
 * Calcule les pastilles d'alerte discrètes de la BottomNav (0 appel réseau) :
 * - `enveloppes` : `'danger'` si au moins une enveloppe est dépassée, sinon `'warning'` si >= 85 %.
 * - `depenses` : `'warning'` si au moins une charge fixe non payée arrive à échéance dans <= 48 h (ou échue).
 */
export function computeNavBadges({
  fixedCharges,
  variableEnvelopes,
  now = new Date()
}: ComputeNavBadgesParams): NavBadgesMap {
  const badges: NavBadgesMap = {};

  let hasOverspentEnvelope = false;
  let hasNearLimitEnvelope = false;

  for (const env of variableEnvelopes) {
    if (env.allocatedAmount <= 0) continue;
    if (env.spentOrPaidAmount > env.allocatedAmount) {
      hasOverspentEnvelope = true;
      break;
    }
    if (env.spentOrPaidAmount / env.allocatedAmount >= NEAR_LIMIT_RATIO) {
      hasNearLimitEnvelope = true;
    }
  }

  if (hasOverspentEnvelope) {
    badges.enveloppes = 'danger';
  } else if (hasNearLimitEnvelope) {
    badges.enveloppes = 'warning';
  }

  const nowMs = now.getTime();
  const limitMs = nowMs + DUE_SOON_WINDOW_MS;

  const hasDueSoonFixedCharge = fixedCharges.some((charge) => {
    if (charge.isPaid || !charge.date) {
      return false;
    }
    const dueMs = new Date(charge.date).getTime();
    if (Number.isNaN(dueMs)) {
      return false;
    }
    return dueMs <= limitMs;
  });

  if (hasDueSoonFixedCharge) {
    badges.depenses = 'warning';
  }

  return badges;
}
