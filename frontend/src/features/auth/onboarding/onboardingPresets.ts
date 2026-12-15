export const PAYDAY_PRESETS = [1, 25, 27, 28];

export interface CustomOnboardingEnvelope {
  id: string;
  name: string;
  amount: number;
  icon: string;
  color: string;
}

export const CUSTOM_ENVELOPE_PALETTE = [
  { icon: '🚌', color: '#06B6D4' },
  { icon: '💊', color: '#EC4899' },
  { icon: '👕', color: '#6366F1' },
  { icon: '🐾', color: '#14B8A6' }
] as const;

export const SAVINGS_GOAL_PRESETS = [
  { id: 'emergency', labelKey: 'onboardingGoalEmergency', icon: '🐷', color: '#10B981' },
  { id: 'vacation', labelKey: 'onboardingGoalVacation', icon: '✈️', color: '#0EA5E9' },
  { id: 'project', labelKey: 'onboardingGoalProject', icon: '🎯', color: '#8B5CF6' },
  { id: 'home', labelKey: 'onboardingGoalHome', icon: '🏡', color: '#F59E0B' }
] as const;

export type SavingsGoalPresetId = (typeof SAVINGS_GOAL_PRESETS)[number]['id'];

export type StarterProfileId = 'solo' | 'couple' | 'student' | 'family';

export interface StarterProfilePreset {
  id: StarterProfileId;
  emoji: string;
  labelKey:
    | 'onboardingProfileSolo'
    | 'onboardingProfileCouple'
    | 'onboardingProfileStudent'
    | 'onboardingProfileFamily';
  monthlyIncome: number;
  fixedAmount: number;
  groceriesAmount: number;
  leisureAmount: number;
  savingsAmount: number;
  savingsGoal: SavingsGoalPresetId;
  extraEnvelopes: Array<{
    frName: string;
    enName: string;
    amount: number;
    icon: string;
    color: string;
  }>;
}

export const STARTER_PROFILES: readonly StarterProfilePreset[] = [
  {
    id: 'solo',
    emoji: '🧑',
    labelKey: 'onboardingProfileSolo',
    monthlyIncome: 2000,
    fixedAmount: 800,
    groceriesAmount: 400,
    leisureAmount: 300,
    savingsAmount: 500,
    savingsGoal: 'emergency',
    extraEnvelopes: []
  },
  {
    id: 'couple',
    emoji: '👥',
    labelKey: 'onboardingProfileCouple',
    monthlyIncome: 3200,
    fixedAmount: 1300,
    groceriesAmount: 600,
    leisureAmount: 400,
    savingsAmount: 600,
    savingsGoal: 'vacation',
    extraEnvelopes: [
      { frName: 'Maison & sorties', enName: 'Home & outings', amount: 300, icon: '🏡', color: '#06B6D4' }
    ]
  },
  {
    id: 'student',
    emoji: '🎓',
    labelKey: 'onboardingProfileStudent',
    monthlyIncome: 900,
    fixedAmount: 450,
    groceriesAmount: 200,
    leisureAmount: 100,
    savingsAmount: 100,
    savingsGoal: 'emergency',
    extraEnvelopes: [
      { frName: 'Transports', enName: 'Transport', amount: 50, icon: '🚌', color: '#06B6D4' }
    ]
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧',
    labelKey: 'onboardingProfileFamily',
    monthlyIncome: 4000,
    fixedAmount: 1600,
    groceriesAmount: 800,
    leisureAmount: 400,
    savingsAmount: 800,
    savingsGoal: 'home',
    extraEnvelopes: [
      { frName: 'Enfants & école', enName: 'Kids & school', amount: 400, icon: '🎒', color: '#EC4899' }
    ]
  }
];
