import { apiClient } from './api';
import type {
  PayeeAmountCondition,
  PayeeMatchType,
  PayeeRule,
  PayeeRuleTransactionType
} from '../utils/applyPayeeRules';

export async function fetchPayeeRules(budgetId: string): Promise<PayeeRule[]> {
  const { data } = await apiClient.get<{ status: string; rules: PayeeRule[] }>(
    `/budgets/${budgetId}/payee-rules`
  );
  return data.rules;
}

export async function createPayeeRule(
  budgetId: string,
  payload: {
    pattern?: string;
    matchType?: PayeeMatchType;
    transactionType?: PayeeRuleTransactionType;
    amountCondition?: PayeeAmountCondition;
    amountMin?: number;
    amountMax?: number;
    targetEnvelopeName?: string;
    renameLabel?: string;
    addTags?: string[];
    autoExcludeFromImport?: boolean;
    isActive?: boolean;
  }
): Promise<PayeeRule> {
  const { data } = await apiClient.post<{ status: string; rule: PayeeRule }>(
    `/budgets/${budgetId}/payee-rules`,
    payload
  );
  return data.rule;
}

export async function updatePayeeRule(
  budgetId: string,
  ruleId: string,
  payload: {
    pattern?: string;
    matchType?: PayeeMatchType;
    transactionType?: PayeeRuleTransactionType;
    amountCondition?: PayeeAmountCondition;
    amountMin?: number | null;
    amountMax?: number | null;
    targetEnvelopeName?: string | null;
    renameLabel?: string | null;
    addTags?: string[];
    autoExcludeFromImport?: boolean;
    isActive?: boolean;
  }
): Promise<PayeeRule> {
  const { data } = await apiClient.patch<{ status: string; rule: PayeeRule }>(
    `/budgets/${budgetId}/payee-rules/${ruleId}`,
    payload
  );
  return data.rule;
}

export async function deletePayeeRule(budgetId: string, ruleId: string): Promise<void> {
  await apiClient.delete(`/budgets/${budgetId}/payee-rules/${ruleId}`);
}

export async function reorderPayeeRules(
  budgetId: string,
  orderedIds: string[]
): Promise<PayeeRule[]> {
  const { data } = await apiClient.patch<{ status: string; rules: PayeeRule[] }>(
    `/budgets/${budgetId}/payee-rules/reorder`,
    { orderedIds }
  );
  return data.rules;
}

export interface ServerCategorySuggestion {
  envelopeId: string;
  envelopeName: string;
  confidence: number;
  source: 'payee_rule' | 'naive_bayes';
  reason: string;
}

export interface PayeeRuleSuggestion {
  pattern: string;
  targetEnvelopeName: string;
  targetEnvelopeId?: string;
  occurrences: number;
  reason: string;
}

export async function suggestCategoryServer(
  budgetId: string,
  payload: { label: string; amount?: number; date?: string }
): Promise<ServerCategorySuggestion | null> {
  const { data } = await apiClient.post<{
    status: string;
    suggestion: ServerCategorySuggestion | null;
  }>(`/budgets/${budgetId}/categorize-suggest`, payload);
  return data.suggestion;
}

export async function fetchPayeeRuleSuggestions(
  budgetId: string
): Promise<PayeeRuleSuggestion[]> {
  const { data } = await apiClient.get<{
    status: string;
    suggestions: PayeeRuleSuggestion[];
  }>(`/budgets/${budgetId}/payee-rules/suggestions`);
  return data.suggestions;
}
