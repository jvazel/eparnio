export type MicroCoachKey =
  | 'first_overspend'
  | 'first_unallocated_income'
  | 'fab_long_press'
  | 'keypad_calculator'
  | 'reimbursement_hint'
  | 'split_expense_hint'
  | 'fixed_charge_check'
  | 'shared_budget_split'
  | 'month_closing_hint'
  | 'envelope_rollover_hint'
  | 'envelope_to_savings_hint'
  | 'subscriptions_hint'
  | 'goal_asset_link_hint'
  | 'privacy_mode_hint'
  | 'command_palette_hint'
  | 'detailed_mode_hint'
  | 'period_swipe_hint'
  | 'offline_mode_hint';

export interface MicroCoachDefinition {
  key: MicroCoachKey;
  /** Plus le nombre est petit, plus le micro-coach est prioritaire si plusieurs sont éligibles. */
  priority: number;
  messageKey: string;
  actionLabelKey?: string;
}

export const MICRO_COACH_REGISTRY: Record<MicroCoachKey, MicroCoachDefinition> = {
  offline_mode_hint: {
    key: 'offline_mode_hint',
    priority: 10,
    messageKey: 'tips.offline_mode_hint'
  },
  first_overspend: {
    key: 'first_overspend',
    priority: 20,
    messageKey: 'tips.first_overspend',
    actionLabelKey: 'actions.cover'
  },
  first_unallocated_income: {
    key: 'first_unallocated_income',
    priority: 30,
    messageKey: 'tips.first_unallocated_income',
    actionLabelKey: 'actions.allocate'
  },
  month_closing_hint: {
    key: 'month_closing_hint',
    priority: 40,
    messageKey: 'tips.month_closing_hint',
    actionLabelKey: 'actions.discover'
  },
  fab_long_press: {
    key: 'fab_long_press',
    priority: 50,
    messageKey: 'tips.fab_long_press'
  },
  fixed_charge_check: {
    key: 'fixed_charge_check',
    priority: 60,
    messageKey: 'tips.fixed_charge_check'
  },
  keypad_calculator: {
    key: 'keypad_calculator',
    priority: 70,
    messageKey: 'tips.keypad_calculator'
  },
  reimbursement_hint: {
    key: 'reimbursement_hint',
    priority: 75,
    messageKey: 'tips.reimbursement_hint'
  },
  split_expense_hint: {
    key: 'split_expense_hint',
    priority: 80,
    messageKey: 'tips.split_expense_hint'
  },
  shared_budget_split: {
    key: 'shared_budget_split',
    priority: 90,
    messageKey: 'tips.shared_budget_split',
    actionLabelKey: 'actions.viewProrata'
  },
  envelope_to_savings_hint: {
    key: 'envelope_to_savings_hint',
    priority: 100,
    messageKey: 'tips.envelope_to_savings_hint',
    actionLabelKey: 'actions.transfer'
  },
  envelope_rollover_hint: {
    key: 'envelope_rollover_hint',
    priority: 110,
    messageKey: 'tips.envelope_rollover_hint'
  },
  subscriptions_hint: {
    key: 'subscriptions_hint',
    priority: 120,
    messageKey: 'tips.subscriptions_hint'
  },
  goal_asset_link_hint: {
    key: 'goal_asset_link_hint',
    priority: 130,
    messageKey: 'tips.goal_asset_link_hint'
  },
  period_swipe_hint: {
    key: 'period_swipe_hint',
    priority: 140,
    messageKey: 'tips.period_swipe_hint'
  },
  command_palette_hint: {
    key: 'command_palette_hint',
    priority: 150,
    messageKey: 'tips.command_palette_hint'
  },
  detailed_mode_hint: {
    key: 'detailed_mode_hint',
    priority: 160,
    messageKey: 'tips.detailed_mode_hint'
  },
  privacy_mode_hint: {
    key: 'privacy_mode_hint',
    priority: 170,
    messageKey: 'tips.privacy_mode_hint'
  }
};

export const ALL_MICRO_COACH_KEYS = Object.keys(MICRO_COACH_REGISTRY) as MicroCoachKey[];
