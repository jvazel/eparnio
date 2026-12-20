import type { TranslationSchema } from './fr';

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export const en: DeepString<TranslationSchema> = {
  common: {
    appName: 'Eparnio',
    defaultPersonalBudget: 'Personal Budget',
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
    retry: 'Retry',
    nav: {
      mainAria: 'Main navigation',
      revenus: 'Income',
      depenses: 'Fixed',
      enveloppes: 'Envelopes',
      epargne: 'Savings',
      budget: 'Budget',
      backToBudget: 'Back to Budget',
      badgeDangerAria: '{{tab}} — overspent alert',
      badgeWarningAria: '{{tab}} — attention needed'
    },
    tabs: {
      revenus: {
        title: 'Income',
        description:
          'Record all your monthly income (salaries, bonuses, benefits, or shared contributions).',
        addTitle: 'Add income'
      },
      depenses: {
        title: 'Fixed expenses',
        description:
          'Group your recurring monthly bills, subscriptions, and loan repayments.',
        addTitle: 'Add fixed expense'
      },
      enveloppes: {
        title: 'Variable expenses',
        description:
          'Allocate a cap to your daily envelopes (groceries, dining, leisure) and track what remains.',
        addTitle: 'Add envelope'
      },
      epargne: {
        title: 'Savings',
        description:
          'Track your savings pots and monthly contributions toward your goals and emergency fund.',
        addTitle: 'Add savings goal'
      },
      budget: {
        title: 'Budget',
        description:
          'Zero-Based overview: income, fixed expenses, variable envelopes, savings, and daily allowance.',
        addTitle: ''
      }
    },
    toasts: {
      expenseDeleted: 'Expense "{{label}}" deleted',
      markedPaid: '"{{name}}" marked as paid',
      markedUpcoming: '"{{name}}" marked as upcoming',
      overspendCovered: 'Overspend covered: +{{amount}} € transferred to {{icon}} {{name}}'
    },
    loading: {
      periodAria: 'Loading period',
      summarySr: 'Loading summary...',
      listSr: 'Loading list...'
    },
    period: {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      loading: 'Loading period',
      closed: 'Closed',
      choosePeriod: 'Choose a period',
      choosePeriodAria: 'Choose period ({{label}})',
      previousYear: 'Previous year',
      nextYear: 'Next year',
      backToCurrentMonth: 'Back to current month'
    },
    quickDate: {
      groupAria: 'Expense date',
      today: 'Today',
      yesterday: 'Yesterday',
      other: 'Other',
      pickOtherAria: 'Choose another date'
    },
    donut: {
      defaultTitle: 'Total',
      emptyDefault: 'No items recorded this month. Tap + to get started.',
      modeAria: 'Chart display mode',
      chartAria: '{{title}} breakdown: {{total}}'
    },
    checkable: {
      markPending: 'Mark {{name}} as pending',
      markReceived: 'Mark {{name}} as received',
      markPaid: 'Mark {{name}} as paid',
      recurrenceTitle: 'Recurrence: {{frequency}}'
    },
    errorBoundary: {
      title: 'An unexpected error occurred',
      description: 'Your data remains safe. Reload the app to continue managing your budget.',
      reload: 'Reload app',
      tabTitle: 'Unable to display this tab',
      widgetTitle: 'Unable to display this widget',
      sectionTitleNamed: 'Error in "{{section}}"',
      sectionDescription:
        'The rest of your budget remains available. You can retry loading this section.',
      retry: 'Retry'
    },
    fixedChargePresets: {
      rent: 'Rent',
      electricity: 'Electricity',
      mobile: 'Mobile',
      internet: 'Internet'
    },
    envelopePresets: {
      groceries: 'Groceries',
      dining: 'Dining',
      transport: 'Transport',
      leisure: 'Leisure',
      health: 'Health'
    },
    keypad: {
      operatorAria: 'Operator {{op}}',
      backspaceAria: 'Delete a digit',
      digitAria: 'Digit {{key}}',
      groupAria: 'Numeric keypad'
    },
    a11y: {
      recurringItem: 'Recurring item',
      editIconColor: 'Edit icon and color',
      fixedChargeType: 'Fixed expense type',
      incomeRecurrence: 'Income recurrence',
      fixedChargesHistory: 'Fixed expenses history',
      fixedChargesViewMode: 'Fixed expenses view mode',
      targetSavingsGoal: 'Target savings goal',
      iconColorHeading: 'Icon color',
      savingsProject: 'Savings goal',
      editGoal: 'Edit goal',
      deleteGoal: 'Delete goal',
      recurringContribution: 'Recurring contribution',
      filterActivityFeed: 'Filter activity feed',
      calendarSpendIntensity: 'Spending intensity',
      calendarOverdue: 'Overdue'
    },
    applePayGuide: {
      title: 'Automate with Apple Pay',
      heroTitle: '90% of bank-sync convenience, 0 credentials shared',
      heroDesc:
        'Whenever you pay with Apple Pay, your iPhone opens Eparnio pre-filled with the amount and merchant. Just confirm in 1 tap!',
      linkHeading: 'Your Quick-Add link',
      copied: 'Copied!',
      copyLink: 'Copy link',
      testButton: 'Test',
      iosHeading: 'iPhone setup (iOS Shortcuts — 1 min)',
      step1: 'Open the Shortcuts app → Automation tab → +.',
      step2: 'Choose Transaction (Apple Pay / Wallet) then Run Immediately.',
      step3: 'Add the Open URLs action and paste the link above.',
      step4: 'Insert the Amount variable after amount= and Merchant after label=.',
      androidNote:
        'On Android: you can also share a bank SMS directly to Eparnio from the Share menu, or long-press the Eparnio icon → Quick expense.'
    },
    envelopeSavingsTransfer: {
      title: 'Envelope ↔ Savings Transfer',
      directionAria: 'Transfer direction',
      toSavingsTab: 'Envelope → Savings',
      toEnvelopeTab: 'Savings → Envelope',
      sourceEnvelopeLabel: 'Source envelope',
      targetEnvelopeLabel: 'Target envelope',
      sourceGoalLabel: 'Source savings goal',
      targetGoalLabel: 'Target savings goal',
      amountLabel: 'Amount to transfer',
      availableMax: 'Available: {{amount}}',
      allChip: 'All',
      previewTitle: 'Preview after transfer',
      zeroBasedPreserved: 'Zero-Based preserved',
      submit: 'Transfer',
      submitting: 'Transferring...',
      emptyState: 'Create at least one variable envelope and one savings goal to make a transfer.',
      missingSelection: 'Select an envelope and a savings goal.',
      invalidAmount: 'Enter an amount between €0.01 and {{max}}.',
      transferToSavingsCta: 'Transfer to savings',
      coverFromSavingsCta: 'Draw from a savings goal',
      successToast: 'Transfer completed successfully'
    },
    reorder: {
      action: 'Reorder',
      done: 'Done',
      startAria: 'Reorder envelopes',
      doneAria: 'Finish reordering',
      dragHandleTitle: 'Hold and drag to reorder',
      dragHandleAria: 'Reorder {{name}} (drag or use arrow keys)'
    },
    pwa: {
      offline: 'Offline mode',
      offlinePending: 'Offline mode — {{count}} pending action(s)',
      pendingSync: '{{count}} action(s) pending sync',
      syncing: 'Syncing...',
      syncNow: 'Sync now',
      pullToRefresh: 'Pull to refresh',
      releaseToRefresh: 'Release to refresh',
      refreshing: 'Refreshing...',
      conflictsCount: '{{count}} sync conflict(s)',
      openQueueAria: 'View sync queue details',
      queueTitle: 'Sync queue',
      queueEmpty: 'All your actions are synced.',
      queuePendingSection: 'Pending ({{count}})',
      queueConflictSection: 'Conflicts & errors ({{count}})',
      queueStatusPending: 'Pending',
      queueStatusConflict: 'Conflict',
      queueStatusFailed: 'Failed',
      queueRetry: 'Retry',
      queueDiscard: 'Discard',
      queueDefaultLabel: 'Offline change',
      queueErrorClosedPeriod: 'Period is closed or locked',
      queueErrorNotFound: 'Item not found (deleted in the meantime)',
      queueErrorConflict: 'Conflict with server data',
      queueErrorGeneric: 'Sync failed',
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
      secondaryDesc: 'Create a variable budget',
      voice: 'Dictate',
      scan: 'Scan',
      transfer: 'Transfer',
      addExpense: 'Add expense',
      addAccount: 'Add account'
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
      GENERIC: 'Something went wrong',
      periodLoadFailed: 'Unable to load this budget period.',
      periodLoading: 'Budget period is loading, please try again in a moment.',
      budgetNotFound: 'Budget space not found, please try again in a moment.'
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
    revenuesReservoir: {
      title: 'Monthly income',
      checkedCount: '{{paid}}/{{total}} cleared · Manage',
      empty: 'No income yet · Add'
    },
    subViews: {
      aujourdhui: 'Today',
      synthese: 'Overview',
      calendrier: 'Calendar',
      patrimoine: 'Net Worth'
    },
    savingsSubViews: {
      objectifs: 'Goals',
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
      emptySubtitle: 'Add your salary or contributions to initialize your Zero-Based Budget.',
      createFirstCta: 'Add my first income'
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
      pendingStatus: 'Assign every euro to an expense, envelope, or savings goal.',
      heading: 'Left to assign',
      overAllocatedBadge: 'Over-allocated',
      adjustEnvelopes: 'Adjust envelopes',
      adjustFixed: 'Adjust fixed expenses',
      adjustSavings: 'Adjust savings',
      assignEnvelopeError: 'Unable to assign this surplus right now. Please try again.',
      assignGoalError: 'Unable to transfer this surplus to the goal. Please try again.'
    }
  },
  envelopes: {
    title: 'Envelopes',
    openEnvelopeAria: 'Open envelope {{name}}',
    quickAddExpenseAria: 'Add an expense to {{name}}',
    remainingInEnvelopes: 'Remaining in envelopes',
    allocatedLabel: 'Allocated: ',
    spentLabel: 'Spent: ',
    rolloverBadge: '+ {{amount}} rolled over',
    rolloverAmount: '{{sign}}{{amount}} rolled over',
    overBudgetBadge: 'Over budget',
    almostEmptyBadge: 'Almost empty',
    emptyBadge: 'Empty',
    coverOverspendCta: 'Cover',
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
  },
  microCoach: {
    dismissAria: 'Dismiss this tip',
    resetButton: 'Show tips again',
    resetDone: 'Contextual tips will be shown again.',
    actions: {
      cover: 'Cover',
      allocate: 'Allocate',
      discover: 'Discover',
      viewProrata: 'View split',
      transfer: 'Transfer'
    },
    tips: {
      first_overspend:
        'No worries: in Zero-Based Budgeting, you can cover overspending from another envelope.',
      first_unallocated_income:
        '{{amount}} left unassigned: place it in an envelope or savings to reach €0.',
      fab_long_press:
        'Tip: press and hold the + button to dictate or scan a receipt.',
      keypad_calculator:
        'Need to add two items? Type 12+8 directly on the numeric keypad.',
      reimbursement_hint:
        'Paying on behalf of someone? Enable "Expected reimbursement" in advanced options.',
      split_expense_hint:
        'One receipt across categories? Use "Split" in advanced options.',
      fixed_charge_check:
        'Tap ✓ when a bill clears your account to keep your estimated balance accurate.',
      shared_budget_split:
        'Color badges show who paid what — and you can calculate the prorata split.',
      month_closing_hint:
        'Month end is near: close your cycle and move leftovers to savings.',
      envelope_rollover_hint:
        'Want to keep leftovers for next month? Enable rollover in envelope settings.',
      envelope_to_savings_hint:
        'Leftover budget this month? Transfer it straight to a savings goal.',
      subscriptions_hint:
        'Mark recurring bills as "Subscription" to track their yearly cost.',
      goal_asset_link_hint:
        'Link a savings goal to an asset account to track net worth without double counting.',
      privacy_mode_hint:
        'In public? Toggle Privacy Mode (or Alt+H) to blur all amounts instantly.',
      command_palette_hint:
        'Search any expense across months or run quick actions from the 🔍 button.',
      detailed_mode_hint:
        'Want deeper charts and indicators? Switch to Detailed mode in Overview.',
      period_swipe_hint:
        'Swipe left or right on the month selector to browse your history.',
      offline_mode_hint:
        'Offline? Keep logging expenses — Eparnio will sync automatically when you reconnect.'
    }
  }
};
