import type { PillarType } from '../../../types/budget.types';

export type FormPillar = Extract<PillarType, 'income' | 'fixed_charge' | 'variable_envelope'>;

export interface PillarFormConfig {
  defaultIcon: string;
  defaultColor: string;
  headerIcons: readonly [string, string, string];
  emojis: readonly string[];
  createTitleKey: string;
  editTitleKey: string;
  namePlaceholderKey: string;
  recurringLabelKey: string;
  memberLabelKey: string;
  showScheduleCards: boolean;
}

export const PILLAR_FORM_CONFIG: Record<FormPillar, PillarFormConfig> = {
  income: {
    defaultIcon: '💵',
    defaultColor: '#16A34A',
    headerIcons: ['💵', '💰', '🏦'],
    emojis: ['💵', '💰', '🏦', '💼', '🎁', '📈', '🧾', '🤝'],
    createTitleKey: 'incomeCreateTitle',
    editTitleKey: 'incomeEditTitle',
    namePlaceholderKey: 'incomeNamePlaceholder',
    recurringLabelKey: 'incomeRecurringLabel',
    memberLabelKey: 'incomeMemberLabel',
    showScheduleCards: true
  },
  fixed_charge: {
    defaultIcon: '💡',
    defaultColor: '#4F46E5',
    headerIcons: ['🏠', '🚗', '📱'],
    emojis: ['🏠', '⚡', '💧', '📱', '🚗', '🍿', '🛡️', '💡', '🔥', '💳', '🎓', '🏋️'],
    createTitleKey: 'fixedChargeCreateTitle',
    editTitleKey: 'fixedChargeEditTitle',
    namePlaceholderKey: 'fixedChargeNamePlaceholder',
    recurringLabelKey: 'fixedChargeRecurringLabel',
    memberLabelKey: 'fixedChargeMemberLabel',
    showScheduleCards: true
  },
  variable_envelope: {
    defaultIcon: '🛒',
    defaultColor: '#16A34A',
    headerIcons: ['🛒', '🍽️', '🛍️'],
    emojis: ['🛒', '🍽️', '🛍️', '⛽', '🎉', '🐶', '💅', '🏥', '🎁', '☕', '🚌', '🖤'],
    createTitleKey: 'envelopeCreateTitle',
    editTitleKey: 'envelopeEditTitle',
    namePlaceholderKey: 'envelopeNamePlaceholder',
    recurringLabelKey: '',
    memberLabelKey: 'envelopeMemberLabel',
    showScheduleCards: false
  }
};

export interface CreationFormPreset {
  name: string;
  icon: string;
  color: string;
  isRecurring?: boolean;
}
