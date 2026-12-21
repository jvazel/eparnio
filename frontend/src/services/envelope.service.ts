import type {
  EnvelopeDeleteResponse,
  EnvelopeMutationResponse,
  EnvelopesListResponse,
  EnvelopesReorderResponse
} from '../types/api.types';
import type { PillarType, RecurrenceFrequency } from '../types/budget.types';
import { apiClient } from './api';

export interface CreateEnvelopePayload {
  pillar: PillarType;
  name: string;
  allocatedAmount: number;
  icon?: string;
  color?: string;
  date?: string;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: 'positive_only' | 'both';
  memberId?: string;
  linkedGoalId?: string;
}

export interface UpdateEnvelopePayload {
  name?: string;
  allocatedAmount?: number;
  icon?: string;
  color?: string;
  date?: string;
  isRecurring?: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string | null;
  recurrenceRemainingCount?: number | null;
  isPaid?: boolean;
  rolloverEnabled?: boolean;
  rolloverMode?: 'positive_only' | 'both';
  order?: number;
  memberId?: string | null;
  linkedGoalId?: string | null;
}

export async function listEnvelopes(
  periodId: string,
  pillar?: PillarType
): Promise<EnvelopesListResponse> {
  const { data } = await apiClient.get<EnvelopesListResponse>(`/periods/${periodId}/envelopes`, {
    params: pillar ? { pillar } : undefined
  });
  return data;
}

export async function createEnvelope(
  periodId: string,
  payload: CreateEnvelopePayload
): Promise<EnvelopeMutationResponse> {
  const { data } = await apiClient.post<EnvelopeMutationResponse>(
    `/periods/${periodId}/envelopes`,
    payload
  );
  return data;
}

export async function updateEnvelope(
  periodId: string,
  envelopeId: string,
  payload: UpdateEnvelopePayload
): Promise<EnvelopeMutationResponse> {
  const { data } = await apiClient.patch<EnvelopeMutationResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}`,
    payload
  );
  return data;
}

export async function reorderEnvelopes(
  periodId: string,
  orderedIds: string[]
): Promise<EnvelopesReorderResponse> {
  const { data } = await apiClient.patch<EnvelopesReorderResponse>(
    `/periods/${periodId}/envelopes/reorder`,
    { orderedIds }
  );
  return data;
}

export async function deleteEnvelope(
  periodId: string,
  envelopeId: string
): Promise<EnvelopeDeleteResponse> {
  const { data } = await apiClient.delete<EnvelopeDeleteResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}`
  );
  return data;
}

export interface BulkPaidEnvelopesResponse {
  status: 'ok';
  updatedCount: number;
  envelopes: import('../types/budget.types').EnvelopeItem[];
  period: import('../types/budget.types').BudgetPeriod;
}

export async function bulkUpdateEnvelopesPaid(
  periodId: string,
  envelopeIds: string[],
  isPaid: boolean
): Promise<BulkPaidEnvelopesResponse> {
  const { data } = await apiClient.patch<BulkPaidEnvelopesResponse>(
    `/periods/${periodId}/envelopes/bulk-paid`,
    { envelopeIds, isPaid }
  );
  return data;
}

export interface TransferEnvelopeBudgetPayload {
  targetEnvelopeId: string;
  transfers: Array<{
    sourceEnvelopeId: string;
    amount: number;
  }>;
}

export interface TransferEnvelopeBudgetResponse {
  status: 'ok';
  targetEnvelope: import('../types/budget.types').EnvelopeItem;
  sourceEnvelopes: import('../types/budget.types').EnvelopeItem[];
  totalTransferred: number;
}

export async function transferEnvelopeBudget(
  periodId: string,
  payload: TransferEnvelopeBudgetPayload
): Promise<TransferEnvelopeBudgetResponse> {
  const { data } = await apiClient.post<TransferEnvelopeBudgetResponse>(
    `/periods/${periodId}/envelopes/transfer`,
    payload
  );
  return data;
}

export interface EnvelopePaceComparisonResponse {
  status: 'ok';
  hasComparison: boolean;
  dayOffset: number;
  isFullPeriod: boolean;
  currentSpent: number;
  previousSpent: number;
  delta: number;
}

export async function fetchEnvelopePaceComparison(
  periodId: string,
  envelopeId: string
): Promise<EnvelopePaceComparisonResponse> {
  const { data } = await apiClient.get<EnvelopePaceComparisonResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/pace-comparison`
  );
  return data;
}

export interface EnvelopeHistoryPoint {
  year: number;
  month: number;
  label: string;
  allocatedAmount: number;
  spentAmount: number;
  isCurrent: boolean;
}

export interface EnvelopeHistoryResponse {
  status: 'ok';
  months: 6 | 12;
  monthsWithData: number;
  averageSpent: number;
  minSpent: number;
  maxSpent: number;
  points: EnvelopeHistoryPoint[];
}

export async function fetchEnvelopeHistory(
  periodId: string,
  envelopeId: string,
  months: 6 | 12 = 6
): Promise<EnvelopeHistoryResponse> {
  const { data } = await apiClient.get<EnvelopeHistoryResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/history`,
    { params: { months } }
  );
  return data;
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

export interface EnvelopeRebalanceSuggestionResponse {
  status: 'ok';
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

export async function fetchEnvelopeRebalanceSuggestion(
  periodId: string,
  envelopeId: string
): Promise<EnvelopeRebalanceSuggestionResponse> {
  const { data } = await apiClient.get<EnvelopeRebalanceSuggestionResponse>(
    `/periods/${periodId}/envelopes/${envelopeId}/rebalance-suggestion`
  );
  return data;
}
