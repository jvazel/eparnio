import { EnvelopesList } from '../budget/EnvelopesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface EnvelopesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onReorder?: (orderedIds: string[]) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function EnvelopesTab(props: EnvelopesTabProps) {
  return <EnvelopesList {...props} />;
}
