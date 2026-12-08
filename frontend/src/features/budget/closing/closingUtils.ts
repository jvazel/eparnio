import type { CloseEnvelopeAction } from '../../../services/period.service';
import type { EnvelopeItem } from '../../../types/budget.types';

export interface EnvelopeDecisionState {
  action: CloseEnvelopeAction;
  goalId: string;
}

export interface NextMonthRowState {
  include: boolean;
  amountInput: string;
}

export interface VariableEnvelopeStatus {
  envelope: EnvelopeItem;
  available: number;
  remaining: number;
  isKept: boolean;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function isNextMonthCandidate(
  item: EnvelopeItem,
  nextYear: number,
  nextMonth: number
): boolean {
  if (item.pillar === 'variable_envelope') {
    return true;
  }
  if (!item.isRecurring) {
    return false;
  }
  const freq = item.recurrenceFrequency ?? 'monthly';
  if (freq !== 'monthly') {
    return false;
  }
  if (typeof item.recurrenceRemainingCount === 'number' && item.recurrenceRemainingCount <= 1) {
    return false;
  }
  if (item.recurrenceEndDate) {
    const sourceDate = new Date(item.date);
    const daysInNext = new Date(Date.UTC(nextYear, nextMonth, 0)).getUTCDate();
    const day = Math.min(sourceDate.getUTCDate(), daysInNext);
    const targetMs = Date.UTC(nextYear, nextMonth - 1, day, 12, 0, 0, 0);
    const end = new Date(item.recurrenceEndDate);
    const endOfDayUtc = Date.UTC(
      end.getUTCFullYear(),
      end.getUTCMonth(),
      end.getUTCDate(),
      23,
      59,
      59,
      999
    );
    if (targetMs > endOfDayUtc) {
      return false;
    }
  }
  return true;
}
