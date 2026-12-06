import type { TranslationSchema } from './fr';

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export const en: DeepString<TranslationSchema> = {
  common: {
    appName: 'Eparnio',
    greeting: 'Hello {{name}}',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    close: 'Close',
    closeSheet: 'Close drawer',
    advancedOptions: 'Advanced options',
    reset: 'Reset to default',
    nav: {
      revenus: 'Income',
      depenses: 'Fixed',
      enveloppes: 'Envelopes',
      epargne: 'Savings',
      budget: 'Budget'
    },
    period: {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      loading: 'Loading period',
      closed: 'Closed'
    },
    pwa: {
      offline: 'Offline mode',
      offlinePending: 'Offline mode — {{count}} pending action(s)',
      pendingSync: '{{count}} action(s) pending sync',
      syncing: 'Syncing...',
      syncNow: 'Sync now',
      installAria: 'Install Eparnio app',
      installTitle: 'Install Eparnio',
      installSubtitle: 'Add the app to your home screen',
      iosPrefix: 'Tap',
      iosSuffix: 'then "Add to Home Screen"',
      installCta: 'Install',
      dismissInstallAria: 'Dismiss install banner'
    },
    quickAdd: {
      defaultAria: 'Add an item',
      menuAria: 'Quick actions',
      primaryDesc: 'Quick entry, receipt or voice',
      secondaryDesc: 'Create a variable budget'
    },
    header: {
      profileAria: "{{name}}'s profile",
      searchAria: 'Search in budget',
      showAmountsAria: 'Show amounts',
      hideAmountsAria: 'Hide amounts',
      activityAria: 'Shared budget activity',
      unreadActivityAria: 'New unread activity',
      switchBudgetAria: 'Switch budget space'
    },
    errors: {
      AUTH_INVALID_CREDENTIALS: 'Invalid email or password',
      AUTH_EMAIL_EXISTS: 'An account already exists with this email address',
      INVITE_EXPIRED: 'This invite link has expired',
      RATE_LIMIT_EXCEEDED: 'Too many attempts, please try again later',
      GENERIC: 'Something went wrong'
    }
  },
  auth: {
    login: 'Sign in',
    register: 'Create account',
    logout: 'Sign out',
    email: 'Email address',
    password: 'Password',
    biometricsLogin: 'Sign in with Face ID / Touch ID'
  },
  budget: {
    subViews: {
      aujourdhui: 'Today',
      synthese: 'Overview',
      calendrier: 'Calendar',
      patrimoine: 'Net Worth'
    },
    today: {
      dailyAvailable: 'Available daily budget',
      perDay: '/ day',
      daysRemaining: '{{days}}d left in cycle',
      lastDay: 'Last day of budget cycle',
      balanced: 'Zero-based ✓',
      toAllocate: '{{amount}} to allocate →',
      dailyEnvelopesTitle: 'My daily envelopes',
      pinAction: 'Pin',
      emptyEnvelopes: 'No variable envelopes yet.',
      addExpenseCta: 'Add an expense',
      pinSheetTitle: 'Pin my envelopes (max 3)',
      pinSheetDescription: 'Choose up to 3 priority envelopes to display in your Today view.',
      saveSelection: 'Save selection'
    },
    incomes: {
      total: 'Total',
      historyTitle: 'Income history',
      manageAria: 'Manage order and delete incomes',
      emptyDonut: 'No income planned this month. Tap + to add your first income.',
      emptyTitle: 'No income recorded for this period.',
      emptySubtitle: 'Add your salary or contributions to initialize your Zero-Based Budget.'
    },
    fixedCharges: {
      total: 'Total',
      showAll: 'Show all ▶',
      hide: 'Hide ▼',
      paid: 'Already paid',
      remainingToPay: 'Remaining to pay',
      filterAria: 'Filter fixed expenses'
    },
    zeroBased: {
      emptyStatus: 'Add your monthly income to start your Zero-Based Budget.',
      balancedStatus: 'Perfect! Every euro has a clear job (0 € left).',
      overAllocatedStatus: 'Your planned budget exceeds your income by {{amount}}.',
      pendingStatus: 'Assign every euro to an expense, envelope, or savings goal.'
    }
  },
  envelopes: {
    title: 'Envelopes',
    quickAddExpenseAria: 'Add an expense to {{name}}',
    remainingInEnvelopes: 'Remaining in envelopes',
    allocatedLabel: 'Allocated: ',
    spentLabel: 'Spent: ',
    emptyTitle: 'No budget envelopes for this period.',
    emptySubtitle:
      'Create your envelopes (Groceries, Dining, Transport…) and track every expense on the go.',
    createFirstCta: 'Create my first envelope',
    amount: 'Budget',
    remaining: 'Remaining',
    quickAdd: 'Quick add'
  },
  savings: {
    total: 'Total',
    title: 'Savings goals',
    emptyDonut: 'No savings contributions planned this month. Tap + on a goal to contribute.',
    emptyTitle: 'No savings goals configured for this budget.',
    emptySubtitle: 'Create your emergency fund, a travel project, or a down payment.',
    createFirstCta: 'Create my first goal',
    goal: 'Target',
    totalSaved: 'Total saved',
    monthlySavings: 'Saved this month',
    simulate: 'Simulate'
  },
  analytics: {
    customizeDashboard: 'Customize dashboard',
    customizeDescription: 'Choose which cards are displayed, their order, and visible sub-tabs.',
    quickPresets: 'Quick presets',
    visibleSubViews: 'Visible sub-tabs',
    analysisCards: 'Analysis cards',
    saveLayout: 'Save layout',
    cashFlow: {
      title: 'Cash flow summary',
      income: 'Income',
      fixed: 'Fixed expenses',
      variable: 'Variable expenses',
      savings: 'Savings',
      remaining: 'Remaining'
    },
    dailyBudget: {
      title: 'Daily budget',
      oneDay: '1 day',
      manyDays: '{{days}} days',
      prefix: 'There are ',
      middle: ' left in the month & ',
      suffix: ' to spend per day!',
      endedPrefix: 'This budget period has ended (final balance: '
    },
    allocation: {
      title: 'Spending share of income',
      targetBadge: 'Target {{fixed}}/{{variable}}/{{savings}}',
      editTargetAria: 'Edit target allocation'
    },
    envelopeBreakdown: {
      title: 'Envelope breakdown',
      allocated: 'Allocated',
      spent: 'Spent',
      remainingPrefix: 'Remaining ',
      remainingSuffix: ' to spend',
      empty: 'No variable expenses this month'
    },
    trends: {
      title: '{{count}}-month trend',
      filterAria: 'Filter trends',
      all: 'All',
      variables: 'Variable',
      savings: 'Savings'
    },
    presets: {
      essential: 'Essential',
      pilotage: 'Tracking',
      complete: 'Complete'
    }
  },
  settings: {
    profileTitle: 'My profile',
    languageLabel: 'App language',
    languageFrench: 'Français',
    languageEnglish: 'English',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark'
  }
};
