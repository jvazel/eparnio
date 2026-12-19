import type { ClosePeriodResponse, PeriodWithEnvelopesResponse } from '../types/api.types';
import type { PeriodPredictionsResponse } from '../types/prediction.types';
import { apiClient } from './api';

export type CloseEnvelopeAction = 'rollover_next_month' | 'transfer_to_goal' | 'reset_zero';

export interface CloseEnvelopeDecisionPayload {
  envelopeId: string;
  action: CloseEnvelopeAction;
  goalId?: string;
}

export interface CloseNextMonthAdjustmentPayload {
  sourceEnvelopeId: string;
  allocatedAmount: number;
  include?: boolean;
}

export interface ClosePeriodPayload {
  envelopeDecisions?: CloseEnvelopeDecisionPayload[];
  nextMonthAdjustments?: CloseNextMonthAdjustmentPayload[];
}

export async function getCurrentPeriod(budgetId: string): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.get<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/current`
  );
  return data;
}

export async function getPeriodByMonth(
  budgetId: string,
  year: number,
  month: number
): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.get<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/by-month`,
    {
      params: { year, month }
    }
  );
  return data;
}

export async function triggerPeriodRollover(
  budgetId: string,
  periodId: string
): Promise<PeriodWithEnvelopesResponse> {
  const { data } = await apiClient.post<PeriodWithEnvelopesResponse>(
    `/budgets/${budgetId}/periods/${periodId}/rollover`
  );
  return data;
}

export async function closePeriod(
  budgetId: string,
  periodId: string,
  payload: ClosePeriodPayload
): Promise<ClosePeriodResponse> {
  const { data } = await apiClient.post<ClosePeriodResponse>(
    `/budgets/${budgetId}/periods/${periodId}/close`,
    payload
  );
  return data;
}

export async function reopenPeriod(
  budgetId: string,
  periodId: string
): Promise<{ status: string; period: PeriodWithEnvelopesResponse['period'] }> {
  const { data } = await apiClient.post<{
    status: string;
    period: PeriodWithEnvelopesResponse['period'];
  }>(`/budgets/${budgetId}/periods/${periodId}/reopen`);
  return data;
}

export async function getPeriodPredictions(
  budgetId: string,
  periodId: string
): Promise<PeriodPredictionsResponse> {
  const { data } = await apiClient.get<PeriodPredictionsResponse>(
    `/budgets/${budgetId}/periods/${periodId}/predictions`
  );
  return data;
}

export interface BootstrapCustomEnvelopePayload {
  name: string;
  amount: number;
  icon?: string;
  color?: string;
}

export interface BootstrapSavingsGoalPayload {
  name: string;
  icon?: string;
  color?: string;
}

export interface BootstrapCurrentPeriodPayload {
  monthlyIncome: number;
  fixedAmount: number;
  groceriesAmount: number;
  leisureAmount: number;
  savingsAmount: number;
  locale?: 'fr' | 'en';
  groceriesName?: string;
  leisureName?: string;
  customEnvelopes?: BootstrapCustomEnvelopePayload[];
  savingsGoal?: BootstrapSavingsGoalPayload;
}

export interface BootstrapCurrentPeriodResponse extends PeriodWithEnvelopesResponse {
  bootstrapped: boolean;
}

export async function bootstrapCurrentPeriod(
  budgetId: string,
  payload: BootstrapCurrentPeriodPayload
): Promise<BootstrapCurrentPeriodResponse> {
  const { data } = await apiClient.post<BootstrapCurrentPeriodResponse>(
    `/budgets/${budgetId}/periods/current/bootstrap`,
    payload
  );
  return data;
}

export async function syncRecurringFromPrevious(
  budgetId: string,
  periodId: string
): Promise<{ status: string; addedCount: number }> {
  const { data } = await apiClient.post<{ status: string; addedCount: number }>(
    `/budgets/${budgetId}/periods/${periodId}/sync-recurring`
  );
  return data;
}
