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
    id: 'essential-detailed',
    category: 'method',
    title: 'Mode Essentiel / Détaillé',
    body: 'Dans l’onglet Budget, passez du Mode Essentiel (3 cartes clés) au Mode Détaillé pour personnaliser vos indicateurs de santé et tendances.'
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
    id: 'bank-check',
    category: 'method',
    title: 'Pointage bancaire (✓)',
    body: 'Pointez vos revenus et charges fixes déjà passés en banque pour connaître votre solde estimé réel en compte.'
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
    body: 'Ajoutez une dépense à la voix ou en scannant un ticket : tout est traité localement sur votre appareil.'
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
    body: 'Créez des règles par commerçant pour qu’Eparnio pré-sélectionne automatiquement la bonne enveloppe lors de vos saisies.'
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
    body: 'Suivez vos actifs et passifs dans l’onglet Budget et liez-les à vos objectifs d’épargne sans jamais les compter en double.'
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
    id: 'essential-detailed',
    category: 'method',
    title: 'Essential / Detailed Mode',
    body: 'In the Budget tab, switch between Essential Mode (3 key cards) and Detailed Mode to customize your health and trend widgets.'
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
    id: 'bank-check',
    category: 'method',
    title: 'Bank Checkmark (✓)',
    body: 'Check off incomes and fixed bills that have cleared your bank to track your real estimated account balance.'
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
    body: 'Add an expense by voice or by scanning a receipt: everything is processed locally on your device.'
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
    body: 'Create payee rules so Eparnio automatically pre-selects the right envelope whenever you log a recurring merchant.'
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
    body: 'Track your assets and liabilities in the Budget tab and link them to savings goals without ever double-counting.'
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
