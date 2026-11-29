import type { QueryClient } from '@tanstack/react-query';

export type BudgetCacheScope = 'period' | 'goals' | 'budget';

const SCOPE_KEYS: Record<BudgetCacheScope, readonly string[]> = {
  period: [
    'period',
    'envelopes',
    'transactions',
    'analytics',
    'period-anomalies',
    'weekly-habit'
  ],
  goals: ['goals', 'period', 'analytics', 'net-worth'],
  budget: [
    'budgets',
    'period',
    'envelopes',
    'transactions',
    'goals',
    'analytics',
    'trends',
    'net-worth',
    'period-anomalies',
    'weekly-habit',
    'budget-activity'
  ]
};

/**
 * Centralise les invalidations TanStack Query par domaine métier
 * tout en préservant strictement les préfixes de clés existants.
 */
export async function invalidateBudgetCaches(
  queryClient: QueryClient,
  scope: BudgetCacheScope
): Promise<void> {
  const keys = SCOPE_KEYS[scope];
  await Promise.all(keys.map((key) => queryClient.invalidateQueries({ queryKey: [key] })));
}
