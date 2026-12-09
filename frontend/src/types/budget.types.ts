export type CurrencyCode = 'EUR';
export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'fr' | 'en';
export type DefaultTabId = 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
export type BudgetViewMode = 'essential' | 'advanced';

export type DashboardWidgetId =
  | 'cash_flow'
  | 'daily_budget'
  | 'allocation_donut'
  | 'zero_based_banner'
  | 'serenity_score'
  | 'envelope_breakdown'
  | 'envelope_recalibration'
  | 'envelopes_at_risk'
  | 'pace_projection'
  | 'trends'
  | 'anomalies'
  | 'tags'
  | 'member_breakdown'
  | 'shared_activity'
  | 'weekly_digest'
  | 'habit_milestones'
  | 'checking_account'
  | 'reimbursements'
  | 'export_actions';

export type DashboardSubViewId = 'calendrier' | 'patrimoine';
export type BudgetSubViewId = 'aujourdhui' | 'synthese' | 'calendrier' | 'patrimoine';

export interface DashboardLayout {
  order?: DashboardWidgetId[];
  hidden?: DashboardWidgetId[];
  hiddenSubViews?: DashboardSubViewId[];
}

export interface UserPreferences {
  currency: CurrencyCode;
  budgetStartDay: number;
  theme: ThemeMode;
  defaultTab?: DefaultTabId;
  budgetViewMode?: BudgetViewMode;
  dashboardLayout?: DashboardLayout;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: LanguageCode;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarEmoji: string;
  recoveryKeyHint?: string;
  hasBiometrics?: boolean;
  hasCompletedOnboarding: boolean;
  preferences: UserPreferences;
  notificationPreferences?: {
    dailyReminderEnabled: boolean;
    dailyReminderHour: string;
    upcomingDueAlertEnabled: boolean;
    envelopeThresholdAlertEnabled: boolean;
    envelopeThresholdPercent?: 75 | 80 | 90;
    sharedActivityAlertEnabled?: boolean;
    weeklyDigestEnabled?: boolean;
    weeklyDigestDay?: number;
    weeklyDigestHour?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export type BudgetType = 'personal' | 'shared';
export type ContributionMode = 'equal_50_50' | 'income_prorata' | 'custom';
export type BudgetMemberRole = 'owner' | 'editor' | 'viewer';
export type AllocationTargetPreset = 'classic' | 'tight' | 'saver' | 'custom';

export interface AllocationTarget {
  preset: AllocationTargetPreset;
  fixedPct: number;
  variablePct: number;
  savingsPct: number;
}

export interface QuickTemplateItem {
  id: string;
  label: string;
  envelopeName: string;
  defaultAmount?: number;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
}

export interface BudgetMember {
  userId: string;
  role: BudgetMemberRole;
  color: string;
  declaredMonthlyIncome: number;
  joinedAt: string;
  displayName?: string;
  avatarEmoji?: string;
  email?: string;
}

export interface ContributionSplitMemberItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  declaredMonthlyIncome: number;
  sharePercentage: number;
  recommendedContribution: number;
}

export interface ContributionSplitResult {
  mode: ContributionMode;
  targetAmount: number;
  totalDeclaredIncome: number;
  members: ContributionSplitMemberItem[];
}

export interface BudgetSpace {
  id: string;
  name: string;
  type: BudgetType;
  ownerId: string;
  contributionMode: ContributionMode;
  members: BudgetMember[];
  inviteCode?: string;
  inviteExpiresAt?: string;
  budgetStartDay: number;
  allocationTarget?: AllocationTarget;
  quickTemplates?: QuickTemplateItem[];
  createdAt?: string;
  updatedAt?: string;
}

export type PillarType = 'income' | 'fixed_charge' | 'variable_envelope' | 'savings';

export interface BudgetPeriodSummary {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
  remainingToLive: number;
}

export interface BudgetPeriod {
  id: string;
  budgetId: string;
  year: number;
  month: number;
  label: string;
  startDate: string;
  endDate: string;
  closedAt?: string;
  summary: BudgetPeriodSummary;
  createdAt?: string;
  updatedAt?: string;
}

export type RolloverMode = 'positive_only' | 'both';
export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface EnvelopeItem {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  pillar: PillarType;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled?: boolean;
  rolloverMode?: RolloverMode;
  rolloverAmount?: number;
  previousEnvelopeId?: string;
  date: string;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: string;
  linkedGoalId?: string;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export type TransactionType = 'expense' | 'income' | 'transfer';

export type ReimbursementStatus = 'none' | 'expected' | 'partial' | 'reimbursed';

export interface TransactionItem {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  envelopeId: string;
  authorId: string;
  paidByUserId: string;
  type: TransactionType;
  amount: number;
  label: string;
  date: string;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursedAmount?: number;
  reimbursementFrom?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PendingReimbursementItem extends TransactionItem {
  remainingAmount: number;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
}

export interface SavingsWithdrawalItem {
  id: string;
  amount: number;
  label: string;
  date: string;
  memberId?: string;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  createdAt?: string;
}

export interface GoalProjection {
  averageMonthlyContribution3m: number;
  estimatedCompletionDate: string | null;
  monthsToTarget: number | null;
}

export interface SavingsGoalItem {
  id: string;
  budgetId: string;
  name: string;
  icon: string;
  color: string;
  targetAmount: number;
  initialAmount: number;
  currentAmount: number;
  deadline?: string;
  assetAccountId?: string;
  withdrawals?: SavingsWithdrawalItem[];
  projection?: GoalProjection;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface CashFlowAnalytics {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  spentVariables: number;
  plannedSavings: number;
  remainingToLive: number;
}

export interface DailyBudgetAnalytics {
  startDate: string;
  endDate: string;
  referenceDate: string;
  totalDays: number;
  daysRemaining: number;
  remainingToLive: number;
  dailyAmount: number;
}

export interface AllocationSliceItem {
  key: 'fixed' | 'variable' | 'savings';
  label: string;
  color: string;
  amount: number;
  percentage: number;
  incomeSharePercentage: number;
}

export interface AllocationAnalytics {
  totalOutflows: number;
  plannedIncome: number;
  items: AllocationSliceItem[];
}

export interface ZeroBasedAnalytics {
  plannedIncome: number;
  totalAllocated: number;
  remainingToAllocate: number;
  isBalanced: boolean;
}

export interface MemberBreakdownItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  incomeContributed: number;
  fixedChargesPaid: number;
  variableExpensesPaid: number;
  savingsContributed: number;
  expensesPaid: number;
  netBalance: number;
  incomeSharePercentage: number;
  expensesSharePercentage: number;
}

export type AgeOfMoneyStatus = 'learning' | 'tight' | 'growing' | 'target_reached';

export interface AgeOfMoneyAnalytics {
  ageDays: number | null;
  status: AgeOfMoneyStatus;
  sampleSize: number;
  minSamples: number;
  inflowsCount: number;
  deltaDays: number | null;
}

export interface EnvelopeComparisonItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentSpent: number;
  previousMonthSpent: number | null;
  average3mSpent: number | null;
  deltaVsPrevious: number | null;
  deltaVsAverage3m: number | null;
  percentVsAverage3m: number | null;
}

export type SerenityLevelKey = 'serein' | 'solide' | 'en_construction' | 'nouveau_depart';

export interface SerenityPillarItem {
  key: 'zero_based' | 'envelopes' | 'allocation' | 'savings' | 'runway';
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface SerenityTipItem {
  pillarKey: SerenityPillarItem['key'];
  message: string;
  potentialGain: number;
  actionTab?: 'envelopes' | 'savings' | 'expenses' | 'budget';
}

export interface SerenityHistoryPoint {
  periodId: string;
  month: number;
  year: number;
  label: string;
  score: number;
}

export interface SerenityScoreAnalytics {
  status: 'ready' | 'insufficient_data';
  score: number | null;
  level: SerenityLevelKey | null;
  levelLabel: string;
  levelDescription: string;
  deltaFromPreviousMonth: number | null;
  pillars: SerenityPillarItem[];
  tips: SerenityTipItem[];
  allocationComparison: {
    target: AllocationTarget;
    actual: {
      fixedPct: number;
      variablePct: number;
      savingsPct: number;
    };
  };
  history: SerenityHistoryPoint[];
}

export interface EnvelopeRecalibrationSuggestion {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  average3mSpent: number;
  suggestedAllocated: number;
  deltaAmount: number;
  deltaPercent: number;
  direction: 'underestimated' | 'overestimated';
  historyMonthsCount: number;
}

export interface PeriodAnalytics {
  periodId: string;
  budgetId: string;
  budgetType: BudgetType;
  cashFlow: CashFlowAnalytics;
  dailyBudget: DailyBudgetAnalytics;
  allocation: AllocationAnalytics;
  zeroBased: ZeroBasedAnalytics;
  memberBreakdown: MemberBreakdownItem[];
  serenityScore?: SerenityScoreAnalytics;
  recalibrationSuggestions?: EnvelopeRecalibrationSuggestion[];
  ageOfMoney?: AgeOfMoneyAnalytics;
  envelopeComparisons?: EnvelopeComparisonItem[];
}
