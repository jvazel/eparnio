import mongoose, { type Document, Schema } from 'mongoose';

export type CurrencyCode = 'EUR';
export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'fr' | 'en';
export type DefaultTabId = 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
export type BudgetViewMode = 'essential' | 'advanced';

export const DASHBOARD_WIDGET_IDS = [
  'cash_flow',
  'daily_budget',
  'allocation_donut',
  'zero_based_banner',
  'serenity_score',
  'envelope_breakdown',
  'envelope_recalibration',
  'envelopes_at_risk',
  'pace_projection',
  'trends',
  'anomalies',
  'tags',
  'member_breakdown',
  'shared_activity',
  'weekly_digest',
  'habit_milestones',
  'checking_account',
  'reimbursements',
  'export_actions'
] as const;

export type DashboardWidgetId = (typeof DASHBOARD_WIDGET_IDS)[number];

export const DASHBOARD_SUB_VIEW_IDS = ['calendrier', 'patrimoine'] as const;
export type DashboardSubViewId = (typeof DASHBOARD_SUB_VIEW_IDS)[number];

export const BUDGET_SUB_VIEW_IDS = ['aujourdhui', 'synthese', 'calendrier', 'patrimoine'] as const;
export type BudgetSubViewId = (typeof BUDGET_SUB_VIEW_IDS)[number];

export interface IDashboardLayout {
  order?: DashboardWidgetId[];
  hidden?: DashboardWidgetId[];
  hiddenSubViews?: DashboardSubViewId[];
}

export interface IUserPreferences {
  currency: CurrencyCode;
  budgetStartDay: number;
  theme: ThemeMode;
  defaultTab?: DefaultTabId;
  budgetViewMode?: BudgetViewMode;
  dashboardLayout?: IDashboardLayout;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: LanguageCode;
}

export interface NotificationPreferences {
  dailyReminderEnabled: boolean;
  dailyReminderHour: string;
  upcomingDueAlertEnabled: boolean;
  envelopeThresholdAlertEnabled: boolean;
  envelopeThresholdPercent?: number;
  sharedActivityAlertEnabled?: boolean;
  weeklyDigestEnabled?: boolean;
  weeklyDigestDay?: number;
  weeklyDigestHour?: string;
}

export interface IWebAuthnCredential {
  credentialId: string;
  publicKey: string;
  counter: number;
  transports?: string[];
}

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  notificationPreferences?: NotificationPreferences;
  recoveryKeyHash?: string;
  recoveryKeyHint?: string;
  resetEmailCodeHash?: string;
  resetEmailCodeExpiresAt?: Date;
  resetEmailCodeAttempts: number;
  webauthnCredentials: IWebAuthnCredential[];
  webauthnChallenge?: string;
  webauthnChallengeExpiresAt?: Date;
  tokenVersion: number;
  displayName: string;
  avatarEmoji: string;
  hasCompletedOnboarding: boolean;
  preferences: IUserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserResponse {
  id: string;
  email: string;
  displayName: string;
  avatarEmoji: string;
  recoveryKeyHint?: string;
  hasBiometrics: boolean;
  hasCompletedOnboarding: boolean;
  preferences: IUserPreferences;
  notificationPreferences?: NotificationPreferences;
  createdAt: string;
  updatedAt: string;
}

const userPreferencesSchema = new Schema<IUserPreferences>(
  {
    currency: {
      type: String,
      enum: ['EUR'],
      default: 'EUR'
    },
    budgetStartDay: {
      type: Number,
      min: 1,
      max: 31,
      default: 1
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    defaultTab: {
      type: String,
      enum: ['revenus', 'depenses', 'enveloppes', 'epargne', 'budget'],
      default: 'depenses'
    },
    budgetViewMode: {
      type: String,
      enum: ['essential', 'advanced'],
      default: 'essential'
    },
    dashboardLayout: {
      type: new Schema<IDashboardLayout>(
        {
          order: {
            type: [String],
            enum: DASHBOARD_WIDGET_IDS,
            default: undefined
          },
          hidden: {
            type: [String],
            enum: DASHBOARD_WIDGET_IDS,
            default: undefined
          },
          hiddenSubViews: {
            type: [String],
            enum: DASHBOARD_SUB_VIEW_IDS,
            default: undefined
          }
        },
        { _id: false }
      ),
      default: undefined
    },
    pinnedEnvelopeNames: {
      type: [String],
      default: undefined
    },
    defaultBudgetSubView: {
      type: String,
      enum: BUDGET_SUB_VIEW_IDS,
      default: 'aujourdhui'
    },
    language: {
      type: String,
      enum: ['fr', 'en'],
      default: 'fr'
    }
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    recoveryKeyHash: {
      type: String
    },
    recoveryKeyHint: {
      type: String,
      trim: true
    },
    resetEmailCodeHash: {
      type: String
    },
    resetEmailCodeExpiresAt: {
      type: Date
    },
    resetEmailCodeAttempts: {
      type: Number,
      default: 0
    },
    tokenVersion: {
      type: Number,
      default: 0
    },
    webauthnCredentials: {
      type: [
        {
          credentialId: { type: String, required: true },
          publicKey: { type: String, required: true },
          counter: { type: Number, required: true, default: 0 },
          transports: { type: [String], default: [] }
        }
      ],
      default: []
    },
    webauthnChallenge: {
      type: String,
      required: false
    },
    webauthnChallengeExpiresAt: {
      type: Date,
      required: false
    },
    displayName: {
      type: String,
      required: true,
      trim: true
    },
    avatarEmoji: {
      type: String,
      default: '🧑',
      trim: true
    },
    hasCompletedOnboarding: {
      type: Boolean,
      default: false
    },
    preferences: {
      type: userPreferencesSchema,
      default: () => ({
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light'
      })
    },
    notificationPreferences: {
      type: new Schema(
        {
          dailyReminderEnabled: { type: Boolean, default: false },
          dailyReminderHour: { type: String, default: '20:00' },
          upcomingDueAlertEnabled: { type: Boolean, default: true },
          envelopeThresholdAlertEnabled: { type: Boolean, default: true },
          envelopeThresholdPercent: { type: Number, default: 80 },
          sharedActivityAlertEnabled: { type: Boolean, default: true },
          weeklyDigestEnabled: { type: Boolean, default: false },
          weeklyDigestDay: { type: Number, min: 0, max: 6, default: 0 },
          weeklyDigestHour: { type: String, default: '18:00' }
        },
        { _id: false }
      ),
      default: () => ({
        dailyReminderEnabled: false,
        dailyReminderHour: '20:00',
        upcomingDueAlertEnabled: true,
        envelopeThresholdAlertEnabled: true,
        sharedActivityAlertEnabled: true
      })
    }
  },
  {
    timestamps: true
  }
);

/**
 * Sérialise un utilisateur Mongoose vers la réponse API publique sans jamais exposer `passwordHash`.
 */
export function toUserResponse(user: IUser): UserResponse {
  return {
    id: user._id.toString(),
    email: user.email,
    displayName: user.displayName,
    avatarEmoji: user.avatarEmoji,
    ...(user.recoveryKeyHint ? { recoveryKeyHint: user.recoveryKeyHint } : {}),
    hasCompletedOnboarding: user.hasCompletedOnboarding,
    hasBiometrics: (user.webauthnCredentials?.length ?? 0) > 0,
    preferences: {
      currency: user.preferences.currency,
      budgetStartDay: user.preferences.budgetStartDay,
      theme: user.preferences.theme,
      defaultTab: user.preferences.defaultTab ?? 'depenses',
      budgetViewMode: user.preferences.budgetViewMode ?? 'essential',
      ...(user.preferences.dashboardLayout
        ? {
            dashboardLayout: {
              ...(user.preferences.dashboardLayout.order
                ? { order: user.preferences.dashboardLayout.order }
                : {}),
              ...(user.preferences.dashboardLayout.hidden
                ? { hidden: user.preferences.dashboardLayout.hidden }
                : {}),
              ...(user.preferences.dashboardLayout.hiddenSubViews
                ? { hiddenSubViews: user.preferences.dashboardLayout.hiddenSubViews }
                : {})
            }
          }
        : {}),
      ...(user.preferences.pinnedEnvelopeNames
        ? { pinnedEnvelopeNames: user.preferences.pinnedEnvelopeNames }
        : {}),
      defaultBudgetSubView: user.preferences.defaultBudgetSubView ?? 'aujourdhui',
      language: user.preferences.language ?? 'fr'
    },
    ...(user.notificationPreferences
      ? { notificationPreferences: user.notificationPreferences }
      : {}),
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString()
  };
}

export const UserModel = mongoose.model<IUser>('User', userSchema);
