export const fr = {
  common: {
    appName: 'Eparnio',
    defaultPersonalBudget: 'Budget Perso',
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
    retry: 'Réessayer',
    nav: {
      mainAria: 'Navigation principale',
      revenus: 'Revenus',
      depenses: 'Fixes',
      enveloppes: 'Enveloppes',
      epargne: 'Epargne',
      budget: 'Budget',
      backToBudget: 'Retour au Budget',
      badgeDangerAria: '{{tab}} — alerte dépassement',
      badgeWarningAria: '{{tab}} — attention requise'
    },
    tabs: {
      revenus: {
        title: 'Revenus',
        description:
          'Recensez toutes vos entrées d’argent du mois (salaires, primes, aides ou apports communs).',
        addTitle: 'Ajouter un revenu'
      },
      depenses: {
        title: 'Dépenses fixes',
        description:
          'Regroupez vos charges mensuelles récurrentes, abonnements et mensualités de crédits.',
        addTitle: 'Ajouter une dépense fixe'
      },
      enveloppes: {
        title: 'Dépenses variables',
        description:
          'Allouez un plafond à vos enveloppes du quotidien (courses, sorties, loisirs) et suivez le restant.',
        addTitle: 'Ajouter une enveloppe'
      },
      epargne: {
        title: 'Epargne',
        description:
          'Suivez vos cagnottes et versements mensuels vers vos projets et votre matelas de sécurité.',
        addTitle: 'Ajouter un objectif d’épargne'
      },
      budget: {
        title: 'Budget',
        description:
          'Vue d’ensemble Base Zéro : revenus, dépenses fixes, enveloppes variables, épargne et reste quotidien.',
        addTitle: ''
      }
    },
    toasts: {
      expenseDeleted: 'Dépense « {{label}} » supprimée',
      markedPaid: '« {{name}} » pointé comme payé',
      markedUpcoming: '« {{name}} » remis à venir',
      overspendCovered: 'Dépassement comblé : +{{amount}} € transférés vers {{icon}} {{name}}'
    },
    loading: {
      periodAria: 'Chargement de la période',
      summarySr: 'Chargement de la synthèse...',
      listSr: 'Chargement de la liste...'
    },
    period: {
      previousMonth: 'Mois précédent',
      nextMonth: 'Mois suivant',
      loading: 'Chargement de la période',
      closed: 'Clôturé',
      choosePeriod: 'Choisir une période',
      choosePeriodAria: 'Choisir une période ({{label}})',
      previousYear: 'Année précédente',
      nextYear: 'Année suivante',
      backToCurrentMonth: 'Revenir au mois actuel'
    },
    quickDate: {
      groupAria: 'Date de la dépense',
      today: 'Aujourd’hui',
      yesterday: 'Hier',
      other: 'Autre',
      pickOtherAria: 'Choisir une autre date'
    },
    keypad: {
      operatorAria: 'Opérateur {{op}}',
      backspaceAria: 'Effacer un chiffre',
      digitAria: 'Chiffre {{key}}',
      groupAria: 'Pavé numérique'
    },
    donut: {
      defaultTitle: 'Total',
      emptyDefault: 'Aucun élément saisi ce mois-ci. Appuyez sur + pour commencer.',
      modeAria: 'Mode d’affichage du graphique',
      chartAria: 'Répartition {{title}} : {{total}}'
    },
    checkable: {
      markPending: 'Marquer {{name}} comme en attente',
      markReceived: 'Marquer {{name}} comme perçu',
      markPaid: 'Marquer {{name}} comme payé',
      recurrenceTitle: 'Récurrence : {{frequency}}'
    },
    errorBoundary: {
      title: 'Une erreur inattendue est survenue',
      description:
        'Vos données restent en sécurité. Rechargez l’application pour reprendre votre budget.',
      reload: 'Recharger l’application',
      tabTitle: 'Impossible d’afficher cet onglet',
      widgetTitle: 'Impossible d’afficher ce module',
      sectionTitleNamed: 'Erreur sur « {{section}} »',
      sectionDescription:
        'Le reste de votre budget reste accessible. Vous pouvez réessayer cet affichage.',
      retry: 'Réessayer'
    },
    fixedChargePresets: {
      rent: 'Loyer',
      electricity: 'Électricité',
      mobile: 'Mobile',
      internet: 'Internet'
    },
    envelopePresets: {
      groceries: 'Courses',
      dining: 'Sorties',
      transport: 'Transports',
      leisure: 'Loisirs',
      health: 'Santé'
    },
    a11y: {
      recurringItem: 'Élément récurrent',
      editIconColor: "Modifier l'icône et la couleur",
      fixedChargeType: 'Type de dépense fixe',
      incomeRecurrence: 'Récurrence du revenu',
      fixedChargesHistory: 'Historique des dépenses fixes',
      fixedChargesViewMode: 'Mode d’affichage des dépenses fixes',
      targetSavingsGoal: "Objectif d'épargne cible",
      iconColorHeading: 'Couleur de l’icône',
      savingsProject: 'Projet d’épargne',
      editGoal: 'Modifier l’objectif',
      deleteGoal: 'Supprimer l’objectif',
      recurringContribution: 'Versement récurrent',
      filterActivityFeed: "Filtrer le fil d'activité",
      calendarSpendIntensity: 'Intensité dépenses',
      calendarOverdue: 'En retard'
    },
    applePayGuide: {
      title: 'Automatiser avec Apple Pay',
      heroTitle: '90 % du confort bancaire, 0 identifiant partagé',
      heroDesc:
        'À chaque paiement Apple Pay, votre iPhone ouvre Eparnio pré-rempli avec le montant et le marchand. Il ne reste qu’à valider en 1 tap !',
      linkHeading: 'Votre lien Quick-Add',
      copied: 'Copié !',
      copyLink: 'Copier le lien',
      testButton: 'Tester',
      iosHeading: 'Configuration iPhone (Raccourcis iOS — 1 min)',
      step1: 'Ouvrez l’app Raccourcis → onglet Automatisation → +.',
      step2: 'Choisissez Transaction (Apple Pay / Wallet) puis Exécuter immédiatement.',
      step3: 'Ajoutez l’action Ouvrir des URL et collez le lien ci-dessus.',
      step4: 'Insérez les variables Montant après amount= et Commerçant après label=.',
      androidNote:
        'Sur Android : vous pouvez aussi partager directement un SMS bancaire vers Eparnio depuis le menu Partager, ou faire un appui long sur l’icône Eparnio → Dépense rapide.'
    },
    envelopeSavingsTransfer: {
      title: 'Transfert Enveloppe ↔ Épargne',
      directionAria: 'Sens du transfert',
      toSavingsTab: 'Enveloppe → Épargne',
      toEnvelopeTab: 'Épargne → Enveloppe',
      sourceEnvelopeLabel: 'Enveloppe source',
      targetEnvelopeLabel: 'Enveloppe destinataire',
      sourceGoalLabel: 'Objectif d’épargne source',
      targetGoalLabel: 'Objectif d’épargne destinataire',
      amountLabel: 'Montant à transférer',
      availableMax: 'Disponible : {{amount}}',
      allChip: 'Tout',
      previewTitle: 'Aperçu après transfert',
      zeroBasedPreserved: 'Base Zéro préservée',
      submit: 'Transférer',
      submitting: 'Transfert...',
      emptyState: 'Créez au moins une enveloppe variable et un objectif d’épargne pour effectuer un transfert.',
      missingSelection: 'Sélectionnez une enveloppe et un objectif d’épargne.',
      invalidAmount: 'Saisissez un montant compris entre 0,01 € et {{max}}.',
      transferToSavingsCta: 'Transférer vers une épargne',
      coverFromSavingsCta: 'Puiser dans un objectif d’épargne',
      successToast: 'Transfert effectué avec succès'
    },
    reorder: {
      action: 'Réorganiser',
      done: 'Terminer',
      startAria: 'Réorganiser les enveloppes',
      doneAria: 'Terminer la réorganisation',
      dragHandleTitle: 'Maintenir et glisser pour réorganiser',
      dragHandleAria: 'Réorganiser {{name}} (glisser ou utiliser les flèches)'
    },
    pwa: {
      offline: 'Mode hors-ligne',
      offlinePending: 'Mode hors-ligne — {{count}} action(s) en attente',
      pendingSync: '{{count}} action(s) en attente de synchronisation',
      syncing: 'Synchro...',
      syncNow: 'Synchroniser',
      pullToRefresh: 'Tirer pour actualiser',
      releaseToRefresh: 'Relâcher pour actualiser',
      refreshing: 'Actualisation...',
      conflictsCount: '{{count}} conflit(s) de synchronisation',
      openQueueAria: 'Voir le détail de la file de synchronisation',
      queueTitle: 'File de synchronisation',
      queueEmpty: 'Toutes vos actions sont synchronisées.',
      queuePendingSection: 'En attente ({{count}})',
      queueConflictSection: 'Conflits & erreurs ({{count}})',
      queueStatusPending: 'En attente',
      queueStatusConflict: 'Conflit',
      queueStatusFailed: 'Échec',
      queueRetry: 'Réessayer',
      queueDiscard: 'Supprimer',
      queueDefaultLabel: 'Modification hors-ligne',
      queueErrorClosedPeriod: 'Période clôturée ou verrouillée',
      queueErrorNotFound: 'Élément introuvable (supprimé entre-temps)',
      queueErrorConflict: 'Conflit avec les données du serveur',
      queueErrorGeneric: 'Erreur lors de la synchronisation',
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
      secondaryDesc: 'Créer un budget variable',
      voice: 'Dicter',
      scan: 'Scanner',
      transfer: 'Transférer',
      addExpense: 'Ajouter une dépense',
      addAccount: 'Ajouter un compte'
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
      GENERIC: 'Une erreur est survenue',
      periodLoadFailed: 'Impossible de charger cette période budgétaire.',
      periodLoading: 'Période budgétaire en cours de chargement, réessayez dans un instant.',
      budgetNotFound: 'Espace budgétaire introuvable, réessayez dans un instant.'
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
    revenuesReservoir: {
      title: 'Revenus du mois',
      checkedCount: '{{paid}}/{{total}} pointés · Gérer',
      empty: 'Aucun revenu saisi · Ajouter'
    },
    subViews: {
      aujourdhui: "Aujourd'hui",
      synthese: 'Synthèse',
      calendrier: 'Calendrier',
      patrimoine: 'Patrimoine'
    },
    savingsSubViews: {
      objectifs: 'Objectifs',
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
      emptySubtitle: 'Ajoutez votre salaire ou vos apports pour initialiser le calcul Base Zéro.',
      createFirstCta: 'Saisir mon premier revenu'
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
      pendingStatus: 'Attribuez chaque euro à une dépense, enveloppe ou épargne.',
      heading: 'Restant à répartir',
      overAllocatedBadge: 'Sur-allocation',
      adjustEnvelopes: 'Ajuster les enveloppes',
      adjustFixed: 'Ajuster les charges fixes',
      adjustSavings: 'Ajuster l’épargne',
      assignEnvelopeError: 'Impossible d’affecter ce reliquat pour le moment. Réessayez.',
      assignGoalError: 'Impossible de verser ce reliquat sur l’objectif. Réessayez.'
    }
  },
  envelopes: {
    title: 'Les enveloppes',
    openEnvelopeAria: 'Ouvrir l’enveloppe {{name}}',
    quickAddExpenseAria: 'Ajouter une dépense dans {{name}}',
    remainingInEnvelopes: 'Reste dans les enveloppes',
    allocatedLabel: 'Budget alloué : ',
    spentLabel: 'Dépensé : ',
    rolloverBadge: '+ {{amount}} reportés',
    rolloverAmount: '{{sign}}{{amount}} reportés',
    overBudgetBadge: 'Dépassée',
    almostEmptyBadge: 'Presque vide',
    emptyBadge: 'Vide',
    coverOverspendCta: 'Combler',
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
  },
  microCoach: {
    dismissAria: 'Fermer cette astuce',
    resetButton: 'Réafficher les astuces',
    resetDone: 'Les astuces contextuelles s’afficheront à nouveau.',
    actions: {
      cover: 'Combler',
      allocate: 'Répartir',
      discover: 'Découvrir',
      viewProrata: 'Voir le prorata',
      transfer: 'Transférer'
    },
    tips: {
      first_overspend:
        'Pas de panique : en Base Zéro, tu peux piocher dans une autre enveloppe avec Combler.',
      first_unallocated_income:
        'Il reste {{amount}} sans mission : place-les dans une enveloppe ou en épargne pour viser 0 €.',
      fab_long_press:
        'Astuce : maintiens le bouton + appuyé pour dicter ou scanner un ticket.',
      keypad_calculator:
        'Besoin d’additionner 2 articles ? Tape directement 12+8 sur le pavé numérique.',
      reimbursement_hint:
        'Tu avances des frais ? Active « Remboursement attendu » dans les options avancées.',
      split_expense_hint:
        'Un ticket qui mêle plusieurs catégories ? Utilise « Fractionner » dans les options.',
      fixed_charge_check:
        'Tape sur ✓ quand un prélèvement est passé sur ton compte pour garder ton solde juste.',
      shared_budget_split:
        'Les pastilles de couleur montrent qui a payé quoi — et tu peux calculer le prorata.',
      month_closing_hint:
        'Fin de mois proche : tu peux clôturer ton cycle et basculer tes restes en épargne.',
      envelope_rollover_hint:
        'Tu veux garder ce qu’il reste pour le mois prochain ? Active le report dans ses réglages.',
      envelope_to_savings_hint:
        'Il te reste du budget en fin de mois ? Transfère-le directement vers un objectif d’épargne.',
      subscriptions_hint:
        'Marque tes charges fixes récurrentes comme « Abonnement » pour voir leur coût annuel.',
      goal_asset_link_hint:
        'Lie un objectif d’épargne à un compte pour suivre ton patrimoine net sans double comptage.',
      privacy_mode_hint:
        'En public ? Active le Mode Discret (ou Alt+H) pour flouter tous tes montants instantanément.',
      command_palette_hint:
        'Cherche une dépense sur tous tes mois ou lance une action rapide depuis la loupe 🔍.',
      detailed_mode_hint:
        'Envie de plus de graphiques et d’indicateurs ? Passe en Mode Détaillé en haut de Synthèse.',
      period_swipe_hint:
        'Glisse à gauche ou à droite sur le sélecteur de mois pour naviguer dans ton historique.',
      offline_mode_hint:
        'Pas de réseau ? Continue à noter tes dépenses, Eparnio synchronisera tout au retour de la connexion.'
    }
  }
} as const;

export type TranslationSchema = typeof fr;
