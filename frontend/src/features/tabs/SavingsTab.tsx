import { SavingsGoalsList } from '../savings/SavingsGoalsList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type {
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';

export interface SavingsTabProps {
  goals: SavingsGoalItem[];
  savingsEnvelopes: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  members: BudgetMember[];
  currentUserId: string;
  isSharedBudget: boolean;
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, envelope: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal: (goal: SavingsGoalItem) => void;
  onEditWithdrawal: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal: (goalId: string, withdrawalId: string) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function SavingsTab(props: SavingsTabProps) {
  return <SavingsGoalsList {...props} />;
}
