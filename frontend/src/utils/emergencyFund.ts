import type { AssetAccountDTO } from '../services/netWorth.service';
import type { SavingsGoalItem } from '../types/budget.types';

/**
 * Calcule le montant total du matelas d'urgence en combinant :
 * - le solde des comptes patrimoniaux de catégorie « cash » (liquidités uniquement),
 * - les objectifs d'épargne qui ne sont PAS déjà liés à un compte liquide (pour éviter le double comptage).
 */
export function computeEmergencyFundAmount(
  goals: Array<Pick<SavingsGoalItem, 'currentAmount' | 'assetAccountId'>>,
  accounts: Array<Pick<AssetAccountDTO, 'id' | 'category' | 'currentBalance'>> = []
): { totalAmount: number; liquidAssetsTotal: number } {
  const cashAccounts = accounts.filter((account) => account.category === 'cash');
  const cashAccountIds = new Set(cashAccounts.map((account) => account.id));

  const liquidAssetsTotal = cashAccounts.reduce(
    (sum, account) => sum + Math.max(0, account.currentBalance),
    0
  );

  const unlinkedGoalsTotal = goals.reduce((sum, goal) => {
    if (goal.assetAccountId && cashAccountIds.has(goal.assetAccountId)) {
      return sum;
    }
    return sum + Math.max(0, goal.currentAmount);
  }, 0);

  return {
    totalAmount: liquidAssetsTotal + unlinkedGoalsTotal,
    liquidAssetsTotal
  };
}
