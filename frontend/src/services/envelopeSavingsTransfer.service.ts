import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../types/budget.types';
import { apiClient } from './api';

export type EnvelopeSavingsTransferDirection = 'envelope_to_savings' | 'savings_to_envelope';

export interface EnvelopeSavingsTransferPayload {
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string;
  goalId: string;
  amount: number;
  label?: string;
}

export interface EnvelopeSavingsTransferResponse {
  status: 'ok';
  transfer: {
    direction: EnvelopeSavingsTransferDirection;
    amount: number;
    envelope: EnvelopeItem;
    goal: SavingsGoalItem;
    period: BudgetPeriod;
  };
}

export async function transferEnvelopeSavings(
  periodId: string,
  payload: EnvelopeSavingsTransferPayload
): Promise<EnvelopeSavingsTransferResponse['transfer']> {
  const response = await apiClient.post<EnvelopeSavingsTransferResponse>(
    `/periods/${periodId}/transfers/envelope-savings`,
    payload
  );
  return response.data.transfer;
}
