export type PredictionConfidence = 'low' | 'medium' | 'high';

export interface EnvelopeLandingPrediction {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  rolloverAmount: number;
  effectiveBudget: number;
  currentSpent: number;
  projectedSpent: number;
  projectedDelta: number;
  willOverrun: boolean;
  estimatedOverrunDate: string | null;
  confidence: PredictionConfidence;
}

export interface EndOfMonthLanding {
  daysElapsed: number;
  daysTotal: number;
  daysRemaining: number;
  unpaidFixedChargesRemaining: number;
  currentRemainingToLive: number;
  projectedRemainingToLive: number;
  atRiskEnvelopesCount: number;
  envelopes: EnvelopeLandingPrediction[];
}

export interface NextMonthCalibrationItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  suggestedAllocated: number;
  delta: number;
  monthsUsed: number;
  seasonalAdjusted: boolean;
  reasonCode: 'weighted_median' | 'seasonal_match' | 'insufficient_history';
  confidence: PredictionConfidence;
}

export interface IncomeRangePrediction {
  hasVariableIncome: boolean;
  monthsUsed: number;
  conservative: number;
  median: number;
  optimistic: number;
  plannedFixedCharges: number;
  coversFixedCharges: boolean;
  safetyMargin: number;
}

export interface HiddenRecurringCandidate {
  key: string;
  label: string;
  envelopeId: string | null;
  envelopeName: string | null;
  averageAmount: number;
  occurrences: number;
  monthsSpan: number;
  estimatedDayOfMonth: number;
  lastDate: string;
  pillar: 'fixed_charge' | 'variable_envelope';
}

export interface PeriodPredictionsResult {
  periodId: string;
  budgetId: string;
  hasEnoughHistory: boolean;
  completedMonthsCount: number;
  confidence: PredictionConfidence;
  landing: EndOfMonthLanding;
  nextMonthCalibration: NextMonthCalibrationItem[];
  incomeRange: IncomeRangePrediction;
  hiddenRecurring: HiddenRecurringCandidate[];
}

export interface PeriodPredictionsResponse {
  status: string;
  predictions: PeriodPredictionsResult;
}
