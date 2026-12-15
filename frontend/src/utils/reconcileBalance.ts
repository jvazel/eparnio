const STORAGE_PREFIX = 'eparnio_reconcile_v1_';

export interface ReconcileUnpaidItem {
  id: string;
  name: string;
  icon?: string;
  pillar: 'income' | 'fixed_charge';
  amount: number;
  date?: string | null;
}

export interface ReconcileTransactionItem {
  id: string;
  label: string;
  amount: number;
  date?: string | null;
  envelopeName?: string;
  envelopeIcon?: string;
  type?: string;
}

export interface ReconciliationMatchItem {
  id: string;
  label: string;
  icon?: string;
  amount: number;
  pillar?: 'income' | 'fixed_charge';
  date?: string | null;
  envelopeName?: string;
}

export interface ReconciliationMatch {
  kind: 'unpaid_income' | 'unpaid_fixed_charge' | 'recent_transaction' | 'unpaid_pair';
  items: ReconciliationMatchItem[];
  totalAmount: number;
  exact: boolean;
}

export interface ReconciliationState {
  openingBalance: number;
  lastReconciledAt: string | null;
}

export function roundReconcileCurrency(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Calcule l'écart entre le solde réel affiché par la banque et le solde estimé Eparnio
 * (augmenté de l'éventuel solde de départ du mois).
 * - gap === 0 : comptes alignés
 * - gap < 0   : moins d'argent en banque que prévu (charge fixe non pointée ou dépense oubliée)
 * - gap > 0   : plus d'argent en banque que prévu (revenu non pointé, paiement carte pas encore débité, ou doublon)
 */
export function computeReconciliationGap(
  actualBankBalance: number,
  estimatedBankBalance: number,
  openingBalance = 0
): number {
  return roundReconcileCurrency(actualBankBalance - (openingBalance + estimatedBankBalance));
}

function amountsMatch(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.005;
}

/**
 * Recherche des pistes exactes expliquant l'écart de rapprochement parmi :
 * - les charges fixes / revenus non pointés (1 élément ou combinaison de 2 éléments),
 * - les transactions récentes (doublon ou débit carte en attente).
 */
export function findReconciliationMatches(
  gap: number,
  unpaidItems: ReconcileUnpaidItem[],
  recentTransactions: ReconcileTransactionItem[] = []
): ReconciliationMatch[] {
  const roundedGap = roundReconcileCurrency(gap);
  if (roundedGap === 0) return [];

  const absGap = Math.abs(roundedGap);
  const matches: ReconciliationMatch[] = [];

  if (roundedGap < 0) {
    const unpaidFixed = unpaidItems.filter((item) => item.pillar === 'fixed_charge' && item.amount > 0);

    // 1. Correspondance exacte sur une charge fixe non pointée
    for (const item of unpaidFixed) {
      if (amountsMatch(item.amount, absGap)) {
        matches.push({
          kind: 'unpaid_fixed_charge',
          items: [
            {
              id: item.id,
              label: item.name,
              icon: item.icon,
              amount: item.amount,
              pillar: 'fixed_charge',
              date: item.date
            }
          ],
          totalAmount: item.amount,
          exact: true
        });
      }
    }

    // 2. Combinaison de 2 charges fixes non pointées (max 2 suggestions)
    let pairCount = 0;
    for (let i = 0; i < unpaidFixed.length && pairCount < 2; i += 1) {
      for (let j = i + 1; j < unpaidFixed.length && pairCount < 2; j += 1) {
        const sum = roundReconcileCurrency(unpaidFixed[i].amount + unpaidFixed[j].amount);
        if (amountsMatch(sum, absGap)) {
          matches.push({
            kind: 'unpaid_pair',
            items: [
              {
                id: unpaidFixed[i].id,
                label: unpaidFixed[i].name,
                icon: unpaidFixed[i].icon,
                amount: unpaidFixed[i].amount,
                pillar: 'fixed_charge',
                date: unpaidFixed[i].date
              },
              {
                id: unpaidFixed[j].id,
                label: unpaidFixed[j].name,
                icon: unpaidFixed[j].icon,
                amount: unpaidFixed[j].amount,
                pillar: 'fixed_charge',
                date: unpaidFixed[j].date
              }
            ],
            totalAmount: sum,
            exact: true
          });
          pairCount += 1;
        }
      }
    }
  } else {
    const unpaidIncomes = unpaidItems.filter((item) => item.pillar === 'income' && item.amount > 0);

    // 1. Correspondance exacte sur un revenu non pointé
    for (const item of unpaidIncomes) {
      if (amountsMatch(item.amount, absGap)) {
        matches.push({
          kind: 'unpaid_income',
          items: [
            {
              id: item.id,
              label: item.name,
              icon: item.icon,
              amount: item.amount,
              pillar: 'income',
              date: item.date
            }
          ],
          totalAmount: item.amount,
          exact: true
        });
      }
    }

    // 2. Dépense récente du même montant (paiement carte pas encore débité ou doublon)
    let txCount = 0;
    for (const tx of recentTransactions) {
      if (txCount >= 3) break;
      if (tx.type === 'income') continue;
      if (amountsMatch(tx.amount, absGap)) {
        matches.push({
          kind: 'recent_transaction',
          items: [
            {
              id: tx.id,
              label: tx.label,
              icon: tx.envelopeIcon,
              amount: tx.amount,
              date: tx.date,
              envelopeName: tx.envelopeName
            }
          ],
          totalAmount: tx.amount,
          exact: true
        });
        txCount += 1;
      }
    }

    // 3. Combinaison de 2 revenus non pointés
    let pairCount = 0;
    for (let i = 0; i < unpaidIncomes.length && pairCount < 2; i += 1) {
      for (let j = i + 1; j < unpaidIncomes.length && pairCount < 2; j += 1) {
        const sum = roundReconcileCurrency(unpaidIncomes[i].amount + unpaidIncomes[j].amount);
        if (amountsMatch(sum, absGap)) {
          matches.push({
            kind: 'unpaid_pair',
            items: [
              {
                id: unpaidIncomes[i].id,
                label: unpaidIncomes[i].name,
                icon: unpaidIncomes[i].icon,
                amount: unpaidIncomes[i].amount,
                pillar: 'income',
                date: unpaidIncomes[i].date
              },
              {
                id: unpaidIncomes[j].id,
                label: unpaidIncomes[j].name,
                icon: unpaidIncomes[j].icon,
                amount: unpaidIncomes[j].amount,
                pillar: 'income',
                date: unpaidIncomes[j].date
              }
            ],
            totalAmount: sum,
            exact: true
          });
          pairCount += 1;
        }
      }
    }
  }

  return matches;
}

export function loadReconciliationState(periodId: string): ReconciliationState {
  if (!periodId || typeof window === 'undefined') {
    return { openingBalance: 0, lastReconciledAt: null };
  }
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${periodId}`);
    if (!raw) return { openingBalance: 0, lastReconciledAt: null };
    const parsed = JSON.parse(raw) as Partial<ReconciliationState>;
    const openingBalance =
      typeof parsed.openingBalance === 'number' && Number.isFinite(parsed.openingBalance)
        ? roundReconcileCurrency(parsed.openingBalance)
        : 0;
    const lastReconciledAt =
      typeof parsed.lastReconciledAt === 'string' && parsed.lastReconciledAt.length > 0
        ? parsed.lastReconciledAt
        : null;
    return { openingBalance, lastReconciledAt };
  } catch {
    return { openingBalance: 0, lastReconciledAt: null };
  }
}

export function saveReconciliationState(
  periodId: string,
  patch: Partial<ReconciliationState>
): ReconciliationState {
  const current = loadReconciliationState(periodId);
  const next: ReconciliationState = {
    openingBalance:
      patch.openingBalance !== undefined
        ? roundReconcileCurrency(patch.openingBalance)
        : current.openingBalance,
    lastReconciledAt:
      patch.lastReconciledAt !== undefined ? patch.lastReconciledAt : current.lastReconciledAt
  };
  if (periodId && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${periodId}`, JSON.stringify(next));
    } catch {
      // Ignore quota / private browsing errors
    }
  }
  return next;
}

export function isRecentlyReconciled(
  lastReconciledAt: string | null,
  now: Date = new Date()
): boolean {
  if (!lastReconciledAt) return false;
  const date = new Date(lastReconciledAt);
  if (Number.isNaN(date.getTime())) return false;
  const diffMs = now.getTime() - date.getTime();
  return diffMs >= 0 && diffMs <= 7 * 24 * 60 * 60 * 1000;
}
