import { apiClient } from './api';

export interface BudgetActivityItem {
  id: string;
  budgetId: string;
  actorUserId: string;
  actorName: string;
  actionType: string;
  summary: string;
  createdAt: string;
}

export interface BudgetActivityResponse {
  status: 'ok';
  items: BudgetActivityItem[];
  hasMore: boolean;
  nextCursor: string | null;
}

export async function listBudgetActivity(
  budgetId: string,
  params?: { limit?: number; before?: string },
  signal?: AbortSignal
): Promise<BudgetActivityResponse> {
  const { data } = await apiClient.get<BudgetActivityResponse>(`/budgets/${budgetId}/activity`, {
    params,
    signal
  });
  return data;
}
