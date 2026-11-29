import { FixedChargesList } from '../budget/FixedChargesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface FixedChargesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  activeBalance: number;
  onAddFixedCharge: () => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onBulkTogglePaid: (envelopeIds: string[], isPaid: boolean) => Promise<void>;
  onReorder: (orderedIds: string[]) => void;
  onDeleteFixedCharge: (item: EnvelopeItem) => Promise<void> | void;
  onSyncRecurring: () => Promise<void>;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function FixedChargesTab(props: FixedChargesTabProps) {
  return <FixedChargesList {...props} />;
}
