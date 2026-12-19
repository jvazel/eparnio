import type { LanguageCode } from '../../types/budget.types';

export type SplashTipCategory =
  | 'method'
  | 'productivity'
  | 'automation'
  | 'sharing'
  | 'comfort'
  | 'security';

export interface SplashTip {
  id: string;
  category: SplashTipCategory;
  title: string;
  body: string;
}

export interface SplashTipCategoryMeta {
  emoji: string;
  label: Record<LanguageCode, string>;
  badgeClassName: string;
}

export const LAST_SPLASH_TIP_STORAGE_KEY = 'eparnio:lastSplashTipIndex';

export const SPLASH_CATEGORY_META: Record<SplashTipCategory, SplashTipCategoryMeta> = {
  method: {
    emoji: '🎯',
    label: { fr: 'Méthode & Pilotage', en: 'Method & Insights' },
    badgeClassName:
      'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
  },
  productivity: {
    emoji: '⚡',
    label: { fr: 'Saisie rapide', en: 'Quick Entry' },
    badgeClassName: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
  },
  automation: {
    emoji: '🔄',
    label: { fr: 'Automatisation', en: 'Automation' },
    badgeClassName:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
  },
  sharing: {
    emoji: '👥',
    label: { fr: 'Partage & Mobilité', en: 'Sharing & Mobility' },
    badgeClassName: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
  },
  comfort: {
    emoji: '✨',
    label: { fr: 'Confort & Gestes', en: 'Comfort & Gestures' },
    badgeClassName: 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300'
  },
  security: {
    emoji: '🔐',
    label: { fr: 'Sécurité & Données', en: 'Security & Data' },
    badgeClassName: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
  }
};

export const SPLASH_COPY: Record<
  LanguageCode,
  {
    connecting: string;
    wakingUp: string;
    tapForNext: string;
    ariaLoading: string;
  }
> = {
  fr: {
    connecting: 'Connexion à votre espace…',
    wakingUp: 'Le serveur se réveille, encore quelques secondes…',
    tapForNext: 'Toucher pour une autre astuce',
    ariaLoading: 'Chargement de votre espace Eparnio'
  },
  en: {
    connecting: 'Connecting to your workspace…',
    wakingUp: 'Waking up the server, just a few more seconds…',
    tapForNext: 'Tap for another tip',
    ariaLoading: 'Loading your Eparnio workspace'
  }
};

const SPLASH_TIPS_FR: SplashTip[] = [
  {
    id: 'zero-based',
    category: 'method',
    title: 'Budget Base Zéro',
    body: 'Attribuez chaque euro de vos revenus (charges, enveloppes ou épargne) jusqu’à 0 € restant : chaque euro a une mission.'
  },
  {
    id: 'unified-dashboard',
    category: 'method',
    title: 'Tableau de bord Budget unifié',
    body: 'Dans l’onglet Budget, touchez vos 3 cartes clés pour explorer en détail (50/30/20, Burn Rate, Tendances) ou dépliez les analyses.'
  },
  {
    id: 'month-closing',
    category: 'method',
    title: 'Clôture de fin de mois',
    body: 'À la fin du cycle, clôturez votre mois en mode Stories pour faire le bilan et verrouiller la période (rouvrable en 1 tap).'
  },
  {
    id: 'annual-wrapped',
    category: 'method',
    title: 'Bilan annuel (Wrapped)',
    body: 'Retrouvez votre rétrospective et votre extraction annuelle dans Outils & Bilans pour visualiser toute votre année en un coup d’œil.'
  },
  {
    id: 'what-if-simulator',
    category: 'method',
    title: 'Simulateur « Et si… ? »',
    body: 'Testez l’impact d’un nouvel achat, d’une hausse de salaire ou d’une nouvelle charge avant de modifier votre vrai budget.'
  },
  {
    id: 'predictions-calibration',
    category: 'method',
    title: 'Prédictions & Calibrage',
    body: 'Dans Outils & Bilans, anticipez votre atterrissage de fin de mois, calibrez vos plafonds Base Zéro et repérez vos récurrences cachées.'
  },
  {
    id: 'bank-check',
    category: 'method',
    title: 'Pointage bancaire (✓)',
    body: 'Pointez vos opérations déjà passées en banque ou utilisez le rapprochement bancaire guidé pour vérifier votre solde réel en compte.'
  },
  {
    id: 'command-palette',
    category: 'productivity',
    title: 'Palette rapide (⌘K)',
    body: 'Touchez la loupe 🔍 (ou ⌘K sur ordinateur) pour rechercher une dépense sur plusieurs mois ou lancer 21 actions rapides.'
  },
  {
    id: 'voice-ocr',
    category: 'productivity',
    title: 'Dictée vocale & Scan OCR',
    body: 'Maintenez le bouton central « + » pour dicter une dépense, scanner un ticket (100 % local) ou transférer vers votre épargne.'
  },
  {
    id: 'split-receipt',
    category: 'productivity',
    title: 'Tickets fractionnés (Split)',
    body: 'Un ticket de caisse couvre plusieurs catégories ? Utilisez l’option Fractionner dans les options avancées de saisie.'
  },
  {
    id: 'expected-reimbursements',
    category: 'productivity',
    title: 'Remboursements attendus',
    body: 'Vous avancez des frais ? Marquez la dépense « Remboursement attendu » : votre enveloppe sera recréditée dès réception, sans fausser vos revenus.'
  },
  {
    id: 'payee-rules',
    category: 'productivity',
    title: 'Règles d’auto-catégorisation',
    body: 'Créez des règles par commerçant ou par montant pour qu’Eparnio pré-sélectionne automatiquement la bonne enveloppe lors de vos saisies.'
  },
  {
    id: 'cover-envelope',
    category: 'productivity',
    title: 'Combler une enveloppe',
    body: 'Une enveloppe dépasse ? Utilisez « Combler » pour transférer du budget depuis une autre enveloppe sans déséquilibrer votre Base Zéro.'
  },
  {
    id: 'subscriptions-simulator',
    category: 'automation',
    title: 'Abonnements & résiliation',
    body: 'Consultez la vue Abonnements pour repérer vos charges récurrentes et simuler vos économies annuelles en cas de résiliation.'
  },
  {
    id: 'recurrence-rollover',
    category: 'automation',
    title: 'Reconduction & Rollover',
    body: 'Vos charges récurrentes se reconduisent automatiquement chaque mois, et vous pouvez choisir de reporter le solde d’une enveloppe.'
  },
  {
    id: 'budget-templates',
    category: 'automation',
    title: 'Scénarios de budget',
    body: 'Enregistrez des modèles (mois classique, vacances, mois serré) pour pré-remplir un nouveau mois en un tap.'
  },
  {
    id: 'net-worth',
    category: 'automation',
    title: 'Patrimoine Net',
    body: 'Suivez vos actifs et passifs dans l’onglet Épargne et liez-les à vos objectifs d’épargne sans jamais les compter en double.'
  },
  {
    id: 'shared-budget',
    category: 'sharing',
    title: 'Budget partagé',
    body: 'Basculez en 1 tap entre budget perso et commun, invitez par QR Code et calculez la répartition équitable en 50/50 ou au prorata.'
  },
  {
    id: 'custom-cycle',
    category: 'sharing',
    title: 'Cycle sur mesure',
    body: 'Payé le 25 ou le 28 ? Personnalisez votre jour de début de cycle budgétaire dans les paramètres de votre espace.'
  },
  {
    id: 'privacy-mode',
    category: 'security',
    title: 'Mode Discret',
    body: 'En public ? Activez le Mode Discret depuis les paramètres de votre profil (ou Alt+H sur ordinateur) pour flouter tous vos montants.'
  },
  {
    id: 'offline-sovereignty',
    category: 'sharing',
    title: 'Hors-ligne & Souveraineté',
    body: 'Saisissez vos dépenses même sans réseau (synchro automatique au retour) et exportez vos données en JSON, CSV ou PDF à tout moment.'
  },
  {
    id: 'mini-calculator',
    category: 'comfort',
    title: 'Mini-calculatrice intégrée',
    body: 'Besoin d’additionner deux montants ? Utilisez directement les touches + et − du pavé numérique tactile sans quitter l’application.'
  },
  {
    id: 'express-undo',
    category: 'comfort',
    title: 'Annulation express (Undo)',
    body: 'Une dépense supprimée par erreur ? Le bouton « Annuler » reste disponible pendant 5 secondes pour revenir immédiatement en arrière.'
  },
  {
    id: 'notes-tags',
    category: 'comfort',
    title: 'Notes & Tags (#)',
    body: 'Ajoutez des tags (ex. #vacances, #voiture) dans les options avancées d’une dépense pour regrouper et retrouver facilement vos frais liés.'
  },
  {
    id: 'quick-month-picker',
    category: 'comfort',
    title: 'Navigation rapide entre les mois',
    body: 'Touchez le nom du mois dans le sélecteur en haut de l’écran pour sauter directement à n’importe quelle période ou année.'
  },
  {
    id: 'pull-to-refresh',
    category: 'comfort',
    title: 'Actualisation au geste',
    body: 'Tirez l’écran vers le bas (Pull-to-Refresh) sur mobile pour rafraîchir instantanément votre budget et vos enveloppes.'
  },
  {
    id: 'burn-rate',
    category: 'method',
    title: 'Burn Rate & Budget quotidien',
    body: 'Dans l’onglet Budget, surveillez votre rythme de dépense et votre budget quotidien pour savoir combien dépenser par jour jusqu’à la fin du mois.'
  },
  {
    id: 'forecast-calendar',
    category: 'method',
    title: 'Calendrier prévisionnel',
    body: 'Consultez la vue Calendrier dans l’onglet Budget pour anticiper vos prochaines échéances de charges fixes et éviter les surprises.'
  },
  {
    id: 'envelope-to-savings',
    category: 'automation',
    title: 'Surplus d’enveloppe vers Épargne',
    body: 'Il vous reste du budget dans une enveloppe en fin de mois ? Transférez le surplus directement vers l’un de vos objectifs d’épargne.'
  },
  {
    id: 'csv-ofx-import',
    category: 'security',
    title: 'Import CSV / OFX',
    body: 'Envie de rattraper plusieurs dépenses d’un coup ? Importez un relevé bancaire au format CSV ou OFX depuis les outils du budget.'
  },
  {
    id: 'biometrics-recovery',
    category: 'security',
    title: 'Biométrie & Clé de récupération',
    body: 'Activez la connexion biométrique (Face ID / empreinte) dans votre profil et gardez votre clé de récupération en lieu sûr.'
  },
  {
    id: 'serenity-index',
    category: 'method',
    title: 'Indice de Sérénité',
    body: 'Consultez votre pastille de Sérénité en haut de l’onglet Budget pour évaluer d’un coup d’œil l’équilibre global de votre mois.'
  },
  {
    id: 'projection-impact',
    category: 'method',
    title: 'Projection de vos objectifs',
    body: 'Dans l’onglet Épargne, simulez l’impact d’un versement mensuel supplémentaire pour voir combien de mois vous gagnez sur votre objectif.'
  },
  {
    id: 'quick-favorites',
    category: 'productivity',
    title: 'Favoris 1-Tap',
    body: 'Enregistrez vos dépenses habituelles (café, boulangerie, transport) en favoris pour les saisir en 1 seconde chrono.'
  },
  {
    id: 'bulk-check',
    category: 'productivity',
    title: 'Pointage groupé',
    body: 'Plusieurs charges fixes viennent de passer en banque ? Utilisez le pointage groupé pour les valider toutes d’un seul geste.'
  },
  {
    id: 'income-reservoir',
    category: 'comfort',
    title: 'Réservoir Revenus en 1 tap',
    body: 'Accédez à tous vos revenus du mois directement depuis la carte « Revenus du mois » en tête de l’onglet Budget.'
  },
  {
    id: 'nav-alert-badges',
    category: 'comfort',
    title: 'Pastilles d’alerte discrètes',
    body: 'Une pastille ambre ou rouge sur la barre du bas vous alerte dès qu’une enveloppe atteint 85 % ou qu’une charge fixe arrive sous 48 h.'
  },
  {
    id: 'default-tab',
    category: 'comfort',
    title: 'Onglet d’ouverture sur mesure',
    body: 'Vous préférez arriver directement sur vos Enveloppes ? Choisissez votre onglet par défaut dans les paramètres de votre profil.'
  },
  {
    id: 'dark-mode-language',
    category: 'comfort',
    title: 'Thème sombre & FR / EN',
    body: 'Basculez entre thème clair, sombre ou automatique, et changez la langue de l’application (Français / English) à tout moment.'
  },
  {
    id: 'shared-activity-feed',
    category: 'sharing',
    title: 'Fil d’activité partagé',
    body: 'Sur un budget commun, touchez la cloche 🔔 en haut à droite pour suivre en temps réel qui a ajouté ou modifié une opération.'
  },
  {
    id: 'pwa-install-widgets',
    category: 'sharing',
    title: 'Écran d’accueil & Raccourcis',
    body: 'Ajoutez Eparnio à votre écran d’accueil (PWA ou Android) et profitez des raccourcis Apple Pay / widgets pour saisir sans friction.'
  }
];

const SPLASH_TIPS_EN: SplashTip[] = [
  {
    id: 'zero-based',
    category: 'method',
    title: 'Zero-Based Budget',
    body: 'Assign every euro of your income (bills, envelopes or savings) down to €0 remaining: every euro has a job.'
  },
  {
    id: 'unified-dashboard',
    category: 'method',
    title: 'Unified Budget Dashboard',
    body: 'In the Budget tab, tap any of your 3 key cards to drill down (50/30/20, Burn Rate, Trends) or expand the analytics section.'
  },
  {
    id: 'month-closing',
    category: 'method',
    title: 'End-of-Month Closing',
    body: 'At the end of your cycle, close the month in Stories mode to review your results and lock the period (reopenable in 1 tap).'
  },
  {
    id: 'annual-wrapped',
    category: 'method',
    title: 'Annual Review (Wrapped)',
    body: 'Find your yearly retrospective and annual export in Tools & Reviews to see your entire year at a glance.'
  },
  {
    id: 'what-if-simulator',
    category: 'method',
    title: '“What If…?” Simulator',
    body: 'Test the impact of a new purchase, raise, or recurring bill before touching your real budget.'
  },
  {
    id: 'predictions-calibration',
    category: 'method',
    title: 'Predictions & Calibration',
    body: 'In Tools & Reviews, forecast your end-of-month landing, calibrate your Base Zero ceilings, and spot hidden recurring expenses.'
  },
  {
    id: 'bank-check',
    category: 'method',
    title: 'Bank Checkmark (✓)',
    body: 'Check off cleared transactions or use guided bank reconciliation to verify your real estimated account balance.'
  },
  {
    id: 'command-palette',
    category: 'productivity',
    title: 'Quick Palette (⌘K)',
    body: 'Tap the magnifying glass 🔍 (or ⌘K on desktop) to search expenses across months or trigger 21 quick actions.'
  },
  {
    id: 'voice-ocr',
    category: 'productivity',
    title: 'Voice Input & Local OCR',
    body: 'Long-press the central “+” button to dictate an expense, scan a receipt (100% local), or transfer to savings.'
  },
  {
    id: 'split-receipt',
    category: 'productivity',
    title: 'Split Receipts',
    body: 'One receipt covering multiple categories? Enable Split inside the advanced options when adding an expense.'
  },
  {
    id: 'expected-reimbursements',
    category: 'productivity',
    title: 'Expected Reimbursements',
    body: 'Advancing money for someone? Mark it as “Expected reimbursement”: your envelope is credited back upon receipt without inflating income.'
  },
  {
    id: 'payee-rules',
    category: 'productivity',
    title: 'Auto-Categorization Rules',
    body: 'Create payee or amount rules so Eparnio automatically pre-selects the right envelope whenever you log a transaction.'
  },
  {
    id: 'cover-envelope',
    category: 'productivity',
    title: 'Cover an Overspent Envelope',
    body: 'Going over budget in one envelope? Use “Cover” to move funds from another envelope without breaking your Zero-Based Budget.'
  },
  {
    id: 'subscriptions-simulator',
    category: 'automation',
    title: 'Subscriptions & Cancellation',
    body: 'Open the Subscriptions view to spot recurring charges and simulate how much you would save per year by cancelling one.'
  },
  {
    id: 'recurrence-rollover',
    category: 'automation',
    title: 'Auto-Carryover & Rollover',
    body: 'Recurring bills carry over automatically each month, and you can choose to roll over an envelope’s remaining balance.'
  },
  {
    id: 'budget-templates',
    category: 'automation',
    title: 'Budget Scenarios',
    body: 'Save templates (normal month, holiday month, tight month) to pre-fill a new month in a single tap.'
  },
  {
    id: 'net-worth',
    category: 'automation',
    title: 'Net Worth Tracking',
    body: 'Track your assets and liabilities in the Savings tab and link them to savings goals without ever double-counting.'
  },
  {
    id: 'shared-budget',
    category: 'sharing',
    title: 'Shared Budgets',
    body: 'Switch between personal and shared budgets in 1 tap, invite via QR Code, and split fairly 50/50 or pro-rata by income.'
  },
  {
    id: 'custom-cycle',
    category: 'sharing',
    title: 'Custom Payday Cycle',
    body: 'Paid on the 25th or 28th? Customize your budget cycle start day in your workspace settings.'
  },
  {
    id: 'privacy-mode',
    category: 'security',
    title: 'Privacy Mode',
    body: 'In public? Enable Privacy Mode from your profile settings (or press Alt+H on desktop) to blur all amounts instantly.'
  },
  {
    id: 'offline-sovereignty',
    category: 'sharing',
    title: 'Offline-First & Sovereignty',
    body: 'Log expenses even without a connection (auto-syncs when back online) and export all your data to JSON, CSV or PDF anytime.'
  },
  {
    id: 'mini-calculator',
    category: 'comfort',
    title: 'Built-in Mini Calculator',
    body: 'Need to add two amounts? Use the + and − keys directly on the touch keypad without leaving the app.'
  },
  {
    id: 'express-undo',
    category: 'comfort',
    title: 'Express Undo',
    body: 'Deleted an expense by mistake? The “Undo” button stays available for 5 seconds to roll back immediately.'
  },
  {
    id: 'notes-tags',
    category: 'comfort',
    title: 'Notes & Tags (#)',
    body: 'Add #tags (e.g. #holiday, #car) in the advanced options of an expense to group and filter related spending easily.'
  },
  {
    id: 'quick-month-picker',
    category: 'comfort',
    title: 'Quick Month Jump',
    body: 'Tap the month label in the top period selector to jump directly to any month or year.'
  },
  {
    id: 'pull-to-refresh',
    category: 'comfort',
    title: 'Pull-to-Refresh',
    body: 'Pull down on mobile to instantly refresh your budget period and envelopes.'
  },
  {
    id: 'burn-rate',
    category: 'method',
    title: 'Burn Rate & Daily Budget',
    body: 'In the Budget tab, monitor your spending pace and daily budget to know how much you can spend per day until month-end.'
  },
  {
    id: 'forecast-calendar',
    category: 'method',
    title: 'Forecast Calendar',
    body: 'Check the Calendar view in the Budget tab to anticipate upcoming fixed bills and avoid cash-flow surprises.'
  },
  {
    id: 'envelope-to-savings',
    category: 'automation',
    title: 'Envelope Surplus to Savings',
    body: 'Leftover money in an envelope at month-end? Transfer the surplus straight into one of your savings goals.'
  },
  {
    id: 'csv-ofx-import',
    category: 'security',
    title: 'CSV / OFX Import',
    body: 'Need to catch up on several expenses at once? Import a CSV or OFX bank statement from your budget tools.'
  },
  {
    id: 'biometrics-recovery',
    category: 'security',
    title: 'Biometrics & Recovery Key',
    body: 'Enable biometric sign-in (Face ID / fingerprint) in your profile and keep your recovery key somewhere safe.'
  },
  {
    id: 'serenity-index',
    category: 'method',
    title: 'Serenity Index',
    body: 'Check your Serenity pill at the top of the Budget tab to gauge your overall monthly financial balance at a glance.'
  },
  {
    id: 'projection-impact',
    category: 'method',
    title: 'Savings Goal Projection',
    body: 'In the Savings tab, simulate adding a little extra each month to see how many months sooner you’ll reach your goal.'
  },
  {
    id: 'quick-favorites',
    category: 'productivity',
    title: '1-Tap Favorites',
    body: 'Save your most frequent purchases (coffee, bakery, transit) as favorites to log them in a single tap.'
  },
  {
    id: 'bulk-check',
    category: 'productivity',
    title: 'Bulk Check-Off',
    body: 'Several fixed bills just cleared your bank? Use bulk check-off to mark them all as paid in one go.'
  },
  {
    id: 'income-reservoir',
    category: 'comfort',
    title: '1-Tap Income Reservoir',
    body: 'Open all your monthly incomes directly from the “Monthly Income” card at the top of the Budget tab.'
  },
  {
    id: 'nav-alert-badges',
    category: 'comfort',
    title: 'Smart Alert Badges',
    body: 'A subtle amber or red dot on the bottom bar warns you when an envelope passes 85% or a fixed bill is due within 48h.'
  },
  {
    id: 'default-tab',
    category: 'comfort',
    title: 'Custom Startup Tab',
    body: 'Prefer landing straight on your Envelopes? Pick your default opening tab anytime in your profile settings.'
  },
  {
    id: 'dark-mode-language',
    category: 'comfort',
    title: 'Dark Mode & FR / EN',
    body: 'Switch between light, dark, or system theme and toggle the app language (French / English) whenever you like.'
  },
  {
    id: 'shared-activity-feed',
    category: 'sharing',
    title: 'Live Shared Activity Feed',
    body: 'In a shared budget, tap the bell 🔔 at the top right to see in real time who added or updated a transaction.'
  },
  {
    id: 'pwa-install-widgets',
    category: 'sharing',
    title: 'Home Screen & Shortcuts',
    body: 'Install Eparnio on your home screen (PWA or Android) and use Apple Pay shortcuts or widgets for frictionless entry.'
  }
];

export function getSplashTips(lang: LanguageCode): SplashTip[] {
  return lang === 'en' ? SPLASH_TIPS_EN : SPLASH_TIPS_FR;
}

export function getNextSplashTipIndex(total: number): number {
  if (total <= 0) return 0;
  try {
    const raw = window.localStorage.getItem(LAST_SPLASH_TIP_STORAGE_KEY);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : Number.NaN;
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < total) {
      return (parsed + 1) % total;
    }
  } catch {
    // Ignorer les erreurs de stockage privé.
  }
  return 0;
}

export function saveLastSplashTipIndex(index: number): void {
  try {
    window.localStorage.setItem(LAST_SPLASH_TIP_STORAGE_KEY, String(index));
  } catch {
    // Ignorer les erreurs de stockage privé.
  }
}
