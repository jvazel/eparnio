export const fr = {
  common: {
    appName: 'Eparnio',
    greeting: 'Bonjour {{name}}',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    cancel: 'Annuler',
    delete: 'Supprimer',
    edit: 'Modifier',
    add: 'Ajouter',
    close: 'Fermer',
    closeSheet: 'Fermer le tiroir',
    advancedOptions: 'Options avancées',
    reset: 'Réinitialiser par défaut',
    nav: {
      revenus: 'Revenus',
      depenses: 'Dépenses',
      enveloppes: 'Enveloppes',
      epargne: 'Epargne',
      budget: 'Budget'
    },
    period: {
      previousMonth: 'Mois précédent',
      nextMonth: 'Mois suivant',
      loading: 'Chargement de la période',
      closed: 'Clôturé'
    },
    pwa: {
      offline: 'Mode hors-ligne',
      offlinePending: 'Mode hors-ligne — {{count}} action(s) en attente',
      pendingSync: '{{count}} action(s) en attente de synchronisation',
      syncing: 'Synchro...',
      syncNow: 'Synchroniser',
      installAria: 'Installer l’application Eparnio',
      installTitle: 'Installer Eparnio',
      installSubtitle: 'Ajoutez l’app sur votre écran d’accueil',
      iosPrefix: 'Appuyez sur',
      iosSuffix: 'puis « Sur l’écran d’accueil »',
      installCta: 'Installer',
      dismissInstallAria: 'Fermer la suggestion d’installation'
    },
    quickAdd: {
      defaultAria: 'Ajouter un élément',
      menuAria: 'Actions rapides',
      primaryDesc: 'Saisie rapide, ticket ou dictée',
      secondaryDesc: 'Créer un budget variable'
    },
    header: {
      profileAria: 'Profil de {{name}}',
      searchAria: 'Rechercher dans le budget',
      showAmountsAria: 'Afficher les montants',
      hideAmountsAria: 'Masquer les montants',
      activityAria: 'Activité du budget commun',
      unreadActivityAria: 'Nouvelle activité non lue',
      switchBudgetAria: "Changer d'espace budget"
    },
    errors: {
      AUTH_INVALID_CREDENTIALS: 'E-mail ou mot de passe incorrect',
      AUTH_EMAIL_EXISTS: 'Un compte existe déjà avec cette adresse e-mail',
      INVITE_EXPIRED: 'Ce lien d’invitation a expiré',
      RATE_LIMIT_EXCEEDED: 'Trop de tentatives, veuillez réessayer plus tard',
      GENERIC: 'Une erreur est survenue'
    }
  },
  auth: {
    login: 'Se connecter',
    register: 'Créer un compte',
    logout: 'Se déconnecter',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    biometricsLogin: 'Se connecter avec Face ID / Empreinte'
  },
  budget: {
    subViews: {
      aujourdhui: "Aujourd'hui",
      synthese: 'Synthèse',
      calendrier: 'Calendrier',
      patrimoine: 'Patrimoine'
    },
    today: {
      dailyAvailable: 'Budget du jour disponible',
      perDay: '/ jour',
      daysRemaining: 'J-{{days}} avant la fin du cycle',
      lastDay: 'Dernier jour du cycle budgétaire',
      balanced: 'Équilibre 0 € ✓',
      toAllocate: '{{amount}} à répartir →',
      dailyEnvelopesTitle: 'Mes enveloppes du quotidien',
      pinAction: 'Épingler',
      emptyEnvelopes: 'Aucune enveloppe variable pour le moment.',
      addExpenseCta: 'Saisir une dépense',
      pinSheetTitle: 'Épingler mes enveloppes (max 3)',
      pinSheetDescription:
        'Sélectionnez jusqu’à 3 enveloppes prioritaires affichées dans votre vue Aujourd’hui.',
      saveSelection: 'Enregistrer la sélection'
    },
    incomes: {
      total: 'Total',
      historyTitle: 'Historique des revenus',
      manageAria: 'Gérer l’ordre et supprimer des revenus',
      emptyDonut: 'Aucun revenu prévu ce mois-ci. Touchez + pour ajouter votre premier revenu.',
      emptyTitle: 'Aucun revenu enregistré sur cette période.',
      emptySubtitle: 'Ajoutez votre salaire ou vos apports pour initialiser le calcul Base Zéro.'
    },
    fixedCharges: {
      total: 'Total',
      showAll: 'Tout voir ▶',
      hide: 'Masquer ▼',
      paid: 'Déjà payées',
      remainingToPay: 'Restant à payer',
      filterAria: 'Filtrer les dépenses fixes'
    },
    zeroBased: {
      emptyStatus: 'Ajoutez vos revenus du mois pour démarrer votre Budget Base Zéro.',
      balancedStatus: 'Parfait ! Chaque euro du mois a un rôle précis (0 € restant).',
      overAllocatedStatus: 'Vos prévisions dépassent vos revenus de {{amount}}.',
      pendingStatus: 'Attribuez chaque euro à une dépense, enveloppe ou épargne.'
    }
  },
  envelopes: {
    title: 'Les enveloppes',
    quickAddExpenseAria: 'Ajouter une dépense dans {{name}}',
    remainingInEnvelopes: 'Reste dans les enveloppes',
    allocatedLabel: 'Budget alloué : ',
    spentLabel: 'Dépensé : ',
    emptyTitle: 'Aucune enveloppe budgétaire sur cette période.',
    emptySubtitle:
      'Créez vos enveloppes (Courses, Sorties, Transports…) et suivez chaque dépense au pouce.',
    createFirstCta: 'Créer ma première enveloppe',
    amount: 'Montant',
    remaining: 'Restant',
    quickAdd: 'Saisie rapide'
  },
  savings: {
    total: 'Total',
    title: 'Historique des épargnes',
    emptyDonut: 'Aucun versement d’épargne prévu ce mois-ci. Appuyez sur + sur un objectif pour verser.',
    emptyTitle: 'Aucun objectif d’épargne configuré pour cet espace.',
    emptySubtitle: 'Créez votre matelas de sécurité, un projet voyage ou un apport immobilier.',
    createFirstCta: 'Créer mon premier objectif',
    goal: 'Objectif',
    totalSaved: 'Total épargné',
    monthlySavings: 'Épargne du mois',
    simulate: 'Simuler'
  },
  analytics: {
    customizeDashboard: 'Personnaliser le dashboard',
    customizeDescription: 'Choisissez les cartes affichées, leur ordre et les sous-onglets visibles.',
    quickPresets: 'Profils rapides',
    visibleSubViews: 'Sous-onglets affichés',
    analysisCards: 'Cartes d’analyse',
    saveLayout: 'Enregistrer la disposition',
    cashFlow: {
      title: "Entrées et sorties d'argent",
      income: 'Revenus',
      fixed: 'Dépenses fixes',
      variable: 'Dépenses variables',
      savings: 'Epargne',
      remaining: 'Restant'
    },
    dailyBudget: {
      title: 'Gestion du budget quotidien',
      oneDay: '1 jour',
      manyDays: '{{days}} jours',
      prefix: 'Il reste ',
      middle: ' avant la fin du mois & ',
      suffix: ' à dépenser par jour!',
      endedPrefix: 'Cette période budgétaire est terminée (solde final : '
    },
    allocation: {
      title: 'Part des dépenses par rapport aux revenus',
      targetBadge: 'Cible {{fixed}}/{{variable}}/{{savings}}',
      editTargetAria: 'Modifier ma répartition cible'
    },
    envelopeBreakdown: {
      title: 'Détails des enveloppes',
      allocated: 'Budget réparti',
      spent: 'Budget consommé',
      remainingPrefix: 'Il reste ',
      remainingSuffix: ' à dépenser',
      empty: 'Aucune dépense variable ce mois-ci'
    },
    trends: {
      title: 'Évolution sur {{count}} mois',
      filterAria: 'Filtrer les tendances',
      all: 'Tout',
      variables: 'Variables',
      savings: 'Épargne'
    },
    presets: {
      essential: 'Essentiel',
      pilotage: 'Pilotage',
      complete: 'Complet'
    }
  },
  settings: {
    profileTitle: 'Mon profil',
    languageLabel: 'Langue de l’application',
    languageFrench: 'Français',
    languageEnglish: 'English',
    themeLabel: 'Thème',
    themeLight: 'Clair',
    themeDark: 'Sombre'
  }
} as const;

export type TranslationSchema = typeof fr;
