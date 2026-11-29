import { IncomeList } from '../budget/IncomeList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface RevenuesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddIncome: () => void;
  onEditIncome: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteIncome: (item: EnvelopeItem) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function RevenuesTab(props: RevenuesTabProps) {
  return <IncomeList {...props} />;
}
