# Eparnio — Documentation & Configuration Racine

> Export généré automatiquement pour NotebookLM — **15 fichiers**.

## Table des matières

- `.agents/skills/eparnio-feature-workflow/SKILL.md`
- `.agents/skills/eparnio-mobile-ui/SKILL.md`
- `.github/workflows/ci.yml`
- `AGENTS.md`
- `ANDROID_APK_GUIDE.md`
- `ARCHITECTURE.md`
- `DEPLOY_GUIDE.md`
- `README.md`
- `ROADMAP.md`
- `SPECIFICATIONS_EPARNIO.md`
- `USER_GUIDE.md`
- `docker-compose.yml`
- `docs/roadmap-archive/ROADMAP_ETAPES_1_164.md`
- `package.json`
- `playwright.config.ts`

---

## `.agents/skills/eparnio-feature-workflow/SKILL.md`

````md
---
name: eparnio-feature-workflow
description: >-
  Procédure standard de bout en bout (Backend MongoDB/Express + Frontend React Mobile-First + Vérification)
  pour développer, modifier ou valider une fonctionnalité ou une étape de la ROADMAP dans le projet Eparnio.
  Activer ce skill dès que l'utilisateur demande d'implémenter une fonctionnalité, un écran ou une étape de ROADMAP.md.
---

# Workflow de Développement Eparnio (End-to-End)

Suivre ces 4 étapes dans l'ordre pour chaque fonctionnalité ou étape de `ROADMAP.md`.

## Étape 1 : Lecture du Contexte
1. Lire la section concernée dans [ROADMAP.md](../../../ROADMAP.md) pour identifier exactement les sous-tâches à livrer.
2. Vérifier le modèle de données et les endpoints attendus dans [ARCHITECTURE.md](../../../ARCHITECTURE.md).
3. Vérifier les règles métier et parcours utilisateur dans [SPECIFICATIONS_EPARNIO.md](../../../SPECIFICATIONS_EPARNIO.md).

## Étape 2 : Implémentation Backend (`backend/`)
1. **Modèles (`src/models/`) :** Créer ou mettre à jour le schéma Mongoose et ses index.
2. **Validation (`src/validators/` ou dans les routes) :** Écrire les schémas Zod pour `body`, `params` et `query`.
3. **Services (`src/services/`) :** Implémenter la logique métier et s'assurer que les agrégats `BudgetPeriod.summary` (`remainingToAllocate` et `remainingToLive`) sont recalculés à chaque changement d'enveloppe ou de transaction.
4. **Contrôleurs & Routes (`src/controllers/`, `src/routes/`) :** Exposer les routes REST protégées par JWT et vérifier l'appartenance de l'utilisateur au `Budget`.
5. **Tests Backend (`src/__tests__/`) :** Écrire les tests unitaires (services) et d'intégration API (Supertest + `mongodb-memory-server`) couvrant les cas nominaux, erreurs et invariants financiers.

## Étape 3 : Implémentation Frontend (`frontend/`)
1. **Types (`src/types/`) :** Aligner les interfaces TypeScript avec les réponses JSON du backend.
2. **Services API (`src/services/`) :** Ajouter les appels Axios et les hooks TanStack Query (avec invalidation automatique des queries `['period']`, `['envelopes']`, `['transactions']`, `['analytics']` après mutation).
3. **Interface Mobile-First (`src/features/` et `src/components/`) :** Activer et appliquer le skill `eparnio-mobile-ui` pour construire des écrans clairs, tactiles et adaptés au pouce.
4. **Navigation (`src/App.tsx` / `BottomNav.tsx`) :** Brancher les nouvelles routes ou modales `BottomSheet`.
5. **Tests Frontend (`src/__tests__/` ou `*.test.tsx`) :** Ajouter des tests Vitest + React Testing Library couvrant le rendu, les interactions utilisateur clés et le formatage financier.

## Étape 4 : Contrôle Qualité, Non-Régression & Couverture (Obligatoire)
1. Vérifier la compilation TypeScript stricte sur les deux sous-projets depuis la racine :
   `npm run typecheck` (exécute `tsc --noEmit` côté `backend/` et `frontend/`).
2. Exécuter l'intégralité des tests de non-régression et inspecter le rapport de couverture de code (`@vitest/coverage-v8`) depuis la racine :
   `npm run test:coverage`
   *Tous les tests précédents et nouveaux doivent passer à 100 %, sans baisse injustifiée de couverture.*
3. Vérifier si besoin le build complet (`npm run build`) et le démarrage simultané (`npm run dev`), sans laisser de fichiers temporaires inutiles.
4. Mettre à jour [ROADMAP.md](../../../ROADMAP.md) en cochant `[x]` les sous-tâches achevées et vérifiées.

````

---

## `.agents/skills/eparnio-mobile-ui/SKILL.md`

````md
---
name: eparnio-mobile-ui
description: >-
  Guide du Design System et de l'ergonomie Mobile-First d'Eparnio (calibré exactement sur les captures Finzee).
  Activer ce skill lors de la création ou modification de composants UI, cartes, jauges circulaires,
  tuiles pastel d'enveloppes, BottomSheet, pavé numérique, graphiques ou écrans dans frontend/.
---

# Design System & Ergonomie Mobile-First — Eparnio

L'interface d'**Eparnio** reprend l'identité visuelle des captures de référence : claire, chaleureuse, colorée par des tuiles pastel et des anneaux d'icônes, avec une lecture instantanée au pouce.

## 1. Palette de Couleurs & Design Tokens (Tailwind CSS)
* **Fond d'application :** `bg-[#F6F7FB]` (`bg-slate-50`).
* **Surface Cartes & Pilule Mois :** `bg-white rounded-2xl border border-slate-100/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)]`.
* **Violet Marque (Avatar, Onglet actif `BottomNav`, lien `Tout voir ▶`) :** `#7C3AED` / `#8B3DFF` (`violet-600`).
* **Bleu Action (FAB `+` bas-droite & Arc de jauge circulaire) :** `#1D7DFA` / `#3B82F6` (`blue-600` / `blue-500`).
* **Vert Pointage (Coche `✓` validée, épargne saine, Base Zéro `0 €`) :** `#22C55E` / `#10B981` (`emerald-500`).
* **Textes :** Principal `#111827` (`text-slate-900`), Secondaire/Dates `#6B7280` (`text-slate-500`).

### Palette Pastel des Enveloppes Variables (`PastelEnvelopeCard`)
Chaque enveloppe dispose d'un thème pastel doux (grille à 2 colonnes `grid-cols-2 gap-3`) :
* **Menthe :** fond `bg-[#CBEAD6]`, anneau `#16A34A`
* **Glacier :** fond `bg-[#D6F0F3]`, anneau `#06B6D4`
* **Rose Poudré :** fond `bg-[#F8D4E6]`, anneau `#EC4899`
* **Vanille :** fond `bg-[#FEF0C7]`, anneau `#F59E0B`
* **Lavande :** fond `bg-[#EDE9FE]`, anneau `#7C3AED`

## 2. Architecture Layout Commune (`MobileShell`)
* **Conteneur :** `max-w-md mx-auto min-h-dvh bg-[#F6F7FB] relative pb-28 shadow-xl` (centré sur desktop, plein écran sur mobile).
* **`TopHeader` :**
  * À gauche : Avatar rond violet (`w-10 h-10 rounded-full bg-[#8B3DFF]`) avec emoji + texte `Bonjour <Prénom>`.
  * À droite : Bouton rond blanc ombré (`w-10 h-10 rounded-full bg-white shadow-sm`) ouvrant le `BudgetSwitcher` (*Perso / Commun*) et les réglages.
* **`PeriodSelector` :** Grande pilule blanche (`rounded-2xl bg-white shadow-sm py-3 px-4 flex items-center justify-between`) avec boutons `<` et `>` ronds encadrant le mois (`Décembre 2025`).
* **Titre de vue centré :** `ⓘ <Nom de l'écran>` (`flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-700`).
* **`BottomNav` (5 onglets fixes en bas avec `safe-area-inset-bottom`) :**
  1. `Revenus`
  2. `Dépenses` (*Dépenses fixes*)
  3. `Enveloppes` (*Dépenses variables*)
  4. `Epargne`
  5. `Budget` (*Synthèse Base Zéro, Quotidien, Analyses & Budget Commun*)
  * Onglet actif en **violet (`text-violet-600`)**, inactif en **gris (`text-slate-400`)**.
* **`QuickAddButton` (FAB `+`) :** Bouton rond bleu vif (`w-14 h-14 rounded-full bg-[#1D7DFA] text-white shadow-lg`) positionné **en bas à droite** au-dessus de la `BottomNav` (`fixed bottom-20 right-4 z-30` à l'intérieur du gabarit `max-w-md`). Il crée l'élément principal de l'onglet actif (un revenu, une charge fixe, une **nouvelle enveloppe** sur l'onglet *Enveloppes*, ou un objectif d'épargne) et est **masqué sur l'onglet `Budget`**.

## 3. Composants Graphiques Clés (Fidèles aux Captures)
* **`RingGauge` (Jauge Circulaire `Dépenses` & `Enveloppes`) :**
  * Anneau SVG à bords arrondis (`strokeLinecap="round"`), piste gris clair `#E5E7EB`, arc bleu `#3B82F6` (ou rouge `#EF4444` si dépassement), montant `Reste à dépenser` / `Reste dans les enveloppes` centré en `tabular-nums font-bold text-xl text-slate-900`.
* **`DonutSummaryCard` (`Revenus` & `Epargne`) :**
  * En haut à gauche : `Total` + montant gras. En haut à droite (sur Revenus) : switch pilule `€ | %`.
  * En dessous : Donut coloré à gauche + légende à puces colorées et montants à droite.
* **`CheckableListCard` (Lignes `Historique des revenus` & `Historique des dépenses fixes`) :**
  * Carte blanche horizontale (`rounded-2xl bg-white p-3.5 shadow-sm relative flex items-center gap-3`).
  * À gauche : cercle blanc à bordure colorée contenant l'emoji (`💵`, `🍿`, `🚗`, `🏠`, `💧`, `⚡`).
  * Au centre : libellé gras + `Montant € - date` (ex. `19,99 € - 10 déc.`).
  * Sur le bord droit : pastille circulaire `✓` (grise si à venir, verte `#22C55E` si perçu/payé) + icône `🔄` si récurrent.
* **`PastelEnvelopeCard` (Cartes `Les enveloppes` en grille 2 colonnes) :**
  * Fond pastel arrondi (`rounded-2xl p-3.5`).
  * En-tête : badge circulaire blanc entouré d'un mini anneau de progression SVG coloré contenant l'emoji + nom en gras à droite.
  * Corps : 2 lignes avec puces colorées : puce bleue `Montant : X €` et puce rouge `Restant : Y €` (ou alerte rouge vif si dépassé).
* **`SavingsGoalCard` (Cartes `Historique des épargnes`) :**
  * Carte blanche (`rounded-2xl p-4 shadow-sm`) : icône cerclée + nom + menu `⋮`, `Objectif` & `Total epargné` alignés à droite, barre de progression fine colorée (`h-1.5 rounded-full`), pied avec `Epargne du mois` + chevron `⌄` + bouton rond `+` pastel assorti à la couleur du projet.
* **Cartes de l'onglet `Budget` (Capture *Budget*) :**
  * **`CashFlowSummaryCard` (`Entrées et sorties d'argent`) :** carte blanche listant 5 lignes séparées par `divide-y divide-slate-100` avec badge carré `rounded-xl` coloré à gauche et montant `tabular-nums` à droite (`Revenus` bleu, `Dépenses fixes` violet, `Dépenses variables` indigo, `Epargne` bleu ciel, et **`Restant`** avec badge `bg-emerald-50 text-emerald-600` et texte/montant en gras).
  * **`DailyBudgetCard` (`Gestion du budget quotidien`) :** carte blanche avec badge carré gris `ⓘ` à gauche et phrase dynamique `Il reste <span class="text-red-500 font-bold">X jours</span> avant la fin du mois & <span class="text-emerald-500 font-bold">Y €</span> à dépenser par jour!`.
  * **`AllocationDonutCard` (`Part des dépenses par rapport aux revenus`) :** Donut à 3 couleurs (`Fixe` violet `#8B5CF6`, `Variable` bleu `#3B82F6`, `Épargne` vert `#22C55E`) à gauche + légende à puces et pourcentages alignés à droite.

## 4. Formulaire de Saisie / Création (`CreationFormModal` — Capture *Ajouter une dépense fixe*)
Tous les formulaires d'ajout (revenu, dépense fixe, enveloppe, dépense variable, objectif d'épargne) adoptent cette mise en page exacte :
* **Fond & En-tête :** léger dégradé pastel très doux (`bg-gradient-to-b from-slate-50 via-blue-50/30 to-slate-50`), trio de bulles d'icônes colorées avec halo translucide centré en haut (ex. `🏠` bleu, `🚗` orange plus grand au centre, `📞` corail) + titre centré en gras.
* **Zone Montant Hero :** grand chiffre centré sans bordure (`text-5xl font-bold tabular-nums text-slate-900`) saisi via `NumericKeypad` + sous-titre en direct `Restant à répartir: X €` (ou `Restant dans l'enveloppe: X €`) en `text-sm text-slate-400 tabular-nums`.
* **Pile de cartes blanches (`rounded-2xl bg-white p-4 shadow-sm space-y-3`) :**
  1. **Nom :** label `Nom` + input sans bordure (`Nom de ma dépense`).
  2. **Date :** icône calendrier + label `Date` + date lisible (`10 décembre 2025`).
  3. **Récurrence (`Ajouter chaque mois`) :** case à cocher carrée `☐ Dépense récurrente` (pour revenus et charges fixes).
  4. **Apparence Icône :** aperçu en direct à gauche du cercle blanc entouré de la couleur sélectionnée contenant l'emoji (`💡`) + `Apparence / Icône` + invitation `Cliquez pour ajouter un emoji`.
  5. **Couleur de l'icône :** rangée de 11 pastilles rondes (`#FCE96A`, `#075985`, `#16A34A`, `#6EE7B7`, `#38BDF8`, `#4F46E5`, `#F472B6`, `#34D399`, `#FB923C`, `#F87171`, `#E879F9`) — la pastille active porte `ring-2 ring-slate-900 ring-offset-1`.
  6. *(Budget Commun uniquement)* **Payé par / Membre :** pastilles des membres.
* **CTA Validation :** grand bouton pleine largeur `w-full py-4 rounded-2xl bg-[#1D7DFA] text-white font-semibold shadow-sm` libellé `Ajouter`.

## 5. Sélecteur d'Espace Budget (`BudgetSwitcherOverlay`) & Modale de Partage (`ShareBudgetModal`)
* **Overlay plein écran (`BudgetSwitcherOverlay`) :** déclenché par le bouton portefeuille en haut à droite du `TopHeader` (`bg-slate-900/60 backdrop-blur-[2px]`), avec un bouton rond blanc `✕` (`w-10 h-10 rounded-full bg-white/90 text-slate-800`) en haut à droite et une pile de cartes en bas de l'écran :
  * **Carte active (`BudgetSpaceCard`) :** `bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 rounded-3xl p-5 text-white shadow-xl`. Affiche `Espace Budget :`, le nom en gras (`budget 1`), `Espace actuel` en bas à gauche (les cartes empilées en dessous affichent `Accéder` avec swipe horizontal gauche/droite), et 2 boutons ronds blanc cassé (`w-10 h-10 rounded-full bg-white/85 text-slate-800`) en haut à droite : **Partager** et **Menu `•••`**.
* **Modale de partage (`ShareBudgetModal`) :** carte centrée style sheet natif (`rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl overflow-hidden text-center`) affichant le titre *« Partagez votre espace Eparnio avec vos proches ! »*, le sous-titre *« Les transactions et le budget sont synchronisés en temps réel »*, puis 4 boutons pleine largeur (`min-h-12 text-indigo-700 font-medium divide-y divide-slate-200`) :
  1. `Envoyer par SMS`
  2. `Scanner le QR Code`
  3. `Copier l'URL d'invitation`
  4. `Annuler`

## 6. Typographie & Ergonomie Tactile
* **Chiffres alignés :** Tout montant financier (`€`) ou pourcentage porte impérativement `tabular-nums font-bold`.
* **Saisie d'une dépense variable au pouce :**
  * Taper sur une **`PastelEnvelopeCard`** ouvre son tiroir de détail (`EnvelopeDetailSheet` : budget alloué, restant, historique des dépenses de l'enveloppe et bouton d'ajout).
  * Le formulaire de saisie d'une dépense (`AddExpenseSheet`) reprend le gabarit ci-dessus (grand montant centré + `Restant dans l'enveloppe: X €`, cartes `Nom`, `Date`, `Payé par...` en budget commun) avec le **pavé numérique tactile (`NumericKeypad`)** intégré au tiroir (`rounded-t-3xl`).
* **Zones tactiles :** Hauteur minimale `44px` (`min-h-11`) pour chaque élément cliquable.


## 7. Sélecteurs & Listes Déroulantes (Interdiction des `<select>` natifs)
* **Ne jamais utiliser de `<select>` HTML natif** dans l'interface utilisateur.
* **Listes déroulantes (`DropdownSelect.tsx`) :** pour choisir un compte, un objectif ou une contrepartie :
  * Bouton déclencheur tactile (`w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-medium`), affichant icône, libellé, sous-libellé `tabular-nums` et chevron `ChevronDown` animé.
  * Menu déroulant flottant (`rounded-2xl bg-white dark:bg-slate-800 border shadow-xl max-h-48 overflow-y-auto divide-y`) avec coche `Check` violette sur l'élément actif.
* **Choix courts (`PillSelect.tsx`) :** pour 2 à 5 options visibles en un tap (ex. catégories, enveloppe cible), utiliser des pilules `rounded-full px-3 py-1.5 text-xs font-semibold` (actif : `bg-violet-600 text-white`, inactif : `bg-slate-100 dark:bg-slate-700`).

````

---

## `.github/workflows/ci.yml`

```yaml
name: CI — Eparnio

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]
  workflow_dispatch:

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  quality-and-tests:
    name: Typecheck, Tests, Build & Audit
    runs-on: ubuntu-latest
    timeout-minutes: 15

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: |
            package-lock.json
            backend/package-lock.json
            frontend/package-lock.json

      - name: Install dependencies
        run: |
          npm ci
          npm ci --prefix backend
          npm ci --prefix frontend

      - name: Typecheck (Backend & Frontend)
        run: npm run typecheck

      - name: Unit & API Tests with Coverage
        run: npm run test:coverage

      - name: Production Build (Backend & Frontend)
        run: npm run build

      - name: Security Audit (Production Dependencies)
        run: |
          npm audit --omit=dev --prefix backend
          npm audit --omit=dev --prefix frontend

  e2e:
    name: E2E Tests (Playwright)
    runs-on: ubuntu-latest
    needs: quality-and-tests
    timeout-minutes: 15

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: |
            package-lock.json
            backend/package-lock.json
            frontend/package-lock.json

      - name: Install dependencies
        run: |
          npm ci
          npm ci --prefix backend
          npm ci --prefix frontend

      - name: Install Playwright Chromium
        run: npx playwright install --with-deps chromium

      - name: Run Playwright E2E Suite
        run: npm run test:e2e

      - name: Upload Playwright Report on Failure
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 7

```

---

## `AGENTS.md`

````md
# Instructions Globales du Projet — Eparnio

Tu travailles sur **Eparnio**, une application **Mobile-First (PWA)** de gestion budgétaire personnelle et partagée, inspirée de Finzee, reposant sur la méthode du **Budget Base Zéro** et la **saisie manuelle proactive**.

## Documents de Référence
* @[SPECIFICATIONS_EPARNIO.md](./SPECIFICATIONS_EPARNIO.md) — Cahier des charges fonctionnel, architecture des écrans et Design System.
* @[ARCHITECTURE.md](./ARCHITECTURE.md) — Stack technique, arborescence `frontend/` vs `backend/`, contrat d'API REST et schémas MongoDB.
* @[ROADMAP.md](./ROADMAP.md) — Feuille de route séquentielle et suivi d'avancement.

## Invariants Métier Absolus (À ne jamais casser)
1. **Équilibre Base Zéro (`remainingToAllocate` / `Restant à répartir`) :**
   * Chaque euro gagné doit recevoir une mission précise dans les 3 pôles d'allocation (`fixed_charge` incluant les mensualités de crédits, `variable_envelope`, `savings`).
   * Formule : `remainingToAllocate = plannedIncome - (plannedFixedCharges + plannedEnvelopes + plannedSavings)`.
   * L'objectif affiché à l'utilisateur est d'atteindre `0 €`.
2. **Reste à vivre / Reste à dépenser en temps réel (`remainingToLive`) :**
   * Formule : `remainingToLive = plannedIncome - plannedFixedCharges - plannedSavings - spentVariables` (reflété dans la jauge « Reste à dépenser » et la ligne `Restant` de l'onglet Budget).
3. **Cycle budgétaire personnalisable & Reconduction automatique :**
   * Le mois budgétaire ne commence pas forcément le 1er du mois calendaire : il démarre au `budgetStartDay` choisi par l'utilisateur (ex. : le `28` du mois à la réception du salaire). Naviguer vers un nouveau mois reconduit automatiquement les éléments `isRecurring: true` et la structure des enveloppes.

## Règles d'Architecture & de Développement (Projet 100 % IA)
* **Séparation stricte Frontend / Backend & Orchestration unifiée :**
  * `frontend/` est une Web App React + TypeScript + Vite + Tailwind CSS (PWA). Elle ne communique avec le serveur que via l'API REST (`/api/*`) et ne doit jamais contenir de logique MongoDB ou de secrets.
  * `backend/` est une API REST Node.js + Express + TypeScript + Mongoose connectée à MongoDB. Elle ne doit contenir aucune logique d'affichage.
  * Le `package.json` à la racine orchestre les deux applications pour permettre de lancer simultanément frontend et backend via `npm run dev` (avec `concurrently`), ainsi que les contrôles globaux (`npm test`, `npm run test:coverage`, `npm run typecheck`, `npm run build`).
* **Tests de non-régression & Couverture de code obligatoires :**
  * Chaque nouvelle fonctionnalité ou étape de la roadmap doit inclure ses **tests automatisés de non-régression** (backend et/ou frontend).
  * Avant de valider toute livraison, exécuter obligatoirement `npm run typecheck && npm run test:coverage` à la racine pour garantir l'absence de régression et vérifier la couverture de code (sans baisse injustifiée).
* **Qualité & Suivi d'avancement obligatoire :**
  * L'utilisateur pilote le projet à 100 % via l'IA : chaque étape livrée doit être complète, typée sans erreur, testée et directement exécutable.
  * À la fin de chaque tâche ou étape de la roadmap, vérifier le passage complet de `typecheck` et `test:coverage`, puis cocher `[x]` les sous-tâches correspondantes dans `ROADMAP.md`.
* **Skills dédiés :**
  * Active le skill `eparnio-feature-workflow` pour toute implémentation de fonctionnalité ou d'étape de `ROADMAP.md`.
  * Active le skill `eparnio-mobile-ui` pour toute création ou modification de composants UI et d'écrans dans `frontend/`.

````

---

## `ANDROID_APK_GUIDE.md`

````md
# Guide Complet — Créer, Signer et Partager l’APK Android d’Eparnio (depuis un Mac)

> **Objectif :** Compiler une application Android **Eparnio** (avec les **3 widgets d’écran d’accueil**) depuis votre **Mac**, sans passer par le Google Play Store, pour la distribuer en production à un cercle restreint (famille, proches, couple).
>
> **Important :** Votre application Web/PWA (Vercel) reste **100 % accessible sur navigateur** (PC, iOS Safari, Android Chrome). Grâce au **Mode Hybride Capacitor**, toutes vos futures mises à jour React déployées sur Vercel apparaîtront automatiquement dans l’APK **sans avoir à renvoyer un nouveau fichier APK** à vos proches.

```mermaid
flowchart LR
  V["☁️ Vercel (PWA React)\nMises à jour instantanées"] --> W["📱 APK Android (Capacitor)\nWebView hybride"]
  W <--> P["🧩 Plugin natif\n(SharedPreferences)"]
  P --> W1["📊 Widget Budget du jour"]
  P --> W2["➕ Widget Ajout rapide"]
  P --> W3["🛍️ Widget Mes Enveloppes"]
```

---

## Table des matières

1. [Prérequis à installer sur votre Mac (1 seule fois)](#1-prérequis-à-installer-sur-votre-mac-1-seule-fois)
2. [Vérifier la configuration du projet avant de compiler](#2-vérifier-la-configuration-du-projet-avant-de-compiler)
3. [Synchroniser et ouvrir le projet dans Android Studio](#3-synchroniser-et-ouvrir-le-projet-dans-android-studio)
4. [Tester l’application et les 3 widgets avant de générer l’APK](#4-tester-lapplication-et-les-3-widgets-avant-de-générer-lapk)
5. [Générer votre clé de signature (Keystore) et l’APK Release](#5-générer-votre-clé-de-signature-keystore-et-lapk-release)
6. [Partager l’APK à vos proches & procédure d’installation Android](#6-partager-lapk-à-vos-proches--procédure-dinstallation-android)
7. [Ajouter les 3 widgets sur l’écran d’accueil Android](#7-ajouter-les-3-widgets-sur-lécran-daccueil-android)
8. [Comment gérer les mises à jour par la suite ?](#8-comment-gérer-les-mises-à-jour-par-la-suite-)
9. [Sécuriser l’accès en production (Code d’invitation)](#9-sécuriser-laccès-en-production-code-dinvitation)
10. [Dépannage (FAQ)](#10-dépannage-faq)

---

## 1. Prérequis à installer sur votre Mac (1 seule fois)

### 1.1. Node.js & Git
Vérifiez dans votre Terminal Mac que Node.js `>= 20` est installé :
```bash
node -v  
npm -v
```

### 1.2. Installer Android Studio (macOS)
1. Téléchargez **Android Studio** depuis le site officiel : https://developer.android.com/studio
   * Choisissez **Mac with Apple chip** si vous avez un Mac M1 / M2 / M3 / M4.
   * Choisissez **Mac with Intel chip** si vous avez un Mac Intel.
2. Ouvrez le fichier `.dmg` et glissez **Android Studio** dans le dossier **Applications**.
3. Lancez **Android Studio** une première fois :
   * Choisissez **Standard** dans l’assistant de configuration.
   * Laissez-le télécharger le **Android SDK** (API 34 ou 35), les **Android SDK Build-Tools** et le **JDK intégré**.
   * Attendez la fin du téléchargement et cliquez sur **Finish**.

### 1.3. Configurer les variables d’environnement dans le Terminal Mac *(recommandé)*
Ouvrez votre fichier `~/.zshrc` :
```bash
nano ~/.zshrc
```
Ajoutez ces 2 lignes à la fin du fichier :
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
```
Enregistrez (`Ctrl + O`, `Entrée`, `Ctrl + X`), puis rechargez :
```bash
source ~/.zshrc
```

---

## 2. Vérifier la configuration du projet avant de compiler

1. Récupérez la dernière version du dépôt sur votre Mac et installez les dépendances :
   ```bash
   git pull
   npm install && npm install --prefix frontend
   ```
2. Vérifiez que l’URL de production Vercel est bien renseignée dans `frontend/.env` (ou directement dans `frontend/capacitor.config.ts`) :
   ```env
   VITE_CAPACITOR_SERVER_URL=https://votre-eparnio.vercel.app
   ```
   > **Attention :** Remplacez `https://votre-eparnio.vercel.app` par votre **vraie URL de production Vercel** (en `https://`, sans slash `/` à la fin).

3. Vérifiez que votre backend Render autorise bien l’origine Capacitor dans sa variable `CORS_ORIGIN` (si vous utilisez un mode embarqué ultérieurement, ajoutez `https://localhost,capacitor://localhost` ; en mode Hybride `server.url`, l’origine reste celle de votre URL Vercel).

---

## 3. Synchroniser et ouvrir le projet dans Android Studio

Depuis le dossier `frontend/` sur votre Mac :

```bash
cd frontend
npm run build
# Uniquement la toute première fois (si le dossier frontend/android/ n'existe pas encore) :
# npx cap add android && bash ./scripts/setup-android-widgets.sh
npx cap sync android
npx cap open android
```

* `npm run build` compile le bundle web de secours.
* `npx cap sync android` copie la configuration (`capacitor.config.ts`, qui lit automatiquement `VITE_CAPACITOR_SERVER_URL` depuis `frontend/.env`) et met à jour les plugins Android.
* `npx cap open android` ouvre automatiquement le dossier `frontend/android/` dans **Android Studio**.

> **Patience à la 1re ouverture :**
> * Si Android Studio affiche *« Please Select Gradle JVM to Import Project »* (Gradle 8.x incompatible avec JVM 25), cliquez simplement sur **Use JVM 17**.
> * Android Studio va ensuite lancer **Gradle Sync** (barre de progression en bas à droite). Cela peut prendre 1 à 3 minutes la toute première fois le temps de télécharger les dépendances Android. Attendez que la barre disparaisse et qu’il n’y ait aucune erreur.

---

## 4. Tester l’application et les 3 widgets avant de générer l’APK

### Option A — Sur votre vrai téléphone Android *(recommandé)*
1. Sur votre téléphone Android, activez les **Options pour les développeurs** :
   * Allez dans **Paramètres → À propos du téléphone**.
   * Tapez **7 fois** rapidement sur **Numéro de build** (ou *Version MIUI/OneUI*).
2. Revenez dans **Paramètres → Système → Options pour les développeurs** et activez **Débogage USB**.
3. Branchez votre téléphone au Mac avec un câble USB (acceptez la pop-up *« Autoriser le débogage USB »* sur le téléphone).
4. Dans la barre supérieure d’Android Studio, sélectionnez votre téléphone dans la liste des appareils, puis cliquez sur le bouton vert **Run ▶**.
5. L’appli **Eparnio** s’installe et se lance sur votre téléphone. Connectez-vous pour alimenter les données du widget, puis testez l’ajout des 3 widgets sur votre écran d’accueil.

### Option B — Sur un émulateur Android (sans téléphone branché)
1. Dans Android Studio, ouvrez **Tools → Device Manager → Create Virtual Device**.
2. Choisissez un **Pixel 7 / Pixel 8** avec une image **API 34 ou 35**, puis cliquez sur **Finish**.
3. Cliquez sur **Run ▶** pour lancer Eparnio dans l’émulateur.

---

## 5. Générer votre clé de signature (Keystore) et l’APK Release

Un APK doit obligatoirement être **signé numériquement** pour pouvoir être installé sur un téléphone Android.

### 5.1. Générer l’APK depuis Android Studio
1. Dans le menu en haut de votre Mac, cliquez sur :
   **Build → Generate Signed App Bundle or APK…**
2. Sélectionnez **APK** *(et NON Android App Bundle, qui est réservé au Play Store)*, puis cliquez sur **Next**.
3. Dans la section **Key store path** :
   * **La toute première fois :** cliquez sur **Create new…**
     * **Key store path :** choisissez un emplacement **en dehors du dossier Git** (par exemple : `/Users/votre-nom/Documents/Eparnio-Keys/eparnio-release.jks`).
     * **Password :** choisissez un mot de passe fort (et notez-le !).
     * **Key Alias :** `eparnio`
     * **Key Password :** même mot de passe (ou un autre, notez-le !).
     * **Validity (years) :** `25`
     * **First and Last Name :** votre nom (les autres champs peuvent rester vides).
     * Cliquez sur **OK**.
   * **Les fois suivantes :** cliquez sur **Choose existing…** et sélectionnez votre fichier `eparnio-release.jks`.
4. Cliquez sur **Next**.
5. Dans **Build Variants**, sélectionnez **`release`**, puis cliquez sur **Create**.

> ⚠️ **CRUCIAL — Sauvegardez votre fichier `eparnio-release.jks` !**
> * **Ne le commitez JAMAIS dans Git** (ni sur GitHub).
> * Faites-en une copie de secours (ex. dans votre gestionnaire de mots de passe, iCloud Drive privé ou clé USB) avec l’alias et les mots de passe.
> * **Pourquoi ?** Si vous perdez cette clé, Android refusera d’installer vos futures mises à jour d’APK par-dessus l’ancienne version : vos proches seraient obligés de désinstaller puis réinstaller l’appli.

### 5.2. Récupérer le fichier APK généré
Une fois la compilation terminée, une notification apparaît en bas à droite d’Android Studio avec un lien **locate**.
Le fichier se trouve dans :
```text
frontend/android/app/release/app-release.apk
```
Copiez-le sur votre Bureau et renommez-le proprement, par exemple :
```text
Eparnio-v1.0.apk
```

---

## 6. Partager l’APK à vos proches & procédure d’installation Android

### 6.1. Comment l’envoyer ?
Envoyez simplement `Eparnio-v1.0.apk` aux personnes autorisées via :
* **WhatsApp / Telegram / Signal** (en tant que *Document*),
* **Google Drive / iCloud Drive** (lien de partage privé),
* ou **AirDrop / e-mail**.

### 6.2. Ce que vos proches doivent faire sur leur téléphone Android *(1 seule fois)*
1. Télécharger et ouvrir le fichier `Eparnio-v1.0.apk`.
2. Android affiche une alerte de sécurité (*« Pour votre sécurité, votre téléphone n’est pas autorisé à installer des applis inconnues depuis cette source »*) :
   * Taper sur **Paramètres** → activer **Autoriser depuis cette source** → revenir en arrière.
3. Taper sur **Installer** → **Ouvrir**.
4. *(Si Google Play Protect affiche un avertissement « Appli non reconnue »)* : taper sur **Plus de détails → Installer quand même** (normal pour toute appli distribuée hors Play Store).

---

## 7. Ajouter les 3 widgets sur l’écran d’accueil Android

1. Ouvrez **Eparnio** une première fois et connectez-vous (cela synchronise votre budget du jour et vos enveloppes avec les widgets).
2. Revenez sur l’écran d’accueil du téléphone Android.
3. Faites un **appui long** sur un espace vide de l’écran d’accueil → tapez sur **Widgets**.
4. Faites défiler jusqu’à **Eparnio** : vous verrez les **3 widgets** :
   * **Eparnio — Budget du jour (4×2)** : affiche votre budget quotidien (`Y € / jour`), votre reste à vivre, un bouton **`+`** d’ajout rapide et un **badge violet `Nom du budget  ⇄`** cliquable pour basculer entre vos budgets sans ouvrir l’app.
   * **Eparnio — Ajout rapide (4×1)** : barre compacte avec les 3 raccourcis **`+ Dépense`**, **`🎤 Voix`** et **`📷 Ticket`**.
   * **Eparnio — Mes Enveloppes (4×2)** : affiche vos **4 enveloppes prioritaires** avec leur montant restant, barre de progression et switch multi-budgets (`Nom du budget  ⇄`) ; un tap sur une enveloppe ouvre directement l’ajout de dépense dans cette enveloppe.
5. Maintenez le doigt sur le widget choisi et déposez-le sur votre écran d’accueil.

---

## 8. Comment gérer les mises à jour par la suite ?

* **95 % du temps (modifs React, nouvelles features UI, correctifs backend) :**
  * Vous poussez sur Git → **Vercel** et **Render** se déploient automatiquement.
  * **Aucune action requise côté APK !** Vos proches ont la nouvelle version dès la prochaine ouverture de l’appli.
* **Exceptionnellement (si vous modifiez le code Kotlin des widgets ou l’icône de l’appli) :**
  1. Incrémentez `versionCode` (+1) et `versionName` (ex. `"1.1"`) dans `frontend/android/app/build.gradle`.
  2. Lancez `npm run build && npx cap sync android && npx cap open android`.
  3. Regénérez l’APK signé avec **le même fichier `eparnio-release.jks`** et renvoyez-le : il mettra à jour l’appli existante sans perdre la session ni les widgets.

---

## 9. Sécuriser l’accès en production (Code d’invitation)

Pour empêcher toute personne extérieure de créer un compte sur votre serveur de production :
1. Sur **Render** (variables d’environnement du backend), ajoutez :
   ```env
   REGISTRATION_INVITE_CODE=VOTRE-CODE-SECRET-ICI
   ```
2. Redémarrez le service backend.
3. Communiquez ce code uniquement aux personnes à qui vous envoyez `Eparnio-v1.0.apk`.

---

## 10. Dépannage (FAQ)

* **Le widget affiche « Ouvrez Eparnio pour synchroniser » ou `0 €` :**
  Ouvrez simplement l’application Eparnio et attendez que l’onglet actif charge vos données (le pont `WidgetBridge` met immédiatement à jour le widget).
* **Le bouton `+` du widget ouvre le navigateur Chrome au lieu de l’appli Eparnio :**
  Vérifiez que l’`<intent-filter>` du schéma `eparnio://quick-add` est bien présent dans `frontend/android/app/src/main/AndroidManifest.xml` et que vous avez bien relancé `npx cap sync android` avant de compiler l’APK.
* **Erreur « App not installed » lors d’une mise à jour :**
  L’APK a probablement été signé avec une clé `.jks` différente de la première version, ou le `versionCode` dans `build.gradle` est inférieur à la version déjà installée.
* **Écran blanc au lancement de l’APK ou connexion sans effet :**
  Vérifiez que votre téléphone a bien accès à internet, que `VITE_CAPACITOR_SERVER_URL` est renseigné dans `frontend/.env`, et que `server.url` apparaît bien dans `frontend/android/app/src/main/assets/capacitor.config.json` après `npx cap sync android`. Pour inspecter la console et le réseau en direct sur votre téléphone branché en USB, ouvrez `chrome://inspect/#devices` dans Google Chrome sur Mac.
* **Erreur `android platform has not been added yet` :**
  Lancez `npx cap add android` puis `bash ./scripts/setup-android-widgets.sh` depuis `frontend/` avant `npx cap sync android`.
* **Erreur `Gradle JVM version 25` dans Android Studio :**
  Cliquez sur **Use JVM 17** dans la boîte de dialogue d’importation (ou sélectionnez un JDK 17 dans **Settings → Build, Execution, Deployment → Build Tools → Gradle**).
* **Erreur `getDefaultProguardFile('proguard-android.txt') is no longer supported` :**
  Remplacez `proguard-android.txt` par `proguard-android-optimize.txt` dans le `build.gradle` concerné (application ou module `@capacitor/*`).

````

---

## `ARCHITECTURE.md`

````md
# Architecture Technique & Structure du Projet — Eparnio

> **Application :** **Eparnio** (Gestion budgétaire personnelle et partagée, méthode Budget Base Zéro, Mobile-First / PWA)
> **Principe structurant :** Séparation stricte entre le **Frontend** (`frontend/`) et le **Backend** (`backend/`), communiquant via une **API REST JSON** sécurisée par JWT et connectée à **MongoDB**.

---

## 1. Vue d'ensemble de la Stack Technique

### 1.1. Frontend (`frontend/`) — Web App Mobile-First & PWA
* **Framework & Langage :** React 18+ avec TypeScript 7 (`^7.1.2`)
* **Build Tool :** Vite (`vite-plugin-pwa` pour l'installation sur écran d'accueil iOS/Android, icônes et manifeste PWA)
* **Styling :** Tailwind CSS (configuré avec les *Design Tokens* d'Eparnio : mode clair/sombre, typographie `tabular-nums`, zones tactiles mobile)
* **Navigation :** Navigation par onglets pilotée par état (`activeTab` + `BottomNav`) avec transitions douces (`View Transitions API`)
* **Gestion des données serveur & HTTP :** TanStack Query (`@tanstack/react-query`) + Axios (cache, invalidation automatique après ajout d'une transaction, gestion du token JWT)
* **État client global :** Zustand (budget actif Perso/Commun, période mensuelle sélectionnée, thème)
* **Icônes & Visualisations :** Lucide React (icônes UI) + Recharts (graphiques Donut et comparatifs prévu vs réel pour l'onglet Analyses)
* **Tests & Couverture :** Vitest + `@vitest/coverage-v8` + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`) + `jsdom`

### 1.2. Backend (`backend/`) — API REST & Logique Métier
* **Runtime & Framework :** Node.js + Express + TypeScript
* **Base de données & ODM :** MongoDB + Mongoose
* **Validation des entrées :** Zod (schémas stricts sur les payloads HTTP et paramètres)
* **Authentification & Sécurité :**
  * `jsonwebtoken` (JWT Access Token valable `24h`, révocable via `tokenVersion`)
  * `bcryptjs` (hachage des mots de passe et de la clé de récupération `recoveryKeyHash`)
  * `helmet` (`strict-origin-when-cross-origin`, `x-powered-by` désactivé) & `cors` (contrôle d'origine strict vers le frontend)
  * Rate limiting en mémoire (`rateLimit.middleware.ts`) sur l'authentification et la jonction par code d'invitation
  * `dotenv` & Zod (`parseEnvConfig` bloquant les secrets par défaut ou `< 32` caractères en `production`)
* **Tests & Couverture :** Vitest + `@vitest/coverage-v8` + Supertest + `mongodb-memory-server` (tests unitaires et d'intégration API isolés)

### 1.3. Base de données, Orchestration & Environnement Local
* **Orchestrateur racine (`Eparnio/package.json`) :** `concurrently` permettant de lancer simultanément le frontend et le backend via `npm run dev`, et de piloter les vérifications globales (`npm test`, `npm run test:coverage`, `npm run typecheck`, `npm run build`).
* **MongoDB :** Conteneurisé localement via `docker-compose.yml` (ou connecté à un cluster **MongoDB Atlas** en production).
* **Outils transverses :** TypeScript strict dans les deux dossiers.

```mermaid
flowchart LR
  subgraph Client["Frontend PWA / Android (React 18 + Capacitor)"]
    UI["Interface Mobile-First"]
    Cache["TanStack Query + IndexedDB"]
    Queue["File Hors-Ligne (userId)"]
    SW["Service Worker (Workbox + Push)"]
  end

  subgraph API["Backend REST (Node.js + Express)"]
    MW["Helmet · CORS · Rate Limit · JWT HttpOnly · Zod"]
    Svc["Services Métier (Base Zéro, Rollover, Patrimoine)"]
    SSE["Temps Réel SSE (Budgets partagés)"]
  end

  subgraph Data["Stockage & Notifications"]
    DB[("MongoDB 7 / Atlas")]
    Push["Web Push VAPID"]
  end

  UI <--> Cache
  UI --> Queue
  Queue -- "REST + X-Idempotency-Key" --> MW
  Cache <--> MW
  MW --> Svc
  Svc <--> DB
  Svc --> SSE
  SSE -- "Événements live" --> UI
  Svc --> Push
  Push --> SW
```

---

## 2. Arborescence Détaillée du Projet (`Eparnio/`)

```text
Eparnio/
├── package.json                        # Orchestrateur racine (dev simultané front+back, test, coverage, typecheck)
├── docker-compose.yml                  # Base MongoDB liée à 127.0.0.1:27017 en local
├── .gitignore                          # Exclusions Git (node_modules, .env, dist, coverage...)
├── AGENTS.md                           # Instructions globales et spécifications de référence du projet
├── README.md                           # Guide de démarrage rapide (Docker, npm run dev, tests)
├── ROADMAP.md                          # Roadmap active (Étapes 165 à 184)
├── docs/roadmap-archive/               # Archive des étapes 1 à 164 (ROADMAP_ETAPES_1_164.md)
├── SPECIFICATIONS_EPARNIO.md           # Cahier des charges fonctionnel, UX & Design System
├── ARCHITECTURE.md                     # Ce document d'architecture technique
│
├── backend/                            # API REST Node.js + Express + TypeScript + Mongoose
│   ├── AGENTS.md                       # Règles d'architecture et de tests backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts                # Config Vitest & seuils de couverture v8 backend
│   ├── .env.example                    # PORT, MONGO_URI, JWT_*, BCRYPT_*, INVITE_*, RATE_LIMIT_*, SMTP_*, JSON_BODY_LIMIT
│   └── src/
│       ├── app.ts                      # Configuration Express (CORS, Helmet, JSON, routes, erreurs)
│       ├── server.ts                   # Connexion MongoDB puis démarrage du serveur HTTP
│       ├── config/
│       │   ├── db.ts                   # Connexion Mongoose & gestion des événements
│       │   └── env.ts                  # Chargement et validation Zod stricte (parseEnvConfig, prod >= 32 car., SMTP)
│       ├── models/                     # Schémas & Modèles Mongoose
│       │   ├── User.model.ts           # Profil, préférences, tokenVersion, recoveryKeyHash/Hint & resetEmailCodeHash/ExpiresAt
│       │   ├── Budget.model.ts         # Budget perso/commun, membres, inviteCode & inviteExpiresAt (24h)
│       │   ├── BudgetPeriod.model.ts   # Cycle mensuel et agrégats (Reste à vivre, Base Zéro)
│       │   ├── Envelope.model.ts       # Piliers (revenus, dépenses fixes, enveloppes, épargne)
│       │   ├── Transaction.model.ts    # Dépenses/revenus saisis au fil de l'eau
│       │   └── SavingsGoal.model.ts    # Objectifs d'épargne pluriannuels
│       ├── controllers/                # Gestion des requêtes/réponses HTTP
│       │   ├── auth.controller.ts
│       │   ├── budget.controller.ts
│       │   ├── period.controller.ts
│       │   ├── envelope.controller.ts
│       │   ├── transaction.controller.ts
│       │   ├── goal.controller.ts
│       │   └── analytics.controller.ts
│       ├── services/                   # Logique métier pure et calculs financiers
│       │   ├── auth.service.ts             # Inscription, authentification, profil, clé de récupération, reset mot de passe & RGPD
│       │   ├── period.service.ts           # Cycle de vie des périodes mensuelles, réouverture, sync récurrents & bootstrap onboarding
│       │   ├── transaction.service.ts      # CRUD transactions, fractionnement (split), remboursements attendus, suggestions & tags
│       │   ├── budgetAccess.service.ts     # Contrôle d'accès membre/propriétaire par budget et période
│       │   ├── zeroBasedBudget.service.ts  # Calcul du "Reste à attribuer" (Base Zéro = 0 €)
│       │   ├── remainingToLive.service.ts  # Recalcul temps réel du "Reste à vivre / Reste à dépenser"
│       │   ├── periodRollover.service.ts   # Reconduction automatique des récurrents et enveloppes
│       │   ├── invite.service.ts           # Génération/validation d'invitations et calcul 50/50 & prorata
│       │   ├── email.service.ts            # Client SMTP natif TLS/STARTTLS (code reset gratuit Gmail)
│       │   └── openapi.service.ts          # Génération de la spécification OpenAPI 3.1.0 depuis Zod v4
│       ├── routes/                     # Définition des endpoints REST
│       │   ├── index.ts                # Montage global sous /api
│       │   ├── docs.routes.ts          # Documentation interactive Swagger UI (/api/docs) & OpenAPI JSON (/api/docs/openapi.json)
│       │   ├── auth.routes.ts
│       │   ├── budget.routes.ts
│       │   ├── period.routes.ts
│       │   ├── envelope.routes.ts
│       │   ├── transaction.routes.ts
│       │   └── goal.routes.ts
│       ├── middlewares/
│       │   ├── auth.middleware.ts      # Vérification JWT (type: 'access', TTL 24h) + tokenVersion en base et cookies HttpOnly
│       │   ├── csrf.middleware.ts      # Protection anti-CSRF (vérification Origin / Referer sur mutations par cookie)
│       │   ├── rateLimit.middleware.ts # Limitation de débit anti-brute-force (auth & /join)
│       │   ├── validate.middleware.ts  # Validation Zod des body / query / params
│       │   └── error.middleware.ts     # Format uniforme des erreurs API
│       └── __tests__/                  # Tests unitaires et d'intégration Supertest + mongodb-memory-server
│
└── frontend/                           # Web App Mobile-First React + TypeScript + Vite + Tailwind
    ├── AGENTS.md                       # Règles Mobile-First, Design System et tests frontend
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts                  # Proxy /api -> backend + vite-plugin-pwa (précaching woff2 auto-hébergées) + Vitest
    ├── vitest.config.ts                # Config Vitest & seuils de couverture v8 frontend
    ├── tailwind.config.js              # Design tokens Eparnio (couleurs eparnio-*, polices sans/display, ombres)
    ├── postcss.config.js               # Configuration PostCSS / Tailwind CSS
    ├── index.html                      # Balises viewport-fit=cover, theme-color clair/sombre (#020617) & meta PWA (polices @fontsource)
    ├── .env.example                    # VITE_API_URL, VITE_PORT, VITE_API_PROXY_TARGET
    ├── public/
    │   └── manifest.webmanifest        # Métadonnées d'installation PWA (nom Eparnio, thème)
    └── src/
        ├── main.tsx                    # Point d'entrée React + QueryClientProvider
        ├── App.tsx                     # Définition des routes et protection authentifiée
        ├── index.css                   # Directives Tailwind & utilitaires (tabular-nums, safe-area)
        ├── vite-env.d.ts               # Déclarations de types Vite
        ├── components/
        │   ├── ui/                     # Briques du Design System Eparnio (calibrées sur captures)
        │   │   ├── Card.tsx
        │   │   ├── RingGauge.tsx       # Jauge circulaire SVG (Reste à dépenser / Reste enveloppes)
        │   │   ├── DonutChart.tsx      # Graphique Donut (Revenus, Épargne, Analyses) + switch €/%
        │   │   ├── ProgressBar.tsx     # Barre de progression linéaire fine (objectifs d'épargne)
        │   │   ├── PastelEnvelopeCard.tsx # Tuile pastel 2 colonnes (anneau icône + Montant/Restant)
        │   │   ├── CheckableListCard.tsx  # Carte horizontale avec pastille ✓ verte/grise + récurrence
        │   │   ├── BottomSheet.tsx     # Tiroir modal tactile glissant depuis le bas
        │   │   ├── Button.tsx
        │   │   ├── Badge.tsx
        │   │   ├── PillarInfoPopover.tsx # Bulle/tiroir pédagogique au clic sur ⓘ Section
        │   │   ├── AnimatedAmount.tsx  # Interpolation douce des montants clés (tabular-nums, reduced-motion)
        │   │   └── NumericKeypad.tsx   # Pavé numérique ergonomique au pouce
        │   └── layout/                 # Squelette Mobile-First
        │       ├── MobileShell.tsx     # Conteneur centré mobile (max-w-md sur desktop)
        │       ├── TopHeader.tsx       # Avatar violet + "Bonjour Prénom" + bouton calques (BudgetSwitcher)
        │       ├── PeriodSelector.tsx  # Pilule blanche < Mois Année > + titre ⓘ Section
        │       ├── BudgetSwitcher.tsx  # Overlay BudgetSwitcherOverlay + cartes Espace Budget
        │       ├── BottomNav.tsx       # 4 onglets symétriques (Budget, Enveloppes, Fixes, Epargne) + bouton `+` centré
        │       └── QuickAddButton.tsx  # Bouton (+) centré dans l'arche BottomNav (tap = ajout, appui long = menu radial)
        ├── features/                   # Modules fonctionnels découplés
        │   ├── auth/
        │   │   ├── AuthScreen.tsx          # Connexion / Inscription (démarrage à 0,00 €)
        │   │   ├── OnboardingWizard.tsx    # Onboarding Base Zéro (jour de cycle, premiers pas)
        │   │   └── ProfileSheet.tsx        # Profil utilisateur, avatar, mot de passe & déconnexion
        │   ├── budget/
        │   │   ├── ZeroBasedBanner.tsx         # Bandeau "Reste à attribuer" (objectif 0 €)
        │   │   ├── EnvelopesList.tsx           # Grille 2 colonnes de tuiles pastel
        │   │   ├── FixedChargesList.tsx        # Charges fixes & pointage Payée/À venir
        │   │   ├── IncomeList.tsx              # Sources de revenus du cycle
        │   │   ├── BudgetSettingsSheet.tsx     # Paramètres de l'espace (••• : nom, jour de cycle, suppression)
        │   │   ├── CreationFormModal.tsx       # Modale de création/édition (trio d'icônes, pavé numérique, 11 pastilles)
        │   │   ├── SharedFormFields.tsx        # Champs partagés (nom, date, récurrence, membre payeur/apporteur)
        │   │   ├── SectionManageHeader.tsx     # En-tête de section avec mode gestion rapide (⚙️)
        │   │   └── EnvelopeFormSheet.tsx       # Création / édition d'enveloppe (depuis le FAB +)
        │   ├── transactions/
        │   │   ├── EnvelopeDetailSheet.tsx     # Tiroir détail d'une enveloppe (au tap sur une tuile pastel)
        │   │   ├── AddExpenseSheet.tsx         # Saisie de dépense avec NumericKeypad intégré au BottomSheet
        │   │   └── TransactionHistory.tsx      # Historique filtrable par enveloppe
        │   ├── savings/
        │   │   ├── SavingsGoalsList.tsx        # Cagnottes & objectifs d'épargne
        │   │   └── GoalDetailSheet.tsx         # Détail et ajout de versement
        │   ├── analytics/
        │   │   ├── CashFlowSummaryCard.tsx   # Carte "Entrées et sorties d'argent" (5 lignes + Restant)
        │   │   ├── DailyBudgetCard.tsx       # Carte "Gestion du budget quotidien" (X jours & Y €/jour)
        │   │   ├── AllocationDonut.tsx       # Carte "Part des dépenses" (Fixe Violet / Variable Bleu / Épargne Vert)
        │   │   ├── MemberBreakdownCard.tsx   # Bilan apports vs dépenses par membre (budget commun)
        │   │   └── MonthlyInsights.tsx       # Suivi complémentaire Base Zéro / Évolution
        │   └── shared-budget/
        │       ├── InvitePartnerSheet.tsx      # Partage gratuit : lien d'invitation, SMS natif (sms:) et accès QR Code
        │       ├── QrCodeModal.tsx             # Affichage SVG du QR Code scannable généré 100 % côté client
        │       ├── ContributionCalculatorSheet.tsx # Calculateur d'apport équitable (50/50 ou Prorata)
        │       └── MembersList.tsx             # Liste, couleurs et gestion des membres du budget
        ├── hooks/                      # Hooks métier & orchestration (queries, mutations, actions CRUD/undo)
        │   ├── useBudgetQueries.ts     # Requêtes TanStack Query (période, enveloppes, analytics, objectifs)
        │   ├── useBudgetMutations.ts   # Façade des mutations par domaine (hooks/mutations/*)
        │   ├── useBudgetActions.ts     # Handlers CRUD, pointage avec undo et équilibrage Base Zéro
        │   ├── useAppModalsProps.ts    # Assemblage typé des props de AppModalsHost
        │   ├── useInviteDeepLink.ts    # Parsing ?invite= et ouverture automatique de la modale de jonction
        │   └── useAppThemeSync.ts      # Synchronisation thème clair/sombre et langue i18n
        ├── i18n/                       # Moteur i18n React réactif (0 dépendance, lazy-loading EN)
        │   ├── index.ts                # Hooks useTranslation, translate, changeLanguage, getIntlLocale
        │   └── enResources.ts          # Chargement dynamique à la demande du dictionnaire anglais
        ├── locales/                    # Dictionnaires de traduction FR / EN (parité stricte)
        │   ├── fr.ts                   # Clés communes FR (navigation, période, quickDate, keypad, a11y, applePayGuide)
        │   ├── en.ts                   # Clés communes EN (miroir strict de fr.ts)
        │   └── domains/                # Dictionnaires modulaires par domaine métier
        │       ├── analyticsDomain.ts
        │       ├── authDomain.ts
        │       ├── budgetToolsDomain.ts
        │       ├── savingsSharedDomain.ts
        │       └── transactionsDomain.ts
        ├── services/                   # Couche d'accès API (découplée de l'UI)
        │   ├── api.ts                  # Instance Axios + intercepteur JWT
        │   ├── auth.service.ts
        │   ├── budget.service.ts
        │   ├── period.service.ts
        │   ├── envelope.service.ts
        │   ├── transaction.service.ts
        │   ├── goal.service.ts
        │   └── analytics.service.ts
        ├── store/
        │   ├── useAuthStore.ts         # Utilisateur connecté & token JWT
        │   └── useBudgetStore.ts       # ID du budget actif et de la période active
        ├── types/
        │   ├── budget.types.ts         # Modèles TypeScript métier (Envelope, Period, etc.)
        │   └── api.types.ts            # Formats de réponses et erreurs API
        ├── utils/
        │   ├── format.ts               # Formatage monétaire EUR (fr-FR), dates FR & validateStrongPassword
        │   ├── lightTheme.ts           # Référentiel figé des tokens & palettes du Thème Clair par défaut
        │   └── qrCode.ts               # Générateur matriciel QR Code ISO 18004 SVG côté client (0 dépendance)
        └── __tests__/                  # Configuration RTL/jsdom et tests de non-régression UI
```

---

## 3. Contrat d'API REST Principal (Frontend ↔ Backend)

Toutes les routes (hors authentification publique et santé) sont montées sous `/api` et protégées par le middleware JWT (cookies `HttpOnly` `access`/`refresh`, avec repli `Authorization: Bearer <token>` pour les clients natifs/API), avec vérification systématique que l'utilisateur appartient au `budgetId` demandé.

```mermaid
sequenceDiagram
  actor U as Utilisateur (Hors-ligne)
  participant Q as File Hors-Ligne (IndexedDB)
  participant API as API Express
  participant DB as MongoDB

  U->>Q: Saisit une dépense (sans réseau)
  Q-->>U: Mise à jour optimiste + badge en attente
  Note over Q,API: Retour du réseau
  Q->>API: POST /api/periods/:id/transactions (X-Idempotency-Key)
  API->>DB: Vérifie idempotence & enregistre
  alt Succès (201)
    API-->>Q: 201 Created
    Q-->>U: Purge de l'action + invalidation cache
  else Conflit métier (409 / 423 période clôturée)
    API-->>Q: 409 / 423
    Q-->>U: Isole l'action en conflit (sans bloquer la suite)
  end
```

### 3.1. Authentification (`/api/auth`)
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Inscription avec mot de passe fort (8+ car., majuscule, minuscule, chiffre), génération d'une clé de récupération `EPAR-XXXX-XXXX` et création du budget personnel (protégé par `authRateLimiter`). |
| `POST` | `/api/auth/login` | Connexion et délivrance du token JWT `24h` lié au `tokenVersion` (protégé par `authRateLimiter`). |
| `GET` | `/api/auth/me` | Récupération du profil (incluant `recoveryKeyHint`) et des préférences (`budgetStartDay`, `currency`, `theme`). |
| `PATCH` | `/api/auth/me` | Mise à jour du profil (`displayName`, `avatarEmoji`) et des préférences (`budgetStartDay`, `theme`). |
| `POST` | `/api/auth/password/forgot` | Envoie un code de réinitialisation à 6 chiffres (valable 15 min) par e-mail via SMTP Gmail gratuit (protégé par `authRateLimiter`, réponse neutre anti-énumération). |
| `PATCH` | `/api/auth/password` | Mise à jour sécurisée du mot de passe (exige `currentPassword`, `recoveryKey` ou `emailCode` à 6 chiffres ; incrémente `tokenVersion` pour révoquer les anciens JWT ; protégé par `authRateLimiter`). |
| `POST` | `/api/auth/recovery-key` | Régénère une nouvelle clé de récupération personnelle et invalide immédiatement la précédente. |

### 3.2. Budgets & Partage (`/api/budgets`)
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/budgets` | Liste les budgets de l'utilisateur (personnels et partagés). |
| `POST` | `/api/budgets` | Crée un nouveau budget (`personal` ou `shared`). |
| `PATCH` | `/api/budgets/:id` | Renomme un budget ou modifie son `budgetStartDay`. |
| `DELETE` | `/api/budgets/:id` | Supprime un espace budgétaire secondaire (réservé au `owner`) avec suppression en cascade des périodes, enveloppes, transactions et objectifs liés. |
| `POST` | `/api/budgets/:id/invite` | Génère ou régénère le `inviteCode` unique et son échéance `inviteExpiresAt` (24h). |
| `POST` | `/api/budgets/join/:inviteCode` | Permet à un partenaire de rejoindre le budget partagé (renvoie HTTP `410` si expiré ; protégé par `inviteJoinRateLimiter`). |
| `PATCH` | `/api/budgets/:id/contribution-split` | Met à jour le mode de répartition (`equal_50_50`, `income_prorata`, `custom`) et les revenus déclarés des membres pour calculer les apports. |
| `DELETE` | `/api/budgets/:id/members/:userId` | Retire un membre d'un budget partagé (réservé au `owner` ou départ volontaire). |

### 3.3. Cycles Budgétaires (`/api/budgets/:budgetId/periods`)
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/budgets/:budgetId/periods/current` | Récupère la période active (selon `budgetStartDay`) ou la crée automatiquement en reconduisant les récurrents et enveloppes de la période précédente. |
| `GET` | `/api/budgets/:budgetId/periods/by-month` | Récupère (ou crée automatiquement par reconduction des récurrents et enveloppes) la période correspondant au mois sélectionné (`< Mois Année >`). |
| `POST` | `/api/budgets/:budgetId/periods` | Crée manuellement une période budgétaire (`startDate`, `endDate`). |
| `POST` | `/api/budgets/:budgetId/periods/:periodId/rollover` | Force la duplication/reconduction des postes récurrents et enveloppes vers la période suivante. |
| `POST` | `/api/budgets/:budgetId/periods/:periodId/close` | Clôture la période (`closedAt`), applique les choix de surplus (`rollover_next_month`, `transfer_to_goal`, `reset_zero`), ajuste/reconduit le mois suivant et bloque une double clôture (`409`). |

### 3.4. Enveloppes & Piliers (`/api/periods/:periodId/envelopes`)
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/periods/:periodId/envelopes` | Liste les postes classés par pilier (`income`, `fixed_charge`, `variable_envelope`, `savings`). |
| `POST` | `/api/periods/:periodId/envelopes` | Ajoute une nouvelle enveloppe, dépense fixe, revenu ou versement épargne et recalcule `remainingToAllocate` et `remainingToLive`. |
| `PATCH` | `/api/periods/:periodId/envelopes/reorder` | Réorganise l'ordre d'affichage des postes d'un pilier (champ `order` via `orderedIds`). |
| `PATCH` | `/api/periods/:periodId/envelopes/:id` | Met à jour le montant alloué, l'icône, la couleur, la récurrence ou le statut `isPaid`. |
| `DELETE` | `/api/periods/:periodId/envelopes/:id` | Supprime un poste budgétaire et met à jour les agrégats de la période. |

### 3.5. Transactions (`/api/periods/:periodId/transactions`)
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/periods/:periodId/transactions` | Historique des transactions de la période (filtrable par `envelopeId`, `type`, `authorId`). |
| `POST` | `/api/periods/:periodId/transactions` | Enregistre une dépense/entrée, incrémente `spentOrPaidAmount` de l'enveloppe et recalcule en temps réel `remainingToLive` dans `BudgetPeriod`. |
| `PATCH` | `/api/periods/:periodId/transactions/:id` | Modifie le montant, le libellé, la date ou `paidByUserId` d'une transaction existante et recalcule `spentOrPaidAmount` et `remainingToLive`. |
| `DELETE` | `/api/periods/:periodId/transactions/:id` | Supprime une transaction et rétablit automatiquement les montants sur l'enveloppe et la période. |

### 3.6. Objectifs d'Épargne & Analyses
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` / `POST` / `PATCH` / `DELETE` | `/api/budgets/:budgetId/goals` | Gestion des objectifs d'épargne pluriannuels (`savings_goals`). |
| `POST` / `PATCH` / `DELETE` | `/api/budgets/:budgetId/goals/:id/withdrawals(/:withdrawalId)` | Enregistrement, édition et suppression des retraits sur une cagnotte d'épargne sans impacter le `remainingToLive` de la période active. |
| `GET` | `/api/periods/:periodId/analytics` | Renvoie la synthèse Base Zéro, le reste quotidien, les pourcentages par pilier et le bilan par membre (si budget partagé). |
| `GET` | `/api/budgets/:budgetId/export/csv` | Exporte les mouvements au format CSV UTF-8 avec BOM (`;` Excel), filtrable par `periodId` ou `year`, avec protection anti-injection de formules CSV et `X-Content-Type-Options: nosniff`. |
| `GET` | `/api/budgets/:budgetId/export/json` | Exporte une sauvegarde JSON complète de l'espace budgétaire (métadonnées, périodes, enveloppes, transactions, objectifs et retraits). |

---

## 4. Communication, Commandes & Tests en Développement Local

En local, les 3 briques restent strictement découplées tout en offrant un pilotage unifié depuis la racine `Eparnio/` :

| Service | Port / URL locale | Rôle & Configuration |
| :--- | :--- | :--- |
| **Frontend (Vite + React)** | `http://localhost:5173` | Interface Mobile-First / PWA. `vite.config.ts` configure un proxy `/api` redirigeant automatiquement vers `http://localhost:4000` pour éviter tout problème CORS en dev. |
| **Backend (Express API)** | `http://localhost:4000` | Expose les routes `/api/*`. Autorise `http://localhost:5173` via `CORS_ORIGIN`. |
| **Base de données (MongoDB)** | `mongodb://localhost:27017/eparnio` | Lancée via `docker-compose up -d` à la racine du projet. |

### Commandes unifiées à la racine (`Eparnio/package.json`)
| Commande | Action exécutée |
| :--- | :--- |
| `npm run dev` | Lance **simultanément** le backend (`http://localhost:4000`) et le frontend (`http://localhost:5173`) via `concurrently` (logs colorés et préfixés `[API]` / `[WEB]`). |
| `npm test` | Exécute l'ensemble des suites de tests automatisés de non-régression (`backend` puis `frontend`). |
| `npm run test:coverage` | Exécute tous les tests et génère les rapports de **couverture de code** (`@vitest/coverage-v8`) pour le backend et le frontend. |
| `npm run typecheck` | Vérifie la compilation TypeScript stricte (`tsc --noEmit`) côté `backend` et `frontend`. |
| `npm run build` | Compile les builds de production `backend` et `frontend`. |

---

## 5. Sécurité & Durcissement (Étape 8)

* **Authentification & Révocation (`auth.controller.ts` / `auth.middleware.ts` / `email.service.ts`) :**
  * Mots de passe robustes exigés (`8` caractères minimum avec majuscule, minuscule et chiffre), hachés avec `bcryptjs`.
  * Clé de récupération personnelle **100 % gratuite** au format `EPAR-XXXX-XXXX` générée à l'inscription (`recoveryKeyHash` haché en base, indice masqué dans `recoveryKeyHint`, affichage éphémère hors `localStorage` + téléchargement `.txt` côté client) et régénérable via `POST /api/auth/recovery-key`.
  * Code de secours gratuit par e-mail via `POST /api/auth/password/forgot` et le client SMTP natif (`email.service.ts`, compatible Gmail `smtp.gmail.com:465` / `587`) : code à 6 chiffres haché (`resetEmailCodeHash`), valable 15 minutes (`410` au-delà), bloqué après 5 essais erronés (`429`).
  * Réinitialisation impossible sans preuve : `PATCH /api/auth/password` exige `currentPassword`, `recoveryKey` ou `emailCode`, et incrémente `tokenVersion` pour invalider immédiatement tous les JWT existants (TTL réduit à `24h`).
* **Limitation de débit & En-têtes HTTP (`rateLimit.middleware.ts` / `app.ts`) :**
  * `authRateLimiter` (20 requêtes / 15 min) sur `/api/auth/register`, `/login`, `/password`, `/password/forgot` et `inviteJoinRateLimiter` (15 requêtes / 15 min) sur `/api/budgets/join/:inviteCode`, renvoyant `429` + en-tête `Retry-After`.
  * `x-powered-by` désactivé et `helmet` configuré avec `referrerPolicy: 'strict-origin-when-cross-origin'`.
* **Variables d'environnement configurables (`backend/.env` & `frontend/.env`) :**
  * *Backend (`backend/src/config/env.ts`)* : `PORT`, `NODE_ENV`, `MONGO_URI`, `CORS_ORIGIN`, `JSON_BODY_LIMIT` (`1mb`), `JWT_SECRET`, `JWT_EXPIRES_IN` (`24h`), `BCRYPT_SALT_ROUNDS` (`10`), `INVITE_CODE_TTL_HOURS` (`24`), `RATE_LIMIT_WINDOW_MINUTES` (`15`), `AUTH_RATE_LIMIT_MAX` (`20`), `INVITE_RATE_LIMIT_MAX` (`15`), `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_TIMEOUT_MS` (`15000`), `PASSWORD_RESET_CODE_TTL_MINUTES` (`15`) et `PASSWORD_RESET_MAX_ATTEMPTS` (`5`).
  * *Frontend (`frontend/vite.config.ts` & `api.ts`)* : `VITE_API_URL` (`/api`), `VITE_PORT` (`5173`) et `VITE_API_PROXY_TARGET` (`http://localhost:4000`).
* **Invitations éphémères, Intégrité & Infrastructure :**
  * Codes et QR Codes d'invitation dotés d'une expiration configurable (`INVITE_CODE_TTL_HOURS`, `24h` par défaut ; `inviteExpiresAt`, HTTP `410` au-delà, régénérables en 1 clic).
  * Suppression en cascade des périodes, enveloppes, transactions et objectifs liés dans `DELETE /api/budgets/:id`.
  * Port MongoDB local restreint à `127.0.0.1:27017:27017` dans `docker-compose.yml` et validation stricte de `JWT_SECRET` (`>= 32` caractères hors valeur de dev) en mode `production` via `parseEnvConfig`.

---

## 6. Évolutions Mobile & Visualisation (Étapes 9 à 12)

* **Page dédiée Enveloppe (`EnvelopeDetailPage.tsx`) :** Vue plein écran contrôlée par état remplaçant la popin, avec `RingGauge` des dépenses, édition/suppression au tap sur chaque ligne et réglages (`⚙️`).
* **Détails des enveloppes dans Budget (`EnvelopeBreakdownCard.tsx`) :** Synthèse `Budget réparti`, `Budget consommé`, `Reste à dépenser` et Donut de répartition des dépenses par enveloppe (avec état vide).
* **Rollover des enveloppes variables (`periodRollover.service.ts`) :** Report optionnel du solde d'un mois sur l'autre (`rolloverEnabled`, `rolloverMode`: `positive_only` | `both`, `rolloverAmount`, `previousEnvelopeId`), exclu du `Reste à répartir` (Base Zéro) et propagé dynamiquement en cas de modification rétroactive.
* **Filtres & tri rapide (`ListFilterBar.tsx`) :** Recherche instantanée, tri et sous-total dynamique sur les dépenses fixes (`FixedChargesList.tsx`) et les dépenses variables (`EnvelopeDetailPage.tsx`, avec filtre par membre en budget partagé).
* **Projection de fin de mois (`PaceProjectionCard.tsx`) :** Calcul du rythme de dépense (`burnRate`), date estimée de passage en négatif et solde projeté en fin de cycle dans l'onglet `Budget`.
* **Saisie express vocale & langage naturel (`parseNaturalExpense.ts`, `useSpeechRecognition.ts`, `QuickAddExpenseSheet.tsx`) :** Parsing 100 % local (montants FR, dates relatives, enveloppe directe ou via historique `suggestions`, `#tags`, payeur en budget commun) + dictée vocale Web Speech API avec dégradation élégante.
* **Indicateurs avancés de pilotage (`PaceProjectionCard.tsx`, `SavingsHealthCard.tsx`, `EnvelopesAtRiskCard.tsx`) :** Projection fin de mois (*Burn Rate*) accessible en drill-down depuis `DailyBudgetCard`, taux d'épargne / matelas de sécurité / Âge de l'argent dans l'onglet `Épargne` (`SavingsTab.tsx`), et top enveloppes en tension en *Just-in-Time* dans l'onglet `Budget`.
* **Unification du Dashboard Budget (Étape 181 — `MonthlyInsights.tsx`, `CashFlowSummaryCard.tsx`, `DailyBudgetCard.tsx`, `BudgetKpiStrip.tsx`, `BudgetToolsSheet.tsx`) :** Suppression du switch *Essentiel / Détaillé* au profit d'une **surface calme** (3 cartes clés + pastille Sérénité dans `BudgetKpiStrip`), de `BottomSheet` de **drill-down** au tap (*Répartition & Tendances*, *Projection fin de mois*), de cartes **Just-in-Time** conditionnelles et d'une section accordéon **Analyses & Tendances** repliée par défaut.
* **Équilibrage & activité partagée (`MemberBreakdownCard.tsx`, `SharedActivityCard.tsx`) :** Calcul « Qui doit à qui » (`computeSettlementSuggestion`) avec bouton *Marquer comme réglé* et fil d'activité récente du foyer dans l'onglet `Budget`.
* **Installation PWA Mobile (`usePwaInstall.ts` / `PwaInstallBanner.tsx`) :** Interception de `beforeinstallprompt` (Android/Chrome) et guide iOS Safari (`Partager → Sur l'écran d'accueil`), masqué automatiquement en mode `standalone`.
* **Connexion Biométrique (`webauthn.controller.ts` / `@simplewebauthn/server` & `@simplewebauthn/browser`) :**
  * Endpoints `POST /api/auth/webauthn/register/options`, `POST /api/auth/webauthn/register/verify`, `DELETE /api/auth/webauthn/credentials`, `POST /api/auth/webauthn/login/options` et `POST /api/auth/webauthn/login/verify`.
  * Activation depuis `ProfileSheet` et connexion Face ID / Empreinte depuis `AuthScreen`.
* **Anticipation des dépenses annuelles (*Sinking Funds*, `sinkingFund.ts`) :** Calcul automatique de la mensualité conseillée selon l'échéance (`deadline`) dans `GoalFormSheet` et affichage du badge (`Conseillé`, `Objectif atteint`, `Échéance dépassée`) sur `SavingsGoalCard`.
* **Rappels & Notifications PWA (`useReminders.ts`) :** Activation/désactivation des rappels locaux de saisie (quotidien / hebdomadaire) depuis `ProfileSheet` via l'API `Notification`.
* **Mode Hors-Ligne (`offlineQueue.ts`, `useOfflineSync.ts`, `OfflineBanner.tsx`) :** Détection réseau, mise en file locale des actions hors-ligne et synchronisation automatique au retour de la connexion.
* **Tendances multi-mois (`GET /api/budgets/:budgetId/trends?months=N`, `TrendsCard.tsx`) :** Historique mensuel paramétrable depuis le frontend (`1` à `36` mois) avec graphique en barres et filtres (`Tout` / `Variables` / `Épargne`).
* **Remboursements, Notes & Calcul live du Rollover (Étape 24 — `AddExpenseSheet.tsx`, `TransactionHistory.tsx`, `EnvelopeDetailPage.tsx`, `remainingToLive.service.ts`) :** Prise en compte de `rolloverAmount` dans la prévisualisation live de saisie, support des remboursements (`type: 'income'`) créditant l'enveloppe et le `memberBreakdown` (y compris en crédit net `< 0`, avec gardes analytiques `>= 0` sur le Donut), champ `notes` (300 car. max) éditable/effaçable et filtrable, et affichage distinctif en modes clair et sombre.
* **Retraits sur cagnottes d'épargne (Étape 25 — `SavingsGoal.model.ts`, `goal.controller.ts`, `GoalWithdrawalSheet`, `SavingsGoalsList.tsx`) :** Sous-documents `withdrawals[]` sur `SavingsGoal`, endpoints `/goals/:id/withdrawals`, recalcul de `currentAmount` (`initialAmount + totalContributions - totalWithdrawals`, borné à `>= 0`) sans impact sur `plannedSavings` / `remainingToLive`, bouton `−` sur `SavingsGoalCard`, aperçu live du solde et gestion complète dans l'accordéon en modes clair et sombre.
* **Sous-onglets Budget & Garde-fou Base Zéro (Étape 26 — `MonthlyInsights.tsx`, `ZeroBasedBanner.tsx`, `App.tsx`) :** Restructuration de l'onglet `Budget` derrière une barre de sous-onglets pilules accessibles (`Essentiel`, `Pilotage`, `Tendances`, `Foyer` en budget partagé) avec navigation clavier (`ArrowLeft`/`ArrowRight`/`Home`/`End`), mémorisation `sessionStorage` (`BUDGET_SUBTAB_STORAGE_KEY`) et état vide `Tendances` ; enrichissement de `ZeroBasedBanner` avec le mode sombre complet, le raccourci **« Auto-équilibrer à 0 € »** en 1 tap (vers enveloppe variable ou objectif d'épargne) lorsque `remainingToAllocate > 0` et l'alerte explicite de sur-allocation avec boutons d'ajustement rapide (`onNavigateToTab`).
* **Récurrences avancées & Échéancier (Étape 27 — `Envelope.model.ts`, `periodRollover.service.ts`, `CreationFormModal.tsx`, `FixedChargesList.tsx`, `CheckableListCard.tsx`) :** Ajout de `recurrenceFrequency` (`monthly` / `quarterly` / `semiannual` / `yearly`), `recurrenceEndDate` et `recurrenceRemainingCount` avec reconduction par intervalle (y compris lors de la navigation mois par mois), décrémentation des mensualités et arrêt automatique à échéance ; formulaire étendu dans `CreationFormModal`, badges discrets dans `CheckableListCard` et vue **Échéancier chronologique** par date avec sous-totaux et bascule *Inclure payées* dans `FixedChargesList` en modes clair et sombre.
* **Rituel guidé de clôture de fin de mois (Étape 28 — `BudgetPeriod.model.ts`, `period.controller.ts`, `periodRollover.service.ts`, `MonthClosingWizard.tsx`, `PeriodSelector.tsx`, `MonthlyInsights.tsx`) :** Champ `closedAt` sur `BudgetPeriod` et endpoint `POST /api/budgets/:budgetId/periods/:periodId/close` appliquant en une passe les décisions sur les surplus d'enveloppes (`rollover_next_month`, `transfer_to_goal`, `reset_zero`), les ajustements $M+1$ et le recalcul des objectifs liés ; entrée **« Clôturer le mois »** et badge `Clôturé` ouvrant l'assistant Mobile-First en 3 étapes (`1. Bilan`, `2. Surplus`, `3. Mois suivant`) en modes clair et sombre.
* **Exports CSV / PDF & Sauvegarde JSON (Étape 29 — `export.controller.ts`, `exportReport.ts`, `ExportActionsCard.tsx`, `BudgetSettingsSheet.tsx`, `MonthlyInsights.tsx`) :** Endpoints sécurisés `/budgets/:budgetId/export/csv` (UTF-8 BOM, filtrage `periodId`/`year`, neutralisation des formules `=`, `+`, `-`, `@`, `\t`) et `/export/json` ; générateur binaire PDF 1.4 multi-pages 100 % client (`generatePeriodPdfBytes`, zéro sink HTML) et déclencheurs **« Exporter en CSV (Excel) »**, **« Télécharger le bilan PDF »** et **« Sauvegarde complète (.json) »** en modes clair et sombre.
* **Vue Calendrier & Trésorerie Prévisionnelle (Étape 37 — `calendar.service.ts`, `analytics.controller.ts`, `BudgetCalendarView.tsx`, `CalendarGrid.tsx`, `CashFlowProjectionChart.tsx`, `CalendarDaySheet.tsx`) :** Endpoint `GET /api/periods/:periodId/calendar` agrégeant opérations réalisées, échéances à venir/en retard, opérations patrimoniales (`asset`), courbe de trésorerie projetée et échéances périodiques sur 3 mois ; switcher `Synthèse | Calendrier | Patrimoine` dans `Budget`, grille en mode **carte de chaleur**, bandeau résumé des échéances (`⚠️ en retard` / `⏳ à venir`) + raccourci **« Aujourd’hui »**, filtre `DropdownSelect` par pilier, tiroir jour (`Mardi 24 novembre 2026`).
* **Projection de Solde Multi-Mois `3 / 6 / 12 mois` & Anticipation des Découverts (Étape 114 — `cashFlowForecast.service.ts`, `cashFlowForecast.controller.ts`, `CashFlowProjectionChart.tsx`) :** Endpoint `GET /api/budgets/:budgetId/cashflow-forecast?months=3|6|12&accountId=...&estimatedMonthlyIncome=...` partant du solde des comptes courants (`isCheckingAccount: true`, avec fallback `remainingToLive`), projetant récurrences (`monthly`, `quarterly`, `semiannual`, `yearly`, `recurrenceEndDate`), épargne planifiée, enveloppes variables (double trajectoire) et **moyenne automatique des revenus non récurrents sur les 3 derniers mois** (modifiable inline en 1 tap sans altérer le budget réel) ; alerte découvert (`minBalance < 0`, date du point bas, nombre de jours en négatif) et liste des échéances majeures à venir.
* **Verrouillage en Lecture Seule des Mois Clôturés & Réouverture (Étape 115 — `periodLock.middleware.ts`, `period.controller.ts`, `period.routes.ts`, `App.tsx`) :** Middleware `requireOpenPeriod` renvoyant `409 PERIOD_CLOSED` sur toute mutation d'enveloppe ou de transaction d'une période clôturée (`closedAt` défini) ; endpoint `POST /api/budgets/:budgetId/periods/:periodId/reopen` pour supprimer `closedAt` ; bandeau `🔒 Mois clôturé (lecture seule)` avec bouton `Rouvrir` et masquage automatique du FAB `+` dans `App.tsx`. En parallèle, fusion de la réconciliation d'écart bancaire directement dans `CheckingAccountCard.tsx` (avec invalidation de `['cashflow-forecast']` et suppression du bouton doublon dans `MonthlyInsights.tsx`).
* **Gestes Tactiles Natifs — Swipe (Étape 116 — `CheckableListCard.tsx`, `PeriodSelector.tsx`) :** Swipe horizontal vers la droite (`>= 64px`, verrouillage d'axe pour préserver le scroll vertical) sur `CheckableListCard` révélant un fond vert/ambre `✓` pour basculer le pointage en 1 geste avec retour haptique ; swipe gauche/droite (`>= 50px`) sur `PeriodSelector` pour naviguer entre les mois au pouce.
* **Couplage Simulateur « Et si… ? » ↔ Courbe Multi-Mois `3 / 6 / 12 mois` (Étape 117 — `whatIfForecast.ts`, `CashFlowProjectionChart.tsx`) :** Calcul en mémoire `applyWhatIfToForecast` (achat ponctuel, crédit/abonnement mensuel, revenu mensuel) superposant une courbe pointillée ambre `Avec simulation` sur Recharts avec verdict instantané de découvert, traduit `FR / EN`.
* **Alerte Préventive de Trésorerie sur la Vue « Aujourd'hui » (Étape 118 — `BudgetTodayView.tsx`, `BudgetTab.tsx`) :** Remontée automatique (en réutilisant le cache React Query de `fetchCashFlowForecast(budgetId, 3)`) d'une carte compacte rouge en cas de risque de découvert ou ambre en cas d'échéance périodique sous 30 jours (strictement masquée sinon), avec bouton 1-tap `Voir la courbe →` vers `Budget → Calendrier` (`FR / EN`).
* **Notifications Push PWA (Étape 38 — `PushSubscription.model.ts`, `pushNotification.service.ts`, `notification.controller.ts`, `NotificationsSettingsSection.tsx`) :** Abonnements Web Push VAPID, scheduler `node-cron` (rappels quotidiens, échéances J-2, seuils d'enveloppe ≥ 80 %), nettoyage `410 Gone` et réglages dans `ProfileSheet`.
* **Simulateur « Et si… ? » (Étape 39 — `whatIfSimulator.ts`, `WhatIfSimulatorSheet.tsx`) :** Simulation éphémère (ponctuel, mensuel, `Nx`) avec calcul Avant/Après, badge de faisabilité et conversion en vraie transaction ou charge fixe.
* **Eparnio Wrapped (Étape 40 — `annualWrapped.service.ts`, `WrappedModal.tsx`) :** Endpoint `GET /api/budgets/:budgetId/wrapped?year=YYYY` et carrousel « Stories » en 5 slides incluant épargne, enveloppes phares, score Base Zéro et Patrimoine Net.
* **Détecteur d'écarts & Auto-équilibrage Base Zéro (Étapes 41–42 — `fixedChargeVariance.service.ts`, `zeroBasedAutoBalance.service.ts`, `AutoBalanceSheet.tsx`) :** Comparaison `N` vs `N-1` (`↗` / `↘`) sur charges fixes/revenus, et équilibrage guidé en 1 tap (`GET /auto-balance/suggestion`, `POST /auto-balance/apply`).
* **Patrimoine Net, Opérations & Transferts (Étapes 43–45 — `AssetAccount.model.ts`, `netWorth.service.ts`, `BudgetPatrimoineView.tsx`, `AssetHistoryView.tsx`, `DropdownSelect.tsx`, `exportReport.ts`) :** Suivi `Actifs − Passifs`, liaison `N → 1` avec `SavingsGoal` (`assetAccountId`), opérations/transferts (`external`, `asset`, `savings_goal`, `budget_period`), historique plein écran redesigné (`AssetHistoryView.tsx` : sparkline d'évolution, filtres par plage de dates et par type, regroupement mensuel, suppression en 2 temps), export PDF enrichi du patrimoine, et sélecteurs tactiles unifiés (`DropdownSelect` / `PillSelect`).

* **Recherche Globale Multi-Mois (Étape 35 — `search.service.ts`, `search.controller.ts`, `GlobalSearchModal.tsx`) :** Endpoint `GET /api/budgets/:id/search` interrogeant en parallèle `TransactionModel` (`label`, `notes`, `amount`) et `EnvelopeModel` (`name`, `allocatedAmount`) avec index `{ budgetId: 1, date: -1 }`, modale plein écran avec flèche retour, debounce 250 ms, filtres rapides, groupement par mois/année et navigation directe.
* **Propagation & Synchronisation des Récurrences (`periodRollover.service.ts`, `period.controller.ts`, `FixedChargesList.tsx`) :** Propagation automatique des nouveaux revenus/dépenses fixes récurrents vers les périodes futures déjà créées (`propagateRecurringEnvelopeToFuturePeriods`) et endpoint `POST /api/budgets/:budgetId/periods/:periodId/sync-recurring` exposé via le bouton **« Reconduire le mois précédent »**.
* **Feedback Haptique (`haptics.ts`) :** Utilitaire `triggerHaptic('light' | 'medium' | 'success')` branché sur `NumericKeypad`, `CheckableListCard` et les formulaires de saisie.
* **Restauration & Import JSON v2 (Étape 51 — `jsonImport.service.ts`, `export.controller.ts`, `JsonImportSheet.tsx`, `export.service.ts`) :** Export JSON `schemaVersion: 2` incluant `assets[]` (rétrocompatible v1), endpoints `POST /api/budgets/import/json/preview`, `POST /api/budgets/import/json` (`create_new` avec rollback compensatoire) et `POST /api/budgets/:budgetId/import/json` (`replace_existing`, `owner` uniquement) avec limite dédiée `10 Mo`, `importRateLimiter`, protection anti-injection `$`/`.`, remapping déterministe des `ObjectId` et recalcul d'intégrité post-import.
* **Scénarios & Modèles de Budget (Étape 52 — `BudgetTemplate.model.ts`, `budgetTemplate.service.ts`, `budgetTemplate.controller.ts`, `BudgetTemplatesSheet.tsx`) :** CRUD `/api/budgets/:budgetId/templates` (création manuelle ou snapshot `sourcePeriodId` en 1 tap) et `POST /api/periods/:periodId/apply-template` (`dryRun: true` pour aperçu Avant/Après obligatoire). Cible `variable_envelope` + `savings` en montants fixes (€), met à `0 €` les enveloppes absentes du scénario sans les supprimer ni altérer `income`/`fixed_charge`/`rolloverAmount`, avec sélecteur tactile en 1 tap des enveloppes actives.
* **Synchronisation Temps Réel SSE & Notifications Partagées (Étape 53 — `realtime.service.ts`, `realtime.controller.ts`, `useBudgetRealtimeSync.ts`, `RealtimeToast.tsx`) :** Flux `GET /api/budgets/:budgetId/events` (JWT via header `Authorization: Bearer`, en-têtes anti-buffering Render/Cloudflare `no-transform` + `X-Accel-Buffering: no`, heartbeat 25 s) actif sur tous les budgets, client résilient `fetch` + `ReadableStream` (backoff exponentiel + pause/reprise `visibilitychange`/`online`) invalidant TanStack Query en direct, et préférence Push `sharedActivityAlertEnabled` (défaut `true`).
* **Règles d'Auto-Catégorisation (`Payee Rules`, Étape 54 — `PayeeRule.model.ts`, `payeeRule.controller.ts`, `applyPayeeRules.ts`, `PayeeRulesSheet.tsx`) :** CRUD + réordonnancement `/api/budgets/:budgetId/payee-rules`, moteur pur NFD insensible à la casse/accents (`contains`/`starts_with`/`exact`, `autoExcludeFromImport`, `extractSuggestedPattern`) et testeur de libellé en direct.
* **Refonte ergonomique des Paramètres (`BudgetSettingsSheet.tsx` & `ProfileSheet.tsx`) :** Organisation en 3 onglets segmentés (`Général | Membres | Données` pour l'espace budget ; `Profil | Sécurité | Alertes` pour le profil utilisateur) en modes clair et sombre.
* **Deep-Link Quick-Add, Web Share Target & Raccourcis PWA (Étape 55 — `manifest.webmanifest`, `quickAddDeepLink.ts`, `ApplePayShortcutGuideSheet.tsx`) :** Déclaration `share_target` (`/quick-add`) et `shortcuts` (*Dépense rapide*) dans le manifeste PWA, parseur sécurisé `/quick-add` (mode structuré Apple Pay/Raccourcis + mode texte libre `parseNaturalExpense`, persistance `sessionStorage`, nettoyage `replaceState`, zéro soumission automatique) et guide intégré dans `BudgetSettingsSheet`.
* **Suppression de Compte RGPD (Étape 56 — `accountDeletion.service.ts`, `auth.controller.ts`, `ProfileSheet.tsx`) :** Endpoint `DELETE /api/auth/me` (protégé par JWT, `authRateLimiter`, vérification `currentPassword` + `confirmation: 'SUPPRIMER'`) supprimant en cascade les budgets personnels et les abonnements Push, transférant automatiquement la propriété des budgets partagés au premier `editor`/membre actif, et nettoyant intégralement la session côté client.
* **Optimisation Mobile & Code-Splitting PWA (Étape 57 — `App.tsx`, `vite.config.ts`) :** Chargement différé (`React.lazy` + `Suspense`) des 14 vues et modales secondaires, découpage `manualChunks` (`vendor-react`, `vendor-query`, `vendor-charts`, `vendor-icons`) réduisant le chunk principal de `1 175 Ko` (`316 Ko` gzip) à `295 Ko` (`73 Ko` gzip, **-75 %**), zéro warning Vite et pré-cache Workbox complet (`25 entries`) pour le hors-ligne.
* **Durcissement Sécurité Production (Étape 58 — `auth.middleware.ts`, `app.ts`, `rateLimit.middleware.ts`, `frontend/vercel.json`) :** Rejet immédiat (`401`) des JWT appartenant à un compte supprimé, épinglage strict `HS256`, `app.set('trust proxy', 1)` pour Render/Cloudflare, `apiRateLimiter` global (`300 req / 15 min`) sur `/api`, et en-têtes HTTP de sécurité + rewrite SPA dans `frontend/vercel.json`.
* **Suivi & Mise à Jour du Compte Courant (Étape 59 — `AssetAccount.model.ts`, `netWorth.controller.ts`, `CheckingAccountCard.tsx`) :** Champ `isCheckingAccount` sur `AssetAccountModel` (`category: 'cash'`, zéro doublon avec Patrimoine), endpoint `PUT /api/budgets/:budgetId/checking-balance` (création auto + opération `set` + historique) et carte `CheckingAccountCard` dans la vue Synthèse avec confirmation obligatoire (`Ancien → Nouveau`) avant enregistrement.
* **Indicateur « Âge de l'Argent » (*Age of Money*, Étape 60 — `ageOfMoney.service.ts`, `analytics.controller.ts`, `SavingsHealthCard.tsx`) :** Calcul pur **FIFO (First In, First Out)** sur les 6 dernières périodes du budget (revenus perçus `isPaid: true` vs charges fixes payées + dépenses variables `expense`), moyenne des 10 dernières sorties, tendance `deltaDays`, paliers (`learning`, `tight < 15 j`, `growing 15–29 j`, `target_reached ≥ 30 j`), exposé dans `GET /api/periods/:periodId/analytics` et affiché dans `SavingsHealthCard` avec barre de progression vers 30 jours et infobulle `ⓘ`.
* **Scan de Ticket de Caisse par OCR 100 % Local (Étape 61 — `preprocessReceiptImage.ts`, `parseReceiptText.ts`, `receiptOcr.ts`, `useReceiptScanner.ts`, `ReceiptScanButton.tsx`, `frontend/vercel.json`) :** Prétraitement canvas client-side (`<= 1400 px`, niveaux de gris + contraste), lazy-load strict de `tesseract.js` (`0 Ko` sur le bundle initial, worker `fra`, timeout `20 s`, annulation `AbortController`), parseur pur de tickets français (`TOTAL TTC`, `NET A PAYER`, `CB`, exclusion `TVA`/`RENDU`, correction OCR `O`→`0`, dates FR, 3 montants candidats) intégré dans `QuickAddExpenseSheet` et `AddExpenseSheet` (avec `camera=(self)` dans `Permissions-Policy`), et harmonisation du sélecteur `Payé par` sur `<DropdownSelect>`.
* **Synchronisation Épargne liée ↔ Compte Patrimonial (Étape 62 — `netWorth.service.ts`, `envelope.controller.ts`, `goal.controller.ts`, `App.tsx`) :** `syncLinkedAssetAccountForGoalDelta` crédite ou débite automatiquement le `AssetAccount` référencé par `SavingsGoal.assetAccountId` (avec opération tracée dans `operations[]` et `history[]`) lors des versements, ajustements, suppressions et retraits d'épargne, avec invalidation automatique du cache `['net-worth']` côté client et garantie zéro double comptage dans `getBudgetNetWorth`.
* **Mode Essentiel / Mode Détaillé — Progressive Disclosure Global (Étapes 63 & 65 — `ProfileSheet.tsx`, `MonthlyInsights.tsx`, `BudgetSettingsSheet.tsx`, `CreationFormModal.tsx`, `App.tsx`) :** Point d'entrée unique dans `ProfileSheet` (`User.preferences.budgetViewMode`, défaut `'essential'`) ; suppression du toggle redondant dans `MonthlyInsights` et de `StreakBadgeCard`/`WeeklyRecapSheet` ; en Mode essentiel, conservation des 4 piliers, Synthèse épurée (clôture affichée uniquement dans les 5 derniers jours), Calendrier, Patrimoine, OCR, Dictée vocale et Tags `#`, et masquage des outils experts (Pilotage, Tendances, Import CSV, Réconciliation, Scénarios, Règles, Apple Pay, Restauration JSON, Split Transaction, Rollover) sans aucune perte de données.
* **Rétention & Habitude sans Culpabilisation (Étape 64 — `weeklyHabit.service.ts`, `weeklyHabit.controller.ts`, `WeeklyDigestCard.tsx`, `WeeklyDigestSheet.tsx`, `HabitMilestonesCard.tsx`, `NotificationsSettingsSection.tsx`) :** Endpoint `GET /api/budgets/:budgetId/weekly-digest` retournant le **Point du dimanche** (budget/jour, rythme bienveillant, charges fixes des 7 prochains jours pointables en 1 tap `✓`, top 2 enveloppes à surveiller, note positive) et les **Jalons de régularité cumulés** (sans streak punitif), visibles dès le Mode essentiel dans l'onglet `Budget`, avec préférences `weeklyDigestEnabled`/`weeklyDigestDay`/`weeklyDigestHour`.
* **Indicateur « Solde Estimé en Compte » & Correction Patrimoine/Calendrier (Étapes 66–69 — `activeBalance.ts`, `FixedChargesList.tsx`, `CashFlowSummaryCard.tsx`, `netWorth.service.ts`, `netWorth.controller.ts`, `calendar.service.ts`, `transaction.controller.ts`, `EnvelopesList.tsx`, `User.model.ts`) :** Calcul du solde actif (`Revenus perçus ✓ − Charges fixes payées ✓ − Épargne − Variables`) affiché dans `Dépenses` et `Budget > Synthèse` et utilisé comme référence pour la mise à jour/réconciliation du solde ; report *carry-forward* dans le graphique d'évolution du patrimoine ; suppression d'opérations patrimoniales (`DELETE /api/budgets/:budgetId/assets/:assetId/operations/:operationId`) avec nettoyage de `history[]` ; exclusion des mouvements `asset` de la courbe de trésorerie du calendrier ; persistance Mongoose de `defaultTab` et `weeklyDigest*` ; prise en compte des `tags` dans `updateTransaction`, du `rolloverAmount` dans la jauge globale d'`EnvelopesList`, et invalidations TanStack Query complètes.
* **Refactorisation Architecturale, Nettoyage du Code Mort & Optimistic UI (Étape 73 — `envelopeRollover.service.ts`, `monthClosing.service.ts`, `periodRollover.service.ts`, `useAppModals.ts`, `useBudgetMutations.ts`) :** Suppression des fichiers orphelins (`EnvelopeDetailSheet.tsx`, `streak.service.ts` et endpoint `/streak`) ; scission de `periodRollover.service.ts` en 3 services ciblés (`periodRollover`, `envelopeRollover`, `monthClosing` avec ré-exports conservés) ; extraction des hooks Frontend `useAppModals.ts` et `useBudgetMutations.ts` avec **Optimistic UI + rollback** TanStack Query sur `togglePaid`, ajout/suppression de dépenses variables et réordonnancement `⚙️` (0 modification Android).
* **Pointage Groupé des Charges Fixes & Alertes Web Push Intelligentes (Étape 74 — `envelope.controller.ts`, `FixedChargesList.tsx`, `pushNotification.service.ts`, `notification.controller.ts`, `NotificationsSettingsSection.tsx`) :** Endpoint `PATCH /api/periods/:periodId/envelopes/bulk-paid`, bouton contextuel `Pointer X charges échues`, tiroir de confirmation avec aperçu live du *Solde estimé en compte* et toast `Annuler` (Optimistic UI) ; endpoint cron externe `POST /api/notifications/cron/run` protégé par `X-Cron-Secret` (`timingSafeEqual`), anti-spam en base (`lastDueAlertSentAt`, `lastThresholdAlertLevel`), regroupement J-2, alertes d'enveloppe avec jours restants + seuil configurable (`75 % / 80 % / 90 %`), et envoi Push du *Point du dimanche*.
* **Suite Découpage Frontend & Nouveautés Pilotage (Étapes 75–77 — `useBudgetQueries.ts`, `GoalFormSheet.tsx`, `GoalContributionSheet.tsx`, `GoalWithdrawalSheet.tsx`, `goalProjection.service.ts`, `search.service.ts`, `GlobalSearchModal.tsx`, `envelopeComparison.service.ts`, `EnvelopeComparisonCard.tsx`) :**
  * Extraction de `useBudgetQueries.ts` depuis `App.tsx` et scission de `GoalDetailSheet.tsx` en 3 composants dédiés (avec barrel conservé).
  * **Projection réelle d'épargne (Étape 75) :** `computeBudgetGoalsProjections` calcule la moyenne réelle des versements sur les 3 dernières périodes (`estimatedCompletionDate`, `monthsToTarget`) exposée sur `GET /api/budgets/:budgetId/goals` et affichée sur chaque carte d'épargne.
  * **Recherche globale enrichie (Étape 76) :** `GET /api/budgets/:id/search` supporte `dateFrom`, `dateTo`, `minAmount`, `maxAmount`, `tag` et retourne `summary { count, totalAmount, expensesTotal, incomesTotal }` affiché dans `GlobalSearchModal`.
  * **Comparaison par enveloppe (Étape 77) :** `computeBudgetEnvelopeComparisons` expose `envelopeComparisons[]` (vs M-1 & moyenne 3 mois, chaîné par `previousEnvelopeId` + fallback nom) dans `GET /api/periods/:periodId/analytics`, affiché dans `EnvelopeComparisonCard` (`Budget > Pilotage`, Mode détaillé).
  * **Observabilité, Compression, Découpage Modulaire & Résilience UI (Étape 78) :** middlewares `requestLoggerMiddleware` (`X-Request-Id`, `logger.ts` avec masquage récursif des secrets) et `compressionMiddleware` (Gzip natif `node:zlib`, exclusion explicite de `text/event-stream`), extraction métier `auth.service.ts` / `transaction.service.ts`, découpage des 5 onglets dans `frontend/src/features/tabs/` (`RevenuesTab`, `FixedChargesTab`, `EnvelopesTab`, `SavingsTab`, `BudgetTab`), `ErrorBoundary` global et `ActionToast` + `useUndoableAction` (Undo 5s).
  * **Rééquilibrage d'enveloppe en 1 tap (Étape 79) :** `POST /api/periods/:periodId/envelopes/transfer` (`envelopeRebalance.service.ts`) transférant des plafonds mono- ou multi-sources à delta net nul sur le Base Zéro, couplé à `rebalanceSuggestions.ts` et `CoverOverspendSheet` dans `EnvelopeDetailPage`.
  * **Fil d'activité en Budget Commun (Étape 80) :** modèle `BudgetActivityModel` (index `{ budgetId: 1, createdAt: -1 }` + TTL 90 jours), persistance non-bloquante branchée sur `emitBudgetActivity`, endpoint paginé `GET /api/budgets/:id/activity` (`before` / `limit`), cloche non-lue dans `TopHeader` et timeline `ActivityFeedSheet`.
  * **Mode Discret / Confidentialité (Étape 81) :** hook `usePrivacyMode` (persistance `localStorage`, classe `privacy-mode` sur `<html>`, raccourci `Alt + H`), règles CSS dans `index.css` floutant `.tabular-nums` sans toucher aux champs de saisie actifs, et bouton `Eye` / `EyeOff` dans `TopHeader`.
  * **Polish UI/UX Mobile-First (Étape 82) :** `TopHeader` responsive (`min-w-0 truncate`, `h-10 sm:h-11`), composant réutilisable `Skeleton`, bouton `Combler` sur `PastelEnvelopeCard` relié à `CoverOverspendSheet`, et gestion `Escape` + restauration de focus dans `BottomSheet`.
  * **Optimisation Performance (Étape 83) :** code-splitting `React.lazy()` des tiroirs lourds (`App.tsx`), requêtes `anomaliesQuery` et `weeklyHabitQuery` conditionnées à `activeTab === 'budget'` (`useBudgetQueries.ts`), `.lean()` sur `listBudgetActivity` et compression Gzip asynchrone (`zlib.gzip`) dans `compression.middleware.ts`.
  * **Fiabilité & Hygiène Réseau (Étape 84) :** `frontend/src/utils/currency.ts` (`roundCurrency`, `sumCurrency`), `frontend/src/utils/queryInvalidation.ts` (`invalidateBudgetCaches`), logging structuré dans `backend/src/server.ts` et propagation `AbortSignal` sur `listBudgetActivity`.
  * **Maintenabilité & Découpage Modulaire (Étape 85) :** extraction de `frontend/src/hooks/mutations/useGoalMutations.ts` depuis `useBudgetMutations.ts` (façade rétrocompatible), extraction de `frontend/src/features/auth/profile/ProfileDangerZone.tsx` depuis `ProfileSheet.tsx`, et alignement `React.lazy()` de `CoverOverspendSheet` dans `EnvelopeDetailPage.tsx` (zéro warning Vite).
  * **Finitions UX « App Native » (Étape 86) :** `data-sensitive-amount="true"` sur `RingGauge` et `DonutChart`, prop `isLoading` (`aria-busy`) sur `PeriodSelector` et micro-transition CSS `.animate-eparnio-fade-in` (150 ms, `prefers-reduced-motion`) sur `MobileShell` et `BudgetTab`.
  * **Indice de Sérénité & Répartition Cible Personnalisable (Étape 87) :** champ `allocationTarget` persisté par espace dans `Budget.model.ts` (validation Zod stricte `= 100 %` dans `budget.controller.ts`), moteur pur `serenityScore.service.ts` exposé via `GET /api/periods/:periodId/analytics`, et composants UI `SerenityScoreCard.tsx`, `SerenityDetailSheet.tsx`, `AllocationTargetSheet.tsx` (ancrés par le bas via `dialog.eparnio-sheet`) + affichage des cibles dans `AllocationDonut.tsx`.
  * **Recalibrage Intelligent des Enveloppes (Étape 88) :** fonction pure `computeEnvelopeRecalibrationSuggestions` dans `envelopeComparison.service.ts` exposée dans `GET /api/periods/:periodId/analytics`, composant `EnvelopeRecalibrationCard.tsx` dans `Budget > Pilotage` et mutation `updateEnvelope` dans `BudgetTab.tsx`.
  * **Projection & Simulateur d'Objectifs d'Épargne (Étape 89) :** moteur pur `frontend/src/utils/goalForecast.ts` (`computeGoalForecast`), tiroir `GoalForecastSheet.tsx` (ancré par le bas via `BottomSheet` hors `space-y-*` avec `pb-6`) et bouton `Simuler` intégré dans `SavingsGoalsList.tsx`.

* **Dashboard Modulable, Vue « Aujourd'hui » & Internationalisation FR/EN (Étapes 90–92) :**
  * **Backend (`User.model.ts`, `auth.controller.ts`, `email.service.ts`) :** extension de `User.preferences` avec `dashboardLayout` (`order`, `hidden`, `hiddenSubViews`), `pinnedEnvelopeNames` (max 3), `defaultBudgetSubView` (défaut `'aujourdhui'`) et `language` (`'fr' | 'en'`), validés par Zod sur `PATCH /api/auth/me`, et génération bilingue des e-mails de réinitialisation (`buildPasswordResetEmailContent`).
  * **Frontend (`dashboardWidgets.ts`, `BudgetDashboardConfigSheet.tsx`, `todayView.ts`, `BudgetTodayView.tsx`) :** registre centralisé de widgets avec 3 presets, requêtes TanStack Query conditionnées à la visibilité effective (`useBudgetQueries.ts`) et vue quotidienne 1 écran.
  * **Frontend i18n (`frontend/src/i18n/index.ts`, `locales/fr.ts`, `locales/en.ts`, `locales/domains/*.ts`) :** moteur i18n React réactif (`useSyncExternalStore`) zéro dépendance, 5 dictionnaires modulaires par domaine (**1 060+ clés** à parité stricte FR/EN vérifiée par `i18n.test.tsx`), locales dynamiques dans `format.ts` et `useSpeechRecognition.ts`.


---

## Évolutions Techniques (Étapes 93 à 95)

* **Tests E2E Playwright (Étape 93) :**
  * `playwright.config.ts`, `e2e/critical-flows.spec.ts` et `backend/src/e2eServer.ts` (Express + `MongoMemoryServer` éphémère sur le port `4100`, Vite sur le port `5174`, viewport mobile iPhone 13).
* **Export PDF Enrichi & Annuel (Étape 94) :**
  * `frontend/src/utils/exportReport.ts` : moteur `assemblePdfDocument` partagé entre `generatePeriodPdfBytes` (mensuel) et `generateAnnualPdfBytes` (annuel 12 mois), localisation `FR`/`EN` via `getLanguage()`, intégration de `serenity` et pagination `Page X / Y`.
* **Vue Abonnements (Étape 95) :**
  * Champ `isSubscription: boolean` sur `EnvelopeModel`, validé dans `envelope.controller.ts`, reconduit dans tous les chemins de `periodRollover.service.ts` et sauvegardé/restauré dans `jsonImport.service.ts`.
  * Utilitaires purs `frontend/src/utils/subscriptionUtils.ts` (`isLikelySubscriptionName`, `computeAnnualizedCost`, `summarizeSubscriptions`) et composant `frontend/src/features/budget/SubscriptionsSummaryCard.tsx` intégré dans `FixedChargesList.tsx`.

* **Favoris 1-Tap Instantanés (Étape 96) :**
  * `BudgetTodayView.tsx` affiche jusqu'à 4 favoris 1-tap issus des `quickTemplates` (avec montant par défaut) déclenchant une création immédiate + bandeau de confirmation 5s avec bouton `Annuler`.
* **Refactorisation Modulaire & Lazy-Loading PDF (Étape 97) :**
  * `frontend/src/utils/exportReport.ts` découpé en `utils/pdf/pdfEngine.ts`, `utils/pdf/periodPdfReport.ts`, `utils/pdf/annualPdfReport.ts` + façade rétrocompatible `exportReport.ts` (61 lignes).
  * `frontend/src/hooks/useAppExportHandlers.ts` (chargement dynamique `import('../utils/exportReport')` au clic) et `frontend/src/hooks/useAppActivityFeed.ts` extraits d'`App.tsx`, avec import statique `changeLanguage` supprimant le warning Vite.
* **Premier Lancement Actionnable & Mode Essentiel Optimisé (Étapes 100–102) :**
  * **Backend (`period.controller.ts`, `period.routes.ts`, `validate.middleware.ts`) :** endpoint idempotent `POST /api/budgets/:budgetId/periods/current/bootstrap` initialisant atomiquement les 4 piliers + objectif d'épargne à partir des montants du simulateur d'onboarding ; durcissement de `validate()` pour `req.query` via `Object.defineProperty`.
  * **Frontend (`OnboardingWizard.tsx`, `GettingStartedMiniBar.tsx`, `EnvelopesList.tsx`, `FixedChargesList.tsx`, `CreationFormModal.tsx`) :** pré-remplissage réel en 1 tap à la fin de l'onboarding, atterrissage sur `Budget → Synthèse`, mini-barre « Premiers pas » sur les autres onglets et chips 1-tap sur les états vides.
  * **Micro-Coachs Contextuels « Just-in-Time » (`microCoachRegistry.ts`, `useMicroCoach.ts`, `MicroCoachTip.tsx`, `ProfileSheet.tsx`) :** registre typé de 18 astuces priorisées, persistance `localStorage` scopée par `userId`, verrou mémoire garantissant au maximum 1 conseil affiché à la fois, et bouton *« Réafficher les astuces »* dans le profil.
  * **Frontend (`ViewModeSwitchCard.tsx`, `BudgetDashboardConfigSheet.tsx`, `BudgetTab.tsx`, `dashboardWidgets.ts`, `ProfileSheet.tsx`) :** bascule unifiée `Mode Essentiel ↔ Mode Détaillé` directement en bas de `Budget → Synthèse` (réglage redondant retiré de `ProfileSheet`), synchronisation automatique des presets de dashboard et recentrage du preset `Essentiel` sur 3 cartes clés (`cash_flow`, `daily_budget`, `zero_based_banner`).
* **Refonte UI/UX Mobile-First & Rituels Guidés (Étapes 103–107 — 100 % Frontend) :**
  * **Synthèse modulaire (Étape 103) :** catégorisation par `section` (`essential`, `health`, `trends`, `tools`) dans `dashboardWidgets.ts`, ruban KPI horizontal `BudgetKpiStrip.tsx` et sections pliables `CollapsibleSection.tsx` (persistance `sessionStorage`, badge d'alerte) dans `MonthlyInsights.tsx` / `BudgetTab.tsx` (suppression de la 2e barre de sous-onglets).
  * **États vides illustrés (Étape 104) :** composant `EmptyStateIllustration.tsx` (5 illustrations SVG pastel inline `aria-hidden="true"`, clair/sombre) intégré dans `IncomeList`, `FixedChargesList`, `EnvelopesList`, `SavingsGoalsList` et `MonthlyInsights`.
  * **Transitions fluides (Étape 105) :** helper `utils/viewTransition.ts` (`runViewTransition` via View Transitions API + repli synchrone + respect strict de `prefers-reduced-motion: reduce`) et animations spring CSS (`animate-eparnio-sheet-up`, `animate-eparnio-page-push`, `animate-eparnio-overlay-in`) appliquées sur `BottomSheet`, `EnvelopeDetailPage`, `BudgetSwitcher` et `App.tsx`.
  * **Refonte ajout dépense fixe (Étape 106) :** `CreationFormModal.tsx` passe en récurrence activée par défaut (`Mensuelle / Ponctuelle`), pavé numérique repliable au focus du champ Nom, ligne combinée `[🏠] Nom` (apparence dépliable au tap), bloc pliable *Plus d'options* (icône `Tv` + badge `≈ X €/an` sur Abonnement), pastille dynamique Base Zéro + bouton `Solder`, et bouton sticky `Ajouter · X €`.
  * **Rituels guidés en format « Stories » (Étape 107) :** composant commun `StoryDeck.tsx` (barre de progression segmentée, swipe horizontal, clavier) intégré dans `WeeklyDigestSheet.tsx` (3 stories actionnables) et `MonthClosingWizard.tsx` (4 stories guidées + bascule 1-tap vers mode détaillé).
* **Saisie Express, Création d'Enveloppes & Fil d'Activité Complet (Étapes 108–110) :**
  * **Saisie rapide & dépenses variables (Étape 108) :** création de `QuickDateChips.tsx` (`Aujourd'hui | Hier | 📅 Autre`), barre d'outils compacte + dictée dépliable dans `QuickAddExpenseSheet.tsx`, pavé numérique repliable au focus du libellé, pastille dynamique + mini barre de progression et bouton sticky `Ajouter · X €` dans `AddExpenseSheet.tsx` et `QuickAddExpenseSheet.tsx`, et menu FAB enrichi dans `QuickAddButton.tsx`.
  * **Création d'enveloppe variable (Étape 109) :** aperçu temps réel de la tuile pastel (`resolvePastelTheme`), chips de suggestions 1-tap, ligne combinée `[🛒] Nom` et repère hebdomadaire automatique (`≈ X €/sem`) dans `CreationFormModal.tsx`.
  * **Fil d'activité complet & anti-surcharge (Étape 110) :** branchement de `emitBudgetActivity` sur `transaction.controller.ts` et `envelope.controller.ts`, résolution automatique & rétroactive du prénom réel dans `activity.service.ts`, et filtres 1-tap (`Tout / Dépenses / Enveloppes / Épargne`) + repli automatique des activités anciennes (> 10 entrées) dans `ActivityFeedSheet.tsx`.
  * **Simplification de `BudgetTab` & Tiroir « Outils & Bilans » (Étape 119) :** cockpit `BudgetTodayView.tsx` recentré sur 3 blocs essentiels (*Reste du jour* avec CTA intégré, *Favoris 1-tap & Top enveloppes*, *Prochaine échéance* + alerte préventive de trésorerie si risque), création du tiroir unifié `BudgetToolsSheet.tsx` regroupant *What-If*, *Comparateur*, *Bilans*, *Clôture* et *Import/Export* depuis `ViewModePillBar.tsx`, et nettoyage de `dashboardWidgets.ts` / `BudgetDashboardConfigSheet.tsx` / `MonthlyInsights.tsx` (3 sections : *Essentiel*, *Santé*, *Tendances*).
  * **Saisie express minimaliste & Popin Revenu (Étapes 120–121) :** `QuickAddExpenseSheet.tsx` recentré par défaut sur *Montant + chips horizontaux d'enveloppes + Libellé + Enregistrer* avec barre d'icônes à la demande (`🎤 Dictée`, `📷 Ticket`, `✂️ Split`, `⚙️ Plus`) ; `CreationFormModal.tsx` (pilier `income`) aligné avec chips de suggestions 1-tap (*Salaire*, *Prime*, *Aides / CAF*…), toggle rapide *Tous les mois* et options secondaires repliées.
  * **Finition & Transitions Natives :** transition bidirectionnelle d'ouverture/fermeture sur `BottomSheet.tsx` (`@starting-style` + `allow-discrete` + maintien du contenu pendant `220ms`), harmonisation i18n (`TopHeader`, `QuickAddButton`), retours haptiques (`BottomNav`, `BudgetTodayView`) et transitions fluides (`500ms ease-out`) sur `RingGauge` et `ProgressBar`.
  * **Saisie directe 1-Tap & Appui long sur les enveloppes (Étape 122) :** ajout d'un bouton `+` discret (modes Grille et Liste) et d'un appui long tactile (`>= 450ms` avec haptics) sur `PastelEnvelopeCard.tsx` / `EnvelopesList.tsx`, ouvrant directement `QuickAddExpenseSheet` pré-ciblé sur l'enveloppe dans `App.tsx`.
  * **Épuration de la barre de contrôles Enveloppes (Étape 126 — `EnvelopesList.tsx`) :** masquage du tri lorsque `< 4` enveloppes, bouton discret `Trier` (`ArrowUpDown`, `aria-expanded`) dépliant les 4 chips (`Ordre`, `Restant`, `% utilisé`, `Budget`) à la demande dès `4` enveloppes avec affichage du tri actif, et masquage du switch `Grille | Liste` lorsque `< 2` enveloppes.
  * **Allègement de `TopHeader` & Bandeau Contextuel Unique (Étape 127 — `TopHeader.tsx`, `ProfileSheet.tsx`, `App.tsx`) :** masquage du bouton `Mode discret` dans `TopHeader` lorsqu'il est inactif (badge violet `EyeOff` visible uniquement quand actif pour désactivation en 1 tap), ajout d'un switch rapide `Mode discret` en tête de `ProfileSheet`, et arbitrage strict d'un seul bandeau système priorisé dans `App.tsx` (`OfflineBanner` > `periodClosedBanner` > `GettingStartedMiniBar` > `PwaInstallBanner`).
  * **Retour Haptique Généralisé & Sémantique (Étape 123 — `Button.tsx`, `QuickAddButton.tsx`, `BottomSheet.tsx`, `haptics.ts`) :** intégration d'une prop optionnelle `haptic?: HapticPattern | false` sur le composant de base `Button` (avec intensité sémantique par défaut selon la variante : `primary` / `secondary` / `ghost` → `'light'`, `danger` → `'warning'`, désactivée si `disabled` ou `haptic={false}`), complétée par des retours haptiques sur le FAB `QuickAddButton` (`'light'` à l'ouverture, `'medium'` sur les actions) et sur la fermeture de `BottomSheet` (`'light'`).
  * **Allègement du Haut d'Écran de l'Onglet « Budget » & Compaction de `PillarInfoPopover` (Étape 128 — `BudgetTab.tsx`, `BudgetToolsSheet.tsx`, `MobileShell.tsx`, `PillarInfoPopover.tsx`) :** retrait de la barre dédiée `ViewModePillBar` au profit d'un bouton compact unique (`SlidersHorizontal`) aligné à droite des sous-vues ouvrant `BudgetToolsSheet` (enrichi d'une section **« Affichage »** regroupant le switch `Essentiel | Détaillé` et le bouton `Personnaliser le tableau de bord`), masquage de `PillarInfoPopover` sur l'onglet `Budget` et prise en charge complète du mode sombre.
  * **Clarification de l'Icône de Changement d'Espace dans `TopHeader` (Étape 129 — `TopHeader.tsx`) :** remplacement de l'icône `CreditCard` par **`Layers`** sur le bouton rond dédié à `onBudgetSwitcherClick` afin d'éviter toute confusion visuelle avec l'onglet « Dépenses » de la `BottomNav`.
  * **Sélecteur Rapide de Mois & d'Année (Étape 130 — `PeriodSelector.tsx`, `MobileShell.tsx`, `App.tsx`) :** libellé de période cliquable (`min-h-11`, chevron `⌄`) ouvrant un `BottomSheet` « Choisir une période » avec navigation d'année (`< Année >`), grille 3×4 des 12 mois (mois actif en violet `#7C3AED`, repère sur le mois courant) et bouton rapide « Revenir au mois actuel » lorsque la période affichée diffère du mois courant.
  * **Refonte UI/UX de `BudgetSettingsSheet` (Étape 131 — `BudgetSettingsSheet.tsx`, `ExportActionsCard.tsx`) :** ajout d'un bandeau récapitulatif d'identité en tête (nom, badge `Personnel` / `Partagé · N membres`, cycle actif), raccourcis rapides (`1er`, `25`, `27`, `28`) + aperçu dynamique du cycle, bouton `Enregistrer` activé uniquement sur modification (`isDirty`), icône `LayoutTemplate` pour *Scénarios de budget*, isolation de la suppression dans une *Zone de danger* dédiée (et retrait de *Créer un nouvel espace*), déplacement du *Calculateur 50/50 & Prorata* dans l'onglet `Membres (N)` et structuration de l'onglet `Données` en 2 blocs (*Rapports & Exports* / *Sauvegarde & Restauration*).
  * **Refonte UI/UX de `ProfileSheet` en 3 Onglets (Étape 132 — `ProfileSheet.tsx`, `authDomain.ts`) :** bandeau récapitulatif d'identité en tête (avatar, prénom, e-mail, version) et découpage en 3 onglets contextuels (`Profil` avec *Mode discret*, identité `isDirty` et déconnexion ; `Préférences` avec thème, langue, onglet par défaut `isDirty` et notifications/rappels ; `Sécurité` avec mot de passe, clé de récupération, biométrie et *Zone de danger* isolée).
  * **Micro-Interactions & Célébrations Base Zéro (Étape 133 — `AnimatedAmount.tsx`, `RingGauge.tsx`, `ZeroBasedBanner.tsx`, `SavingsGoalsList.tsx`, `index.css`) :** animation douce (`requestAnimationFrame` ~280 ms, `tabular-nums`, respect `prefers-reduced-motion`) des montants clés dans `RingGauge` et `ZeroBasedBanner`, et micro-célébration discrète (`.animate-eparnio-celebrate` + haptique `success`) déclenchée uniquement sur transition vers `0 €` à répartir ou `100 %` d'un objectif d'épargne.
  * **Accessibilité (A11y) & Lisibilité en Mobilité (Étape 134 — `BottomNav.tsx`, `TopHeader.tsx`, `index.css`) :** contraste renforcé des onglets inactifs (`text-slate-500 dark:text-slate-400`), cibles tactiles `44×44 px` (`h-11 w-11`) sur tous les boutons d'action du `TopHeader` dès le mobile, et `scroll-behavior: auto !important` dans `@media (prefers-reduced-motion: reduce)`.
  * **Nettoyage & Centralisation i18n `FR` / `EN` (Étape 135 — `fr.ts`, `en.ts`, `PeriodSelector.tsx`, `ZeroBasedBanner.tsx`, `QuickDateChips.tsx`, `NumericKeypad.tsx`, `ApplePayShortcutGuideSheet.tsx`, `SavingsGoalsList.tsx`, etc.) :** migration des derniers libellés et `aria-label` français en dur (dont le guide Apple Pay) vers les dictionnaires `FR` / `EN` à parité stricte vérifiée par `i18n.test.tsx`.
  * **Slot Unique de Bandeau, « Native Feel » Mobile, `GoalFormSheet` & Palette Nocturne (Étapes 136 à 139 — `progressiveDisclosure.ts`, `BottomSheet.tsx`, `PeriodSelector.tsx`, `GoalFormSheet.tsx`, `PastelEnvelopeCard.tsx`, `index.css`) :** arbitrage d'un seul bandeau contextuel prioritaire dans `Budget → Synthèse`, pied de tiroir collant (`footer`) + `visualViewport` + variante plein écran `size="full"` sur `BottomSheet`, swipe horizontal sur `PeriodSelector`, refonte progressive de `GoalFormSheet`, et palette sombre apaisée sur les tuiles pastel.
  * **Refactoring d'Architecture Frontend & Transitions Natives des Popins (Étape 140 — `features/app/`, `useDelayedUnmount.ts`, `BottomSheet.tsx`, `index.css`) :**
    * Extraction des modales/tiroirs hors de `App.tsx` (`1 605 → 1 285` L) vers `AppModalsHost.tsx` et 3 hôtes de domaine (`TransactionModalsHost.tsx`, `SavingsModalsHost.tsx`, `WorkspaceModalsHost.tsx`) conservant tous les `lazy()` / `Suspense`.
    * Découpage des 5 écrans > 800 lignes en sous-composants cohésifs : `features/budget/closing/` (`MonthClosingWizard`), `features/transactions/add-expense/` (`AddExpenseSheet`), `features/budget/search/` (`GlobalSearchModal`, `SearchIdleHub`), `features/auth/profile/ProfileSecurityExtras.tsx` (`ProfileSheet`) et `features/budget/creation/` (`CreationFormModal`).
    * Poursuite de la modularisation (`v0.22.0`) : `features/auth/onboarding/` (`OnboardingWizard`), `features/budget/templates/` (`BudgetTemplatesSheet`), `features/budget/rules/` (`PayeeRulesSheet`) et ajout du tiroir `ReconcileBalanceSheet.tsx` + moteur `utils/reconcileBalance.ts` (Étape 180).
    * Transition native bas → haut à l'ouverture (`translateY(100%) → 0`) et haut → bas à la fermeture (`eparnio-sheet-closing` + `useDelayedUnmount` 320 ms) sur toutes les popins `BottomSheet`, compatible tous navigateurs et WebViews mobiles.
  * **Polish Bancaire & Ergonomie de Saisie (Étapes 141 à 143 — `EnvelopesList.tsx`, `AddExpenseSheet.tsx`, `PastelEnvelopeCard.tsx`, `transactionsDomain.ts`) :**
    * **Jauge des enveloppes avec report (`EnvelopesList.tsx`) :** plafond de `RingGauge` calculé sur `totalAvailable` (`plannedEnvelopes + totalRollover`) + micro-badge discret `+ X € reportés` / `+ X € rolled over` lorsque `totalRollover > 0`.
    * **Saisie ultra-linéaire (`AddExpenseSheet.tsx`) :** raccourcis compacts **OCR (`Camera`)** et **Dictée vocale (`Mic`)** placés dans l'en-tête de la carte `Nom` (laissant 100 % de la largeur au champ texte), suppression du champ redondant `ExpressInputSection` tout en conservant `parseNaturalExpense` pour la dictée vocale.
    * **Contraste pastel garanti (`PastelEnvelopeCard.tsx`) :** normalisation HSL (`hexToHsl`) des couleurs hexadécimales personnalisées hors `PASTEL_THEME_MAP` (`L=90%` clair, `L=15%` sombre, `L=45%` anneau) pour garantir la lisibilité WCAG AA en modes clair et sombre.
  * **Audit & Durcissement Sécurité (Étapes 144 & 145 — `webauthn.controller.ts`, `auth.middleware.ts`, `csrf.middleware.ts`, `notification.controller.ts`, `useAuthStore.ts`, `frontend/vercel.json`) :**
    * **WebAuthn :** validation stricte de `Origin` / `rpID` contre la liste blanche serveur `env.CORS_ORIGIN` (`403` si non autorisé) et réponses factices indiscernables (`200`) sur `POST /api/auth/webauthn/login/options` contre l'énumération d'utilisateurs.
    * **Sessions & Anti-CSRF :** séparation stricte `type: 'access'` vs `type: 'refresh'` dans les JWT, harmonisation des cookies `HttpOnly` (`setAuthCookies`) sur `register`, `login` et `verifyWebAuthnLogin`, retrait du JWT de `localStorage` (`useAuthStore.ts`), et middleware `csrfOriginProtection` sur `/api`.
    * **Anti-SSRF & En-têtes HTTP :** liste blanche HTTPS des fournisseurs Web Push officiels (FCM/Google, Apple, Mozilla, Windows) dans `subscribeSchema`, et ajout de `Strict-Transport-Security` (HSTS) + `Content-Security-Policy` (CSP) dans `frontend/vercel.json`.
  * **Module de Prédictions de Dépenses & Revenus (Étape 184 — `prediction.service.ts`, `period.controller.ts`, `period.routes.ts`, `PredictionsSheet.tsx`, `prediction.types.ts`) :**
    * Moteur statistique 100 % déterministe et explicable exposant `GET /api/budgets/:budgetId/periods/:periodId/predictions` : **Cold Start** (`hasEnoughHistory` dès 2 mois complets), **atterrissage de fin de mois** par enveloppe (vélocité pondérée + historique + date de dépassement estimée), **calibrage Base Zéro** (médiane pondérée 3–6 mois filtrée par IQR + ajustement saisonnier dès 12 mois), **fourchette de revenus variables** (*Prudent / Médian / Optimiste* vs charges fixes) et **détection de récurrences cachées** (montants nets après remboursement).
    * Intégration lazy-load dans `BudgetOverlaysHost.tsx`, `BudgetToolsSheet.tsx` et `BudgetTab.tsx` avec application sélective des plafonds suggérés, marquage récurrent en 1 tap, raccourci `Combler` (`CoverOverspendSheet`), alerte *Just-in-Time* dans `BudgetTodayView.tsx`, action rapide `⌘K` (`buildSearchQuickActions.ts`), pré-remplissage 1-tap dans `MonthClosingWizard.tsx` (`MonthClosingNextMonthStep.tsx`) et astuce FR/EN dans `splashTips.ts`.

````

---

## `DEPLOY_GUIDE.md`

````md
# Guide de Déploiement Gratuit — Eparnio (MongoDB Atlas + GitHub + Render + Vercel)

> Ce fichier est ignoré par Git (`.gitignore`) et **ne sera pas commité**. Il récapitule pas à pas la mise en production 100 % gratuite d'Eparnio.

---

## Vue d'ensemble de l'architecture en production

1. **Base de données :** **MongoDB Atlas** (formule gratuite *M0 Sandbox*, 512 Mo).
2. **Code source :** **GitHub** (dépôt privé ou public).
3. **Backend API (`backend/`) :** **Render** (Web Service gratuit).
4. **Frontend PWA (`frontend/`) :** **Vercel** (hébergement statique gratuit).

---

## Étape 1 — Créer la base MongoDB Atlas (Gratuit)

1. Crée un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Clique sur **+ Create** (ou *Build a Database*) et choisis :
   - **Plan :** `M0` (**Free**).
   - **Provider & Region :** AWS — choisis une région européenne proche (ex. `Paris (eu-west-3)` ou `Frankfurt (eu-central-1)`).
   - **Name :** `eparnio-cluster`.
3. **Créer un utilisateur de base de données :**
   - Dans *Database Access* > **+ Add New Database User** :
     - Méthode : **Password**.
     - Username : ex. `eparnio_prod`.
     - Password : génère un mot de passe fort (sans caractères spéciaux problématiques dans les URLs, ou encode-le en URL).
     - Rôle : **Read and write to any database**.
4. **Autoriser l'accès réseau :**
   - Dans *Network Access* > **+ Add IP Address** :
   - Clique sur **Allow Access from Anywhere** (`0.0.0.0/0`) — nécessaire car les serveurs gratuits de Render ont des IP dynamiques.
5. **Récupérer l'URL de connexion :**
   - Dans *Database* > **Connect** > **Drivers** (Node.js) :
   - Copie la chaîne de connexion, par exemple :
     ```text
     mongodb+srv://eparnio_prod:<PASSWORD>@eparnio-cluster.xxxxx.mongodb.net/eparnio?retryWrites=true&w=majority&appName=eparnio-cluster
     ```
   - Remplace `<PASSWORD>` par ton mot de passe et vérifie que `/eparnio` est bien présent avant le `?`.

---

## Étape 2 — Committer le projet sur GitHub

1. Vérifie qu'aucun fichier sensible (`.env`, `DEPLOY_GUIDE.md`) n'est suivi par Git :
   ```bash
   git status
   ```
   *(Les fichiers `backend/.env`, `frontend/.env` et `DEPLOY_GUIDE.md` ne doivent **jamais** apparaître dans `git status`.)*
2. Si le dépôt Git n'est pas encore initialisé :
   ```bash
   git init
   git add .
   git commit -m "feat: initial Eparnio app with dark mode and security hardening"
   ```
3. Crée un nouveau dépôt sur [GitHub](https://github.com/new) (nom : `eparnio`, privé de préférence), puis pousse le code :
   ```bash
   git branch -M main
   git remote add origin https://github.com/<TON_PSEUDO>/eparnio.git
   git push -u origin main
   ```

---

## Étape 3 — Déployer le Backend sur Render (Gratuit)

1. Crée un compte sur [Render](https://render.com) et connecte ton compte GitHub.
2. Clique sur **New +** > **Web Service** et sélectionne ton dépôt `eparnio`.
3. Configure le service :
   - **Name :** `eparnio-api`
   - **Region :** Frankfurt (EU Central)
   - **Branch :** `main`
   - **Root Directory :** `backend`
   - **Runtime :** `Node`
   - **Build Command :** `npm install && npm run build`
   - **Start Command :** `npm start`
   - **Instance Type :** `Free`
4. Ajoute les **Environment Variables** dans Render (section *Environment*) :
   - `NODE_ENV` = `production`
   - `PORT` = `10000` *(ou laisse Render l'injecter automatiquement)*
   - `MONGO_URI` = `mongodb+srv://eparnio_prod:EparnioProd2026@projects.aebuh.mongodb.net/eparnio?retryWrites=true&w=majority` 
   - `JWT_SECRET` = `eparnio-prod-env-secret-key-at-least-32-chars`
   - `JWT_EXPIRES_IN` = `24h`
   - `FRONTEND_URL` = `https://eparnio.vercel.app` *(tu la mettras à jour juste après l'étape 4 si ton URL Vercel diffère)*
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = `<ton-email@gmail.com>`
   - `SMTP_PASS` = `<ton mot de passe d'application Gmail à 16 caractères>`
   - `SMTP_FROM` = `Eparnio <ton-email@gmail.com>`
5. Clique sur **Create Web Service**.
6. Une fois le déploiement terminé, note l'URL publique du backend, par exemple :
   `https://eparnio-api.onrender.com`
   *(Tu peux tester `https://eparnio-api.onrender.com/api/health` si disponible, ou vérifier les logs Render : `MongoDB connecté`.)*

> **Note sur la formule gratuite Render :** Le service gratuit s'endort après 15 minutes d'inactivité et met ~30-50 secondes à se réveiller au premier appel.

---

## Étape 4 — Déployer le Frontend sur Vercel (Gratuit)

1. Crée un compte sur [Vercel](https://vercel.com) et connecte ton compte GitHub.
2. Clique sur **Add New...** > **Project** et importe ton dépôt `eparnio`.
3. Configure le projet :
   - **Framework Preset :** `Vite`
   - **Root Directory :** `frontend` *(clique sur Edit et sélectionne `frontend`)*
   - **Build Command :** `npm run build`
   - **Output Directory :** `dist`
4. Ajoute la variable d'environnement dans **Environment Variables** :
   - `VITE_API_URL` = `https://eparnio-api.onrender.com/api` *(l'URL Render de l'étape 3 suivie de `/api`)*
5. Clique sur **Deploy**.
6. Une fois déployé, note ton URL Vercel, par exemple :
   `https://eparnio.vercel.app`

---

## Étape 5 — Finaliser le CORS et vérifier en production

1. Retourne sur **Render** > ton service `eparnio-api` > **Environment**.
2. Vérifie que `FRONTEND_URL` correspond **exactement** à ton URL Vercel (sans slash final `/`), ex. :
   `FRONTEND_URL` = `https://eparnio.vercel.app`
3. Sauvegarde (Render redémarre automatiquement le backend).
4. Ouvre ton URL Vercel sur mobile ou ordinateur :
   - Crée un compte de test (ou connecte-toi).
   - Vérifie la création d'un budget, d'un revenu/dépense, et le switch **Clair / Sombre**.
   - Vérifie l'envoi d'e-mail de réinitialisation si tu as configuré `SMTP_*`.

---

## Étape 6 (Optionnelle) — Configurer le compte Gmail gratuit pour l'envoi d'e-mails (`SMTP_*`)

Eparnio utilise **Gmail SMTP** (gratuit, jusqu'à 500 e-mails/jour) pour envoyer les codes à 6 chiffres de réinitialisation de mot de passe.

1. Utilise un compte Gmail existant ou crée un compte dédié (ex. `eparnio.app@gmail.com`).
2. **Active la validation en 2 étapes** sur ce compte Google :
   - Va dans [myaccount.google.com/security](https://myaccount.google.com/security).
   - Dans *Comment vous connecter à Google*, active **Validation en deux étapes**.
3. **Génère un mot de passe d'application (16 caractères) :**
   - Toujours dans [myaccount.google.com/security](https://myaccount.google.com/security) (ou via la barre de recherche en haut : *Mots de passe des applications*).
   - Donne un nom (ex. `Eparnio Render`) puis clique sur **Créer**.
   - Copie le mot de passe à 16 caractères généré (sans espaces).
4. **Renseigne les variables dans Render (`backend/.env` en local) :**
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = `<ton-email@gmail.com>`
   - `SMTP_PASS` = `<les 16 caractères sans espaces>`
   - `SMTP_FROM` = `Eparnio <ton-email@gmail.com>`

---

## Étape 7 — Configurer les 2 Crons gratuits sur `cron-job.org` (Notifications Push & Keep-Alive Render)

Sur le plan gratuit **Render**, le backend s'endort après 15 minutes d'inactivité (ce qui empêche le `node-cron` interne de se déclencher). On utilise **[cron-job.org](https://cron-job.org)** (100 % gratuit) avec **2 cronjobs** :

### Prérequis côté Render
1. Génère une clé secrète aléatoire sur ton Mac :
   ```bash
   openssl rand -hex 32
   ```
2. Dans **Render → ton service backend → Environment**, ajoute :
   ```env
   CRON_SECRET=<la-clé-générée>
   ```

### Cron 1 — Déclenchement des Notifications Web Push (`POST /api/notifications/cron/run`)
Exécute les 4 vérifications Push (charges fixes à J-2 regroupées, seuils d'enveloppes 75/80/90/100 % avec jours restants, rappel quotidien et *Point du dimanche*) avec anti-spam en base :
* **Title :** `Eparnio — Notifications Push`
* **URL :** `https://<ton-backend>.onrender.com/api/notifications/cron/run`
* **Execution schedule :** Toutes les heures (`0 * * * *`, Timezone `Europe/Paris`)
* **Onglet `ADVANCED` :**
  * **Request method :** `POST`
  * **Headers :** `X-Cron-Secret` = `<ton-CRON_SECRET>`
  * **Request timeout :** `30` secondes
  * **Authentication / Body :** désactivé / vide
* **Vérification :** bouton **TEST RUN** → `200 OK` + JSON `{ "status": "ok", "dueAlerts": ..., "thresholdAlerts": ..., "dailyReminders": ..., "weeklyDigests": ... }`.

### Cron 2 — Keep-Alive Render 7h–23h (`GET /api/health`)
Maintient le backend Render éveillé toute la journée (7h00 → 23h59) tout en le laissant dormir la nuit (~480 h/mois, largement sous le quota gratuit de 750 h/mois) :
* **Title :** `Eparnio — Keep Alive Render`
* **URL :** `https://<ton-backend>.onrender.com/api/health`
* **Execution schedule (Custom) :** `*/10 7-23 * * *` (Minutes : `0, 10, 20, 30, 40, 50` ; Hours : `7` à `23` ; Timezone `Europe/Paris`)
* **Onglet `ADVANCED` :**
  * **Request method :** `GET`
  * **Headers :** aucun nécessaire (`/api/health` est public et ne touche pas MongoDB)
  * **Request timeout :** `30` secondes

````

---

## `README.md`

````md
<div align="center">
  <img src="frontend/public/icon.svg" alt="Logo Eparnio" width="84" />
  <h1>Eparnio</h1>
  <p><strong>Reprenez le contrôle de vos finances sans connecter votre banque.</strong></p>
  <p>Application Mobile-First (PWA) de gestion budgétaire personnelle et partagée, basée sur le <strong>Budget Base Zéro</strong> et la saisie proactive.</p>

  <p>
    <img src="https://img.shields.io/badge/version-0.24.0-7C3AED?style=flat-square" alt="Version 0.24.0" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=000" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=fff" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=fff" alt="Node.js" />
    <img src="https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square&logo=mongodb&logoColor=fff" alt="MongoDB" />
    <img src="https://img.shields.io/badge/PWA-Offline--First-1D7DFA?style=flat-square" alt="PWA Offline-First" />
  </p>

  <p>
    <a href="./USER_GUIDE.md">📖 Manuel Utilisateur</a> ·
    <a href="./ARCHITECTURE.md">🏗️ Architecture</a> ·
    <a href="./ROADMAP.md">🗺️ Roadmap</a> ·
    <a href="./ANDROID_APK_GUIDE.md">📱 Guide Android</a>
  </p>
</div>

---

## 📑 Sommaire

- [Pourquoi Eparnio ?](#-pourquoi-eparnio-)
- [Fonctionnalités clés](#-fonctionnalités-clés)
- [Architecture](#-architecture)
- [Démarrage rapide](#-démarrage-rapide)
- [Commandes & Tests](#-commandes--tests)
- [Production & Documentation](#-production--documentation)

---

## 💡 Pourquoi Eparnio ?

Contrairement aux applications bancaires passives qui affichent vos dépenses *après coup*, **Eparnio** applique la méthode du **Budget Base Zéro** : chaque euro gagné reçoit un rôle précis **avant** d'être dépensé :

```text
Revenus du mois − Dépenses fixes − Enveloppes variables − Épargne = 0 €
```

* **100 % privé :** aucune connexion bancaire, aucun identifiant bancaire transmis à un tiers.
* **100 % débloqué :** budgets multiples, récurrences, partage en couple/coloc et exports sans barrière payante.
* **Pensé pour le pouce (PWA) :** saisie en moins de 5 secondes, mode hors-ligne complet, thème clair/sombre et bilingue **FR / EN**.

---

## ✨ Fonctionnalités clés

### 1. Budget Base Zéro & Quotidien
* **4 onglets pouce-centrés autour du `+` central :** `Budget` (avec réservoir `Revenus` en 1 tap), `Enveloppes` (variables), `Fixes` (charges fixes & abonnements) et `Épargne` (objectifs & patrimoine).
* **Saisie express :** pavé numérique tactile avec mini-calculatrice, **dictée vocale & langage naturel 100 % local**, **scan de ticket OCR local**, favoris 1-tap, tickets fractionnés et **remboursements attendus** (recrédit automatique de l'enveloppe d'origine).
* **Cycle sur-mesure :** jour de début de mois libre (`1` à `31`), reconduction automatique des récurrents, **Rollover** d'enveloppes et **clôture de fin de mois** guidée.

### 2. Pilotage, Patrimoine & Productivité
* **Dashboard Budget unifié (Surface calme + Drill-down + Just-in-Time) :** 3 cartes clés cliquables (drill-down vers répartition `50/30/20`, *Burn Rate* et *Tendances*), pastille Indice de Sérénité, alertes *Just-in-Time* (**Remboursements en attente**, enveloppes sous tension, recalibrage), section *Analyses & Tendances* repliable, Calendrier & trésorerie prévisionnelle, Patrimoine Net (`Actifs − Passifs`), Simulateur *« Et si… ? »* et Eparnio Wrapped.
* **Palette unifiée `⌘K` / `Ctrl+K` :** recherche multi-mois + **21 actions & outils rapides** filtrables instantanément.
* **Souveraineté des données :** import CSV/OFX local avec règles d'auto-catégorisation (`Payee Rules`), exports PDF mensuel/annuel, CSV et sauvegarde/restauration JSON v2.

### 3. Budget Commun & Temps Réel
* **Multi-budgets illimités** (Perso, Couple, Colocation, Vacances…) avec sélecteur rapide.
* **Partage simplifié :** lien unique & **QR Code SVG généré côté client** (valables 24 h), rôles (`owner` / `editor` / `viewer`), fil d'activité en temps réel (**SSE**), pastilles *« Payé par »* et **calculateur 50/50 & Prorata**.

### 4. PWA Hors-Ligne, Confort & Sécurité
* **Offline-First :** lecture à froid via **IndexedDB** (TTL 7 j) et file d'écriture résiliente avec gestion des conflits (`OfflineQueueSheet`), Pull-to-Refresh tactile et pastilles d'alerte sur la `BottomNav`.
* **Confidentialité & Sécurité :** **Mode Discret** (`Alt + H`), WebAuthn (Face ID / Empreinte), cookies `HttpOnly` révocables (`tokenVersion`), clé de récupération gratuite + reset SMTP Gmail, protection anti-CSRF, Helmet + CSP/HSTS et suppression de compte RGPD.

---

## 🏗️ Architecture

```mermaid
flowchart LR
  PWA["Frontend PWA\nReact 18 · TypeScript · Tailwind\nTanStack Query + IndexedDB"]
  API["Backend API REST & SSE\nNode.js · Express · Zod v4\nJWT HttpOnly · OpenAPI 3.1"]
  DB[("MongoDB\nMongoose")]

  PWA <-->|"HTTPS JSON / SSE"| API
  API <--> DB
```

* `frontend/` : Web App Mobile-First / PWA (Vite, React 18, TypeScript, Tailwind CSS, TanStack Query, Zustand, `vite-plugin-pwa`).
* `backend/` : API REST JSON (Node.js, Express, TypeScript, Mongoose, Zod v4, Swagger UI `/api/docs`).
* `docker-compose.yml` : MongoDB local lié à `127.0.0.1:27017`.

---

## 🚀 Démarrage rapide

### Prérequis
* **Node.js ≥ 20** & npm
* **Docker** (pour MongoDB local)

### Installation

```bash
# 1. Installer les dépendances (racine, backend et frontend)
npm install && npm install --prefix backend && npm install --prefix frontend

# 2. Copier les variables d'environnement
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Démarrer MongoDB en arrière-plan
docker-compose up -d

# 4. Lancer simultanément le backend (4000) et le frontend (5173)
npm run dev
```

> **Optionnel (SMTP Gmail gratuit) :** renseignez `SMTP_USER` et un mot de passe d'application `SMTP_PASS` dans `backend/.env` pour envoyer les codes de réinitialisation par e-mail (en dev, le code s'affiche dans les logs `[Eparnio DEV SMTP]`).

### URLs locales

| Service | URL |
| :--- | :--- |
| **Application Web (PWA)** | http://localhost:5173 |
| **API REST** | http://localhost:4000 |
| **Health Check** | http://localhost:4000/api/health |
| **Swagger UI (OpenAPI 3.1.0)** | http://localhost:4000/api/docs |

---

## 🧪 Commandes & Tests

Toutes les commandes s'exécutent depuis la racine `Eparnio/` :

| Commande | Description |
| :--- | :--- |
| `npm run dev` | Lance simultanément le backend (`[API]`) et le frontend (`[WEB]`). |
| `npm run dev --prefix frontend` | Lance uniquement le frontend Vite (sans Docker/MongoDB). |
| `npm run typecheck` | Vérification TypeScript stricte (`tsc --noEmit`) backend + frontend. |
| `npm test` | Suites de tests unitaires et d'intégration (Vitest + Supertest). |
| `npm run test:coverage` | Tests avec rapport de couverture (`@vitest/coverage-v8`). |
| `npm run build` | Builds de production backend et frontend (PWA). |

---

## 📚 Production & Documentation

### Crons de production (`cron-job.org` + Render)

| Cron | Endpoint | Fréquence | Auth |
| :--- | :--- | :--- | :--- |
| **Notifications Push** | `POST /api/notifications/cron/run` | Toutes les heures (`0 * * * *`) | `X-Cron-Secret` |
| **Keep-Alive Render** | `GET /api/health` | Toutes les 10 min (`*/10 7-23 * * *`) | Aucune |

### Guides du projet

* [📖 Manuel Utilisateur & Règles de Gestion](./USER_GUIDE.md)
* [📋 Cahier des charges & Design System](./SPECIFICATIONS_EPARNIO.md)
* [🏗️ Architecture technique & Contrat API](./ARCHITECTURE.md)
* [🗺️ Roadmap de développement (Étapes 165 à 184)](./ROADMAP.md) · [Archive (Étapes 1 à 164)](./docs/roadmap-archive/ROADMAP_ETAPES_1_164.md)
* [📱 Guide APK Android & Widgets](./ANDROID_APK_GUIDE.md)

````

---

## `ROADMAP.md`

````md
# Roadmap de Développement — Eparnio

> Suivi séquentiel du projet **Eparnio** (développement piloté par l'IA).
> Chaque étape doit être validée techniquement (`npm run typecheck` + `npm run test:coverage` pour garantir aucune régression et vérifier la couverture de code) avant de passer à la suivante.

---

> **Archives :** Les étapes 1 à 164 sont archivées dans [docs/roadmap-archive/ROADMAP_ETAPES_1_164.md](./docs/roadmap-archive/ROADMAP_ETAPES_1_164.md).

---

## Étape 165 : Modularisation Frontend, Audit de Bundle / Lazy-Loading & Polish UI

> **Objectif :** Alléger les 3 fichiers frontend les plus denses (`BudgetSwitcher.tsx`, `AddExpenseSheet.tsx`, `App.tsx`), éliminer les derniers imports statiques alourdissant le bundle initial et les onglets principaux, et affiner l'UI de `TopHeader` et de la popin *« Nouveau scénario »*.

- [x] **1. Découpage des Fichiers Denses (`BudgetSwitcher.tsx`, `AddExpenseSheet.tsx`, `App.tsx`) :**
  * Extraire `ShareBudgetModal` dans `frontend/src/components/layout/ShareBudgetModal.tsx` (ré-exporté depuis `BudgetSwitcher.tsx` pour compatibilité).
  * Extraire la logique de formulaire de `AddExpenseSheet.tsx` dans `frontend/src/features/transactions/add-expense/useAddExpenseForm.ts` et ses sous-composants `EnvelopeChipsSelector.tsx` et `ExpenseSheetFooter.tsx` (`645 → 209` lignes).
  * Extraire le contrôleur d'orchestration et l'hôte de transfert d'épargne hors de `App.tsx` vers `frontend/src/features/app/useAppShellController.ts` et `frontend/src/features/app/EnvelopeSavingsTransferHost.tsx` (`477 → 166` lignes).
- [x] **2. Audit de Taille de Bundle & Lazy-Loading (`AppTabContent.tsx`, `BudgetOverlaysHost.tsx`, `ShareBudgetModal.tsx`, `utils/emergencyFund.ts`) :**
  * Extraire `computeEmergencyFundAmount` dans `frontend/src/utils/emergencyFund.ts` pour ne plus embarquer `SavingsHealthCard.tsx` dans le chunk d'entrée (`index` : `303.18 kB → 297.66 kB`).
  * Passer `BudgetToolsSheet` (`6.74 kB`) et `BudgetDashboardConfigSheet` (`8.35 kB`) en `lazy()` dans `BudgetOverlaysHost.tsx` (`BudgetTab` : `57.26 kB → 43.08 kB`, soit `−25 %`).
  * Passer `QrCodeModal` (`5.74 kB`) en `lazy()` dans `ShareBudgetModal.tsx` (`BudgetSwitcher` : `14.11 kB → 9.01 kB`, soit `−36 %`).
- [x] **3. Polish UI (`TopHeader.tsx`, `BudgetTemplatesSheet.tsx`) & Tests :**
  * Retirer le badge visuel `⌘K` à côté de l'icône de recherche dans `TopHeader.tsx` (bouton rond `h-11 w-11` harmonisé, raccourci clavier `⌘K` et infobulle conservés) et mettre à jour `gestureHints.test.tsx`.
  * Remplacer le `<datalist>` natif du navigateur dans `BudgetTemplatesSheet.tsx` (*« Nouveau scénario »*) par un composant `TemplateEnvelopeCombobox` aligné sur le style de `DropdownSelect` (menu flottant `rounded-2xl shadow-xl`, icônes, coche violette, thème sombre).
  * Valider par `npm run typecheck`, `npm --prefix frontend run build` et les tests ciblés (`gestureHints.test.tsx`, `budgetTemplates.test.tsx`).


---

## Étape 166 : Écran de Chargement Enrichi (`AuthSplashFallback`) — Logo Eparnio, Statut Progressif & 30 Astuces Interactives *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Transformer le temps d'attente au démarrage (notamment lors du *cold start* d'un hébergement serveur gratuit) en un moment rassurant et utile, en remplaçant l'icône `€` générique par le vrai logo Eparnio (enveloppe + coche verte) et en affichant progressivement des astuces / « Le saviez-vous ? » interactives.

- [x] **1. Logo Eparnio & Micro-Animation (`frontend/src/features/app/AuthSplashFallback.tsx`) :**
  * Remplacer le carré dégradé affichant `€` par un composant SVG fidèle au logo de `frontend/public/icon.svg` (fond dégradé violet `#7C3AED` → bleu `#1D7DFA`, enveloppe blanche et pastille vert émeraude `#22C55E` avec coche) en format `64×64 px` ou `72×72 px`, accompagné du nom **Eparnio**.
  * Ajouter une micro-animation douce (respiration subtile du halo ou léger *pulse* sur la pastille verte) + une barre de progression indéterminée fine, entièrement désactivée si `prefers-reduced-motion: reduce` est actif.
- [x] **2. Affichage Progressif Anti-Flash & Messages de Statut (`AuthSplashFallback.tsx`) :**
  * **De `0` à `1,5 s` :** afficher uniquement le logo et le titre **Eparnio** pour éviter tout effet de flash lorsque le serveur est déjà chaud.
  * **Après `1,5 s` :** faire apparaître en fondu doux le statut *« Connexion à votre espace… »* ainsi que la carte d'astuce interactive.
  * **Après `6 s` :** faire évoluer le statut vers un message rassurant (*« Le serveur se réveille, encore quelques secondes… »*) pour indiquer clairement à l'utilisateur que l'application n'est pas bloquée.
- [x] **3. Catalogue de 30 Astuces & « Le saviez-vous ? » Interactives (`frontend/src/features/app/splashTips.ts`, `locales/fr.ts`, `locales/en.ts`) :**
  * Créer un catalogue de **30 astuces** courtes (2–3 lignes max sur mobile), classées par badges colorés (`🎯 Base Zéro`, `⚡ Productivité`, `📊 Pilotage`, `🔄 Automatisation`, `🔒 Confidentialité`, `👥 Partage`, `🔐 Sécurité`) avec parité complète **i18n `FR` / `EN`** et support **modes clair et sombre** :
    1. **Budget Base Zéro** (attribuer chaque euro jusqu'à `0 €` restant).
    2. **Mode Essentiel / Détaillé** (basculer entre 3 cartes clés et vue détaillée personnalisable dans l'onglet Budget).
    3. **Clôture de fin de mois** (bilan en mode Stories + verrouillage rouvrable en 1 tap).
    4. **Bilan annuel / Eparnio Wrapped** (rétrospective et extraction annuelle dans *Outils & Bilans*).
    5. **Simulateur « Et si… ? »** (tester l'impact d'un achat, revenu ou charge avant de modifier son budget).
    6. **Pointage bancaire (`✓`)** (suivre son solde estimé réel en compte).
    7. **Palette rapide (`⌘K` / 🔍)** (recherche multi-mois et 21 actions rapides).
    8. **Dictée vocale & Scan OCR** (saisie rapide 100 % locale sur l'appareil).
    9. **Tickets fractionnés (Split)** (répartir un ticket entre plusieurs enveloppes dans les options avancées).
    10. **Remboursements attendus** (recréditer l'enveloppe d'origine dès réception sans fausser les revenus).
    11. **Règles d'auto-catégorisation** (pré-sélection automatique d'enveloppe par commerçant).
    12. **Combler une enveloppe** (transférer du budget entre enveloppes sans casser le Base Zéro).
    13. **Abonnements & simulateur de résiliation** (repérer ses charges récurrentes et économies annuelles).
    14. **Reconduction & Rollover** (reconduction auto des récurrents + report de solde d'enveloppe).
    15. **Scénarios de budget** (modèles mois normal, vacances, mois serré applicables en 1 tap).
    16. **Patrimoine Net** (actifs/passifs liés aux objectifs d'épargne sans double comptage).
    17. **Budget partagé** (bascule perso/commun en 1 tap, invitation QR Code, calcul 50/50 ou prorata).
    18. **Cycle sur mesure** (personnaliser le jour de début de cycle budgétaire dans les paramètres).
    19. **Mode Discret** (activer le floutage des montants depuis les paramètres du profil ou `Alt+H` sur ordinateur).
    20. **Hors-ligne & Souveraineté** (saisie sans réseau avec synchro auto + exports JSON/CSV/PDF à tout moment).
    21. **Mini-calculatrice intégrée** (touches `+` / `−` directement sur le pavé numérique tactile).
    22. **Annulation express (Undo)** (bandeau *Annuler* disponible 5 secondes après suppression/modification).
    23. **Notes & Tags (`#`)** (ajouter des `#tags` dans les options avancées pour filtrer ses frais liés).
    24. **Navigation rapide entre les mois** (tap sur le mois dans `PeriodSelector` pour sauter à n'importe quelle période).
    25. **Actualisation au geste** (Pull-to-Refresh sur mobile pour rafraîchir budget et enveloppes).
    26. **Burn Rate & Budget quotidien** (suivre son rythme de dépense et son budget par jour restant).
    27. **Calendrier prévisionnel** (visualiser les prochaines échéances de charges fixes).
    28. **Surplus d'enveloppe vers Épargne** (transférer le restant d'une enveloppe vers un objectif).
    29. **Import CSV / OFX** (importer un relevé bancaire depuis les outils du budget).
    30. **Biométrie & Clé de récupération** (Face ID / empreinte dans le profil + clé de récupération).
  * **Interaction & persistance :** rotation automatique toutes les `5–6 s` (en fondu doux), **tap sur la carte** (avec indicateur discret *« Toucher pour une autre astuce »*) pour passer immédiatement à la suivante, et mémorisation du dernier index affiché dans `localStorage` (`eparnio:lastSplashTipIndex`) pour varier l'astuce à chaque ouverture.
- [x] **4. Tests, Accessibilité & Validation (`authSplashFallback.test.tsx`) :**
  * Vérifier le rendu du logo SVG (enveloppe + coche), l'absence de carte d'astuce avant `1,5 s`, son apparition après `1,5 s`, le changement de message rassurant après `6 s`, le passage à l'astuce suivante au clic/tap, la rotation automatique, la persistance `localStorage` et la parité i18n `FR` / `EN`.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Scénarios « Et si… ? » Enrichis par les Tendances Annuelles *(100 % Frontend)*

> **Objectif :** Enrichir le simulateur `WhatIfSimulatorSheet` avec des **scénarios pré-calculés en 1 tap** exploitant l'API de prédictions existante (`prediction.service.ts` — Étape 184) et la saisonnalité des 12 derniers mois, tout en restant 100 % déterministe, explicable et respectueux du *Cold Start*.

- [ ] **1. Générateur de Scénarios Saisonniers (`frontend/src/features/analytics/whatIfScenarios.ts`) :**
  * Construire des scénarios rapides en 1 tap à partir des données de `predictions` (lorsque `hasEnoughHistory === true`) :
    * **Baisse de revenus (`-15 %`)** croisée avec le socle des charges fixes réelles.
    * **Mois saisonnier** (ex. *Rentrée / Vacances / Fêtes*) lorsque l'historique détecte une hausse saisonnière (`≥ 12` mois).
    * **Objectif d'épargne renforcé (`+X €/mois`)** avec projection de l'impact sur le *Reste à vivre* et l'horizon de 12 mois.
  * Retourner pour chaque scénario une explication lisible (`reason`) et le niveau de confiance (`low` / `medium` / `high`).
- [ ] **2. Intégration dans `WhatIfSimulatorSheet.tsx` :**
  * Afficher les scénarios en **puces / cartes 1-tap** en haut du tiroir uniquement lorsqu'il y a assez d'historique (*Just-in-Time*), sans modifier ni alourdir l'usage manuel actuel en *Cold Start*.
  * Permettre de pré-remplir le simulateur en 1 tap, d'ajuster librement les curseurs ensuite, et d'afficher l'impact estimé en `tabular-nums` (compatible **Mode Discret** `.privacy-amount` et modes clair/sombre).
- [ ] **3. Traductions FR/EN, Tests & Validation (`locales/`, `whatIfScenarios.test.ts`, `typecheck`, `test`, `build`) :**
  * Tester le *Cold Start* (`hasEnoughHistory: false`), la génération du scénario saisonnier, le scénario de baisse de revenus et la compatibilité avec le simulateur manuel.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Catégorisation Intelligente Locale (Niveau 1 — Classifieur Lexical & *Fuzzy Matching*) *(100 % Frontend)*

> **Objectif :** Améliorer la catégorisation automatique des dépenses (saisie rapide, dictée vocale, scan OCR et import CSV/OFX) grâce à un **moteur lexical léger 100 % local** (`~5–10 Ko`, zéro appel serveur, zéro dépendance lourde) exécuté en complément des `Payee Rules` existantes.

- [x] **1. Moteur de Catégorisation Locale (`frontend/src/utils/smartCategorizer.ts`) :**
  * Normaliser les libellés bruts (minuscules, retrait des accents, chiffres de caisse, codes postaux, dates et ponctuation).
  * Exécuter la cascade déterministe :
    1. **`Payee Rules` (priorité 1)** : les règles explicites de l'utilisateur gagnent toujours.
    2. **Historique personnel (priorité 2)** : correspondance exacte ou approchée (*fuzzy matching* sur les mots-clés) à partir des transactions passées.
    3. **Dictionnaire FR/EN embarqué (priorité 3)** : ~150–250 mots-clés courants mappés aux enveloppes correspondantes de l'utilisateur (ex. *carrefour, leclerc, lidl* → *Courses* ; *sncf, navigo, uber* → *Transport*).
  * Retourner `{ envelopeId, confidence, source: 'rule' | 'history' | 'dictionary' } | null` avec un seuil de confiance minimum (`≥ 0.65`) pour limiter les faux positifs.
- [x] **2. Intégration dans `AddExpenseSheet` & Import CSV/OFX :**
  * Brancher la suggestion dans `AddExpenseSheet` (saisie manuelle, dictée vocale, scan OCR) sous forme de pastille/indicateur discret **« Suggéré »**, modifiable en 1 tap et sans jamais écraser un choix manuel ni une `Payee Rule`.
  * Réutiliser `smartCategorizer` en fallback lors de l'import CSV/OFX lorsque aucune `Payee Rule` ne correspond.
- [x] **3. Tests Unitaires du Moteur (`smartCategorizer.test.ts`, `typecheck`) :**
  * Tester la priorité `rule > history > dictionary`, les libellés OCR bruyants, le *cold start* sans historique, les noms d'enveloppes personnalisés et le seuil anti-faux-positif.


---

## Étape 167 : Action Rapide « Dupliquer aujourd'hui » sur une Transaction *(100 % Frontend)*

> **Objectif :** Permettre de recréer en 1 tap une dépense identique (même enveloppe, libellé, montant, notes et tags) à la date du jour depuis l'historique d'une enveloppe (`TransactionHistory`), sans alourdir l'affichage par défaut et avec annulation express (*Undo*).

- [x] **1. Bouton d'Action Rapide dans `TransactionHistory` (`frontend/src/features/transactions/TransactionHistory.tsx`) :**
  * Ajouter les props optionnelles `onDuplicateTransaction?: (transaction: TransactionItem) => Promise<void> | void` et `isDuplicating?: boolean`.
  * Dans le bloc d'actions révélé au tap ou au swipe gauche (`isSelected && !isConfirming`), afficher un bouton tactile `44×44 px` avec l'icône `Copy` (teinte violette douce `bg-violet-50 text-eparnio-violet`, compatible mode sombre) à côté de *Modifier* et *Supprimer* lorsque `onDuplicateTransaction` est fourni.
  * Au clic : déclencher `triggerHaptic('light')`, appeler `onDuplicateTransaction(tx)` et refermer la barre d'actions (`setSelectedId(null)`).
- [x] **2. Câblage Métier, Sécurité Comptable & Undo (`EnvelopeDetailPage.tsx`, `EnvelopeDetailContainer.tsx`) :**
  * Masquer l'action sur une période clôturée (`isPeriodClosed`).
  * Créer la copie via la mutation `createTransaction` existante (compatible mode hors-ligne / `OfflineQueue`) en recopiant `envelopeId`, `amount`, `label`, `type`, `notes` et `tags` à la **date du jour** (bornée à la période si période passée) avec `paidByUserId` = utilisateur courant.
  * Réinitialiser volontairement `splitGroupId` (omis) et les champs de remboursement (`reimbursementStatus: 'none'`, `reimbursedAmount: 0`) pour éviter toute incohérence comptable.
  * Afficher un toast de confirmation (*« Dépense dupliquée aujourd'hui »*) avec action **« Annuler »** (5 s) permettant de supprimer la copie en 1 tap.
- [x] **3. Traductions FR/EN & Tests de Non-Régression (`locales/domains/transactionsDomain.ts`, `frontend/src/__tests__/transactionDuplicate.test.tsx`) :**
  * Ajouter les clés FR/EN (`duplicateItemAria`, `transactionDuplicatedToast`).
  * Tester l'affichage conditionnel du bouton `Copy`, le déclenchement du callback `onDuplicateTransaction`, l'état `disabled` pendant `isDuplicating` et la fermeture de la sélection après clic.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build`.


---

## Étape 168 : Repère Discret « vs Mois Dernier à la Même Date » dans le Détail d'Enveloppe

> **Objectif :** Afficher en haut de `EnvelopeDetailPage` une pilule compacte (ex. *« 📉 −18,00 € vs mois dernier à J+11 »*) permettant de savoir immédiatement si l'on dépense plus vite ou moins vite que d'habitude, sans quitter l'enveloppe et sans bruit si l'enveloppe est nouvelle.

- [x] **1. Service & Endpoint Backend (`envelopePace.service.ts`, `envelope.controller.ts`, `envelope.routes.ts`) :**
  * Créer `computeEnvelopePaceComparison(period, envelope, now?)` retrouvant l'enveloppe `M−1` via `previousEnvelopeId` (ou par nom insensible à la casse), puis sommant les dépenses nettes (`max(0, amount − reimbursedAmount)`) jusqu'à la même date du cycle (`J+dayOffset`, ou cycle complet pour un mois passé).
  * Exposer `GET /api/periods/:periodId/envelopes/:id/pace-comparison` protégé par `requireAuth` et `assertPeriodAccess`.
- [x] **2. Requête React Query & Pilule UI (`envelope.service.ts`, `EnvelopeDetailContainer.tsx`, `EnvelopeDetailPage.tsx`) :**
  * Ajouter `fetchEnvelopePaceComparison` et la requête React Query `['envelope-pace', periodId, envelopeId, spentOrPaidAmount]` (`staleTime: 60s`) dans `EnvelopeDetailContainer.tsx`.
  * Afficher la pilule centrée sous `RingGauge` dans `EnvelopeDetailPage.tsx` (vert si `delta < 0`, ambre si `delta > 0`, neutre si `delta === 0`, masquée si `hasComparison === false`), compatible **Mode Discret** (`.privacy-amount tabular-nums`) et modes clair/sombre.
- [x] **3. Traductions FR/EN & Tests de Non-Régression (`transactionsDomain.ts`, `envelopePace.test.ts`, `envelopePaceBadge.test.tsx`) :**
  * Ajouter les clés FR/EN (`paceVsPreviousAtDay`, `paceVsPreviousFullPeriod`, `paceSameAtDay`, `paceSameFullPeriod`).
  * Ajouter les tests backend (`computeEnvelopePaceComparison` avec remboursements et enveloppe sans historique) et frontend (`EnvelopeDetailPage` pilule verte/ambre/masquée).


---

## Étape 169 : Simplification de la Sous-Navigation `Budget` & Rattachement du `Patrimoine` à `Épargne` *(100 % Frontend)*

> **Objectif :** Alléger la barre segmentée de l'onglet `Budget` sur mobile (3 sous-vues maximum au lieu de 4), supprimer le bruit visuel du bouton `Outils`, et déplacer `Patrimoine` dans l'onglet `Épargne` aux côtés des objectifs pour une séparation plus claire entre pilotage mensuel (`Budget`) et moyen/long terme (`Épargne`).

- [x] **1. Allègement de `BudgetSubViewSwitcher` & `BudgetTab` (`BudgetSubViewSwitcher.tsx`, `useBudgetTabController.ts`, `BudgetTab.tsx`) :**
  * Restreindre `visibleSubViews` dans `useBudgetTabController.ts` à `['aujourdhui', 'synthese', 'calendrier']` (retirer `'patrimoine'` des sous-vues de l'onglet `Budget`).
  * Supprimer le rendu de `BudgetPatrimoineView` dans `BudgetTab.tsx`.
  * Épurer le point violet (`budget-tools-indicator`) sur le bouton `Outils` de `BudgetSubViewSwitcher.tsx` : ne l'afficher que lorsque `hasRecommendedRitual` est actif (ne plus l'allumer simplement parce que `isCustomLayout` est vrai).
  * Mettre à jour `BudgetDashboardConfigSheet` pour ne plus proposer de masquer/afficher `patrimoine` dans la configuration de l'onglet `Budget`, tout en conservant la rétrocompatibilité sur les préférences existantes (`defaultBudgetSubView` / `hiddenSubViews`).
- [x] **2. Rattachement de `Patrimoine` dans `SavingsTab` (`SavingsTab.tsx`, `AppTabContent.tsx`, `BudgetPatrimoineView.tsx`, `App.tsx`) :**
  * Ajouter une barre segmentée à 2 vues en haut de `SavingsTab.tsx` : **`Objectifs`** (`SavingsGoalsList`) et **`Patrimoine`** (`BudgetPatrimoineView` chargé en `lazy` avec `SectionErrorBoundary` + `Suspense`), toujours visible quel que soit le mode (`Essentiel` ou `Détaillé`).
  * Transmettre `activeBudget.id`, `activePeriod?.id`, `goals` et `patrimoineAddTrigger` depuis `AppTabContent.tsx` vers `SavingsTab.tsx`.
  * Conserver le bouton flottant `FAB (+)` sur `Épargne → Patrimoine` (libellé *« Ajouter un compte »*) pour ouvrir directement la création de compte dans `BudgetPatrimoineView`, et retirer le bouton pilule redondant de la carte *Patrimoine Net*.
- [x] **3. Raccords de Navigation, i18n FR/EN & Tests de Non-Régression (`useAppModalsProps.ts`, `useAppShellController.ts`, `locales/`, `__tests__/`) :**
  * Mettre à jour l'action `nav-patrimoine` de la palette `⌘K` (`useAppModalsProps.ts`) pour basculer sur l'onglet `epargne` avec la sous-vue `patrimoine`.
  * Assurer un fallback propre vers `'aujourdhui'` ou `'synthese'` si un utilisateur avait `'patrimoine'` enregistré comme `defaultBudgetSubView`.
  * Vérifier/ajouter les clés i18n FR/EN pour les sous-vues de l'onglet `Épargne` (`Objectifs` / `Patrimoine`).
  * Mettre à jour et compléter les tests unitaires (`BudgetSubViewSwitcher`, `BudgetTab`, `SavingsTab`, raccourci `⌘K`) puis valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build`.


---

## Étape 170 : Allègement de la Densité des Vues `Aujourd'hui` et `Synthèse` *(100 % Frontend)*

> **Objectif :** Réduire la charge visuelle des deux écrans les plus consultés (`Aujourd'hui` et `Synthèse`) en unifiant les alertes de `BudgetTodayView` en un seul bandeau prioritaire et en gardant le mode `Essentiel` de `Synthèse` vraiment minimaliste.

- [x] **1. Bandeau d'Alerte Unique dans `BudgetTodayView` (`BudgetTodayView.tsx`) :**
  * Remplacer les deux bandeaux d'alerte séparés (alerte trésorerie en haut + prochaine charge fixe en bas) par **un seul bandeau prioritaire compact** (au maximum 1 alerte visible à la fois) :
    1. **Priorité 1 :** Risque de découvert (`hasOverdraftRisk`) → lien *Voir la courbe*.
    2. **Priorité 2 :** Charge fixe en retard ou imminente (`upcomingFixed`) → bouton `✓` 1-tap pour la pointer.
    3. **Priorité 3 :** Échéance majeure ≤ 30 j (`upcomingMajorEvent30d`) → lien *Voir calendrier*.
  * Conserver les **2 blocs principaux** bien distincts : *Budget du jour* (Hero + CTA saisie rapide) et *Favoris 1-Tap & Mes enveloppes du quotidien* (Top 3).
- [x] **2. Mode `Essentiel` Épuré dans `BudgetSynthesisSection` (`BudgetSynthesisSection.tsx`, `CheckingAccountCard.tsx`) :**
  * Ajouter une variante `compact` à `CheckingAccountCard` (une seule ligne discrète *« Solde estimé · Mettre à jour »*) utilisée automatiquement lorsque `budgetViewMode === 'essential'`, afin d'éviter la double carte lourde avec *Entrées et sorties*.
  * Conserver les outils et widgets avancés strictement en mode `Détaillé` ou dans le tiroir `Outils` (`BudgetToolsSheet`).
- [x] **3. Tests de Non-Régression & Validation (`todayCashFlowAlert.test.tsx`, `typecheck`, `build`) :**
  * Vérifier la priorité des alertes dans `BudgetTodayView` (jamais deux bandeaux d'alerte simultanés) et le rendu compact de `CheckingAccountCard` en mode `Essentiel`.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build`.


---

## Étape 171 : Saisie de Dépense Pré-datée depuis le Calendrier *(100 % Frontend)*

> **Objectif :** Permettre de saisir une dépense directement à la date d'un jour sélectionné dans le calendrier (`CalendarDaySheet`), sans quitter la vue `Calendrier` et sans perdre la date choisie.

- [x] **1. Câblage Direct vers `AddExpenseSheet` (`AppTabContent.tsx`, `BudgetTab.tsx`, `BudgetCalendarView.tsx`) :**
  * Remplacer la redirection vers l'onglet `Enveloppes` dans `BudgetTab.tsx` par un callback `onOpenQuickAddForDate(dateKey)` ouvrant `AddExpenseSheet` avec `quickAddPrefill` pré-rempli (`{ source: 'shortcut', date: dateKey }`).
  * Conserver l'utilisateur sur la vue `Calendrier` avec rafraîchissement automatique du jour après enregistrement.
- [x] **2. Validation (`typecheck`) :**
  * Valider par `npm run typecheck` (0 erreur).


---

## Étape 172 : Navigation Inférieure à 4 Onglets Symétriques, Bouton `+` Centré & Revenus en « Réservoir » dans `Budget` *(100 % Frontend)*

> **Objectif :** Simplifier la barre de navigation inférieure (`BottomNav`) en passant de 5 à **4 onglets symétriques** autour du bouton central **`+`** (**Budget** · **Enveloppes** · **`(+)`** · **Fixes** · **Épargne**), tout en plaçant les **Revenus** à leur place logique en Budget Base Zéro : en « réservoir de départ » cliquable en 1 tap dans l'onglet `Budget`, sans jamais mélanger revenus et dépenses.

- [x] **1. Refactorisation de `BottomNav` (4 Onglets Symétriques & Bouton `+` Centré) (`BottomNav.tsx`, `MobileShell.tsx`, `QuickAddButton.tsx`) :**
  * Réorganiser `BOTTOM_NAV_ITEMS` en **4 onglets** équilibrés :
    * **Gauche (2 onglets) :** `budget` (*Budget*, `PieChart`) et `enveloppes` (*Enveloppes*, `Mail`).
    * **Centre :** emplacement `actionSlot` dédié au bouton **`(+)`** (arche SVG symétrique, tap court = ajout contextuel, appui long = menu radial *Dicter / Scanner / Transférer*, masqué sur période clôturée).
    * **Droite (2 onglets) :** `depenses` (*Fixes*, `CreditCard`) et `epargne` (*Épargne*, `PiggyBank`).
  * Garantir la symétrie exacte (`2 | + | 2`) sur tous les viewports mobiles (`360 px` à `max-w-md`), en modes clair et sombre, avec conservation des pastilles d'alerte (`navBadges` sur `enveloppes` et `depenses`).
  * Mettre à jour les libellés i18n FR/EN (`nav.depenses` → *Fixes* / *Fixed*) dans `locales/`.
- [x] **2. Intégration des Revenus en « Réservoir » dans l'Onglet `Budget` (`BudgetTab.tsx`, `BudgetTodayView.tsx`, `BudgetSynthesisSection.tsx`, `RevenuesTab.tsx`) :**
  * Ajouter une **carte / pilule compacte « Revenus du mois »** en tête de `Budget` (ex. *« 💰 Revenus du mois : 2 850,00 € · 2/2 pointés ✎ »*, compatible **Mode Discret** `.privacy-amount tabular-nums` et modes clair/sombre).
  * Au tap sur cette carte : ouvrir la gestion complète des revenus (soit via un `BottomSheet` dédié `RevenuesSheet` réutilisant `RevenuesTab`, soit via une vue plein écran avec bouton retour vers `Budget`) permettant d'ajouter, éditer, pointer `✓` ou réordonner les revenus sans perte de fonctionnalité.
  * Conserver le bandeau *Restant à répartir* (`ZeroBasedBanner`) et le bouton `+` contextuel lorsqu'on est dans la vue Revenus (*« Ajouter un revenu »*).
- [x] **3. Rétrocompatibilité, Raccourcis & Onboarding (`useAppShellController.ts`, `useAppModalsProps.ts`, `ProfileSheet.tsx`, `OnboardingWizard.tsx`) :**
  * Assurer un fallback propre vers `'budget'` (avec ouverture optionnelle des revenus) si un utilisateur avait `'revenus'` enregistré dans ses préférences (`defaultTab`).
  * Mettre à jour la sélection d'onglet par défaut dans `ProfileSheet.tsx` (4 choix : `Budget`, `Enveloppes`, `Fixes`, `Épargne`).
  * Mettre à jour l'action `nav-revenus` de la palette `⌘K` (`useAppModalsProps.ts`) pour ouvrir directement le réservoir *Revenus* dans `Budget`.
  * Vérifier que le clic sur les indicateurs de revenus (ex. *Entrées et sorties*, `ZeroBasedBanner`, `BudgetTodayView`) ouvre directement le réservoir *Revenus*.
- [x] **4. Tests de Non-Régression, Accessibilité & Documentation (`ui-layout.test.tsx`, `commandPalette.test.tsx`, `income-fixed.test.tsx`) :**
  * Mettre à jour les tests de `BottomNav` pour vérifier les **4 onglets symétriques** + le bouton **`+` centré** (tap court et menu radial) et l'accessibilité (`aria-current="page"`, `aria-label`, zones tactiles `≥ 44×44 px`).
  * Ajouter un test couvrant l'ouverture du réservoir **Revenus** depuis l'onglet `Budget`, le fallback `defaultTab: 'revenus'` et le raccourci `⌘K`.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression), puis synchroniser `SPECIFICATIONS_EPARNIO.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 173 : Micro-Coachs Contextuels « Just-in-Time » (Aides Progressives au Bon Moment) *(100 % Frontend)*

> **Objectif :** Accompagner les utilisateurs dans la découverte des fonctionnalités clés d'Eparnio sans tutoriel intrusif, en affichant des conseils d'une seule ligne **uniquement la première fois qu'une situation réelle se produit**, avec persistance par utilisateur, règle stricte d'un seul conseil visible à la fois et réinitialisation dans le profil.

- [x] **1. Moteur & Registre des Micro-Coachs (`microCoachRegistry.ts`, `useMicroCoach.ts`, `MicroCoachTip.tsx`) :**
  * Créer un registre typé `microCoachRegistry.ts` centralisant les clés d'astuces, leurs priorités et leurs clés i18n FR/EN.
  * Créer le hook `useMicroCoach(key, enabled, userId)` inspiré de `useGestureHint.ts` :
    * Persistance `localStorage` scopée par utilisateur (`eparnio_coach_<userId>_<key>`).
    * Verrou léger en mémoire garantissant **au maximum 1 micro-coach visible simultanément** sur l'écran.
    * Fonction `resetAllMicroCoaches(userId)` permettant de réinitialiser toutes les astuces.
  * Créer le composant UI réutilisable `MicroCoachTip.tsx` : pilule/carte compacte non bloquante (modes clair et sombre, icône `💡`, texte sur 1–2 lignes max, bouton d'action rapide optionnel, bouton fermer `✕` ≥ `44×44 px`, respect de `prefers-reduced-motion`).
- [x] **2. Intégration des Micro-Coachs de Base & Saisie Quotidienne (`BudgetTab.tsx`, `EnvelopesTab.tsx`, `EnvelopeDetailPage.tsx`, `AddExpenseSheet.tsx`, `FixedChargesTab.tsx`, `MobileShell.tsx`) :**
  * **1re enveloppe dépassée (`first_overspend`) :** *« Pas de panique : en Base Zéro, tu peux piocher dans une autre enveloppe avec Combler. »* + bouton `Combler`.
  * **1er revenu non réparti (`first_unallocated_income`) :** *« Il reste X € sans mission : place-les dans une enveloppe ou en épargne pour viser 0 €. »* + bouton `Répartir`.
  * **1re dépense ajoutée via `+` (`fab_long_press`) :** *« Astuce : maintiens le bouton + appuyé pour dicter ou scanner un ticket. »*
  * **Calculatrice intégrée (`keypad_calculator`) :** *« Besoin d'additionner 2 articles ? Tape directement `12+8` sur le pavé numérique. »* (dans `AddExpenseSheet`).
  * **Remboursement attendu (`reimbursement_hint`) :** *« Tu avances des frais ? Active "Remboursement attendu" dans les options avancées. »* (1re dépense > 50 €).
  * **Ticket fractionné (`split_expense_hint`) :** *« Un ticket qui mêle plusieurs catégories ? Utilise "Fractionner" dans les options. »* (1re dépense > 60 €).
  * **Pointage charge fixe (`fixed_charge_check`) :** *« Tape sur ✓ quand un prélèvement est passé sur ton compte pour garder ton solde juste. »* (dans `FixedChargesTab`).
- [x] **3. Intégration des Micro-Coachs Pilotage, Épargne, Partage & Confort (`BudgetTab.tsx`, `SavingsTab.tsx`, `PeriodSelector.tsx`, `ProfileSheet.tsx`) :**
  * **Budget partagé (`shared_budget_split`) :** *« Les pastilles de couleur montrent qui a payé quoi — et tu peux calculer le prorata. »* + action `Voir le prorata`.
  * **Fin de mois proche (`month_closing_hint`) :** *« Fin de mois proche : tu peux clôturer ton cycle et basculer tes restes en épargne. »* (J-3 avant fin de cycle).
  * **Report de solde / Rollover (`envelope_rollover_hint`) :** *« Tu veux garder ce qu'il reste dans cette enveloppe pour le mois prochain ? Active le report dans ses réglages. »*
  * **Transfert Enveloppe → Épargne (`envelope_to_savings_hint`) :** *« Il te reste du budget en fin de mois ? Transfère-le directement vers un objectif d'épargne. »*
  * **Abonnements (`subscriptions_hint`) :** *« Marque tes charges fixes récurrentes comme "Abonnement" pour voir leur coût annuel. »* (dès ≥ 3 charges fixes).
  * **Épargne liée au Patrimoine (`goal_asset_link_hint`) :** *« Lie un objectif d'épargne à un compte pour suivre ton patrimoine net sans double comptage. »*
  * **Mode Discret (`privacy_mode_hint`)**, **Recherche `⌘K` (`command_palette_hint`)**, **Mode Détaillé (`detailed_mode_hint`)**, **Swipe du sélecteur de mois (`period_swipe_hint`)** et **Mode Hors-Ligne (`offline_mode_hint`)**.
  * Ajouter dans `ProfileSheet.tsx` un bouton discret **« Réafficher les astuces »** appelant `resetAllMicroCoaches(user.id)` avec toast de confirmation.
- [x] **4. Traductions i18n, Tests de Non-Régression & Validation (`locales/`, `microCoach.test.tsx`) :**
  * Ajouter toutes les clés FR et EN dans les fichiers de locales (`frontend/src/locales/`).
  * Écrire les tests unitaires et d'intégration dans `frontend/src/__tests__/microCoach.test.tsx` (affichage 1re fois, persistance `localStorage` par `userId`, règle d'un seul coach visible simultanément, fermeture/action directe, réinitialisation depuis `ProfileSheet`).
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Scénarios « Et si… ? » Enrichis par les Tendances Annuelles *(100 % Frontend)*

> **Objectif :** Enrichir le simulateur `WhatIfSimulatorSheet` avec des **scénarios pré-calculés en 1 tap** exploitant l'API de prédictions existante (`prediction.service.ts` — Étape 184) et la saisonnalité des 12 derniers mois, tout en restant 100 % déterministe, explicable et respectueux du *Cold Start*.

- [ ] **1. Générateur de Scénarios Saisonniers (`frontend/src/features/analytics/whatIfScenarios.ts`) :**
  * Construire des scénarios rapides en 1 tap à partir des données de `predictions` (lorsque `hasEnoughHistory === true`) :
    * **Baisse de revenus (`-15 %`)** croisée avec le socle des charges fixes réelles.
    * **Mois saisonnier** (ex. *Rentrée / Vacances / Fêtes*) lorsque l'historique détecte une hausse saisonnière (`≥ 12` mois).
    * **Objectif d'épargne renforcé (`+X €/mois`)** avec projection de l'impact sur le *Reste à vivre* et l'horizon de 12 mois.
  * Retourner pour chaque scénario une explication lisible (`reason`) et le niveau de confiance (`low` / `medium` / `high`).
- [ ] **2. Intégration dans `WhatIfSimulatorSheet.tsx` :**
  * Afficher les scénarios en **puces / cartes 1-tap** en haut du tiroir uniquement lorsqu'il y a assez d'historique (*Just-in-Time*), sans modifier ni alourdir l'usage manuel actuel en *Cold Start*.
  * Permettre de pré-remplir le simulateur en 1 tap, d'ajuster librement les curseurs ensuite, et d'afficher l'impact estimé en `tabular-nums` (compatible **Mode Discret** `.privacy-amount` et modes clair/sombre).
- [ ] **3. Traductions FR/EN, Tests & Validation (`locales/`, `whatIfScenarios.test.ts`, `typecheck`, `test`, `build`) :**
  * Tester le *Cold Start* (`hasEnoughHistory: false`), la génération du scénario saisonnier, le scénario de baisse de revenus et la compatibilité avec le simulateur manuel.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Catégorisation Intelligente Locale (Niveau 1 — Classifieur Lexical & *Fuzzy Matching*) *(100 % Frontend)*

> **Objectif :** Améliorer la catégorisation automatique des dépenses (saisie rapide, dictée vocale, scan OCR et import CSV/OFX) grâce à un **moteur lexical léger 100 % local** (`~5–10 Ko`, zéro appel serveur, zéro dépendance lourde) exécuté en complément des `Payee Rules` existantes.

- [x] **1. Moteur de Catégorisation Locale (`frontend/src/utils/smartCategorizer.ts`) :**
  * Normaliser les libellés bruts (minuscules, retrait des accents, chiffres de caisse, codes postaux, dates et ponctuation).
  * Exécuter la cascade déterministe :
    1. **`Payee Rules` (priorité 1)** : les règles explicites de l'utilisateur gagnent toujours.
    2. **Historique personnel (priorité 2)** : correspondance exacte ou approchée (*fuzzy matching* sur les mots-clés) à partir des transactions passées.
    3. **Dictionnaire FR/EN embarqué (priorité 3)** : ~150–250 mots-clés courants mappés aux enveloppes correspondantes de l'utilisateur (ex. *carrefour, leclerc, lidl* → *Courses* ; *sncf, navigo, uber* → *Transport*).
  * Retourner `{ envelopeId, confidence, source: 'rule' | 'history' | 'dictionary' } | null` avec un seuil de confiance minimum (`≥ 0.65`) pour limiter les faux positifs.
- [x] **2. Intégration dans `AddExpenseSheet` & Import CSV/OFX :**
  * Brancher la suggestion dans `AddExpenseSheet` (saisie manuelle, dictée vocale, scan OCR) sous forme de pastille/indicateur discret **« Suggéré »**, modifiable en 1 tap et sans jamais écraser un choix manuel ni une `Payee Rule`.
  * Réutiliser `smartCategorizer` en fallback lors de l'import CSV/OFX lorsque aucune `Payee Rule` ne correspond.
- [x] **3. Tests Unitaires du Moteur (`smartCategorizer.test.ts`, `typecheck`) :**
  * Tester la priorité `rule > history > dictionary`, les libellés OCR bruyants, le *cold start* sans historique, les noms d'enveloppes personnalisés et le seuil anti-faux-positif.


---

## Étape 174 : Déclenchement Direct de la Dictée Vocale et du Scan OCR depuis le Menu Radial `(+)` *(100 % Frontend)*

> **Objectif :** Faire en sorte que l'appui long sur le bouton central `(+)` suivi d'un choix **Dicter** ou **Scanner** déclenche immédiatement la dictée vocale ou le sélecteur de scan de ticket dans `AddExpenseSheet`, sans nécessiter un second tap à l'ouverture du tiroir.

- [x] **1. État du mode de capture initial (`useAppModals.ts`, `App.tsx`, `useAppModalsProps.ts`, `TransactionModalsHost.tsx`) :**
  * Ajouter un état `quickAddCaptureMode: 'voice' | 'scan' | null` dans `useAppModals.ts` (réinitialisé automatiquement à la fermeture du tiroir de saisie rapide).
  * Mettre à jour `fabRadialActions` dans `App.tsx` pour ouvrir `AddExpenseSheet` avec `quickAddCaptureMode = 'voice'` sur **Dicter** et `'scan'` sur **Scanner**.
  * Propager `initialCaptureMode` depuis `useAppModalsProps.ts` vers `TransactionModalsHost.tsx` puis `AddExpenseSheet.tsx`.
- [x] **2. Auto-déclenchement dans `AddExpenseSheet` (`AddExpenseSheet.tsx`, `ExpenseLabelSection.tsx`) :**
  * Accepter la prop optionnelle `initialCaptureMode?: 'voice' | 'scan' | null`.
  * À l'ouverture du tiroir (`isOpen === true`), déclencher une seule fois le mode demandé :
    * `'voice'` → lancer directement la dictée vocale (ou afficher un message clair si le navigateur ne supporte pas la Web Speech API).
    * `'scan'` → ouvrir directement le sélecteur de fichier / appareil photo OCR (avec repli propre si bloqué par le navigateur).
  * Nettoyer/consommer le mode initial après déclenchement afin qu'il ne se relance pas lors des re-rendus suivants.
- [x] **3. Tests de Non-Régression & Validation (`quickAddCaptureMode.test.tsx`, `typecheck`, `build`) :**
  * Ajouter des tests unitaires vérifiant que `initialCaptureMode="voice"` lance la dictée, `initialCaptureMode="scan"` déclenche l'entrée scan/caméra, et que la fermeture réinitialise bien le mode.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Scénarios « Et si… ? » Enrichis par les Tendances Annuelles *(100 % Frontend)*

> **Objectif :** Enrichir le simulateur `WhatIfSimulatorSheet` avec des **scénarios pré-calculés en 1 tap** exploitant l'API de prédictions existante (`prediction.service.ts` — Étape 184) et la saisonnalité des 12 derniers mois, tout en restant 100 % déterministe, explicable et respectueux du *Cold Start*.

- [ ] **1. Générateur de Scénarios Saisonniers (`frontend/src/features/analytics/whatIfScenarios.ts`) :**
  * Construire des scénarios rapides en 1 tap à partir des données de `predictions` (lorsque `hasEnoughHistory === true`) :
    * **Baisse de revenus (`-15 %`)** croisée avec le socle des charges fixes réelles.
    * **Mois saisonnier** (ex. *Rentrée / Vacances / Fêtes*) lorsque l'historique détecte une hausse saisonnière (`≥ 12` mois).
    * **Objectif d'épargne renforcé (`+X €/mois`)** avec projection de l'impact sur le *Reste à vivre* et l'horizon de 12 mois.
  * Retourner pour chaque scénario une explication lisible (`reason`) et le niveau de confiance (`low` / `medium` / `high`).
- [ ] **2. Intégration dans `WhatIfSimulatorSheet.tsx` :**
  * Afficher les scénarios en **puces / cartes 1-tap** en haut du tiroir uniquement lorsqu'il y a assez d'historique (*Just-in-Time*), sans modifier ni alourdir l'usage manuel actuel en *Cold Start*.
  * Permettre de pré-remplir le simulateur en 1 tap, d'ajuster librement les curseurs ensuite, et d'afficher l'impact estimé en `tabular-nums` (compatible **Mode Discret** `.privacy-amount` et modes clair/sombre).
- [ ] **3. Traductions FR/EN, Tests & Validation (`locales/`, `whatIfScenarios.test.ts`, `typecheck`, `test`, `build`) :**
  * Tester le *Cold Start* (`hasEnoughHistory: false`), la génération du scénario saisonnier, le scénario de baisse de revenus et la compatibilité avec le simulateur manuel.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Catégorisation Intelligente Locale (Niveau 1 — Classifieur Lexical & *Fuzzy Matching*) *(100 % Frontend)*

> **Objectif :** Améliorer la catégorisation automatique des dépenses (saisie rapide, dictée vocale, scan OCR et import CSV/OFX) grâce à un **moteur lexical léger 100 % local** (`~5–10 Ko`, zéro appel serveur, zéro dépendance lourde) exécuté en complément des `Payee Rules` existantes.

- [x] **1. Moteur de Catégorisation Locale (`frontend/src/utils/smartCategorizer.ts`) :**
  * Normaliser les libellés bruts (minuscules, retrait des accents, chiffres de caisse, codes postaux, dates et ponctuation).
  * Exécuter la cascade déterministe :
    1. **`Payee Rules` (priorité 1)** : les règles explicites de l'utilisateur gagnent toujours.
    2. **Historique personnel (priorité 2)** : correspondance exacte ou approchée (*fuzzy matching* sur les mots-clés) à partir des transactions passées.
    3. **Dictionnaire FR/EN embarqué (priorité 3)** : ~150–250 mots-clés courants mappés aux enveloppes correspondantes de l'utilisateur (ex. *carrefour, leclerc, lidl* → *Courses* ; *sncf, navigo, uber* → *Transport*).
  * Retourner `{ envelopeId, confidence, source: 'rule' | 'history' | 'dictionary' } | null` avec un seuil de confiance minimum (`≥ 0.65`) pour limiter les faux positifs.
- [x] **2. Intégration dans `AddExpenseSheet` & Import CSV/OFX :**
  * Brancher la suggestion dans `AddExpenseSheet` (saisie manuelle, dictée vocale, scan OCR) sous forme de pastille/indicateur discret **« Suggéré »**, modifiable en 1 tap et sans jamais écraser un choix manuel ni une `Payee Rule`.
  * Réutiliser `smartCategorizer` en fallback lors de l'import CSV/OFX lorsque aucune `Payee Rule` ne correspond.
- [x] **3. Tests Unitaires du Moteur (`smartCategorizer.test.ts`, `typecheck`) :**
  * Tester la priorité `rule > history > dictionary`, les libellés OCR bruyants, le *cold start* sans historique, les noms d'enveloppes personnalisés et le seuil anti-faux-positif.


---

## Étape 175 : Tendance par Enveloppe sur 6/12 Mois (Sparkline & Moyenne Mensuelle dans `EnvelopeDetailPage`) *(Backend + Frontend)*

> **Objectif :** Permettre de visualiser en un coup d'œil l'historique des dépenses d'une enveloppe variable (*Courses*, *Restaurants*…) sur les 6 ou 12 derniers mois directement dans `EnvelopeDetailPage`, afin d'aider à calibrer ses plafonds en Budget Base Zéro sans quitter la vue détail.

- [x] **1. Backend — Endpoint d'Historique par Enveloppe (`envelope.routes.ts`, `envelope.controller.ts`, `envelopeHistory.service.ts`) :**
  * Ajouter `GET /api/periods/:periodId/envelopes/:id/history?months=6` (validation Zod : `months` ∈ `{6, 12}`, défaut `6`, contrôle d'accès membre du budget).
  * Récupérer les `N` dernières `BudgetPeriod` du budget jusqu'à la période active incluse et retrouver l'enveloppe variable correspondante par nom normalisé (même logique que `pace-comparison`).
  * Retourner `{ status: 'ok', months, monthsWithData, averageSpent, minSpent, maxSpent, points: [{ year, month, label, allocatedAmount, spentAmount, isCurrent }] }`.
- [x] **2. Frontend — Service, Requête & Composant `EnvelopeTrendCard` (`envelope.service.ts`, `EnvelopeDetailContainer.tsx`, `EnvelopeTrendCard.tsx`, `EnvelopeDetailPage.tsx`) :**
  * Ajouter `fetchEnvelopeHistory(periodId, envelopeId, months)` dans `envelope.service.ts` et charger les données via TanStack Query dans `EnvelopeDetailContainer.tsx`.
  * Créer `EnvelopeTrendCard.tsx` : carte compacte (masquée si `monthsWithData < 2`) avec switch **`6M | 12M`**, moyenne mensuelle (`tabular-nums`, compatible Mode Discret `.privacy-amount`) et **sparkline SVG native** à la couleur de l'enveloppe avec ligne pointillée de moyenne et sélection tactile d'un mois pour voir *Dépensé / Plafond*.
  * Intégrer `EnvelopeTrendCard` dans `EnvelopeDetailPage.tsx` juste sous la carte synthèse `RingGauge` (modes clair et sombre, i18n FR/EN, `prefers-reduced-motion`).
- [x] **3. Tests de Non-Régression, Documentation & Validation (`envelopeTrendCard.test.tsx`, `typecheck`, `test:coverage`, `build`) :**
  * Tests API Backend (`GET /history?months=6|12`, enveloppe absente sur certains mois, contrôle d'accès `403`, moyenne et bornes).
  * Tests UI Frontend (`EnvelopeTrendCard` : masquage si `< 2` mois, switch `6M`/`12M`, tap sur un mois, affichage moyenne).
  * Synchroniser la documentation (`SPECIFICATIONS_EPARNIO.md`, `ARCHITECTURE.md`, `ROADMAP.md`) et valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 176 : Polish UI — Contraste Mode Sombre, Glassmorphism & État Vide Actionnable *(100 % Frontend)*

> **Objectif :** Renforcer la hiérarchie visuelle en mode sombre, donner un rendu « app native » aux barres de navigation et rendre l'état vide de l'historique d'une enveloppe immédiatement actionnable.

- [x] **1. Contraste des surfaces en Mode Sombre (`index.css`, `Card.tsx`) :**
  * Aligner `--eparnio-bg` sombre sur `#020617` (`slate-950`) et `--eparnio-sheet-bg` sur `#0f172a` (`slate-900`).
  * Affiner les cartes en `dark:bg-slate-900/95 dark:border-slate-800/80` pour créer un relief net par rapport au fond de page.
- [x] **2. Effet « App Native » (*glassmorphism*) (`TopHeader.tsx`, `BottomNav.tsx`) :**
  * Passer `TopHeader` en `sticky top-0 z-20` avec `bg-eparnio-bg/85 dark:bg-slate-950/85 backdrop-blur-md`.
  * Passer `BottomNav` en `bg-white/85 dark:bg-slate-900/85 backdrop-blur-md`.
- [x] **3. État vide illustré & actionnable (`TransactionHistory.tsx`, `EnvelopeDetailPage.tsx`) :**
  * Intégrer `<EmptyStateIllustration variant="envelopes" />` et un bouton CTA direct **« + Ajouter une dépense »** dans `TransactionHistory` lorsqu'une enveloppe ne contient encore aucune transaction.

---

## Étape 177 : Micro-célébration du « Zéro Parfait » *(Budget Base Zéro · 100 % Frontend)*

> **Objectif :** Valoriser le moment clé du Budget Base Zéro — lorsque `Restant à répartir` atteint exactement `0,00 €` pour la première fois du mois — via une micro-célébration tactile et visuelle douce, non intrusive et respectueuse de `prefers-reduced-motion`.

- [x] **1. Détection unique par période (`usePerfectZeroCelebration.ts`) :**
  * Détecter le passage à `remainingToAllocate === 0` (avec `plannedIncome > 0` et période non clôturée) une seule fois par `periodId` (mémorisation légère en `localStorage`, sans spam au rechargement).
  * Déclencher `triggerHaptic('success')` au moment exact où l'équilibre est atteint.
- [x] **2. Rendu visuel doux & accessible (`BudgetTodayView.tsx`, `ZeroBasedBanner.tsx`, `index.css`) :**
  * Ajouter un léger effet d'éclat / *shimmer* temporaire sur la pastille **« Équilibré »** (et sur le bandeau Base Zéro lorsqu'il passe à `0,00 €`).
  * Ajouter un micro-confettis discret (CSS/SVG léger, sans dépendance lourde) automatiquement désactivé lorsque `prefers-reduced-motion: reduce` est actif.
- [x] **3. Tests & Validation (`perfectZeroCelebration.test.tsx`, `typecheck`, `test`, `build`) :**
  * Vérifier le déclenchement unique par période, l'appel à `triggerHaptic('success')`, le non-déclenchement si `plannedIncome === 0` et le respect de `prefers-reduced-motion`.

---

## Étape 178 : Paliers intermédiaires d'épargne *(25 % · 50 % · 75 % · 100 % Frontend)*

> **Objectif :** Maintenir la motivation sur les objectifs d'épargne longs (fonds d'urgence, vacances, apport) en déclenchant un court message d'encouragement bienveillant et un retour haptique `success` lors du franchissement des paliers `25 %`, `50 %` (*« À mi-chemin ! »*) et `75 %`, en complément de la célébration à `100 %` existante.

- [x] **1. Détection unique par palier (`useSavingsMilestone.ts`) :**
  * Calculer le palier intermédiaire atteint (`25`, `50`, `75` — hors `100 %` déjà célébré) sur un objectif (`targetAmount > 0`).
  * Déclencher `triggerHaptic('success')` uniquement lors d'une progression réelle franchissant un nouveau palier, avec mémorisation par `goalId` en `localStorage` pour éviter tout déclenchement intempestif au chargement initial.
- [x] **2. Micro-bandeau d'encouragement dans `SavingsGoalCard.tsx` (FR/EN, `prefers-reduced-motion`) :**
  * Afficher un court badge/message d'encouragement temporaire (auto-masqué après quelques secondes) : `25 %` (*« Beau démarrage · 25 % atteints »*), `50 %` (*« À mi-chemin ! 50 % atteints »*), `75 %` (*« Dernière ligne droite · 75 % atteints »*).
  * Animation douce respectant `prefers-reduced-motion: reduce`, modes clair et sombre.
- [x] **3. Tests & Validation (`useSavingsMilestone.test.tsx`, `typecheck`, `test`, `build`) :**
  * Vérifier le déclenchement au franchissement de `25 %`, `50 %` et `75 %`, l'absence de re-déclenchement au rechargement, la non-interférence avec `100 %` et l'appel à `triggerHaptic('success')`.

---

## Étape 179 : Refonte UI/UX & Critères de Montant pour les Règles d'Auto-Catégorisation *(Backend + Frontend)*

> **Objectif :** Rendre la création et la consultation des règles d'auto-catégorisation (`Payee Rules`) nettement plus fluides sur mobile grâce à une présentation visuelle **`SI → ALORS`**, l'édition en place et l'ajout de **critères sur le montant** (combinables avec le libellé ou utilisables seuls).

- [x] **1. Critères de montant & libellé optionnel (`PayeeRule.model.ts`, `payeeRule.controller.ts`, `applyPayeeRules.ts`) :**
  * Étendre le modèle `PayeeRule` et la validation Zod avec `amountCondition?: 'any' | 'exact' | 'min' | 'max' | 'between'`, `amountMin?: number`, `amountMax?: number` (et rendre `pattern` optionnel dès qu'un critère de montant est défini).
  * Mettre à jour `applyPayeeRules(rawLabel, transactionType, rules, activeEnvelopes, amount?)` pour évaluer de manière déterministe la combinaison *Libellé* **ET** *Montant* **ET** *Type de transaction*.
  * Brancher le passage du montant depuis `AddExpenseSheet` et l'import CSV/OFX.
- [x] **2. Refonte UI/UX de `PayeeRulesSheet.tsx` (Saisie, Édition & Consultation Mobile-First) :**
  * **Cartes `SI → ALORS` :** afficher chaque règle sous forme de chips lisibles (conditions `Libellé`, `Montant`, `Type` → `Enveloppe`, `Renommage`, `Tags`, `Exclusion`), avec switch d'activation, **bouton Modifier** et suppression.
  * **Formulaire en 2 blocs (« Quand ? » / « Alors faire… ») :** chips de type de transaction (`Toutes / Dépense / Revenu`), sélecteur de condition montant en 1 tap (`Aucun / Exact / ≥ / ≤ / Entre`), sélecteur visuel d'enveloppe avec emoji, et **options avancées repliées par défaut** (renommage, tags, exclusion import).
  * **Testeur en direct & recherche :** ajouter un champ **Montant (€)** dans le testeur en direct (avec surlignage de la règle gagnante) et une barre de recherche rapide dans la liste.
- [x] **3. Traductions FR/EN, Tests & Validation (`payeeRule.test.ts`, `payeeRules.test.tsx`, `typecheck`, `build`) :**
  * Couvrir les règles par montant seul, libellé + montant, l'édition d'une règle et la rétrocompatibilité des règles existantes.

---

## Étape 180 : Rapprochement bancaire guidé (« Vérifier mon solde ») *(100 % Frontend)*

> **Objectif :** Permettre à l'utilisateur de vérifier en moins de 30 secondes que son **Solde estimé Eparnio** correspond au **solde réel affiché sur son compte bancaire**, d'identifier instantanément l'origine d'un écart (oubli, charge fixe ou revenu non pointé, doublon) et de le résoudre directement depuis un tiroir dédié.

- [x] **1. Moteur de rapprochement & détection de pistes (`reconcileBalance.ts`) :**
  * Calculer l'écart en temps réel : `gap = roundCurrency(actualBankBalance - (openingBalance + estimatedBankBalance))`.
  * Implémenter `findReconciliationMatches(gap, unpaidItems, recentTransactions)` pour détecter automatiquement les correspondances exactes (et combinaisons simples de 2 opérations) parmi les revenus/charges fixes non pointés (`isPaid: false`) et les transactions récentes susceptibles d'expliquer l'écart.
  * Mémoriser par `periodId` en `localStorage` la date du dernier rapprochement réussi (`lastReconciledAt`) et l'éventuel `openingBalance` (solde de départ du mois).
- [x] **2. Tiroir `ReconcileBalanceSheet.tsx` & points d'entrée (`BudgetToolsSheet`, `GlobalSearchModal`, KPI Solde estimé) :**
  * **Saisie & diagnostic immédiat :** affichage du solde estimé Eparnio, saisie du solde réel bancaire (et option repliable *Solde de départ*), affichage de l'écart avec code couleur (vert `0,00 €` + `triggerHaptic('success')` lorsque les comptes sont alignés, ambre/rouge sinon) et diagnostic contextuel selon le signe de l'écart.
  * **Résolution guidée en place :** section *« Piste probable »* mettant en avant toute correspondance exacte, liste compacte des revenus et charges fixes non pointés avec pointage `✓` en 1 tap (recalcul instantané de l'écart), et bouton raccourci **« + Saisir une dépense de X € »** ouvrant `AddExpenseSheet` avec le montant pré-rempli.
  * **Accès rapides :** brancher l'ouverture depuis le tiroir **Outils & Bilans** (`BudgetToolsSheet`), la palette rapide **`⌘K`** (`GlobalSearchModal`) et un tap sur le KPI **Solde estimé** (avec badge discret *« Vérifié »* si rapproché récemment).
- [x] **3. Traductions FR/EN, Tests & Validation (`reconcileBalance.test.ts`, `reconcileBalanceSheet.test.tsx`, `typecheck`, `build`) :**
  * Couvrir le calcul d'écart (positif, négatif, nul avec `openingBalance`), la détection de correspondances exactes, le pointage en direct, le pré-remplissage d'une dépense oubliée et les traductions FR/EN.

---

## Étape 181 : Unification du Dashboard Budget (« Surface calme + Drill-down + Just-in-Time ») *(100 % Frontend)*

> **Objectif :** Supprimer la friction du choix binaire **Essentiel / Détaillé** (et des 3 profils de dashboard) en conciliant simplicité immédiate et profondeur analytique dans une seule interface adaptative : une **surface calme** (3 cartes clés) enrichie par du **drill-down au tap**, des cartes **Just-in-Time** uniquement lorsqu'une action est pertinente, et une section **Analyses & Tendances** repliée par défaut.

- [x] **1. Surface calme + Drill-down au tap (`CashFlowSummaryCard.tsx`, `DailyBudgetCard.tsx`, `BudgetKpiStrip.tsx`, `MonthlyInsights.tsx`) :**
  * **Entrées & sorties → Drill-down Répartition & Tendances :** rendre `CashFlowSummaryCard` cliquable (avec indicateur discret `›` / *« Répartition »*) pour ouvrir un `BottomSheet` dédié affichant la répartition `50/30/20` (`AllocationDonutCard` + édition des cibles) et `TrendsCard` (dès 2 mois d'historique).
  * **Budget quotidien → Drill-down Projection fin de mois :** rendre `DailyBudgetCard` cliquable pour ouvrir un `BottomSheet` affichant `PaceProjectionCard` (Burn rate et atterrissage estimé) et `EnvelopeComparisonCard`.
  * **Ruban KPI compact (`BudgetKpiStrip`) & tiroir Outils 2 colonnes (`BudgetToolsSheet`) :** recentrer `BudgetKpiStrip` sur les 2 indicateurs sans carte dédiée (**Sérénité XX/100** → `SerenityDetailSheet` et **Solde estimé** → Rapprochement), et passer les sections de `BudgetToolsSheet` en grille compacte 2 colonnes.
- [x] **2. Cartes « Just-in-Time » conditionnelles (`MonthlyInsights.tsx`, `BudgetSynthesisSection.tsx`) :**
  * Afficher automatiquement (sans configuration manuelle) et **uniquement lorsqu'il y a matière à agir** :
    * `PendingReimbursementsCard` uniquement s'il existe au moins un remboursement attendu.
    * `EnvelopesAtRiskCard` uniquement si au moins une enveloppe dépasse `85 %` avant la fin du cycle.
    * `EnvelopeRecalibrationCard` uniquement dans les 5 derniers jours du cycle (ou sur période clôturable) lorsqu'un écart récurrent sur 3 mois est détecté.
  * Conserver la règle de sobriété visuelle (pas d'empilement excessif : priorité aux alertes actionnables).
- [x] **3. Section « Analyses & Tendances » repliée par défaut & suppression du switch Essentiel / Détaillé (`MonthlyInsights.tsx`, `BudgetToolsSheet.tsx`, `dashboardWidgets.ts`, `useBudgetTabController.ts`) :**
  * Regrouper les analyses de fond occasionnelles (`TrendsCard`, `TagAnalyticsCard`, `WeeklyDigestCard`, `HabitMilestonesCard`) dans une section accordéon **« Analyses & Tendances ⌄ »** repliée par défaut en bas de *Synthèse* (avec mémorisation légère de l'état ouvert/fermé).
  * Retirer le sélecteur **Essentiel / Détaillé** de `BudgetToolsSheet` et les 3 profils rapides (`Essentiel / Pilotage / Complet`) de `BudgetDashboardConfigSheet.tsx`, tout en masquant les widgets drill-down de la configuration (`hiddenFromConfig: true`) et en garantissant la rétrocompatibilité des préférences `budgetViewMode` / `dashboardLayout` déjà stockées en base.
- [x] **4. Traductions FR/EN, Tests & Validation (`monthlyInsights.test.tsx`, `dashboardLayout.test.tsx`, `progressiveDisclosure.test.tsx`, `typecheck`, `build`) :**
  * Vérifier l'ouverture des `BottomSheet` de drill-down au tap, l'affichage conditionnel Just-in-Time (zéro bruit quand tout va bien), le repli/dépli de la section *Analyses & Tendances*, et la rétrocompatibilité des profils utilisateurs existants.

---

## Étape 182 : Passe complète d'élimination des points de friction UX Mobile-First *(100 % Frontend)*

> **Objectif :** Auditer et corriger les frictions résiduelles sur l'ensemble des parcours mobiles (saisie quotidienne, tiroirs `BottomSheet`, périodes clôturées, navigation, épargne, budgets partagés, hors-ligne et onboarding) et verrouiller chaque correctif par une suite de tests de non-régression dédiée.

- [x] **1. Saisie quotidienne, `BottomSheet` & erreurs toujours visibles (`BottomSheet.tsx`, `AddExpenseSheet.tsx`, `useAddExpenseForm.ts`, `CreationFormModal.tsx`, `GoalFormSheet.tsx`, `GoalContributionSheet.tsx`, `GoalWithdrawalSheet.tsx`, `BudgetPatrimoineView.tsx`, `InvitePartnerSheet.tsx`, `ContributionCalculatorSheet.tsx`, `MonthClosingWizard.tsx`, `AllocationTargetSheet.tsx`) :**
  * **Erreurs toujours visibles harmonisées :** prop `errorMessage` sur `BottomSheet` affichée **toujours en haut** dans l'en-tête fixe juste sous le titre (avec ou sans `footer`), déployée sur toutes les popins de saisie principales (`AddExpenseSheet`, `CreationFormModal`, `GoalFormSheet` avec `noValidate`, `GoalContributionSheet`, `GoalWithdrawalSheet`, `BudgetPatrimoineView` avec ajout des contrôles de validation nom/montant et remontée d'erreurs API, `InvitePartnerSheet`, `ContributionCalculatorSheet`, `MonthClosingWizard`, `AllocationTargetSheet`).
  * **Clavier mobile & pavé numérique :** `min-h-0` + contrainte `maxHeight: viewportMaxHeight` sur le conteneur interne de `BottomSheet` ; `inputMode="none"` sur `AmountHeroField` avec `useCustomKeypad` et fermeture auto du `NumericKeypad` au focus des options avancées.
  * **Préservation des remboursements à l'édition :** réinitialisation et conservation de `reimbursementStatus`, `reimbursementExpectedAmount` et `reimbursementFrom` dans `useAddExpenseForm.ts`.
  * **Boutons collants :** déplacement des boutons Valider / Supprimer dans le `footer` collant de `GoalContributionSheet` et `GoalWithdrawalSheet`.
- [x] **2. Périodes clôturées, Navigation, Listes & Mode Sombre (`MonthlyInsights.tsx`, `RevenuesTab.tsx`, `FixedChargesTab.tsx`, `SavingsTab.tsx`, `BottomNav.tsx`, `TopHeader.tsx`, `QuickAddButton.tsx`, `GlobalSearchModal.tsx`, `FixedChargesList.tsx`, `TransactionHistory.tsx`, `CheckableListCard.tsx`, `EnvelopeDetailPage.tsx`, `useBudgetActions.ts`) :**
  * **Périodes clôturées :** bouton *« Rouvrir le mois »* directement dans `MonthlyInsights`, verrouillage lecture seule (`aria-disabled`) sur `RevenuesTab`, `FixedChargesTab` et `SavingsTab`, et maintien de `grid-cols-5` dans `BottomNav` (aucun saut horizontal).
  * **Navigation & tactiles :** tolérance de `16 px` + retour visuel sur l'appui long du `+` central (`QuickAddButton`), ouverture du sélecteur de budget au tap sur le nom du budget dans `TopHeader`, safe-area iOS + `text-base` + cibles `44 px` dans `GlobalSearchModal`.
  * **Listes & cohérence :** filtrage réel de l'onglet *Abonnements* et masquage de *Reconduire* hors liste vide / mode gestion dans `FixedChargesList` ; barre d'actions sous la ligne dans `TransactionHistory` ; masquage de `✓` en mode gestion dans `CheckableListCard` ; totaux nets (remboursements) dans `EnvelopeDetailPage` et mise à jour optimiste de la jauge pendant l'Undo 5 s dans `useBudgetActions.ts`.
- [x] **3. Hors-ligne, Onboarding, Paramètres & i18n (`OfflineQueueSheet.tsx`, `OnboardingStep4Form.tsx`, `ProfileSheet.tsx`, `ZeroBasedBanner.tsx`, `AuthScreen.tsx`, `EnvelopesTab.tsx`, `BudgetTab.tsx`) :**
  * Confirmation en 2 étapes + cibles `44 px` + retrait des verbes HTTP bruts dans `OfflineQueueSheet` ; saisie numérique sans `0` parasite dans `OnboardingStep4Form` ; restauration du thème non sauvegardé et synchro langue dans `ProfileSheet` ; retour confirmé (`✓ Ajusté à…`) et réinitialisation d'état dans `MonthClosingWizard` ; mode sombre complet sur `AuthScreen`, `InvitePartnerSheet` et `ContributionCalculatorSheet` (avec `type="text" inputMode="decimal"`) ; prise en compte de `rolloverAmount` dans `EnvelopesTab`, suppression du micro-coach obsolète `detailedModeCoach`, et chaînes FR/EN + raccourci *Vérifier les revenus* dans `ZeroBasedBanner`.
- [x] **4. Tests de non-régression & Validation (`uxFrictionRegressions.test.tsx`, `typecheck`) :**
  * Ajout de **20 tests de non-régression** couvrant l'ensemble des correctifs UX ci-dessus (`20/20` verts, `0` erreur TypeScript).

---

## Étape 183 : Passe Performance, Ergonomie Mobile & Nettoyage (`v0.22.3`) *(100 % Frontend)*
* [x] **Astuces de chargement (`AuthSplashFallback` & `splashTips.ts`) :** passage à **40 astuces** FR/EN (mise à jour des références au Dashboard Budget unifié, au Patrimoine dans Épargne, au rapprochement guidé, au menu radial `+` et aux règles par montant) et rotation portée à **9 s**.
* [x] **Uniformisation `BottomSheet` & espace utile mobile :**
  * `AddExpenseSheet` utilise désormais la prop `footer` native de `BottomSheet` (avec `form={formId}` et suivi `visualViewport` au-dessus du clavier virtuel).
  * `WhatIfSimulatorSheet` migré sur `BottomSheet` avec `footer` et `errorMessage` natifs.
  * `PillarInfoPopover` en mode `compact` intégré à droite sur la même ligne que `PeriodSelector` dans `MobileShell` (~48 px gagnés au-dessus de la ligne de flottaison).
* [x] **Fluidité & Zéro CLS :**
  * Tri automatique des **4 premières chips d'enveloppes** par fréquence d'usage et récence (`envelopeUsage.ts`, persistant par budget et nom normalisé).
  * Préchargement en cache TanStack Query des règles d'auto-catégorisation (`payee-rules`) et de la projection trésorerie 3 mois (`cashflow-forecast`) dans `useBudgetQueries.ts`.
  * Bandeau d'alerte prioritaire placé sous la carte Hero dans `BudgetTodayView` (zéro décalage visuel au chargement à froid).
  * Préchargement en temps mort (`scheduleIdlePreload`) des onglets `lazy()` (`AppTabContent`) et des tiroirs d'outils (`BudgetOverlaysHost`).
* [x] **Qualité & nettoyage :** confirmation en 2 temps avant suppression d'un compte patrimoine (`BudgetPatrimoineView`), correctif contraste dark mode sur `DailyBudgetCard` (`daysRemaining <= 0`), suppression du tiroir mort `isPlaceholderAddOpen`, de la prop inutilisée `isCustomLayout` sur `BudgetSubViewSwitcher`, et de l'alias `QuickAddExpenseSheet.tsx`.

---

## Étape 184 : Module de Prédictions de Dépenses & Revenus (Atterrissage, Calibrage Base Zéro & Revenus Variables) *(Backend + Frontend)*

> **Objectif :** Ajouter un moteur de prédictions **100 % déterministe, local et explicable** (sans API externe ni boîte noire IA) qui exploite l'historique réel de l'utilisateur pour anticiper l'atterrissage de fin de mois, assister le calibrage du Budget Base Zéro du mois suivant et sécuriser les revenus variables — tout en respectant le *Cold Start* (affichage *Just-in-Time* dès 2 mois d'historique complet).

- [x] **1. Moteur statistique & API de prédictions (`prediction.service.ts`, `period.controller.ts`, `period.routes.ts`, OpenAPI) :**
  * **Agrégation & Cold Start :** analyser les 3 à 12 dernières périodes du budget (montants nets après remboursement, hors transferts internes) et retourner `hasEnoughHistory` (`true` dès `≥ 2` périodes complètes) ainsi que le niveau de confiance (`low` / `medium` / `high`).
  * **Atterrissage de fin de mois par enveloppe :** croiser les charges fixes restantes (`isPaid: false`), les dépenses variables nettes déjà engagées et la vélocité journalière pondérée pour estimer `projectedSpent`, `projectedDelta`, `estimatedOverrunDate` et le *Reste à vivre* projeté en fin de cycle.
  * **Calibrage Base Zéro du mois suivant :** calculer un plafond suggéré par enveloppe via **médiane pondérée** (3–6 derniers mois, filtrage des valeurs aberrantes) + ajustement saisonnier si `≥ 12` mois d'historique, accompagné d'une explication lisible (`reason`, ex. *« Médiane sur 5 mois »* ou *« Saisonnalité décembre »*).
  * **Revenus variables & récurrences cachées :** estimer une fourchette de revenus (`conservative` / `median` / `optimistic`) comparée au socle des charges fixes, et détecter les dépenses périodiques non marquées `isRecurring` (libellé normalisé + montant proche sur `≥ 2` cycles).
  * **Endpoint REST :** exposer `GET /api/budgets/:budgetId/periods/:periodId/predictions` (validé par Zod, documenté dans OpenAPI `/api/docs`).
- [x] **2. Tiroir `PredictionsSheet.tsx` & intégration *Just-in-Time* (`BudgetToolsSheet`, `BudgetTodayView`, `GlobalSearchModal`) :**
  * **Section *Atterrissage* :** projection du reste à vivre fin de mois et liste des enveloppes à risque de dépassement (date estimée, écart projeté) avec raccourci direct vers le rééquilibrage (`Combler`).
  * **Section *Calibrage mois suivant* :** comparatif *Plafond actuel vs Suggéré* par enveloppe avec justification, sélection individuelle et action **« Appliquer au mois suivant »** (l'utilisateur reste maître de son Base Zéro).
  * **Section *Revenus & Récurrences* :** jauge 3 scénarios (*Prudent / Médian / Optimiste*) face aux charges fixes, et cartes de récurrences détectées avec conversion en 1 tap (*« Marquer récurrent »*).
  * **Points d'entrée & ergonomie :** entrée dans `BudgetToolsSheet` (*Prédictions & Calibrage*) et la palette `⌘K` (`buildSearchQuickActions`), carte *Just-in-Time* dans `BudgetTodayView` uniquement en cas de risque de dépassement significatif, raccourci direct `Combler` (`CoverOverspendSheet`), pré-remplissage en 1 tap du calibrage suggéré dans `MonthClosingWizard`, astuce FR/EN dans `splashTips.ts`, `tabular-nums`, Mode Discret (`.privacy-amount`), modes clair/sombre, i18n FR/EN et `SectionErrorBoundary`.
- [x] **3. Tests & Validation (`prediction.service.test.ts`, `predictions.test.ts`, `PredictionsSheet.test.tsx`, `typecheck`, `test:coverage`, `build`) :**
  * Couvrir le *Cold Start* (`< 2` mois), le filtrage des valeurs aberrantes, la saisonnalité, les montants nets après remboursement, la détection de récurrences cachées et l'application du calibrage suggéré.

---

## Étape 185 : Barre de Progression Segmentée en 4 Paliers pour les *Sinking Funds* / Objectifs d'Épargne *(100 % Frontend)*

> **Objectif :** Remplacer la simple barre continue dans `SavingsGoalCard.tsx` par une **barre segmentée en 4 paliers (`25 % · 50 % · 75 % · 100 %`)** accompagnée d'un repère concret vers le prochain palier en euros, afin de matérialiser la victoire financière étape par étape sans alourdir la carte sur mobile.

- [x] **1. Composant `MilestoneProgressBar` (`frontend/src/components/ui/MilestoneProgressBar.tsx` ou extension de `ProgressBar.tsx`) :**
  * Afficher 4 segments égaux séparés par de fins espaces (`gap-1.5`, hauteur compacte `h-2` ou `h-2.5`, bouts arrondis) qui se remplissent progressivement à la couleur de l'objectif (`goal.color`) au sein de chaque tranche de `25 %`.
  * Conserver la sémantique d'accessibilité (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-label`).
  * Respecter `prefers-reduced-motion: reduce` et le contraste en modes clair et sombre.
- [x] **2. Intégration dans `SavingsGoalCard.tsx` & Repère du Prochain Palier :**
  * Remplacer `ProgressBar` dans `SavingsGoalCard.tsx` par la barre segmentée en 4 paliers (uniquement lorsque `goal.targetAmount > 0`).
  * Ajouter une micro-ligne discrète sous la barre indiquant le prochain palier concret et le montant restant avant de l'atteindre (ex. *« Prochain palier : 50 % · encore 120,00 € »*), en `tabular-nums` et compatible **Mode Discret** (`.privacy-amount`).
  * Conserver la célébration éphémère (`useSavingsMilestone`, `savings-milestone-banner`, `animate-eparnio-celebrate`, `triggerHaptic('success')`) au franchissement réel d'un palier.
- [x] **3. Traductions FR/EN, Tests & Validation (`locales/`, `savingsMilestoneBar.test.tsx`, `typecheck`, `test`, `build`) :**
  * Ajouter les clés FR/EN pour le libellé du prochain palier.
  * Tester le remplissage exact des 4 segments (`0 %`, `12 %`, `25 %`, `60 %`, `100 %`), l'affichage/masquage de la ligne *Prochain palier*, le mode discret et l'accessibilité `progressbar`.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).

---

## Étape 187 : Scénarios « Et si… ? » Enrichis par les Tendances Annuelles *(100 % Frontend)*

> **Objectif :** Enrichir le simulateur `WhatIfSimulatorSheet` avec des **scénarios pré-calculés en 1 tap** exploitant l'API de prédictions existante (`prediction.service.ts` — Étape 184) et la saisonnalité des 12 derniers mois, tout en restant 100 % déterministe, explicable et respectueux du *Cold Start*.

- [ ] **1. Générateur de Scénarios Saisonniers (`frontend/src/features/analytics/whatIfScenarios.ts`) :**
  * Construire des scénarios rapides en 1 tap à partir des données de `predictions` (lorsque `hasEnoughHistory === true`) :
    * **Baisse de revenus (`-15 %`)** croisée avec le socle des charges fixes réelles.
    * **Mois saisonnier** (ex. *Rentrée / Vacances / Fêtes*) lorsque l'historique détecte une hausse saisonnière (`≥ 12` mois).
    * **Objectif d'épargne renforcé (`+X €/mois`)** avec projection de l'impact sur le *Reste à vivre* et l'horizon de 12 mois.
  * Retourner pour chaque scénario une explication lisible (`reason`) et le niveau de confiance (`low` / `medium` / `high`).
- [ ] **2. Intégration dans `WhatIfSimulatorSheet.tsx` :**
  * Afficher les scénarios en **puces / cartes 1-tap** en haut du tiroir uniquement lorsqu'il y a assez d'historique (*Just-in-Time*), sans modifier ni alourdir l'usage manuel actuel en *Cold Start*.
  * Permettre de pré-remplir le simulateur en 1 tap, d'ajuster librement les curseurs ensuite, et d'afficher l'impact estimé en `tabular-nums` (compatible **Mode Discret** `.privacy-amount` et modes clair/sombre).
- [ ] **3. Traductions FR/EN, Tests & Validation (`locales/`, `whatIfScenarios.test.ts`, `typecheck`, `test`, `build`) :**
  * Tester le *Cold Start* (`hasEnoughHistory: false`), la génération du scénario saisonnier, le scénario de baisse de revenus et la compatibilité avec le simulateur manuel.
  * Valider par `npm run typecheck`, `npm --prefix frontend test` et `npm run build` (0 erreur, 0 régression).
 Catégorisation Intelligente Locale (Niveau 1 — Classifieur Lexical & *Fuzzy Matching*) *(100 % Frontend)*

> **Objectif :** Améliorer la catégorisation automatique des dépenses (saisie rapide, dictée vocale, scan OCR et import CSV/OFX) grâce à un **moteur lexical léger 100 % local** (`~5–10 Ko`, zéro appel serveur, zéro dépendance lourde) exécuté en complément des `Payee Rules` existantes.

- [x] **1. Moteur de Catégorisation Locale (`frontend/src/utils/smartCategorizer.ts`) :**
  * Normaliser les libellés bruts (minuscules, retrait des accents, chiffres de caisse, codes postaux, dates et ponctuation).
  * Exécuter la cascade déterministe :
    1. **`Payee Rules` (priorité 1)** : les règles explicites de l'utilisateur gagnent toujours.
    2. **Historique personnel (priorité 2)** : correspondance exacte ou approchée (*fuzzy matching* sur les mots-clés) à partir des transactions passées.
    3. **Dictionnaire FR/EN embarqué (priorité 3)** : ~150–250 mots-clés courants mappés aux enveloppes correspondantes de l'utilisateur (ex. *carrefour, leclerc, lidl* → *Courses* ; *sncf, navigo, uber* → *Transport*).
  * Retourner `{ envelopeId, confidence, source: 'rule' | 'history' | 'dictionary' } | null` avec un seuil de confiance minimum (`≥ 0.65`) pour limiter les faux positifs.
- [x] **2. Intégration dans `AddExpenseSheet` & Import CSV/OFX :**
  * Brancher la suggestion dans `AddExpenseSheet` (saisie manuelle, dictée vocale, scan OCR) sous forme de pastille/indicateur discret **« Suggéré »**, modifiable en 1 tap et sans jamais écraser un choix manuel ni une `Payee Rule`.
  * Réutiliser `smartCategorizer` en fallback lors de l'import CSV/OFX lorsque aucune `Payee Rule` ne correspond.
- [x] **3. Tests Unitaires du Moteur (`smartCategorizer.test.ts`, `typecheck`) :**
  * Tester la priorité `rule > history > dictionary`, les libellés OCR bruyants, le *cold start* sans historique, les noms d'enveloppes personnalisés et le seuil anti-faux-positif.

---

## Étape 186 : Catégorisation Intelligente Locale (Niveau 1 — Classifieur Lexical & *Fuzzy Matching*) *(100 % Frontend)*

> **Objectif :** Améliorer la catégorisation automatique des dépenses (saisie rapide, dictée vocale, scan OCR et import CSV/OFX) grâce à un **moteur lexical léger 100 % local** (`~5–10 Ko`, zéro appel serveur, zéro dépendance lourde) exécuté en complément des `Payee Rules` existantes.

- [x] **1. Moteur de Catégorisation Locale (`frontend/src/utils/smartCategorizer.ts`) :**
  * Normaliser les libellés bruts (minuscules, retrait des accents, chiffres de caisse, codes postaux, dates et ponctuation).
  * Exécuter la cascade déterministe :
    1. **`Payee Rules` (priorité 1)** : les règles explicites de l'utilisateur gagnent toujours.
    2. **Historique personnel (priorité 2)** : correspondance exacte ou approchée (*fuzzy matching* sur les mots-clés) à partir des transactions passées.
    3. **Dictionnaire FR/EN embarqué (priorité 3)** : ~150–250 mots-clés courants mappés aux enveloppes correspondantes de l'utilisateur (ex. *carrefour, leclerc, lidl* → *Courses* ; *sncf, navigo, uber* → *Transport*).
  * Retourner `{ envelopeId, confidence, source: 'rule' | 'history' | 'dictionary' } | null` avec un seuil de confiance minimum (`≥ 0.65`) pour limiter les faux positifs.
- [x] **2. Intégration dans `AddExpenseSheet` & Import CSV/OFX :**
  * Brancher la suggestion dans `AddExpenseSheet` (saisie manuelle, dictée vocale, scan OCR) sous forme de pastille/indicateur discret **« Suggéré »**, modifiable en 1 tap et sans jamais écraser un choix manuel ni une `Payee Rule`.
  * Réutiliser `smartCategorizer` en fallback lors de l'import CSV/OFX lorsque aucune `Payee Rule` ne correspond.
- [x] **3. Tests Unitaires du Moteur (`smartCategorizer.test.ts`, `typecheck`) :**
  * Tester la priorité `rule > history > dictionary`, les libellés OCR bruyants, le *cold start* sans historique, les noms d'enveloppes personnalisés et le seuil anti-faux-positif.

---

## Étape 188 : Optimisation Automatique du Budget Base Zéro — Solveur de « Combler » & Auto-Catégorisation Évolutive *(Backend + Frontend)*

> **Objectif :** Rendre les calculs d'optimisation Base Zéro **100 % côté backend** (MongoDB comme source de vérité) afin qu'ils soient strictement cohérents quel que soit l'appareil ou le membre d'un budget partagé, avec deux moteurs déterministes, explicables et sans dépendance IA externe : un **solveur de rééquilibrage optimal (« Combler »)** et un **classifieur évolutif Naïve Bayes** proposant automatiquement des `Payee Rules`.

- [x] **1. Backend — Solveur de « Combler » (`rebalanceSolver.service.ts`, route & OpenAPI) :**
  * Calculer pour chaque enveloppe `variable_envelope` candidate (hors enveloppe déficitaire, hors `fixed_charge` et hors `savings` par défaut) sa marge sûre projetée en fin de cycle :
    * `projectedSpend = spent + (spent / elapsedDays) × remainingDays` (repli linéaire / moyenne historique si `elapsedDays < 3`).
    * `safeSurplus = max(0, allocated − projectedSpend)`.
  * Attribuer un score de priorité favorisant les enveloppes flexibles / non essentielles avec un fort ratio `safeSurplus / allocated`, puis exécuter l'algorithme glouton en **2 passes** (Passe 1 : prélèvement dans `safeSurplus` sans risque ; Passe 2 : fallback dans le reste réel marqué *« À surveiller »*), arrondi via `roundCurrency`.
  * Exposer `GET /api/budgets/:budgetId/periods/:periodId/envelopes/:envelopeId/rebalance-suggestion` protégé par `requireAuth` et contrôle d'accès membre, validé par Zod et documenté dans OpenAPI `/api/docs`.
- [x] **2. Backend — Auto-Catégorisation Évolutive & Suggestions de `Payee Rules` (`smartCategorizer.service.ts`, routes & OpenAPI) :**
  * Mettre en place une cascade déterministe côté serveur s'appuyant sur l'historique multi-mois en base :
    1. **`PayeeRule` explicite** (priorité absolue à `100 %`).
    2. **Classifieur Naïve Bayes multinomial léger** avec lissage de Laplace (`+1`) sur les tokens normalisés du libellé, la tranche de montant (`amt:xs`..`amt:xl`) et le jour (`day:weekday` / `day:weekend`), avec seuil de confiance strict (`topProb ≥ 0.65` et écart `≥ 0.15` avec la 2e enveloppe).
  * Détecter les libellés normalisés assignés `2–3` fois consécutives à la même enveloppe sans `PayeeRule` existante pour proposer automatiquement la création d'une règle.
  * Exposer :
    * `POST /api/budgets/:budgetId/categorize-suggest` (`{ label, amount, date }` → `{ envelopeId, confidence, source, reason } | null`).
    * `GET /api/budgets/:budgetId/payee-rules/suggestions` (liste des motifs récurrents sans règle).
- [x] **3. Frontend — Intégration Fine & Fallback Hors-Ligne (`CoverOverspendSheet.tsx`, `AddExpenseSheet.tsx`, services TanStack Query) :**
  * **Dans le tiroir « Combler » :** afficher un encart **« Suggestion optimale »** pré-remplissant en 1 tap les transferts proposés par le backend, avec justification lisible par enveloppe (ex. *« Excédent projeté de 62 € »* / *« À surveiller »*), tout en laissant l'utilisateur ajuster avant validation.
  * **Dans `AddExpenseSheet` :** interroger `categorize-suggest` (avec fallback automatique sur les `PayeeRule` et le `smartCategorizer` local en cache lorsque l'appareil est hors-ligne) et afficher une puce non bloquante *« Toujours classer X dans Y ? [Créer la règle] »* dès qu'un motif se répète.
  * Respecter `tabular-nums`, le **Mode Discret** (`.privacy-amount`), les modes clair/sombre et la parité i18n **FR / EN**.
- [x] **4. Tests & Validation (`rebalanceSolver.test.ts`, `smartCategorizer.service.test.ts`, UI tests, `typecheck`, `test:coverage`, `build`) :**
  * Tester côté backend le solveur (`elapsedDays < 3`, passe 1 sans risque, fallback passe 2, budget sans excédent, contrôle d'accès `403` sur budget tiers) et le classifieur (`PayeeRule > Naïve Bayes`, seuil anti-faux-positif, détection de règle récurrente).
  * Valider par `npm run typecheck`, `npm run test:coverage` et `npm run build` (0 erreur, 0 régression).

---

## Étape 189 : Détection d’Anomalies & « Dérive Silencieuse » (Effet Latte, Dérive de Prix & Outliers Contextuels) *(Backend + Frontend)*

> **Objectif :** Compléter la détection d’anomalies d’Eparnio avec 3 algorithmes statistiques **100 % côté backend, déterministes et explicables** (sans dépendance IA externe) afin d’alerter discrètement sur les micro-dépenses cumulées, les hausses silencieuses de charges fixes/abonnements et les dépenses inhabituelles dans leur contexte (enveloppe + semaine/week-end).

- [x] **1. Backend — Moteur de Dérive Silencieuse (`silentDrift.service.ts`) :**
  * **`detectLatteEffectClusters(transactions)` :** filtrer les dépenses `≤ 20 €` sur 30 jours, normaliser les libellés (accents NFD, casse, chiffres/stop-words), puis regrouper par préfixe commun ou similarité de Levenshtein (`≥ 0.78`) / bigrams Jaccard (`≥ 0.5`). Déclencher si `count ≥ 4` et `totalAmount ≥ 40 €` (avec projection annuelle).
  * **`detectFixedChargePriceDrifts(periodsHistory)` :** analyser les 3–6 dernières périodes pour les charges fixes (`fixed_charge` / `isSubscription`) regroupées par nom normalisé ; comparer le cycle courant à la médiane `M-2..M-4`. Déclencher si `delta ≥ 1,50 €` et `≥ +3 %` (sévérité `high` si confirmé sur `≥ 2` cycles consécutifs, avec impact annuel).
  * **`detectContextualOutliers(currentTransactions, historyTransactions)` :** comparer chaque dépense au groupe historique (3–6 mois, même enveloppe, `weekday` vs `weekend`, `min 6` transactions) via **IQR** (`upperFence = Q3 + 1.5 × IQR`, fallback médiane si `IQR === 0`).
- [x] **2. Backend — Endpoint REST & Validation (`silentDrift.controller.ts` ou extension analytics, Zod & OpenAPI) :**
  * Exposer `GET /api/budgets/:budgetId/periods/:periodId/silent-drifts` protégé par `requireAuth` et `assertBudgetAccess`.
  * Retourner `{ status: 'ok', latteClusters, priceDrifts, contextualOutliers }`.
- [x] **3. Frontend — Service & Affichage « Surface Calme / Just-in-Time » :**
  * Ajouter `fetchSilentDrifts(budgetId, periodId)` avec cache TanStack Query (`staleTime: 60_000`).
  * Afficher une carte discrète **« Dérives silencieuses »** uniquement s’il existe au moins une alerte (dans `BudgetToolsSheet` / section analytique) et des mini-badges ambre discrets sur les charges fixes en dérive ou les transactions outliers.
  * Respecter `tabular-nums`, le **Mode Discret** (`.privacy-amount`), les modes clair/sombre et la parité i18n **FR / EN**.
- [x] **4. Tests & Validation (`silentDrift.service.test.ts`, UI tests, `typecheck`, `build`) :**
  * Tester les 3 algorithmes (clustering proche / Levenshtein, dérive médiane anti-faux-positif, IQR avec `IQR === 0` et échantillon insuffisant `< 6`).
  * Valider par `npm run typecheck`, tests backend/frontend et `npm run build` (0 erreur, 0 régression).

---

## Étape 190 : Intelligence Comportementale — Rythme de Dépense, Saisonnalité & Délai de Remboursement *(Backend + Frontend)*

> **Objectif :** Ajouter un moteur d’analyse comportementale **100 % côté backend, déterministe et explicable** (source de vérité multi-appareils, sans dépendance IA externe) qui exploite les habitudes réelles de l’utilisateur pour adapter le budget quotidien, anticiper les mois saisonniers via un *sinking fund* et estimer les délais de remboursement.

- [x] **1. Backend — Service d’Intelligence Comportementale (`behavioralInsights.service.ts`) :**
  * **`computeSpendingRhythm(transactions, periods)` :** calculer le ratio de dépense par jour de la semaine (`dayRatio ≥ 1.6`, `min 4` transactions) et détecter les enveloppes *front-loaded* (`≥ 45 %` consommés sur `J1–J10` sur au moins 2 cycles).
  * **`computeSeasonalityAndSinkingFund(monthlyTotals)` :** analyser les 6 à 12 derniers mois, calculer la baseline glissante pondérée / médiane et repérer les mois à tension (`seasonalIndex ≥ 1.20` et écart `≥ 80 €`) pour proposer une mensualité de lissage (`surplusAnnuel / 12`).
  * **`computeReimbursementDelays(reimbursedTransactions)` :** grouper par `reimbursementFrom` normalisé (`min 2` remboursements terminés) et calculer `averageDays`, `medianDays` et `count` (fallback `updatedAt` si `reimbursedAt` absent).
- [x] **2. Backend — Endpoint REST & Validation :**
  * Exposer `GET /api/budgets/:budgetId/periods/:periodId/behavioral-insights` protégé par `requireAuth` et `assertBudgetAccess`, validé par Zod.
- [x] **3. Frontend — Service & Carte *Just-in-Time* (`BehavioralInsightsCard.tsx`) :**
  * Ajouter `fetchBehavioralInsights(budgetId, periodId)` dans `analytics.service.ts` (cache TanStack Query `staleTime: 60_000`, `retry: false`).
  * Afficher une carte discrète masquée en *Cold Start* (respect de la *Surface calme*, `tabular-nums`, `.privacy-amount`, thèmes clair/sombre et FR/EN).
- [x] **4. Tests & Validation (`behavioralInsights.service.test.ts`, `typecheck`, `test`, `build`) :**
  * Couvrir les 3 algorithmes et leurs seuils anti-bruit (*Cold Start*, `< 4` transactions/jour, `< 6` mois de saisonnalité, `< 2` remboursements).
  * Valider par `npm run typecheck`, tests backend et `npm run build`.

````

---

## `SPECIFICATIONS_EPARNIO.md`

````md
# 📋 Cahier des Charges & Spécifications Produit (PRD) — Eparnio

> **Version :** `0.24.0` (Étapes 1 à 190 réalisées)  
> **Type :** Application Web Mobile-First (PWA Offline-First) & Android (Capacitor)  
> **Domaine :** Gestion budgétaire personnelle et partagée — Méthode **Budget Base Zéro**

---

## 📑 Sommaire

1. [Vue d'ensemble & Contexte (Executive Summary)](#1-vue-densemble--contexte-executive-summary)
2. [Utilisateurs Cibles, Personas & User Stories](#2-utilisateurs-cibles-personas--user-stories)
3. [Périmètre Fonctionnel & Priorisation (MoSCoW)](#3-périmètre-fonctionnel--priorisation-moscow)
4. [Règles de Gestion Métier](#4-règles-de-gestion-métier)
5. [Parcours Utilisateurs (User Flows) & Architecture des Écrans](#5-parcours-utilisateurs-user-flows--architecture-des-écrans)
6. [Design System & Ergonomie Mobile-First](#6-design-system--ergonomie-mobile-first)
7. [Modèle de Données (MongoDB / Mongoose)](#7-modèle-de-données-mongodb--mongoose)
8. [Spécifications Techniques, Sécurité & Conformité](#8-spécifications-techniques-sécurité--conformité)
9. [Qualité, Recette & Livrables](#9-qualité-recette--livrables)

---

## 1. Vue d'ensemble & Contexte (Executive Summary)

### 1.1. Le Problème
La majorité des applications de budget sont **passives** : elles agrègent les comptes bancaires et affichent où est parti l'argent *après coup*. Cela génère trois frictions majeures :
* **Anxiété financière :** impossible de savoir à tout moment combien on peut réellement dépenser sans risquer un découvert.
* **Frein de confidentialité :** obligation de confier ses identifiants bancaires à un tiers.
* **Complexité :** tableaux Excel ou jargon comptable dissuasifs, et barrières payantes (« Premium ») bloquant les fonctions de base (récurrences, multi-budgets, partage).

### 1.2. La Solution (Vision)
**Eparnio** est une application **Mobile-First (PWA)** française qui rend la méthode du **Budget Base Zéro** (*Zero-Based Budgeting*) simple, rapide et bienveillante :
* **Chaque euro a une mission avant d'être dépensé :**
  ```text
  Revenus du mois − Dépenses fixes − Enveloppes variables − Épargne = 0 €
  ```
* **Saisie proactive en < 5 secondes :** l'utilisateur saisit ses dépenses au fil de l'eau (pavé tactile, dictée vocale locale, scan OCR local, raccourci Apple Pay) pour garder un contrôle comportemental actif.
* **100 % gratuit & souverain :** aucune connexion bancaire, aucun paywall, exports/imports complets et suppression RGPD.

### 1.3. Hors-Périmètre Explicite
* Aucune agrégation bancaire automatique (Open Banking / DSP2).
* Aucune exécution de virement ou paiement bancaire depuis l'application.
* Aucun conseil en investissement financier réglementé.

---

## 2. Utilisateurs Cibles, Personas & User Stories

### 2.1. Personas Principaux

| Persona | Profil & Besoin principal | Fréquence d'usage |
| :--- | :--- | :--- |
| **Camille (Étudiante / Jeune active)** | Revenus modestes, veut éviter le découvert, déteste Excel, cherche une app visuelle et rapide au pouce. | Quotidienne (saisie express) |
| **Alex & Sam (Couple / Colocation)** | Veulent séparer budget perso et budget commun, répartir équitablement (50/50 ou prorata) et savoir *qui a payé quoi*. | Quotidienne + bilan mensuel |
| **Thomas (Indépendant / Famille)** | Revenus variables, charges annuelles à lisser, avance des frais pro/mutuelle à se faire rembourser, suit son patrimoine net. | Hebdomadaire + fin de mois |

### 2.2. User Stories Clés
* **En tant qu'utilisateur**, je veux attribuer chaque euro de mes revenus jusqu'à `0 €` afin de ne laisser aucun argent « disparaître ».
* **En tant qu'utilisateur**, je veux saisir une dépense en moins de 5 secondes au pouce (sans champs superflus par défaut) afin de tenir mon budget sans friction.
* **En tant que membre d'un couple**, je veux basculer en 1 tap entre mon *Budget Perso* et notre *Budget Commun* et voir la contribution équitable au prorata de nos revenus.
* **En tant qu'utilisateur avançant des frais**, je veux marquer une dépense « Remboursement attendu » et recréditer automatiquement son enveloppe d'origine dès réception, sans fausser mes revenus.
* **En tant qu'utilisateur mobile**, je veux consulter et saisir mes dépenses hors-ligne (avion, métro) avec synchronisation automatique et gestion des conflits au retour du réseau.

---

## 3. Périmètre Fonctionnel & Priorisation (MoSCoW)

| Priorité | Domaine | Fonctionnalités incluses |
| :--- | :--- | :--- |
| **Must Have** | **Socle Base Zéro** | 4 onglets symétriques (`Budget`, `Enveloppes`, `Fixes`, `Épargne`) autour du bouton `+` central + réservoir `Revenus` dans `Budget`, calcul temps réel `Restant à répartir` et `Reste à vivre`, cycle personnalisé (`budgetStartDay`), reconduction mensuelle automatique. |
| **Must Have** | **Saisie Quotidienne** | Pavé numérique tactile + mini-calculatrice, pointage `✓` (et pointage groupé), rééquilibrage d'enveloppe `Combler` à delta nul, annulation *Undo* 5 s. |
| **Must Have** | **Multi-Budgets & Partage** | Budgets illimités (`personal` / `shared`), invitation par lien & QR Code SVG local (24 h), rôles (`owner`/`editor`/`viewer`), pastilles membre, calculateur 50/50 & Prorata, temps réel SSE. |
| **Must Have** | **Sécurité & PWA** | Auth JWT `HttpOnly` + `tokenVersion`, clé de récupération + reset SMTP Gmail, WebAuthn, Mode Hors-Ligne (IndexedDB + file résiliente `OfflineQueueSheet`), Mode Discret (`Alt+H`), i18n FR/EN, thème clair/sombre. |
| **Should Have** | **Productivité** | Palette unifiée `⌘K` (recherche multi-mois + 21 actions rapides), dictée vocale & OCR 100 % locaux, tickets fractionnés (`Split`), **remboursements attendus**, règles d'auto-catégorisation (`Payee Rules`), scénarios de budget, import CSV/OFX, exports PDF/CSV/JSON v2. |
| **Should Have** | **Pilotage & Patrimoine** | Dashboard Budget unifié (Surface calme + Drill-down + Just-in-Time) & configurable, Indice de Sérénité, Burn Rate, **Prédictions & Calibrage** (atterrissage fin de mois, calibrage Base Zéro, fourchette de revenus variables et détection de récurrences cachées), Calendrier prévisionnel, Patrimoine Net (`Actifs − Passifs`) lié aux objectifs sans double comptage, vue Abonnements + simulateur de résiliation, Clôture de mois en Stories. |
| **Could Have** | **Engagement & Mobile** | Simulateur *« Et si… ? »*, Eparnio Wrapped annuel, micro-célébration « Zéro Parfait » (`0,00 €`) et paliers d'épargne (`25 % / 50 % / 75 % / 100 %`), Pull-to-Refresh tactile avec haptique, pastilles d'alerte `BottomNav`, Web Push VAPID, raccourcis Apple Pay / Android Widgets. |

---

## 4. Règles de Gestion Métier

### 4.1. Formules Financières
Tous les calculs monétaires sont arrondis au centime près (`roundCurrency`, 2 décimales) :
* **`Restant à répartir` (Base Zéro) :** `Revenus prévus − Dépenses fixes prévues − Plafonds enveloppes − Épargne prévue` (cible `0,00 €`).
* **`Reste à vivre` :** `Revenus prévus − Dépenses fixes prévues − Épargne prévue − Dépenses variables nettes`.
* **`Solde estimé en compte` :** `Revenus pointés (✓) − Charges fixes pointées (✓) − Épargne − Dépenses variables nettes`.
* **`Budget quotidien` :** `Reste à vivre / Jours restants dans le cycle`.
* **Coût net d'une dépense (Remboursements) :** `max(0, amount − reimbursedAmount)`. Avant remboursement, l'enveloppe consomme 100 % du montant avancé ; à l'encaissement (`expected` → `partial` → `reimbursed`), l'enveloppe d'origine et le reste à vivre sont recrédités sans gonfler les revenus.
* **Épargne cumulée (`currentAmount`) :** `max(0, initialAmount + Versements − Retraits)`. Liaison optionnelle à un compte patrimonial sans double comptage.

### 4.2. Cycle, Rollover & Clôture
* **Reconduction :** duplique les `isRecurring: true` (`isPaid: false`) et la structure des enveloppes (`spentOrPaidAmount: 0`).
* **Rollover :** modes `disabled`, `positive_only`, `positive_and_negative`, avec propagation rétroactive en cas d'édition sur une période antérieure.
* **Clôture :** verrouille la période en lecture seule (HTTP `423`), réversible en 1 tap (*Rouvrir*).

### 4.3. Alertes & Résilience Hors-Ligne
* **Badges `BottomNav` :** `enveloppes` = rouge si dépassée, ambre si `≥ 85 %` ; `depenses` = ambre si charge fixe non payée à échéance `≤ 48 h`.
* **File hors-ligne :** isolée par `userId`, purgée à la déconnexion, verrou anti-doublon + `X-Idempotency-Key` sur `POST`, conflits métier (`400`/`403`/`404`/`409`/`423`) isolés sans bloquer les actions suivantes.

---

## 5. Parcours Utilisateurs (User Flows) & Architecture des Écrans

```mermaid
flowchart TD
  Start["Ouverture App / PWA"] --> Auth{"Session JWT valide\nou Cache Hors-Ligne ?"}
  Auth -- Non --> Login["AuthScreen\n(Email / WebAuthn / Clé récup.)"]
  Login --> Onb{"Onboarding\nterminé ?"}
  Auth -- Oui --> Onb
  Onb -- Non --> Wizard["OnboardingWizard\n(Base Zéro + Jour de paie)"]
  Onb -- Oui --> Shell["MobileShell\n(TopHeader · PeriodSelector · BottomNav)"]
  Wizard --> Shell
  Shell --> T1["Budget (Aujourd'hui / Synthèse / Calendrier)"]
  T1 --> T1R["Revenus (réservoir)"]
  Shell --> T2["Enveloppes → Détail → Saisie rapide"]
  Shell --> T3["Fixes & Abonnements"]
  Shell --> T4["Épargne (Objectifs / Patrimoine)"]
  Shell --> K["Palette ⌘K (Recherche + 21 Actions)"]
```

### Structure commune (`MobileShell`)
* **`TopHeader` :** Avatar violet + salutation + nom du budget actif à gauche ; boutons `🔍` (Palette `⌘K`), `👁️‍🗨️` (si Mode Discret actif), `🔔` (Activité si budget partagé) et `📚` (Sélecteur d'espace) à droite.
* **`PeriodSelector` :** Pilule `< Mois Année ⌄ >` swipable avec sélecteur rapide mois/année.
* **`BottomNav` :** 4 onglets symétriques (`Budget`, `Enveloppes`, `Fixes`, `Épargne`) avec pastilles d'alerte discrètes ; les `Revenus` sont accessibles en 1 tap depuis le réservoir « Revenus du mois » en tête de `Budget` (avec bouton *← Retour au Budget*).
* **Bouton d'action rapide central `(+)` intégré à `BottomNav` :** bouton circulaire dégradé bleu → violet centré directement dans la barre inférieure entre les 2 onglets de gauche et les 2 de droite (présent sur tous les onglets et le détail d'une enveloppe ; masqué sur une période clôturée). Un **tap court** déclenche l'ajout principal (dépense sur `Budget` / détail d'enveloppe, ou élément de l'onglet actif) ; un **appui long** déploie un **menu radial symétrique** de 3 raccourcis sous le pouce (**Dicter** déclenche directement la dictée vocale, **Scanner** ouvre directement le sélecteur photo/OCR, **Transférer** ouvre le transfert vers l'épargne).
* **Divulgation progressive :**
  * Onglet `Budget` : **Dashboard unifié** sans switch de mode — **surface calme** (3 cartes clés cliquables en drill-down vers `50/30/20`, *Burn Rate* et *Tendances* + pastille Sérénité dans `BudgetKpiStrip`), cartes **Just-in-Time** conditionnelles, section **Analyses & Tendances** repliée par défaut, tiroir unifié **Outils & Bilans** (`BudgetToolsSheet`) avec badges contextuels (`Nouveau`, `Recommandé` à J-5, `Annuel` en déc./janv.) et règle d'**un seul bandeau contextuel prioritaire** (`selectTopBudgetBanner`).
  * **Résilience UI granulaire :** chaque onglet, sous-vue Budget et widget analytique est encapsulé dans un `SectionErrorBoundary` dédié avec bouton *« Réessayer »*, empêchant qu'une erreur ponctuelle sur un graphique ne bloque la saisie d'une dépense.
  * `AddExpenseSheet` : **Niveau 1** minimal par défaut (Montant, Enveloppe, Libellé, Valider) ; **Options avancées** repliées (Date, Remboursement attendu, Split, Notes & Tags).
  * **Micro-coachs contextuels « Just-in-Time » (`MicroCoachTip`) :** conseils d'une ligne affichés une seule fois au moment exact où une situation survient (1re enveloppe dépassée, revenu non réparti, calculatrice `12+8`, remboursement attendu, split, pointage `✓`, fin de mois), avec garantie d'un seul conseil visible simultanément et réinitialisation dans `ProfileSheet`.

---

## 6. Design System & Ergonomie Mobile-First

| Élément | Spécification |
| :--- | :--- |
| **Couleurs clés** | Violet actif `#7C3AED` (`eparnio-violet`), Bleu action `#1D7DFA` (`eparnio-blue`), Fond clair `#F6F7FB` (`eparnio-bg`), Fond sombre `#020617` (`slate-950`), Succès `#22C55E`, Alerte `#F59E0B`, Danger `#EF4444`. |
| **Typographie** | **Plus Jakarta Sans** (`font-display`) pour les titres, **Inter** pour le corps (polices auto-hébergées via `@fontsource`, 100 % hors-ligne et sans requête tierce), **`tabular-nums`** obligatoire sur tous les montants. |
| **Tactile & Mobile** | Zones de tap `≥ 44×44 px`, `viewport-fit=cover` + `safe-area-inset-*`, `overscroll-y-contain`, Pull-to-Refresh, retour haptique complet (`light` / `medium` / `success` / `warning`) sur Budget, Épargne et micro-célébrations, tiroirs `BottomSheet` glissants avec pied de validation collant. |
| **Accessibilité** | Contraste WCAG AA (clair et sombre), `aria-label` / `aria-live`, navigation clavier sur `BottomSheet` et `⌘K`, respect de `prefers-reduced-motion`. |
| **Confidentialité visuelle** | Mode Discret (`privacy-mode` / `.privacy-amount`) floutant instantanément tous les montants sans `CLS`. |

---

## 7. Modèle de Données (MongoDB / Mongoose)

```mermaid
erDiagram
  USER ||--o{ BUDGET : "membre de"
  BUDGET ||--o{ BUDGET_PERIOD : "contient"
  BUDGET ||--o{ SAVINGS_GOAL : "possède"
  BUDGET ||--o{ ASSET_ACCOUNT : "suit"
  BUDGET ||--o{ BUDGET_TEMPLATE : "modèles"
  BUDGET ||--o{ PAYEE_RULE : "règles"
  BUDGET ||--o{ BUDGET_ACTIVITY : "journal (TTL 90j)"
  BUDGET_PERIOD ||--o{ ENVELOPE : "regroupe"
  ENVELOPE ||--o{ TRANSACTION : "enregistre"
  SAVINGS_GOAL ||--o{ ENVELOPE : "allocations mensuelles"
  ASSET_ACCOUNT ||--o{ SAVINGS_GOAL : "lié sans double comptage"
```

* **`User` :** profil, mot de passe haché (`bcryptjs`), `tokenVersion`, `recoveryKeyHash`, préférences (`theme`, `language`, `budgetStartDay`, `dashboardLayout`, `defaultTab`, WebAuthn credentials).
* **`Budget` :** type (`personal`/`shared`), `members[]` (rôle + couleur), `contributionMode`, `allocationTarget`, `inviteCode` + `inviteExpiresAt` (24 h).
* **`BudgetPeriod` :** `year`, `month`, `startDate`, `endDate`, `closedAt`, `summary` (agrégats Base Zéro & Reste à vivre).
* **`Envelope` :** `pillar` (`income` / `fixed_charge` / `variable_envelope` / `savings`), `allocatedAmount`, `spentOrPaidAmount`, `isRecurring`, `isSubscription`, `isPaid`, `rolloverMode`, `rolloverAmount`, `linkedGoalId`.
* **`Transaction` :** `amount`, `label`, `date`, `type`, `paidByUserId`, `notes`, `tags[]`, `splitGroupId`, `reimbursementStatus`, `reimbursementExpectedAmount`, `reimbursedAmount`, `reimbursementFrom`.

---

## 8. Spécifications Techniques, Sécurité & Conformité

* **Frontend :** React 18, TypeScript strict, Vite, Tailwind CSS, TanStack Query (`offlineFirst` + persistance IndexedDB), Zustand, Lucide React, Recharts, `vite-plugin-pwa`, Capacitor (Android).
* **Backend :** Node.js ≥ 20, Express, TypeScript strict, Mongoose, Zod v4 (validation + génération OpenAPI 3.1.0 `/api/docs`), compression HTTP Gzip (hors SSE), logging structuré avec `X-Request-Id` et graceful shutdown (`SIGTERM`/`SIGINT`).
* **Sécurité :**
  * Cookies `HttpOnly` séparés (`access` / `refresh`), révocation immédiate par `tokenVersion` (avec cache LRU/TTL invalidé sur changement de mot de passe).
  * Protection anti-CSRF (`Origin`/`Referer`), anti-brute-force (`rateLimit.middleware.ts` borné), Helmet + `CSP`/`HSTS` (Vercel), anti-SSRF sur Web Push, MongoDB local limité à `127.0.0.1:27017`.
  * Conformité RGPD : export intégral JSON v2 et suppression définitive de compte (`DELETE /api/auth/me`) avec transfert automatique des budgets partagés.

---

## 9. Qualité, Recette & Livrables

### 9.1. Critères d'Acceptation (Definition of Done)
Chaque évolution fonctionnelle ou technique est validée par :
1. **`npm run typecheck`** : `0` erreur TypeScript (backend + frontend).
2. **`npm run test:coverage`** : tests unitaires et d'intégration (Vitest, Supertest + `mongodb-memory-server`, React Testing Library) sans régression.
3. **`npm run build`** : compilation production backend + bundle PWA frontend sans erreur.
4. **Tests E2E (`npm run test:e2e`) :** parcours critiques Playwright (inscription/onboarding, saisie enveloppes, reconduction mensuelle, partage).

### 9.2. Livrables & Documentation Vivante
* Code source monorepo (`frontend/` + `backend/`).
* Contrat d'API vivant OpenAPI 3.1.0 & Swagger UI (`/api/docs`).
* Documentation synchronisée : [README.md](./README.md), [USER_GUIDE.md](./USER_GUIDE.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [ROADMAP.md](./ROADMAP.md) et [ANDROID_APK_GUIDE.md](./ANDROID_APK_GUIDE.md).

````

---

## `USER_GUIDE.md`

````md
# 📖 Guide Utilisateur — Eparnio

Bienvenue dans **Eparnio**, votre application mobile de gestion budgétaire personnelle et partagée. Pensée pour être simple, rapide et sans jargon bancaire, Eparnio repose sur la méthode du **Budget Base Zéro** et la **saisie proactive** — sans jamais avoir besoin de connecter votre compte bancaire.

> 💡 **Comment lire ce guide ?**  
> Si vous débutez, lisez simplement [**Démarrer en 3 minutes**](#2-démarrer-en-3-minutes). Pour le reste, utilisez le sommaire ci-dessous pour trouver immédiatement la réponse à ce que vous cherchez.

---

## 📑 Sommaire

1. [Comprendre la méthode Eparnio (en 1 minute)](#1-comprendre-la-méthode-eparnio-en-1-minute)
2. [Démarrer en 3 minutes](#2-démarrer-en-3-minutes)
3. [Votre routine au quotidien (les 4 onglets d'action)](#3-votre-routine-au-quotidien-les-4-onglets-daction)
4. [Piloter votre budget (l'onglet « Budget »)](#4-piloter-votre-budget-longlet--budget-)
5. [Gérer un Budget Commun (Couple, Colocation, Projets)](#5-gérer-un-budget-commun-couple-colocation-projets)
6. [Outils avancés & Productivité](#6-outils-avancés--productivité)
7. [Confidentialité, Confort & Installation (PWA)](#7-confidentialité-confort--installation-pwa)
8. [FAQ & Dépannage rapide](#8-faq--dépannage-rapide)
9. [Référence complète des Règles de Gestion (Pour aller plus loin)](#9-référence-complète-des-règles-de-gestion-pour-aller-plus-loin)

---

## 1. Comprendre la méthode Eparnio (en 1 minute)

La plupart des applications vous montrent où est parti votre argent *après coup*. Eparnio fait l'inverse : vous donnez un rôle précis à chaque euro gagné **avant** de le dépenser.

```text
Revenus du mois − Dépenses fixes − Enveloppes variables − Épargne = 0 €
```

```mermaid
flowchart LR
  R["💰 Revenus du mois\n(ex. 2 200 €)"] --> F["🏠 Charges fixes\n(ex. 1 100 €)"]
  R --> E["🛍️ Enveloppes variables\n(ex. 700 €)"]
  R --> S["🎯 Épargne\n(ex. 400 €)"]
  F --> Z["✨ Restant à répartir = 0 €\n(Budget Base Zéro équilibré)"]
  E --> Z
  S --> Z
```

### Les 3 indicateurs clés à connaître

| Indicateur | Ce qu'il signifie concrètement | Où le trouver |
| :--- | :--- | :--- |
| **Restant à répartir** | L'argent de vos revenus qui n'a pas encore de mission. Objectif : atteindre **0 €** en le plaçant dans vos enveloppes ou votre épargne. | Bandeau Base Zéro & formulaires d'ajout |
| **Reste à vivre** | Ce qu'il vous reste réellement pour vivre jusqu'à la fin du cycle (après charges fixes, épargne et dépenses déjà saisies). | Onglet **Fixes** & **Budget** |
| **Solde estimé en compte** | Estimation de l'argent actuellement présent sur votre compte en banque (`Revenus perçus ✓ − Charges payées ✓ − Épargne − Dépenses variables`). | Onglets **Fixes** & **Budget > Synthèse** |

---

## 2. Démarrer en 3 minutes

### Étape 1 — Installer Eparnio sur votre téléphone (recommandé)
Eparnio est une **PWA** (application web installable) qui fonctionne comme une application native, même hors-ligne :
* **Sur iPhone (Safari) :** appuyez sur l'icône **Partager** (`⬆️`) en bas de l'écran, puis sur **Sur l'écran d'accueil**.
* **Sur Android (Chrome) :** appuyez sur le menu **`⋮`** en haut à droite, puis sur **Ajouter à l'écran d'accueil** (ou **Installer l'application**).

### Étape 2 — Créer votre compte & choisir votre jour de paie
1. Inscrivez-vous avec votre **prénom**, votre **e-mail** et un **mot de passe**.
2. Conservez précieusement la **clé de récupération** proposée : elle vous permettra de réinitialiser votre mot de passe même sans accès à votre e-mail.
3. Choisissez votre **jour de début de cycle** (`1` à `31`, par exemple le `25` ou le `28`) pour que votre mois budgétaire commence le jour de votre salaire.

### Étape 3 — Configurer votre premier mois à `0 €`
1. **Ajoutez vos revenus** depuis la carte **Revenus du mois** en haut de l'onglet **Budget** (bouton central **`+`**) et cochez **Récurrent** pour vos salaires.
2. **Ajoutez vos charges fixes** dans l'onglet **Fixes** (loyer, factures, abonnements, crédits) en cochant **Récurrent**.
3. **Créez vos enveloppes** dans l'onglet **Enveloppes** (*Courses*, *Carburant*, *Sorties*, *Imprévus*…) et répartissez votre budget jusqu'à ce que **Restant à répartir** affiche **`0 €`**.
4. **Définissez vos objectifs** dans l'onglet **Épargne** (*Matelas de sécurité*, *Vacances*…).

> 💡 **Astuce :** Eparnio démarre en **Mode essentiel** pour rester simple et épuré. Lorsque vous serez à l'aise, vous pourrez activer le **Mode détaillé** depuis le tiroir **Outils & Bilans** (icône **`🎛️`** en haut à droite de l'onglet **Budget**) pour débloquer tous les outils d'analyse avancés.

---

## 3. Votre routine au quotidien (les 4 onglets d'action)

```mermaid
flowchart TD
  Bar["Barre de navigation inférieure"] --> B["📊 Budget\n(Aujourd'hui · Synthèse · Calendrier)"]
  B --> Rev["💰 Revenus du mois\n(accès 1-tap en tête de Budget)"]
  Bar --> Env["🛍️ Enveloppes\n(dépenses variables)"]
  Bar --> Plus["➕ Bouton central (+)"]
  Bar --> Fix["📅 Fixes\n(charges & abonnements)"]
  Bar --> Ep["🎯 Épargne\n(Objectifs · Patrimoine)"]
  Plus -- "Tap court" --> Quick["⚡ Saisie rapide (< 5 s)"]
  Plus -- "Appui long" --> Radial["🎛️ Menu radial\n🎤 Dicter · 📷 Scanner · 🔁 Transférer"]
```

### 3.1. Enregistrer une dépense en moins de 5 secondes (Onglet « Enveloppes »)

Chaque fois que vous faites un achat, saisissez-le dans l'enveloppe correspondante :

1. Appuyez sur le bouton central **`+`** intégré à la barre du bas (accessible depuis tous les onglets, y compris **Budget** et le détail d'une enveloppe) ou touchez directement la tuile pastel d'une enveloppe. Un **appui long** sur ce bouton **`+`** déploie un **menu radial** de 3 raccourcis sous le pouce : **🎤 Dicter**, **📷 Scanner** et **🔁 Transférer**.
2. Sélectionnez l'enveloppe en 1 tap grâce aux **pastilles pastel** (le solde affiché inclut l'éventuel report du mois précédent) et visualisez en direct la **pastille colorée + mini barre de progression** du restant.
3. Saisissez le montant avec le **pavé numérique tactile repliable** (qui se replie automatiquement au focus du libellé et intègre une **mini-calculatrice** `+`, `−`, `×`, `÷`, `=`), puis choisissez la date en 1 tap (`Aujourd'hui`, `Hier`, `📅 Autre`).
4. Ajoutez un libellé et appuyez sur le bouton sticky **`Ajouter · X €`**.

* **Affichage `Grille | Liste compacte` & Tri rapide :** en haut à droite de la liste *Les enveloppes*, basculez à tout moment entre la **Grille pastel** (2 colonnes) et la **Liste compacte** (1 ligne par enveloppe avec barre de progression, `Dépensé / Disponible`, `% consommé` et bouton `Couvrir` si dépassée). Votre choix est mémorisé, et les **4 chips de tri** (`Ordre`, `Restant`, `% utilisé`, `Budget`) fonctionnent dans les 2 modes.

#### ⚡ 4 raccourcis pour aller encore plus vite
* **Favoris 1-Tap & Auto-complétion :** tapez les premières lettres d'une dépense habituelle pour la pré-remplir, ou appuyez sur **`☆ Enregistrer en favori`** pour la retrouver en 1 tap en haut du tiroir.
* **Dictée vocale & langage naturel (`🎤`) :** dictez ou tapez librement *« 42,50 € Carrefour courses hier #promo »*. Tout est analysé **100 % en local** pour pré-remplir montant, libellé, enveloppe, date, tag et payeur.
* **Scan de ticket de caisse (`📷`) & Dictée vocale (`🎤`) :** accessibles en 1 tap dans l'en-tête du champ *Nom* du tiroir d'ajout. Le montant, le marchand, la date et l'enveloppe sont détectés **100 % en local** (aucune image n'est envoyée sur un serveur), avec des propositions de montants alternatifs en 1 tap.
* **Fractionner un ticket (`✂️ Répartir sur plusieurs enveloppes`) :** idéal pour un ticket de supermarché qui mélange *Courses* et *Maison*. Activez l'option, répartissez les parts jusqu'à `0,00 €` restant (avec le bouton **Compléter**), et retrouvez le badge **`✂️ Ticket partagé`** dans l'historique.
* **Dupliquer une dépense aujourd'hui (`📋`) :** dans l'historique d'une enveloppe, touchez (ou glissez vers la gauche) une dépense existante puis appuyez sur **`📋`** pour la recréer en 1 tap à la date du jour (avec annulation possible et compatibilité hors-ligne).
* **Repère « vs mois dernier à la même date » :** en haut du détail d'une enveloppe, une pilule discrète (ex. *« 📉 −18,00 € vs mois dernier à J+11 »*) compare automatiquement votre rythme de dépense au mois précédent à la même date du cycle.
* **Retour rapide en haut de page :** touchez à nouveau l'onglet déjà actif dans la barre de navigation inférieure pour remonter instantanément en haut de la liste.

#### 🚨 Que faire si une enveloppe passe dans le rouge ?
Pas de panique : la méthode Base Zéro est flexible.
* Appuyez sur le bouton **`Combler`** directement sur la tuile de l'enveloppe (ou sur le bandeau **Combler le dépassement** dans son détail).
* Eparnio vous propose de transférer automatiquement le montant exact depuis votre enveloppe *Imprévus* (ou une autre enveloppe excédentaire) pour revenir à l'équilibre sans casser votre budget à `0 €`.

---

### 3.2. Suivre vos Revenus (Carte « Revenus du mois » dans « Budget »)
* **Ajouter un revenu :** appuyez sur **`+`**, saisissez le montant, le nom et cochez **Récurrent** s'il revient chaque mois.
* **Pointer un revenu reçu :** touchez la pastille **`✓`** à droite de la ligne dès que l'argent est arrivé sur votre compte.
* **Visualiser la répartition :** utilisez le switch **`€ | %`** en haut du graphique Donut pour voir la part de chaque source de revenu.

---

### 3.3. Gérer vos Dépenses fixes & Abonnements (Onglet « Fixes »)
Enregistrez ici tout ce qui tombe chaque mois : loyer, énergie, assurances, abonnements, mensualités de crédit.

* **Pointer vos prélèvements :** touchez **`✓`** pour passer une charge de *À venir* à *Payée*.
* **Pointage groupé :** dès que 2 charges ou plus ont une date passée sans être pointées, un bouton **« Pointer X charges échues »** apparaît pour tout valider en 1 tap (avec aperçu du nouveau *Solde estimé en compte* et annulation possible pendant 5 s).
* **Gérer rapidement la liste :** appuyez sur **`⚙️`** pour supprimer ou réorganiser vos charges.
* **Reconduction automatique :** vos revenus et charges marqués **Récurrent** sont propagés automatiquement aux mois suivants. Vous pouvez aussi utiliser **« Reconduire le mois précédent »** pour rattraper en 1 tap d'éventuels oublis.

#### 📺 Vue « Abonnements » & Simulateur de résiliation
1. Lors de la création ou l'édition d'une charge fixe, cochez **« Abonnement (streaming, télécom, sport…) »** (suggéré automatiquement pour Netflix, Spotify, Basic-Fit, Free, Orange, iCloud…).
2. Basculez sur l'onglet **Abonnements (N)** pour voir votre **coût annuel projeté**, l'équivalent mensuel et la part de vos revenus.
3. **Simulateur de résiliation :** touchez un ou plusieurs abonnements pour visualiser instantanément l'économie mensuelle et annuelle réalisée si vous les résiliiez — sans rien supprimer.

---

### 3.4. Faire grandir votre Épargne (Onglet « Épargne »)
* **Créer un objectif :** appuyez sur **`+`** pour définir une cagnotte (*Matelas de sécurité*, *Vacances*, *Apport*…) et son montant cible.
* **Verser ou retirer :** appuyez sur le **`+`** pastel d'une carte pour ajouter un versement, ou enregistrez un retrait en cas de besoin sans fausser vos dépenses du mois.
* **Date d'atteinte estimée & Simulateur :** chaque objectif affiche automatiquement sa date projetée selon votre rythme réel des 3 derniers mois (*« À ton rythme actuel : objectif atteint en mars 2028 »*). Appuyez sur **`Simuler`** pour déplacer le curseur et voir combien de mois vous gagnez en épargnant un peu plus chaque mois.
* **Lier à un compte patrimonial (sans double comptage) :** dans l'édition d'un objectif, choisissez **« Placé sur le compte (optionnel) »** (ex. *Livret A*). Chaque versement ou retrait met alors automatiquement à jour le solde du compte lié, sans jamais compter la somme deux fois dans votre patrimoine.

---

## 4. Piloter votre budget (l'onglet « Budget »)

L'onglet **Budget** est votre tour de contrôle. Il s'organise en sous-vues claires et personnalisables.

### 4.1. Vue « Aujourd'hui » (votre écran d'action rapide)
Idéale pour un coup d'œil de 10 secondes chaque matin :
* Votre **budget disponible du jour** et votre statut Base Zéro.
* **Alerte préventive de trésorerie :** affichée uniquement si nécessaire (risque de découvert sur les 3 prochains mois ou grosse échéance périodique dans les 30 jours), avec un bouton 1-tap **`Voir la courbe →`** vers l'onglet Calendrier.
* Vos **3 enveloppes du quotidien** (personnalisables via le bouton **`Épingler`**).
* Votre **prochaine charge fixe** à échéance sous 5 jours (pointable en 1 tap `✓`).
* Un bouton **`+ Saisir une dépense`** accessible immédiatement.
* **Point du dimanche & Jalons de régularité :** chaque semaine, faites le point en 30 secondes au format **3 Stories swipables** (*1. Cap de la semaine*, *2. Charges des 7 prochains jours* pointables en 1 tap `✓`, *3. Enveloppes à surveiller*) et cumulez vos jalons de régularité sans remise à zéro punitive.

### 4.2. Vue « Synthèse » (bilan du mois)
* **Ruban KPI horizontal & 3 piliers :** un bandeau horizontal en tête affiche vos indicateurs clés en 2 secondes (*Reste à vivre*, *Budget/jour*, *Base Zéro*, + *Sérénité* et *Solde estimé* en Mode détaillé). En Mode détaillé, les cartes sont organisées en **3 piliers** (*Essentiel*, *Santé* avec badge d'alerte, *Tendances*) pour passer d'un thème à l'autre en 1 tap sans scroller.
* **Comparateur libre de 2 mois (`⇄ Comparer 2 mois`) :** accessible depuis le tiroir **Outils & Bilans** (icône **`🎛️`** en haut à droite de l'onglet **Budget**), il compare librement n'importe quels 2 mois (*Mois A* vs *Mois B*, avec bouton d'inversion `⇄` et raccourcis *Mois dernier*, *Il y a 3 mois*, *An dernier*) poste par poste et enveloppe par enveloppe avec les écarts en `€` et `%` et filtres `Toutes | Hausses | Baisses`.
* **Vérifier mon solde (Rapprochement bancaire guidé) :** accessible depuis le tiroir **Outils & Bilans** (`🎛️`), il compare le solde réel affiché par votre banque au *Solde estimé Eparnio*, met en avant les pistes exactes (charges fixes ou revenus non pointés, doublons récents), permet de pointer `✓` en 1 tap, de saisir une dépense oubliée avec le montant de l'écart pré-rempli, ou de mettre à jour directement le solde du compte courant.
* **Prédictions & Calibrage :** accessible depuis le tiroir **Outils & Bilans** (`🎛️`) ou la palette **`⌘K`**, ce module statistique 100 % local (activé dès 2 mois complets d'historique) propose trois vues : **Atterrissage** (projection du reste à vivre fin de mois, enveloppes à risque de dépassement avec date estimée, raccourci **Combler** en 1 tap et alerte discrète *Just-in-Time* dans `Aujourd'hui`), **Calibrage** (plafonds Base Zéro suggérés sur la médiane pondérée et la saisonnalité, applicables en 1 tap directement ou lors de la **Clôture du mois**) et **Revenus & Récurrences** (fourchette *Prudent / Médian / Optimiste* face aux charges fixes + détection des dépenses récurrentes non déclarées).
* **Entrées et sorties d'argent & Budget quotidien :** résumé complet du mois + phrase dynamique *« Il reste X jours avant la fin du mois & Y € à dépenser par jour ! »*.
* **Indice de Sérénité (sur 100) :** score transparent basé sur 5 piliers, avec évolution sur 6 mois et conseils chiffrés pour progresser.
* **Ma Répartition Cible (Fixes / Variables / Épargne) :** comparez votre répartition réelle à votre objectif. Appuyez sur **`Cible`** pour choisir un profil (`Classique 50/30/20`, `Loyer élevé 65/25/10`, `Épargne forte 50/20/30`) ou régler vos propres pourcentages à `100 %`.
* **Dépenses atypiques :** Eparnio repère les montants inhabituels (pic par rapport à vos habitudes ou impact `> 50 %` sur une enveloppe) et vous alerte à la saisie comme dans l'onglet Budget (acquittable en 1 tap via **« C'est normal »**).
* **Compte courant & Réconciliation unifiés :** mettez à jour votre solde bancaire réel depuis la carte *Compte courant* — dès la saisie, Eparnio affiche **en direct** l'écart avec votre suivi théorique (*Solde aligné* ou *Écart détecté*), puis met à jour votre solde (ainsi que votre patrimoine et votre courbe de projection) après confirmation.

### 4.3. Vue « Calendrier » & Trésorerie prévisionnelle
* **Carte de chaleur :** plus une journée concentre de dépenses, plus sa couleur est intense ; des repères signalent les revenus, les échéances à venir et les retards.
* **Filtres & détail du jour :** filtrez par catégorie (**Tout**, **Revenus**, **Fixes**, **Variables**, **Épargne**, **Patrimoine**) ou par membre, revenez au jour actuel via **« Aujourd'hui »**, et touchez n'importe quelle date pour voir ses opérations, pointer (`✓`) ou ouvrir directement la popin de saisie de dépense **pré-remplie sur la date du jour sélectionné**.
* **Courbe de trésorerie (Cycle & Multi-mois `3 / 6 / 12 mois`) :** visualisez votre solde réalisé et projeté jusqu'à la fin du cycle, ou basculez en 1 tap sur **3 mois**, **6 mois** ou **12 mois** pour anticiper vos grosses échéances (assurances annuelles, impôts, fins de crédits) et détecter à l'avance tout **risque de découvert** (date et montant du point bas).
  * **Revenus variables / salaires non récurrents :** si vous ne cochez pas *récurrent* sur votre salaire, Eparnio estime automatiquement votre revenu mensuel à partir de la **moyenne de vos 3 derniers mois** et vous permet de le **Modifier** en 1 tap pour tester un scénario plus prudent (sans modifier votre budget réel).
  * **Simuler un impact (« Et si… ? ») :** dépliez le panneau de simulation sous la courbe `3 / 6 / 12 mois` pour tester un **achat ponctuel**, un **crédit/abonnement mensuel** ou un **revenu mensuel** et superposer en direct la courbe pointillée **« Avec simulation »** (avec verdict immédiat en cas de découvert).

### 4.4. Vue « Patrimoine » (Patrimoine Net — dans l'onglet Épargne)
* Suivez l'ensemble de vos comptes : **Liquidités**, **Placements**, **Immobilier**, **Crypto** et **Crédits**.
* Ajoutez ou retirez des montants en précisant le libellé et la provenance/destination (autre compte, objectif d'épargne ou restant à répartir).
* **Corriger une erreur :** ouvrez l'historique plein écran d'un compte et appuyez sur **`🗑️`** sur une ligne pour recalculer automatiquement le solde.
* **Matelas d'urgence (`Budget > Pilotage`) :** calcule automatiquement combien de mois de charges fixes vous pouvez couvrir grâce à vos *Liquidités* et vos *Objectifs d'épargne* non liés (sans double comptage).

### 4.5. Outils, Mode d'affichage & Personnalisation (`🎛️`)
Appuyez sur le bouton **`🎛️`** (à droite des sous-vues dans l'onglet **Budget**) pour ouvrir le tiroir **Outils & Bilans** et :
* Basculer entre le mode **Essentiel** et le mode **Détaillé**.
* Ouvrir **Personnaliser le tableau de bord** pour masquer ou réordonner vos cartes (`↑` / `↓` ou glisser-déposer), afficher ou masquer le sous-onglet *Calendrier*, ou réinitialiser la disposition par défaut. (*Patrimoine* est toujours accessible dans l'onglet **Épargne**, avec le bouton central `+` pour ajouter un compte.)
* Accéder au **Simulateur « Et si… ? »**, au **Comparateur de mois**, aux **Bilans** (*Point du dimanche*, *Wrapped*) et à la **Clôture du mois**.

---

## 5. Gérer un Budget Commun (Couple, Colocation, Projets)

Eparnio sépare totalement votre **Budget Perso** de vos espaces partagés (*Budget Commun*, *Vacances*, *Travaux*…), en illimité et gratuitement.

```mermaid
flowchart LR
  I["🔗 Invitation\n(Lien ou QR Code 24 h)"] --> R["⚖️ Répartition\n(50/50 ou Prorata)"]
  R --> S["🏷️ Saisie quotidienne\n(pastille membre + payeur)"]
  S --> T["🔄 Synchro temps réel\n(fil d'activité 🔔 & bilan)"]
```

### Changer ou créer un espace
1. Appuyez sur l'icône **Espaces** (calques empilés) en haut à droite de l'en-tête.
2. **Swipez** horizontalement pour changer d'espace, ou créez-en un nouveau depuis les options (**`•••`**).

### Inviter un partenaire
1. Ouvrez le sélecteur d'**Espaces** (calques empilés en haut à droite) puis appuyez sur l'icône **Partager** sur la carte de l'espace.
2. Choisissez **Envoyer par SMS**, **Scanner le QR Code** ou **Copier l'URL d'invitation**.
3. Les transactions et le budget se synchronisent alors **en temps réel** entre tous les membres.

### Répartir équitablement & suivre qui a payé
* **Calculateur 50/50 & Prorata :** accessible dans les options de l'espace (`•••`), il calcule automatiquement l'apport idéal de chaque membre (partage égalitaire ou proportionnel aux revenus).
* **Suivi « Payé par » :** chaque dépense ou apport porte la pastille colorée du membre concerné. L'onglet **Budget** affiche le bilan comparatif (*qui doit à qui*).
* **Fil d'activité (`🔔`) :** en budget partagé, la cloche en haut à droite affiche le prénom réel de chaque membre pour les dépenses, enveloppes, pointages `✓`, rééquilibrages et versements d'épargne (historique 90 jours), avec **filtres 1-tap** (`Tout`, `Dépenses`, `Enveloppes`, `Épargne`) et **repli automatique** des activités plus anciennes au-delà de 10 entrées.

---

## 6. Outils avancés & Productivité

Ces outils sont disponibles selon vos besoins (notamment via le tiroir **Outils & Bilans** `🎛️` dans l'onglet **Budget**, ou dans *Paramètres de l'espace → `•••`*) :

* **Palette de Recherche & Actions Rapides (`🔍` ou `⌘K` / `Ctrl+K`) :** depuis la loupe en haut à droite (ou `⌘K` / `Ctrl+K` sur ordinateur), accédez dès l'ouverture à vos **6 raccourcis d'actions rapides** (*Ajouter une dépense*, *Ajouter un revenu*, *Ajouter une enveloppe*, *Simulateur What-If*, *Export PDF*, *Clôturer le mois*…) ainsi qu'au **hub d'exploration 1-tap** (*Ce mois-ci*, `> 50 €`, `> 100 €`, *3 derniers mois*, *Par membre* en budget commun et recherches récentes). Pendant la saisie, les **21 actions & outils contextuels** (création, exports PDF/CSV/JSON, mode discret, changement d'espace, calculateur 50/50, calendrier, patrimoine…) sont filtrés instantanément au-dessus des résultats de transactions, avec navigation clavier (`↑`/`↓`/`Entrée`/`Échap`). Ouvrez le bouton **Filtres (`SlidersHorizontal`)** à droite du champ pour combiner dates, plage de montants (`Min € / Max €`) et `#tag`, retirez chaque filtre actif en 1 tap via sa pilule `×`, **triez les résultats** (*Plus récent*, *Montant ↓*, *Montant ↑*), repérez le terme recherché grâce au **surlignage** et consultez le **sous-total instantané**.
* **Remboursements & Dépenses avancées :** lors de la saisie d'une dépense (frais pro, restaurant entre amis, mutuelle), ouvrez **Options avancées** (les champs restent masqués par défaut pour préserver la saisie rapide) et cochez **« Remboursement attendu »** en précisant le montant attendu et de qui. L'enveloppe consomme d'abord 100 % de la somme avancée (reste à vivre prudent), puis dès que vous appuyez sur **« Reçu »** dans la carte **Remboursements en attente** (configurable dans le paramétrage du tableau de bord et compatible **mode discret**), l'enveloppe d'origine et le reste à vivre sont automatiquement recrédités — sans fausser vos revenus.

```mermaid
flowchart LR
  A["💳 Avance de frais\n(ex. 60 € dans Restos)"] --> B["📉 Enveloppe débitée à 100 %\n(Reste à vivre prudent)"]
  B --> C["⏳ Badge En attente\n(suivi du montant attendu)"]
  C -- "Tap sur Reçu" --> D["✅ Enveloppe recréditée\n(sans gonfler vos revenus)"]
```
* **Clôture de fin de mois (`Budget`) :** en fin de cycle, parcourez votre bilan en **4 Stories guidées** (*1. Ce qui a bien marché*, *2. Enveloppe à ajuster*, *3. Décision sur le surplus*, *4. Prêt pour le mois suivant*) — ou basculez en 1 tap vers le *Mode détaillé* pour régler chaque enveloppe ligne par ligne. Une fois clôturé, le mois passe automatiquement en **lecture seule** (bandeau `🔒 Mois clôturé` et bouton `+` masqué) pour protéger votre historique ; vous pouvez le déverrouiller à tout moment en 1 tap via le bouton **« Rouvrir »**.
* **Import manuel de relevé CSV / OFX (`Budget`) :** appuyez sur **« Importer un relevé CSV »** pour trier vos opérations **100 % localement dans votre navigateur** (zéro connexion bancaire), avec détection des doublons et affectation rapide aux enveloppes.
* **Règles d'auto-catégorisation (`Paramètres de l'espace → Général`) :** créez des règles simples (ex. *SI contient "CARREFOUR" → Enveloppe Courses + `#alimentation`*) ou des exclusions automatiques pour vos imports CSV, et testez-les en direct.
* **Scénarios de budget (`Paramètres de l'espace → Général`) :** enregistrez des modèles (*Mois Normal*, *Mois Serré*, *Vacances*) à partir de votre mois actuel et appliquez-les en 1 tap avec aperçu Avant/Après.
* **Pilotage & Comparaison (`Budget > Pilotage`) :**
  * **Comparaison par enveloppe :** comparez vos dépenses du mois face à votre **moyenne sur 3 mois** ou au **mois précédent**.
  * **Recalibrage intelligent :** Eparnio repère les plafonds d'enveloppes décalés par rapport à vos 3 derniers mois et vous propose de les ajuster en **1 tap** (*Appliquer*).
  * **Âge de l'Argent :** dans la carte *Santé de l'épargne*, suivez depuis combien de jours l'argent que vous dépensez aujourd'hui est arrivé sur votre compte (objectif : **30 jours**).
* **Simulateur « Et si… ? » (`Budget`) :** testez l'impact d'un achat ponctuel, mensuel ou en `Nx` sur votre budget avant de vous décider.
* **Eparnio Wrapped (`Budget`) :** revivez votre année financière en 5 slides synthétiques.
* **Exports & Sauvegardes (`Outils & Bilans 🎛️` & `Paramètres de l'espace → Données`) :**
  * **Bilan PDF mensuel & annuel** *(accès direct dans `Outils & Bilans`)* : rapports complets générés localement dans votre langue active (`Français` ou `English`) — revenus, charges fixes, enveloppes (avec report), versements d'épargne, remboursements/tags/payeur, patrimoine, et pour l'annuel : année civile, graphique d'évolution, moyenne mensuelle, top enveloppes/tags, abonnements annualisés et bilan par membre.
  * **Export CSV (Excel)** *(accès direct dans `Outils & Bilans`)* : inclut désormais `Remboursé (EUR)`, `Coût net (EUR)`, `Statut remboursement`, `Tags` et `Abonnement`.
  * **Sauvegarde / Restauration JSON v2** *(dans `Paramètres de l'espace → Données`)* : sauvegarde intégrale incluant également les règles d'auto-catégorisation (`payeeRules`) et les modèles/scénarios de budget (`templates`).
* **Automatisation Apple Pay, Raccourcis iOS & Partage SMS Android (`Paramètres de l'espace → Général → Apple Pay & Raccourcis`) :** copiez votre lien `/quick-add?amount=&label=` et suivez le guide en 4 étapes pour ouvrir Eparnio déjà pré-rempli après chaque paiement Apple Pay, ou partagez un SMS bancaire vers Eparnio sur Android.

---

## 7. Confidentialité, Confort & Installation (PWA)

* **Mode Discret (`Mon profil` ou `Alt + H`) :** activez-le depuis le switch rapide en haut de votre **Profil** (tap sur votre avatar) ou via `Alt + H` sur ordinateur pour flouter instantanément tous les montants, jauges et graphiques. Lorsqu'il est actif, un badge violet **`👁️‍🗨️`** apparaît en haut à droite pour le désactiver en 1 tap.
* **Annulation rapide (*Undo* 5 secondes) :** après une suppression ou un pointage (`✓`), un bandeau en bas d'écran vous permet d'**Annuler en 1 tap** pendant 5 secondes.
* **Mode Hors-Ligne complet & Gestion des conflits :** consultez votre budget et saisissez vos dépenses même sans réseau (avion, métro) ; tout se synchronise automatiquement dès le retour de la connexion. En cas d'action en attente ou de conflit (ex. période clôturée entre-temps), touchez le bandeau hors-ligne pour ouvrir le **tiroir de file de synchronisation** et choisir en 1 tap de **Réessayer** ou **Supprimer** chaque opération.
* **Pull-to-Refresh tactile & Badges discrets `BottomNav` :** tirez l'écran vers le bas en haut d'une liste pour actualiser instantanément vos données (avec léger retour haptique, idéal en budget partagé). De fines pastilles sur la barre de navigation vous alertent discrètement dès qu'une enveloppe est dépassée (pastille rouge) ou proche du plafond, ou qu'une charge fixe non payée arrive à échéance dans les 48 h (pastille ambre).
* **Feedback haptique :** de légères vibrations sur mobile confirment vos actions (boutons, bouton central `+` et son menu radial, pavé numérique, pointages `✓` et fermeture de tiroirs) avec une intensité adaptée.
* **Navigation rapide & Gestes tactiles natifs (Swipe) :** glissez une ligne de revenu ou de dépense fixe **vers la droite** pour la pointer `✓` en un geste, glissez **à gauche ou à droite** sur la pilule du mois (`< Mois Année >`) pour changer de période au pouce, ou **touchez le nom du mois** (`⌄`) pour ouvrir le sélecteur rapide mois/année et revenir au mois actuel en 1 tap.
* **Tiroirs & popins au ressenti natif :** chaque fenêtre modale s'ouvre en glissant du bas vers le haut et se replie en douceur du haut vers le bas à la fermeture (par bouton `✕`, clic à l'extérieur, touche `Échap` ou glissement vers le bas), avec pied de validation collant accessible même lorsque le clavier mobile est ouvert.
* **Langue & Thème (`Mon profil`, avatar en haut à gauche) :**
  * Basculez entre **Français** et **English** en 1 tap (interface, dates, montants, dictée vocale, PDF et e-mails s'adaptent instantanément).
  * Choisissez le thème **Clair** ou **Sombre** et votre **onglet d'ouverture par défaut**.
* **Alertes Web Push intelligentes (`Mon profil → Alertes`) :** définissez votre seuil d'alerte d'enveloppe (**75 %**, **80 %** ou **90 %**), activez le rappel des charges fixes à J-2 et le rappel du **Point du dimanche**.
* **Sécurité & RGPD (`Mon profil → Sécurité`) :**
  * Activez la **connexion biométrique** (Face ID / Empreinte digitale) pour vous connecter en 1 tap.
  * **Supprimer mon compte :** suppression définitive de votre compte et de vos budgets personnels après confirmation par mot de passe et saisie de `SUPPRIMER` (les budgets partagés avec d'autres membres leur sont automatiquement transférés).

---

## 8. FAQ & Dépannage rapide

**Dois-je connecter mon compte bancaire à Eparnio ?**  
Non, jamais. Eparnio fonctionne par saisie manuelle rapide (avec dictée vocale, scan de ticket local et import CSV local). Vos identifiants bancaires restent 100 % privés.

**Je viens de supprimer une dépense ou de pointer une charge par erreur, comment revenir en arrière ?**  
Appuyez immédiatement sur **Annuler** dans le bandeau qui s'affiche en bas de l'écran pendant 5 secondes.

**Mon enveloppe « Courses » est dans le rouge, est-ce grave ?**  
Non ! Touchez le bouton **`Combler`** sur l'enveloppe pour transférer la différence depuis *Imprévus* ou une autre enveloppe. Votre budget Base Zéro reste équilibré à `0 €`.

**Pourquoi mon « Solde estimé en compte » est différent de mon « Reste à vivre » ?**  
Le **Reste à vivre** anticipe déjà toutes vos charges fixes du mois (même celles pas encore prélevées). Le **Solde estimé en compte** ne déduit que ce qui est déjà pointé **`✓`** — il reflète donc ce que vous voyez sur votre application bancaire aujourd'hui.

**Mes charges fixes du mois dernier n'apparaissent pas sur le nouveau mois, que faire ?**  
Vérifiez que la case **Récurrent** est bien cochée sur vos charges fixes. Vous pouvez aussi appuyer sur **« Reconduire le mois précédent »** dans l'onglet **Fixes** pour les importer en 1 tap.

**Je suis dans les transports et je ne veux pas qu'on voie mes montants.**  
Touchez votre **avatar** en haut à gauche et activez le switch **Mode discret** (ou appuyez sur `Alt + H` sur ordinateur) pour flouter instantanément tous les chiffres et graphiques. Un badge violet **`👁️‍🗨️`** s'affiche alors en haut à droite pour le désactiver en 1 tap.

---

### Dashboard Budget unifié & Premier Lancement
* **Démarrage en 1 tap :** à la fin de l'assistant de bienvenue, vous pouvez **créer directement votre premier mois avec les montants simulés** (revenu, charges fixes, enveloppes et épargne déjà équilibrés à `0 €`) ou partir d'un budget vide avec des suggestions 1-tap (`Courses`, `Loyer`, etc.).
* **Surface calme + Drill-down au tap :** `Budget → Synthèse` affiche par défaut les 3 cartes clés (*Entrées et sorties*, *Budget quotidien*, *Équilibre Base Zéro*) ainsi que la pastille **Sérénité** dans le ruban KPI. Touchez **Répartition ›** sur *Entrées et sorties* (50/30/20 + tendances), **Projection ›** sur *Budget quotidien* (Burn Rate) ou la pastille **Sérénité** pour ouvrir le détail en 1 tap. Les cartes d'action (*Remboursements en attente*, *Enveloppes sous tension*, *Recalibrage*) apparaissent automatiquement uniquement lorsqu'il y a matière à agir, et les analyses de fond vivent dans la section repliable **Analyses & Tendances ⌄**.
* **Personnaliser & Outils & Bilans :** en haut à droite de l'onglet `Budget` (à droite des sous-vues), appuyez sur le bouton unique **`🎛️`** pour ouvrir le tiroir **Outils & Bilans** : il regroupe **Personnaliser le tableau de bord**, le *Simulateur « Et si… ? »*, le *Comparateur de mois*, le *Rapprochement bancaire*, les *Prédictions & Calibrage*, les *Bilans (hebdomadaire avec badge `Nouveau`, Wrapped avec badge `Annuel` en déc./janv.)*, la *Clôture du mois* (avec badge `Recommandé` à J-5 et pastille discrète sur le bouton **`🎛️`**) ainsi que la section dédiée **Exporter & Rapports** (*Bilan PDF du mois*, *Bilan PDF annuel*, *Export CSV*) — la sauvegarde complète JSON et les imports CSV/OFX restent dans *Paramètres de l'espace → Données*.
* **Résilience par module :** si un graphique ou un widget rencontre une erreur ponctuelle, un encart local avec bouton **« Réessayer »** l'isole sans bloquer le reste de votre budget ni la saisie d'une dépense.
* **Cockpit « Aujourd'hui » ultra-épuré :** affiche uniquement l'essentiel du quotidien en 3 blocs — *Reste du jour* (avec bouton `+ Ajouter une dépense` intégré), *Favoris 1-tap & Top 3 enveloppes* et *Prochaine échéance fixe* (plus une alerte préventive uniquement en cas de risque de découvert ou de grosse échéance à moins de 30 jours).
* **Saisie rapide allégée (`+`) & Revenus 1-tap :**
  * La fenêtre **Ajouter une dépense** affiche par défaut uniquement le *Montant*, les *Enveloppes en chips horizontaux*, le *Libellé* (avec les 2 icônes compactes **📷 OCR** et **🎤 Dictée vocale** dans son en-tête) et le bouton *Ajouter*. Les outils avancés (Date, Remboursement, Split, Favoris, Notes & Tags) restent repliés dans *Options avancées*.
  * **Jauge Enveloppes avec report (`Rollover`) :** lorsque vos enveloppes disposent d'un report positif du mois précédent, la jauge globale prend en compte le budget disponible total (*alloué + reporté*) et affiche un micro-badge **`+ X € reportés`**.
  * La fenêtre **Ajouter un revenu** propose des suggestions 1-tap (*Salaire*, *Prime*, *Aides / CAF*, *Freelance*, *Remboursement*, *Loyer perçu*), un sélecteur rapide *Mensuel / Ponctuel* et un bloc repliable *Plus d'options* (Date, fréquence, membre).
  * **Saisie directe sur une enveloppe (1-Tap ou appui long) :** sur l'onglet `Enveloppes`, appuyez sur le petit **`+`** dans le coin d'une tuile (ou faites un **appui long** sur la tuile) pour saisir immédiatement une dépense dans cette enveloppe sans ouvrir son détail.
  * **Tri à la demande sur l'onglet Enveloppes :** dès que vous avez au moins **4 enveloppes**, un bouton discret **`Trier`** apparaît dans l'en-tête *Les enveloppes* pour déplier les options de tri (`Ordre`, `Restant`, `% utilisé`, `Budget`) sans encombrer l'écran au quotidien.
  * **En-tête allégé & Mode discret :** le **Mode discret** (floutage des montants à l'écran) s'active depuis le switch rapide en haut de votre **Profil** (tap sur votre avatar). Lorsqu'il est actif, un badge violet **`👁️‍🗨️`** apparaît dans l'en-tête pour le désactiver en 1 tap. Un seul bandeau d'information système s'affiche à la fois en haut d'écran (hors-ligne, mois clôturé, premiers pas ou installation) pour garder vos chiffres toujours visibles.
  * **Retour haptique généralisé :** les boutons d'action, le bouton central `+` (appui court & menu radial sur appui long) et la fermeture des tiroirs déclenchent un léger retour tactile (vibration subtile adaptée au type d'action : navigation, validation ou suppression) sur les appareils compatibles.
  * **Onglet « Budget » épuré & tiroir Outils :** la personnalisation du tableau de bord et les outils avancés sont regroupés dans le tiroir **Outils & Bilans** (icône **`🎛️`** à droite des sous-vues), libérant davantage d'espace en haut d'écran pour vos chiffres clés.
  * **Icône d'espace budgétaire clarifiée :** en haut à droite de l'en-tête, le bouton de changement d'espace budgétaire (Budget Perso / Budget Commun) utilise désormais une icône de **calques empilés**, bien distincte de l'icône carte bancaire de l'onglet « Fixes ».
  * **Sélecteur rapide de mois et d'année :** touchez directement le nom du mois dans la barre de période (ex. `Décembre 2025 ⌄`) pour ouvrir une grille des 12 mois, changer d'année en un tap ou revenir immédiatement au mois en cours grâce au bouton **« Revenir au mois actuel »**.
  * **Paramètres de l'espace repensés (`•••`) :** un bandeau d'identité résume l'espace actif (type, membres, cycle) en haut de la popin ; le jour de début de cycle propose des raccourcis rapides (`1er`, `25`, `27`, `28`) avec aperçu dynamique, la suppression est isolée dans une **Zone de danger**, le **Calculateur 50/50 & Prorata** est regroupé dans l'onglet **Membres (N)** et l'onglet **Données** sépare clairement *Rapports & Exports* et *Sauvegarde & Restauration*.
  * **Tiroir « Profil » réorganisé en 3 onglets :** touchez votre avatar pour retrouver un bandeau d'identité (prénom, e-mail, version) suivi de 3 onglets clairs — **Profil** (mode discret, avatar, prénom, déconnexion), **Préférences** (thème, langue `FR`/`EN`, onglet par défaut, notifications et rappels) et **Sécurité** (mot de passe, clé de récupération, Face ID / Empreinte et *Zone de danger*).
  * **Micro-interactions & accessibilité :** les montants clés (*Reste à dépenser*, *Reste dans les enveloppes*, *Restant à répartir*) s'animent en douceur à chaque mise à jour, une micro-célébration discrète souligne l'atteinte de **`0 €`** (Budget Base Zéro) ou d'un objectif d'épargne complété, et l'interface respecte `prefers-reduced-motion`, le contraste renforcé de la barre de navigation et les cibles tactiles `44×44 px` en haut d'écran.
  * **Écran de démarrage & astuces :** si le serveur met quelques secondes à se réveiller, l'écran de chargement affiche le logo Eparnio (enveloppe + coche verte), un message de statut progressif et une carte d'astuces (« Le saviez-vous ? », 30 conseils en FR/EN) cliquable pour découvrir les fonctionnalités pendant l'attente.
  * **Astuces contextuelles « Just-in-Time » :** Eparnio affiche discrètement un conseil d'une ligne la première fois que tu rencontres une situation clé (1re enveloppe dépassée → bouton *Combler*, revenu non réparti → *Répartir*, calculatrice `12+8`, remboursement attendu, ticket fractionné, pointage `✓`, fin de mois). Un seul conseil s'affiche à la fois, disparaît définitivement une fois fermé ou utilisé, et peut être réinitialisé à tout moment via **Mon profil → Réafficher les astuces**.

---

## 9. Référence complète des Règles de Gestion (Pour aller plus loin)

Cette section détaille de façon exhaustive les règles de calcul, comportements automatiques et garde-fous appliqués par **Eparnio**.

### 9.1. Formules financières & Moteur Budget Base Zéro

Tous les montants sont arrondis au centime près (`2` décimales) afin d'éviter toute dérive d'arrondi flottant.

| Indicateur | Formule exacte | Règle métier |
| :--- | :--- | :--- |
| **Restant à répartir** *(Base Zéro)* | `Revenus prévus − Dépenses fixes prévues − Plafonds des enveloppes − Épargne prévue` | Objectif : **`0,00 €`**. Un montant positif signifie que des euros n'ont pas encore de mission ; un montant négatif indique un budget sur-alloué. |
| **Reste à vivre** *(Reste à dépenser)* | `Revenus prévus − Dépenses fixes prévues − Épargne prévue − Dépenses variables nettes saisies` | Déduit dès le début du cycle les charges fixes et l'épargne pour protéger contre le découvert. |
| **Reste dans les enveloppes** | `Somme(Plafond alloué + Rollover) − Somme(Dépenses variables nettes)` | Mesure ce qu'il reste à dépenser spécifiquement dans les enveloppes du quotidien. |
| **Solde estimé en compte** | `Revenus pointés (✓) − Charges fixes pointées (✓) − Épargne du mois − Dépenses variables nettes` | Reflète au plus près le solde réel visible sur votre compte bancaire à l'instant T. |
| **Budget quotidien** | `Reste à vivre / Nombre de jours restants dans le cycle` | Recalculé chaque jour selon la date de fin de période (`budgetStartDay`). |
| **Répartition `%`** | `Fixe = Fixes / Revenus` · `Variable = Variables / Revenus` · `Épargne = Épargne / Revenus` | Comparée à la cible configurée sur le budget (`50/30/20`, `65/25/10`, `50/20/30` ou personnalisée à `100 %`). |

* **Projection de fin de mois (*Burn Rate*) :** estime le rythme moyen de dépense journalier depuis le début du cycle (`Dépenses variables / Jours écoulés`) pour projeter l'atterrissage de fin de mois et détecter une éventuelle date de passage en négatif.
* **Indice de Sérénité (0 à 100) :** agrège `5` piliers notés sur `20` points chacun (équilibre Base Zéro, tenue des enveloppes, taux d'épargne, matelas de sécurité, régularité de saisie) avec suivi du delta mensuel.
* **Âge de l'Argent :** estime depuis combien de jours l'argent dépensé aujourd'hui a été perçu sur votre compte (objectif pédagogique : **30 jours**).

---

### 9.2. Cycles budgétaires, Reconduction, Rollover & Clôture

* **Cycle personnalisé (`budgetStartDay`) :** configurable du `1` au `31` par espace budgétaire. Si un mois comporte moins de jours que `budgetStartDay` (ex. `31` en février), la date de début est automatiquement bornée au dernier jour valide du mois.
* **Reconduction automatique au changement de mois :** lorsqu'une nouvelle période est ouverte :
  * Les **revenus** et **dépenses fixes** marqués `Récurrent` (`isRecurring: true`) sont dupliqués avec leur montant prévu et `isPaid` remis à `false` (les abonnements `isSubscription: true` conservent leur marquage et leur fréquence).
  * Les **enveloppes variables** sont reconduites avec leur nom, icône, couleur et plafond, avec `spentOrPaidAmount` remis à `0,00 €`.
* **Report d'enveloppe (*Rollover*) :**
  * **Désactivé :** chaque mois repart strictement à `0 €` de report.
  * **Positif uniquement :** un surplus en fin de mois (`alloué − dépensé > 0`) s'ajoute au budget disponible du mois suivant (`+ X € reportés`). Un dépassement n'est pas reporté.
  * **Positif et négatif :** un surplus augmente le mois suivant et un dépassement le réduit.
  * **Propagation rétroactive :** modifier une dépense sur un mois précédent recalcule automatiquement le report chaîné sur les périodes suivantes.
* **Clôture de période :**
  * Une période clôturée (`closedAt` défini) passe en **lecture seule** (toute tentative de création/modification/suppression renvoie une erreur de verrouillage `423`).
  * La réouverture en 1 tap lève immédiatement le verrou sans perte de données.

---

### 9.3. Transactions, Remboursements & Tickets partagés

* **Dépenses avancées & Remboursements :**
  * Une dépense peut être marquée **« Remboursement attendu »** dans *Options avancées* (masqué par défaut pour préserver la saisie rapide) avec un statut `expected`, un montant attendu (par défaut 100 % de la dépense) et un émetteur optionnel (*Mutuelle*, *Alex*, *Frais pro*…).
  * **Règle comptable :** avant réception du remboursement, l'enveloppe consomme **100 % du montant avancé** afin que le *Reste à vivre* reste prudent.
  * **À l'encaissement** (partiel ou total via `✓ Reçu`) :
    ```text
    Coût net de la transaction = max(0, Montant initial − Montant remboursé)
    ```
  * Si `reimbursedAmount < reimbursementExpectedAmount`, le statut passe à `partial` ; dès que `reimbursedAmount >= reimbursementExpectedAmount`, il passe à `reimbursed`.
  * Le montant remboursé **recrédite directement l'enveloppe d'origine et le Reste à vivre**, sans jamais créer de faux revenu ni fausser les statistiques de dépenses.
  * Le suivi dans `Budget → Synthèse` (`Remboursements en attente`, configurable dans le paramétrage du dashboard) agrège les remboursements attendus **tous mois confondus**.
* **Tickets fractionnés (*Split*) :** un ticket réparti sur plusieurs enveloppes crée des transactions liées par un même `splitGroupId` dont la somme est égale au total du ticket. Lors de la suppression, vous pouvez supprimer une seule part ou l'ensemble du groupe.
* **Règles d'auto-catégorisation (*Payee Rules*) :** évaluées dans l'ordre défini lors de la saisie ou de l'import CSV ; la première règle correspondante applique l'enveloppe, le renommage, les `#tags` ou l'exclusion CSV.
* **Rééquilibrage d'enveloppe (`Combler`) :** transfère un montant exact d'une ou plusieurs enveloppes excédentaires vers une enveloppe dépassée à **delta net nul** (le *Restant à répartir* reste inchangé à `0 €`).

---

### 9.4. Épargne, Objectifs & Patrimoine Net

* **Calcul de l'épargne cumulée d'un objectif :**
  ```text
  Total épargné (currentAmount) = max(0, Montant initial + Somme des versements mensuels − Somme des retraits)
  ```
* **Projection de date d'atteinte :** calculée à partir de la moyenne réelle des versements effectués sur les **3 derniers mois** ; le simulateur permet de tester un versement mensuel supérieur ou inférieur sans modifier le budget.
* **Liaison Objectif ↔ Compte patrimonial (zéro double comptage) :** lorsqu'un objectif d'épargne est lié à un compte patrimonial (ex. *Livret A*), chaque versement ou retrait ajuste automatiquement le solde du compte lié, et les liquidités ne sont comptées qu'une seule fois dans le **Patrimoine Net** et le **Matelas de sécurité**.
* **Patrimoine Net :** `Somme des actifs (liquidités, placements, immobilier, crypto, autres) − Somme des passifs (crédits, dettes)`.

---

### 9.5. Budget Commun, Rôles & Partage

* **Isolation stricte :** chaque espace budgétaire (*Budget Perso*, *Budget Commun*, *Vacances*…) possède ses propres périodes, enveloppes, transactions, objectifs et règles.
* **Rôles & Permissions :**

| Rôle | Lecture | Saisie / Modification | Gestion des membres & Invitations | Suppression de l'espace |
| :--- | :---: | :---: | :---: | :---: |
| **Propriétaire (`owner`)** | ✅ | ✅ | ✅ | ✅ |
| **Éditeur (`editor`)** | ✅ | ✅ | ❌ | ❌ |
| **Lecteur (`viewer`)** | ✅ | ❌ | ❌ | ❌ |

* **Calculateur d'apport :**
  * **50 / 50 :** chaque membre contribue à parts égales au total des dépenses communes.
  * **Prorata des revenus :** la quote-part de chaque membre est proportionnelle à son revenu net saisi (`Revenu membre / Somme des revenus`).
  * **Libre (`custom`) :** montants définis manuellement.
* **Invitations :** les liens et QR codes d'invitation expirent automatiquement après **24 heures** (HTTP `410` au-delà) et peuvent être régénérés à tout moment.
* **Suppression de compte RGPD :** supprime définitivement le compte et les budgets personnels ; les budgets partagés contenant d'autres membres leur sont automatiquement transférés (un autre membre devient `owner`).

---

### 9.6. Alertes, Badges, Mode Hors-Ligne & Confidentialité

* **Pastilles intelligentes sur la `BottomNav` (0 appel réseau) :**
  * Onglet **Enveloppes** : pastille **rouge** si au moins une enveloppe variable est dépassée (`dépensé > alloué`), sinon pastille **ambre** si au moins une enveloppe atteint **`≥ 85 %`** de son plafond.
  * Onglet **Fixes** : pastille **ambre** si au moins une charge fixe non payée (`isPaid: false`) a une date d'échéance dans les **prochaines 48 heures** (ou déjà dépassée).
* **Détection d'anomalies :** compare chaque dépense à l'historique médian de son enveloppe pour signaler préventivement un montant inhabituellement élevé (alerte ignorable par transaction).
* **Mode Hors-Ligne PWA (Lecture & Écriture) :**
  * **Lecture à froid :** le cache React Query est persisté dans IndexedDB (TTL **7 jours**) et purgé automatiquement à la déconnexion.
  * **File d'écriture résiliente :** chaque mutation hors-ligne est isolée par `userId`, envoyée avec un verrou anti-doublon et un en-tête `X-Idempotency-Key` sur les créations (`POST`).
  * **Gestion des conflits :** une erreur réseau ou `5xx` met en pause la file pour reprise ultérieure ; une erreur métier définitive (`400`, `403`, `404`, `409`, `423` période clôturée) passe l'action en statut `conflict`/`failed` **sans bloquer les actions suivantes**, et peut être réessayée ou supprimée depuis le tiroir **File de synchronisation**.
* **Mode Discret (`privacy-mode`) :** floute instantanément tous les montants (listes, jauges, graphiques, remboursements attendus) sans décalage de mise en page (`CLS = 0`), tout en laissant les champs de saisie lisibles pendant l'édition.

---

## 10. Nouveautés récentes (Étapes 185 à 187)

* **Paliers d’épargne visuels (Étape 185) :** chaque objectif d’épargne / *sinking fund* affiche une **barre segmentée en 4 paliers (`25 % · 50 % · 75 % · 100 %`)** accompagnée d’un repère *« Prochain palier : X % · encore Y € »* (`tabular-nums`, compatible Mode Discret).
* **Catégorisation intelligente locale (Étape 186) :** en complément des *Payee Rules*, Eparnio normalise les libellés (accents, dates, chiffres, `*`, `'`) et propose automatiquement une enveloppe (`Sparkles`) selon la cascade **`Payee Rules` → Historique personnel (vote pondéré par fréquence) → Nom d’enveloppe exact → Dictionnaire FR/EN** (utilisée dans la saisie rapide et en fallback lors de l’import CSV/OFX). Un choix manuel verrouille toujours l’enveloppe sélectionnée.
* **Simulateur « Et si… ? » & Comparateur de 2 mois :**
  * Le simulateur **« Et si… ? »** intègre des raccourcis (`+50 € / +100 € / +300 €`), un stepper personnalisé `Nx` (`2x` à `60x`), une **barre d’absorption** du *Reste à vivre*, les badges `% des revenus` / `Soit X €/an`, l’aperçu d’impact sur l’enveloppe ciblée et la validation obligatoire du libellé.
  * Le générateur **`whatIfScenarios.ts`** (Étape 187) prépare des scénarios annuels en 1 tap à partir des prédictions (`−15 %` de revenus, hausse saisonnière, épargne renforcée).
  * Le **Comparateur de 2 mois** affiche désormais des pastilles d’écart colorées, des **mini-barres proportionnelles** comparant Mois A et Mois B pour chaque enveloppe et une micro-légende dédiée.

````

---

## `docker-compose.yml`

```yaml
services:
  mongodb:
    image: mongo:7
    container_name: eparnio-mongodb
    restart: unless-stopped
    ports:
      - "127.0.0.1:27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:

```

---

## `docs/roadmap-archive/ROADMAP_ETAPES_1_164.md`

````md
# Roadmap de Développement — Eparnio

> Suivi séquentiel du projet **Eparnio** (développement piloté par l'IA).
> Chaque étape doit être validée techniquement (`npm run typecheck` + `npm run test:coverage` pour garantir aucune régression et vérifier la couverture de code) avant de passer à la suivante.

---

## Étape 1 : Initialisation du Socle Technique (Infrastructure, Backend, Frontend & Tests)
- [x] Créer `docker-compose.yml` pour lancer **MongoDB** en local (`mongodb://localhost:27017/eparnio`), `.gitignore`, `README.md` (guide d'installation et commandes `docker-compose up -d`, `npm run dev`, `npm test`, `npm run test:coverage`) et le `package.json` racine avec `concurrently` exposant **`npm run dev`** (lancement simultané frontend + backend), `npm test`, `npm run test:coverage`, `npm run typecheck` et `npm run build`.
- [x] Initialiser `backend/` : `package.json`, `tsconfig.json`, `vitest.config.ts` (avec `@vitest/coverage-v8`), `.env.example`, connexion Mongoose (`src/config/db.ts`), serveur Express (`src/app.ts`, `src/server.ts`), middlewares de base (`error.middleware.ts`, `validate.middleware.ts`) et route de santé `GET /api/health`.
- [x] Initialiser `frontend/` : Vite + React + TypeScript + Tailwind CSS, configuration Vitest + React Testing Library + `jsdom` + `@vitest/coverage-v8`, proxy `/api` vers `http://localhost:4000`, `vite-plugin-pwa` et manifeste PWA **Eparnio**.
- [x] Créer les briques UI de base (`Card`, `Button`, `RingGauge`, `ProgressBar`, `BottomSheet`, `Badge`, `PillarInfoPopover` pour le clic sur `ⓘ`) et le layout `MobileShell` + `TopHeader` (avatar violet + « Bonjour Prénom » + bouton portefeuille) + `PeriodSelector` (`< Mois Année >`) + `BottomNav` (5 onglets : *Revenus*, *Dépenses*, *Enveloppes*, *Epargne*, *Budget*) + FAB bleu `(+)` en bas à droite.
- [x] **Tests & Couverture :** Écrire les premiers tests (Supertest `GET /api/health` + validation/erreurs côté backend ; tests de rendu des briques UI `RingGauge`, `MobileShell`, `BottomNav` côté frontend) et vérifier `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 2 : Authentification JWT, Multi-Budgets & Onboarding « Budget Base Zéro »
- [x] **Backend :** Modèles `User.model.ts` et `Budget.model.ts` (support `personal` et `shared`, `contributionMode`, `members[]` avec couleur), routes `/api/auth/register`, `/api/auth/login`, `GET / PATCH /api/auth/me` (sauvegarde prénom, avatar emoji, `budgetStartDay`, thème) et `PATCH /api/auth/password` (mise à jour sécurisée du mot de passe avec `bcryptjs`) avec JWT, middleware `auth.middleware.ts`.
- [x] **Backend :** Lors de l'inscription, création automatique d'un premier budget personnel (`Budget Perso`) et endpoints `GET / POST /api/budgets`, `PATCH /api/budgets/:id` (renommer, modifier `budgetStartDay`) et `DELETE /api/budgets/:id` (supprimer un espace secondaire).
- [x] **Frontend :** Écrans **Création de compte (Inscription)** et **Connexion** Mobile-First (`useAuthStore`, intercepteur Axios JWT, routes protégées, option *« Mot de passe oublié / Mettre à jour »* sur l'écran de connexion) et `ProfileSheet` (ouvert au clic sur l'avatar violet du `TopHeader` : édition du profil, mise à jour du mot de passe, jour de paie `budgetStartDay`, thème et déconnexion).
- [x] **Frontend :** Parcours d'Onboarding pédagogique en 3 étapes expliquant le Budget Base Zéro et enregistrant le jour de paie (`budgetStartDay`) via `PATCH /api/auth/me`.
- [x] **Frontend :** Composants `BudgetSwitcherOverlay` (voile sombre avec `✕`, cartes `Espace Budget` empilées/swipables au dégradé violet-rose-cyan `Espace actuel` / `Accéder`, boutons ronds `Partager` et `•••`) et `BudgetSettingsSheet` (ouvert au clic sur `•••` : renommer l'espace, régler son `budgetStartDay`, créer ou supprimer un budget).
- [x] **Tests & Couverture (Non-régression) :** Tests API (Supertest + `mongodb-memory-server`) pour `/api/auth/*` (y compris création de compte `/register`, `PATCH /me` et `PATCH /password`) et `/api/budgets` (CRUD & contrôle d'accès JWT) + tests frontend (Création de compte / Inscription, Connexion, mise à jour du mot de passe depuis `ProfileSheet` et l'écran de connexion, Onboarding, `BudgetSwitcherOverlay`), validés par `npm run typecheck && npm run test:coverage`.

---

## Étape 3 : Onglets « Revenus » & « Dépenses fixes » + Moteur Base Zéro
- [x] **Backend :** Modèles `BudgetPeriod.model.ts` et `Envelope.model.ts` (piliers : `income`, `fixed_charge`, `variable_envelope`, `savings`, avec `memberId` optionnel sur les apports d'un budget commun et champ `order`). Les mensualités de crédits/dettes sont gérées directement comme `fixed_charge`.
- [x] **Backend :** Services `zeroBasedBudget.service.ts` et `remainingToLive.service.ts` calculant automatiquement `remainingToAllocate` (`plannedIncome - plannedFixedCharges - plannedEnvelopes - plannedSavings`, objectif `0 €`) et `remainingToLive` (`plannedIncome - plannedFixedCharges - plannedSavings - spentVariables`).
- [x] **Backend :** Endpoints `/api/budgets/:budgetId/periods/current` et `/by-month` (création/récupération selon `budgetStartDay` avec reconduction automatique des `isRecurring` et de la structure des enveloppes) + CRUD `/api/periods/:periodId/envelopes` (incluant le pointage `isPaid` et le réordonnancement `order`).
- [x] **Frontend — Onglet `Revenus` :** Carte synthèse `DonutSummaryCard` avec switch `€ | %` et légende colorée + liste `Historique des revenus` (`CheckableListCard` avec icône cerclée, pastille `✓` verte/grise, indicateur `🔄`, tap pour éditer/supprimer et mode gestion rapide `⚙️` avec suppression `🗑️` et réorganisation).
- [x] **Frontend — Onglet `Dépenses` (Dépenses fixes) :** Carte synthèse avec `Total`, lien `Tout voir ▶` et jauge circulaire `RingGauge` (« Reste à dépenser » = `remainingToLive`) + liste `Historique des dépenses fixes` pointable en 1 tap (`✓`), éditable/supprimable au tap et gérable en mode `⚙️` (suppression `🗑️` et réorganisation).
- [x] **Frontend — Formulaire de création/édition unifié (`CreationFormModal` / `BottomSheet`) :** Trio d'icônes en tête, grand montant centré avec `Restant à répartir` en direct, cartes blanches (`Nom`, `Date`, `Ajouter chaque mois / récurrente` 100 % gratuit sans restriction Premium, sélecteur `Apparence Icône` emoji, palette des 11 pastilles couleur avec contour noir actif) et bouton bleu `Ajouter` / `Enregistrer` (+ `Supprimer` en édition).
- [x] **Tests & Couverture (Non-régression) :** Tests unitaires et API sur `zeroBasedBudget.service`, `remainingToLive.service`, reconduction `/by-month`, réordonnancement et pointage `isPaid` + tests UI (`Revenus`, `Dépenses`, mode `⚙️`, `CreationFormModal` et calcul live de `Restant à répartir`), validés par `npm run typecheck && npm run test:coverage`.

---

## Étape 4 : Onglet « Enveloppes » (Dépenses variables) & Saisie au Pouce dans les Enveloppes
- [x] **Backend :** Modèle `Transaction.model.ts` (avec `authorId` et `paidByUserId`) et routes `/api/periods/:periodId/transactions` (`GET`, `POST`, `PATCH`, `DELETE`) permettant de créer, modifier ou supprimer une dépense en mettant à jour `spentOrPaidAmount` de l'enveloppe et `remainingToLive` de la période.
- [x] **Frontend — Onglet `Enveloppes` :** Carte synthèse « Reste dans les enveloppes » (`somme des plafonds alloués − somme des dépenses des enveloppes`) avec `RingGauge` bleue + section « Les enveloppes » en **grille 2 colonnes de cartes pastel** (`PastelEnvelopeCard` avec mini anneau de progression autour de l'emoji, `Montant :` et `Restant :`) + création d'enveloppe via le `FAB (+)` bleu.
- [x] **Frontend — Saisie & rééquilibrage au tap sur une enveloppe :** `EnvelopeDetailSheet` (rappel `Montant` / `Restant`, modification du plafond/rééquilibrage ou suppression de l'enveloppe, historique des dépenses avec édition/suppression) et `AddExpenseSheet` reprenant le style épuré (grand montant centré + `Restant dans l'enveloppe` en direct, cartes `Nom`, `Date`, sélecteur « Payé par... » en budget commun, bouton bleu `Ajouter` / `Enregistrer`) avec **pavé numérique tactile intégré (`NumericKeypad`)**.
- [x] **Tests & Couverture (Non-régression) :** Tests API sur `POST/PATCH/DELETE /api/periods/:periodId/transactions` (cohérence `spentOrPaidAmount` et `remainingToLive`) + tests UI (`PastelEnvelopeCard`, `EnvelopeDetailSheet`, `AddExpenseSheet`, `NumericKeypad`), validés par `npm run typecheck && npm run test:coverage`.

---

## Étape 5 : Onglet « Epargne » (Objectifs & Projets)
- [x] **Backend :** Modèle `SavingsGoal.model.ts` avec routes CRUD `/api/budgets/:budgetId/goals`.
- [x] **Backend :** Liaison avec les allocations mensuelles (`linkedGoalId`) et transactions d'épargne pour incrémenter/décrémenter l'épargne cumulée (`currentAmount`), refléter `Epargne du mois` et recalculer `remainingToAllocate` / `remainingToLive`.
- [x] **Frontend — Onglet `Epargne` :** Carte synthèse Donut multicolore (`Total` épargné du mois + légende par objectif) + liste « Historique des épargnes » (`SavingsGoalCard` avec `Objectif`, `Total epargné`, menu `⋮` pour éditer/supprimer l'objectif, barre de progression fine, `Epargne du mois` avec accordéon `⌄` dépliant les versements du mois et bouton rond `+` pastel pour créditer).
- [x] **Tests & Couverture (Non-régression) :** Tests API sur `/api/budgets/:budgetId/goals` et synchronisation `currentAmount` / `remainingToLive` + tests UI (`DonutSummaryCard`, `SavingsGoalCard`, accordéon `⌄`, versement via `+`), validés par `npm run typecheck && npm run test:coverage`.

---

## Étape 6 : Onglet « Budget » (Synthèse Entrées/Sorties, Budget Quotidien, Répartition & Bilan Membre)
- [x] **Backend :** Endpoint `/api/periods/:periodId/analytics` calculant les totaux (`Revenus`, `Dépenses fixes`, `Dépenses variables`, `Epargne`, `Restant` = `remainingToLive`), les jours restants dans le cycle budgétaire et le montant à dépenser par jour, la répartition en `%` (`Fixe`, `Variable`, `Épargne`), l'équilibre Base Zéro (`Reste à attribuer = 0 €`) et le **bilan par membre** (pour les budgets `shared`).
- [x] **Frontend — Onglet `Budget` (sans FAB `+`) :**
  * Carte `CashFlowSummaryCard` (« Entrées et sorties d'argent » avec icônes carrées colorées et ligne `Restant` en gras),
  * Carte `DailyBudgetCard` (« Gestion du budget quotidien » : jours restants en rouge & montant/jour en vert),
  * Carte `AllocationDonutCard` (« Part des dépenses par rapport aux revenus » : Donut Violet/Bleu/Vert + légende `%`),
  * Bandeau Base Zéro (`Reste à attribuer`) et `MemberBreakdownCard` sur les budgets partagés.
- [x] **Tests & Couverture (Non-régression) :** Tests API sur `/api/periods/:periodId/analytics` (calculs quotidiens, `%` Fixe/Variable/Épargne, bilan par membre) + tests UI (`CashFlowSummaryCard`, `DailyBudgetCard`, `AllocationDonutCard`, `MemberBreakdownCard`), validés par `npm run typecheck && npm run test:coverage`.

---

## Étape 7 : Partage Complet (QR Code, Lien, Calculateur 50/50 & Prorata) & Reconduction Mensuelle
- [x] **Backend :** Service `invite.service.ts` et endpoints `POST /api/budgets/:id/invite` (génération/régénération), `POST /api/budgets/join/:inviteCode`, `PATCH /api/budgets/:id/contribution-split` (calculateur 50/50 & prorata) et `DELETE /api/budgets/:id/members/:userId`.
- [x] **Backend :** Service `periodRollover.service.ts` assurant la reconduction automatique à la navigation `< Mois Année >` et l'endpoint `POST /api/budgets/:budgetId/periods/:periodId/rollover`.
- [x] **Frontend :** Écrans/modales `shared-budget/` : `ShareBudgetModal` (déclenchée depuis le bouton Partager de la carte `Espace Budget`, avec les 4 actions `Envoyer par SMS`, `Scanner le QR Code`, `Copier l'URL d'invitation`, `Annuler`), `QrCodeModal`, `MembersList` (rôles, révocation, retrait via le menu `•••`), écran pour rejoindre un budget via code/lien et `ContributionCalculatorSheet` (calculateur 50/50 ou prorata des salaires).
- [x] **Tests & Couverture (Non-régression) :** Tests API sur `invite.service`, `contribution-split` (50/50 & prorata) et `periodRollover.service` + tests UI (`ShareBudgetModal`, `QrCodeModal`, `MembersList`, `ContributionCalculatorSheet`), puis validation finale complète `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 8 : Sécurisation & Durcissement (Données Financières & Protection des Comptes)
- [x] **Infrastructure & Configuration :** Binding MongoDB restreint à `127.0.0.1:27017:27017` dans `docker-compose.yml` ; validation `parseEnvConfig` exigeant un `JWT_SECRET` dédié d'au moins 32 caractères en `production` ; en-têtes Helmet (`strict-origin-when-cross-origin`) et désactivation de `x-powered-by`.
- [x] **Clé de récupération gratuite, E-mail SMTP Gmail, Révocation JWT & Robustesse :**
  * Suppression du reset par simple e-mail : `PATCH /api/auth/password` exige désormais la clé de récupération personnelle (`EPAR-XXXX-XXXX`, stockée hachée avec `bcryptjs` via `recoveryKeyHash` et résumée dans `recoveryKeyHint`), un code à **6 chiffres** envoyé par e-mail (valable 15 min, limité à 5 essais), ou le mot de passe actuel (`currentPassword`).
  * Nouvel endpoint `POST /api/auth/recovery-key` pour régénérer la clé de secours à tout moment et révoquer la précédente, et téléchargement local en 1 clic (`eparnio-cle-recuperation.txt`) dès l'Onboarding et le Profil.
  * Nouvel endpoint `POST /api/auth/password/forgot` et service natif `email.service.ts` (SMTP Gmail gratuit via `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `PASSWORD_RESET_CODE_TTL_MINUTES` dans `.env` / `.env.example`).
  * Complexité renforcée (`8` caractères min., 1 majuscule, 1 minuscule, 1 chiffre) côté API (`strongPasswordSchema`) et frontend (`validateStrongPassword`).
  * Expiration JWT réduite à `24h` et révocation immédiate des sessions précédentes via `tokenVersion` incrémenté lors du changement ou de la réinitialisation du mot de passe.
- [x] **Anti-Brute-Force, Expiration des Invitations & Suppression en Cascade :**
  * Middleware `rateLimit.middleware.ts` (`429 Too Many Requests` + `Retry-After`) : `authRateLimiter` (20 req / 15 min sur `/api/auth/register`, `/login`, `/password`, `/password/forgot`) et `inviteJoinRateLimiter` (15 req / 15 min sur `/api/budgets/join/:inviteCode`).
  * Codes et QR Codes d'invitation valables **24 heures** (`inviteExpiresAt`, HTTP `410 Gone` si expiré, régénération en 1 clic).
  * Suppression en cascade atomique dans `DELETE /api/budgets/:id` (`TransactionModel`, `EnvelopeModel`, `SavingsGoalModel`, `BudgetPeriodModel`).
- [x] **Frontend & UI Sécurisée :** Affichage unique, copie et téléchargement `.txt` de la clé lors de l'Onboarding (`lastRecoveryKey` en mémoire éphémère hors `localStorage`), bouton `Recevoir un code par e-mail (gratuit)` et champ multi-mode (clé, code 6 chiffres ou mot de passe actuel) sur `AuthScreen`, régénération + téléchargement `.txt` dans `ProfileSheet`, badge `Lien et QR Code valables 24 heures` et régénération dans `ShareBudgetModal`.
- [x] **Tests & Couverture (Non-régression) :** Tests Backend (révocation `tokenVersion`, clé de récupération / régénération / `401`, flux SMTP `POST /password/forgot` + `401`/`429`/`410`/`200` + serveur TCP mock `sendSmtpMail`, `parseEnvConfig` prod, rate limiters `429`, code expiré `410`, suppression en cascade) + tests Frontend (`OnboardingWizard`, `AuthScreen`, `ProfileSheet`, `ShareBudgetModal`, `validateStrongPassword`, `downloadRecoveryKeyFile`, `requestPasswordResetCode`, `regenerateRecoveryKey`), validés par `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 9 : Page Dédiée Détail d’une Enveloppe (Remplacement de la popin)

- [x] **Navigation contrôlée par état & En-tête dédié (`EnvelopeDetailPage`) :** Remplacement de la popin `EnvelopeDetailSheet` par une vue plein écran contrôlée par état au clic sur une tuile d’enveloppe (sans `BottomNav`), avec bouton retour `<` en haut à gauche pour revenir à l’onglet Enveloppes, icône + nom coloré centré (`🛒 Courses`) et bouton engrenage `⚙️` en haut à droite.
- [x] **Carte Synthèse & Jauge Circulaire :** Carte centrale avec `RingGauge` affichant au centre la **somme des montants dépensés** dans l’enveloppe et une progression proportionnelle au plafond alloué (couleur de l’enveloppe, ou rouge en dépassement), ainsi que le bloc `Détail` à 2 colonnes (`Objectif` / `Restant`).
- [x] **Historique des dépenses & FAB `+` :** Liste des dépenses de l’enveloppe où **un tap sur une ligne révèle les icônes de modification et de suppression**, avec pastille membre en budget commun + bouton flottant bleu `+` en bas à droite ouvrant `AddExpenseSheet` (pavé numérique au pouce).
- [x] **Réglages de l’enveloppe (`⚙️`) :** Ouverture via le bouton engrenage d’un tiroir/menu (compatible thèmes clair et sombre) proposant **Modifier l’enveloppe**, **Rééquilibrer avec une autre enveloppe** et **Supprimer l’enveloppe**.
- [x] **Thèmes Clair & Sombre, Documentation & Tests :** Support complet des modes clair et sombre, mise à jour de tous les fichiers `.md` (`README.md`, `ARCHITECTURE.md`, `ROADMAP.md`, etc.) et mise à jour des tests associés (`envelopes-transactions.test.tsx`).

---

## Étape 10 : Détails des enveloppes dans l’onglet « Budget »

- [x] **Données & Calculs :** Réutilisation des enveloppes variables de la période active pour calculer en direct `Budget réparti`, `Budget consommé`, `Reste à dépenser`, et la part en `%` de chaque enveloppe sur le total consommé.
- [x] **Frontend — Carte `EnvelopeBreakdownCard` (« Détails des enveloppes ») :**
  * Affichage des 2 indicateurs en tête de carte : **Budget réparti** et **Budget consommé**, suivis de la mention centrée **« Il reste X € à dépenser »**.
  * Graphique **Donut** coloré (part de budget consommé par enveloppe, avec la couleur de chaque enveloppe), légende en pourcentage (`Nom : XX,X %`) et `Total : 100%`, ainsi qu'un **état vide** (`Aucune dépense variable ce mois-ci`) lorsqu'aucune dépense n'a été saisie.
  * Intégration dans `MonthlyInsights.tsx` juste en dessous de `AllocationDonutCard`, avec support complet des **modes clair et sombre**.
- [x] **Tests & Documentation :** Ajout des tests unitaires dans `analytics.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md`.

---

## Étape 11 : Installation PWA sur Mobile (« Installer l'application »)

- [x] **Détection & Hook `usePwaInstall` :**
  * Interception de l'événement `beforeinstallprompt` (Android / Chrome / Edge) pour déclencher l'installation native en 1 tap.
  * Détection d'iOS Safari (`!standalone`) pour afficher les instructions guidées (*« Partager → Sur l'écran d'accueil »*).
  * Masquage automatique dès que l'application est déjà installée (`display-mode: standalone`) ou si l'utilisateur ferme le bandeau (préférence mémorisée).
- [x] **Frontend — Bandeau / Bouton d'installation :**
  * Composant `PwaInstallBanner` compatible avec les **modes clair et sombre**, intégré dans `App.tsx`.
- [x] **Tests & Documentation :** Tests unitaires dans `pwaInstall.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md`.

---

## Étape 12 : Connexion Biométrique Mobile (WebAuthn / Passkeys — Face ID & Empreinte)

- [x] **Backend (`User.model.ts`, `webauthn.controller.ts` & `/api/auth/webauthn/*`) :**
  * Stockage des credentials WebAuthn (`credentialId`, `publicKey`, `counter`, `transports`) sur `User`.
  * Endpoints d'enregistrement (`register/options`, `register/verify`, `DELETE /credentials` protégés par JWT) et de connexion (`login/options`, `login/verify` avec challenge temporaire et génération du JWT) via `@simplewebauthn/server`.
- [x] **Frontend (`ProfileSheet` & `AuthScreen`) :**
  * Activation / suppression de la biométrie depuis `ProfileSheet` (« Activer Face ID / Empreinte » / « Désactiver la biométrie »).
  * Bouton « Se connecter avec Face ID / Empreinte » sur `AuthScreen` (affiché si l'appareil supporte WebAuthn) via `@simplewebauthn/browser`.
- [x] **Tests & Documentation :** Tests API (`backend/src/__tests__/webauthn.test.ts`) + tests UI (`frontend/src/__tests__/webauthn.test.tsx`), validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md`.

---

## Étape 13 : Anticipation des dépenses annuelles (*Sinking Funds*)

- [x] **Backend (`SavingsGoal.model.ts` & `goal.controller.ts`) :**
  * Champ optionnel `deadline` déjà supporté sur `SavingsGoal` et les routes `POST/PATCH /api/budgets/:budgetId/goals`.
- [x] **Frontend (`sinkingFund.ts`, `GoalDetailSheet` & `SavingsGoalsList`) :**
  * Champ optionnel **« Échéance »** dans `GoalFormSheet` avec aperçu en direct de la mensualité à provisionner (`Mensualité conseillée : X € / mois`).
  * Affichage du badge `Conseillé : X €/mois` sur `SavingsGoalCard` (`Objectif atteint` en vert si `currentAmount >= targetAmount`, ou `Échéance dépassée — Reste X €` en orange si l'échéance est passée), compatible **modes clair et sombre**.
- [x] **Tests & Documentation :** Tests unitaires dans `savings.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md`.

---

## Étape 14 : Rappels & Notifications PWA

- [x] **Notifications PWA locales configurables (`useReminders.ts` & `ProfileSheet`) :**
  * Option dans `ProfileSheet` pour activer/désactiver les rappels locaux de saisie (fréquence : quotidien ou hebdomadaire) via l'API `Notification` et persistance `localStorage`.
- [x] **Tests & Documentation :** Tests unitaires dans `reminders.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 15 : Mode Hors-Ligne avec file de synchronisation (PWA)

- [x] **File d'attente hors-ligne (`offlineQueue.ts`, `useOfflineSync.ts` & `OfflineBanner.tsx`) :**
  * Détection de l'état réseau (`navigator.onLine` + événements `online`/`offline`) avec bandeau discret « Mode hors-ligne — X action(s) en attente ».
  * Mise en file locale (`localStorage`) des actions effectuées sans réseau et synchronisation automatique dès le retour de la connexion.
- [x] **Tests & Documentation :** Tests unitaires dans `offlineSync.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 16 : Tendances multi-mois (onglet « Budget »)

- [x] **Backend (`GET /api/budgets/:budgetId/trends?months=6`) :**
  * Endpoint paramétrable par le frontend (`months` validé par Zod, `1` à `36`, `6` par défaut) retournant l'historique mensuel (`Revenus`, `Dépenses fixes`, `Dépenses variables`, `Épargne`).
- [x] **Frontend (`TrendsCard.tsx` dans `MonthlyInsights.tsx`) :**
  * Graphique en barres léger avec filtre (`Tout` / `Variables` / `Épargne`), compatible **modes clair et sombre**.
- [x] **Tests & Documentation :** Tests UI dans `analytics.test.tsx`, validation `npm run typecheck && npm run test:coverage && npm run build` et mise à jour de `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 17 : Audit & Résolution des vulnérabilités npm (Backend & Frontend)

- [x] **Baseline & Audit ciblé production (`npm audit --omit=dev`) :**
  * **Frontend (`--omit=dev`) :** `0` vulnérabilité en production.
  * **Backend (`--omit=dev`) :** `1` seule vulnérabilité (`zod <4.6.6`, nécessitant une migration majeure vers `zod@4.6.7`, conservée en v3 pour stabilité ; les 10 autres concernent uniquement les `devDependencies` `vitest`/`vite`/`esbuild` qui ne tournent pas en production).
- [x] **Validation de non-régression & Documentation :** `npm run typecheck`, `npm run test:coverage --prefix frontend` (12 fichiers, 67 tests) et `npm run build` validés, [ROADMAP.md](./ROADMAP.md) mis à jour.

---

## Étape 18 : Migration Zod v3 → v4 (`4.6.7`) & Zéro faille de production

- [x] **Migration vers `zod@4.6.7` (`backend/`) :**
  * Mise à jour de `zod` vers `^4.6.7` dans `backend/package.json`.
  * Vérification `npm audit --omit=dev --prefix backend` et `frontend` à **`0` vulnérabilité**.
- [x] **Validation complète de non-régression & Documentation :** `npm run typecheck`, tous les tests backend (8 fichiers, 35 tests passés) et frontend (12 fichiers, 67 tests passés) validés, [ROADMAP.md](./ROADMAP.md) mis à jour.

---

## Étape 19 : Rollover des Enveloppes Variables (Report Positif & Négatif entre Mois)

- [x] **Modèle de données (`Envelope.model.ts`) :**
  * Ajouter `rolloverEnabled: boolean` (défaut `false`, activable par enveloppe pour les *Sinking Funds* / enveloppes d'anticipation), `rolloverMode: 'positive_only' | 'both'` (défaut `'positive_only'`), `rolloverAmount: number` (défaut `0`, positif ou négatif) et `previousEnvelopeId?: ObjectId` (chaînage fiable entre mois même en cas de renommage).
  * Conserver `allocatedAmount` strictement pour la dotation du mois en cours (ne jamais y fusionner le report).
- [x] **Moteur de calcul & Règles Base Zéro (`zeroBasedBudget.service.ts`, `remainingToLive.service.ts`, `periodRollover.service.ts`) :**
  * Calculer le disponible d'une enveloppe : `allocatedAmount + rolloverAmount`, et le restant : `(allocatedAmount + rolloverAmount) - spentOrPaidAmount`.
  * Exclure `rolloverAmount` du calcul `remainingToAllocate` (Reste à répartir) pour éviter tout double comptage avec les revenus du mois précédent, tout en l'incluant dans le « Reste dans les enveloppes ».
  * Lors de la reconduction (`periodRollover.service.ts`), calculer `rolloverAmount` du mois $M+1$ selon `rolloverMode` (`positive_only` : `Math.max(0, restant_M)` ; `both` : `restant_M`).
  * **Propagation dynamique :** si le mois $M+1$ existe déjà et qu'une dépense ou dotation est modifiée en mois $M$, recalculer et propager automatiquement `rolloverAmount` vers $M+1$ (et les mois suivants chaînés via `previousEnvelopeId`) sans jamais altérer l'historique du mois $M-1$.
- [x] **Frontend & UX Mobile-First (`CreationFormModal`, `PastelEnvelopeCard`, `EnvelopeDetailPage`) :**
  * Ajouter le toggle `Reporter le solde au mois suivant` (+ choix *Positif uniquement* / *Positif et négatif*) dans la création/édition d'enveloppe.
  * Afficher un badge discret sur `PastelEnvelopeCard` lorsque `rolloverAmount !== 0` (`+40 € reportés` en vert doux ou `-15 € reportés` en rouge doux).
  * Afficher la décomposition claire dans `EnvelopeDetailPage` (`Budget du mois` + `Report mois préc.` − `Dépensé` = `Restant`).
- [x] **Tests & Documentation :**
  * Tests unitaires et API sur le calcul de `rolloverAmount` (`positive_only` vs `both`), la non-régression du `remainingToAllocate` (Base Zéro), le renommage avec `previousEnvelopeId` et la propagation dynamique $M \rightarrow M+1$.
  * Tests UI (`PastelEnvelopeCard`, `EnvelopeDetailPage`, `CreationFormModal`) et validation `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 20 : Filtres & Tri rapide sur les Dépenses Fixes et Variables

- [x] **Composant réutilisable (`ListFilterBar.tsx`) :** Barre de recherche instantanée avec bouton `✕`, pills de tri, pills de filtre optionnelles et sous-total dynamique avec bouton `Réinitialiser`.
- [x] **Dépenses fixes (`FixedChargesList.tsx`) :** Recherche par nom, tri (`Ordre`, `Montant ↓`, `Montant ↑`) en complément du filtre `Toutes / À venir / Payées`, et sous-total filtré.
- [x] **Dépenses variables (`EnvelopeDetailPage.tsx`) :** Recherche par libellé, tri (`Plus récentes`, `Plus anciennes`, `Montant ↓`, `Montant ↑`), filtre par membre (`Payé par…`) en budget partagé, et sous-total filtré.
- [x] **Validation :** `npm run typecheck`, `npm test --prefix frontend` (12 fichiers, 67 tests) et `npm run build` validés.

---

## Étape 21 : Projection de Fin de Mois & Rythme de Dépense (Burn Rate)

- [x] **Calcul du rythme de dépense (`analytics.controller.ts` / helper dédié côté frontend) :**
  * Calculer `elapsedDays = Math.max(1, jours écoulés depuis startDate jusqu'à aujourd'hui)` et `burnRate = spentVariables / elapsedDays`.
  * Calculer `daysUntilNegative = remainingToLive / burnRate`, la date estimée de passage en négatif (`today + Math.floor(daysUntilNegative)`), et le solde projeté en fin de cycle (`remainingToLive - burnRate * remainingDays`).
- [x] **Frontend (`PaceProjectionCard.tsx` dans l'onglet `Budget`, sous `DailyBudgetCard`) :**
  * 🟢 **Rythme maîtrisé** (projection $\ge 0$) : *« À ce rythme (`X €/jour`), tu termineras le cycle avec `+Y €` d'avance. »*
  * 🟠 **Alerte de dépassement** (projection $< 0$ et `remainingToLive >= 0`) : *« À l'allure actuelle (`X €/jour`), tu passeras en négatif à partir du **JJ mois** (dans **N jours**). »*
  * 🔴 **Déjà en négatif** (`remainingToLive < 0`) : *« Ton reste à vivre est déjà dépassé de `-Y €` sur ce cycle. »*
  * ⚪ **Début de cycle / aucune dépense** (`spentVariables === 0`) : message neutre (*« Pas encore assez de dépenses pour estimer ton rythme »*).
  * Compatible **modes clair et sombre**.
- [x] **Tests & Documentation :**
  * Tests unitaires sur le calcul de projection (rythme maîtrisé, passage en négatif avec date exacte, déjà en négatif, 0 € dépensé) et tests UI de `PaceProjectionCard` dans `paceProjection.test.tsx`.
  * Mise à jour de `ROADMAP.md` et `ARCHITECTURE.md`, puis validation `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 22 : Indicateurs Avancés de Pilotage (Onglet « Budget »)

- [x] **Avancement du mois vs consommation des enveloppes (`MonthVsEnvelopesCard.tsx`) :**
  * Comparer `% du mois écoulé` (`elapsedDays / totalDays`) vs `% des enveloppes variables consommées` (`spentVariables / plannedEnvelopes`) avec double barre de progression visuelle.
- [x] **Taux d'épargne du mois & Matelas de sécurité (`SavingsHealthCard.tsx`) :**
  * Calculer le **taux d'épargne** (`plannedSavings / plannedIncome * 100`) avec repère visuel (`< 10 %`, `10–20 %`, `> 20 %`).
  * Calculer le **matelas de sécurité** en mois de charges fixes en combinant les comptes patrimoniaux de catégorie **liquidités (`cash`)** et les objectifs d'épargne non liés à un compte liquide (`computeEmergencyFundAmount` sans double comptage, ex. *« 3,2 mois de charges fixes (incl. liquidités) »*).
- [x] **Top enveloppes en tension (`EnvelopesAtRiskCard.tsx`) :**
  * Identifier et afficher les 2 à 3 enveloppes dont le taux de consommation dépasse le plus l'avancement du mois.
- [x] **Tests & Documentation :**
  * Tests unitaires sur les formules et tests UI des 3 cartes (modes clair et sombre) dans `advancedIndicators.test.tsx`.
  * Mise à jour de `ROADMAP.md`, `ARCHITECTURE.md` et `README.md`, puis validation `npm run typecheck && npm run test:coverage && npm run build`.

---

## Étape 23 : Améliorations Budget Commun (Équilibrage, Apports 1-Tap, Charges Fixes & Activité)

- [x] **« Qui doit à qui » & Régularisation (`MemberBreakdownCard.tsx`, `analytics.controller.ts`) :**
  * Calculer et afficher la phrase de régularisation entre membres (*« X doit Y € à Z pour équilibrer le mois »*) avec bouton **« Marquer comme réglé »**.
- [x] **Génération en 1 tap des apports depuis le calculateur (`ContributionCalculatorSheet.tsx`) :**
  * Permettre d'appliquer directement la répartition 50/50 ou Prorata en créant/mettant à jour les lignes d'apports (`income`) de chaque membre sur la période active.
- [x] **« Payé par… » sur les dépenses fixes (`CreationFormModal.tsx`, `analytics.controller.ts`) :**
  * Associer un membre payeur sur les `fixed_charge` en budget commun et l'intégrer dans `memberBreakdown`.
- [x] **Fil d'activité récente du foyer (`SharedActivityCard.tsx`) :**
  * Afficher les dernières actions du foyer (*ajout de dépense, versement, pointage*) dans l'onglet `Budget`.
- [x] **Tests & Documentation :**
  * Tests UI sur l'équilibrage (`computeSettlementSuggestion`, `MemberBreakdownCard`) et `SharedActivityCard` dans `sharedSettlementAndActivity.test.tsx`.
  * Mise à jour de `ROADMAP.md` et `ARCHITECTURE.md`, puis validation `npm test --prefix frontend && npm run build`.

---

## Étape 24 : Correctif Rollover en saisie live, Remboursements & Notes dans les Enveloppes *(Quick win)*

- [x] **Correctif `AddExpenseSheet.tsx` :** Inclure `envelope.rolloverAmount ?? 0` dans le calcul live `projectedRemainingInEnvelope` afin d'aligner l'aperçu en saisie avec `EnvelopeDetailPage.tsx`.
- [x] **Backend (`Transaction.model.ts`, `transaction.controller.ts`, `remainingToLive.service.ts`, `analytics.controller.ts`) :**
  * Exploiter `type: 'income'` sur une enveloppe variable comme **Remboursement / Avoir** venant créditer le disponible de l'enveloppe (`spentOrPaidAmount` recalculé proprement, y compris en crédit net `< 0`) et refléter cet impact dans `memberBreakdown` (budget partagé) sans gonfler les revenus planifiés du mois.
  * Exposer et valider le champ optionnel `notes` (300 car. max) en création et modification de transaction (avec possibilité d'effacement).
- [x] **Frontend (`AddExpenseSheet.tsx`, `TransactionHistory.tsx`, `EnvelopeDetailPage.tsx`) :**
  * Ajouter un sélecteur segmenté **Dépense / Remboursement** en tête d'`AddExpenseSheet` (avec calcul live du restant adapté) et un champ optionnel **Note**.
  * Afficher distinctement les remboursements (`+ X €` en vert émeraude, badge *Remboursement*) et les notes dans `TransactionHistory`, en **modes clair et sombre**, avec recherche par note et sous-total net dans `EnvelopeDetailPage.tsx`.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests API ajoutés (`transaction.test.ts`, `analytics.test.ts`) et tests UI ajoutés (`envelopes-transactions.test.tsx`).
  * **Non-régression & Documentation :** Suites complètes validées (`npm run typecheck`, `npm run test:coverage` : 9 fichiers / 40 tests backend, 15 fichiers / 79 tests frontend, `npm run build`), `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 25 : Retraits & Utilisation des Cagnottes d'Épargne *(Quick win)*

- [x] **Backend (`SavingsGoal.model.ts`, `goal.controller.ts`, `goal.routes.ts`, `remainingToLive.service.ts`) :**
  * Ajouter le suivi des retraits sur `SavingsGoal` (sous-documents `withdrawals[]` : `_id`, `amount`, `label`, `date`, `memberId?`, `notes?`).
  * Créer les endpoints `POST /api/budgets/:budgetId/goals/:id/withdrawals`, `PATCH /api/budgets/:budgetId/goals/:id/withdrawals/:withdrawalId` et `DELETE /api/budgets/:budgetId/goals/:id/withdrawals/:withdrawalId`.
  * Mettre à jour `recalculateSavingsGoalCurrentAmount` (`initialAmount + totalContributions - totalWithdrawals`, borné à `>= 0`) sans altérer `plannedSavings`, `remainingToAllocate` ni `remainingToLive` de la période active.
- [x] **Frontend (`GoalDetailSheet.tsx`, `SavingsGoalsList.tsx`, `goal.service.ts`) :**
  * Ajouter une action **« Utiliser / Retirer »** (`−`) sur `SavingsGoalCard` (à côté du `+` de versement) ouvrant `GoalWithdrawalSheet` (pavé numérique tactile, aperçu live du nouveau solde de la cagnotte, libellé, date et membre en budget commun).
  * Afficher les retraits (`− X €` en ambre/rouge) dans l'accordéon `⌄` de la carte aux côtés des versements, avec édition et suppression, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests API ajoutés (`goal.test.ts` : CRUD retraits, recalcul `currentAmount`, non-impact `plannedSavings`/`remainingToLive`, 400/403/404) et tests UI ajoutés (`savings.test.tsx`, `services.test.ts` : `GoalWithdrawalSheet`, accordéon `− X €` + badge `Retrait`, modes clair et sombre, intégration `App`).
  * **Non-régression & Documentation :** Suites complètes validées (`npm run typecheck`, `npm run test:coverage` : 9 fichiers / 42 tests backend, 15 fichiers / 82 tests frontend, `npm run build`), `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 26 : Restructuration de l'Onglet « Budget » en Sous-Onglets & Garde-fou Base Zéro *(Quick win)*

- [x] **Frontend — Sous-onglets de `MonthlyInsights.tsx` :**
  * Regrouper les cartes de l'onglet `Budget` derrière une barre de sous-onglets pilules pour conserver une lecture aérée sur mobile :
    * **Essentiel** (`CashFlowSummaryCard`, `DailyBudgetCard`, `ZeroBasedBanner`, `AllocationDonutCard`),
    * **Pilotage** (`PaceProjectionCard`, `MonthVsEnvelopesCard`, `EnvelopesAtRiskCard`, `SavingsHealthCard`, `EnvelopeBreakdownCard`),
    * **Tendances** (`TrendsCard`),
    * **Foyer** *(affiché uniquement en budget partagé : `MemberBreakdownCard`, `SharedActivityCard` et accès au calculateur 50/50 & Prorata)*.
  * Mémoriser le sous-onglet actif durant la session (`sessionStorage` via `BUDGET_SUBTAB_STORAGE_KEY`) avec navigation clavier WAI-ARIA, repli automatique de `foyer` vers `essentiel` en budget personnel, état vide sur `Tendances` et support complet des **modes clair et sombre**.
- [x] **Frontend — Garde-fou & Auto-équilibrage Base Zéro (`ZeroBasedBanner.tsx`) :**
  * Lorsque `remainingToAllocate > 0`, proposer un raccourci **« Auto-équilibrer à 0 € »** permettant d'affecter le reliquat en 1 tap vers une enveloppe variable ou un objectif d'épargne (ou d'ouvrir les onglets cibles si aucune cible n'existe).
  * Lorsque `remainingToAllocate < 0`, afficher une alerte explicite de sur-allocation avec puce `Sur-allocation`, consigne dédiée, boutons d'ajustement rapide (`onNavigateToTab`) et classes complètes en modes clair et sombre.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests UI & intégration dans `frontend/src/__tests__/analytics.test.tsx` (navigation par sous-onglets, clavier, persistance `sessionStorage`, auto-équilibrage `0 €` vers enveloppe/objectif, alerte de sur-allocation et modes clair/sombre ; non-régression confirmée sur `paceProjection.test.tsx`, `advancedIndicators.test.tsx` et `sharedSettlementAndActivity.test.tsx`).
  * **Non-régression & Documentation :** `npm run typecheck` OK, `npm run test:coverage --prefix backend` (`9/9` fichiers, `42/42` tests, `88.67%` Stmts/Lines), `npm run test:coverage --prefix frontend` (`15/15` fichiers, `86/86` tests, `89.66%` Stmts/Lines, dont `94.49%` sur `MonthlyInsights.tsx` et `99.62%` sur `ZeroBasedBanner.tsx`), `npm run build` OK ; `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 27 : Récurrences Avancées (Fréquence, Date de Fin / Mensualités) & Échéancier *(Différenciation)*

- [x] **Backend (`Envelope.model.ts`, `envelope.controller.ts`, `periodRollover.service.ts`) :**
  * Ajouter les champs optionnels `recurrenceFrequency: 'monthly' | 'quarterly' | 'semiannual' | 'yearly'` (défaut `'monthly'`), `recurrenceEndDate?: Date` et `recurrenceRemainingCount?: number` (adapté aux crédits et paiements en 3x/4x).
  * Adapter `isRolloverCandidate` et `cloneRolloverEnvelopes` dans `periodRollover.service.ts` pour respecter l'intervalle de fréquence (y compris en navigation mois par mois), décrémenter `recurrenceRemainingCount` (`computeNextRecurrenceRemainingCount`) lors de la reconduction et stopper automatiquement la duplication à échéance.
- [x] **Frontend (`CreationFormModal.tsx`, `FixedChargesList.tsx`, `CheckableListCard.tsx`, `recurrence.ts`) :**
  * Étendre la carte « Ajouter chaque mois » avec le choix de la **fréquence** (`Mensuel`, `Trimestriel`, `Semestriel`, `Annuel`) et d'une **limite optionnelle** (*Nombre de mensualités restantes* ou *Date de fin*), et afficher un badge discret sur chaque carte fixe (ex. `Trimestriel`, `3 mensualités restantes`, `Jusqu’au …`).
  * Ajouter un mode d'affichage **Échéancier chronologique** dans `FixedChargesList.tsx` regroupant les prélèvements à venir par date du cycle (avec sous-totaux par date, option *Inclure payées* et pointage `✓` direct), en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests unitaires et API dans `backend/src/__tests__/period-envelope.test.ts` (`computeMonthsDifference`, `computeNextRecurrenceRemainingCount`, `isRolloverCandidate`, reconduction mensuelle/trimestrielle/semestrielle/annuelle, paiements 3x, `recurrenceEndDate`, `PATCH` `isRecurring: false`) et tests UI dans `frontend/src/__tests__/income-fixed.test.tsx` (`CreationFormModal`, badges `CheckableListCard`, vue `Échéancier` de `FixedChargesList`, modes clair et sombre).
  * **Non-régression & Documentation :** `npm run typecheck` OK, `npm run test:coverage --prefix backend` (`9/9` fichiers, `44/44` tests, `88.84%` Stmts/Lines, dont `95.67%` sur `periodRollover.service.ts` et `100%` sur `Envelope.model.ts`), `npm run test:coverage --prefix frontend` (`15/15` fichiers, `88/88` tests, `90.06%` Stmts/Lines, dont `94.70%` sur `FixedChargesList.tsx` et `96.96%` sur `recurrence.ts`), `npm run build` OK ; `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 28 : Rituel Guidé de Clôture de Fin de Mois *(Différenciation)*

- [x] **Backend (`BudgetPeriod.model.ts`, `period.controller.ts`, `periodRollover.service.ts`) :**
  * Ajouter le champ optionnel `closedAt?: Date` sur `BudgetPeriod` et créer l'endpoint `POST /api/budgets/:budgetId/periods/:periodId/close`.
  * Permettre en une opération cohérente (`closePeriodAndRollover`) d'appliquer la décision choisie pour chaque enveloppe excédentaire (`rollover_next_month`, `transfer_to_goal` avec `goalId`, ou `reset_zero`), de reconduire/ajuster les postes récurrents du mois suivant et de marquer la période clôturée (`409` en cas de double clôture).
- [x] **Frontend (`MonthClosingWizard.tsx`, `MonthlyInsights.tsx` / `PeriodSelector.tsx`) :**
  * Afficher une entrée **« Clôturer le mois »** (et un état `Mois clôturé` + badge `Clôturé` dans `PeriodSelector`) ouvrant un assistant Mobile-First en 3 étapes :
    1. **Bilan du cycle** (enveloppes tenues, économies nettes, taux d'épargne),
    2. **Affectation des surplus** (choix en 1 tap par enveloppe positive : *Reporter*, *Épargner* vers un objectif ou *Remettre à 0*),
    3. **Aperçu du mois suivant** (ajustement rapide des montants reconduits et inclusion/exclusion avant ouverture du cycle suivant).
  * Support complet des **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests API dans `backend/src/__tests__/monthClosing.test.ts` (`rollover_next_month`, `transfer_to_goal`, `reset_zero`, cohérence `SavingsGoal.currentAmount`, `rolloverAmount` sur $M+1$, ajustements/exclusions $M+1$, erreurs `409` / `400` / `404` / `403`) et tests UI dans `frontend/src/__tests__/monthClosing.test.tsx` (parcours 3 étapes `MonthClosingWizard`, badge `PeriodSelector`, carte `MonthlyInsights`, modes clair et sombre).
  * **Non-régression & Documentation :** `npm run typecheck` OK, `npm run test:coverage --prefix backend` (`10/10` fichiers, `46/46` tests, `88.98%` Stmts/Lines, dont `100%` sur `BudgetPeriod.model.ts` et `93.16%` sur `periodRollover.service.ts`), `npm run test:coverage --prefix frontend` (`16/16` fichiers, `91/91` tests, `89.61%` Stmts/Lines, dont `87.84%` sur `MonthClosingWizard.tsx` et `95%` sur `MonthlyInsights.tsx`), `npm run build` OK ; `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 29 : Export des Données (CSV / PDF) & Sauvegarde JSON *(Différenciation)*

- [x] **Backend (`export.controller.ts`, `routes/index.ts`) :**
  * Créer `GET /api/budgets/:budgetId/export/csv` (filtrable par `periodId` ou `year`, UTF-8 avec BOM `\uFEFF` compatible Excel et protection anti-injection de formules CSV sur les cellules commençant par `=`, `+`, `-`, `@`, `\t`, `\r` + en-tête `X-Content-Type-Options: nosniff`).
  * Créer `GET /api/budgets/:budgetId/export/json` renvoyant une sauvegarde structurée complète de l'espace budgétaire (`schemaVersion`, métadonnées, périodes, enveloppes, transactions, objectifs et retraits), protégée par JWT et `assertBudgetAccess`.
- [x] **Frontend (`BudgetSettingsSheet.tsx`, `MonthlyInsights.tsx`, `ExportActionsCard.tsx`, `exportReport.ts`) :**
  * Ajouter les actions **« Exporter en CSV (Excel) »**, **« Télécharger le bilan PDF »** (générateur PDF 1.4 multi-pages 100 % côté client sans service tiers ni sink DOM dangereux) et **« Sauvegarde complète (.json) »**, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests unitaires et API dans `backend/src/__tests__/export.test.ts` (`escapeCsvCell`, `sanitizeDownloadSlug`, UTF-8 BOM, filtrage `periodId`/`year`, anti-injection CSV, complétude JSON, contrôles `401`/`403`/`404`) et tests unitaires/UI dans `frontend/src/__tests__/exportReport.test.tsx` (`generatePeriodPdfBytes` multi-pages, déclencheurs CSV/PDF/JSON dans `MonthlyInsights` et `BudgetSettingsSheet`, modes clair et sombre).
  * **Non-régression & Documentation :** `npm run typecheck` OK, `npm run test:coverage --prefix backend` (`11/11` fichiers, `49/49` tests, `89.35%` Stmts/Lines, dont `94.53%` sur `export.controller.ts`), `npm run test:coverage --prefix frontend` (`17/17` fichiers, `93/93` tests, `89.81%` Stmts/Lines, dont `98.12%` sur `exportReport.ts` et `97.63%` sur `ExportActionsCard.tsx`), `npm run build` OK ; `ROADMAP.md` et `ARCHITECTURE.md` mis à jour.

---

## Étape 30 : Import Manuel de Relevé CSV (Boîte de Tri) & Réconciliation de Solde *(Différenciation)*

- [x] **Backend (`transaction.controller.ts`, `csvImport.service.ts`, `transaction.routes.ts`) :**
  * Créer `POST /api/periods/:periodId/transactions/import` pour importer un lot de transactions validées avec détection de doublons (date + montant + libellé normalisé) et recalcul global des enveloppes et de `remainingToLive`.
  * Exposer un calcul de **réconciliation de solde** comparant un solde bancaire saisi au solde théorique de la période afin d'identifier l'écart et créer si besoin une ligne d'ajustement propre.
- [x] **Frontend (`CsvImportSheet.tsx`, `BalanceReconcileSheet.tsx`, `csvParser.ts`) :**
  * Implémenter un parseur CSV/OFX **100 % côté client** (zéro connexion bancaire, support des formats bancaires français `;`/`,` et virgule décimale).
  * Construire la **Boîte de tri rapide** : affichage des opérations non encore enregistrées, suggestion automatique d'enveloppe selon les libellés passés, affectation ou exclusion en 1 tap puis validation du lot.
  * Ajouter le tiroir **« Réconcilier mon solde bancaire »** dans l'onglet `Budget` (saisie du solde réel de la banque, affichage immédiat de l'écart et correction rapide), en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Ajouter les tests unitaires sur `csvParser` et la déduplication, les tests API sur `POST /transactions/import` et la réconciliation de solde (recalcul `spentOrPaidAmount` et `remainingToLive`), et les tests UI (`CsvImportSheet`, boîte de tri, `BalanceReconcileSheet`, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter l'ensemble des suites existantes backend + frontend avec couverture (`npm run typecheck && npm run test:coverage && npm run build`), vérifier zéro régression et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 31 : Saisie Ultra-Rapide (« Quick-Add »), Calculatrice Intégrée & Onglet par Défaut *(Rétention quotidienne)*

- [x] **Mini-calculatrice dans le pavé numérique (`NumericKeypad.tsx`, `AmountHeroField`) :**
  * Ajouter une rangée compacte d'opérateurs (`+`, `−`, `×`, `÷`, `=`) au-dessus de la grille `0-9` avec un évaluateur arithmétique local sécurisé (sans `eval`, arrondi à 2 décimales et gestion propre des divisions par zéro / nombres négatifs).
  * Afficher l'expression en cours en discret au-dessus ou sous le montant Hero dans tous les tiroirs utilisant `NumericKeypad`, en **modes clair et sombre**.
- [x] **Point d'entrée FAB `+` & Tiroir `QuickAddExpenseSheet.tsx` (`QuickAddButton.tsx`, `App.tsx`) :**
  * Sur l'onglet `Enveloppes`, si au moins 1 enveloppe variable existe, le tap sur le FAB bleu `+` déploie un mini-menu sobre à 2 actions juste au-dessus du bouton : **Ajouter une dépense** (action principale) et **Nouvelle enveloppe** (si 0 enveloppe, ouverture directe de la création d'enveloppe).
  * Créer `QuickAddExpenseSheet` (ou étendre `AddExpenseSheet`) avec un **sélecteur d'enveloppe en chips pastel horizontales** affichant le restant live de l'enveloppe choisie (incluant `rolloverAmount`), pavé calculatrice, libellé, date et payeur en budget commun.
- [x] **Préférence d'onglet d'ouverture (`User.model.ts`, `auth.controller.ts`, `ProfileSheet.tsx`, `App.tsx`) :**
  * Ajouter `defaultTab?: 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget'` dans `user.preferences` (défaut `'depenses'`) modifiable dans `ProfileSheet` pour permettre d'ouvrir directement Eparnio sur `Enveloppes` au quotidien.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Ajouter les tests unitaires de l'évaluateur arithmétique sécurisé (`NumericKeypad` : `+`, `−`, `×`, `÷`, division par zéro, arrondis), les tests API `PATCH /api/auth/me` (`defaultTab`) et les tests UI (`QuickAddExpenseSheet`, mini-menu FAB 2 actions, `ProfileSheet`, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter l'ensemble des suites existantes backend + frontend avec couverture (`npm run typecheck && npm run test:coverage && npm run build`), vérifier zéro régression et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 32 : Auto-Complétion Intelligente & Favoris de Dépenses 1-Tap *(Rétention quotidienne)*

- [x] **Backend — Suggestions d'historique & Modèles Favoris (`Budget.model.ts`, `budget.controller.ts`, `transaction.controller.ts`, `routes/`) :**
  * Créer `GET /api/budgets/:budgetId/transactions/suggestions` renvoyant les libellés les plus fréquents/récents du budget associés à leur dernier nom d'enveloppe utilisé (et dernier montant indicatif).
  * Ajouter un sous-tableau `quickTemplates[]` sur `Budget.model.ts` (`_id`, `label`, `envelopeName` normalisé pour survivre automatiquement à la reconduction mensuelle, `defaultAmount?`, `order`) avec endpoints CRUD `POST / DELETE /api/budgets/:budgetId/quick-templates` (synchronisés sur tous les appareils et partagés en budget commun).
- [x] **Frontend (`QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`, `budget.service.ts`) :**
  * Afficher des chips d'auto-complétion en temps réel lors de la saisie du libellé ; un tap sur une suggestion remplit le libellé et **pré-sélectionne automatiquement l'enveloppe correspondante** (si présente sur la période active).
  * Afficher une rangée horizontale de **chips Favoris** en tête du tiroir : 1 tap pré-remplit instantanément l'enveloppe, le libellé et le montant par défaut s'il existe (sans enregistrement silencieux, afin de permettre un ajustement immédiat avant validation).
  * Ajouter un bouton discret `☆ Enregistrer en favori` dans le tiroir de saisie ainsi que la suppression d'un favori, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Ajouter les tests API (`GET /transactions/suggestions`, CRUD `quickTemplates`, résolution multi-mois par `envelopeName` après rollover) et les tests UI (chips d'auto-complétion libellé → enveloppe, pré-remplissage favori 1-tap, ajout/suppression de favori, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter l'ensemble des suites existantes backend + frontend avec couverture (`npm run typecheck && npm run test:coverage && npm run build`), vérifier zéro régression et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.

---

## Étape 33 : Fractionnement de Ticket (*Split Transaction* Multi-Enveloppes) *(Rétention quotidienne)*

- [x] **Backend (`Transaction.model.ts`, `transaction.controller.ts`, `transaction.routes.ts`) :**
  * Ajouter le champ optionnel `splitGroupId?: string` (indexé) sur `Transaction.model.ts` et l'exposer dans `toTransactionResponse`.
  * Créer `POST /api/periods/:periodId/transactions/split` créant en une passe les N transactions liées (au moins 2 enveloppes distinctes de la période, même `splitGroupId`, même `date` et `paidByUserId`) et recalculant toutes les enveloppes impactées, la propagation `rolloverAmount` et le résumé de période.
  * Étendre `DELETE /api/periods/:periodId/transactions/:id` avec un paramètre optionnel `?scope=group` permettant de supprimer tout le ticket (`splitGroupId`) d'un coup ; lors d'une suppression partielle (`scope=single`), si une seule transaction subsiste dans le `splitGroupId`, nettoyer automatiquement son `splitGroupId`.
- [x] **Frontend (`QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`, `TransactionHistory.tsx`) :**
  * Ajouter une bascule discrète **« ✂️ Répartir sur plusieurs enveloppes »** dans le tiroir de saisie : le montant Hero représente le **total du ticket**, suivi des lignes `[Enveloppe] [Montant]` avec calcul live du **reste à répartir (`0,00 €`)** et bouton 1-tap pour compléter la dernière part.
  * Afficher un badge discret **`✂️ Ticket partagé (N parts)`** dans `TransactionHistory` et un bandeau d'info en édition d'une part (l'édition modifie uniquement la part sélectionnée).
  * À la suppression d'une part liée à un `splitGroupId`, proposer explicitement **« Supprimer cette part uniquement »** ou **« Supprimer tout le ticket (N parts) »**, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Ajouter les tests API (`POST /transactions/split`, recalcul multi-enveloppes + propagation `rolloverAmount`, `DELETE ?scope=group` vs `single` avec nettoyage automatique du `splitGroupId` orphelin) et les tests UI (`AddExpenseSheet`/`QuickAddExpenseSheet` mode fractionné, reste à répartir `0,00 €`, badge `✂️ Ticket partagé` dans `TransactionHistory`, choix de suppression part/ticket, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter l'ensemble des suites existantes backend + frontend avec couverture (`npm run typecheck && npm run test:coverage && npm run build`), vérifier zéro régression et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.


---

## Étape 34 : Détection des Dépenses Atypiques & Alertes Préventives *(Pilotage intelligent)*

- [x] **Backend (`anomalyDetection.service.ts`, `transaction.controller.ts`, `analytics.controller.ts`) :**
  * Créer un service `anomalyDetection.service.ts` analysant l'historique des 3 à 6 derniers mois du budget selon 4 signaux déterministes : pic statistique par rapport à la médiane/moyenne de l'enveloppe (minimum 5 transactions d'historique), impact brutal (`> 50 %` du restant de l'enveloppe ou passage en négatif), nouveau libellé à montant élevé, et dérive de fréquence/vélocité.
  * Exposer `GET /api/periods/:periodId/transactions/anomalies` (et/ou intégrer le résumé dans `GET /api/periods/:periodId/analytics`) avec score de sévérité (`info` | `warning`) et message explicatif, ainsi qu'une option pour ignorer/acquitter une alerte sur une transaction (`isAnomalyDismissed?: boolean`).
- [x] **Frontend (`QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`, `AnomalousExpensesCard.tsx`, `MonthlyInsights.tsx`) :**
  * Afficher un bandeau d'avertissement non bloquant en temps réel lors de la saisie si le montant dépasse le seuil habituel de l'enveloppe.
  * Ajouter une carte **« Dépenses atypiques du mois »** dans l'onglet `Budget` listant les opérations détectées avec leur explication et un bouton **« C'est normal »** pour masquer l'alerte, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Ajouter les tests unitaires sur `anomalyDetection.service.ts` (médiane, seuil, impact plafond, nouveau libellé), les tests API (`GET /transactions/anomalies`, acquittement d'alerte) et les tests UI (bandeau préventif en saisie, `AnomalousExpensesCard`, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter l'ensemble des suites existantes backend + frontend avec couverture (`npm run typecheck && npm run test:coverage && npm run build`), vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 35 : Recherche Globale Multi-Mois *(Quotidien & Historique)*

- [x] **Backend (`search.service.ts`, `search.controller.ts`, `budget.routes.ts`) :**
  * Créer l'endpoint `GET /api/budgets/:budgetId/search?q=...&type=...&limit=...` protégé par JWT et vérification d'appartenance au budget.
  * Interroger en parallèle `TransactionModel` (`label`, `notes`, `amount`) et `EnvelopeModel` (`name`, `allocatedAmount` pour `income` et `fixed_charge`), enrichis avec les informations de période (`month`, `year`) et d'enveloppe parente, triés par date décroissante.
  * Ajouter les index MongoDB composés `{ budgetId: 1, date: -1 }` si nécessaires pour garantir des temps de réponse rapides sur l'historique multi-mois.
- [x] **Frontend (`GlobalSearchModal.tsx`, `TopHeader.tsx`) :**
  * Ajouter un bouton loupe (`🔍`) dans `TopHeader` ouvrant la modale/vue plein écran `GlobalSearchModal` avec champ auto-focus, debounce (250–300 ms) et gestion des 5 dernières recherches en `localStorage` par budget.
  * Proposer des filtres rapides (`Tout`, `Dépenses variables`, `Dépenses fixes`, `Revenus`, `Notes`) et grouper les résultats par mois/année avec pastille membre en budget commun.
  * Au tap sur un résultat, basculer automatiquement le `PeriodSelector` sur le mois correspondant et ouvrir l'enveloppe (`EnvelopeDetailPage`) ou l'onglet concerné, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests API sur `GET /api/budgets/:budgetId/search` (recherche par mot-clé, note, montant, filtre par type, contrôle d'accès JWT) + tests UI (`GlobalSearchModal`, filtres rapides, navigation vers la période/enveloppe).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 36 : Tags Transversaux & Suivi Visuel par Étiquette *(Croisement Multi-Enveloppes)*

- [x] **Backend (`Transaction.model.ts`, `transaction.controller.ts`, `search.service.ts`, `analytics.controller.ts`) :**
  * Ajouter un champ optionnel `tags: string[]` sur `TransactionModel` (normalisé en minuscules, sans espaces, maximum 5 tags par transaction) avec un index MongoDB `{ budgetId: 1, tags: 1 }`.
  * Mettre à jour `POST`/`PATCH /api/periods/:periodId/transactions` pour enregistrer et valider les `tags`, et étendre `GET /api/budgets/:id/search` pour filtrer par tag (`tag=...` ou recherche `#tag`).
  * Créer l'endpoint `GET /api/budgets/:id/tags/summary` (et `GET /api/budgets/:id/tags/:tag/analytics`) retournant le classement des tags (total dépensé, nombre d'opérations), la répartition par enveloppe et l'évolution mois par mois pour un tag donné.
- [x] **Frontend (`AddExpenseSheet.tsx`, `QuickAddExpenseSheet.tsx`, `TagAnalyticsCard.tsx`, `TagDetailModal.tsx`, `GlobalSearchModal.tsx`) :**
  * Ajouter un sélecteur/champ **« Tags (optionnel) »** lors de la saisie d'une dépense avec auto-complétion en 1 tap des tags existants du budget.
  * Afficher les tags en pilules discrètes (`#vacances-été`) sur les lignes de transaction et permettre de filtrer par tag dans `GlobalSearchModal`.
  * Ajouter une carte **« Suivi par tags »** dans l'onglet `Budget` (barres horizontales des tags actifs) ouvrant une vue détail `TagDetailModal` avec **Donut de répartition par enveloppe**, **évolution mensuelle en barres** et liste des opérations associées, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests :** Tests API sur la création/mise à jour de `tags`, le filtre par tag dans `/search` et les agrégations `/tags/summary` + tests UI (saisie de tags, `TagAnalyticsCard`, `TagDetailModal` en modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 37 : Vue Calendrier & Trésorerie Prévisionnelle *(Visibilité Temporelle & Échéances Futures)*

- [x] **Backend (`calendar.service.ts`, `analytics.controller.ts`, `periodRollover.service.ts`) :**
  * Créer un service `calendar.service.ts` et l'endpoint `GET /api/periods/:periodId/calendar` (protégé par JWT et vérification d'appartenance au budget) agrégeant sur la fenêtre `[BudgetPeriod.startDate, BudgetPeriod.endDate]` (avec normalisation stricte des clés `YYYY-MM-DD` pour éviter tout décalage UTC/local) :
    1. Les **opérations passées / réalisées** : `TransactionModel` (`date`, `amount`, `label`, `envelopeId`, `paidByUserId`) et `EnvelopeModel` (`income`, `fixed_charge`, `savings`) pointées `isPaid: true`.
    2. Les **échéances à venir et en retard sur le cycle** : `EnvelopeModel` (`income`, `fixed_charge`, `savings`) avec `isPaid: false` positionnées sur leur `date` prévue (avec gestion des fins de mois courtes : 29/30/31, repli propre sur `startDate` si `date` est absente, et distinction des échéances en retard `date < aujourd'hui`).
    3. La **courbe journalière de trésorerie projetée** : solde cumulé jour par jour (réel jusqu'à la date du jour, puis prévisionnel en intégrant les revenus, charges fixes, versements d'épargne restants et échéances en retard imputées dès aujourd'hui jusqu'à `endDate`, avec option de lissage du reste des enveloppes variables).
    4. Un résumé des **échéances périodiques futures hors cycle** (`recurrenceFrequency`: `quarterly`, `semiannual`, `yearly`) sur les 3 prochains mois pour anticiper les gros débits.
  * Vérifier et garantir que `periodRollover.service.ts` conserve bien le jour d'échéance (`date`) lors de la reconduction automatique d'un mois à l'autre.
- [x] **Frontend (`BudgetCalendarView.tsx`, `CalendarGrid.tsx`, `CashFlowProjectionChart.tsx`, `CalendarDaySheet.tsx`, `App.tsx`) :**
  * Ajouter un switcher segmenté **`Synthèse | Calendrier`** en haut de l'onglet **`Budget`** (conservant la `BottomNav` à 5 onglets et réutilisant le `PeriodSelector` `< Mois Année >` pour naviguer dans le passé comme dans le futur).
  * Ajouter des **filtres rapides en pilules** (`Tout`, `Revenus`, `Fixes`, `Variables`, et par membre en budget commun).
  * **`CalendarGrid.tsx` :** Grille calendrier calée sur le cycle budgétaire (`budgetStartDay`), affichant des pastilles colorées par pilier (🟢 Revenu, 🟣 Dépense fixe, 🔵 Dépense variable) — **pleines** pour le réalisé (`isPaid: true` ou `TransactionItem`), **en contour pointillé** pour l'à-venir (`isPaid: false`), **en contour orange/rouge** pour les échéances en retard — avec indicateur compact du solde net du jour et mise en évidence du jour actuel.
  * **`CalendarDaySheet.tsx` :** Au tap sur un jour, ouverture d'un `BottomSheet` affichant la date au format `JJ/MM/YYYY` et listant les opérations du jour (passées, en retard et à venir) avec possibilité de pointer `✓` une charge fixe ou un revenu directement en 1 tap (avec invalidation des caches TanStack Query `calendar` + `period`), pastille membre en budget commun, et bouton rapide **« + Ajouter une dépense ce jour »**.
  * **`CashFlowProjectionChart.tsx` :** Graphique **Recharts** affichant la courbe de solde projeté sur le cycle (dates affichées au format `JJ/MM/YYYY`, ligne pleine jusqu'à aujourd'hui, ligne pointillée jusqu'à `endDate`, seuil `0 €` matérialisé pour repérer immédiatement tout risque de creux de trésorerie, et toggle optionnel **« Inclure le budget quotidien moyen »**).
  * Afficher un bandeau compact **« Prochaines échéances périodiques »** (trimestrielles / annuelles) et supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `calendar.service.ts` (agrégation réalisé vs à venir, calcul de la courbe de trésorerie cumulée, gestion des jours 29/30/31, projection des échéances `quarterly`/`yearly`) et tests API Supertest sur `GET /api/periods/:periodId/calendar` (contrôle d'accès JWT, cohérence des montants).
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur `BudgetCalendarView` (bascule `Synthèse | Calendrier` dans `Budget`), `CalendarGrid` (distinction visuelle passé/à venir), `CalendarDaySheet` (sélection d'un jour et pointage `✓` en 1 tap), `CashFlowProjectionChart` et vérification des modes clair et sombre.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 38 : Rappels & Notifications Push Intelligentes PWA *(Rétention & Anticipation)*

- [x] **Infrastructure & Configuration (VAPID & Service Worker) :**
  * Ajouter `web-push` (et `@types/web-push`) ainsi que `node-cron` (ou planificateur léger) dans `backend/package.json`.
  * Ajouter les variables d'environnement `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` et `VAPID_SUBJECT` dans `backend/.env.example` et `parseEnvConfig`.
  * Mettre à jour la configuration `vite-plugin-pwa` / Service Worker personnalisé (`sw.ts`) côté `frontend/` pour écouter les événements `push` et `notificationclick` (ouverture directe de l'application sur l'onglet concerné).
- [x] **Backend (`PushSubscription.model.ts`, `pushNotification.service.ts`, `notification.controller.ts`) :**
  * Créer le modèle `PushSubscriptionModel` (`userId`, `endpoint`, `keys: { p256dh, auth }`, `userAgent`, `createdAt`) et étendre `User.model.ts` avec `notificationPreferences` :
    * `dailyReminderEnabled` (`boolean`) + `dailyReminderHour` (ex. `20:00`),
    * `upcomingDueAlertEnabled` (`boolean`, alerte **J-2** avant une `fixed_charge` avec `isPaid: false`),
    * `envelopeThresholdAlertEnabled` (`boolean`, alerte à `>= 80 %` ou dépassement de plafond d'une enveloppe variable).
  * Exposer les routes protégées par JWT : `GET /api/notifications/vapid-public-key`, `POST /api/notifications/subscribe`, `DELETE /api/notifications/unsubscribe`, `PATCH /api/notifications/preferences` et `POST /api/notifications/test` (envoi d'une notification de test).
  * Créer `pushNotification.service.ts` et le job planifié qui vérifie quotidiennement les rappels de saisie, les échéances fixes à J-2 et les seuils d'enveloppes, en nettoyant automatiquement les abonnements expirés (`410 Gone` / `404`).
- [x] **Frontend (`notification.service.ts`, `ProfileSheet.tsx`) :**
  * Créer `notification.service.ts` gérant la demande de permission navigateur (`Notification.requestPermission()`), l'abonnement `pushManager.subscribe` avec la clé publique VAPID et la synchronisation des préférences.
  * Ajouter dans `ProfileSheet.tsx` une section **« Notifications & Rappels »** avec :
    * État de la permission navigateur (accordée, refusée, non supportée),
    * 3 interrupteurs indépendants (Rappel quotidien de saisie + sélecteur d'heure, Alerte échéances J-2, Alerte seuil d'enveloppe),
    * Bouton **« Envoyer une notification test »**, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `pushNotification.service.ts` (filtrage des échéances J-2, détection seuil 80%/100%, nettoyage des abonnements `410 Gone` avec mock `web-push`) + tests API Supertest sur `/api/notifications/*` (subscribe, unsubscribe, preferences, contrôle d'accès JWT).
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur la section Notifications de `ProfileSheet` (bascule des 3 interrupteurs, gestion du refus de permission, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.

---

## Étape 39 : Simulateur « Et si… ? » *(Impact d'un Achat, Abonnement ou Projet)*

- [x] **Frontend — Moteur de Simulation Éphémère (`whatIfSimulator.ts`, `WhatIfSimulatorSheet.tsx`) :**
  * Créer un module pur `whatIfSimulator.ts` (sans écriture en base) calculant en temps réel l'impact d'une opération hypothétique sur les données de la période active :
    1. **Type de simulation :** `Achat ponctuel` (dépense variable), `Nouvelle charge récurrente` (dépense fixe mensuelle), ou `Paiement en plusieurs fois` (montant divisé sur `N` mensualités, ex. 3x, 4x, 12x).
    2. **Indicateurs Avant / Après :** impact immédiat sur le **Reste à vivre** (`remainingToLive`), le **Budget quotidien** (`Y €/jour`), le **Reste à attribuer** (Base Zéro) et, si la vue Calendrier (Étape 37) est active, la **courbe de trésorerie projetée** sur les prochains mois.
    3. **Indicateur de faisabilité :** badge visuel clair (🟢 *Compatible avec votre budget*, 🟠 *Budget serré*, 🔴 *Risque de dépassement / découvert*).
  * Créer `WhatIfSimulatorSheet.tsx` (accessible depuis un bouton **`Simuler un achat / projet`** dans l'onglet **`Budget`** et depuis la vue **Calendrier**) équipé du `NumericKeypad`, du sélecteur de type, de la date/durée et d'un bouton d'action **`Enregistrer réellement`** :
    * Si l'utilisateur clique sur **`Enregistrer réellement`**, la simulation est convertie en vraie transaction (`POST /api/periods/:periodId/transactions`) ou en vraie charge fixe (`POST /api/periods/:periodId/envelopes`) avec invalidation des caches TanStack Query.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend :** Tests unitaires sur `whatIfSimulator.ts` (achat ponctuel, charge mensuelle, paiement en Nx, calcul Avant/Après du Reste à vivre et du budget quotidien, seuils de faisabilité) + tests UI sur `WhatIfSimulatorSheet` (saisie au `NumericKeypad`, bascule de mode, conversion via « Enregistrer réellement », modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 40 : Bilan Annuel « Eparnio Wrapped » *(Rétrospective & Sélecteur d'Année)*

- [x] **Backend (`annualWrapped.service.ts`, `analytics.controller.ts`, `budget.routes.ts`) :**
  * Créer un service `annualWrapped.service.ts` et l'endpoint `GET /api/budgets/:budgetId/wrapped?year=YYYY` (protégé par JWT et vérification d'appartenance au budget ; `year` par défaut = année en cours).
  * Retourner la liste des années disponibles (`availableYears: number[]` déduites des `BudgetPeriod` du budget) pour alimenter le sélecteur d'année côté frontend.
  * Agréger sur l'année demandée :
    1. **Vue macro :** `totalIncome`, `totalFixedCharges`, `totalVariableSpent`, `totalSaved` et **taux d'épargne annuel (%)**.
    2. **Faits marquants :** mois le plus économe (meilleur `remainingToLive`), **Top 3 des enveloppes** les plus dépensées, enveloppe la mieux maîtrisée (respect du plafond) et **score Base Zéro** (nombre de mois à l'équilibre `remainingToAllocate === 0`).
    3. **Tags & Partage :** Top tags de l'année (si utilisés) et bilan annuel comparatif par membre (si budget `shared`).
- [x] **Frontend (`WrappedModal.tsx`, `WrappedCarousel.tsx`, `App.tsx`) :**
  * Ajouter un point d'entrée **`✨ Bilan annuel`** dans l'onglet **`Budget`** (et/ou `ProfileSheet`) ouvrant `WrappedModal.tsx` en plein écran.
  * **Sélecteur d'année :** permettre à l'utilisateur de **choisir son année** librement parmi `availableYears` (pilules ou flèches `< 2025 | 2026 >` en haut de la modale), avec rechargement dynamique des données et état vide pédagogique si l'année sélectionnée ne contient aucune période.
  * **Carrousel « Stories » (5 slides) :** navigation par tap gauche/droite ou swipe horizontal avec barre de progression en haut et dégradés signature Eparnio :
    1. *L'année en un coup d'œil* (Revenus vs Dépenses vs Épargne),
    2. *Votre épargne* (total épargné + objectif le plus avancé),
    3. *Vos enveloppes phares* (Top 3 + graphique Recharts),
    4. *Vos records* (meilleur mois + score Base Zéro),
    5. *Carte récapitulative finale* (compatible **modes clair et sombre**).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `annualWrapped.service.ts` (calculs annuels, `availableYears`, meilleur mois, top 3 enveloppes, score Base Zéro, bilan membre en budget partagé) + tests API Supertest sur `GET /api/budgets/:budgetId/wrapped?year=...` (contrôle d'accès JWT, changement d'année, année vide).
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur `WrappedModal` / `WrappedCarousel` (changement d'année, navigation entre les 5 slides, état vide, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 41 : Détecteur d'Écarts & Hausses d'Abonnements *(Inflation Cachée)*

- [x] **Backend (`fixedChargeVariance.service.ts`, `envelope.controller.ts`, `analytics.controller.ts`) :**
  * Créer un service `fixedChargeVariance.service.ts` comparant chaque `EnvelopeModel` (`fixed_charge` et `income`) de la période active avec son prédécesseur via `previousEnvelopeId` (ou rapprochement par `name` normalisé sur la période `N-1`).
  * Calculer `previousAmount`, `deltaAmount` (`allocatedAmount - previousAmount`) et `deltaPercent` dès que `Math.abs(deltaAmount) >= 0.01`, en distinguant les hausses (`> 0`) des baisses (`< 0`).
  * Exposer ces métriques dans la réponse de `GET /api/periods/:periodId/envelopes` (champ optionnel `variance?: { previousAmount: number; deltaAmount: number; deltaPercent: number }`) et dans `GET /api/periods/:periodId/analytics` (résumé global `fixedChargesVarianceSummary`).
- [x] **Frontend (`FixedChargesList.tsx`, `CreationFormModal.tsx`, `MonthlyInsights.tsx`) :**
  * **`FixedChargesList.tsx` :** Afficher une pilule discrète sur les lignes concernées : **`↗ +X €`** (ambre/rouge doux) en cas de hausse, **`↘ -X €`** (émeraude doux) en cas de baisse.
  * **`MonthlyInsights.tsx` (onglet `Budget`) :** Afficher une carte compacte **« Évolution des charges fixes »** (uniquement si au moins un écart existe sur le mois) résumant le delta net du mois et la liste des abonnements/charges ayant varié.
  * **`CreationFormModal.tsx` :** En mode édition d'une charge fixe ou d'un revenu, afficher un rappel discret *« Mois précédent : X € »* sous le montant.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `fixedChargeVariance.service.ts` (hausse, baisse, absence de `previousEnvelopeId`, seuil `0.01 €`) et tests API Supertest sur `GET /envelopes` et `GET /analytics`.
  * **Nouveaux tests Frontend :** Tests de rendu sur `FixedChargesList` (pilules `↗` / `↘`), `MonthlyInsights` (carte d'évolution) et `CreationFormModal` (rappel mois précédent), en modes clair et sombre.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 42 : Assistant d'Équilibrage Base Zéro en 1 Tap *(Rééquilibrage Guidé)*

- [x] **Backend (`zeroBasedAutoBalance.service.ts`, `period.controller.ts`, `period.routes.ts`) :**
  * Créer un service `zeroBasedAutoBalance.service.ts` calculant une proposition d'équilibrage pour atteindre `remainingToAllocate === 0` :
    * **Si surplus (`remainingToAllocate > 0`) :** proposer d'affecter le surplus vers l'objectif d'épargne actif prioritaire (ou l'enveloppe `savings` / `variable_envelope` sélectionnée).
    * **Si déficit (`remainingToAllocate < 0`) :** ne jamais modifier les `fixed_charge` ni descendre sous `spentOrPaidAmount` ; calculer la marge disponible (`allocatedAmount - spentOrPaidAmount`) de chaque `variable_envelope` et proposer de réduire en priorité celle(s) ayant la plus grande marge (ou l'épargne planifiée en dernier recours).
  * Exposer `GET /api/periods/:periodId/auto-balance/suggestion` (retourne la suggestion calculée + les cibles alternatives possibles) et `POST /api/periods/:periodId/auto-balance/apply` (applique atomiquement l'ajustement choisi et recalcule `remainingToAllocate` et `remainingToLive`).
- [x] **Frontend (`ZeroBasedBanner.tsx`, `AutoBalanceSheet.tsx`, `App.tsx`) :**
  * **`ZeroBasedBanner.tsx` :** Dès que `remainingToAllocate !== 0`, afficher un bouton **`Équilibrer en 1 tap`**.
  * **`AutoBalanceSheet.tsx` :** Ouvrir un `BottomSheet` affichant l'écart actuel, la suggestion recommandée (ex. *« Ajouter +120,00 € à Épargne de précaution »* ou *« Réduire Courses de 85,00 € »*), un sélecteur rapide pour choisir une autre enveloppe cible si souhaité, et un bouton **`Confirmer l'équilibrage`** ramenant le budget à `0,00 €`, en **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `zeroBasedAutoBalance.service.ts` (surplus vers épargne, déficit sur enveloppe avec marge, protection `spentOrPaidAmount`, exclusion des `fixed_charge`) + tests API Supertest sur `GET /auto-balance/suggestion` et `POST /auto-balance/apply`.
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur `ZeroBasedBanner` (affichage conditionnel du bouton) et `AutoBalanceSheet` (changement de cible, confirmation en 1 tap, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 43 : Patrimoine Net & Suivi Actifs/Passifs *(Comptes Physiques & Projets Liés)*

- [x] **Backend (`AssetAccount.model.ts`, `SavingsGoal.model.ts`, `netWorth.service.ts`, `netWorth.controller.ts`, `budget.routes.ts`) :**
  * Créer le modèle `AssetAccountModel` (`budgetId`, `name`, `category`: `'cash' | 'investment' | 'real_estate' | 'crypto' | 'liability'`, `icon`, `color`, `currentBalance`, `history: [{ date: Date, balance: number }]`).
  * Ajouter un champ optionnel `assetAccountId?: Types.ObjectId` sur `SavingsGoalModel` (relation `N → 1` : plusieurs projets virtuels comme *Vacances Italie* ou *Matelas de sécurité* peuvent pointer vers un même compte physique comme *Livret A*).
  * Synchroniser automatiquement `AssetAccount.currentBalance` (et son `history`) lors des versements et retraits sur un `SavingsGoal` lié, tout en conservant la possibilité d'ajuster manuellement le solde (ex. intérêts annuels).
  * Créer `netWorth.service.ts` et exposer les routes protégées par JWT et vérification d'appartenance au budget :
    * `GET /api/budgets/:budgetId/net-worth` (retourne `totalAssets`, `totalLiabilities`, `netWorth`, répartition par catégorie, courbe historique et liste des comptes avec projets liés),
    * `POST /api/budgets/:budgetId/assets`, `PATCH /api/budgets/:budgetId/assets/:assetId` (mise à jour rapide du solde), `DELETE /api/budgets/:budgetId/assets/:assetId`.
- [x] **Frontend (`netWorth.service.ts`, `BudgetPatrimoineView.tsx`, `AssetAccountSheet.tsx`, `GoalFormModal.tsx`, `App.tsx`) :**
  * Étendre le switcher segmenté de l'onglet **`Budget`** en **`Synthèse | Calendrier | Patrimoine`**.
  * **`BudgetPatrimoineView.tsx` :** Carte Hero **« Patrimoine Net »** (`Actifs − Passifs = X €`) avec **Donut de répartition** par classe d'actifs, **courbe d'évolution Recharts** et liste des comptes (avec badge des projets d'épargne rattachés et bouton rapide **« Mettre à jour »** via `NumericKeypad`).
  * **`GoalFormModal.tsx` :** Ajouter un sélecteur optionnel **« Compte de placement (optionnel) »** (*ex. Livret A*) pour lier un projet d'épargne à un compte patrimonial.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `netWorth.service.ts` (calcul `Actifs − Passifs`, relation `N → 1` avec `SavingsGoal`, mise à jour d'historique) + tests API Supertest sur `/api/budgets/:budgetId/net-worth` et `/assets`.
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur `BudgetPatrimoineView` (affichage patrimoine net, mise à jour de solde, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 44 : Opérations Patrimoniales, Historique & Transferts *(Comptes, Épargne & Budget)*

- [x] **Backend (`AssetAccount.model.ts`, `netWorth.service.ts`, `netWorth.controller.ts`, `budget.routes.ts`) :**
  * Ajouter `operations[]` sur `AssetAccountModel` (`date`, `type`: `'add' | 'withdraw' | 'set' | 'transfer_in' | 'transfer_out'`, `amount`, `label`, `balanceAfter`, `counterpartyType`: `'external' | 'asset' | 'savings_goal' | 'budget_period'`, `counterpartyId`, `counterpartyName`).
  * Créer `recordAssetOperation` et exposer `POST /api/budgets/:budgetId/assets/:assetId/operations` gérant :
    * `external` : ajout/retrait/ajustement simple avec libellé,
    * `asset` : transfert compte ↔ compte (débit source, crédit destination, patrimoine net inchangé),
    * `savings_goal` : transfert épargne ↔ patrimoine (retrait/versement sur `SavingsGoal` + recalcul),
    * `budget_period` : transfert Restant à répartir ↔ patrimoine (création enveloppe `savings` ou `income` + recalcul `recalculatePeriodSummary`).
- [x] **Frontend (`netWorth.service.ts`, `BudgetPatrimoineView.tsx`, `App.tsx`) :**
  * Dans le tiroir d'un compte patrimonial, ajouter le champ **Libellé**, le sélecteur **Source / Destination** (*Externe*, *Autre compte*, *Objectif d'épargne*, *Budget du mois*) et la liste **Historique des opérations** (`DD/MM/YYYY`, libellé, montant, contrepartie, solde après).
  * Invalider les caches TanStack Query (`['net-worth']`, `['goals']`, `['period']`, `['envelopes']`, `['analytics']`) après opération.
- [x] **Tests & Documentation :**
  * Tests Backend sur `POST /assets/:assetId/operations` (`asset ↔ asset`, `savings_goal ↔ asset`, `budget_period ↔ asset`).
  * Vérification `npm run typecheck` et mise à jour de `ROADMAP.md`.


---

## Étape 45 : Harmonisation UX des Sélecteurs & Listes Déroulantes *(Design Mobile-First)*

- [x] **Audit préalable (Obligatoire avant toute modification) :**
  * Recenser et lister tous les éléments `<select>` natifs ou listes déroulantes non travaillées dans `frontend/src/` (ex. sélecteur *Placé sur le compte* dans `GoalDetailSheet.tsx`, sélecteurs dans `BudgetPatrimoineView.tsx`, `WhatIfSimulatorSheet.tsx`, etc.).
- [x] **Refonte UI (`SelectPickerSheet` / Pilules tactiles) :**
  * Remplacer chaque `<select>` natif recensé par un composant tactile cohérent avec le Design System Eparnio (pilules cliquables `rounded-full` pour les listes courtes, ou `BottomSheet` de sélection avec icône, libellé et solde/détail pour les listes longues), en **modes clair et sombre**.
- [x] **Tests & Vérifications :**
  * Vérifier `npm run typecheck`, la non-régression des tests UI existants et mettre à jour `ROADMAP.md`.


---

## Étape 46 : Mode « Essentiel » vs Mode « Avancé » dans l'onglet Budget *(Maîtrise de la Charge Cognitive)*

- [x] **Backend (`User.model.ts`, `auth.controller.ts`, `auth.service.ts`) :**
  * Ajouter une préférence utilisateur `preferences.budgetViewMode` (`'essential' | 'advanced'`, valeur par défaut `'essential'`) sur `UserModel` afin que tout nouvel utilisateur démarre avec une vue épurée et que son choix soit persisté multi-appareils.
  * Exposer la mise à jour de `budgetViewMode` via `PATCH /api/auth/me` (ou route de préférences existante) et retourner la préférence dans `GET /api/auth/me`.
- [x] **Frontend (`App.tsx`, `BudgetSettingsSheet.tsx` / `ProfileSheet.tsx`, `frontend/src/features/analytics/`) :**
  * **Sélecteur de mode (`Essentiel | Avancé`) :** Ajouter un switch pilule discret en haut de la vue `Synthèse` de l'onglet **Budget** (et/ou dans les préférences utilisateur) permettant de basculer instantanément entre :
    * **Mode Essentiel (par défaut) :** N'afficher que les **3 cartes clés** de référence (*Entrées et sorties d'argent* `CashFlowSummaryCard`, *Gestion du budget quotidien* `DailyBudgetCard`, *Part des dépenses par rapport aux revenus* `AllocationDonut`) + le bandeau d'équilibre Base Zéro (`ZeroBasedBanner`).
    * **Mode Avancé :** Afficher en plus les cartes d'analyse approfondie (*Dépenses atypiques* `AnomalousExpensesCard`, *Enveloppes à risque* `EnvelopesAtRiskCard`, *Projection de rythme* `PaceProjectionCard`, *Tendances* `TrendsCard`, *Écarts d'abonnements* `FixedChargesVarianceCard`, *Tags* `TagAnalyticsCard`, *Simulateur What-If*, *Export*, etc.) dans une section dédiée ou un tiroir dépliable **« Analyses avancées »** avec compteur de cartes/alertes actives.
  * **Persistance hybride :** Synchroniser immédiatement en local (`localStorage` / Zustand) pour un basculement sans latence, puis persister côté serveur via l'API.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests sur `UserModel` (valeur par défaut `'essential'`) et `PATCH /api/auth/me` (validation `'essential' | 'advanced'`).
  * **Nouveaux tests Frontend :** Tests de rendu sur l'onglet Budget vérifiant qu'en mode `essential` seules les 3 cartes clés + bandeau Base Zéro sont visibles, et qu'en mode `advanced` (ou après clic sur *Analyses avancées*) les cartes analytiques s'affichent, en modes clair et sombre.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 47 : Onboarding Interactif Guidé sur le 1er Mois *(Atteindre `0 €` en 3 minutes & Célébration)*

- [x] **Backend (`User.model.ts`, `auth.controller.ts`) :**
  * Ajouter `onboardingCompletedAt?: Date` (et/ou `onboardingStep?: number`) sur `UserModel` pour suivre l'achèvement réel du premier budget Base Zéro sans bloquer les utilisateurs existants.
  * Exposer `POST /api/auth/onboarding/complete` (ou mise à jour via `PATCH /api/auth/me`).
- [x] **Frontend (`OnboardingWizard.tsx`, `App.tsx`, `ZeroBasedBanner.tsx`) :**
  * **Parcours guidé en 4 micro-étapes (< 3 minutes) :**
    1. **Cycle budgétaire :** Choix rapide du jour de début de mois (`budgetStartDay`, ex. 1er, 25, 28) avec explication en 1 phrase.
    2. **Revenus du mois :** Saisie d'un ou plusieurs revenus (avec suggestions rapides *Salaire*, *Aides*) via `NumericKeypad`.
    3. **Charges fixes & Enveloppes :** Sélection/ajout rapide parmi des modèles pré-remplis (*Loyer*, *Courses*, *Sorties*, *Épargne*) avec curseurs ou saisie directe des montants.
    4. **Atteinte du `0,00 €` :** Jauge en temps réel **`Restant à répartir : X €`** guidant l'utilisateur jusqu'à `0,00 €` (avec bouton raccourci *« Mettre le reste en Épargne »* si un reliquat subsiste).
  * **Feedback célébratoire :** Dès que `remainingToAllocate === 0` à l'issue de l'onboarding (ou lors de la toute première validation à `0 €`), déclencher une **micro-animation / pluie de confettis** légère (CSS/Canvas sans dépendance lourde) et un écran de félicitations (*« Bravo ! Ton premier Budget Base Zéro est prêt »*) redirigeant vers l'onglet **Budget** en mode `Essentiel`.
  * **Option « Passer » :** Conserver un bouton discret *« Configurer plus tard »* pour ne jamais bloquer l'utilisateur.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend :** Tests d'intégration sur `OnboardingWizard.tsx` (enchaînement des 4 étapes, calcul en direct du `Restant à répartir`, raccourci *Mettre le reste en Épargne* pour atteindre `0 €`, déclenchement de l'état célébratoire, bouton *Passer*, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 48 : Série de Saisie (Streak) & Bilans Hebdomadaires Bienveillants *(Gamification & Rétention Douce)*

- [x] **Backend (`streak.service.ts`, `analytics.controller.ts`, `budget.routes.ts`) :**
  * Créer `streak.service.ts` calculant sans culpabilisation :
    * **Série hebdomadaire / mensuelle :** nombre de semaines consécutives avec au moins une saisie active ou un budget maintenu dans le vert (*« 3e semaine dans le vert »*), et nombre de mois consécutifs où le budget global est respecté (*« Budget respecté 2 mois de suite »*).
    * **Bilan hebdomadaire synthétique :** dépenses de la semaine en cours vs moyenne hebdomadaire du cycle, enveloppe la mieux maîtrisée et reste à dépenser par jour actualisé.
  * Exposer `GET /api/budgets/:budgetId/streak` (protégé par JWT et appartenance au budget).
- [x] **Frontend (`StreakBadgeCard.tsx`, `WeeklyRecapSheet.tsx`, `App.tsx`) :**
  * **`StreakBadgeCard.tsx` :** Petit badge/carte motivante et bienveillante (sans rouge punitif ni perte brutale de score ; en cas de dépassement, afficher un message constructif *« Nouveau départ cette semaine »*).
  * **`WeeklyRecapSheet.tsx` :** Tiroir de bilan hebdomadaire accessible au tap sur le badge de série, affichant le résumé de la semaine écoulée et les encouragements.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests unitaires sur `streak.service.ts` (calcul des semaines consécutives, mois respectés, cas limites sans transactions) + test API Supertest sur `GET /api/budgets/:budgetId/streak`.
  * **Nouveaux tests Frontend :** Tests de rendu et d'interaction sur `StreakBadgeCard` et `WeeklyRecapSheet` (modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 49 : Export & Portabilité Rassurante *(Souveraineté des Données CSV / JSON en 1 Clic)*

- [x] **Backend (`export.controller.ts`, `export.service.ts`, `budget.routes.ts`) :**
  * Étendre l'export existant pour proposer un **export complet et portable** de l'espace budgétaire (ou de tout le compte utilisateur) :
    * **Export CSV** propre (encodage UTF-8 avec BOM pour Excel/Numbers, séparateur `;` ou `,`, colonnes normalisées : date, type, libellé, enveloppe/catégorie, montant, payé par, tags).
    * **Export JSON complet** (`GET /api/budgets/:budgetId/export?format=json`) incluant métadonnées du budget, périodes, enveloppes, transactions, objectifs d'épargne et comptes patrimoniaux, afin de garantir une **réversibilité totale**.
- [x] **Frontend (`ExportActionsCard.tsx`, `ProfileSheet.tsx` / `BudgetSettingsSheet.tsx`) :**
  * Mettre en avant la **souveraineté des données** dans `ExportActionsCard.tsx` et dans les paramètres du profil/budget avec un message rassurant (*« Vos données vous appartiennent — Exportez-les à tout moment sans frais »*).
  * Proposer deux boutons d'action directs en **1 clic** : **`Exporter en CSV (Excel)`** et **`Exporter en JSON (Sauvegarde complète)`**, avec feedback visuel de téléchargement réussi.
  * Supporter intégralement les **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :** Tests API Supertest sur `GET /api/budgets/:budgetId/export?format=csv` et `?format=json` (vérification des en-têtes `Content-Disposition`, `Content-Type`, structure JSON et échappement CSV).
  * **Nouveaux tests Frontend :** Tests de rendu et de déclenchement du téléchargement sur `ExportActionsCard` (modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 50 : Saisie Vocale & Langage Naturel dans le Quick-Add (100 % Local) *(Zéro Friction & Rétention Quotidienne)*

- [x] **Moteur de Parsing 100 % Local (`frontend/src/utils/parseNaturalExpense.ts`) :**
  * Créer une fonction pure et déterministe `parseNaturalExpense(input, context)` (zéro appel réseau, zéro coût serveur, fonctionnement 100 % hors-ligne) prenant en entrée la phrase libre et le contexte actif (`envelopes`, `suggestions`, `members`, `isSharedBudget`, `referenceDate`) et retournant `{ amount?, label?, envelopeId?, envelopeMatchedBy?, date?, paidByUserId?, tags?, rawInput }`.
  * **Extraction du montant (`amount`) :** supporter tous les formats écrits et dictés en français (`42,50 €`, `42.50`, `42 euros 50`, `42€50`, `15 euros`, `15 euro`, `15 balles`, `9,90`, montants entiers et décimaux), avec normalisation virgule/point et suppression propre du segment extrait.
  * **Extraction de la date (`date`) :** reconnaître les expressions relatives (`aujourd'hui`, `hier`, `avant-hier`) et les jours de la semaine récents (ex. `lundi`, `samedi`) pour calculer la date cible au format `YYYY-MM-DD`.
  * **Détection intelligente de l'enveloppe (`envelopeId`) à 2 niveaux :**
    * *Niveau 1 — Correspondance directe :* comparaison insensible à la casse et aux accents (`NFD`) entre les mots de la phrase et les noms des `envelopes` actives (y compris correspondances partielles / singulier-pluriel, ex. *« course »* → *« Courses »*, *« resto »* → *« Restaurants »*).
    * *Niveau 2 — Fallback sur l'historique (`suggestions`) :* si aucune enveloppe n'est nommée explicitement (ex. *« 42,50 euros Carrefour »*), rechercher le marchand/libellé dans `suggestions` (auto-complétion existante) pour pré-sélectionner automatiquement l'enveloppe habituellement associée.
  * **Extraction des tags (`tags`) :** détecter les hashtags (`#vacances`, `#pro`) et les retirer du libellé final.
  * **Détection du payeur en budget commun (`paidByUserId`) :** si `isSharedBudget` est actif, reconnaître les tournures `payé par <Prénom>` / `par <Prénom>` et faire correspondre au membre concerné dans `members`.
  * **Nettoyage du libellé (`label`) :** retirer les segments déjà consommés (montant, date, nom d'enveloppe, tags, payeur) ainsi que les mots de liaison orphelins en début/fin de chaîne (`à`, `au`, `aux`, `chez`, `pour`, `dans`, `de`, `du`, `en`, `le`, `la`, `les`, `un`, `une`), puis appliquer une capitalisation propre (ex. *« 42 euros 50 chez Carrefour courses hier »* → `Carrefour`).
- [x] **Hook de Dictée Vocale (`frontend/src/hooks/useSpeechRecognition.ts`) :**
  * Encapsuler l'API native `window.SpeechRecognition || window.webkitSpeechRecognition` configurée en français (`lang = 'fr-FR'`, `interimResults = true`, `continuous = false`).
  * Exposer un état clair : `{ isSupported, isListening, transcript, interimTranscript, error, startListening, stopListening, resetTranscript }`.
  * Gérer proprement tous les cas d'erreur et de cycle de vie :
    * **Dégradation élégante :** `isSupported === false` sur les navigateurs non compatibles (ex. Firefox) → le bouton micro est masqué tout en laissant le champ texte libre 100 % fonctionnel.
    * **Gestion des erreurs :** `not-allowed` / `service-not-allowed` (message pédagogique invitant à autoriser le micro ou à utiliser la saisie texte), `no-speech` (aucune voix détectée), `network` (indication claire si la dictée OS nécessite du réseau, rappelant que la saisie texte fonctionne hors-ligne).
    * **Nettoyage automatique :** arrêt propre (`abort()` / `stop()`) lors de la fermeture du `BottomSheet` ou du démontage du composant.
- [x] **Intégration UI Mobile-First dans `QuickAddExpenseSheet.tsx` :**
  * Ajouter en haut du tiroir une barre compacte **« Saisie express (voix ou texte) »** contenant :
    * un champ texte libre (placeholder *« Ex. 42,50 € Carrefour courses hier »*) déclenchant le parsing à la validation (`Entrée` ou bouton `Appliquer`) ou à la fin de la dictée,
    * un bouton tactile **Micro (`🎤`)** (≥ `44px × 44px`, `aria-label="Dicter une dépense"`) avec retour haptique (`triggerHaptic`), animation pulsante rouge en cours d'écoute et affichage en direct de la transcription intermédiaire (`interimTranscript`).
  * **Pré-remplissage transparent (jamais de soumission automatique) :** appliquer les valeurs extraites dans les champs existants (`amountInput`, `label`, `selectedEnvelopeId`, `date`, `paidByUserId`, `tags`) et afficher sous la barre des **puces récapitulatives discrètes** (*« Détecté : 42,50 € · 🛒 Courses · Hier »*) avec possibilité d'ajuster chaque champ ou d'effacer en 1 tap avant d'appuyer sur **Ajouter**.
  * Supporter intégralement les **modes clair et sombre** et l'accessibilité (`aria-live="polite"` pour le statut d'écoute et les champs détectés).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests unitaires (`parseNaturalExpense.test.ts`) :** couverture exhaustive des formats de montants (`42,50 €`, `42.50`, `42 euros 50`, `42€50`, `15 balles`), dates relatives (`hier`, `avant-hier`), matching d'enveloppes (direct + sans accent + fallback via `suggestions`), extraction de `#tags`, `payé par <Prénom>` en budget commun, nettoyage des mots de liaison et phrases incomplètes/vides.
  * **Nouveaux tests UI (`quickAddVoice.test.tsx`) :** mock de `SpeechRecognition` (écoute, transcription intermédiaire et finale, erreur `not-allowed`, navigateur non supporté masquant le micro), saisie texte libre pré-remplissant le formulaire `QuickAddExpenseSheet` (modes clair et sombre) et vérification qu'aucune soumission automatique n'a lieu sans validation utilisateur.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 51 : Restauration & Import de Sauvegarde JSON *(Souveraineté & Réversibilité Totale des Données)*

- [x] **Évolution rétrocompatible du format d'export JSON (`export.controller.ts`) :**
  * Inclure également les comptes patrimoniaux (`AssetAccountModel` : comptes, `history[]`, `operations[]`) dans `exportBudgetJson` (champ `assets[]`, avec `schemaVersion: 2` tout en restant 100 % rétrocompatible avec les sauvegardes `schemaVersion: 1` où `assets` est absent).
- [x] **Backend — Validation Zod, Remapping d'Identifiants & Service de Restauration (`jsonImport.service.ts`, `export.controller.ts`, `routes/`) :**
  * Créer un schéma Zod strict (`budgetBackupImportSchema`) validant :
    * `schemaVersion` (`1` ou `2`, rejet clair HTTP `400` si version non supportée),
    * la structure complète de `budget`, `periods[]`, `envelopes[]`, `transactions[]`, `goals[]` (avec `withdrawals[]`) et `assets[]` optionnel (avec `history[]` et `operations[]`),
    * les garde-fous de taille et d'intégrité (limite de payload JSON dédiée ex. `10 Mo`, nombre maximum de documents par collection, validation des montants finis, dates ISO valides, énumérations `pillar`, `type`, `category`, `recurrenceFrequency`, `rolloverMode`, protection contre les clés MongoDB interdites `$` / `.`).
  * Créer le service `jsonImport.service.ts` supportant **2 modes de restauration** :
    1. **`create_new` *(Recommandé / Par défaut)* :** crée un nouvel espace budgétaire (`BudgetModel`) appartenant à l'utilisateur connecté (`ownerId = req.user.id`, nom personnalisable ou `<Nom d'origine> (Restauré)`), sans jamais toucher aux budgets existants.
    2. **`replace_existing` *(Avancé, réservé au `owner` du budget cible)* :** remplace intégralement le contenu d'un budget existant (suppression atomique des `TransactionModel`, `EnvelopeModel`, `SavingsGoalModel`, `AssetAccountModel` et `BudgetPeriodModel` cibles puis réinsertion des données restaurées, avec confirmation explicite requise).
  * **Remapping déterministe de tous les `ObjectId` (zéro collision entre comptes ou environnements) :**
    * Générer des tables de correspondance (`Map<oldId, newObjectId>`) pour `budgetId`, `periodId`, `assetAccountId`, `goalId`, `envelopeId` (y compris les liens croisés : `Envelope.previousEnvelopeId` pour la chaîne de rollover, `Envelope.linkedGoalId`, `SavingsGoal.assetAccountId`, `Transaction.envelopeId`, `Transaction.budgetPeriodId`, `Transaction.splitGroupId`, et `AssetAccount.operations[].counterpartyId`).
    * **Résolution sécurisée des membres (`ownerId`, `memberId`, `authorId`, `paidByUserId`) :** rattacher par défaut à l'utilisateur effectuant la restauration (ou faire correspondre aux membres existants du budget cible en mode `replace_existing` si leur identifiant/e-mail coïncide), sans jamais exposer ni injecter d'utilisateurs tiers arbitraires.
  * **Recalcul d'intégrité post-import :**
    * Exécuter `recalculatePeriodSummary` sur chaque période restaurée et `recalculateSavingsGoalCurrentAmount` sur chaque objectif d'épargne afin de garantir une cohérence mathématique parfaite (`remainingToAllocate`, `remainingToLive`, `spentOrPaidAmount`, `currentAmount`).
  * **Gestion atomique / Rollback en cas d'erreur :**
    * Utiliser une transaction MongoDB si le déploiement est en Replica Set, ou un mécanisme de nettoyage compensatoire fiable (suppression du budget nouvellement créé en cas d'échec intermédiaire en mode `create_new`) afin de ne jamais laisser un budget partiellement importé.
  * **Endpoints API protégés par JWT & Rate-Limiting :**
    * `POST /api/budgets/import/json/preview` : valide le fichier côté serveur sans rien écrire en base et retourne un résumé détaillé (`budgetName`, `schemaVersion`, `exportedAt`, compteurs `periodsCount`, `envelopesCount`, `transactionsCount`, `goalsCount`, `assetsCount`, plage de dates couverte et éventuels avertissements de compatibilité).
    * `POST /api/budgets/import/json` (mode `create_new`, ou `POST /api/budgets/:budgetId/import/json` en mode `replace_existing` protégé par `assertBudgetAccess` avec rôle `owner`) avec middleware anti-abus dédié (`importRateLimiter`).
- [x] **Frontend — Tiroir de Restauration JSON (`JsonImportSheet.tsx`, `ExportActionsCard.tsx`, `BudgetSettingsSheet.tsx`, `export.service.ts`) :**
  * Ajouter une action **`Importer / Restaurer une sauvegarde (.json)`** dans `ExportActionsCard.tsx` et dans `BudgetSettingsSheet.tsx` (et/ou `BudgetSwitcherOverlay` pour restaurer directement en nouvel espace).
  * Construire **`JsonImportSheet.tsx`** (parcours guidé Mobile-First en 3 étapes, compatible **modes clair et sombre**) :
    1. **Sélection du fichier `.json` :** zone de sélection tactile (`<input type="file" accept="application/json,.json" />`), lecture et pré-validation locale (JSON valide, taille max, présence de `schemaVersion`) avec message d'erreur clair si le fichier est corrompu ou au mauvais format.
    2. **Aperçu & Choix du mode :** appel à `/preview` affichant la carte récapitulative du backup (nom, date d'export, nombre de mois, d'enveloppes, de transactions, d'objectifs et de comptes patrimoniaux), champ de renommage optionnel, et sélecteur tactile entre :
       * **Créer un nouvel espace budgétaire** *(badge Recommandé — sans risque)*,
       * **Remplacer l'espace actuel** *(avertissement rouge explicite + case/saisie de confirmation obligatoire)*.
    3. **Confirmation & Redirection :** indicateur de progression pendant la restauration, écran de succès récapitulant les éléments restaurés, invalidation des caches TanStack Query (`['budgets']`, `['period']`, `['envelopes']`, `['goals']`, `['net-worth']`, `['analytics']`) et bascule automatique sur le budget restauré.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/jsonImport.test.ts`) :**
    * Test **aller-retour complet (*round-trip*)** : `exportBudgetJson` → `POST /api/budgets/import/json` (`create_new`) puis vérification de l'intégrité de toutes les collections (périodes, enveloppes, chaîne `previousEnvelopeId` de rollover, `linkedGoalId`, transactions simples et fractionnées `splitGroupId`, remboursements, tags, objectifs + retraits, comptes patrimoniaux `assets` + `operations`, recalculs `remainingToLive` et `remainingToAllocate`).
    * Tests de rétrocompatibilité `schemaVersion: 1` (sans `assets`) et rejet `400` sur version inconnue, JSON invalide, montants/dates invalides ou injection `$`.
    * Tests du mode `replace_existing` (contrôle d'accès `owner` uniquement → `403` pour `editor`/`viewer`, remplacement propre sans doublons).
    * Tests de `/preview` (zéro écriture en base) et du contrôle JWT (`401`).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/jsonImport.test.tsx`) :**
    * Sélection d'un fichier `.json` valide et invalide, affichage de l'aperçu, bascule `create_new` vs `replace_existing` (blocage tant que la confirmation n'est pas validée), déclenchement de la restauration, invalidation des caches et vérification des **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 52 : Scénarios & Modèles de Budget (« Mois Normal », « Mois Serré », « Vacances ») *(Adaptabilité & Revenus Variables)*

- [x] **Modèle de Données (`backend/src/models/BudgetTemplate.model.ts`) :**
  * Créer la collection dédiée `BudgetTemplateModel` rattachée à `budgetId` (index `{ budgetId: 1, name: 1 }`) contenant :
    * `budgetId` (`ObjectId`, ref `Budget`, requis),
    * `name` (`string`, trim, max 60 car., requis, ex. *« Mois Normal »*, *« Mois Serré »*, *« Vacances »*),
    * `icon` (`string`, emoji par défaut `'🎭'`),
    * `color` (`string`, couleur d'accentuation parmi la palette Eparnio),
    * `description` (`string`, optionnel, max 160 car.),
    * `items[]` : tableau structuré des dotations fixes incluses dans le scénario :
      * `pillar`: `'variable_envelope' | 'savings'` (exclusion stricte de `income` et `fixed_charge`),
      * `name`: `string` (nom de référence de l'enveloppe, utilisé avec normalisation sans casse/accents pour le rapprochement multi-mois),
      * `icon`: `string`,
      * `color`: `string`,
      * `allocatedAmount`: `number` (`>= 0`, montant fixe en euros),
      * `linkedGoalId?`: `ObjectId` (pour les items `savings` rattachés à un `SavingsGoal` existant),
      * `rolloverEnabled?`: `boolean` et `rolloverMode?`: `'positive_only' | 'both'` (pour les items `variable_envelope`),
      * `order`: `number`.
    * `createdBy` (`ObjectId`, ref `User`), `createdAt`, `updatedAt`.
  * Exposer le helper `toBudgetTemplateResponse` retournant les champs normalisés et le total prévisionnel calculé (`totalVariableAmount`, `totalSavingsAmount`, `totalAllocatedAmount`).
- [x] **Backend — Service Métier, Dry-Run & Application Atomique (`backend/src/services/budgetTemplate.service.ts`) :**
  * **Création depuis un mois existant (*Snapshot en 1 tap*) :** fonction `buildTemplateItemsFromPeriod(budgetId, periodId)` capturant automatiquement toutes les enveloppes `variable_envelope` et `savings` de la période cible (noms, icônes, couleurs, `allocatedAmount`, `linkedGoalId`, options de rollover, `order`).
  * **Algorithme de rapprochement & d'application (`previewOrApplyTemplate(budgetId, periodId, templateId, { dryRun })`) :**
    * **Rapprochement déterministe :** faire correspondre chaque item du scénario aux enveloppes de la période cible par `linkedGoalId` (en priorité pour `savings`), puis par `(pillar, nom normalisé NFD sans accents/casse)`.
    * **Enveloppes présentes dans le scénario et dans le mois :** mettre à jour uniquement `allocatedAmount` (et optionnellement `icon`/`color`/`rolloverEnabled`/`rolloverMode` si demandé) sans **jamais** modifier `spentOrPaidAmount` ni `rolloverAmount`. Si `newAllocatedAmount < spentOrPaidAmount`, signaler un avertissement explicite (`exceedsSpent: true`) dans le diff.
    * **Enveloppes présentes dans le scénario mais absentes du mois :** créer automatiquement l'enveloppe (`variable_envelope` ou `savings`, avec vérification que `linkedGoalId` existe encore dans le budget) sur la période cible.
    * **Enveloppes présentes dans le mois (`variable_envelope` ou `savings`) mais absentes du scénario :** **ne jamais les supprimer** (préservation totale des transactions, de l'historique et du `rolloverAmount`) ; passer leur `allocatedAmount` à **`0 €`** (avec flag `resetToZero: true` dans le diff et avertissement si `spentOrPaidAmount > 0`).
    * **Invariants protégés :** ne jamais toucher aux piliers `income` et `fixed_charge`, ni aux transactions existantes, ni aux `rolloverAmount` de la période active.
    * **Mode `dryRun: true` (Aperçu Avant / Après) :** exécuter toute la simulation en mémoire sans aucune écriture en base et retourner :
      * `changes[]` (statut `'updated' | 'created' | 'reset_to_zero' | 'unchanged'`, `previousAmount`, `newAmount`, `deltaAmount`, `spentOrPaidAmount`, `exceedsSpent`),
      * `summaryBefore` et `summaryAfter` (`plannedEnvelopes`, `plannedSavings`, `remainingToAllocate`, `remainingToLive`),
      * `warnings[]` (enveloppes dont le nouveau plafond passe sous le déjà dépensé ou objectifs supprimés).
    * **Mode `dryRun: false` (Application réelle) :** appliquer les mises à jour/créations, recalculer `recalculatePeriodSummary(periodId)` (équilibre Base Zéro & Reste à vivre) et déclencher la propagation dynamique de `rolloverAmount` vers les périodes suivantes chaînées ($M+1, M+2\dots$) si elles existent déjà.
- [x] **Backend — Contrôleur, Validation Zod & Routes API (`budgetTemplate.controller.ts`, `budget.routes.ts`, `period.routes.ts`) :**
  * Valider tous les payloads avec Zod (`createBudgetTemplateSchema`, `updateBudgetTemplateSchema`, `applyBudgetTemplateSchema`) : montants finis `>= 0`, pilier limité à `variable_envelope | savings`, limite raisonnable d'items par scénario (ex. max 100).
  * Exposer les endpoints protégés par JWT et `assertBudgetAccess` (lecture pour `owner`/`editor`/`viewer`, écriture/application pour `owner`/`editor`) :
    * `GET /api/budgets/:budgetId/templates` : lister les scénarios du budget.
    * `POST /api/budgets/:budgetId/templates` : créer un scénario (manuellement via `items[]` ou en 1 tap depuis `sourcePeriodId`).
    * `PATCH /api/budgets/:budgetId/templates/:templateId` : renommer, modifier l'icône/couleur/description ou ajuster les dotations `items[]`.
    * `DELETE /api/budgets/:budgetId/templates/:templateId` : supprimer un scénario (sans impacter les périodes passées).
    * `POST /api/periods/:periodId/apply-template` : corps `{ templateId, dryRun?: boolean }` (prévisualisation Avant/Après ou application immédiate).
  * Intégrer également l'export/import des `templates[]` dans `exportBudgetJson` / `jsonImport.service.ts` (compatibilité totale avec la souveraineté des données de l'Étape 51).
- [x] **Frontend — Service API & Tiroirs Mobile-First (`budgetTemplate.service.ts`, `BudgetTemplatesSheet.tsx`, `BudgetTemplateFormSheet.tsx`, `ApplyTemplatePreviewSheet.tsx`) :**
  * **`BudgetTemplatesSheet.tsx` (Liste & Gestion) :**
    * Afficher les cartes des scénarios enregistrés (emoji, nom, total Enveloppes + Épargne, nombre de postes) avec actions rapides **Appliquer**, **Modifier** et **Supprimer**, ainsi qu'un état vide pédagogique (*« Créez des scénarios Mois Normal, Mois Serré ou Vacances pour adapter votre budget en 1 tap »*).
    * Bouton principal **`📸 Enregistrer ce mois comme scénario`** (pré-remplit instantanément le formulaire avec les enveloppes variables et l'épargne du mois actif) et bouton secondaire **`+ Créer de zéro`**.
  * **`BudgetTemplateFormSheet.tsx` (Création / Édition) :**
    * Saisie du nom, emoji, couleur, description optionnelle, et liste éditable des postes (`Enveloppes variables` et `Épargne mensuelle`) avec saisie tactile des montants fixes (€) via `NumericKeypad` et total live en pied de formulaire.
  * **`ApplyTemplatePreviewSheet.tsx` (Aperçu Avant / Après obligatoire) :**
    * Appel automatique à `POST /api/periods/:periodId/apply-template` avec `dryRun: true`.
    * Carte synthèse **Avant → Après** sur le **Reste à répartir (Base Zéro)** et le **Reste à vivre**.
    * Liste claire du diff par poste : hausses/baisses (`400 € → 300 €`), créations (`+ Nouvelle enveloppe`), mises à zéro (`→ 0 € · conservée`) et badges d'alerte orange si une enveloppe a déjà dépensé plus que le nouveau plafond.
    * Bouton bleu pleine largeur **`Appliquer ce scénario`** avec invalidation des caches TanStack Query (`['period']`, `['envelopes']`, `['analytics']`, `['goals']`, `['calendar']`).
  * **Points d'entrée intégrés dans l'application :**
    * Pilule **`🎭 Scénarios`** dans l'onglet **Enveloppes** (en tête de la section *Les enveloppes*),
    * Sélecteur optionnel **« Appliquer un scénario au mois suivant »** à l'**Étape 3 de `MonthClosingWizard.tsx`** (Rituel de clôture de fin de mois),
    * Entrée **« Scénarios de budget »** dans `BudgetSettingsSheet.tsx`.
  * Supporter intégralement les **modes clair et sombre** et les cibles tactiles Mobile-First (`≥ 44px`).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/budgetTemplate.test.ts`) :**
    * CRUD complet `/api/budgets/:budgetId/templates` (création manuelle, création par snapshot `sourcePeriodId`, édition, suppression, contrôle d'accès JWT & rôles `viewer` → `403`).
    * Tests unitaires et API de `apply-template` : mode `dryRun: true` (zéro écriture en base), mise à jour `variable_envelope` + `savings`, création des enveloppes manquantes, mise à `0 €` des enveloppes absentes du scénario **sans suppression ni perte de transactions**, alerte `exceedsSpent`, non-altération de `income`/`fixed_charge`/`rolloverAmount`, recalcul `remainingToAllocate` & `remainingToLive`, et propagation rollover $M \rightarrow M+1$.
  * **Nouveaux tests Frontend (`frontend/src/__tests__/budgetTemplates.test.tsx`) :**
    * Rendu de `BudgetTemplatesSheet` (état vide + liste), création en 1 tap depuis le mois actuel, affichage du diff Avant/Après dans `ApplyTemplatePreviewSheet` (y compris badge `→ 0 €` et alerte `exceedsSpent`), confirmation d'application, intégration dans `MonthClosingWizard`, et vérification des **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 53 : Synchronisation Temps Réel (SSE) & Notifications d'Activité en Budget Commun *(100 % Gratuit & Zéro Service Tiers)*

- [x] **Backend — Gestionnaire Temps Réel SSE (`backend/src/services/realtime.service.ts`) :**
  * Créer un service en mémoire léger (zéro dépendance payante) gérant les abonnés par espace budgétaire (`Map<budgetId, Set<RealtimeClient>>`) avec limite de sécurité par utilisateur (ex. max 5 connexions simultanées) et nettoyage automatique sur `req.on('close')`.
  * **Compatibilité Reverse Proxy / Render / Cloudflare :**
    * Configurer les en-têtes SSE stricts : `Content-Type: text/event-stream; charset=utf-8`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, `X-Accel-Buffering: no`, appel immédiat à `res.flushHeaders()` et exclusion explicite de toute compression HTTP sur le flux.
    * Envoyer un **heartbeat** (`: ping\n\n`) toutes les **25 secondes** pour éviter les coupures d'inactivité des proxies (Render / Nginx / Cloudflare).
  * Exposer `emitBudgetEvent(budgetId, payload)` diffusant un événement structuré (`type`, `budgetId`, `periodId?`, `actorUserId`, `actorName`, `summary`, `invalidateKeys[]`, `timestamp`) et `disconnectUserFromBudget(budgetId, userId)` appelé immédiatement lors du retrait d'un membre (`DELETE /api/budgets/:id/members/:userId`).
- [x] **Backend — Route SSE Sécurisée & Émission sur les Mutations (`realtime.controller.ts`, `budget.routes.ts`, contrôleurs métier) :**
  * Exposer `GET /api/budgets/:budgetId/events` protégé par JWT (`Authorization: Bearer`, jamais de token dans l'URL) et `assertBudgetAccess`, actif sur **tous les budgets** (`personal` pour la synchro multi-appareils et `shared` pour le foyer).
  * Émettre `emitBudgetEvent` (de manière non bloquante) après les mutations clés : création/modification/suppression/fractionnement/import de transactions, création/modification/pointage d'enveloppes ou charges fixes, versements/retraits sur objectifs d'épargne, application d'un scénario, clôture de mois et gestion des membres.
- [x] **Backend — Notifications Push d'Activité Partagée (`User.model.ts`, `pushNotification.service.ts`) :**
  * Ajouter `sharedActivityAlertEnabled: boolean` (défaut **`true`**) dans `User.notificationPreferences` (exposé dans `GET/PATCH /api/notifications/preferences`).
  * Lors d'une mutation clé sur un budget **`shared`**, envoyer en asynchrone (*fire-and-forget*, sans jamais ralentir la réponse API) une notification Web Push (via `web-push` / VAPID déjà en place à l'Étape 38) aux autres membres du budget (`member.userId !== actorUserId`) ayant `sharedActivityAlertEnabled: true`, avec message regroupé pour les opérations par lot (import CSV, ticket fractionné) et URL cible ouvrant l'onglet concerné.
- [x] **Frontend — Client SSE Résilient & Synchro TanStack Query (`useBudgetRealtimeSync.ts`, `RealtimeToast.tsx`, `ProfileSheet.tsx`, `App.tsx`) :**
  * Implémenter `useBudgetRealtimeSync(budgetId, enabled)` utilisant `fetch()` + `ReadableStream` (pour transmettre le header `Authorization: Bearer` en toute sécurité) avec :
    * **Reconnexion automatique** avec backoff exponentiel (`1s → 2s → 4s → max 30s`) en cas de coupure réseau ou redémarrage Render,
    * **Gestion `visibilitychange` & `online` :** fermeture propre via `AbortController` lors de la mise en arrière-plan mobile et reconnexion + rafraîchissement immédiat des requêtes actives au retour au premier plan.
  * À la réception d'un événement : invalider automatiquement les clés TanStack Query listées (`['period']`, `['envelopes']`, `['analytics']`, `['goals']`, `['calendar']`, `['net-worth']`) et, si `actorUserId !== currentUser.id`, afficher un **toast discret non intrusif** (`RealtimeToast.tsx`, ex. *« Alex a ajouté 38,00 € dans 🛒 Courses »*, compatible **modes clair et sombre**).
  * Ajouter le 4e interrupteur **`Activité du budget commun`** (activé par défaut) dans la section *Notifications & Rappels* de `ProfileSheet.tsx`.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/realtime.test.ts`) :** tests unitaires sur `realtime.service.ts` (diffusion, filtrage par `budgetId`, limite de connexions, déconnexion forcée d'un membre retiré, heartbeat), tests API sur `GET /api/budgets/:budgetId/events` (en-têtes SSE anti-buffering, JWT `401`, accès `403`), et tests de déclenchement des notifications Push d'activité partagée (`sharedActivityAlertEnabled` true/false, exclusion de l'auteur).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/realtimeSync.test.tsx`) :** mock de flux SSE (`ReadableStream`), invalidation automatique TanStack Query, affichage du `RealtimeToast` uniquement pour un autre membre, reconnexion sur `visibilitychange`, interrupteur `ProfileSheet` en modes clair et sombre.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 54 : Règles d'Auto-Catégorisation (`Payee Rules`) pour l'Import CSV & la Saisie *(Zéro Friction & Tri Automatique)*

- [x] **Modèle de Données (`backend/src/models/PayeeRule.model.ts`) :**
  * Créer la collection `PayeeRuleModel` rattachée à `budgetId` (index `{ budgetId: 1, order: 1 }`) contenant :
    * `budgetId` (`ObjectId`, ref `Budget`, requis),
    * `pattern` (`string`, trim, 1 à 80 car., requis — texte simple sans regex libre pour éviter tout risque ReDoS),
    * `matchType`: `'contains' | 'starts_with' | 'exact'` (défaut `'contains'`, comparaison insensible à la casse et aux accents NFD),
    * `transactionType`: `'all' | 'expense' | 'income'` (défaut `'all'`),
    * `targetEnvelopeName?` (`string`, nom de référence de l'enveloppe variable pour survivre automatiquement à la reconduction mensuelle),
    * `renameLabel?` (`string`, libellé propre de remplacement, max 80 car.),
    * `addTags`: `string[]` (normalisés en minuscules, max 5 tags),
    * `autoExcludeFromImport`: `boolean` (défaut `false` — permet d'ignorer automatiquement les virements internes ou mouvements techniques lors de l'import CSV),
    * `isActive`: `boolean` (défaut `true`),
    * `order`: `number` (détermine la priorité : la première règle active correspondante s'applique),
    * `createdBy` (`ObjectId`, ref `User`), `createdAt`, `updatedAt`.
- [x] **Backend — Contrôleur, Validation Zod & Routes API (`payeeRule.controller.ts`, `budget.routes.ts`) :**
  * Valider les payloads avec Zod (pattern non vide, au moins une action définie parmi `targetEnvelopeName`, `renameLabel`, `addTags` ou `autoExcludeFromImport`, limite max 100 règles par budget).
  * Exposer les endpoints protégés par JWT et `assertBudgetAccess` (lecture pour tous les membres, écriture pour `owner`/`editor`) :
    * `GET /api/budgets/:budgetId/payee-rules` : lister les règles triées par `order`,
    * `POST /api/budgets/:budgetId/payee-rules` : créer une règle,
    * `PATCH /api/budgets/:budgetId/payee-rules/:ruleId` : modifier / activer / désactiver une règle,
    * `DELETE /api/budgets/:budgetId/payee-rules/:ruleId` : supprimer une règle,
    * `PATCH /api/budgets/:budgetId/payee-rules/reorder` : réordonner la priorité des règles.
  * Intégrer `payeeRules[]` dans l'export/import JSON (Étape 51) pour garantir la portabilité complète.
- [x] **Frontend — Moteur Pur d'Évaluation (`frontend/src/utils/applyPayeeRules.ts`) :**
  * Implémenter la fonction pure `applyPayeeRules(rawLabel, transactionType, rules, activeEnvelopes)` (100 % côté client, zéro latence, insensible à la casse et aux accents NFD) retournant la première règle active correspondante et le résultat résolu : `{ matchedRule, resolvedEnvelopeId?, renameLabel?, addTags[], autoExcludeFromImport }`.
  * Fournir un helper `extractSuggestedPattern(rawLabel)` nettoyant les préfixes bancaires courants (`CB `, `PRLV SEPA `, `PAIEMENT PSC `, dates `DD/MM`) pour pré-remplir intelligemment le motif lors de la création d'une règle à la volée.
- [x] **Frontend — Gestion & 3 Points d'Entrée Mobile-First (`PayeeRulesSheet.tsx`, `PayeeRuleFormSheet.tsx`, `CsvImportSheet.tsx`, `QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`) :**
  * **Point d'entrée 1 — Hub complet dans `BudgetSettingsSheet.tsx` → `PayeeRulesSheet.tsx` :**
    * Liste des règles actives/inactives avec résumé visuel (`SI contient "carrefour" → 🛒 Courses · "Carrefour" · #alimentation` ou `🚫 Exclure à l'import`), switch actif/inactif, réordonnancement haut/bas, édition/suppression et champ **« Tester un libellé »** affichant en direct quelle règle se déclenche.
  * **Point d'entrée 2 — À la volée dans la Boîte de Tri CSV (`CsvImportSheet.tsx`) :**
    * Application automatique des règles dès le chargement du CSV/OFX : pré-sélection d'enveloppe, renommage (avec libellé brut affiché en discret dessous), ajout de tags, ou exclusion automatique (`🚫 Exclue par règle`, toujours réactivable en 1 tap), avec badge **`⚡ Règle`**.
    * Bouton discret **`⚡ Créer une règle`** sur chaque ligne classée/exclue manuellement (pré-rempli via `extractSuggestedPattern`) + raccourci **`⚡ Mes règles (N)`** en haut de la boîte de tri.
  * **Point d'entrée 3 — Puce cliquable 1-tap en Saisie Rapide (`QuickAddExpenseSheet.tsx` & `AddExpenseSheet.tsx`) :**
    * Lorsque le libellé saisi ou dicté correspond à une règle active, afficher une **puce cliquable en 1 tap** (ex. **`⚡ Appliquer règle : 🛒 Courses · #alimentation`**) qui applique les champs d'un coup sans jamais écraser silencieusement le travail de l'utilisateur, ainsi qu'un bouton discret **`⚡ Créer une règle`** pour enregistrer une nouvelle règle depuis la saisie.
  * Supporter intégralement les **modes clair et sombre** et les cibles tactiles Mobile-First (`≥ 44px`).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/payeeRule.test.ts`) :** CRUD complet `/api/budgets/:budgetId/payee-rules`, réordonnancement, validation Zod (rejet si aucune action définie), contrôle d'accès JWT & rôles (`viewer` → `403`).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/payeeRules.test.tsx`) :** tests unitaires sur `applyPayeeRules` (`contains`/`starts_with`/`exact`, accents NFD, ordre de priorité, `autoExcludeFromImport`, `extractSuggestedPattern`), tests UI sur `PayeeRulesSheet` (testeur de libellé, création/édition), `CsvImportSheet` (auto-catégorisation + auto-exclusion + création à la volée) et puce 1-tap dans `QuickAddExpenseSheet` en **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 55 : Deep-Link Quick-Add, Web Share Target & Raccourcis PWA *(Intégration Apple Pay / Google Wallet / SMS)*

- [x] **Manifeste PWA & Configuration (`frontend/vite.config.ts`) :**
  * Déclarer `share_target` dans le manifeste `vite-plugin-pwa` :
    * `action: '/quick-add'`, `method: 'GET'`, `params: { title: 'title', text: 'text', url: 'url' }` (permet sur Android/Desktop de partager directement un SMS bancaire ou un reçu texte vers l'icône Eparnio).
  * Déclarer `shortcuts` dans le manifeste PWA :
    * Raccourci **« + Dépense rapide »** pointant vers `/quick-add` (appui long sur l'icône Eparnio sur Android et clic droit sur Desktop ; ignoré sans erreur sur iOS).
  * Vérifier que le fallback SPA (Vercel `vercel.json` / Vite dev) redirige proprement `/quick-add` vers `index.html`.
- [x] **Moteur Pur de Parsing & Persistance Éphémère (`frontend/src/utils/quickAddDeepLink.ts`) :**
  * Implémenter `parseQuickAddUrlParams(pathname, search)` supportant **2 modes complémentaires** :
    1. **Mode structuré (Apple Pay / Raccourcis iOS / URL) :** paramètres `amount` (normalisation virgule/point, nettoyage symboles `€`/`EUR`/espaces, montant fini `> 0`), `label` (max 160 car.), `envelope` (nom d'enveloppe à résoudre insensiblement à la casse/accents), `date` (`YYYY-MM-DD` validé), `tags` (séparés par `,`, max 5 tags normalisés), `notes` (max 300 car.).
    2. **Mode texte libre / Web Share Target :** paramètres `text` et/ou `title` (ex. *« Paiement carte 18,40 EUR chez CARREFOUR »*) passés dans le moteur local `parseNaturalExpense.ts` (Étape 50) afin d'extraire montant, marchand, date relative, enveloppe et `#tags`.
  * **Croisement avec les Règles d'Auto-Catégorisation (`applyPayeeRules.ts`, Étape 54) :** si le libellé extrait matche une règle active du budget, proposer automatiquement la résolution (enveloppe, libellé nettoyé, tags).
  * **Persistance temporaire en `sessionStorage` (`EPARNIO_PENDING_QUICK_ADD_KEY`) :** si l'utilisateur arrive sur `/quick-add?...` alors que sa session JWT est expirée ou verrouillée, conserver le payload en `sessionStorage` et le consommer automatiquement dès la reconnexion (y compris via Face ID / Empreinte).
  * **Sécurité & Hygiène d'URL :**
    * **Jamais de soumission automatique silencieuse :** le deep-link pré-remplit uniquement `QuickAddExpenseSheet` pour une validation explicite en 1 tap par l'utilisateur.
    * Nettoyer immédiatement l'URL via `window.history.replaceState({}, '', '/')` dès que les paramètres sont capturés afin d'éviter toute réouverture intempestive au rechargement.
- [x] **Intégration `App.tsx` & `QuickAddExpenseSheet.tsx` :**
  * Détecter `/quick-add` au montage d'`App.tsx` (ou à la reconnexion depuis `sessionStorage`), basculer sur l'onglet **`Enveloppes`** si nécessaire et ouvrir automatiquement `QuickAddExpenseSheet` avec `initialPrefill`.
  * Étendre `QuickAddExpenseSheet.tsx` pour accepter `initialPrefill?: QuickAddPrefill` (pré-remplissage du montant, libellé, enveloppe résolue, date, tags, notes + affichage d'un discret bandeau *« Pré-rempli depuis votre raccourci »* en **modes clair et sombre**).
- [x] **Guide Intégré « Automatiser avec Apple Pay / Raccourcis » (`ApplePayShortcutGuideSheet.tsx` & `BudgetSettingsSheet.tsx`) :**
  * Ajouter une entrée **`📱 Automatiser avec Apple Pay / Raccourcis`** dans *Paramètres de l’espace → Général → Outils intelligents* (`BudgetSettingsSheet.tsx`).
  * Construire **`ApplePayShortcutGuideSheet.tsx`** (compatible **modes clair et sombre**) présentant :
    * L'URL modèle personnalisée sur le domaine courant (`${window.location.origin}/quick-add?amount=&label=`) avec bouton **« Copier le lien Quick-Add »** (feedback `Copié ✓`),
    * Un bouton **« Tester maintenant »** ouvrant un exemple pré-rempli (`12,50 € · Boulangerie`) pour vérifier le rendu en 1 tap,
    * Un guide pas à pas en 4 étapes claires pour configurer l'automatisation **Raccourcis iOS → Transaction Apple Pay → Ouvrir l'URL** (et une note sur le partage direct + appui long icône sur Android).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/quickAddDeepLink.test.tsx`) :**
    * Tests unitaires sur `parseQuickAddUrlParams` (mode structuré `amount=12,50&label=Boulangerie&tags=pain`, mode `share_target` `text=Paiement 18,40 EUR CARREFOUR`, paramètres invalides/vides ignorés proprement, sauvegarde/consommation `sessionStorage`).
    * Tests UI sur `QuickAddExpenseSheet` avec `initialPrefill` (vérification qu'aucune soumission automatique n'est déclenchée sans clic sur *Ajouter*) et sur `ApplePayShortcutGuideSheet` (copie du lien, bouton *Tester maintenant*, modes clair et sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 56 : Suppression de Compte RGPD & Cascade Sécurisée (`DELETE /api/auth/me`) *(Conformité RGPD & Stores)*

- [x] **Backend — Service de Suppression de Compte (`backend/src/services/accountDeletion.service.ts`) :**
  * Créer `deleteUserAccountCascade(userId)` gérant proprement tous les cas métier :
    1. **Budgets personnels (`personal`) ou budgets sans autre membre actif :** suppression en cascade intégrale de toutes les collections liées (`TransactionModel`, `EnvelopeModel`, `SavingsGoalModel`, `AssetAccountModel`, `BudgetPeriodModel`, `BudgetTemplateModel`, `PayeeRuleModel`, puis `BudgetModel`).
    2. **Budgets partagés (`shared`) où l'utilisateur est `editor` ou `viewer` :** retrait de l'utilisateur de `budget.members[]` sans supprimer le budget ni altérer l'historique comptable du foyer.
    3. **Budgets partagés (`shared`) où l'utilisateur est `owner` avec d'autres membres actifs :** **transfert automatique de propriété** au premier membre restant (en priorité un `editor`, sinon un `viewer`) qui devient `owner` (`budget.ownerId` + rôle `owner` dans `members[]`), puis retrait de l'utilisateur supprimé.
    4. **Nettoyage personnel & temps réel :** suppression des abonnements Push (`PushSubscriptionModel.deleteMany({ userId })`), fermeture immédiate des connexions SSE actives (`disconnectUserFromBudget`), puis suppression définitive du document `UserModel` (e-mail, `passwordHash`, `recoveryKeyHash`, `webauthnCredentials`, préférences).
  * Retourner un résumé chiffré (`deletedBudgetsCount`, `transferredBudgetsCount`, `leftSharedBudgetsCount`).
- [x] **Backend — Endpoint Sécurisé (`auth.controller.ts`, `auth.routes.ts`) :**
  * Exposer `DELETE /api/auth/me` protégé par `requireAuth` et `authRateLimiter`.
  * Valider le corps avec Zod (`deleteAccountSchema`) exigeant :
    * `currentPassword` (vérifié via `bcryptjs.compare`, HTTP `401` si incorrect),
    * `confirmation: z.literal('SUPPRIMER')` (HTTP `400` sinon).
- [x] **Frontend — Zone Danger dans `ProfileSheet.tsx` (`Sécurité`) & Service (`auth.service.ts`) :**
  * Ajouter `deleteMyAccount({ currentPassword, confirmation })` dans `frontend/src/services/auth.service.ts`.
  * Ajouter une carte **« Supprimer mon compte »** en bas de l'onglet **`Sécurité`** de `ProfileSheet.tsx` (en **modes clair et sombre**) avec :
    * Déploiement sur clic (*« Supprimer définitivement mon compte »*),
    * Avertissement clair (suppression irréversible des budgets personnels ; transfert automatique de propriété des budgets partagés aux autres membres),
    * Saisie du **mot de passe actuel** + champ de confirmation exigeant le mot **`SUPPRIMER`**,
    * Bouton rouge **`Confirmer la suppression définitive`** bloqué tant que les 2 champs ne sont pas valides.
  * Après succès : exécuter `clearSession()`, `setActiveBudgetId(null)`, `queryClient.clear()`, nettoyer le stockage de session et fermer `ProfileSheet` (retour immédiat sur `AuthScreen`).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/accountDeletion.test.ts`) :**
    * Rejet `401` sans JWT ou avec mauvais `currentPassword`, rejet `400` sans `confirmation: 'SUPPRIMER'`.
    * Suppression en cascade d'un budget personnel (vérification `0` document restant dans toutes les collections + `PushSubscriptionModel` + `UserModel`).
    * Transfert automatique de propriété d'un budget `shared` vers un `editor` (qui devient `owner`, budget et données préservés) et retrait simple d'un membre `viewer`.
  * **Nouveaux tests Frontend (`frontend/src/__tests__/accountDeletion.test.tsx`) :**
    * Ouverture de la zone danger dans `ProfileSheet → Sécurité`, blocage du bouton tant que `SUPPRIMER` + mot de passe ne sont pas saisis, appel API `DELETE /api/auth/me` et nettoyage complet de la session, en **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 57 : Optimisation Mobile & Code-Splitting PWA (`React.lazy`, `manualChunks` & Zéro Warning Build) *(Performance 4G & Cache)*

- [x] **Chargement Différé des Vues & Modales Lourdes (`frontend/src/App.tsx`) :**
  * Convertir en `React.lazy()` avec `<Suspense>` les vues secondaires et tiroirs non ouverts au démarrage :
    * Vues analytiques / graphiques : `BudgetCalendarView`, `BudgetPatrimoineView`, `WrappedModal`, `TagDetailModal`.
    * Assistants et tiroirs secondaires : `OnboardingWizard`, `MonthClosingWizard`, `CsvImportSheet`, `BalanceReconcileSheet`, `WhatIfSimulatorSheet`, `GlobalSearchModal`, `ContributionCalculatorSheet`, `InvitePartnerSheet`, `BudgetSettingsSheet`, `ProfileSheet`.
  * Conditionner le montage des modales lazy à leur état d'ouverture (`isOpen && <Suspense fallback={null}>...</Suspense>`) afin que leurs chunks ne soient **jamais téléchargés** tant que l'utilisateur n'ouvre pas la fonctionnalité, tout en affichant un fallback léger discret (skeleton/spinner) pour les vues plein écran (`BudgetCalendarView`, `BudgetPatrimoineView`).
- [x] **Découpage des Chunks Vendors & Cache Longue Durée (`frontend/vite.config.ts`) :**
  * Configurer `build.rollupOptions.output.manualChunks` pour isoler les dépendances stables et éviter de tout re-télécharger à chaque déploiement :
    * `vendor-react` (`react`, `react-dom`),
    * `vendor-query` (`@tanstack/react-query`, `axios`, `zustand`),
    * `vendor-charts` (`recharts`, `d3-*`, `lodash`) — **0 Ko téléchargé au démarrage**,
    * `vendor-icons` (`lucide-react`).
  * Vérifier que `vite-plugin-pwa` (`workbox.globPatterns`) continue de pré-cacher tous les chunks JS générés en arrière-plan afin de préserver un fonctionnement **100 % hors-ligne**.
- [x] **Nettoyage des Warnings Vite (`frontend/src/App.tsx`) :**
  * Supprimer les `import()` dynamiques redondants sur `netWorth.service.ts`, `analytics.service.ts` et `auth.service.ts` (déjà importés statiquement) pour obtenir un build Vite propre sans avertissements.
- [x] **Mesure Avant / Après, Tests & Documentation :**
  * Vérifier au `npm run build --prefix frontend` la réduction significative du chunk principal initial (objectif `< 500 Ko` brut, zéro warning `Some chunks are larger than 500 kB`).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test --prefix frontend && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `README.md`.


---

## Étape 58 : Durcissement Sécurité Production (JWT, `trust proxy` Render, Rate-Limit Global & En-têtes CSP) *(Audit Sécurité)*

- [x] **Backend — Révocation stricte des comptes supprimés & Algorithme JWT épinglé (`backend/src/middlewares/auth.middleware.ts`) :**
  * Dans `resolveAuthenticatedUser`, rejeter immédiatement avec HTTP `401` si `UserModel.findById(authUser.id)` retourne `null` (empêche un ancien JWT d'être accepté après suppression d'un compte via `DELETE /api/auth/me`).
  * Épingler explicitement l'algorithme `{ algorithms: ['HS256'] }` dans `jwt.verify(...)` et `{ algorithm: 'HS256' }` dans `jwt.sign(...)` pour bloquer toute attaque de confusion d'algorithme.
- [x] **Backend — `trust proxy` Render & Rate-Limiter API Global (`backend/src/app.ts`, `backend/src/middlewares/rateLimit.middleware.ts`) :**
  * Configurer `app.set('trust proxy', 1)` dans `createApp()` afin que `req.ip` reflète l'IP réelle du client derrière le reverse proxy Render/Cloudflare (évite qu'un seul utilisateur ne bloque tous les autres sur les rate-limiters).
  * Ajouter un `apiRateLimiter` global souple (ex. `300 requêtes / 15 min` par IP, configurable via `API_RATE_LIMIT_MAX`) monté sur `/api` pour protéger `/search`, `/export`, `/analytics`, `/periods` et `/transactions` contre le flood / DoS.
- [x] **Backend — Audit & Sécurisation des requêtes `$regex` (`backend/src/services/search.service.ts`) :**
  * Vérifier que tout terme utilisateur passé dans une requête MongoDB `$regex` est systématiquement échappé (`escapeRegex`) et borné en longueur pour prévenir tout risque ReDoS.
- [x] **Frontend / Hébergement — En-têtes de Sécurité & CSP (`frontend/vercel.json`) :**
  * Configurer des en-têtes HTTP de sécurité sur le déploiement frontend (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimaliste, et `Content-Security-Policy` compatible PWA / WebAuthn / Web Push / API Render).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/securityHardening.test.ts`) :**
    * Vérifier qu'un JWT valide devient immédiatement rejeté (`401`) dès que le compte est supprimé (`DELETE /api/auth/me`).
    * Vérifier que `trust proxy` résout correctement `X-Forwarded-For` pour isoler les buckets de rate-limiting entre clients distincts.
    * Vérifier l'épinglage `HS256` et le rejet `429` sur dépassement du rate-limiter global.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm test && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `README.md`.


---

## Étape 59 : Suivi & Mise à Jour du Solde du Compte Courant *(Manuel Pur & Confirmation Explicite)*

- [x] **Backend — Compte Courant Principal sur `AssetAccountModel` (`AssetAccount.model.ts`, `netWorth.service.ts`, `netWorth.controller.ts`, `budget.routes.ts`) :**
  * Ajouter le champ booléen optionnel `isCheckingAccount?: boolean` (défaut `false`) sur `AssetAccountModel` (garantit l'unicité avec le Patrimoine sans double comptage).
  * Créer un endpoint dédié (protégé par JWT + `assertBudgetAccess`, lecture pour tous, écriture pour `owner`/`editor`) :
    * `PUT /api/budgets/:budgetId/checking-balance` (corps Zod `{ balance: number, label?: string }`) :
      * Si un compte `isCheckingAccount: true` existe sur le budget, enregistre une opération `type: 'set'` (avec `balanceAfter`, mise à jour de `currentBalance` et ajout d'un point dans `history[]`).
      * Sinon, crée automatiquement un compte `AssetAccountModel` (`name: 'Compte courant'`, `category: 'cash'`, `icon: '🏦'`, `color: '#2563EB'`, `isCheckingAccount: true`, `currentBalance: balance`) avec son premier point d'historique et son opération initiale.
  * Exposer `checkingAccount` (id, nom, `currentBalance`, `updatedAt`) dans la réponse de `GET /api/budgets/:budgetId/net-worth`.
- [x] **Frontend — Carte « Compte courant » dans la Vue Synthèse (`CheckingAccountCard.tsx`, `UpdateCheckingBalanceSheet.tsx`, `MonthlyInsights.tsx`, `netWorth.service.ts`) :**
  * Ajouter `updateCheckingAccountBalance(budgetId, { balance, label? })` dans `frontend/src/services/netWorth.service.ts`.
  * Créer **`CheckingAccountCard.tsx`** affichée dans la vue **Synthèse** de l'onglet **Budget** (compatible modes `Essentiel` & `Avancé`, **modes clair et sombre**) :
    * Affiche le **solde actuel du compte courant** (ou un état initial *« Non renseigné »*), la date de dernière mise à jour et un bouton **`Mettre à jour`**.
  * Créer **`UpdateCheckingBalanceSheet.tsx`** (tiroir Mobile-First en **2 temps** avec confirmation obligatoire) :
    1. **Saisie :** montant via `NumericKeypad` (mode manuel pur, aucun recalcul automatique sur les transactions), avec rappel du solde actuel.
    2. **Étape de confirmation obligatoire avant enregistrement :** affichage clair d'un encart récapitulatif **`Ancien solde → Nouveau solde`** (et écart `±X €`), avec boutons **`Modifier`** et **`Confirmer la mise à jour`**.
  * Après confirmation : invalidation des caches TanStack Query (`['net-worth']`, `['analytics']`, `['calendar']`) et feedback de succès.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/checkingBalance.test.ts`) :** création automatique du compte courant au premier `PUT /checking-balance`, mise à jour suivante enregistrant une opération `set` + point `history[]`, unicité dans `GET /net-worth`, contrôle d'accès JWT (`401`) et `viewer` (`403`).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/checkingBalance.test.tsx`) :** affichage de `CheckingAccountCard` dans la vue Synthèse, saisie d'un nouveau solde, vérification de l'apparition obligatoire du **message de confirmation** (`Ancien → Nouveau`) avant tout appel API, puis confirmation et mise à jour, en **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm test && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 60 : Indicateur « Âge de l'Argent » (*Age of Money* — Méthode FIFO) *(Pilotage & Sortie du Paie-à-Paie)*

- [x] **Backend — Service de calcul FIFO (`backend/src/services/ageOfMoney.service.ts`) & Exposition dans `/analytics` (`analytics.controller.ts`) :**
  * Créer un service pur et testable **`ageOfMoney.service.ts`** calculant l'**Âge de l'Argent** (en jours) selon l'algorithme **FIFO (First In, First Out)** sur l'historique du budget (jusqu'aux 6 derniers mois de périodes) :
    * **Entrées (*inflows*) :** revenus effectivement perçus (`EnvelopeModel` avec `pillar: 'income'` et `isPaid: true`), triés chronologiquement par date.
    * **Sorties (*outflows*) :** dépenses réelles composées des charges fixes payées (`pillar: 'fixed_charge'` et `isPaid: true`) et des dépenses variables (`TransactionModel` avec montant positif, hors remboursements/transferts internes), triées chronologiquement par date.
    * **Appariement FIFO :** chaque sortie consomme les euros disponibles dans la plus ancienne entrée non épuisée ; l'âge d'une sortie correspond au nombre de jours (borné à `>= 0`) entre la date de l'entrée consommée et la date de la sortie (moyenne pondérée si une sortie chevauche plusieurs entrées).
    * **Résultat agrégé (`AgeOfMoneyResult`) :** moyenne des âges sur les **10 dernières sorties** (`ageDays: number | null`, arrondi à l'entier), nombre de sorties analysées (`sampleSize`), seuil minimum requis (`minSamples: 10`), statut pédagogique (`'learning' | 'tight' | 'growing' | 'target_reached'`), et tendance optionnelle (`deltaDays: number | null` vs la fenêtre précédente).
    * Si `sampleSize < 10` ou aucune entrée perçue, retourner `ageDays: null` et `status: 'learning'`.
  * Exposer `ageOfMoney` dans la réponse de `GET /api/periods/:periodId/analytics` (aucune requête réseau supplémentaire côté client).
- [x] **Frontend — Affichage dans l'onglet « Budget » (`SavingsHealthCard.tsx`, `MonthlyInsights.tsx`, `api.types.ts`) :**
  * Typer `ageOfMoney` dans `frontend/src/types/budget.types.ts`.
  * Enrichir **`SavingsHealthCard.tsx`** (ou ajouter un bloc dédié harmonisé dans la vue Synthèse/Analyses de l'onglet `Budget`, compatible **modes clair et sombre** et **mode Essentiel / Avancé**) avec :
    * **Valeur principale :** `X jours` (`tabular-nums`) et **barre de progression vers l'objectif des 30 jours** (*vivre sur l'argent du mois dernier*).
    * **Badge de palier coloré :**
      * `< 15 jours` (Ambre) : *Flux tendu*
      * `15 – 29 jours` (Bleu) : *En progression*
      * `≥ 30 jours` (Vert émeraude) : *Objectif atteint (≥ 30 j)*
    * **État d'apprentissage (`learning`) :** message bienveillant *« Encore N dépense(s) pour calculer l'âge de ton argent »* (ou *« Pointez au moins un revenu perçu »*).
    * **Infobulle / popover pédagogique `ⓘ` :** explication claire en 2 phrases de la méthode FIFO et du cap des 30 jours.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/ageOfMoney.test.ts`) :**
    * Tests unitaires du moteur FIFO : cas nominal sur 1 revenu et plusieurs dépenses, chevauchement de 2 revenus consécutifs (moyenne pondérée), cap des 10 dernières sorties, état `'learning'` si `< 10` sorties ou sans revenu perçu, exclusion des revenus/charges non pointés (`isPaid: false`).
    * Test API `GET /api/periods/:periodId/analytics` vérifiant la présence et la cohérence du champ `ageOfMoney`.
  * **Nouveaux tests Frontend (`frontend/src/__tests__/ageOfMoney.test.tsx`) :** rendu des 4 états (`learning`, `< 15 j`, `15–29 j`, `≥ 30 j`), barre de progression vers 30 jours, ouverture de l'infobulle `ⓘ`, en **modes clair et sombre**.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm test && npm run build`, vérifier zéro régression et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 61 : Scan de Ticket de Caisse par OCR 100 % Local & Privé *(Zéro Friction & Saisie Ultra-Rapide)*

- [x] **Dépendance & Configuration Sécurité / Bundle (`frontend/package.json`, `frontend/vite.config.ts`, `frontend/vercel.json`) :**
  * Installer `tesseract.js` dans `frontend/` et **garantir un chargement 100 % paresseux** (`await import('tesseract.js')` uniquement au clic sur le bouton de scan) afin d'ajouter **`0 Ko`** au bundle initial (respect strict de l'Étape 57 : chunk principal `< 500 Ko` et zéro warning build).
  * Mettre à jour les en-têtes **Content-Security-Policy (CSP)** dans `frontend/vercel.json` (Étape 58) pour autoriser l'exécution WebAssembly & Web Worker de Tesseract (`worker-src 'self' blob:`, `'wasm-unsafe-eval'` dans `script-src`, et l'origine du CDN `tessdata_fast` si chargée en dynamique ou hébergement local des assets `.wasm`/`.traineddata.gz` dans `public/ocr/` pour un fonctionnement 100 % autonome et hors-ligne).
- [x] **Frontend — Prétraitement d'Image Mobile (`frontend/src/utils/preprocessReceiptImage.ts`) :**
  * Créer un utilitaire pur client-side prenant un `File` / `Blob` image et le préparant sur un `<canvas>` hors-écran pour maximiser la précision sur papier thermique froissé ou peu contrasté :
    * Respect de l'orientation EXIF et redimensionnement proportionnel à **`1400 px` max** de largeur (prévention des pics RAM sur iOS/Android).
    * Conversion en **niveaux de gris** (luminance pondérée) + **renforcement de contraste** (étirement d'histogramme / seuillage doux).
    * Libération explicite des `ObjectURL` et du buffer canvas après conversion (`canvas.width = 0; canvas.height = 0`) afin d'éviter toute fuite mémoire.
- [x] **Frontend — Parseur de Ticket Français (`frontend/src/utils/parseReceiptText.ts`) :**
  * Créer un module 100 % pur et unitairement testable extrayant une structure typée `ParsedReceipt { amount: number | null; candidateAmounts: number[]; merchant: string | null; date: string | null; rawText: string; confidence: 'high' | 'medium' | 'low' }` à partir du texte brut OCR :
    * **Extraction du montant total :**
      * Normalisation des séparateurs (`42,80`, `42.80`, `42, 80 €`, `EUR`, erreurs OCR classiques `O`→`0`, `l`/`I`→`1`).
      * Score prioritaire pour les lignes contenant des mots-clés de total français (`TOTAL`, `NET A PAYER`, `A PAYER`, `MONTANT TTC`, `CB`, `CARTE BANCAIRE`, `SOMME`, `REGLEMENT`).
      * Exclusion explicite des lignes parasites (`TVA`, `SOUS-TOTAL`, `RENDU`, `ESPECES`, `REMISE`, `ECONOMIE`, `POINTS`, `FIDELITE`, `CODE`, `SIRET`, `TEL`).
      * Fallback sur le montant cohérent le plus élevé du ticket (`> 0` et `< 50 000 €`) + collecte des **3 meilleurs montants candidats** (`candidateAmounts`, dédupliqués) pour correction en 1 tap.
    * **Extraction de la date :**
      * Détection des formats français `JJ/MM/AAAA`, `JJ-MM-AAAA`, `JJ.MM.AAAA`, `JJ/MM/AA` et `JJ mois AAAA` (ex. `26 nov. 2026`).
      * Garde-fou temporel (ignorer les dates incohérentes hors plage `[année courante - 2 ; aujourd'hui + 7 jours]`) et normalisation en format ISO `YYYY-MM-DD`.
    * **Extraction du marchand / libellé :**
      * Analyse des 5 premières lignes significatives en haut du ticket avec nettoyage des lignes purement numériques, numéros de téléphone, codes postaux, adresses (`RUE`, `AVENUE`, `BD`), mentions légales (`SAS`, `SARL`, `SIRET`, `RCS`, `BIENVENUE`, `MERCI`).
      * Capitalisation propre (Title Case) et croisement prioritaire avec les **`PayeeRules`** existantes (`applyPayeeRules.ts`, Étape 54) pour pré-sélectionner automatiquement l'enveloppe correspondante.
- [x] **Frontend — Service OCR & Hook React (`frontend/src/utils/receiptOcr.ts`, `frontend/src/hooks/useReceiptScanner.ts`) :**
  * Encapsuler `tesseract.js` dans `receiptOcr.ts` avec langue française (`fra`), callback de progression (`0` à `100 %`), gestion d'annulation (`AbortController` / `worker.terminate()`), timeout de sécurité (`20 s`) et terminaison systématique du worker dans un bloc `finally`.
  * Créer le hook **`useReceiptScanner.ts`** exposant `{ scanFile, cancelScan, isScanning, progress, error, lastResult, reset }` avec messages d'erreur clairs en français (fichier non image, image illisible, timeout, annulation utilisateur).
- [x] **Frontend — Intégration UI Mobile-First (`QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`, `ReceiptScanButton.tsx`) :**
  * Créer un composant réutilisable **`ReceiptScanButton.tsx`** (compatible **modes clair et sombre**) déclenchant un `<input type="file" accept="image/*" capture="environment" />` (accès direct caméra arrière sur iOS/Android ou galerie sur desktop, zéro permission WebRTC complexe).
  * Intégrer `ReceiptScanButton` dans **`QuickAddExpenseSheet.tsx`** (à côté du bouton micro vocal) et dans **`AddExpenseSheet.tsx`** :
    * Pendant le scan : bandeau compact avec barre de progression (`Lecture du ticket… XX %`) et bouton **`Annuler`**.
    * Après le scan : pré-remplissage non destructif des champs **Montant**, **Libellé**, **Date** et **Enveloppe** (via `PayeeRules`) — **jamais d'enregistrement automatique** sans validation visuelle de l'utilisateur.
    * Si `candidateAmounts.length > 1`, afficher une rangée de **chips cliquables** (*« Autres montants détectés : 42,80 € · 38,50 € »*) permettant de corriger le montant en 1 tap.
    * Mention discrète de confidentialité (*« Analyse 100 % locale — aucune photo n'est envoyée sur nos serveurs »*).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests unitaires (`frontend/src/__tests__/parseReceiptText.test.ts`) :**
    * Tickets réels/simulés français variés (supermarché Carrefour/Leclerc avec `TOTAL TTC` + `TVA` + `RENDU`, restaurant avec `NET A PAYER`, boulangerie sans mot-clé `TOTAL`, erreurs OCR `42,8O`, dates `JJ/MM/AA` et `JJ/MM/AAAA`, filtrage `SIRET`/`SAS`/`RUE`, fallback `candidateAmounts`, texte vide ou illisible).
  * **Nouveaux tests UI (`frontend/src/__tests__/receiptScanner.test.tsx`) :**
    * Mock du service `receiptOcr` : sélection d'un fichier image dans `QuickAddExpenseSheet` et `AddExpenseSheet`, affichage de la progression + bouton `Annuler`, pré-remplissage automatique du montant/libellé/date/enveloppe (avec `PayeeRules`), sélection d'un montant alternatif via chip, gestion d'erreur OCR, en **modes clair et sombre**.
  * **Non-régression & Documentation :** Vérifier le poids du bundle (`npm run build --prefix frontend` sans warning `> 500 kB`), exécuter `npm run typecheck && npm test && npm run build`, et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 62 : Synchronisation Automatique Épargne Liée ↔ Compte Patrimonial *(Zéro Double Comptage)*

- [x] **Backend — Synchronisation par delta (`netWorth.service.ts`, `envelope.controller.ts`, `goal.controller.ts`) :**
  * Créer `syncLinkedAssetAccountForGoalDelta(goal, deltaAmount, label)` dans `backend/src/services/netWorth.service.ts` : met à jour automatiquement `currentBalance`, `history[]` et `operations[]` (`counterpartyType: 'savings_goal'`) du compte patrimonial lié (`goal.assetAccountId`) lorsqu'un objectif d'épargne est crédité ou débité.
  * Brancher la synchronisation sur tous les flux d'épargne : création, ajustement, changement de liaison et suppression d'un versement (`createEnvelope`, `updateEnvelope`, `deleteEnvelope` avec `pillar: 'savings'`) ainsi que création, modification et suppression d'un retrait (`createGoalWithdrawal`, `updateGoalWithdrawal`, `deleteGoalWithdrawal`).
  * Garantie **zéro double comptage** : `getBudgetNetWorth` ne somme que les `AssetAccount` (et `computeEmergencyFundAmount` exclut les objectifs liés à un compte `cash`), donc la fortune totale augmente exactement d'une seule fois le montant versé.
- [x] **Frontend — Rafraîchissement instantané du Patrimoine (`App.tsx`) :**
  * Invalider automatiquement le cache TanStack Query `['net-worth']` dans `syncGoalCache` dès qu'un objectif lié à un compte patrimonial (`goal.assetAccountId`) est mis à jour.
- [x] **Tests & Documentation (`savingsAssetSync.test.ts`, `ROADMAP.md`, `ARCHITECTURE.md`, `USER_GUIDE.md`) :**
  * Test d'intégration complet vérifiant versement (`1 000 → 1 200 €`, `netWorth === 1 200 €`), ajustement (`1 350 €`), retrait (`1 250 €`) et suppression (`900 €`), validé par `npm run typecheck && npm run build`.


---

## Étape 63 : Mode Essentiel / Mode Détaillé — Progressive Disclosure Global *(Simplicité au Démarrage & Contrôle Unique)*

- [x] **Principe Directeur & Périmètre Global :**
  * Utiliser la préférence existante et déjà persistée `User.preferences.budgetViewMode` (`'essential' | 'advanced'`, valeur par défaut `'essential'` pour tout nouvel utilisateur, aucune migration de base de données requise) comme interrupteur global de complexité à travers toute l'application.
  * **Point d'entrée unique :** le basculement entre **Mode essentiel** et **Mode détaillé** se fait **exclusivement** depuis le toggle dédié dans **Mon profil & préférences** (`ProfileSheet` → onglet *Préférences*). Aucun autre toggle, bouton, bannière de découverte ni suggestion automatique ne doit être affiché ailleurs dans l'interface.
  * **Garantie zéro perte de données :** repasser du *Mode détaillé* au *Mode essentiel* masque uniquement l'affichage des outils experts ; aucune donnée existante (scénarios, règles d'auto-catégorisation, rapports, opérations fractionnées, etc.) n'est supprimée ni désactivée côté serveur.
- [x] **Frontend — Point d'Entrée Unique dans `ProfileSheet` (`frontend/src/features/auth/ProfileSheet.tsx`) :**
  * Ajouter dans l'onglet **Préférences** (aux côtés du thème et de l'onglet par défaut) un contrôle clair **« Mode d'affichage »** proposant **Mode essentiel** / **Mode détaillé** (avec courte description explicative de ce qui est affiché/masqué), compatible **modes clair et sombre**.
  * Persister immédiatement le changement via `PATCH /api/auth/me` (`preferences.budgetViewMode`) et mettre à jour le store utilisateur (`useAuthStore`) sans rechargement de page.
- [x] **Frontend — Nettoyage & Filtrage de l'Onglet « Budget » (`MonthlyInsights.tsx`, `App.tsx`) :**
  * **Supprimer** le sélecteur pilule `Essentiel | Avancé` actuellement rendu en tête de `MonthlyInsights.tsx` (afin de garantir l'unicité du point d'entrée dans `ProfileSheet`).
  * **Conserver en Mode essentiel :**
    * Vues **Synthèse épurée** (*Entrées/Sorties*, *Budget quotidien*, *Bandeau Base Zéro*, *Donut Répartition*, *Compte courant* et *Bilan Foyer* si budget partagé), **Calendrier & Trésorerie** et **Patrimoine Net** (y compris la liaison Épargne ↔ Compte Patrimonial).
    * Actions **Exports PDF / CSV** et **Clôture de fin de mois**.
  * **Afficher uniquement en Mode détaillé (`budgetViewMode === 'advanced'`) :**
    * Sous-onglets **Pilotage** (*Âge de l'argent*, *Burn Rate / Projection de fin de mois*, *Avancement mois vs enveloppes*, *Enveloppes en tension*, *Dépenses atypiques*) et **Tendances** (*Tendances multi-mois*, *Simulateur « Et si… ? »*, *Eparnio Wrapped*).
    * Actions **Import CSV / OFX** et **Réconciliation de solde bancaire**.
- [x] **Frontend — Filtrage des Paramètres de l'Espace (`BudgetSettingsSheet.tsx`) :**
  * **Conserver en Mode essentiel :** nom de l'espace, jour de paie (`budgetStartDay`), gestion des membres / partage / calculateur 50-50 & prorata (si budget commun), et suppression de l'espace.
  * **Afficher uniquement en Mode détaillé (`budgetViewMode === 'advanced'`) :** **Scénarios de budget**, **Règles d'auto-catégorisation**, **Automatisation Apple Pay & Raccourcis** et **Restauration de sauvegarde JSON**.
- [x] **Frontend — Filtrage de la Saisie & des Enveloppes (`QuickAddExpenseSheet.tsx`, `AddExpenseSheet.tsx`, `CreationFormModal.tsx`) :**
  * **Conserver en Mode essentiel :** pavé numérique + mini-calculatrice, sélection d'enveloppe, favoris 1-tap, auto-complétion, **Scan de ticket OCR**, **Dictée vocale / langage naturel** et **Tags `#`**.
  * **Afficher uniquement en Mode détaillé (`budgetViewMode === 'advanced'`) :**
    * Option **« ✂️ Répartir sur plusieurs enveloppes »** (*Split Transaction*) dans `QuickAddExpenseSheet.tsx`.
    * Option **Rollover** (*« Reporter le solde au mois suivant »* — positif uniquement / positif et négatif) dans `CreationFormModal.tsx`.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/displayMode.test.tsx`) :**
    * Vérifier le basculement **Mode essentiel ↔ Mode détaillé** depuis `ProfileSheet` (persistance `PATCH /api/auth/me`, modes clair et sombre).
    * Vérifier l'absence de tout toggle `Essentiel | Avancé` dans `MonthlyInsights.tsx`.
    * Vérifier qu'en **Mode essentiel** : Calendrier, Patrimoine, OCR, Vocal et Tags `#` restent visibles, tandis que Pilotage, Tendances, Import CSV, Réconciliation, Scénarios, Règles, Apple Pay, Restauration JSON, Split Transaction et Rollover sont masqués.
    * Vérifier qu'en **Mode détaillé** : l'ensemble des outils experts réapparaît immédiatement sans perte de données.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build`, vérifier zéro régression sur les tests existants (notamment `analytics.test.tsx`) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 64 : Rétention & Habitude sans Culpabilisation (« Point du dimanche » & Jalons de Régularité) *(Mode Essentiel & Détaillé)*

- [x] **Backend — Service de Synthèse Hebdomadaire & Jalons (`backend/src/services/weeklyHabit.service.ts`) :**
  * **Calcul du « Point du dimanche » (`getWeeklyDigest`) :**
    * **Cap de la semaine :** `remainingToLive`, `dailyBudget` (`Y € / jour`), `remainingDays` et statut de rythme bienveillant (`'serene' | 'watch' | 'adjust'` — ton constructif, jamais culpabilisant).
    * **Charges fixes des 7 prochains jours :** filtrer les `EnvelopeModel` (`pillar: 'fixed_charge'`, `isPaid: false`) dont la date d'échéance tombe dans les 7 prochains jours, avec montant total à prévoir.
    * **Enveloppes à surveiller (top 2 max) :** identifier les 1 à 2 enveloppes variables dont le taux de consommation dépasse le plus l'avancement du mois.
    * **Note positive dynamique :** générer 1 phrase valorisante basée sur les données réelles (montant épargné du mois, part de charges fixes déjà passées ou budget équilibré à `0 €`).
  * **Calcul des Jalons de Régularité (`getHabitMilestones`) — 100 % automatique, sans streak quotidien punitif :**
    * **Équilibre Base Zéro :** `1`, `3`, `6` mois équilibrés à `0 €` (cumulés, jamais remis à zéro).
    * **Matelas de sécurité :** `1`, `3`, `6` mois de charges fixes couverts (réutilisation de `computeEmergencyFundAmount`).
    * **Régularité douce :** `4`, `12` semaines de suivi actif (au moins 1 saisie ou pointage dans la semaine).
    * **Épargne :** premier versement enregistré, premier objectif atteint (`currentAmount >= targetAmount`).
    * **Sérénité de trésorerie :** Âge de l'argent `≥ 30 jours` (réutilisation d'`ageOfMoney.service.ts`).
    * Retourner pour chaque jalon : `id`, `category`, `title`, `description`, `unlocked`, `progress` (`0` à `100`), `currentValue`, `targetValue`.
  * **Exposition API (`GET /api/budgets/:budgetId/weekly-digest` & préférences d'alerte) :**
    * Exposer `digest` et `milestones` sur un endpoint protégé par JWT + `assertBudgetAccess`.
    * Étendre `User.notificationPreferences` avec `weeklyDigestEnabled` (défaut `false`), `weeklyDigestDay` (`0–6`, défaut `0` = dimanche) et `weeklyDigestHour` (défaut `'18:00'`), modifiable via `PATCH /api/notifications/preferences`.
- [x] **Frontend — Rituel « Point du dimanche » (`WeeklyDigestSheet.tsx` & `WeeklyDigestCard.tsx`) :**
  * **Visible dès le Mode essentiel** (et en Mode détaillé) dans l'onglet **`Budget`**.
  * Créer une carte compacte **`WeeklyDigestCard.tsx`** dans l'onglet `Budget` donnant un aperçu rapide (météo de rythme + nombre d'échéances de la semaine) et ouvrant **`WeeklyDigestSheet.tsx`** en 1 tap.
  * Dans **`WeeklyDigestSheet.tsx`** (lisible en 30 secondes, compatible **modes clair et sombre**) :
    1. Bloc *Cap de la semaine* (reste à vivre, `Y € / jour`, badge de rythme doux),
    2. Bloc *Charges fixes des 7 prochains jours* avec pointage rapide `✓` en 1 tap,
    3. Bloc *Enveloppes à surveiller* (top 2 max) avec lien direct vers l'enveloppe,
    4. Encart de clôture positif.
  * Ajouter le réglage opt-in **« Point du dimanche »** (activation et heure) dans `ProfileSheet → Alertes`.
- [x] **Frontend — Gamification Douce (`HabitMilestonesCard.tsx`) :**
  * **Visible dès le Mode essentiel** (et en Mode détaillé) dans l'onglet **`Budget`**.
  * Afficher les jalons débloqués (badges sobres) et la barre de progression vers le prochain palier à atteindre — aucune pop-up bloquante ni compteur punitif.
  * Support complet des **modes clair et sombre**.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/weeklyHabit.test.ts`) :** calcul du digest (charges à 7 jours, top 2 enveloppes, note positive) et calcul des jalons cumulés sans remise à zéro punitive.
  * **Nouveaux tests Frontend (`frontend/src/__tests__/weeklyHabit.test.tsx`) :** rendu de `WeeklyDigestCard`, `WeeklyDigestSheet` (y compris pointage `✓` d'une charge fixe et navigation enveloppe) et `HabitMilestonesCard`.
  * **Non-régression & Documentation :** Mise à jour de `ROADMAP.md` et `USER_GUIDE.md`.


---

## Étape 65 : Épuration du Mode Essentiel & Suppression du Doublon `StreakBadgeCard` *(Lisibilité en 1 Scroll)*

- [x] **Suppression complète de `StreakBadgeCard` & `WeeklyRecapSheet` (`App.tsx`) :**
  * Retirer `StreakBadgeCard`, `WeeklyRecapSheet`, l'état `isWeeklyRecapOpen` et la query `streakQuery` de `App.tsx` (remplacés avantageusement par **Point du dimanche** et **Mes jalons de régularité** de l'Étape 64).
  * Nettoyer les imports devenus inutilisés afin d'éviter tout code mort.
- [x] **Épuration de `Budget > Synthèse` en Mode Essentiel (`MonthlyInsights.tsx`, `App.tsx`) :**
  * **Retirer `ExportActionsCard`** de `Budget > Synthèse` en Mode essentiel (les exports PDF/CSV restent accessibles à tout moment dans *Paramètres de l'espace `•••` → onglet Données* et en Mode détaillé).
  * **Affichage contextuel de « Clôture de fin de mois » :** en Mode essentiel, n'afficher la carte de clôture que dans les **5 derniers jours du cycle** (`analytics.dailyBudget.daysRemaining <= 5`) ou si la période est déjà clôturée (`isPeriodClosed`) ; elle reste toujours visible en Mode détaillé.
  * **Masquer `CheckingAccountCard` (*Compte courant*)** dans `Budget > Synthèse` en Mode essentiel (le compte courant reste accessible en 1 tap dans la vue **Patrimoine** déjà visible en Mode essentiel, et dans `Synthèse` en Mode détaillé).
- [x] **Résultat cible en Mode Essentiel (`Budget > Synthèse`) :**
  * Écran épuré lisible en 1 scroll : `Point du dimanche`, `Entrées et sorties d'argent`, `Budget quotidien`, `Bandeau Base Zéro`, `Répartition Fixe/Variable/Épargne`, `Tags` *(si utilisés)*, `Mes jalons de régularité` *(+ `Bilan Foyer` si budget partagé, et `Clôture` uniquement dans les 5 derniers jours)*.
- [x] **Tests & Documentation (`displayMode.test.tsx`, `ROADMAP.md`) :**
  * Mettre à jour `displayMode.test.tsx` pour vérifier : absence de `ExportActionsCard` en Mode essentiel, affichage conditionnel de la clôture (`daysRemaining <= 5` vs `> 5`), et présence en Mode détaillé.


---

## Étape 66 : Indicateur « Solde Estimé en Compte » (Hors Dépenses Fixes Futures) *(Pointage Réel & Réconciliation)*

- [x] **Calcul pur (`frontend/src/utils/activeBalance.ts`) :**
  * Implémenter `computeActiveAccountBalance(envelopes, summary)` calculant le solde actif estimé sur le compte bancaire : `Revenus perçus (✓) − Dépenses fixes payées (✓) − Épargne du mois − Dépenses variables saisies`, ainsi que le total des charges fixes payées et à venir.
- [x] **Affichage combiné Option A + B (Modes Essentiel & Détaillé) :**
  * **Onglet `Dépenses` (`FixedChargesList.tsx`) :** encart compact **Solde estimé en compte** juste sous la jauge `Reste à dépenser`, avec sous-ligne `Payées : X € · À venir : Y €` mise à jour en direct au pointage `✓`.
  * **Onglet `Budget > Synthèse` (`CashFlowSummaryCard.tsx` & `MonthlyInsights.tsx`) :** ligne dédiée **Solde estimé en compte** sous `Restant`, avec mention `Hors Y € de charges à venir`.
- [x] **Mise à jour & Réconciliation du Solde (`App.tsx`, `CheckingAccountCard`, `BalanceReconcileSheet`) :**
  * Alimenter `CheckingAccountCard` et `BalanceReconcileSheet` avec le **solde actif estimé** (sans les dépenses fixes futures) au lieu du reste à vivre prévisionnel.
- [x] **Documentation (`ROADMAP.md`, `USER_GUIDE.md`) :** Mise à jour du manuel utilisateur et de la roadmap.


---

## Étape 67 : Suppression d’Opérations Patrimoniales & Assainissement du Calendrier *(Zéro Pollution & Zéro Doublon)*

- [x] **Backend — Suppression d'une opération patrimoniale (`netWorth.service.ts`, `netWorth.controller.ts`, `budget.routes.ts`) :**
  * Ajouter `deleteAssetOperation(budgetId, assetId, operationId, userId)` et l'endpoint `DELETE /api/budgets/:budgetId/assets/:assetId/operations/:operationId` : supprime l'opération erronée de `operations[]`, recalcule `currentBalance` et met à jour `history[]` afin que l'erreur disparaisse du patrimoine et du calendrier.
- [x] **Backend — Assainissement du Calendrier (`calendar.service.ts`) :**
  * Ne plus impacter la courbe de trésorerie (`netRealized`) par les mouvements purement patrimoniaux (`pillar === 'asset'` → `0` dans `getSignedAmount`).
  * Exclure `counterpartyType === 'savings_goal'` des événements `asset` du calendrier (déjà comptés dans le pilier `savings`, évitant tout doublon).
- [x] **Frontend — Bouton supprimer dans l'historique patrimonial (`BudgetPatrimoineView.tsx`, `netWorth.service.ts`) :**
  * Ajouter un bouton `🗑️` sur chaque ligne d'opération dans l'historique plein écran d'un compte patrimonial, avec rafraîchissement immédiat du patrimoine et du calendrier.
- [x] **Documentation (`ROADMAP.md`, `USER_GUIDE.md`) :** Mise à jour de la roadmap et du manuel utilisateur.


---

## Étape 68 : Correctifs de Cohérence Mongoose, Historique Patrimoine & Nettoyage Code Mort *(Fiabilité & Hygiène)*

- [x] **Backend — Persistance Mongoose de `defaultTab` & `weeklyDigest*` (`backend/src/models/User.model.ts`) :**
  * Ajouter `defaultTab` (`enum: ['revenus', 'depenses', 'enveloppes', 'epargne', 'budget']`, défaut `'depenses'`) dans `userPreferencesSchema` afin que l'onglet d'ouverture par défaut choisi dans `ProfileSheet` soit bien persisté en base.
  * Ajouter `weeklyDigestEnabled` (`Boolean`, défaut `false`), `weeklyDigestDay` (`Number`, défaut `0`) et `weeklyDigestHour` (`String`, défaut `'18:00'`) dans le sous-schéma `notificationPreferences` de `userSchema` afin que les préférences du *Point du dimanche* ne soient plus ignorées en mode strict Mongoose.
- [x] **Backend — Nettoyage de `account.history[]` lors de la suppression d'une opération patrimoniale (`backend/src/services/netWorth.service.ts`) :**
  * Dans `deleteAssetOperation`, retirer de `account.history[]` les points correspondant à la date de l'opération supprimée (ou reconstruire proprement le point du jour concerné à partir des opérations restantes) afin qu'aucun pic fantôme ne persiste sur le graphique d'évolution du patrimoine.
- [x] **Nettoyage du code mort résiduel (suite à l'Étape 65) :**
  * Supprimer les composants UI orphelins `frontend/src/features/analytics/StreakBadgeCard.tsx` et `frontend/src/features/analytics/WeeklyRecapSheet.tsx` (supprimés à l'Étape 72 après vérification qu'aucun test ne les importe).
- [x] **Validation & Documentation :** Mise à jour de `ROADMAP.md`.


---

## Étape 69 : Audit & Résolution de 6 Incohérences Métier, Cache & Typage *(Qualité & Fiabilité)*

- [x] **Alignement du calcul de mise à jour du compte courant (`backend/src/controllers/netWorth.controller.ts`) :**
  * Dans `updateCheckingBalanceHandler`, calculer `delta` par rapport au **solde actif** (`Revenus perçus ✓ − Charges fixes payées ✓ − Épargne − Variables`) au lieu de `remainingToLive`, en cohérence totale avec l'affichage frontend.
- [x] **Prise en compte des `tags` à l'édition d'une transaction (`backend/src/controllers/transaction.controller.ts`) :**
  * Appliquer et normaliser `payload.tags` dans `updateTransaction` avant `transaction.save()`.
- [x] **Prise en compte de `rolloverAmount` dans la jauge « Reste dans les enveloppes » (`frontend/src/features/budget/EnvelopesList.tsx`) :**
  * Inclure la somme des `rolloverAmount` des enveloppes dans `remainingInEnvelopes` pour correspondre exactement à la somme des restants des tuiles `PastelEnvelopeCard`.
- [x] **Invalidations TanStack Query complètes (`frontend/src/App.tsx`, `frontend/src/features/budget/BudgetPatrimoineView.tsx`) :**
  * Invalider `['period']` et `['transactions', periodId]` lors du déplacement d'une transaction entre enveloppes (`updateTransactionMutation`), `['net-worth']` dans `deleteGoalMutation`, `['calendar']` dans `BudgetPatrimoineView`, ainsi que `['calendar']`, `['trends']`, `['tags-summary']`, `['period-anomalies']`, `['weekly-habit']` et `['transaction-suggestions']`.
- [x] **Alignement des contrats TypeScript (`backend/src/models/User.model.ts`, `frontend/src/types/budget.types.ts`) :**
  * Ajouter `notificationPreferences` dans `UserResponse` et `sharedActivityAlertEnabled` / `weeklyDigest*` dans `UserProfile.notificationPreferences`.


---

## Étape 70 : Application Android (Capacitor Mode Hybride), Widgets d'Écran d'Accueil & Accès Prod Limité *(Distribution Privée Hors Play Store)*

> 📖 **Guide manuel complet (macOS → APK) :** Voir [ANDROID_APK_GUIDE.md](./ANDROID_APK_GUIDE.md) pour la procédure pas à pas de compilation, signature, partage et installation de l'APK.

- [x] **Backend — Verrouillage Optionnel d'Inscription en Production (`backend/src/config/env.ts`, `backend/src/controllers/auth.controller.ts`, `backend/.env.example`) :**
  * Ajouter une variable d'environnement optionnelle `REGISTRATION_INVITE_CODE` (chaîne vide par défaut = inscriptions ouvertes en dev).
  * Lorsque `REGISTRATION_INVITE_CODE` est renseignée, exiger un champ `inviteCode` correspondant dans `POST /api/auth/register` (comparaison à temps constant via `crypto.timingSafeEqual`, retour HTTP `403` si manquant ou invalide) et exposer `registrationRequiresInviteCode: boolean` via `GET /api/auth/config` afin que le frontend n'affiche le champ « Code d'accès » que si nécessaire.
- [x] **Frontend — Champ Code d'Accès & Socle Capacitor Android (`frontend/package.json`, `frontend/capacitor.config.ts`, `frontend/src/features/auth/AuthScreen.tsx`) :**
  * Installer `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` et `@capacitor/app` dans `frontend/`.
  * Créer `frontend/capacitor.config.ts` en **Mode Hybride** (`appId: 'com.eparnio.app'`, `appName: 'Eparnio'`, `webDir: 'dist'`, `server.url` piloté par `VITE_CAPACITOR_SERVER_URL` pointant vers l'URL Vercel de production) afin que toutes les mises à jour React déployées sur Vercel soient instantanément disponibles sans réinstaller l'APK, tout en conservant un fonctionnement **100 % identique sur navigateur / PWA (PC, iOS, Android Chrome)**.
  * Générer le projet natif `frontend/android/` (`npx cap add android`) et ajouter les scripts npm `android:sync` et `android:open` dans `frontend/package.json`.
- [x] **Frontend — Deep-Link Natif & Pont Widgets (`frontend/src/utils/androidWidgetBridge.ts`, `frontend/src/App.tsx`, `frontend/src/utils/quickAddDeepLink.ts`) :**
  * Étendre `quickAddDeepLink.ts` pour supporter le paramètre `mode=voice | ocr` (en plus de `amount`, `label`, `envelope`, `tags`) et déclencher automatiquement la dictée vocale ou le sélecteur de scan de ticket à l'ouverture de `QuickAddExpenseSheet`.
  * Écouter `App.addListener('appUrlOpen', ...)` (via `@capacitor/app`, uniquement si `Capacitor.isNativePlatform()`) dans `App.tsx` pour intercepter les liens natifs `eparnio://quick-add`, `eparnio://quick-add?mode=voice` et `eparnio://quick-add?mode=ocr`.
  * Créer `androidWidgetBridge.ts` enregistrant le plugin `WidgetBridge` (`registerPlugin`) et exposant `syncAndroidWidgetData({ dailyBudget, remainingToLive, daysRemaining, budgetName, isNegative })` (no-op silencieux sur navigateur web) appelé automatiquement dès que les données de période / analytics sont mises à jour.
- [x] **Android Natif (`frontend/android-widgets/` + `frontend/scripts/setup-android-widgets.sh`) — Plugin & 2 Widgets d'Écran d'Accueil :**
  * **Deep-Link (`AndroidManifest.xml`) :** Déclarer l'`<intent-filter>` pour le schéma `eparnio://quick-add` sur `MainActivity`.
  * **Pont natif (`WidgetBridgePlugin.kt` + `MainActivity.kt`) :** Stocker le JSON de synthèse dans `SharedPreferences` (`eparnio_widget_prefs`) et diffuser `AppWidgetManager.ACTION_APPWIDGET_UPDATE` vers `DailyBudgetWidgetProvider`.
  * **Widget 1 — « Mon Budget du Jour » (4×2) :** `DailyBudgetWidgetProvider.kt`, `res/layout/widget_daily_budget.xml` et `res/xml/widget_daily_budget_info.xml` affichant le **Budget du jour (`Y € / jour`)**, le **Reste à vivre (`X € · N j restants`)**, le nom du budget actif et un bouton bleu **`+`** ouvrant `eparnio://quick-add`.
  * **Widget 2 — « Saisie Express » (4×1) :** `QuickActionsWidgetProvider.kt`, `res/layout/widget_quick_actions.xml` et `res/xml/widget_quick_actions_info.xml` proposant 3 boutons directs : **`+` Dépense** (`eparnio://quick-add`), **`🎤` Voix** (`eparnio://quick-add?mode=voice`) et **`📷` Ticket** (`eparnio://quick-add?mode=ocr`).
  * Déclarer les deux `<receiver>` dans `AndroidManifest.xml` et exclure les fichiers sensibles (`*.jks`, `*.keystore`, `*.apk`) dans `.gitignore`.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/registrationInvite.test.ts`) :** Vérifier `POST /api/auth/register` avec `REGISTRATION_INVITE_CODE` actif (rejet `403` sans code ou mauvais code, succès `201` avec bon code) et inactif (inscription libre).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/androidWidgetBridge.test.tsx`) :** Vérifier que `syncAndroidWidgetData` est un no-op sûr sur navigateur web, appelle `WidgetBridge.updateWidgetData` sur plateforme native mockée, et que `parseQuickAddUrlParams` gère `eparnio://quick-add?mode=voice` et `?mode=ocr`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm test && npm run build`, vérifier que le déploiement Web/PWA reste 100 % intact et mettre à jour `ROADMAP.md`, `README.md` et `ANDROID_APK_GUIDE.md`.


---

## Étape 71 : Widget Android « Mes Enveloppes » (4×2) — Suivi Temps Réel & Saisie Directe par Enveloppe *(Confort Quotidien)*

> **Objectif :** Permettre de consulter en un coup d'œil le montant restant de ses enveloppes variables principales depuis l'écran d'accueil Android (avant de passer en caisse) et d'ajouter une dépense directement dans l'enveloppe concernée en 1 tap.

- [x] **Frontend — Contrat de Données & Synchronisation des Enveloppes (`frontend/src/utils/androidWidgetBridge.ts`, `frontend/src/App.tsx`) :**
  * Étendre `AndroidWidgetPayload` avec un tableau optionnel `envelopes?: AndroidWidgetEnvelopeItem[]` contenant pour chaque enveloppe : `id`, `name`, `icon` (emoji), `color`, `allocated` (plafond + `rolloverAmount`), `spent`, `remaining` et `percentUsed` (0 à 100+).
  * Créer un helper pur `selectTopWidgetEnvelopes(envelopes, limit = 4)` sélectionnant jusqu'à **4 enveloppes prioritaires** (triées par activité / taux de consommation ou ordre utilisateur, en incluant `rolloverAmount` dans le calcul du disponible) et les transmettre dans `syncAndroidWidgetData(...)` à chaque mise à jour de la période ou d'une transaction.
  * Étendre `parseQuickAddUrlParams` (`frontend/src/utils/quickAddDeepLink.ts`) et l'écouteur `appUrlOpen` dans `App.tsx` pour supporter `eparnio://quick-add?envelopeId=<id>&budgetId=<budgetId>` : basculer automatiquement sur le bon budget si nécessaire puis ouvrir directement la saisie de dépense pré-affectée à l'enveloppe tapée.
- [x] **Android Natif — Stockage Multi-Budgets & Diffusion (`WidgetBridgePlugin.kt`) :**
  * Enregistrer le tableau JSON `envelopes` dans chaque entrée budget de `budgetsJson` (`SharedPreferences` `eparnio_widget_prefs`) afin de conserver les enveloppes propres à chaque budget (*Budget Perso*, *Budget Commun*, etc.).
  * Diffuser `AppWidgetManager.ACTION_APPWIDGET_UPDATE` vers `EnvelopesWidgetProvider` en plus de `DailyBudgetWidgetProvider` à chaque appel de `updateWidgetData`, et synchroniser le switch multi-budgets (`selectedBudgetId`).
- [x] **Android Natif — Widget 3 « Mes Enveloppes » (4×2) (`EnvelopesWidgetProvider.kt`, layouts, drawables & Manifest) :**
  * Créer `EnvelopesWidgetProvider.kt`, `res/layout/widget_envelopes.xml`, `res/xml/widget_envelopes_info.xml` (taille 4×2 redimensionnable) et les drawables de barres de progression (`widget_progress_green.xml` < 80 %, `widget_progress_amber.xml` 80–99 %, `widget_progress_red.xml` ≥ 100 % ou solde négatif).
  * **Design UI/UX (Design System Eparnio / One UI) :**
    * Fond de carte premium `widget_bg_card` (dégradé blanc → lavande `#F5F3FF`, coins `26dp`, bordure `#E9D5FF`).
    * En-tête : mini icône Eparnio + badge pilule violet **`Nom du budget  ⇄`** cliquable pour switcher entre les budgets sans ouvrir l'app + résumé discret du total restant dans les enveloppes.
    * Liste compacte de **3 à 4 lignes d'enveloppes** (visibilité dynamique `View.GONE` si moins de 4 enveloppes) : emoji + nom en gras + **montant restant** aligné à droite (vert `#16A34A`, ambre `#D97706` ou rouge `#EF4444`) + `ProgressBar` horizontale fine (`4dp`).
    * État vide élégant (*« Créez vos enveloppes dans Eparnio »*) lorsque le budget n'a pas encore d'enveloppe variable.
  * **Interactions tactiles :**
    * Tap sur une ligne d'enveloppe → `PendingIntent` vers `eparnio://quick-add?envelopeId=<id>&budgetId=<budgetId>` (saisie directe dans cette enveloppe).
    * Tap sur le badge `Nom du budget  ⇄` → broadcast `ACTION_SWITCH_ENVELOPES_BUDGET` pour basculer sur le budget suivant sans ouvrir l'app.
    * Tap sur le fond / en-tête → ouverture d'Eparnio sur l'onglet **Enveloppes**.
  * Déclarer le `<receiver android:name=".EnvelopesWidgetProvider">` dans `frontend/android/app/src/main/AndroidManifest.xml`, copier les templates dans `frontend/android-widgets/` et mettre à jour `frontend/scripts/setup-android-widgets.sh`.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/androidWidgetBridge.test.tsx`) :** Tester `selectTopWidgetEnvelopes` (tri, limite à 4, calcul avec `rolloverAmount`, gestion dépassement > 100 %), la transmission de `envelopes` à `WidgetBridge.updateWidgetData`, et le parsing de `eparnio://quick-add?envelopeId=...&budgetId=...`.
  * **Non-régression & Vérification :** Exécuter `npm run typecheck && npm test && npm run build`, tester le rendu et les taps (switch budget + ajout rapide par enveloppe) sur téléphone Android (One UI).
  * **Documentation :** Mettre à jour `ROADMAP.md`, `ANDROID_APK_GUIDE.md` (passage à 3 widgets d'écran d'accueil) et `USER_GUIDE.md`.


---

## Étape 72 : Hygiène Technique, Nettoyage du Code Mort & Refactorisation Modulaire de `App.tsx` *(Maintenabilité)*

> **Objectif :** Assainir la base de code avant les prochaines fonctionnalités (Mode Sombre, Confidentialité, etc.) en supprimant les composants orphelins et en découpant `frontend/src/App.tsx` (~1 900 lignes) en hooks métier dédiés, sans aucune régression fonctionnelle.

- [x] **Nettoyage du Code Mort (reliquat Étape 68) :**
  * Vérifier les références et supprimer les composants UI orphelins `frontend/src/features/analytics/StreakBadgeCard.tsx` et `frontend/src/features/analytics/WeeklyRecapSheet.tsx` (ainsi que leurs éventuels imports ou tests obsolètes).
  * Cocher la case correspondante dans l'Étape 68 de `ROADMAP.md`.
- [x] **Extraction de Hooks Métier depuis `frontend/src/App.tsx` (`frontend/src/hooks/`) :**
  * **`useAndroidWidgetSync.ts` :** Isoler la logique de calcul et de synchronisation vers les widgets Android (`syncAndroidWidgetData`, `selectTopWidgetEnvelopes`, calcul `daysRemaining` / `dailyBudget`).
  * **`useQuickAddDeepLink.ts` :** Isoler l'écoute des deep-links Web (`/quick-add`), `sessionStorage` en attente et natifs Android (`subscribeNativeAppUrlOpen`), incluant le basculement automatique sur `budgetId` et la pré-sélection par `envelopeId` dans `QuickAddExpenseSheet`.
- [x] **Validation & Non-Régression Complète :**
  * Exécuter `npm run typecheck && npm test && npm run build` (Frontend) et vérifier que les tests et le build PWA passent sans régression.
  * Mettre à jour `ROADMAP.md`.


---

## Étape 73 : Refactorisation Architecturale, Nettoyage du Code Mort & Optimistic UI *(Maintenabilité & Perf — Zéro Recompilation Android)*

> **Objectif :** Assainir durablement l'architecture Frontend et Backend (découpage des fichiers géants, suppression du code mort résiduel) et fluidifier les interactions quotidiennes via l'**Optimistic UI** TanStack Query, **sans aucune modification nécessitant de recompiler l'APK Android** (déploiement 100 % Web/Vercel + API/Render).

- [x] **Nettoyage du Code Mort & Hygiène du Dépôt :**
  * **Frontend :** Supprimer le composant orphelin `frontend/src/features/transactions/EnvelopeDetailSheet.tsx` (remplacé par `EnvelopeDetailPage.tsx` depuis l'Étape 9) et nettoyer/migrer les assertions dédiées dans `frontend/src/__tests__/envelopes-transactions.test.tsx`.
  * **Backend :** Auditer et supprimer le service orphelin `backend/src/services/streak.service.ts` ainsi que son endpoint/handler résiduel dans `backend/src/controllers/analytics.controller.ts` et `backend/src/routes/` (remplacé par `weeklyHabit.service.ts` aux Étapes 64–65), après vérification qu'aucun client ni test actif n'en dépend.
  * **Dépôt :** Supprimer les dossiers de couverture dupliqués (`frontend/coverage 2`, `backend/coverage/lcov-report 3`, `backend/coverage/src 3`) et renforcer `.gitignore` (`coverage*/`) pour éviter toute pollution future.
- [x] **Refactorisation Modulaire du Frontend (`App.tsx` → `useAppModals.ts` & `useBudgetMutations.ts`) :**
  * Extraire `frontend/src/hooks/useBudgetMutations.ts` : centraliser les 14 `useMutation` TanStack Query et l'invalidation de caches unifiée (`invalidateAnalyticsAndInsights`).
  * Extraire `frontend/src/hooks/useAppModals.ts` : isoler les états d'ouverture/édition de toutes les modales et tiroirs (avec `closeAllOverlays`), réduisant `frontend/src/App.tsx` de ~1 901 à ~1 555 lignes.
  * *(Suite optionnelle)* : découpage complémentaire de `useBudgetQueries.ts`, `AppModalsHost.tsx`, `GoalDetailSheet.tsx` et `ProfileSheet.tsx`.
- [x] **Refactorisation Modulaire du Backend (`periodRollover.service.ts`) :**
  * Scinder `backend/src/services/periodRollover.service.ts` (~1 016 lignes) en 3 services à responsabilité unique :
    * `periodRollover.service.ts` : création/reconduction de période mensuelle et gestion des récurrences (`monthly`, `quarterly`, `semiannual`, `yearly`, `recurrenceRemainingCount`, `recurrenceEndDate`).
    * `envelopeRollover.service.ts` : calcul et propagation dynamique $M \rightarrow M+1$ de `rolloverAmount` (`positive_only` / `both`, chaînage `previousEnvelopeId`).
    * `monthClosing.service.ts` : clôture guidée (`closePeriodAndRollover`), affectation des surplus (`rollover_next_month`, `transfer_to_goal`, `reset_zero`) et garde-fou `409`.
  * Conserver des ré-exports propres depuis `periodRollover.service.ts` pour garantir zéro rupture d'import dans les contrôleurs et tests existants.
- [x] **Optimistic UI & Fluidité Mobile (`useBudgetMutations.ts`) :**
  * Implémenter des mises à jour optimistes TanStack Query (`onMutate` avec sauvegarde du snapshot, rollback propre dans `onError`, revalidation dans `onSuccess`) sur les actions quotidiennes les plus fréquentes :
    * Pointage `✓` d'un revenu ou d'une charge fixe (`togglePaid`) — mise à jour instantanée de la pastille et du *Solde estimé en compte*.
    * Ajout et suppression d'une dépense variable dans une enveloppe — mise à jour instantanée du restant de l'enveloppe et de la liste.
    * Réordonnancement (`order`) en mode gestion rapide `⚙️`.
  * Préserver la compatibilité totale avec la file hors-ligne (`offlineQueue.ts`), la synchro temps réel SSE (`useBudgetRealtimeSync.ts`) et le pont widgets Android (`useAndroidWidgetSync.ts`, sans modifier son contrat natif).
- [x] **Garantie Zéro Recompilation Android :**
  * Vérifier explicitement via `git status` qu'**aucun fichier** sous `frontend/android/`, `frontend/capacitor.config.ts` ni le contrat natif `WidgetBridge` / deep-links `eparnio://` n'a été altéré.
- [x] **Tests (Nouveaux Tests & Non-Régression Complète) & Documentation :**
  * **Nouveaux tests Frontend :** `frontend/src/__tests__/useBudgetMutations.test.tsx` (3/3 : Optimistic UI + rollback sur erreur pour `togglePaid`, `createTransaction`, `reorderEnvelopes`) et `frontend/src/__tests__/useAppModals.test.tsx` (1/1 : isolation & `closeAllOverlays`).
  * **Non-Régression :** `npm run typecheck` (0 erreur Backend + Frontend), `npm test --prefix backend` (34/35 fichiers, 100/101 tests passés ; 100 % sur `period-envelope`, `envelopeRollover`, `monthClosing`, `sharedBudgetAndRollover`, `analytics`, `transaction`, `goal`), `npm run build` propre (`index` `346.74 kB < 500 kB`, 0 warning Vite).


---

## Étape 74 : Pointage Groupé des Charges Fixes (« Pointer jusqu'à aujourd'hui ») & Alertes Web Push Intelligentes *(Confort Quotidien & Fiabilité — Zéro Recompilation Android)*

> **Objectif :** Accélérer la mise à jour du *Solde estimé en compte* grâce au pointage groupé des charges fixes échues en 1 tap, et fiabiliser/enrichir les alertes Web Push existantes (cron externe Render, anti-spam, messages contextuels avec jours restants, seuil configurable et envoi du *Point du dimanche*), **sans aucune modification nécessitant de recompiler l'APK Android**.

- [x] **Partie A — Pointage Groupé des Charges Fixes (« Pointer jusqu'à aujourd'hui ») :**
  * **Backend (`envelope.controller.ts`, `period.routes.ts`) :**
    * Créer l'endpoint `PATCH /api/periods/:periodId/envelopes/bulk-paid` (protégé par JWT + `assertBudgetAccess` `owner`/`editor`, validé par Zod : `{ envelopeIds: string[], isPaid: boolean }`).
    * Mettre à jour de manière cohérente les `EnvelopeModel` (`pillar: 'fixed_charge'` appartenant à `periodId`, `isPaid` et `spentOrPaidAmount = isPaid ? allocatedAmount : 0`), recalculer la période via `recalculatePeriodSummary(periodId)` et diffuser l'événement SSE (`realtime.service.ts`) en budget partagé.
  * **Frontend (`envelope.service.ts`, `useBudgetMutations.ts`, `FixedChargesList.tsx`) :**
    * Ajouter `bulkUpdateEnvelopesPaid(periodId, envelopeIds, isPaid)` dans `envelope.service.ts` et `bulkTogglePaidMutation` dans `useBudgetMutations.ts` avec **Optimistic UI + rollback** sur erreur et invalidation de `['analytics']` / `['weekly-habit']`.
    * Afficher un bouton contextuel **`✓ Pointer X charges échues (Y €)`** dans `FixedChargesList.tsx` (uniquement si `>= 2` charges fixes non payées ont une date `<= aujourd'hui`), ouvrant un `BottomSheet` de confirmation (cases pré-cochées modifiables + aperçu live **`Solde estimé en compte : Ancien → Nouveau`** + bouton **`Confirmer le pointage`**).
    * Afficher un toast **« Annuler »** (5 s) permettant d'inverser le pointage groupé en 1 tap, en **modes clair et sombre** (Modes Essentiel & Détaillé).
- [x] **Partie B — Alertes Web Push Intelligentes, Anti-Spam & Cron Externe Render :**
  * **Modèles (`Envelope.model.ts`, `User.model.ts`, `env.ts`) :**
    * Ajouter sur `EnvelopeModel` les champs optionnels d'anti-spam : `lastDueAlertSentAt?: Date` et `lastThresholdAlertLevel?: number` (`80` ou `100`).
    * Ajouter sur `User.notificationPreferences` le champ `envelopeThresholdPercent?: number` (`75 | 80 | 90`, défaut `80`), modifiable via `PATCH /api/notifications/preferences`.
    * Ajouter la variable d'environnement optionnelle `CRON_SECRET` dans `backend/src/config/env.ts` et `backend/.env.example`.
  * **Backend (`pushNotification.service.ts`, `notification.controller.ts`, `notification.routes.ts`) :**
    * **Endpoint Cron sécurisé :** Créer `POST /api/notifications/cron/run` protégé par `X-Cron-Secret` (comparaison à temps constant `crypto.timingSafeEqual`, retour `401`/`503` si invalide/non configuré) exécutant `checkAndSendDueAlerts`, `checkAndSendEnvelopeThresholdAlerts`, `checkAndSendDailyReminders` et `checkAndSendWeeklyDigestPush` (compatible GitHub Actions / cron-job.org sur Render Free Tier).
    * **Anti-spam & Messages contextuels :**
      * Regrouper les charges fixes dues à J-2 par budget/utilisateur (*« 📅 2 prélèvements dans 2 jours : Loyer + Internet (920 €) »*) et marquer `lastDueAlertSentAt` pour éviter tout doublon.
      * Enrichir `checkAndSendEnvelopeThresholdAlerts` avec le **seuil utilisateur** (`envelopeThresholdPercent`), le **nombre de jours restants** dans le cycle (*« 🛒 Enveloppe Courses à 85 % alors qu'il reste 12 jours »*) et la déduplication `lastThresholdAlertLevel` (1 seule alerte au seuil configuré, puis 1 seule à 100 %).
      * Implémenter `checkAndSendWeeklyDigestPush(now)` et le brancher dans `startNotificationScheduler()` pour envoyer le *Point du dimanche* selon `weeklyDigestEnabled` / `weeklyDigestDay` / `weeklyDigestHour`.
  * **Frontend (`NotificationsSettingsSection.tsx` / `ProfileSheet.tsx`) :**
    * Ajouter le sélecteur de seuil d'alerte d'enveloppe (`75 %` / `80 %` / `90 %`) dans `ProfileSheet → Alertes`, compatible **modes clair et sombre**.
- [x] **Garantie Zéro Recompilation Android :**
  * Vérifier via `git status` qu'**aucun fichier** sous `frontend/android/`, `frontend/capacitor.config.ts` ni le contrat natif `WidgetBridge` / deep-links `eparnio://` n'a été modifié.
- [x] **Tests (Nouveaux Tests & Non-Régression Complète) & Documentation :**
  * **Nouveaux tests Backend :**
    * `backend/src/__tests__/bulkPaidEnvelopes.test.ts` : pointage groupé (`isPaid: true` / rollback `false`), recalcul `spentOrPaidAmount` & `summary`, refus `viewer` (`403`), filtrage strict `pillar: 'fixed_charge'`.
    * Extension de `backend/src/__tests__/notifications.test.ts` : anti-spam `lastDueAlertSentAt` & `lastThresholdAlertLevel` (pas de double envoi), regroupement J-2, message avec jours restants & seuil personnalisé, `checkAndSendWeeklyDigestPush`, et sécurité `POST /api/notifications/cron/run` (`401` sans/mauvais secret, `200` avec bon secret).
  * **Nouveaux tests Frontend :**
    * Extension de `frontend/src/__tests__/income-fixed.test.tsx` : affichage conditionnel du bouton `Pointer X charges échues`, tiroir de confirmation avec aperçu du *Solde estimé en compte*, désélection d'une charge et toast `Annuler` (modes clair & sombre).
    * Extension de `frontend/src/__tests__/useBudgetMutations.test.tsx` : Optimistic UI + rollback sur `bulkTogglePaidMutation`.
  * **Non-Régression & Documentation :** Exécuter `npm run typecheck`, `npm test --prefix backend`, `npm test --prefix frontend` et `npm run build` (`< 500 Ko`, 0 warning Vite), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 75 : Date Réelle Estimée d'Atteinte des Objectifs d'Épargne *(Rythme Réel sur 3 Mois — Zéro Recompilation Android)*

> **Objectif :** Compléter la mensualité théorique (*Sinking Funds*) par une projection concrète basée sur la **moyenne réelle des versements des 3 derniers mois** afin de motiver l'utilisateur sur chaque objectif d'épargne (*« À ton rythme actuel de 120 €/mois : objectif atteint en mars 2028 »*).

- [x] **Backend (`goal.controller.ts` / `goalProjection.service.ts`) :**
  * Calculer pour chaque objectif de `GET /api/budgets/:budgetId/goals` :
    * `averageMonthlyContribution3m` : moyenne des versements réels (`EnvelopeModel` `pillar: 'savings'`, `linkedGoalId: goal._id`) sur les **3 dernières périodes** du budget (hors retraits).
    * `estimatedCompletionDate` (`string | null`, ISO `YYYY-MM-DD`) et `monthsToTarget` (`number | null`) lorsque `currentAmount < targetAmount` et `averageMonthlyContribution3m > 0`.
- [x] **Frontend (`SavingsGoalsList.tsx`, `sinkingFund.ts`, `budget.types.ts`) :**
  * Typer `projection?: { averageMonthlyContribution3m: number; estimatedCompletionDate: string | null; monthsToTarget: number | null }` sur `SavingsGoalItem`.
  * Afficher sur chaque `SavingsGoalCard` (Modes Essentiel & Détaillé, **modes clair et sombre**) une mention sobre et motivante :
    * Si `currentAmount < targetAmount` et rythme `> 0` : *« À ton rythme actuel (`X €/mois`) : objectif atteint en **mois année** »*.
- [x] **Tests & Non-Régression :**
  * Tests unitaires Backend (`backend/src/__tests__/goalProjection.test.ts`) sur le calcul de moyenne 3 mois (0 versement, objectif déjà atteint, rythme régulier, historique < 3 mois).
  * Validation `npm run typecheck && npm run build` (0 modification Android) et mise à jour de `ROADMAP.md`.


---

## Étape 76 : Recherche Globale Enrichie (Plage de Dates, Montants, Tags `#`) & Somme Instantanée *(Zéro Recompilation Android)*

> **Objectif :** Permettre de répondre en 2 secondes à des questions concrètes (*« Combien j'ai dépensé chez Carrefour ou avec `#vacances` cette année ? »*) directement depuis `GlobalSearchModal`.

- [x] **Backend (`search.service.ts`, `search.controller.ts`, `budget.routes.ts`) :**
  * Étendre `GET /api/budgets/:id/search` avec les paramètres optionnels validés par Zod : `dateFrom`, `dateTo`, `minAmount`, `maxAmount`, `tag` (normalisé sans `#`).
  * Retourner en plus de `items[]` un agrégat `summary: { count: number; totalAmount: number; expensesTotal: number; incomesTotal: number }`.
- [x] **Frontend (`GlobalSearchModal.tsx`, `search.service.ts`) :**
  * Ajouter une barre de filtres repliable/compacte dans `GlobalSearchModal` : **Période** (*Ce mois*, *3 mois*, *Cette année*, *Personnalisée* `Du / Au`), **Montant** (`Min € / Max €`) et **Tag `#`** + bouton **Réinitialiser**.
  * Afficher un bandeau de **Somme instantanée** en tête des résultats (*« X résultats · Total : Y € »*), compatible **modes clair et sombre** (Modes Essentiel & Détaillé).
- [x] **Tests & Non-Régression :**
  * Validation `npm run typecheck`, `search.test.ts` et `npm run build` (0 modification Android) et mise à jour de `ROADMAP.md`.


---

## Étape 77 : Comparaison par Enveloppe (vs Mois Précédent & Moyenne 3 Mois) *(Pilotage — Mode Détaillé — Zéro Recompilation Android)*

> **Objectif :** Aider l'utilisateur à ajuster ses plafonds Base Zéro en comparant la consommation de chaque enveloppe variable au **mois précédent** et à sa **moyenne réelle sur 3 mois** (*« +32 € (+11 %) vs ta moyenne sur 3 mois »*).

- [x] **Backend (`analytics.controller.ts` / `envelopeComparison.service.ts`) :**
  * Calculer dans `GET /api/periods/:periodId/analytics` un tableau `envelopeComparisons[]` (chaîné par `previousEnvelopeId` avec fallback sur nom normalisé sur les 3 périodes précédentes) exposant pour chaque enveloppe variable :
    * `envelopeId`, `currentSpent`, `previousMonthSpent`, `average3mSpent`, `deltaVsPrevious`, `deltaVsAverage3m`, `percentVsAverage3m`.
- [x] **Frontend (`EnvelopeComparisonCard.tsx`, `MonthlyInsights.tsx`, `budget.types.ts`) :**
  * Ajouter une carte synthétique **`EnvelopeComparisonCard.tsx`** dans **`Budget > Pilotage`** (Mode détaillé, modes clair & sombre) listant les plus forts écarts (hausses et économies) avec bascule rapide *Moy. 3 mois* / *Mois préc.*.
- [x] **Tests & Non-Régression :**
  * Tests unitaires Backend (`backend/src/__tests__/envelopeComparison.test.ts`) sur `computeEnvelopeComparisonItem` (hausse, économie, historique vide et division par 0 protégée).
  * Validation `npm run typecheck && npm run build` (0 modification Android) et mise à jour de `ROADMAP.md`.


---

## Étape 78 : Refactorisation Modulaire, Performance Réseau, Observabilité & Résilience UX *(100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Renforcer durablement la maintenabilité, les performances réseau en 4G, l'observabilité en production et la tolérance aux erreurs côté client, sans aucune modification native Android (déploiement transparent via Vercel + Render).

- [x] **1. Découpage Modulaire Frontend (`App.tsx` & `useBudgetMutations.ts`) :**
  * **Extraction des 5 vues d'onglets depuis `frontend/src/App.tsx` (1 450 lignes) vers `frontend/src/features/tabs/` :**
    * `RevenuesTab.tsx` : synthèse Donut (`€ | %`) + historique des revenus + mode gestion `⚙️`.
    * `FixedChargesTab.tsx` : jauge circulaire `Reste à dépenser` + pointage groupé + historique des dépenses fixes.
    * `EnvelopesTab.tsx` : jauge globale `Reste dans les enveloppes` + grille pastel 2 colonnes + accès détail.
    * `SavingsTab.tsx` : synthèse Donut d'épargne + liste des objectifs et versements.
    * `BudgetTab.tsx` : sous-vues `Synthèse` (Essentiel / Détaillé), `Calendrier` et `Patrimoine` + modules budget commun.
  * **Extraction de l'orchestrateur de modales (`frontend/src/components/layout/AppModals.tsx`) :**
    * Centraliser le rendu de l'ensemble des `BottomSheet` et modales lazy-loadées (`Suspense`) afin de ramener `App.tsx` à un orchestrateur concis (< 350 lignes) dédié au cycle de vie global, au thème, au `MobileShell` et à la navigation.
  * **Scission de `frontend/src/hooks/useBudgetMutations.ts` (668 lignes) par domaine dans `frontend/src/hooks/mutations/` :**
    * `useEnvelopeMutations.ts` (création, édition, suppression, réordonnancement, pointage et pointage groupé d'enveloppes/revenus/charges fixes).
    * `useTransactionMutations.ts` (ajout, édition, suppression, remboursement et fractionnement de transactions avec Optimistic UI).
    * `useGoalMutations.ts` (création, édition, suppression, versements et retraits d'objectifs d'épargne).
    * Conserver `useBudgetMutations.ts` comme façade d'agrégation rétrocompatible afin de ne casser aucun import existant.
- [x] **2. Allègement des Contrôleurs Backend (`transaction.controller.ts` & `auth.controller.ts`) :**
  * **Extraction vers `backend/src/services/transaction.service.ts` :**
    * Déplacer la logique métier de `transaction.controller.ts` (652 lignes) : création simple et fractionnée (`splitGroupId`), mise à jour, suppression, recalcul des montants dépensés sur l'enveloppe/période, émission des événements SSE temps réel (`realtime.service.ts`) et synchronisation des alertes Web Push.
    * Garder `transaction.controller.ts` strictement concentré sur l'extraction HTTP (`req.params`, `req.body`, `req.user`), la validation et le formatage des réponses HTTP.
  * **Extraction vers `backend/src/services/auth.service.ts` :**
    * Déplacer la logique métier de `auth.controller.ts` (621 lignes) : inscription (vérification code d'invitation prod, hashage mot de passe, création du budget personnel initial), connexion, génération/renouvellement JWT, mise à jour des préférences utilisateur (`theme`, `budgetViewMode`, `budgetStartDay`, `onboardingCompletedAt`) et réinitialisation de mot de passe.
    * Garantir la stricte rétrocompatibilité de tous les contrats API (`/api/auth/*`, `/api/transactions/*`) et codes d'erreur HTTP.
- [x] **3. Performance Réseau & Observabilité Backend (`app.ts`, `logger.ts`) :**
  * **Compression HTTP (`compression`) dans `backend/src/app.ts` :**
    * Installer `compression` (et `@types/compression`) et l'activer sur les réponses JSON/texte avec filtre excluant explicitement les flux SSE (`Content-Type: text/event-stream` ou en-tête `x-no-compression`) afin de ne jamais bufferiser la synchronisation temps réel.
  * **Logging structuré avec `requestId` (`backend/src/utils/logger.ts`, `app.ts`, `error.middleware.ts`) :**
    * Mettre en place un logger structuré JSON en production (`pino` + `pino-http`, format lisible en développement, silencieux en `NODE_ENV=test`) attachant un identifiant unique `X-Request-Id` à chaque requête.
    * Masquer systématiquement les champs sensibles (`redact`: `req.headers.authorization`, `req.headers.cookie`, `password`, `token`, `refreshToken`) et inclure `requestId` dans les logs d'erreur de `error.middleware.ts`.
- [x] **4. Résilience UI : `ErrorBoundary` React & Toast d'Annulation (« Undo ») :**
  * **Composant `frontend/src/components/ui/ErrorBoundary.tsx` :**
    * Envelopper l'application (et les vues lazy-loadées) dans un `ErrorBoundary` React élégant, compatible **modes clair et sombre**, affichant un message rassurant (*« Une erreur inattendue est survenue »*) et un bouton tactile **`Recharger l'application`** (sans jamais exposer de stacktrace brute à l'utilisateur final).
  * **Système de Toast avec action `Annuler` (`frontend/src/components/ui/ActionToast.tsx` & `useUndoableAction.ts`) :**
    * Remplacer le toast texte simple de `App.tsx` par un `ActionToast` accessible (`role="status"`, `aria-live="polite"`, positionné au-dessus de la `BottomNav`, compatible **modes clair et sombre**) supportant une action **`Annuler`** pendant **5 secondes** avec barre de progression visuelle.
    * Brancher le mécanisme **Undo (5s)** sur :
      1. **Suppression d'une transaction variable** (masquage optimiste immédiat + annulation avant appel `DELETE` définitif, ou restauration si annulé).
      2. **Bascule de pointage (`Payée` / `À venir`) d'une charge fixe ou d'un revenu** (retour à l'état précédent en 1 tap en cas de faux tap sur mobile).
- [x] **5. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend :**
    * Tests unitaires sur `transaction.service.ts` et `auth.service.ts`.
    * Tests d'intégration sur `app.ts` vérifiant l'en-tête `X-Request-Id`, la compression `gzip` sur les routes JSON et la non-compression des routes SSE (`text/event-stream`).
  * **Nouveaux tests Frontend :**
    * Tests sur `ErrorBoundary.tsx` (capture d'erreur d'un composant enfant, affichage du fallback clair/sombre et action de récupération).
    * Tests sur `ActionToast.tsx` et le flux **Undo** (affichage du bouton `Annuler`, annulation dans les 5s empêchant/annulant la mutation, exécution effective à l'expiration du délai).
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (zéro régression, zéro modification Android).
    * Mettre à jour `ROADMAP.md` et `ARCHITECTURE.md` (nouvelle arborescence modulaire `features/tabs/`, `hooks/mutations/`, services Backend).


---

## Étape 79 : Rééquilibrage d'Enveloppe en 1 Tap (« Combler un Dépassement » — *Roll with the Punches*) *(100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Appliquer le pilier clé de la méthode **Budget Base Zéro** (*« Roll with the Punches »*) : lorsqu'une enveloppe variable passe en dépassement (solde restant négatif), permettre à l'utilisateur de **combler exactement le déficit en 1 tap** depuis une ou plusieurs enveloppes excédentaires (prioritairement *Imprévus* ou celles ayant le plus de marge), tout en maintenant l'équilibre global à `0 €`.

- [x] **Backend — Endpoint Atomique de Transfert de Plafond (`envelope.controller.ts`, `envelope.routes.ts`, `envelopeRebalance.service.ts`) :**
  * Créer `POST /api/periods/:periodId/envelopes/transfer` (protégé par `requireAuth` et `assertBudgetAccess` avec rôle `owner` ou `editor`).
  * Validation Zod stricte (`transferEnvelopeBudgetBodySchema`) :
    * `targetEnvelopeId` (ObjectId valide, enveloppe cible en dépassement ou à renforcer),
    * `transfers`: tableau non vide de `{ sourceEnvelopeId: string; amount: number }` (montants strictement positifs, arrondis à 2 décimales, `sourceEnvelopeId !== targetEnvelopeId`, sans doublons de source).
  * **Garde-fous métier (`envelopeRebalance.service.ts`) :**
    * Vérifier que toutes les enveloppes (sources et cible) appartiennent bien à la même `periodId` et au pilier `variable_envelope`.
    * Vérifier que chaque enveloppe source dispose d'un excédent suffisant (`source.allocatedAmount - source.spentOrPaidAmount >= amount`) pour ne jamais créer un nouveau dépassement involontaire (retour HTTP `400` clair sinon).
    * Décrémenter `allocatedAmount` sur chaque source et incrémenter `allocatedAmount` sur la cible de la somme totale transférée (garantissant un **delta net nul** sur le total alloué de la période).
    * Recalculer la synthèse de la période (`recalculatePeriodSummary`) afin de préserver la cohérence mathématique (`remainingToAllocate` et `remainingToLive` inchangés).
    * Émettre un événement SSE temps réel (`realtime.service.ts`) pour synchroniser instantanément les membres en budget commun.
  * Retourner `{ targetEnvelope, sourceEnvelopes, totalTransferred, periodSummary }`.
- [x] **Frontend — Algorithme de Suggestion & Tiroir « Combler le dépassement » (`rebalanceSuggestions.ts`, `CoverOverspendSheet.tsx`, `envelope.service.ts`) :**
  * **Moteur de suggestion intelligent (`frontend/src/utils/rebalanceSuggestions.ts`) :**
    * Calculer le déficit exact de l'enveloppe cible : `deficit = Math.max(0, spentOrPaidAmount - allocatedAmount)`.
    * Filtrer les autres enveloppes variables de la période ayant un solde disponible strictement positif (`available = allocatedAmount - spentOrPaidAmount > 0`).
    * Classer les sources suggérées par pertinence :
      1. En priorité absolue, toute enveloppe dont le nom correspond à un fonds tampon (*Imprévus*, *Divers*, *Tampon*, *Sécurité* — comparaison insensible à la casse/accents) si son solde est `> 0`.
      2. Ensuite les enveloppes pouvant couvrir **100 % du déficit à elles seules**, triées par excédent disponible décroissant.
      3. Si aucune enveloppe unique ne suffit, proposer un **plan combiné automatique** (répartition multi-enveloppes jusqu'à couvrir le déficit, ou au maximum disponible si l'excédent global est inférieur au déficit).
  * **Points d'entrée UI (Modes Essentiel & Détaillé, Clair & Sombre) :**
    * Dans **`EnvelopeDetailPage.tsx`** : dès que `remaining < 0`, afficher un bandeau d'alerte bienveillant rouge doux avec le bouton tactile **`Combler le dépassement (+X,XX €)`**.
    * Dans **`EnvelopesList.tsx` / `PastelEnvelopeCard.tsx`** : afficher un badge/raccourci discret **`Combler`** sur les cartes en dépassement (ou accès direct au tap).
    * Dans **`EnvelopesAtRiskCard.tsx`** (onglet Budget) : bouton rapide **`Combler`** à côté de chaque enveloppe dépassée.
  * **Tiroir `CoverOverspendSheet.tsx` (`BottomSheet` Mobile-First) :**
    * En-tête synthétique : emoji + nom de l'enveloppe en dépassement, déficit exact en rouge (`-X,XX €`) et aperçu du nouveau solde après transfert (`0,00 €` en vert).
    * **Action 1 tap recommandée :** bouton principal pré-calculé (*« Prendre X,XX € depuis 🛡️ Imprévus (reste Y,XX €) »* ou plan multi-enveloppes) validable immédiatement en 1 clic.
    * **Mode personnalisé (optionnel) :** liste des autres enveloppes excédentaires permettant de choisir manuellement une autre source ou d'ajuster le montant à transférer.
    * **Feedback & Synchronisation :** retour haptique (`triggerHaptic`), invalidation des caches TanStack Query (`['envelopes']`, `['period']`, `['analytics']`) et toast de confirmation (*« Dépassement comblé : +X,XX € transférés vers 🛒 Courses »*).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/envelopeRebalance.test.ts`) :**
    * Transfert simple (1 source → 1 cible) et multi-sources (2 sources → 1 cible), vérification de la conservation du total alloué et de `remainingToAllocate`.
    * Rejets `400` (excédent insuffisant sur la source, source === cible, montant `<= 0`, enveloppe d'une autre période ou d'un autre pilier `fixed_charge`/`income`), `403` pour rôle `viewer` et `401` sans JWT.
  * **Nouveaux tests Frontend :**
    * Tests unitaires sur `rebalanceSuggestions.ts` (priorité *Imprévus*, source unique suffisante, plan multi-enveloppes, cas sans excédent disponible).
    * Tests UI sur `CoverOverspendSheet.tsx` (affichage du déficit, transfert en 1 tap, sélection manuelle d'une autre source, modes clair et sombre).
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (zéro régression, zéro modification Android).
    * Mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 80 : Fil d'Activité Récente en Budget Commun *(Timeline Persistée & Badge Non-Lu — 100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Compléter les notifications temps réel SSE (qui ne s'affichent que si l'application est ouverte à l'instant T) par un **fil d'activité persistant** en Budget Commun, permettant à chaque membre de voir en un coup d'œil ce qui a changé depuis sa dernière visite (*« Marie a ajouté 38,50 € dans 🛒 Courses · il y a 2h »*, *« Paul a pointé 🏠 Loyer »*).

- [x] **Backend — Modèle `BudgetActivity`, Journalisation & API (`BudgetActivity.model.ts`, `activity.service.ts`, `budget.controller.ts`, `budget.routes.ts`) :**
  * **Modèle Mongoose `BudgetActivityModel` :**
    * Champs : `budgetId` (ref `Budget`, indexé), `actorUserId` (ref `User`), `actorName` (snapshot prénom pour éviter des `populate` coûteux), `actionType` (`'transaction_added' | 'transaction_updated' | 'transaction_deleted' | 'envelope_created' | 'envelope_paid_toggled' | 'envelope_rebalanced' | 'goal_contributed' | 'member_joined'`), `metadata` (`{ amount?: number; label?: string; envelopeName?: string; envelopeEmoji?: string; targetEnvelopeName?: string; isPaid?: boolean }`), `createdAt`.
    * **Index MongoDB :** `{ budgetId: 1, createdAt: -1 }` pour des lectures instantanées + **index TTL** (`expireAfterSeconds: 90 * 24 * 3600`, soit 90 jours) afin que l'historique reste léger et ne surcharge jamais la base.
  * **Service `activity.service.ts` :**
    * `recordBudgetActivity(...)` : fonction non-bloquante (ne fait jamais échouer la mutation principale en cas d'erreur) déclenchée uniquement lorsque `budget.type === 'shared'`, branchée sur les points d'émission déjà couverts par `realtime.service.ts` (transactions, pointage charges fixes/revenus, rééquilibrage d'enveloppes, versements d'épargne, arrivée d'un membre).
    * Inclure le nettoyage de `BudgetActivityModel` dans `accountDeletion.service.ts` et lors de la suppression d'un budget.
  * **Endpoint `GET /api/budgets/:id/activity` (protégé par `requireAuth` et `assertBudgetAccess`) :**
    * Paramètres de requête validés par Zod : `limit` (défaut `25`, max `50`), `before` (curseur date ISO optionnel pour la pagination *« Voir plus »*).
    * Retourne `{ items: BudgetActivityItem[], hasMore: boolean, nextCursor: string | null }`.
- [x] **Frontend — Cloche d'Activité, Badge Non-Lu & Tiroir Timeline (`ActivityFeedSheet.tsx`, `TopHeader.tsx`, `activity.service.ts`) :**
  * **Point d'entrée discret (uniquement si `activeBudget.type === 'shared'`) :**
    * Ajouter une **icône cloche (`🔔`)** dans `TopHeader.tsx` (et un raccourci dans la section Budget Commun de l'onglet **Budget**) affichant une **pastille violette/rouge** lorsqu'au moins une action d'un **autre membre** est plus récente que le dernier horodatage consulté (`localStorage` par `budgetId`).
    * Mettre à jour automatiquement le compteur/cache TanStack Query (`['budget-activity', activeBudgetId]`) à la réception d'un événement SSE dans `useBudgetRealtimeSync.ts`.
  * **Tiroir `ActivityFeedSheet.tsx` (`BottomSheet` Mobile-First, Modes Clair & Sombre) :**
    * Liste chronologique groupée par période (*Aujourd'hui*, *Hier*, *Cette semaine*, *Plus ancien*).
    * Chaque ligne affiche : pastille/initiale colorée du membre auteur, phrase naturelle lisible en français (*« Marie a ajouté 38,50 € dans 🛒 Courses »*, *« Paul a pointé 🏠 Loyer comme payée »*, *« Alex a transféré 25,00 € vers 🛒 Courses »*), horodatage relatif (*« il y a 12 min »*, *« il y a 2h »*) et montant formaté (`tabular-nums`).
    * Bouton **`Charger plus`** si `hasMore === true` et état vide bienveillant (*« Aucune activité récente sur ce budget commun »*).
    * Marquage automatique comme « lu » dès l'ouverture du tiroir.
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/budgetActivity.test.ts`) :**
    * Enregistrement automatique d'une activité sur un budget `shared` lors de la création d'une transaction, du pointage d'une charge fixe et d'un versement d'épargne ; vérification qu'aucune activité n'est créée sur un budget `personal`.
    * Pagination par curseur `before` + `limit`, contrôle d'accès `403` (non-membre) et `401` (sans JWT).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/activityFeed.test.tsx`) :**
    * Rendu de `ActivityFeedSheet` (groupement temporel, formatage des différents types d'actions, état vide, modes clair et sombre) et affichage/disparition du badge non-lu sur la cloche.
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (zéro régression, zéro modification Android).
    * Mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 81 : Mode Discret / Confidentialité (`👁️` dans le Header — Floutage Instantané des Montants) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Permettre à l'utilisateur de consulter Eparnio ou de saisir une dépense dans les transports ou en public en toute sérénité : un bouton **œil (`👁️` / `🙈`)** dans `TopHeader` floute instantanément tous les montants affichés sur l'ensemble de l'application, avec persistance locale et zéro décalage de mise en page (`CLS = 0`).

- [x] **État Global & Persistance Locale (`usePrivacyMode.ts`, `index.css`) :**
  * Créer un hook/store léger `frontend/src/hooks/usePrivacyMode.ts` gérant `isPrivacyMode: boolean`, `togglePrivacyMode()`, `setPrivacyMode(value)` persisté dans `localStorage` (`eparnio_privacy_mode`).
  * Appliquer/retirer dynamiquement la classe globale `privacy-mode` sur `document.documentElement` (`<html>`) dès le montage pour un rendu instantané sans flash au rechargement.
  * **Style CSS global (`frontend/src/index.css`) :**
    * En mode `.privacy-mode`, flouter proprement tous les montants (`tabular-nums` et éléments marqués `[data-sensitive-amount="true"]`) via `filter: blur(6px); user-select: none; transition: filter 150ms ease;` afin de couvrir **100 % des onglets, cartes, jauges, graphiques et historiques** sans aucun saut de mise en page.
    * **Exception de saisie active :** ne jamais flouter les champs de saisie actifs (`input`, `textarea`, pavé numérique `NumericKeypad` marqué `data-privacy-exempt="true"`) afin que l'utilisateur puisse toujours saisir une dépense normalement même en mode discret.
- [x] **Bouton Tactile dans `TopHeader.tsx` & Raccourci Clavier (`TopHeader.tsx`, `MobileShell.tsx`, `App.tsx`) :**
  * Ajouter un bouton rond tactile (`44px × 44px`, icône `Eye` / `EyeOff` de `lucide-react`) dans `TopHeader.tsx` avec :
    * `aria-pressed={isPrivacyMode}`, `aria-label` dynamique (*« Masquer les montants »* / *« Afficher les montants »*),
    * état actif visuellement distinct (fond violet doux / bordure violette en modes clair et sombre),
    * retour haptique (`triggerHaptic('light')`) au tap.
  * Ajouter un raccourci clavier optionnel (`Alt + H`, ignoré lorsque le focus est dans un champ texte) pour activer/désactiver rapidement le mode discret sur ordinateur/tablette.
  * *(Optionnel)* Exposer aussi le basculement dans `ProfileSheet.tsx` (section *Confidentialité*).
- [x] **Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/privacyMode.test.tsx`) :**
    * Bascule du bouton `Eye` / `EyeOff` dans `TopHeader`, vérification de `aria-pressed`, ajout/retrait de la classe `privacy-mode` sur `document.documentElement`, persistance dans `localStorage` et raccourci clavier `Alt + H`.
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (zéro régression, zéro modification Android).
    * Mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 82 : Polish UI/UX Mobile-First (`TopHeader` Petits Écrans, Skeletons, Raccourcis « Combler » & Accessibilité `BottomSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Peaufiner l'ergonomie Mobile-First sur petits écrans (360–375 px), fluidifier les transitions de chargement avec des skeletons animés, rendre le rééquilibrage d'enveloppe accessible en 1 tap depuis la grille *Enveloppes* et les alertes *Budget*, et renforcer l'accessibilité clavier/focus de tous les `BottomSheet`.

- [x] **1. Densité & Responsive de `TopHeader.tsx` sur Petits Écrans (360–375 px) :**
  * Ajouter `min-w-0 flex-1` et `truncate` sur le bloc `Bonjour Prénom` + nom du budget actif afin qu'un prénom long ou les 4 boutons d'action en Budget Commun (`Recherche`, `Mode Discret`, `Cloche`, `Budget Switcher`) ne provoquent jamais de débordement horizontal ni de retour à la ligne disgracieux.
  * Adapter l'espacement et la taille des boutons d'action (`gap-1.5 sm:gap-2`, `h-10 w-10 sm:h-11 sm:w-11` tout en conservant une zone tactile confortable et accessible) en modes clair et sombre.
- [x] **2. États de Chargement par Skeletons Animés (`Skeleton.tsx`, `ActivityFeedSheet.tsx`, `BudgetCalendarView.tsx`, `EnvelopeDetailPage.tsx`) :**
  * Créer un composant réutilisable léger `frontend/src/components/ui/Skeleton.tsx` (`animate-pulse`, compatible **modes clair et sombre**).
  * Remplacer les textes bruts *« Chargement… »* par des skeletons structurés (lignes de timeline dans `ActivityFeedSheet`, grille de jours dans `BudgetCalendarView`, liste de transactions dans `EnvelopeDetailPage`) pour une perception de fluidité accrue sur mobile 4G.
- [x] **3. Accès Direct au Bouton « Combler » depuis la Grille Enveloppes & les Alertes Budget (`PastelEnvelopeCard.tsx`, `EnvelopesList.tsx`, `EnvelopesAtRiskCard.tsx`, `App.tsx`) :**
  * Sur **`PastelEnvelopeCard.tsx` / `EnvelopesList.tsx`** : lorsqu'une enveloppe variable est en dépassement (`remaining < 0`), afficher un petit bouton/pillule cliquable **`Combler`** (stoppant la propagation du clic sur la carte) ouvrant directement `CoverOverspendSheet` sans avoir à entrer dans le détail de l'enveloppe.
  * Sur **`EnvelopesAtRiskCard.tsx`** (onglet *Budget*) : ajouter un bouton rapide **`Combler`** à côté de chaque enveloppe dépassée ouvrant également `CoverOverspendSheet`.
- [x] **4. Accessibilité Clavier & Focus des `BottomSheet` (`BottomSheet.tsx`) :**
  * Vérifier et harmoniser dans `frontend/src/components/ui/BottomSheet.tsx` :
    * fermeture fiable via la touche `Escape`,
    * sauvegarde et **restauration automatique du focus** vers l'élément déclencheur à la fermeture du tiroir,
    * attributs ARIA cohérents (`aria-modal="true"`, `aria-labelledby` relié au titre du tiroir).
- [x] **5. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/uiUxPolish.test.tsx`) :**
    * Vérification du rendu responsive de `TopHeader` (4 boutons + troncature prénom long).
    * Rendu des `Skeleton` dans `ActivityFeedSheet` (`isLoading={true}`).
    * Clic sur le badge **`Combler`** dans `PastelEnvelopeCard` / `EnvelopesList` (appel du callback sans ouvrir le détail).
    * Fermeture sur `Escape` et restauration du focus dans `BottomSheet`.
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (zéro régression, zéro modification Android).
    * Mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 83 : Optimisation Performance Frontend & Backend (`React.lazy`, Requêtes Conditionnelles, `.lean()` Mongoose & Compression Async) *(100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Réduire significativement le poids du bundle initial PWA, éliminer les appels API inutiles au démarrage sur l'onglet par défaut, diminuer l'empreinte RAM/CPU sur Render Free Tier via `.lean()` et rendre la compression Gzip non-bloquante, tout en garantissant **zéro régression fonctionnelle**.

- [x] **1. Code-Splitting Complémentaire des Modales Lourdes (`frontend/src/App.tsx`) :**
  * Passer en `React.lazy()` (encapsulés dans un `<Suspense fallback={null}>` dédié) les tiroirs lourds non nécessaires au premier rendu :
    * `QuickAddExpenseSheet` (755 lignes), `CreationFormModal` (646 lignes), `AddExpenseSheet` (614 lignes), `ActivityFeedSheet`, `WeeklyDigestSheet`, `CoverOverspendSheet`.
  * **Garde-fou non-régression :** ne rendre chaque modale lazy que lorsque son état `isOpen` est vrai (ou conserver son montage propre avec `Suspense`) afin d'éviter tout flash visuel et de ne jamais déclencher le téléchargement du chunk avant l'ouverture réelle.
  * Vérifier avant/après dans la sortie `vite build` la réduction effective du chunk principal `dist/assets/index-*.js` (et zéro warning de taille de chunk).
- [x] **2. Déclenchement Conditionnel des Requêtes Analytiques (`frontend/src/hooks/useBudgetQueries.ts`, `App.tsx`) :**
  * Transmettre `activeTab` à `useBudgetQueries` afin de n'activer les requêtes analytiques lourdes (`trendsQuery`, `netWorthQuery`, `tagsSummaryQuery`, `anomaliesQuery`) **que lorsque `activeTab === 'budget'`** (ou lorsqu'une modale dépendante est ouverte).
  * **Garde-fou non-régression :** conserver actives dès le chargement les requêtes indispensables à tous les onglets (`budgetsQuery`, `periodQuery`, `goalsQuery` pour le calcul de l'épargne/Base Zéro, `suggestionsQuery` uniquement si Quick-Add/AddExpense ouvert), et vérifier qu'aucune carte de *Revenus*, *Dépenses*, *Enveloppes*, *Épargne* ni du widget Android (`useAndroidWidgetSync`) ne manque de données.
- [x] **3. Optimisation des Lectures Mongoose en `.lean()` (`backend/src/services/`, `backend/src/controllers/`) :**
  * Auditer et passer en `.lean()` uniquement les requêtes **100 % lecture seule** (sans appel ultérieur à `.save()` ni aux méthodes d'instance Mongoose) dans les services les plus sollicités : `analytics.controller.ts`, `calendar.service.ts`, `search.service.ts`, `envelopeComparison.service.ts`, `annualWrapped.service.ts`, `export.controller.ts`.
  * **Garde-fou non-régression :** vérifier que les mappeurs (`toEnvelopeResponse`, `toTransactionResponse`, etc.) acceptent proprement les objets plats retournés par `.lean()` (notamment `_id.toString()` et les dates `Date`) et ne jamais appliquer `.lean()` sur une requête suivie d'une mutation `.save()`.
- [x] **4. Compression HTTP Gzip Asynchrone (`backend/src/middlewares/compression.middleware.ts`) :**
  * Remplacer `zlib.gzipSync` par `zlib.gzip` (asynchrone) dans `compressionMiddleware` afin de ne jamais bloquer la boucle d'événements Node.js sur les gros exports JSON (`1–5 Mo`) en production sur Render.
  * **Garde-fou non-régression :** conserver strictement le seuil `>= 1024 octets`, l'en-tête `Vary: Accept-Encoding`, la gestion propre des erreurs de compression (fallback non compressé) et l'**exclusion absolue** des flux SSE (`text/event-stream`) et `x-no-compression`.
- [x] **5. Tests de Non-Régression Exhaustifs, Mesures Avant/Après & Documentation :**
  * **Tests Backend :** exécuter l'intégralité de la suite Backend (`npm run test --prefix backend`) pour valider chaque service passé en `.lean()` + `appObservability.test.ts` sur la compression asynchrone.
  * **Tests Frontend :** exécuter l'intégralité de la suite Frontend (`npm run test --prefix frontend`) pour valider le rendu des modales lazy-loadées et le changement d'onglet vers `Budget` sans donnée manquante.
  * **Validation Complète & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression, 0 modification Android) et relever les gains de taille de bundle.
    * Mettre à jour `ROADMAP.md`, `README.md` et `ARCHITECTURE.md`.


---

## Étape 84 : Fiabilité, Cohérence Technique & Hygiène Réseau (Invalidations Centralisées, Arrondi Monétaire Unifié, Logging Uniforme & `AbortSignal`) *(100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Éliminer les sources subtiles de bugs (caches désynchronisés, écarts d'arrondi flottant, réponses réseau obsolètes qui écrasent l'état courant, logs non structurés), tout en garantissant **zéro régression** sur l'ensemble des parcours existants.

- [x] **1. Centralisation des Invalidations TanStack Query (`frontend/src/utils/queryInvalidation.ts`) :**
  * Créer un helper typé `invalidateBudgetCaches(queryClient, scope)` regroupant les clés de cache cohérentes par domaine :
    * `'period'` (`['period']`, `['envelopes']`, `['transactions']`, `['analytics']`, `['period-anomalies']`, `['weekly-habit']`),
    * `'goals'` (`['goals']`, `['period']`, `['analytics']`, `['net-worth']`),
    * `'budget'` (toutes les clés ci-dessus + `['budgets']`, `['trends']`, `['budget-activity']`).
  * Remplacer progressivement les appels redondants `queryClient.invalidateQueries(...)` dans `App.tsx`, `useBudgetMutations.ts` et les modales par `invalidateBudgetCaches`.
  * **Garde-fou non-régression :** conserver strictement les mêmes préfixes de `queryKey` existants (ne renommer aucune clé TanStack Query) afin de préserver l'Optimistic UI et les mises à jour SSE (`useBudgetRealtimeSync.ts`).
- [x] **2. Utilitaire d'Arrondi Monétaire Unifié côté Frontend (`frontend/src/utils/currency.ts`) :**
  * Créer `roundCurrency(value: number): number` (`Math.round((value + Number.EPSILON) * 100) / 100`, protégé contre `NaN` / `Infinity`) ainsi que `sumCurrency(values: number[]): number`.
  * Remplacer les arrondis ad hoc (`Number(...toFixed(2))`, `Math.round(x * 100) / 100` dupliqués) dans `rebalanceSuggestions.ts`, `EnvelopeDetailPage.tsx`, `App.tsx`, `whatIfSimulator.ts` et `activeBalance.ts`.
  * **Garde-fou non-régression :** vérifier que tous les tests financiers existants (`whatIfSimulator`, `coverOverspend`, `activeBalance`, `sinkingFund`) restent strictement identiques au centime près.
- [x] **3. Uniformisation du Logging Backend (`backend/src/server.ts`, `backend/src/services/email.service.ts`) :**
  * Remplacer les derniers appels `console.log` / `console.error` / `console.info` dans `server.ts` et `email.service.ts` par `logger.info` / `logger.warn` / `logger.error` (`backend/src/utils/logger.ts`) afin que 100 % des logs de production Render soient structurés en JSON et exempts de données sensibles.
  * **Garde-fou non-régression :** conserver le comportement silencieux en `NODE_ENV=test` pour ne pas polluer la sortie Vitest.
- [x] **4. Annulation de Requêtes Concurrentes (`AbortSignal` TanStack Query → Axios) :**
  * Transmettre le `signal?: AbortSignal` fourni par TanStack Query aux appels Axios les plus sujets aux changements rapides (`searchBudgetItems` dans `GlobalSearchModal`, `getOrCreatePeriod` lors de clics rapides `<` / `>` sur `PeriodSelector`, `listBudgetActivity`).
  * **Garde-fou non-régression :** vérifier qu'une annulation (`CanceledError` / `ERR_CANCELED`) est silencieusement ignorée par l'UI sans jamais afficher de faux bandeau d'erreur rouge à l'utilisateur.
- [x] **5. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/technicalReliability.test.tsx`) :**
    * Tests unitaires sur `roundCurrency` / `sumCurrency` (cas limites flottants `0.1 + 0.2`, `1.005`, négatifs, `NaN`).
    * Tests sur `invalidateBudgetCaches` vérifiant exactement les clés invalidées pour chaque scope (`'period'`, `'goals'`, `'budget'`).
  * **Non-régression & Documentation :**
    * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression, 0 modification Android).
    * Mettre à jour `ROADMAP.md`, `README.md` et `ARCHITECTURE.md`.


---

## Étape 85 : Maintenabilité & Découpage Modulaire des Fichiers Volumineux (`AppModals.tsx`, `ProfileSheet`, `useBudgetMutations` & Contrôleurs Backend) *(100 % Web/Backend — Zéro Recompilation Android)*

> **Objectif :** Ramener les fichiers les plus volumineux (> 600 lignes) à des modules courts, lisibles et spécialisés afin d'accélérer les futures évolutions et limiter le risque de régression lors des modifications, tout en préservant **100 % des contrats d'API et des props existantes**.

- [x] **1. Extraction de l'Orchestrateur de Modales (`frontend/src/components/layout/AppModals.tsx`) :**
  * Extraire depuis `frontend/src/App.tsx` (1 460 lignes) l'ensemble du rendu des tiroirs et modales (`CreationFormModal`, `AddExpenseSheet`, `QuickAddExpenseSheet`, `ProfileSheet`, `BudgetSettingsSheet`, `BudgetSwitcherOverlay`, `GlobalSearchModal`, `MonthClosingWizard`, `CsvImportSheet`, `BalanceReconcileSheet`, `InvitePartnerSheet`, `ContributionCalculatorSheet`, `WeeklyDigestSheet`, `ActivityFeedSheet`, `TagDetailModal`) vers `AppModals.tsx`.
  * **Garde-fou non-régression :** conserver exactement les mêmes états et callbacks gérés par `useAppModals` et `App.tsx`, afin de ramener `App.tsx` sous les ~450 lignes sans modifier aucun comportement utilisateur.
- [x] **2. Découpage de `ProfileSheet.tsx` (880 lignes) en Sous-Sections (`frontend/src/features/auth/profile/`) :**
  * Extraire 3 sous-composants autonomes et lisibles :
    * `ProfilePreferencesSection.tsx` (identité, avatar emoji, thème clair/sombre, onglet par défaut, mode Essentiel/Détaillé, jour de cycle `budgetStartDay`),
    * `ProfileSecuritySection.tsx` (mot de passe, clé de récupération `EPAR-XXXX-XXXX`, Passkeys WebAuthn),
    * `ProfileDangerZone.tsx` (export JSON/CSV souveraineté des données + suppression de compte RGPD avec confirmation).
  * **Garde-fou non-régression :** préserver les labels, `aria-label` et flux de confirmation afin que tous les tests existants sur `ProfileSheet` passent sans modification.
- [x] **3. Scission de `useBudgetMutations.ts` (668 lignes) par Domaine (`frontend/src/hooks/mutations/`) :**
  * Extraire 3 hooks spécialisés :
    * `useEnvelopeMutations.ts` (création, mise à jour, suppression, réordonnancement, pointage et pointage groupé),
    * `useTransactionMutations.ts` (ajout, édition, suppression, fractionnement avec Optimistic UI),
    * `useGoalMutations.ts` (objectifs d'épargne, versements et retraits).
  * Conserver `frontend/src/hooks/useBudgetMutations.ts` comme façade d'agrégation rétrocompatible ré-exposant exactement le même objet de retour.
- [x] **4. Poursuite de l'Allègement des Contrôleurs Backend (`transaction.controller.ts` & `auth.controller.ts`) :**
  * Déplacer les blocs métier restants de `transaction.controller.ts` (création simple/fractionnée, mise à jour, suppression + recalcul période + émission SSE) dans `backend/src/services/transaction.service.ts`.
  * Déplacer les blocs métier restants de `auth.controller.ts` (inscription + création du `Budget Perso` initial, connexion, mise à jour profil/préférences) dans `backend/src/services/auth.service.ts`.
  * **Garde-fou non-régression :** conserver 100 % des schémas Zod, codes HTTP (`200`, `201`, `400`, `401`, `403`, `404`, `409`) et payloads JSON de réponse inchangés.
- [x] **5. Non-Régression Complète & Documentation :**
  * Exécuter l'intégralité des suites de tests Backend et Frontend (`npm run typecheck && npm run test:coverage && npm run build`) et vérifier zéro régression et zéro baisse de couverture (0 modification Android).
  * Mettre à jour `ROADMAP.md` et `ARCHITECTURE.md` (nouvelle arborescence `components/layout/AppModals.tsx`, `features/auth/profile/`, `hooks/mutations/`).


---

## Étape 86 : Finitions UX « App Native » (Mode Discret sur Jauges/Donuts SVG, Feedback `PeriodSelector` & Micro-Transitions `fade-in`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Peaufiner les derniers détails visuels et sensoriels de l'application pour un ressenti encore plus fluide et homogène sur mobile (Mode Discret complet sur les graphiques SVG, feedback immédiat au changement de mois sur 4G et micro-transitions douces entre onglets).

- [x] **1. Couverture 100 % du Mode Discret (`privacy-mode`) sur les Jauges & Donuts SVG (`RingGauge.tsx`, `DonutChart.tsx`) :**
  * Ajouter `data-sensitive-amount="true"` sur les montants centraux et légendes chiffrées de `RingGauge.tsx` et `DonutChart.tsx` (`DonutSummaryCard`).
- [x] **2. Indicateur de Chargement Subtil sur `PeriodSelector` (`PeriodSelector.tsx`, `MobileShell.tsx`, `App.tsx`) :**
  * Prop `isLoading` (`periodQuery.isFetching`) avec opacité douce (`opacity-60`), mini spinner `Loader2` et `aria-busy="true"`.
- [x] **3. Micro-Transitions Fluides (`fade-in` 150 ms) entre Onglets & Sous-Vues (`index.css`, `MobileShell.tsx`, `BudgetTab.tsx`) :**
  * Animation CSS `.animate-eparnio-fade-in` (`150ms ease-out`, respectant `prefers-reduced-motion: reduce`) sur `<main key={activeTab}>` et les sous-vues `BudgetTab`.
- [x] **4. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * Tests Frontend (`frontend/src/__tests__/nativeFeelUx.test.tsx`), `npm run typecheck && npm run build` (0 erreur, 0 warning, 0 modification Android) et mise à jour de `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 87 : Indice de Sérénité Budgétaire (`0–100`) & Répartition Cible Personnalisable (`50/30/20` & Profils Types) *(Analyse Financière Bienveillante — 100 % Web/Backend)*

> **Objectif :** Fédérer les signaux clés d'Eparnio (équilibre Base Zéro, respect des enveloppes, répartition personnalisée, régularité d'épargne, matelas de sécurité & Âge de l'argent déjà présents dans `SavingsHealthCard`) en un **Indice de Sérénité Budgétaire (0–100)** ultra-lisible, transparent et non punitif, couplé à un **repère de répartition Fixes / Variables / Épargne 100 % personnalisable** (3 profils types + saisie libre enregistrée par budget).

- [x] **1. Backend — Modèle de Répartition Cible par Budget (`Budget.model.ts`, `budget.controller.ts`, `budget.service.ts`) :**
  * Ajouter un sous-document optionnel `allocationTarget` sur `BudgetModel` (spécifique à chaque espace budgétaire afin qu'un *Budget Perso* et un *Budget Commun* puissent avoir des cibles distinctes) :
    * `preset`: `'classic' | 'tight' | 'saver' | 'custom'` (défaut `'classic'`),
    * `fixedPct`: entier `0..100` (défaut `50`),
    * `variablePct`: entier `0..100` (défaut `30`),
    * `savingsPct`: entier `0..100` (défaut `20`).
  * Valider côté Zod (`PATCH /api/budgets/:budgetId`) que `fixedPct + variablePct + savingsPct === 100` et que chaque valeur est un entier compris entre `0` et `100` (rejet clair HTTP `400` sinon).
  * Retourner `allocationTarget` (avec fallback par défaut `{ preset: 'classic', fixedPct: 50, variablePct: 30, savingsPct: 20 }`) dans `GET /api/budgets` et `PATCH /api/budgets/:budgetId`, et l'inclure dans l'export/import JSON (`export.controller.ts` / `jsonImport.service.ts`, rétrocompatible).
- [x] **2. Backend — Moteur de Calcul de l'Indice de Sérénité (`backend/src/services/serenityScore.service.ts`, `analytics.controller.ts`) :**
  * Créer une fonction pure et déterministe `computeSerenityScore(...)` calculant un score sur **100 points** réparti sur **5 piliers transparents de 20 points** :
    1. **Équilibre Base Zéro (`20 pts`) :** `20` si `remainingToAllocate === 0`, `12` si écart `< 5 %` des revenus, `5` si budget entamé, `0` sinon.
    2. **Maîtrise des enveloppes (`20 pts`) :** proportion d'enveloppes variables actives respectées (`spent <= allocated`).
    3. **Répartition vs Ma Cible (`20 pts`) :** comparaison de la répartition réelle (`Fixes / Variables / Épargne`) à la cible enregistrée `budget.allocationTarget`, avec une **zone de tolérance douce (±5 pts)** pour ne jamais être punitif.
    4. **Effort d'épargne (`20 pts`) :** progression par rapport à `allocationTarget.savingsPct` (et valorisation dès `savings > 0 €`).
    5. **Matelas & Âge de l'argent (`20 pts`) :** `10 pts` sur le matelas de sécurité (`≥ 3 mois` de charges fixes, proratisé en dessous) + `10 pts` sur l'Âge de l'argent FIFO (`≥ 30 jours`, proratisé en dessous).
  * **Gestion bienveillante des cas limites :**
    * Si `plannedIncome === 0` : retourner `status: 'insufficient_data'` (état neutre invitant à saisir les revenus, jamais `0/100`).
    * Si `ageOfMoney` n'a pas encore assez d'échantillons (`sampleSize < minSamples`) : neutraliser temporairement ces `10 pts` et re-pondérer les autres piliers sur `100` pour ne pas pénaliser un nouvel utilisateur.
  * Calculer les **4 paliers bienveillants** (`Serein` 80–100, `Solide` 60–79, `En construction` 40–59, `Nouveau départ` 0–39 — jamais de rouge punitif), le **delta vs mois précédent**, l'historique sur les **6 derniers mois** et **1 à 2 conseils chiffrés actionnables** triés par potentiel de points à gagner (ex. *« Répartissez les 120 € restants pour atteindre 0 € (+8 pts) »*).
  * Exposer le résultat dans `GET /api/budgets/:budgetId/periods/:periodId/serenity-score` (ou intégré au payload analytique existant), protégé par JWT et `assertBudgetAccess`.
- [x] **3. Frontend — Tiroir de Configuration de la Répartition Cible (`AllocationTargetSheet.tsx`) :**
  * Créer un `BottomSheet` Mobile-First permettant de configurer et sauvegarder `allocationTarget` :
    * **4 profils en grille `2×2` (sélection en 1 tap) :**
      * ⚖️ **Classique** (`50 / 30 / 20`),
      * 🏙️ **Loyer élevé / Étudiant** (`65 / 25 / 10`),
      * 🚀 **Épargne forte** (`50 / 20 / 30`),
      * 🎛️ **Personnalisé** (activé automatiquement dès qu'un réglage manuel est modifié).
    * **Barre empilée visuelle en direct** (3 segments colorés alignés avec `AllocationDonut` : Violet Fixes, Bleu Variables, Vert Épargne).
    * **3 lignes de réglage tactile** : pourcentage, **équivalent en euros estimé** sur les revenus du mois en cours (`data-sensitive-amount="true"` pour le Mode Discret), slider + boutons `-5 %` / `+5 %` avec **auto-équilibrage intelligent maintenant toujours `Total = 100 %`** (et option de verrouillage 🔒 sur une ligne).
    * **Bouton pleine largeur bleu `#1D7DFA`** : `Enregistrer ma cible` avec feedback de confirmation et invalidation des caches TanStack Query (`['budgets']`, `['analytics']`).
  * Rendre `AllocationTargetSheet` accessible depuis :
    * un bouton discret **`Cible 50/30/20 ✎`** sur `AllocationDonut.tsx`,
    * `BudgetSettingsSheet.tsx`,
    * et `SerenityDetailSheet.tsx`.
- [x] **4. Frontend — Carte & Tiroir de l'Indice de Sérénité (`SerenityScoreCard.tsx`, `SerenityDetailSheet.tsx`, `AllocationDonut.tsx`) :**
  * **`AllocationDonut.tsx` :** afficher en gris discret la cible enregistrée à côté de chaque pourcentage réel (ex. `• Fixe 54 % (cible 50 %)`), accompagné du bouton d'édition rapide ouvrant `AllocationTargetSheet`.
  * **`SerenityScoreCard.tsx` :** carte compacte intégrée dans l'onglet **Budget** (mode Détaillé / Avancé) affichant la jauge circulaire `RingGauge` (`score / 100`), le badge de palier bienveillant, le delta vs mois précédent (`+6 pts vs mois dernier`) et le conseil n°1 en 1 ligne.
  * **`SerenityDetailSheet.tsx` :** tiroir détaillé au tap sur la carte présentant les **5 piliers** (mini-barres `X/20`), la **courbe d'évolution sur 6 mois**, le bloc **Réel vs Ma Cible** (avec accès direct à `AllocationTargetSheet`) et les **2 prochaines étapes actionnables**.
  * Supporter intégralement les **modes clair et sombre**, le **Mode Discret (`privacy-mode`)** et l'accessibilité (`aria-label`, `tabular-nums`, cibles tactiles ≥ `44px`).
- [x] **5. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/serenityScore.test.ts`) :**
    * Validation Zod de `allocationTarget` (somme `=== 100`, rejet `400` si somme ≠ 100 ou hors `0..100`, persistance via `PATCH /api/budgets/:budgetId`).
    * Tests unitaires sur `computeSerenityScore` (calcul des 5 piliers, tolérance ±5 pts, re-pondération si `ageOfMoney` indisponible, état neutre si revenus = `0 €`, génération des conseils triés par gain de points, delta mois précédent).
    * Test API Supertest sur l'endpoint de sérénité (JWT `401`, contrôle d'accès `403`, réponse `200`).
  * **Nouveaux tests Frontend (`frontend/src/__tests__/serenityAndAllocationTarget.test.tsx`) :**
    * Tests sur `AllocationTargetSheet` (sélection des 3 profils types, bascule en `custom`, maintien strict du total `100 %`, affichage de l'équivalent en euros, sauvegarde).
    * Tests sur `SerenityScoreCard`, `SerenityDetailSheet` et `AllocationDonut` (affichage des cibles personnalisées, état `insufficient_data`, modes clair/sombre et Mode Discret).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 88 : Recalibrage Intelligent des Enveloppes *(Prévu vs Réel sur 3 Mois — Quick Win Analyse & Base Zéro)*

> **Objectif :** Aider l'utilisateur à ajuster automatiquement ses plafonds d'enveloppes variables en comparant son budget prévu à sa moyenne réelle des 3 derniers mois (`average3mSpent`), avec application en 1 tap pour garder un Budget Base Zéro réaliste.

- [x] **1. Backend — Suggestions de Recalibrage (`envelopeComparison.service.ts`, `analytics.controller.ts`) :**
  * Étendre le service existant `envelopeComparison.service.ts` (qui calcule déjà `average3mSpent`) avec une fonction pure `computeEnvelopeRecalibrationSuggestions(comparisons, envelopes)` :
    * Ne proposer une suggestion que si au moins **2 mois d'historique** sont disponibles et si l'écart entre `allocatedAmount` et `average3mSpent` est significatif (`≥ 15 %` **et** `≥ 15 €`).
    * Arrondir le plafond suggéré à la dizaine ou au multiple de `5 €` le plus proche pour des montants naturels.
    * Classer chaque suggestion en `underestimated` (dépassement récurrent → augmenter le plafond) ou `overestimated` (budget dormant → libérer vers l'épargne / Base Zéro), triées par écart décroissant (maximum 3 suggestions prioritaires).
  * Exposer `recalibrationSuggestions` directement dans la réponse de `GET /api/periods/:periodId/analytics` (zéro appel réseau supplémentaire).
- [x] **2. Frontend — Carte `EnvelopeRecalibrationCard.tsx` (`frontend/src/features/analytics/`, `MonthlyInsights.tsx`) :**
  * Créer `EnvelopeRecalibrationCard.tsx` affichée dans le sous-onglet **Pilotage** de l'onglet **Budget** (mode Détaillé) lorsque des suggestions existent :
    * Pour chaque enveloppe : icône + nom, comparaison `Plafond actuel → Moyenne 3 mois` (`tabular-nums`, `data-sensitive-amount="true"` pour le Mode Discret), et bouton tactile **`Appliquer`** en 1 tap.
    * L'action `Appliquer` appelle `PATCH /api/envelopes/:id` avec le nouveau `allocatedAmount`, invalide les caches TanStack Query (`['period']`, `['envelopes']`, `['analytics']`) et affiche un feedback clair.
  * Supporter intégralement les **modes clair et sombre** et le **Mode Discret**.
- [x] **3. Tests & Documentation :**
  * **Nouveaux tests Backend (`backend/src/__tests__/envelopeRecalibration.test.ts`) :** seuils `≥ 15 %` / `≥ 15 €`, historique insuffisant, arrondi, tri et limite à 3 suggestions.
  * **Nouveaux tests Frontend (`frontend/src/__tests__/envelopeRecalibration.test.tsx`) :** rendu de la carte, clic sur `Appliquer`, modes clair/sombre et Mode Discret.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 89 : Projection des Objectifs d'Épargne & Simulateur de Date d'Atteinte *(Curseur Interactif — Quick Win Prévisions)*

> **Objectif :** Rendre les objectifs d'épargne immédiatement motivants en affichant leur **date estimée d'atteinte** au rythme actuel et un **simulateur interactif par curseur** (*« Si j'ajoute +50 €/mois, j'atteins mon objectif 3 mois plus tôt »*).

- [x] **1. Moteur de Projection Pur (`frontend/src/utils/goalForecast.ts`) :**
  * Créer une fonction pure `computeGoalForecast(goal, monthlyContributions, simulatedMonthlyAmount?)` calculant :
    * le **rythme mensuel moyen** (sur les 3 derniers mois, ou le versement du mois en cours si l'objectif est récent),
    * le **nombre de mois restants** (`Math.ceil((targetAmount - currentAmount) / effectiveMonthly)`) et la **date estimée d'atteinte** formatée en français (ex. `sept. 2027`),
    * si une échéance (`deadline`) est définie : l'**effort mensuel requis** pour tenir la date et le statut (`ahead` / `on_track` / `behind`),
    * en mode simulation : le **gain de temps en mois** par rapport au rythme actuel (ex. `3 mois gagnés`).
  * Gérer proprement les cas limites : objectif déjà atteint (`100 %`), rythme moyen à `0 €` (message invitant à simuler un premier versement mensuel), et montant cible nul.
- [x] **2. Frontend — Micro-Projection sur `SavingsGoalCard.tsx` & Tiroir `GoalForecastSheet.tsx` :**
  * **`SavingsGoalCard.tsx` :** ajouter une micro-ligne discrète sous la barre de progression indiquant la date estimée d'atteinte (`⏱️ Estimé en sept. 2027`) + un bouton tactile **`Simuler`** ouvrant `GoalForecastSheet`.
  * **`GoalForecastSheet.tsx` (`BottomSheet` ancré par le bas) :**
    * **Garde-fou UX Popin :** utiliser `BottomSheet` (`dialog.eparnio-sheet`), monté **hors de tout conteneur `space-y-*`** pour garantir un affichage par le bas identique à la popin d'ajout d'une dépense, avec un **espace respirant en bas (`pb-6`)**.
    * Afficher le rappel de l'objectif (`currentAmount / targetAmount`), un **curseur tactile** + boutons `-10 €` / `+10 €` pour ajuster le versement mensuel simulé, la **nouvelle date d'atteinte en direct** et le badge de **mois gagnés**.
    * Bouton d'action optionnel **`Verser ce montant ce mois-ci`** (pré-remplit le tiroir de versement existant sur l'objectif).
  * Supporter intégralement les **modes clair et sombre**, le **Mode Discret (`data-sensitive-amount="true"`)** et les cibles tactiles ≥ `44px`.
- [x] **3. Tests & Documentation :**
  * **Nouveaux tests Frontend (`frontend/src/__tests__/goalForecast.test.tsx`) :** tests unitaires sur `computeGoalForecast` (rythme normal, simulation avec gain de mois, objectif déjà atteint, rythme nul, échéance en avance/retard) + tests UI sur `SavingsGoalCard` et `GoalForecastSheet` (interaction curseur, modes clair/sombre et Mode Discret).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 90 : Dashboard Modulable dans l'Onglet « Budget » *(Maîtrise de la Charge Cognitive — 100 % Web/Backend, Zéro Recompilation Android)*

> **Objectif :** Permettre à chaque utilisateur de personnaliser finement son onglet **Budget** (activer, masquer et réordonner les cartes d'analyse, ainsi que masquer les sous-vues optionnelles *Calendrier* / *Patrimoine*) afin de garder une interface légère et pertinente tout en conservant la puissance analytique d'Eparnio, et d'éviter les requêtes réseau inutiles pour les widgets masqués.

- [x] **1. Backend — Persistance des Préférences de Dashboard (`User.model.ts`, `auth.controller.ts`, validation Zod) :**
  * Définir un type strict `DashboardWidgetId` regroupant les cartes configurables de `Budget → Synthèse` (`cash_flow`, `daily_budget`, `allocation_donut`, `zero_based_banner`, `serenity_score`, `envelope_breakdown`, `envelope_recalibration`, `envelopes_at_risk`, `pace_projection`, `trends`, `anomalies`, `tags`, `member_breakdown`, `shared_activity`, `weekly_digest`, `habit_milestones`, `checking_account`, `export_actions`) ainsi que `DashboardSubViewId` (`'calendrier' | 'patrimoine'`).
  * Étendre `IUserPreferences` dans `backend/src/models/User.model.ts` avec un sous-objet optionnel `dashboardLayout` :
    * `order?: DashboardWidgetId[]` (ordre personnalisé des cartes),
    * `hidden?: DashboardWidgetId[]` (cartes masquées),
    * `hiddenSubViews?: DashboardSubViewId[]` (sous-vues masquées dans le sélecteur de `BudgetTab`).
  * Étendre le schéma Zod de `PATCH /api/auth/me` pour valider `preferences.dashboardLayout` (valeurs strictement dans les enums autorisés, dédoublonnage automatique, taille bornée) et le retourner dans `GET /api/auth/me` et `formatUserResponse`.
  * Préserver la rétrocompatibilité totale : si `dashboardLayout` est absent, appliquer automatiquement le preset correspondant à `budgetViewMode` (`essential` ou `advanced`).
- [x] **2. Frontend — Registre Centralisé des Widgets & Préréglages (`frontend/src/features/analytics/dashboardWidgets.ts`) :**
  * Créer un registre `DASHBOARD_WIDGET_REGISTRY` listant pour chaque `DashboardWidgetId` : `id`, `label`, `description`, `category` (`'essential' | 'pilotage' | 'advanced'`), `requiresSharedBudget?`, et `defaultVisibleInEssential`.
  * Définir **3 profils prêts à l'emploi (Presets)** applicables en 1 tap :
    * **`Essentiel`** : `cash_flow`, `daily_budget`, `allocation_donut`, `zero_based_banner` (+ `member_breakdown` si budget partagé).
    * **`Pilotage`** : `Essentiel` + `serenity_score`, `envelope_breakdown`, `envelope_recalibration`, `trends`, `anomalies`.
    * **`Complet`** : tous les widgets actifs dans l'ordre standard.
  * Créer un helper pur `resolveDashboardLayout(dashboardLayout, budgetViewMode)` garantissant que tout nouveau widget ajouté à l'application est proprement intégré sans casser les configurations existantes.
- [x] **3. Frontend — Tiroir de Personnalisation (`BudgetDashboardConfigSheet.tsx`) & Refactorisation de `BudgetTab.tsx` / `MonthlyInsights.tsx` :**
  * Ajouter un bouton discret **`Personnaliser` (`🎛️`)** dans l'en-tête de la vue `Synthèse` de `BudgetTab.tsx`.
  * Créer `BudgetDashboardConfigSheet.tsx` basé sur `BottomSheet` (`dialog.eparnio-sheet`), monté **hors de tout conteneur `space-y-*`** avec espace respirant en bas (`pb-6`) :
    * Sélecteur de **3 presets en 1 tap** (`Essentiel`, `Pilotage`, `Complet`).
    * Liste des widgets groupés ou ordonnés avec **interrupteur `on/off`** (cibles tactiles ≥ `44px`) et **boutons `↑` / `↓`** pour réordonner facilement au pouce sur mobile (accessible clavier/lecteur d'écran).
    * Section **« Sous-onglets affichés »** permettant de masquer/afficher `Calendrier` et `Patrimoine` (avec repli automatique sur `Synthèse` si la sous-vue active est masquée).
    * Bouton **`Réinitialiser par défaut`** et sauvegarde optimiste via `PATCH /api/auth/me` (avec mise à jour immédiate du store `useAuthStore`).
  * Refactoriser `MonthlyInsights.tsx` et `BudgetTab.tsx` pour rendre dynamiquement les cartes selon `visibleOrder` au lieu de l'empilement JSX statique.
  * **Optimisation réseau :** dans `useBudgetQueries.ts`, conditionner les requêtes secondaires (`trends`, `anomalies`, `tags`, `weeklyDigest`, `milestones`) à la visibilité effective de leur widget (`enabled: isWidgetVisible(...)`) afin de réduire la consommation réseau et accélérer le chargement.
  * Supporter intégralement les **modes clair et sombre** et le **Mode Discret**.
- [x] **4. Tests & Documentation :**
  * **Tests Backend (`backend/src/__tests__/dashboardLayout.test.ts`) :** validation Zod de `PATCH /api/auth/me` avec `dashboardLayout` valide/invalide, persistance dans `GET /api/auth/me` et rétrocompatibilité sans `dashboardLayout`.
  * **Tests Frontend (`frontend/src/__tests__/dashboardLayout.test.tsx`) :** tests unitaires de `resolveDashboardLayout` (presets, nouveaux widgets, dédoublonnage) + tests UI sur `BudgetDashboardConfigSheet` (masquage d'une carte, réordonnancement `↑`/`↓`, masquage de `Patrimoine`, réinitialisation, modes clair/sombre).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.

---

## Étape 91 : Vue « Aujourd'hui » Ultra-Courte *(Écran d'Accueil Orienté Action — 1 Écran, 0 Scroll, 100 % Web/Backend)*

> **Objectif :** Offrir aux utilisateurs pressés une vue quotidienne ultra-épurée tenant sur **un seul écran mobile (sans scroll infini)** répondant instantanément à la question *« Combien puis-je dépenser aujourd'hui ? »*, sans surcharger la `BottomNav` à 5 onglets.

- [x] **1. Backend — Préférence d'Enveloppes Épinglées & Sous-Vue par Défaut (`User.model.ts`, `Envelope.model.ts` ou `User.preferences`) :**
  * Étendre `IUserPreferences` dans `backend/src/models/User.model.ts` avec :
    * `pinnedEnvelopeNames?: string[]` (jusqu'à 3 noms d'enveloppes épinglées pour la vue *Aujourd'hui*, afin de survivre automatiquement au rollover mensuel sans dépendre d'un `_id` de période),
    * `defaultBudgetSubView?: 'aujourdhui' | 'synthese' | 'calendrier' | 'patrimoine'` (défaut `'synthese'`, configurable en `'aujourdhui'` pour ouvrir directement la vue quotidienne).
  * Valider ces deux champs dans `PATCH /api/auth/me` (Zod : `pinnedEnvelopeNames` tableau de 0 à 3 chaînes non vides ; `defaultBudgetSubView` enum strict).
- [x] **2. Frontend — Sélection Intelligente des Données Quotidiennes (`frontend/src/utils/todayView.ts`) :**
  * Créer des fonctions pures pour alimenter la vue *Aujourd'hui* à partir des données déjà chargées (zéro nouvel endpoint requis) :
    * `selectTopDailyEnvelopes(variableEnvelopes, pinnedNames, limit = 3)` : retourne les enveloppes épinglées par l'utilisateur en priorité, puis complète automatiquement jusqu'à 3 avec les enveloppes les plus actives / proches du plafond (ou les plus dotées si début de mois).
    * `getNextUpcomingFixedCharge(fixedCharges, referenceDate, windowDays = 5)` : retourne la prochaine charge fixe non payée (`isPaid === false`) dont l'échéance tombe dans les 5 prochains jours (ou en retard), sinon `null`.
- [x] **3. Frontend — Composant `BudgetTodayView.tsx` & Intégration dans `BudgetTab.tsx` :**
  * Intégrer **`Aujourd'hui`** comme 1re sous-vue du sélecteur segmenté de `BudgetTab.tsx` (`Aujourd'hui | Synthèse | Calendrier | Patrimoine`), sans ajouter d'onglet à la `BottomNav`.
  * Concevoir `BudgetTodayView.tsx` pour tenir confortablement sur un écran mobile standard (`375×667` / `390×844`) sans scroll excessif :
    * **Bloc 1 — Hero « Aujourd'hui » :** montant disponible par jour en grand (`tabular-nums`, `data-sensitive-amount="true"`), sous-titre discret `J-X avant la fin du cycle`, et pilule cliquable d'état Base Zéro (`Équilibre 0 € ✓` ou `X € à répartir →`).
    * **Bloc 2 — Mes 3 enveloppes du quotidien :** 3 cartes compactes horizontales affichant emoji, nom, barre de progression fine et **Restant** ; un tap ouvre directement `AddExpenseSheet` pré-sélectionné sur l'enveloppe ; icône `📌` discrète permettant de choisir/modifier ses 3 enveloppes épinglées.
    * **Bloc 3 — Prochaine échéance fixe (conditionnel, 1 ligne) :** affiché uniquement si une charge fixe arrive sous 5 jours (*« Dans 2 j : Loyer — 850 € »*), avec pastille `✓` pour la pointer payée en 1 tap.
    * **Bloc 4 — CTA Principal :** bouton pleine largeur bleu vif **`+ Saisir une dépense`** ouvrant `QuickAddExpenseSheet` (pavé numérique, saisie vocale, scan ticket).
  * Ajouter dans `ProfileSheet` une option rapide **« Ouvrir sur la vue Aujourd'hui »** (qui règle `defaultTab: 'budget'` et `defaultBudgetSubView: 'aujourdhui'` en 1 tap).
  * Supporter intégralement les **modes clair et sombre**, le **Mode Discret (`data-sensitive-amount="true"`)** et les cibles tactiles ≥ `44px`.
- [x] **4. Tests & Documentation :**
  * **Tests Backend (`backend/src/__tests__/todayViewPreferences.test.ts`) :** validation et persistance de `pinnedEnvelopeNames` (limite max 3) et `defaultBudgetSubView` via `PATCH /api/auth/me`.
  * **Tests Frontend (`frontend/src/__tests__/todayView.test.tsx`) :** tests unitaires sur `selectTopDailyEnvelopes` et `getNextUpcomingFixedCharge` + tests UI sur `BudgetTodayView` (affichage Hero, tap sur une enveloppe ouvrant `AddExpenseSheet`, pointage 1-tap de la prochaine charge fixe, ouverture `QuickAddExpenseSheet`, modes clair/sombre et Mode Discret).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 92 : Internationalisation (i18n) — Socle Multilingue (`FR` / `EN`) & Migration Progressive *(Ouverture Internationale — 100 % Web/Backend, Zéro Recompilation Android)*

> **Objectif :** Mettre en place une architecture d'internationalisation complète, typée et sans régression (Français par défaut + Anglais) couvrant l'interface React, le formatage des dates/montants, la saisie vocale/OCR locale, ainsi que les e-mails, notifications Push et erreurs API côté backend.

- [x] **1. Backend — Préférence de Langue, E-mails, Notifications Push & Codes d'Erreur (`User.model.ts`, `auth.controller.ts`, `email.service.ts`) :**
  * Ajouter `export type LanguageCode = 'fr' | 'en'` et le champ `language?: LanguageCode` (défaut `'fr'`) dans `IUserPreferences` de `backend/src/models/User.model.ts`.
  * Valider `preferences.language` dans `PATCH /api/auth/me` (enum Zod strict `['fr', 'en']`) et le retourner dans `GET /api/auth/me` et `formatUserResponse`.
  * Internationaliser les communications backend selon `user.preferences.language` :
    * **E-mails SMTP (`email.service.ts`) :** templates FR et EN pour les codes de réinitialisation de mot de passe (objet, corps texte et HTML).
    * **Notifications Web Push (`pushNotification.service.ts`) :** textes des rappels quotidiens, alertes de seuil d'enveloppe, échéances à venir et activité en budget commun en FR et EN.
  * Introduire un champ optionnel `code` stable dans les réponses d'erreur API les plus courantes (ex. `AUTH_INVALID_CREDENTIALS`, `AUTH_EMAIL_EXISTS`, `INVITE_EXPIRED`, `RATE_LIMIT_EXCEEDED`) afin de permettre leur traduction propre côté frontend sans casser le champ `message` existant.
- [x] **2. Frontend — Socle `i18next` / `react-i18next` Typé & Formatage Dynamique (`frontend/src/i18n/`, `format.ts`) :**
  * Installer `i18next` et `react-i18next`, configurer l'initialisation dans `frontend/src/i18n/index.ts` avec détection initiale (`user.preferences.language` → `localStorage` → `navigator.language`, repli sur `'fr'`) et mise à jour automatique de `<html lang="...">`.
  * Structurer les dictionnaires par **namespaces métier** dans `frontend/src/locales/{fr,en}/` :
    * `common.json` (actions génériques, navigation `BottomNav`, jours/mois, états vides, erreurs API par `code`),
    * `auth.json` (connexion, inscription, biométrie, clé de récupération, onboarding),
    * `budget.json` (revenus, charges fixes, Base Zéro, clôture de mois, simulateur *Et si… ?*, calendrier, patrimoine),
    * `envelopes.json` (enveloppes, transactions, Quick-Add, import CSV, scan ticket, règles marchands),
    * `savings.json` (objectifs, *Sinking Funds*, retraits, projections),
    * `analytics.json` (cartes de `Budget → Synthèse`, Indice de Sérénité, Recalibrage, Wrapped),
    * `settings.json` (`ProfileSheet`, partage, membres, notifications, dashboard modulable).
  * Activer le **typage TypeScript strict** (`i18next.d.ts` basé sur les ressources `fr`) pour garantir qu'aucune clé manquante ou erronée ne passe `npm run typecheck`.
  * Refactoriser `frontend/src/utils/format.ts` pour remplacer les locales `'fr-FR'` codées en dur par la locale active (`fr-FR` / `en-US` selon `i18n.language`) dans `formatCurrency`, `formatMonthLabel`, `formatShortDate` et `formatFullDate`.
  * Ajouter un **sélecteur de langue (`Français` / `English`)** dans `ProfileSheet` (avec sauvegarde via `PATCH /api/auth/me` et bascule instantanée sans rechargement).
- [x] **3. Frontend — Extraction Progressive des Chaînes & Outils Locaux Multilingues (`useSpeechRecognition.ts`, `parseNaturalExpense.ts`, `parseReceiptText.ts`) :**
  * **Lot A (Squelette & Auth) :** `MobileShell`, `TopHeader`, `BottomNav`, `PeriodSelector`, `AuthScreen`, `OnboardingWizard`, `ProfileSheet`, `BudgetSwitcherOverlay`.
  * **Lot B (Cœur Budgétaire) :** onglets `Revenus`, `Dépenses fixes`, `Enveloppes`, `Épargne`, formulaires (`CreationFormModal`, `AddExpenseSheet`, `QuickAddExpenseSheet`, `EnvelopeDetailPage`, `GoalFormSheet`, `GoalForecastSheet`).
  * **Lot C (Analytics, Partage & Outils Avancés) :** `BudgetTab`, `MonthlyInsights`, toutes les cartes de `frontend/src/features/analytics/`, `shared-budget/`, `BudgetCalendarView`, `BudgetPatrimoineView`, `MonthClosingWizard`, `WhatIfSimulatorSheet`, `WrappedModal`.
  * **Outils locaux multilingues :**
    * `useSpeechRecognition.ts` : adapter `recognition.lang` dynamiquement (`fr-FR` / `en-US`).
    * `parseNaturalExpense.ts` : supporter les expressions temporelles et connecteurs anglais (`yesterday`, `today`, `last monday`, séparateur décimal `.` et `,`).
    * `parseReceiptText.ts` : ajouter les mots-clés de totaux anglophones (`Total due`, `Amount due`, `Subtotal`, `Balance due`).
- [x] **4. Tests & Documentation :**
  * **Compatibilité des tests existants :** initialiser `i18next` en `'fr'` par défaut dans `frontend/src/test/setup.ts` pour garantir **0 régression** sur l'ensemble des suites React Testing Library existantes.
  * **Tests de parité des clés (`frontend/src/__tests__/i18nParity.test.ts`) :** vérifier automatiquement que tous les namespaces `fr` et `en` possèdent exactement le même ensemble de clés (aucune clé orpheline ou non traduite).
  * **Tests Backend (`backend/src/__tests__/i18nPreferences.test.ts`) :** validation/persistance de `preferences.language` via `PATCH /api/auth/me` et génération des e-mails SMTP en `fr` et `en`.
  * **Tests Frontend (`frontend/src/__tests__/i18n.test.tsx`) :** changement de langue depuis `ProfileSheet`, formatage dynamique `format.ts` (`fr-FR` vs `en-US`), parsing vocal/ticket en anglais.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `README.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 93 : Tests E2E (Playwright) & Rattrapage Tests/Docs (Étapes 43 à 49) *(Qualité & Non-Régression — Zéro Recompilation Android)*

- [x] **Rattrapage des tests manquants (Étapes 43 à 49) :**
  * Ajout des tests Backend sur `POST /api/budgets/:budgetId/assets/:assetId/operations` (`asset ↔ asset`, `savings_goal ↔ asset`, `budget_period ↔ asset`) dans `backend/src/__tests__/netWorth.test.ts`.
  * Ajout des tests Backend sur `preferences.budgetViewMode` (`essential` par défaut + validation Zod `'essential' | 'advanced'`) dans `backend/src/__tests__/displayModePreferences.test.ts`.
  * Validation et clôture des cases de tests/docs des étapes 43 à 49 dans `ROADMAP.md`.
- [x] **Socle E2E Playwright (`playwright.config.ts`, `backend/src/e2eServer.ts`, `package.json`) :**
  * Serveur E2E autonome `backend/src/e2eServer.ts` (Express + `MongoMemoryServer` éphémère sur le port `4100`, sans dépendance Docker) couplé au frontend Vite sur le port `5174` (viewport mobile iPhone 13).
  * Scripts racine `npm run test:e2e` et `npm run test:e2e:ui`.
- [x] **Parcours Critiques E2E (`e2e/critical-flows.spec.ts`) :**
  1. Inscription via UI & Onboarding interactif (clé de récupération, 3 étapes, arrivée sur `MobileShell`).
  2. Enveloppes & saisie de dépense avec mise à jour temps réel du restant (`400 € → 355 €`).
  3. Reconduction mensuelle automatique via `PeriodSelector` (`>`).
  4. Partage de budget commun (création espace partagé, code d'invitation, adhésion d'un 2e membre et affichage dans `BudgetSwitcherOverlay`).
- [x] **Validation :** `npm run typecheck`, nouveaux tests Backend et suite Playwright (`4/4` passés) validés.


---

## Étape 94 : Export PDF Enrichi — Bilan Annuel, Multilingue (`FR` / `EN`) & Indicateurs Clés *(100 % Frontend, Zéro Recompilation Android)*

> **Objectif :** Faire évoluer le générateur PDF natif (`frontend/src/utils/exportReport.ts`) pour proposer un **bilan annuel complet (12 mois)**, adapter automatiquement la langue du document (`FR` / `EN`) et intégrer les nouveaux indicateurs de pilotage (**Indice de Sérénité** et **Patrimoine Net**).

- [x] **1. Lifting UI/UX Pro & Internationalisation du PDF mensuel (`exportReport.ts`, `locales/{fr,en}/analytics.json`) :**
  * Bandeau d'en-tête Eparnio (violet `#7C3AED` + métadonnées) et **4 cartes KPI côte à côte** (*Revenus*, *Dépenses*, *Épargne*, *Reste à vivre*).
  * Unification complète du tableau *Entrées et sorties d'argent* (plus de mélange tableau/puces), vrais accents français (`é, è, ê, à, ç…`), troncature propre (`…`), tableau formaté pour le *Patrimoine Net* (catégories traduites) et **pied de page paginé** (*« Eparnio · Page X / Y »*).
  * Support bilingue **`FR` / `EN`** selon `i18n.language` (libellés, catégories et formatage des dates/montants), en conservant la compatibilité WinAnsi sans dépendance externe.
- [x] **2. Intégration des indicateurs récents dans le PDF mensuel (`exportReport.ts`, `App.tsx`) :**
  * Ajouter dans la synthèse du PDF mensuel :
    * **Indice de Sérénité Budgétaire** (`score / 100` + statut),
    * **Patrimoine Net** (`Actifs − Passifs = X €`) lorsque des comptes patrimoniaux existent.
- [x] **3. Générateur de Bilan Annuel PDF (`buildAnnualPdfReport` dans `exportReport.ts` & `ExportActionsCard.tsx`) :**
  * Exploiter les données annuelles (`GET /api/budgets/:budgetId/trends?months=12` ou `wrapped`) pour générer un PDF récapitulatif de l'année :
    * Tableau mois par mois (`Mois`, `Revenus`, `Fixes`, `Variables`, `Épargne`, `Solde`),
    * Cumuls annuels (`Total Revenus`, `Total Dépenses`, `Total Épargne`, `Taux d'épargne moyen`),
    * Résumé du Patrimoine Net et des Objectifs d'épargne.
  * Ajouter le bouton **« Bilan annuel PDF »** dans `ExportActionsCard.tsx` (compatible modes clair et sombre).
- [x] **4. Tests & Documentation :**
  * Étendre `frontend/src/__tests__/exportReport.test.tsx` (PDF mensuel en `FR` et `EN`, présence de l'Indice de Sérénité & Patrimoine Net, génération du PDF annuel).
  * Valider `npm run typecheck && npm run test:coverage && npm run build` et mettre à jour `ROADMAP.md` et `USER_GUIDE.md`.


---

## Étape 95 : Vue Dédiée « Abonnements » *(Coût Annuel Projeté & Simulateur de Résiliation — 100 % Web/Backend, Zéro Recompilation Android)*

> **Objectif :** Permettre d'identifier facilement les abonnements récurrents parmi les dépenses fixes afin de visualiser leur **coût mensuel cumulé**, leur **coût annuel projeté** et l'**économie potentielle** en cas de résiliation, sans alourdir la navigation principale.

- [x] **1. Backend — Champ `isSubscription`, Reconduction & Sauvegarde (`Envelope.model.ts`, `envelope.controller.ts`, `periodRollover.service.ts`, `export.controller.ts`) :**
  * Ajouter `isSubscription?: boolean` (défaut `false`) sur `EnvelopeModel` (applicable au pilier `fixed_charge`) et l'exposer dans `formatEnvelopeResponse`.
  * Valider `isSubscription` dans les schémas Zod de création/édition (`POST` / `PATCH /api/periods/:periodId/envelopes`).
  * Reconduire automatiquement `isSubscription` lors du passage au mois suivant (`periodRollover.service.ts`) et l'inclure dans l'export/import JSON complet (`export.controller.ts` / `jsonImport.service.ts`).
- [x] **2. Frontend — Saisie & Auto-Détection Locale (`CreationFormModal.tsx`, `subscriptionUtils.ts`) :**
  * Ajouter sous `Dépense récurrente` un toggle **`Abonnement (streaming, télécom, sport…)`** pour les dépenses fixes.
  * Créer un utilitaire 100 % local `subscriptionUtils.ts` :
    * Détection suggestive par mots-clés courants (*Netflix, Spotify, Disney, Amazon Prime, Canal, Free, Orange, SFR, Bouygues, iCloud, ChatGPT, Basic-Fit, Fitness…*) pré-cochant le toggle lors de la saisie (modifiable en 1 tap).
    * Calcul exact du coût annuel selon `recurrenceFrequency` (`monthly × 12`, `quarterly × 4`, `annual × 1`) et aperçu en direct sous le montant (`13,49 € / mois → 161,88 € / an`).
- [x] **3. Frontend — Filtre « Abonnements », Carte Synthèse & Simulateur de Résiliation (`FixedChargesList.tsx`, `SubscriptionsSummaryCard.tsx`, `locales/{fr,en}/`) :**
  * Ajouter le filtre **`Abonnements (N)`** dans `FixedChargesList.tsx` (à côté de `Toutes / À venir / Payées`) ainsi qu'un badge discret `Abo` sur les lignes concernées.
  * Créer `SubscriptionsSummaryCard.tsx` (compatible **modes clair et sombre** + **i18n FR/EN** + **Mode Discret**) affichant :
    * **Total mensuel cumulé**, **Coût annuel projeté** et **Part des revenus mensuels (`%`)**,
    * **Simulateur de résiliation rapide** : cocher/décocher temporairement un ou plusieurs abonnements pour visualiser en direct l'économie potentielle (`+X € / mois · +Y € / an`) sans rien supprimer.
- [x] **4. Tests & Documentation :**
  * Tests Backend sur `isSubscription` (création, édition, reconduction mensuelle, export JSON).
  * Tests Frontend (`subscriptions.test.tsx`) sur l'auto-détection, le calcul annuel par fréquence, le filtre `Abonnements`, la carte synthèse et le simulateur de résiliation (modes clair et sombre).
  * Valider `npm run typecheck && npm run test:coverage && npm run build` et mettre à jour `ROADMAP.md` et `USER_GUIDE.md`.


---

## Étape 96 : Favoris 1-Tap Instantanés sur la Vue « Aujourd'hui » *(Saisie Zéro Friction & Toast Annuler — 100 % Frontend, Zéro Recompilation Android)*

- [x] **Barre « Favoris 1-Tap » sur `BudgetTodayView.tsx` :**
  * Affiche jusqu'à 4 pilules tactiles issues des `quickTemplates` du budget ayant un montant par défaut et correspondant à une enveloppe variable active (ex. `🛒 Boulangerie · 4,50 €`).
  * Un tap enregistre immédiatement la dépense sans ouvrir le pavé numérique, puis affiche un bandeau de confirmation pendant 5 secondes avec un bouton **`Annuler`** (suppression immédiate de la transaction créée).
  * Compatible **modes clair et sombre**, **FR / EN** et **Mode Discret**.
- [x] **Intégration (`BudgetTab.tsx`, `App.tsx`) & Tests (`todayView.test.tsx`) :**
  * Branchement sur `createTransactionMutation` / `deleteTransactionMutation`, validation `npm run typecheck`, `todayView.test.tsx` et `npm run build`.


---

## Étape 97 : Refactorisation Modulaire de `exportReport.ts` & `App.tsx` *(Maintenabilité & Lazy-Loading PDF — 100 % Frontend, Zéro Recompilation Android)*

> **Objectif :** Découper les deux fichiers frontend les plus volumineux (`exportReport.ts` et `App.tsx`) en modules ciblés et réutilisables, sans aucune régression fonctionnelle, tout en chargeant le moteur PDF à la demande (`import()` dynamique) pour alléger le bundle initial.

- [x] **1. Découpage modulaire de `frontend/src/utils/exportReport.ts` (`frontend/src/utils/pdf/`) :**
  * `pdfEngine.ts` : encodage WinAnsi, primitives vectorielles (`drawFilledRect`, `drawTextAt`, `drawPieChart`, `buildPdfPageContentBytes`, `assemblePdfDocument`), dictionnaire `PDF_COPY` (`FR` / `EN`), `sanitizeFilenamePart` et `triggerBlobDownload`.
  * `periodPdfReport.ts` : `PeriodPdfReportInput`, `buildReportLineSpecs`, `generatePeriodPdfBytes` et `downloadPeriodPdfReport`.
  * `annualPdfReport.ts` : `AnnualPdfReportInput`, `generateAnnualPdfBytes` et `downloadAnnualPdfReport`.
  * Conserver `exportReport.ts` comme façade rétrocompatible (ré-exports + `downloadBudgetCsv` / `downloadBudgetJsonBackup`) afin de ne casser aucun import existant.
- [x] **2. Découpage de `frontend/src/App.tsx` en hooks dédiés (`frontend/src/hooks/`) :**
  * `useAppExportHandlers.ts` : extraction de `onExportCsv`, `onExportPdf`, `onExportAnnualPdf` et `onExportJson` avec chargement dynamique `import('../utils/exportReport')` au clic (réduction du chunk principal `index-*.js`).
  * `useAppActivityFeed.ts` : extraction de `activityQuery`, `handleOpenActivity`, `handleLoadMoreActivity` et du compteur de notifications non lues.
  * Passage de l'import `changeLanguage` (`./i18n`) en statique dans `App.tsx` pour éliminer le warning Vite au build.
- [x] **3. Validation de non-régression & Documentation :**
  * Exécuter `npm run typecheck`, `npm test`, `npm run build` (0 régression, 0 warning Vite `i18n`) et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.


---

## Étape 98 : Dévoilement Progressif (*Progressive Disclosure*) & Expérience Premier Lancement *(100 % Frontend, Zéro Recompilation Android)*

> **Objectif :** Préserver la simplicité et la légèreté d'Eparnio dès le premier lancement (zéro surcharge cognitive), tout en faisant découvrir les outils avancés au moment où les données de l'utilisateur les rendent réellement utiles — sans aucune régression pour les utilisateurs existants.

- [x] **1. Utilitaire de Maturité & Nudges Contextuels (`frontend/src/utils/progressiveDisclosure.ts`) :**
  * Créer un module de fonctions pures évaluant l'état d'avancement du budget actif à partir des données déjà chargées (zéro nouvel endpoint requis) :
    * `computeGettingStartedChecklist({ envelopes, variableEnvelopes, summary })` : calcule les 4 étapes de démarrage (`1. Ajouter un premier revenu`, `2. Ajouter une charge fixe`, `3. Créer au moins 2 enveloppes`, `4. Équilibrer le budget à 0 €`) et retourne `isComplete`, `completedCount`, `totalCount` et la liste des items avec l'onglet cible pour chaque action.
    * `selectContextualNudge({ trendsCount, remainingDays, isPeriodClosed, totalVariableTransactions, budgetViewMode, dismissedIds })` : sélectionne **au maximum 1 seul nudge pertinent à la fois** selon la maturité réelle :
      * Fin du 1er cycle (`remainingDays <= 2` et `!isPeriodClosed`) → suggérer l'assistant de **Clôture de mois** (`MonthClosingWizard`).
      * Historique suffisant (`trendsCount >= 3` et `budgetViewMode === 'essential'`) → suggérer l'activation en 1 tap du preset **`Pilotage`** (*Tendances & Recalibrage prêts*).
      * Utilisation régulière (`totalVariableTransactions >= 5` et aucun `quickTemplate`) → astuce **Favoris 1-Tap**.
    * Persistance locale des nudges ignorés/complétés (`localStorage`, clé versionnée `eparnio_progressive_disclosure_v1`) afin de ne jamais réafficher une carte fermée.
- [x] **2. Mode `Essentiel` Épuré au Premier Lancement (`dashboardWidgets.ts`, `BudgetTab.tsx`) :**
  * Dans `resolveDashboardLayout` (`dashboardWidgets.ts`), affiner le comportement par défaut du mode `essential` lorsqu'aucun `dashboardLayout` personnalisé n'a encore été enregistré :
    * Conserver uniquement les sous-vues **`Aujourd'hui`** et **`Synthèse`** visibles par défaut (masquer `Calendrier` et `Patrimoine` tant que l'utilisateur n'active pas `Pilotage`/`Complet` ou ne les coche pas dans `BudgetDashboardConfigSheet`).
    * Préserver intacte la configuration de tout utilisateur ayant déjà un `dashboardLayout` personnalisé ou `budgetViewMode === 'advanced'`.
  * Regrouper les actions expertes de `BudgetTab.tsx` (*Simulateur « Et si… ? »*, *Import CSV*, *Réconciliation*, *Wrapped*) dans un tiroir/menu discret **« Outils avancés »** lorsque `budgetViewMode === 'essential'`, afin de garder l'écran `Synthèse` aéré.
- [x] **3. Allègement des Formulaires de Saisie (`CreationFormModal.tsx`, `AddExpenseSheet.tsx`) :**
  * Appliquer un affichage en 2 niveaux dans les formulaires de création/saisie :
    * **Niveau 1 (visible par défaut) :** `Montant`, `Nom`, `Date`, `Icône / Couleur`, `Récurrente` (sur revenus/fixes) et bouton bleu `Ajouter`.
    * **Niveau 2 (replié sous un accordéon discret `▸ Options avancées`) :** `Rollover d'enveloppe` (`positive_only` / `both`), `Fréquence trimestrielle/annuelle`, `Tags #`, `Split multi-enveloppes`, `Règle marchand`.
  * **Ouverture intelligente :** ouvrir automatiquement la section `Options avancées` en mode édition si l'élément édité utilise déjà l'une de ces options, ou si l'utilisateur a activé la préférence locale *« Toujours afficher les options avancées »*.
- [x] **4. Composants UI « Premiers pas » & Nudges Bienveillants (`GettingStartedCard.tsx`, `ContextualNudgeBanner.tsx`, `locales/{fr,en}/`) :**
  * Créer `GettingStartedCard.tsx` (affichée en haut de `Budget → Synthèse` uniquement tant que les 4 étapes ne sont pas complétées et non masquée par l'utilisateur) :
    * Barre de progression fine (`X / 4`), 4 lignes cliquables redirigeant vers l'onglet correspondant (`Revenus`, `Dépenses`, `Enveloppes`, ou `AutoBalanceSheet`), et bouton discret `Masquer`.
    * Disparition définitive dès que les 4 étapes sont cochées (avec court message de félicitation).
  * Créer `ContextualNudgeBanner.tsx` (bandeau discret non intrusif, 1 ligne + CTA 1 tap + bouton `✕` pour ignorer définitivement).
  * Supporter intégralement les **modes clair et sombre**, l'**i18n `FR` / `EN`** (parité des clés) et le **Mode Discret**.
- [x] **5. Tests & Documentation :**
  * **Tests unitaires & UI (`frontend/src/__tests__/progressiveDisclosure.test.tsx`) :**
    * Calcul de `computeGettingStartedChecklist` (0/4 → 4/4), sélection prioritaire et non-répétition de `selectContextualNudge`.
    * Rendu et masquage de `GettingStartedCard`, clic sur une étape, rendu et action 1-tap de `ContextualNudgeBanner`, accordéon `Options avancées` dans `CreationFormModal` / `AddExpenseSheet` (fermé par défaut en création, ouvert automatiquement en édition si option active).
    * Non-régression sur `dashboardLayout.test.tsx` et `i18nParity.test.ts`.
  * **Validation & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 99 : Code-Splitting Avancé & Réduction du Bundle Initial Mobile *(100 % Frontend, Zéro Recompilation Android)*

> **Objectif :** Réduire drastiquement la taille du chunk principal (`index-*.js`, actuellement ~484 kB) et éviter le chargement de `vendor-charts` (`recharts`, ~406 kB) au démarrage lorsque l'utilisateur ouvre l'application sur *Aujourd'hui* ou *Enveloppes*, pour un temps d'interactivité quasi instantané sur mobile.

- [x] **1. Lazy-Loading des 5 Onglets & Vues Plein Écran (`frontend/src/App.tsx`) :**
  * Passer les 5 onglets (`RevenuesTab`, `FixedChargesTab`, `EnvelopesTab`, `SavingsTab`, `BudgetTab`) ainsi que `EnvelopeDetailPage` en `React.lazy()` avec un fallback skeleton discret (`TabLoadingFallback`) dans `<Suspense>`.
  * Ne charger au démarrage que le chunk correspondant à l'onglet actif (`defaultTab`).
- [x] **2. Lazy-Loading des Modales & Écrans Secondaires encore Statiques (`frontend/src/App.tsx`) :**
  * Passer `AuthScreen` (inutile une fois authentifié), `BudgetSwitcherOverlay` (ouvert uniquement au tap sur le bouton portefeuille), ainsi que `GoalFormSheet`, `GoalContributionSheet` et `GoalWithdrawalSheet` en `React.lazy()`.
  * Retirer tout import statique inutile de `features/analytics/` ou `features/savings/` dans `App.tsx` (extraire les helpers purs comme `computeEmergencyFundAmount` dans un module utilitaire léger si nécessaire).
- [x] **3. Différer le Chargement de `vendor-charts` (`recharts`, ~406 kB) (`BudgetTab.tsx`, `MonthlyInsights.tsx`) :**
  * Passer `MonthlyInsights` en `React.lazy()` dans `BudgetTab.tsx` afin que la sous-vue **`Aujourd'hui`** s'affiche sans jamais télécharger `recharts` ni les cartes d'analytics avancées.
  * Vérifier via `vite build` que `vendor-charts-*.js` n'est plus préchargé dans le chemin critique de démarrage.
- [x] **4. Chargement à la Demande du Dictionnaire Secondaire (`frontend/src/i18n/`) :**
  * Conserver le français (`fr`) en chargement immédiat par défaut et charger dynamiquement les ressources anglaises (`en`) via `import('./enResources')` uniquement lorsque la langue active passe à `'en'` (`loadLanguageResources`, `isLanguageLoaded`), tout en conservant la compatibilité totale avec `i18n.test.tsx`.
- [x] **5. Mesure Avant/Après, Tests & Documentation :**
  * Comparer les tailles de chunks (`index-*.js`, `vendor-charts-*.js`) avant et après `npm run build --prefix frontend`.
  * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression, 0 warning Vite sur les imports mixtes statiques/dynamiques) et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.


---

## Étape 100 : Premier Lancement & Onboarding Actionnable *(Mode Essentiel — Pré-remplissage 1-Tap, Atterrissage Guidé & États Vides — 100 % Web/Backend, Zéro Recompilation Android)*

> **Objectif :** Transformer l'arrivée d'un nouvel utilisateur en mode **Essentiel** en une expérience immédiatement vivante et sans friction : réutiliser les montants saisis dans le simulateur d'onboarding pour pré-remplir réellement son premier mois équilibré à `0 €`, corriger l'écran d'atterrissage post-onboarding sur `Budget → Synthèse` avec un guidage continu, et enrichir les états vides de suggestions 1-tap.

- [x] **1. Backend — Endpoint Atomique de Pré-remplissage du Premier Mois (`POST /api/budgets/:budgetId/periods/current/bootstrap`) :**
  * Créer un endpoint protégé par JWT et `assertBudgetAccess` permettant d'initialiser en une seule requête le premier mois d'un budget à partir des montants du simulateur d'onboarding (`monthlyIncome`, `fixedAmount`, `groceriesAmount`, `leisureAmount`, `savingsAmount`) validés par Zod (nombres finis `>= 0`).
  * Créer automatiquement dans la période courante :
    * `💵 Salaire` (`pillar: 'income'`, `isRecurring: true`) si `monthlyIncome > 0`,
    * `🏠 Charges fixes` (`pillar: 'fixed_charge'`, `isRecurring: true`) si `fixedAmount > 0`,
    * `🛒 Courses` (`pillar: 'variable_envelope'`) si `groceriesAmount > 0`,
    * `🎉 Loisirs` (`pillar: 'variable_envelope'`) si `leisureAmount > 0`,
    * `🐷 Épargne de précaution` (`SavingsGoal`) + son allocation mensuelle (`pillar: 'savings'`, `linkedGoalId`) si `savingsAmount > 0`.
  * **Garde-fou d'idempotence :** si la période courante contient déjà au moins une enveloppe, ne pas dupliquer les lignes et retourner proprement l'état existant (ou HTTP `409` géré côté client).
  * Recalculer immédiatement `remainingToAllocate` et `remainingToLive` de la période.
- [x] **2. Frontend — Pré-remplissage Réel à la Fin de l'Onboarding (`OnboardingWizard.tsx`) :**
  * Sur l'écran de félicitations (`isCelebrating`) de l'étape 4, proposer 2 choix clairs :
    * **Bouton principal bleu (`#1D7DFA`) : `Créer mon premier mois avec ces montants`** — appelle `POST /api/budgets/:budgetId/periods/current/bootstrap` après `updateMe({ budgetStartDay, hasCompletedOnboarding: true })`, puis invalide les caches TanStack Query (`['budgets']`, `['period']`, `['envelopes']`, `['goals']`, `['analytics']`).
    * **Action secondaire discrète : `Partir d'un budget vide`** — conserve le comportement actuel sans pré-remplissage.
  * Supporter les **modes clair et sombre** et l'**i18n `FR` / `EN`**.
- [x] **3. Frontend — Atterrissage Post-Onboarding & Mini-Barre « Premiers pas » (`App.tsx`, `GettingStartedMiniBar.tsx`) :**
  * À la fin de l'onboarding (et pour tout nouveau compte sans `defaultTab` personnalisé), ouvrir directement sur l'onglet **`Budget → Synthèse`** (où `GettingStartedCard` ou la synthèse équilibrée à `0 €` est immédiatement visible) au lieu de `Dépenses fixes`.
  * Créer un composant compact `GettingStartedMiniBar.tsx` affiché en haut des onglets *Revenus*, *Dépenses* et *Enveloppes* uniquement tant que `checklist.isComplete === false && !checklistDismissed` (ex. `Premiers pas 1/4 · Étape suivante →` avec navigation directe vers l'onglet attendu).
- [x] **4. Frontend — États Vides avec Suggestions 1-Tap (`EnvelopesList.tsx`, `FixedChargesList.tsx`) :**
  * Dans l'état vide d'**Enveloppes** (`EnvelopesList.tsx`), ajouter des chips cliquables (`🛒 Courses`, `🍽️ Sorties`, `🚗 Transports`, `🎉 Loisirs`, `🩺 Santé`) ouvrant le formulaire de création pré-rempli (nom, emoji, couleur).
  * Dans l'état vide de **Dépenses fixes** (`FixedChargesList.tsx`), ajouter des chips cliquables (`🏠 Loyer`, `⚡ Électricité`, `📱 Mobile`, `🌐 Internet`) ouvrant le formulaire pré-rempli en mode récurrent.
- [x] **5. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Tests Backend (`backend/src/__tests__/onboardingBootstrap.test.ts`) :** validation Zod, création atomique des 4 piliers + objectif d'épargne, équilibre Base Zéro à `0 €`, idempotence si période déjà remplie, contrôle d'accès JWT (`401`/`403`).
  * **Tests Frontend (`frontend/src/__tests__/onboardingActionable.test.tsx`) :** choix *Créer avec ces montants* vs *Budget vide* dans `OnboardingWizard`, atterrissage sur `Budget → Synthèse`, rendu et navigation de `GettingStartedMiniBar`, chips 1-tap dans les états vides, parité i18n `FR`/`EN` (`i18nParity.test.ts`).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 101 : Unification & Bascule Explicite « Mode Essentiel ↔ Mode Détaillé » *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Supprimer la confusion entre `budgetViewMode` (`Essentiel / Détaillé` dans `ProfileSheet`) et les 3 presets de `BudgetDashboardConfigSheet` (`Essentiel / Pilotage / Complet`) en les synchronisant automatiquement, et rendre la bascule directement accessible depuis le bas de l'onglet **Budget** avec un aperçu clair de ce que débloque le mode Détaillé.

- [x] **1. Synchronisation Automatique `budgetViewMode` ↔ Presets de Dashboard (`ProfileSheet.tsx`, `BudgetDashboardConfigSheet.tsx`, `dashboardWidgets.ts`) :**
  * Lors du changement de `budgetViewMode` dans `ProfileSheet` (`essential` → `advanced` ou inversement), synchroniser automatiquement `preferences.dashboardLayout` sur le preset correspondant (`DASHBOARD_PRESETS.essential.layout` ou `DASHBOARD_PRESETS.complete.layout`) afin que l'utilisateur voie immédiatement l'effet complet du changement de mode.
  * Inversement, lorsqu'un utilisateur applique un preset dans `BudgetDashboardConfigSheet` (`Essentiel` vs `Pilotage`/`Complet`), mettre à jour `budgetViewMode` en cohérence (`essential` pour le preset `Essentiel`, `advanced` pour `Pilotage` et `Complet`) via `PATCH /api/auth/me` et le store `useAuthStore`.
  * Conserver la possibilité de personnaliser finement l'ordre et la visibilité des cartes sans casser les layouts personnalisés existants.
- [x] **2. Carte / Badge Discret de Bascule en Bas de l'Onglet « Budget » (`ViewModeSwitchCard.tsx`, `BudgetTab.tsx`) :**
  * Créer un composant compact `ViewModeSwitchCard.tsx` affiché en bas de `Budget → Synthèse` :
    * **En mode `Essentiel` :** badge discret *« Mode Essentiel actif »* + aperçu en 1 ligne de ce que débloque le mode Détaillé (*Tendances multi-mois, Calendrier, Patrimoine, Recalibrage & Outils avancés*) + bouton tactile **`Passer en mode Détaillé`** en 1 tap.
    * **En mode `Détaillé` :** mention discrète *« Mode Détaillé actif »* + bouton léger **`Revenir au mode Essentiel`** pour simplifier l'interface en 1 tap à tout moment.
  * Sauvegarde optimiste via `PATCH /api/auth/me` (`budgetViewMode` + `dashboardLayout` synchronisés) avec feedback visuel immédiat.
  * Supporter intégralement les **modes clair et sombre**, l'**i18n `FR` / `EN`** (parité des clés) et les cibles tactiles ≥ `44px`.
- [x] **3. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/viewModeSwitch.test.tsx`) :** rendu de `ViewModeSwitchCard` en mode `essential` et `advanced`, clic de bascule 1-tap synchronisant `budgetViewMode` et `dashboardLayout`, synchronisation depuis `BudgetDashboardConfigSheet`, modes clair/sombre et parité i18n `FR`/`EN` (`i18nParity.test.ts`).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 102 : Allègement de `Budget → Synthèse` en Mode Essentiel *(3 Cartes Clés — 100 % Frontend, Zéro Recompilation Android)*

> **Objectif :** Rendre `Budget → Synthèse` immédiatement lisible sans surcharge cognitive pour un nouvel utilisateur en mode **Essentiel**, en recentrant le preset `Essentiel` sur les **3 cartes fondamentales** (`Entrées et sorties`, `Budget quotidien`, `Équilibre Base Zéro`) et en déplaçant `serenity_score` et `allocation_donut` dans le palier **Pilotage / Détaillé**.

- [x] **1. Recentrer le Preset `Essentiel` (`frontend/src/features/analytics/dashboardWidgets.ts`) :**
  * Mettre à jour `ESSENTIAL_VISIBLE_IDS` pour ne conserver par défaut que :
    1. `cash_flow` (*Entrées et sorties*),
    2. `daily_budget` (*Budget quotidien* — `X jours restants & Y €/jour`),
    3. `zero_based_banner` (*Équilibre Base Zéro*),
    *(+ `member_breakdown` et `shared_activity` uniquement lorsque le budget actif est partagé).*
  * Passer `defaultVisibleInEssential: false` et `category: 'pilotage'` sur `allocation_donut` (*Répartition 50/30/20*) et `serenity_score` (*Indice de Sérénité*), tout en les incluant dans `PILOTAGE_VISIBLE_IDS` et `DASHBOARD_PRESETS.complete`.
  * Mettre à jour la description du preset `Essentiel` (`« Les 3 cartes clés pour piloter votre mois »`) dans `DASHBOARD_PRESETS` et les dictionnaires i18n (`FR`/`EN`).
  * **Garde-fou rétrocompatibilité :** ne jamais écraser un `dashboardLayout` personnalisé déjà enregistré par un utilisateur existant.
- [x] **2. Optimisation Réseau Associée (`useBudgetQueries.ts`) :**
  * Vérifier que la requête analytique de l'Indice de Sérénité (`serenityScore`) n'est pas déclenchée lorsque le widget `serenity_score` est masqué dans le layout résolu.
- [x] **3. Tests & Documentation :**
  * Mettre à jour `frontend/src/__tests__/dashboardLayout.test.tsx` (vérifier que `resolveDashboardLayout(undefined, 'essential')` masque bien `serenity_score` et `allocation_donut`, tandis que `pilotage` et `complete` les affichent).
  * Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 103 : Simplification de `Budget → Synthèse` — Ruban KPI Horizontal & Sections Pliables *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Supprimer la double navigation imbriquée et l'effet de scroll vertical interminable en mode **Détaillé** sur `Budget → Synthèse`, en remplaçant la 2e barre de sous-onglets (`Essentiel / Pilotage / Tendances / Foyer`) par un **ruban KPI horizontal scannable en 2 secondes** et **4 sections pliables** avec résumés dynamiques et badges d'alerte, tout en préservant à 100 % la simplicité du mode **Essentiel** et la compatibilité avec `BudgetDashboardConfigSheet`.

- [x] **1. Catégorisation par Section dans le Registre (`frontend/src/features/analytics/dashboardWidgets.ts`) :**
  * Ajouter un champ `section: 'essential' | 'health' | 'trends' | 'tools'` à `DashboardWidgetDefinition` dans `DASHBOARD_WIDGET_REGISTRY` :
    * `essential` (*L'essentiel du mois*) : `cash_flow`, `daily_budget`, `zero_based_banner`, `member_breakdown`, `shared_activity`.
    * `health` (*Santé & Enveloppes*) : `envelopes_at_risk`, `anomalies`, `envelope_breakdown`, `envelope_recalibration`, `allocation_donut`, `serenity_score`.
    * `trends` (*Tendances & Habitudes*) : `pace_projection`, `trends`, `tags`, `weekly_digest`, `habit_milestones`.
    * `tools` (*Outils & Actions*) : `checking_account`, `export_actions`.
  * Conserver intégralement la compatibilité ascendante avec `dashboardLayout` (`order`, `hidden`, `hiddenSubViews`) et les 3 presets (`Essentiel`, `Pilotage`, `Complet`).
- [x] **2. Ruban KPI Horizontal (`frontend/src/features/analytics/BudgetKpiStrip.tsx`) :**
  * Créer un carrousel horizontal tactile (`overflow-x-auto snap-x snap-mandatory`, sans barre de défilement visible) affiché en haut de `Budget → Synthèse` avec des tuiles compactes (`min-w-[136px]`, `tabular-nums`) :
    1. **Reste à vivre** (`remainingToLive`),
    2. **Budget / jour** (`dailyBudget.amountPerDay` + jours restants),
    3. **Base Zéro** (`0 € équilibré ✓` ou `X € à répartir` ouvrant l'équilibrage rapide),
    4. **Sérénité** (`score / 100`, ouvrant directement `SerenityDetailSheet` en mode Détaillé),
    5. **Solde estimé** (`checkingBalance`, ouvrant la réconciliation si le widget `checking_account` est actif).
  * Supporter le **Mode Discret**, les **modes clair et sombre**, l'**i18n `FR` / `EN`** et les cibles tactiles ≥ `44px`.
- [x] **3. Composant `CollapsibleSection` & Refonte de `BudgetTab` / `MonthlyInsights` (`CollapsibleSection.tsx`, `MonthlyInsights.tsx`, `BudgetTab.tsx`) :**
  * Créer un composant accessible `CollapsibleSection.tsx` (`button` `aria-expanded`, `min-h-[48px]`, icône, titre, résumé dynamique ou badge d'alerte lorsque la section est pliée, chevron animé), avec mémorisation de l'état ouvert/plié dans `sessionStorage`.
  * Supprimer la 2e barre de sous-onglets (`Essentiel / Pilotage / Tendances / Foyer`) dans `MonthlyInsights.tsx` et regrouper les widgets visibles par section :
    * **En mode `Essentiel` :** afficher directement la section *L'essentiel du mois* sans en-tête d'accordéon superflu (conserve la sobriété de l'étape 102).
    * **En mode `Détaillé` / `Pilotage` :** *L'essentiel du mois* ouverte par défaut ; *Santé & Enveloppes* pliée par défaut (ou badge rouge `N alerte(s)` si enveloppes sous tension / anomalies) ; *Tendances & Habitudes* et *Outils & Actions* pliées par défaut.
  * Rapatrier `WeeklyDigestCard`, `TagAnalyticsCard`, `CheckingAccountCard` ainsi que les actions **✨ Simuler un achat** (`What-If`) et **🎉 Bilan annuel** (`Wrapped`) dans leurs sections respectives de `Budget → Synthèse` afin qu'ils n'encombrent plus les sous-vues *Calendrier* et *Patrimoine*.
- [x] **4. Tests (Nouveaux tests & Non-régression) & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/budgetCollapsibleSections.test.tsx`) :** rendu de `BudgetKpiStrip` (mode essentiel vs détaillé, mode discret, clics d'action), ouverture/fermeture et persistance `sessionStorage` de `CollapsibleSection`, affichage du badge d'alerte sur *Santé & Enveloppes*, absence des boutons `What-If`/`Wrapped` sur *Calendrier* et *Patrimoine*, et parité i18n `FR`/`EN` (`i18nParity.test.ts`).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 104 : États Vides Illustrés & Chaleureux *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre le premier lancement et les écrans sans données plus accueillants et cohérents avec la direction artistique pastel d'Eparnio, en ajoutant des **illustrations SVG légères inline** (zéro dépendance externe, compatibles modes clair et sombre) au-dessus des messages et des chips 1-tap existants dans les 5 onglets principaux.

- [x] **1. Bibliothèque d'Illustrations Pastel Inline (`frontend/src/components/ui/EmptyStateIllustration.tsx`) :**
  * Créer un composant réutilisable `EmptyStateIllustration` acceptant `variant: 'revenues' | 'fixed_charges' | 'envelopes' | 'savings' | 'trends'` et un `className` optionnel, rendu en SVG léger (`aria-hidden="true"`, ~120×96 px) utilisant la palette pastel Eparnio (lavande, menthe, bleu glacier, pêche, vanille) avec adaptation douce au **mode sombre** (`dark:` via classes Tailwind `fill-*` / `stroke-*`).
  * Concevoir 5 scènes minimalistes et chaleureuses :
    1. `revenues` : portefeuille pastel + pièces flottantes et étincelles,
    2. `fixed_charges` : calendrier/facture apaisé avec coche verte,
    3. `envelopes` : trio d'enveloppes pastel empilées avec cœurs/étincelles,
    4. `savings` : tirelire / bocal à projet avec plante qui pousse,
    5. `trends` : courbe de progression douce avec étoiles.
- [x] **2. Intégration dans les États Vides des Onglets (`RevenuesTab.tsx`, `FixedChargesList.tsx`, `EnvelopesList.tsx`, `SavingsGoalsList.tsx`, `MonthlyInsights.tsx`) :**
  * Afficher `EmptyStateIllustration` dans l'état vide de chaque liste principale, au-dessus du titre, de la description bienveillante et des **chips de suggestion 1-tap** existants (`EnvelopesList`, `FixedChargesList`) ou du bouton d'action principal (`Revenus`, `Épargne`, `Tendances`).
  * Vérifier l'espacement mobile-first (aucun débordement sur `360px`, lisibilité claire en modes clair et sombre).
- [x] **3. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/emptyStateIllustrations.test.tsx`) :** rendu accessible (`aria-hidden="true"`) des 5 variantes de `EmptyStateIllustration`, intégration visible dans les états vides de `EnvelopesList`, `FixedChargesList`, `SavingsGoalsList` et `MonthlyInsights` (tendances vides), compatibilité modes clair/sombre.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.


---

## Étape 105 : Transitions Fluides Entre Onglets, Tiroirs & Vues Détail *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Donner à Eparnio un ressenti fluide d'application native (façon Copilot Money) lors de la navigation entre onglets, de l'ouverture/fermeture de `EnvelopeDetailPage`, des `BottomSheet` et de `BudgetSwitcherOverlay`, en combinant des **courbes spring CSS légères** et la **View Transitions API** (avec fallback instantané et respect strict de `prefers-reduced-motion`).

- [x] **1. Primitives de Transition & Utilitaire View Transitions (`frontend/src/index.css`, `frontend/src/utils/viewTransition.ts`) :**
  * Créer un helper `runViewTransition(update: () => void)` qui utilise `document.startViewTransition` lorsqu'il est supporté et que l'utilisateur n'a pas activé `prefers-reduced-motion: reduce`, avec repli synchrone transparent sur `update()` sinon.
  * Définir dans `index.css` des keyframes et classes utilitaires spring légères (`cubic-bezier(0.22, 1, 0.36, 1)` GPU-accélérées `transform`/`opacity` uniquement, sans layout shift) :
    * `animate-eparnio-sheet-up` (entrée spring verticale des `BottomSheet`),
    * `animate-eparnio-page-push` (glissement latéral natif pour `EnvelopeDetailPage`),
    * `animate-eparnio-overlay-in` (apparition douce du voile + carte pour `BudgetSwitcherOverlay`),
    * règles `@media (prefers-reduced-motion: reduce)` désactivant automatiquement les translations/animations pour le confort d'accessibilité.
- [x] **2. Application sur les 4 Surfaces Clés (`BottomSheet.tsx`, `EnvelopeDetailPage.tsx`, `BudgetSwitcher.tsx`, `App.tsx`) :**
  * **`BottomSheet.tsx` :** appliquer l'entrée spring (`animate-eparnio-sheet-up`) sur le panneau et un fondu rapide sur le backdrop (`150ms`), avec fermeture fluide.
  * **`EnvelopeDetailPage.tsx` :** transition push latérale (`animate-eparnio-page-push`) à l'ouverture depuis une tuile d'enveloppe, déclenchée via `runViewTransition` au changement d'état dans `App.tsx`.
  * **`BudgetSwitcher.tsx` :** apparition fluide du backdrop + élévation spring de la carte `Espace Budget`.
  * **Changement d'onglet (`BottomNav` / `App.tsx`) :** encapsuler la bascule d'onglet principal avec `runViewTransition` pour un fondu/glissement ultra-court (`180ms`) sans saccade.
- [x] **3. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/viewTransitions.test.tsx`) :** comportement de `runViewTransition` (avec `document.startViewTransition` disponible, absent, ou avec `prefers-reduced-motion: reduce`), présence des classes d'animation sur `BottomSheet`, `EnvelopeDetailPage` et `BudgetSwitcher`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md` et `ARCHITECTURE.md`.


---

## Étape 106 : Refonte UI/UX de l'Ajout d'une Dépense Fixe (`CreationFormModal`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre la création et l'édition d'une dépense fixe beaucoup plus rapide, compacte et lisible sur mobile (tout l'essentiel visible sans scroll excessif), tout en conservant la compatibilité avec les revenus et enveloppes variables.

- [x] **1. Récurrence par Défaut & Switch Pilule (`Mensuelle / Ponctuelle`) :**
  * Activer `isRecurring: true` par défaut lors de la création d'une nouvelle dépense fixe (`pillar === 'fixed_charge'`).
  * Remplacer la grosse carte checkbox par un **switch pilule compact `Mensuelle | Ponctuelle`** (aligné à côté de la date de prélèvement sur une ligne à 2 pilules).
- [x] **2. Pavé Numérique Repliable & Bouton `Ajouter` Sticky :**
  * Garder `NumericKeypad` ouvert à l'ouverture pour saisir le montant immédiatement, et le **replier automatiquement au focus du champ Nom** ou via un bouton compact `Clavier ⌄` / `Montant` (libérant ~240 px).
  * Rendre le bouton de soumission **`sticky bottom-0`** avec aperçu du montant saisi (`Ajouter · 850,00 €` / `Enregistrer · 850,00 €`), toujours accessible au pouce.
- [x] **3. Regroupement Compact (`[🏠] Nom` + Options Pliables) :**
  * Placer la **pastille cliquable d'icône cerclée + couleur directement à gauche du champ Nom** (`[🏠▾] Nom de la dépense`) ; un tap déplie le sélecteur d'emoji et la palette des 11 couleurs uniquement si besoin.
  * Regrouper **Date de prélèvement** et **Fréquence (`Mensuelle / Ponctuelle`)** sur une seule ligne compacte, et placer les options secondaires (*Abonnement*, *Fréquence avancée / Nombre d'échéances / Date de fin*, *Membre* en budget commun) dans un bloc pliable **« Plus d'options »** (déplié automatiquement si une option est active ou si un abonnement est détecté).
- [x] **4. Feedback Base Zéro Dynamique, Bouton `Solder` & Badge Coût Annuel :**
  * Remplacer le sous-titre texte sous le montant par une **pastille dynamique** (`Restant à répartir : X €`, vert `0 € équilibré ✓` à l'équilibre, rouge en dépassement) accompagnée d'un mini bouton **`Solder`** lorsqu'il reste un montant positif à répartir.
  * Lorsque **Abonnement** est coché (ou auto-détecté) et que le montant est `> 0`, afficher un badge discret **`≈ X €/an`** juste à côté du switch.
- [x] **5. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/fixedChargeFormUx.test.tsx`) :** récurrence `true` par défaut sur une nouvelle dépense fixe, bascule `Mensuelle / Ponctuelle`, repli du pavé numérique au focus du champ Nom, dépliage du sélecteur d'icône/couleur au clic sur la pastille `[🏠]`, bouton `Solder`, badge `≈ X €/an`, et aperçu du montant dans le bouton sticky `Ajouter · X €`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md` et `USER_GUIDE.md`.


---

## Étape 107 : Rituels Guidés en Format « Stories » (Point du Dimanche & Bilan de Fin de Mois) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Transformer le **Point du dimanche** (`WeeklyDigestSheet`) et la **Clôture de fin de mois** (`MonthClosingWizard`) en rituels guidés rapides (30 secondes) au format **Stories swipables** (inspiré de `WrappedModal`, mais hebdomadaire/mensuel et directement actionnable), sans aucune modification backend.

- [x] **1. Composant Commun `StoryDeck` (`frontend/src/components/ui/StoryDeck.tsx`) :**
  * Créer un conteneur de slides réutilisable avec :
    * barre de progression segmentée en haut (`slideIndex + 1 / total`),
    * navigation par **swipe horizontal** (`onTouchStart` / `onTouchEnd`), boutons `Précédent` / `Suivant` (cibles ≥ `44px`) et flèches clavier (`ArrowLeft` / `ArrowRight`),
    * fonds pastel doux par tonalité (`emerald`, `sky`, `amber`, `violet`) compatibles **modes clair et sombre** et respectant `prefers-reduced-motion`.
- [x] **2. Point du Dimanche en 3 Stories (`frontend/src/features/analytics/WeeklyDigestSheet.tsx`) :**
  * Refactoriser `WeeklyDigestSheet` autour de `StoryDeck` en **3 cartes actionnables** :
    1. **Ton cap de la semaine** : budget/jour en grand (`tabular-nums`), jours restants et badge de rythme (*Serein* / *À surveiller* / *À ajuster*).
    2. **Charges des 7 prochains jours** : liste des échéances imminentes avec **pointage `✓` en 1 tap**.
    3. **Enveloppes à surveiller** : enveloppes les plus avancées avec accès direct + bouton final **`C'est noté, bonne semaine !`**.
- [x] **3. Bilan & Clôture du Mois en 4 Stories (`frontend/src/features/budget/MonthClosingWizard.tsx`) :**
  * Ajouter un mode **Stories guidées** par défaut à l'ouverture de `MonthClosingWizard` (avec accès 1-tap au *Mode détaillé* existant pour un réglage ligne par ligne) :
    1. **Ce qui a bien marché** : enveloppes maîtrisées dans le vert et **surplus total dégagé** sur le cycle.
    2. **Enveloppe à ajuster** : mise en avant de l'enveloppe la plus dépassée (ou sous-consommée) avec ajustement 1-tap pour le mois suivant.
    3. **Décision sur le surplus** : choix rapide global (*Tout reporter*, *Verser vers un objectif d'épargne* avec sélecteur, ou *Remettre à zéro*) synchronisé avec `ClosePeriodPayload`.
    4. **Prêt pour le mois suivant** : récapitulatif et bouton principal **`Clôturer et démarrer [Mois suivant]`** appelant `onConfirmClose`.
- [x] **4. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/guidedRitualStories.test.tsx`) :** navigation `StoryDeck` (clic Suivant/Précédent, clavier, swipe), parcours complet des 3 stories de `WeeklyDigestSheet` (y compris pointage `✓`), parcours des 4 stories de `MonthClosingWizard` (choix global surplus + confirmation `onConfirmClose` + bascule vers mode détaillé), et parité i18n `FR`/`EN` (`i18nParity.test.ts`).
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 108 : Refonte UI/UX de la Saisie Rapide & des Dépenses Variables (`QuickAddExpenseSheet` & `AddExpenseSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre les 2 tiroirs les plus utilisés au quotidien ultra-rapides (< 3 secondes), compacts (1 seul écran mobile) et visuellement harmonisés avec `CreationFormModal` (Étape 106), sans aucune modification backend.

- [x] **1. Barre d'Outils Rapide Compacte (`QuickAddExpenseSheet.tsx`) :**
  * Regrouper **📷 Ticket**, **🎤 Dictée** et **✂️ Fractionner** sur une seule rangée de pilules compactes en tête du tiroir.
  * Garder le champ texte de dictée / langage naturel replié par défaut et ne le déplier que lorsque l'utilisateur active **🎤 Dictée** (libérant de la hauteur verticale avant le montant).
- [x] **2. Pavé Numérique Repliable & Bouton `Ajouter · X €` Sticky (`QuickAddExpenseSheet.tsx` & `AddExpenseSheet.tsx`) :**
  * Garder `NumericKeypad` ouvert à l'ouverture pour saisir le montant immédiatement, et le **replier automatiquement au focus du champ Libellé** ou via le bouton compact `Masquer clavier ▴` / `Clavier ▾`.
  * Rendre le bouton de soumission **`sticky bottom-0`** avec aperçu du montant saisi (`Ajouter · 42,50 €` / `Rembourser · 15,00 €` / `Enregistrer · 42,50 €`), toujours accessible au pouce.
- [x] **3. Feedback Enveloppe en Direct & Date 1-Tap (`QuickAddExpenseSheet.tsx` & `AddExpenseSheet.tsx`) :**
  * Remplacer le simple texte *« Restant dans l'enveloppe »* par une **pastille dynamique colorée** (vert si confortable, ambre si `< 20 %` restant, rouge si dépassement) + une **mini barre de progression** mise à jour en direct pendant la saisie.
  * Remplacer le champ date volumineux par **3 chips rapides `Aujourd'hui | Hier | 📅 Autre`** (l'input date natif n'apparaît que sur `Autre`).
  * Regrouper *Tags `#`*, *Notes* et *Enregistrer en favori `☆`* dans un bloc pliable **« Plus d'options »** pour alléger le premier écran.
- [x] **4. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/expenseSheetsUx.test.tsx`) :** repli automatique du pavé numérique au focus du libellé, bouton sticky avec aperçu du montant, sélection 1-tap `Aujourd'hui` / `Hier`, dépliage de la dictée au tap sur `🎤 Dictée` dans `QuickAddExpenseSheet`, et pastille dynamique de restant dans `AddExpenseSheet`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 109 : Refonte UI/UX de la Création d'une Enveloppe Variable (`CreationFormModal`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Harmoniser la création et l'édition d'une enveloppe variable avec la refonte des dépenses fixes (Étape 106), en ajoutant un aperçu temps réel de la tuile pastel, des suggestions 1-tap, une ligne combinée `[🛒] Nom` et un repère hebdomadaire automatique (`≈ X €/sem`).

- [x] **1. Aperçu en Direct de la Tuile Pastel & Chips 1-Tap (`CreationFormModal.tsx`) :**
  * Remplacer le trio de bulles génériques en tête (pour `pillar === 'variable_envelope'`) par un **aperçu temps réel de la carte pastel** (fond pastel dérivé de la couleur choisie via `resolvePastelTheme`, anneau + emoji, nom et budget alloué).
  * Ajouter en mode création une rangée horizontale compacte de **chips 1-tap** (`🛒 Courses`, `🍽️ Sorties`, `🚗 Carburant`, `🎉 Loisirs`, `🩺 Santé`, `🛡️ Imprévus`) pré-remplissant nom, emoji et couleur.
- [x] **2. Ligne Combinée `[🛒] Nom` & Repère Hebdomadaire (`CreationFormModal.tsx`) :**
  * Étendre la ligne combinée `[icône] Nom` (avec sélecteur d'emoji + palette des 11 couleurs dépliables au tap) à `pillar === 'variable_envelope'` pour que tout tienne sur 1 seul écran mobile.
  * Afficher une pastille informative **`≈ X €/sem`** (`allocatedAmount / 4.33`) dès que le montant saisi est `> 0`, à côté de la pastille Base Zéro.
- [x] **3. Tests & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/envelopeFormUx.test.tsx`) :** rendu de l'aperçu pastel temps réel, pré-remplissage 1-tap via un chip (`🛒 Courses`), dépliage de l'apparence au clic sur `[🛒]`, et affichage du repère hebdomadaire `≈ X €/sem`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 110 : Fil d'Activité Complet & Anti-Surcharge dans la Cloche (Budget Commun) *(Backend + Frontend)*

> **Objectif :** Brancher l'ensemble des actions clés du foyer sur le fil d'activité de la cloche (`BudgetActivityModel`, TTL 90 jours) avec le vrai prénom du membre, tout en gardant la popin (`ActivityFeedSheet`) légère, scannable et jamais surchargée même avec beaucoup d'historique.

- [x] **1. Branchement Backend Complet (`transaction.controller.ts`, `envelope.controller.ts`, `goal.controller.ts`, `invite.service.ts`) :**
  * Appeler `emitBudgetActivity` (non-bloquant, uniquement pour les budgets `shared`, avec `actorUserId` et vrai prénom résolu dans `activity.service.ts`) sur :
    * **Dépenses variables (`transaction.controller.ts`) :** ajout (`transaction.created`), modification (`transaction.updated`) et suppression (`transaction.deleted`) avec libellé et montant.
    * **Revenus, charges fixes & enveloppes (`envelope.controller.ts`) :** création (`envelope.created`) et pointage payé/reçu (`envelope.paid_toggled`).
    * **Objectifs d'épargne (`goal.controller.ts`) :** versement / mise à jour (`goal.contributed`).
    * **Membres (`invite.service.ts`) :** arrivée d'un nouveau membre (`member.joined`).
  * Conserver la résolution rétroactive des anciennes entrées `'Un membre'` dans `listBudgetActivity` (`activity.service.ts`).
- [x] **2. Anti-Surcharge & Lisibilité dans la Popin (`ActivityFeedSheet.tsx`) :**
  * **Pagination courte :** charger par lots de **15** entrées (au lieu de tout afficher d'un coup) avec bouton **`Voir plus d'activités`** utilisant le curseur `before`.
  * **Filtres rapides en 1 tap en tête de popin :** pilules horizontales (`Tout` | `Dépenses` | `Enveloppes` | `Épargne`) permettant d'isoler instantanément un type d'activité sans scroller.
  * **Sections anciennes pliables :** afficher *Aujourd'hui* et *Hier* ouverts par défaut, et replier automatiquement *Cette semaine* / *Plus ancien* dès que la popin dépasse **10 entrées** (avec compteur `Voir X activités plus anciennes`).
  * **Lignes compactes :** pastille d'initiales colorée + **prénom réel** en gras + résumé court + heure relative (`il y a 5 min`), dans un conteneur à hauteur maîtrisée (`max-h-[65dvh] overflow-y-auto`).
- [x] **3. Tests & Documentation :**
  * **Tests Backend (`backend/src/__tests__/budgetActivity.test.ts`) :** vérification de l'enregistrement automatique lors d'une création/suppression de dépense, d'un pointage de charge fixe et d'un versement d'épargne, avec vrai prénom du membre (jamais `'Un membre'`).
  * **Tests Frontend (`frontend/src/__tests__/activityFeedSheet.test.tsx`) :** filtrage par pilules (`Tout / Dépenses / Enveloppes / Épargne`), repli automatique des activités anciennes au-delà de 10 entrées, et bouton `Voir plus`.
  * **Non-régression & Documentation :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 111 : Mode d'Affichage `Grille | Liste compacte` & Tri Rapide des Enveloppes (`EnvelopesList`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Permettre à chaque utilisateur — débutant (tuiles pastel aérées en 2 colonnes) ou avide de données détaillées (liste compacte scannable) — de consulter, comparer et trier facilement ses enveloppes variables.

- [x] **1. Switch `Grille | Liste compacte` Persistant (`EnvelopesList.tsx`) :**
  * Ajouter un sélecteur pilule compact à 2 icônes (`LayoutGrid` / `List`) à droite de l'en-tête *Les enveloppes [N]*, mémorisé en `localStorage` (`eparnio_envelopes_view_mode_v1`, valeur par défaut : `grid`).
  * En mode **Liste compacte**, afficher chaque enveloppe sur une ligne structurée : pastille emoji colorée + nom + montant restant aligné à droite (`tabular-nums`), barre de progression fine (`h-1.5`) colorée selon le seuil (`< 80 %`, `80–100 %` ambre, `> 100 %` rouge), sous-ligne `Dépensé / Disponible` + `% consommé` (et bouton `Couvrir` si dépassée).
- [x] **2. Barre de Tri Rapide dans les 2 Modes (`EnvelopesList.tsx`) :**
  * Ajouter une rangée horizontale de 4 chips compactes (`Ordre` | `Restant` | `% utilisé` | `Budget`) disponible en mode **Grille** comme en mode **Liste**.
  * Trier dynamiquement selon l'ordre personnalisé (`sortEnvelopesByOrder`), le montant restant croissant (enveloppes sous tension en tête), le pourcentage consommé décroissant ou le budget disponible décroissant.
- [x] **3. Tests & Vérification :**
  * **Tests Frontend (`frontend/src/__tests__/envelopesViewMode.test.tsx`) :** bascule Grille ↔ Liste, persistance `localStorage`, affichage des données compactes (`Dépensé / Disponible`, `%`, bouton `Couvrir`), et tri (`Ordre`, `Restant`, `% utilisé`, `Budget`) dans les 2 modes.
  * **Non-régression :** Exécuter les tests unitaires et `tsc --noEmit` (0 erreur).


---

## Étape 112 : Recherche Globale Enrichie — Raccourcis 1-Tap, Pilules Actives, Filtre Membre & Tri (`GlobalSearchModal`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre la recherche globale immédiatement utile pour les débutants (accès 1-tap aux filtres fréquents sans ouvrir le panneau avancé) tout en offrant aux utilisateurs avancés le filtrage par membre, le tri par montant et un sous-total recalculé en direct.

- [x] **1. Raccourcis 1-Tap & Pilules de Filtres Actifs (`GlobalSearchModal.tsx`) :**
  * Ajouter une rangée de chips rapides 1-tap directement sous la barre de recherche (`Ce mois-ci`, `> 50 €`, `> 100 €`, `3 derniers mois`) lançant immédiatement la recherche sans ouvrir `SlidersHorizontal`.
  * Afficher des pilules amovibles (`×`) récapitulant les filtres actifs (`≥ 50 € ×`, `Ce mois-ci ×`, `#tag ×`, `Membre ×`) même lorsque le panneau avancé est replié.
- [x] **2. Filtre Membre, Tri des Résultats & Sous-Total Dynamique (`GlobalSearchModal.tsx`) :**
  * En budget commun (`isSharedBudget && members.length > 0`), ajouter un sélecteur de chips par membre (`Tous` + chaque membre) filtrant les résultats affichés.
  * Ajouter un sélecteur de tri rapide (`Plus récent` | `Montant ↓` | `Montant ↑`) au-dessus de la liste des résultats.
  * Recalculer automatiquement le bandeau de sous-total (nombre d'opérations, total dépenses, total revenus) en fonction des filtres actifs (y compris membre).
- [x] **3. Tests & Vérification :**
  * **Tests Frontend (`frontend/src/__tests__/global-search.test.tsx`) :** raccourcis 1-tap (`Ce mois-ci`, `> 50 €`), suppression d'un filtre via sa pilule `×`, filtrage par membre avec recalcul du sous-total, et tri par montant décroissant/croissant.
  * **Non-régression :** Exécuter `tsc -p frontend/tsconfig.json --noEmit` et les tests unitaires (0 erreur).


---

## Étape 113 : Comparateur Libre de 2 Mois Côte à Côte (`MonthComparatorSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Permettre aux amateurs de données détaillées de comparer librement n'importe quels 2 mois (Mois A vs Mois B) poste par poste (Revenus, Dépenses fixes, Variables, Épargne, Restant et chaque enveloppe variable) avec les écarts en `€` et en `%`, sans modification backend.

- [x] **1. Point d'Entrée dans `Budget → Synthèse` → `Outils & Actions` (`MonthlyInsights.tsx` & `BudgetTab.tsx`) :**
  * Ajouter un bouton **`Comparer 2 mois`** (icône `ArrowLeftRight`) dans la section **Outils & Actions** (à côté du *Simulateur « Et si… »* et de *Rétrospective*), ouvrant `MonthComparatorSheet`.
- [x] **2. Tiroir Comparateur Libre Mois A vs Mois B (`MonthComparatorSheet.tsx`) :**
  * **Sélecteurs indépendants pour Mois A et Mois B** (pré-remplis sur la période active et `M-1`), avec flèches `< Mois >`, bouton **`⇄` (Inverser)** et 3 raccourcis 1-tap par rapport au Mois A (`Mois dernier`, `Il y a 3 mois`, `An dernier`).
  * Chargement des 2 périodes via `getPeriodByMonth(budgetId, year, month)` (mis en cache par React Query, avec état vide explicite si l'une des périodes n'a pas encore de données).
  * **Bloc Synthèse Globale :** comparaison des 5 grands postes (*Revenus*, *Dépenses fixes*, *Dépenses variables*, *Épargne*, *Restant*) avec écart en `€` et `%` et code couleur sémantique (hausse verte pour Revenus/Épargne/Restant, baisse verte pour Fixes/Variables).
  * **Bloc Détail par Enveloppe Variable :** appariement par nom d'enveloppe, tri par plus gros écart en valeur absolue, et filtres 1-tap (`Toutes` | `Hausses` | `Baisses`).
- [x] **3. Tests & Vérification :**
  * **Tests Frontend (`frontend/src/__tests__/monthComparator.test.tsx`) :** chargement des 2 mois, changement libre de Mois A et Mois B, inversion `⇄`, raccourcis `An dernier`, calcul des écarts `€`/`%` et filtres `Hausses` / `Baisses`.
  * **Non-régression :** Exécuter `tsc -p frontend/tsconfig.json --noEmit` et les tests unitaires (0 erreur).


---

## Étape 114 : Courbe de Projection de Solde Multi-Mois (`3 / 6 / 12 mois`) & Anticipation des Découverts *(Backend + Frontend)*

> **Objectif :** Offrir une visibilité long terme sur la trésorerie (à l'image d'Easy-Budget, tout en restant 100 % aligné sur le Budget Base Zéro d'Eparnio) grâce à une courbe de projection de solde sur **3, 6 ou 12 mois**, permettant d'anticiper les grosses échéances ponctuelles (annuelles/trimestrielles), la fin des mensualités de crédits et tout risque de découvert plusieurs mois à l'avance.

- [x] **1. Backend — Moteur de Projection Multi-Mois (`cashFlowForecast.service.ts`) & Endpoint API :**
  * Créer `backend/src/services/cashFlowForecast.service.ts` et exposer `GET /api/budgets/:budgetId/cashflow-forecast?months=3|6|12&accountId=...` (protégé par `authMiddleware` et `assertBudgetAccess`, validation Zod des paramètres `months` ∈ `{3, 6, 12}`).
  * **Point de départ (Jour J) :** partir du solde actuel du compte courant sélectionné (`AssetAccountModel` de type `checking`, ou somme des comptes courants si aucun `accountId` n'est précisé) ; en fallback si aucun compte courant n'est configuré, partir du solde projeté courant du cycle actif (avec indicateur `balanceSource: 'checking_account' | 'period_fallback'`).
  * **Projection des flux récurrents sur `N` mois :** dérouler les mouvements futurs à partir de la période active :
    * **Revenus récurrents** (`income`, `isRecurring: true`) et **dépenses fixes récurrentes** (`fixed_charge`, `isRecurring: true`) en respectant `recurrenceFrequency` (`monthly`, `quarterly`, `semiannual`, `yearly`) et `recurrenceEndDate` (une mensualité de crédit qui s'arrête au mois 4 libère automatiquement de la trésorerie au mois 5).
    * **Épargne mensuelle planifiée** (`savings`) déduite à chaque cycle.
    * **Revenus non récurrents (salaires variables) :** estimation automatique par la **moyenne des 3 dernières périodes** contenant un revenu non récurrent (injectée au jour `budgetStartDay`), avec paramètre optionnel `?estimatedMonthlyIncome=...` et ajustement inline en 1 tap (**`Modifier`** / **`Réinitialiser`**) dans `CashFlowProjectionChart.tsx`.
    * **Deux trajectoires calculées en parallèle :**
      1. `projectedBalance` (*Récurrences seules* : revenus − charges fixes − épargne),
      2. `projectedBalanceWithVariables` (*Avec enveloppes variables* : inclut les plafonds d'enveloppes variables lissés sur chaque mois, ou le rythme réel moyen des 3 derniers mois).
  * **Indicateurs clés retournés :**
    * `points[]` (optimisé pour mobile : points aux dates d'événements + fins de mois, contenant `dateKey`, `projectedBalance`, `projectedBalanceWithVariables`, `eventsSummary[]`),
    * `minBalance` & `minBalanceDate` (point le plus bas sur l'horizon),
    * `endBalance` (solde estimé à fin d'horizon),
    * `overdraftDaysCount` (nombre de jours projetés en négatif),
    * `majorEvents[]` (échéances trimestrielles, semestrielles ou annuelles qui créent des creux significatifs).
- [x] **2. Frontend — Extension de `CashFlowProjectionChart.tsx` & Service Client :**
  * Ajouter `getCashFlowForecast(budgetId, months, accountId?)` dans `frontend/src/services/calendar.service.ts` avec mise en cache React Query (`['cashflow-forecast', budgetId, months, accountId]`).
  * Enrichir `CashFlowProjectionChart.tsx` avec un **sélecteur d'horizon en pilules** : `Cycle` | `3 mois` | `6 mois` | `12 mois`.
  * **Bandeau d'alerte découvert intelligent :** affiché dès que `minBalance < 0` (*« ⚠️ Risque de découvert détecté : point bas à -X € le JJ/MM »*, avec mention de l'échéance majeure associée si présente).
  * **Courbe Recharts enrichie (`AreaChart` / `LineChart`) :**
    * Ligne de référence horizontale à `0 €` (`ReferenceLine y={0}`), coloration sémantique (vert/bleu au-dessus de `0 €`, rouge en dessous), support complet des **modes clair et sombre** et du **Mode Discret**.
    * Tooltip tactile affichant la date, le solde estimé et le résumé des échéances majeures du point survolé.
  * **Toggle `Inclure les enveloppes variables`** (activé par défaut sur `3 / 6 / 12 mois`) + sélecteur optionnel de compte courant si l'utilisateur possède plusieurs comptes `checking`.
- [x] **3. Intégration UX, Mode Essentiel / Détaillé & Lien Simulateur « Et si… ? » :**
  * Intégrer la projection multi-mois dans `BudgetCalendarView.tsx` (sans alourdir le **Mode Essentiel**, où seul l'horizon `Cycle` est affiché par défaut avec un bouton discret pour basculer sur `3 / 6 / 12 mois`).
  * Afficher une **carte compacte « Échéances majeures à venir »** sous la courbe listant les 3 prochaines dépenses trimestrielles/annuelles ou fins de mensualités impactant la trajectoire.
  * Préparer la passerelle optionnelle avec `WhatIfSimulatorSheet.tsx` pour superposer une courbe pointillée *« Avec simulation »* lors de l'évaluation d'un nouvel abonnement ou d'un gros achat.
- [x] **4. Tests, Non-Régression & Documentation :**
  * **Tests Backend (`backend/src/__tests__/cashFlowForecast.test.ts`) :** projection à 3, 6 et 12 mois, prise en compte de `recurrenceFrequency` (`monthly`, `quarterly`, `yearly`) et `recurrenceEndDate`, calcul exact de `minBalance` / `minBalanceDate` / `overdraftDaysCount`, fallback sans compte courant, et contrôle d'accès JWT (`401`/`403`).
  * **Tests Frontend (`frontend/src/__tests__/cashFlowForecast.test.tsx`) :** bascule `Cycle` ↔ `3 mois` ↔ `6 mois` ↔ `12 mois`, affichage du bandeau d'alerte découvert quand `minBalance < 0`, toggle `Inclure les enveloppes variables`, et respect du Mode Discret.
  * **Validation finale :** Exécuter `npm run typecheck && npm run test:coverage && npm run build` (0 erreur, 0 régression) et mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 115 : Verrouillage en Lecture Seule des Mois Clôturés & Réouverture Sécurisée *(Backend + Frontend)*

> **Objectif :** Protéger l'intégrité de l'historique budgétaire une fois qu'un mois est clôturé (`closedAt` défini) en passant la période en **lecture seule** (blocage des ajouts/modifications/suppressions d'enveloppes et de transactions), tout en offrant une action explicite **« Rouvrir ce mois »** si l'utilisateur doit corriger une opération rétroactive.

- [x] **1. Backend — Verrouillage des Mutations & Endpoint de Réouverture :**
  * Ajouter `assertPeriodNotClosed(periodId)` (ou middleware `requireOpenPeriod`) renvoyant `409 Conflict` (`PERIOD_CLOSED`) sur toute mutation d'enveloppe (`POST`/`PATCH`/`DELETE` `/api/periods/:periodId/envelopes/*`) ou de transaction (`POST`/`PATCH`/`DELETE` `/api/periods/:periodId/transactions/*`) lorsque `period.closedAt` est renseigné.
  * Ajouter `reopenBudgetPeriod(budgetId, periodId, userId)` dans `monthClosing.service.ts` et exposer `POST /api/budgets/:budgetId/periods/:periodId/reopen` (supprime `closedAt` pour repasser le mois en mode édition).
- [x] **2. Frontend — Bandeau « Mois clôturé », Masquage du FAB `+` & Action « Rouvrir » :**
  * Ajouter `reopenBudgetPeriod(budgetId, periodId)` dans `frontend/src/services/period.service.ts`.
  * Lorsque `activePeriod.closedAt` est défini : afficher un bandeau clair **« 🔒 Mois clôturé (lecture seule) »** avec bouton **`Rouvrir`** (avec invalidation React Query `['period']`, `['envelopes']`, `['transactions']`, `['analytics']`) et masquer le bouton flottant `FAB (+)` pour éviter toute tentative de saisie involontaire.
- [x] **3. Tests, Vérification & Documentation :**
  * **Tests Backend (`backend/src/__tests__/periodLock.test.ts`) :** refus `409` sur création d'enveloppe et création de transaction d'un mois clôturé, puis déverrouillage réussi via `POST /api/budgets/:budgetId/periods/:periodId/reopen` permettant à nouveau les écritures.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 116 : Gestes Tactiles Natifs (Swipe pour Pointer `✓` & Navigation Période) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Renforcer la sensation d'application mobile native et accélérer les actions du quotidien au pouce grâce à deux gestes tactiles fluides : le **swipe horizontal sur une ligne de revenu ou de dépense fixe** pour basculer son pointage (`Payée` / `À venir`), et le **swipe gauche/droite sur le `PeriodSelector`** pour changer de mois sans viser les petites flèches `<` `>`.

- [x] **1. Swipe sur `CheckableListCard.tsx` (Pointer `✓` en 1 geste) :**
  * Ajouter la détection tactile (`onTouchStart`, `onTouchMove`, `onTouchEnd`) avec verrouillage d'axe horizontal (`|dx| > |dy|`) pour ne jamais gêner le scroll vertical de la liste.
  * Pendant le glissement vers la droite (seuil `>= 64px`), révéler un fond sémantique vert (`bg-emerald-500`) avec icône `✓` (ou gris/ambre si déjà pointé pour dépointer) et accompagner la carte d'une translation fluide (`translateX`) avec retour ressort au relâchement.
  * Déclencher `onTogglePaid()` au relâchement au-delà du seuil (désactivé automatiquement en mode gestion `⚙️`, si le mois est clôturé, ou pendant une mutation en cours), sans déclencher le `onClick` d'édition de la carte.
- [x] **2. Swipe Gauche/Droite sur `PeriodSelector.tsx` (Changement de mois au pouce) :**
  * Ajouter la détection de swipe horizontal sur la pilule `PeriodSelector` (`|dx| >= 50px` et `|dx| > |dy|`) :
    * **Swipe vers la droite (`dx > 0`) :** appelle `onPrevious()` (mois précédent).
    * **Swipe vers la gauche (`dx < 0`) :** appelle `onNext()` (mois suivant).
  * Conserver les boutons `<` et `>` existants pour l'accessibilité et l'usage desktop, avec micro-feedback visuel subtil au glissement.
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/swipeGestures.test.tsx`) :** simulation `touchStart` / `touchMove` / `touchEnd` sur `CheckableListCard` (pointage déclenché au-delà de `64px`, ignoré sous le seuil ou lors d'un scroll vertical) et sur `PeriodSelector` (swipe droite → `onPrevious`, swipe gauche → `onNext`).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 117 : Couplage Simulateur « Et si… ? » ↔ Courbe de Projection `3 / 6 / 12 mois` *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Permettre d'évaluer en un coup d'œil l'impact d'un futur crédit, abonnement, gros achat ponctuel ou variation de revenu sur la trésorerie à **3, 6 ou 12 mois**, en superposant une **courbe pointillée « Avec simulation »** sur `CashFlowProjectionChart` (sans modifier aucune donnée réelle).

- [x] **1. Calculateur d'Impact Multi-Mois (`whatIfForecast.ts`) :**
  * Créer une fonction pure `applyWhatIfToForecast(points, scenario)` calculant en mémoire la série `simulatedBalance` pour chaque point de la courbe `3 / 6 / 12 mois` :
    * **Achat ponctuel (`one_off`) :** déduit le montant une seule fois à la date choisie (ou dès aujourd'hui).
    * **Nouvelle charge mensuelle / crédit (`recurring_expense`) :** déduit le montant chaque mois sur toute la durée de l'horizon.
    * **Nouveau revenu mensuel (`recurring_income`) :** ajoute le montant chaque mois sur toute la durée de l'horizon.
  * Calculer automatiquement les indicateurs simulés : `simulatedMinBalance`, `simulatedMinBalanceDate`, `simulatedEndBalance` et `triggersNewOverdraft` (vrai si le scénario fait passer le solde sous `0 €` alors qu'il restait positif sans simulation).
- [x] **2. Intégration UX dans `WhatIfSimulatorSheet.tsx` & `CashFlowProjectionChart.tsx` :**
  * Ajouter dans `CashFlowProjectionChart.tsx` (mode `3 / 6 / 12 mois`) un mini panneau pliable **« Simuler un impact ("Et si… ?") »** permettant de saisir un montant + type (`Dépense ponctuelle` | `Abonnement / Crédit mensuel` | `Revenu mensuel`) et de superposer immédiatement une **courbe pointillée ambre/violette « Avec simulation »** sur le graphique Recharts.
  * Afficher un badge de verdict instantané :
    * *« ⚠️ Cette simulation fait passer votre solde à -X € le JJ/MM »* si `simulatedMinBalance < 0`,
    * ou *« ✅ Solde toujours positif (fin d'horizon : X €) »*.
  * Ajouter dans `WhatIfSimulatorSheet.tsx` un lien/raccourci **« Voir l'impact sur 3 / 6 / 12 mois »** pré-remplissant automatiquement la simulation sur la courbe de trésorerie.
  * Traduire tous les libellés en `FR` et `EN` dans `budgetToolsDomain.ts`.
- [x] **3. Tests, Vérification & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/whatIfForecast.test.tsx`) :** calcul pur `applyWhatIfToForecast` (achat ponctuel, abonnement mensuel, revenu mensuel, détection de nouveau découvert) et rendu interactif de la courbe simulée dans `CashFlowProjectionChart`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 118 : Alerte Préventive de Trésorerie sur la Vue « Aujourd'hui » *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Remonter automatiquement une petite carte d'alerte non intrusive sur la vue d'accueil **`Aujourd'hui`** (`BudgetTodayView.tsx`) uniquement lorsqu'un **risque de découvert** est détecté sur la projection à 3 mois (`minBalanceWithVariables < 0`) ou qu'une **grosse échéance périodique** (trimestrielle, semestrielle ou annuelle) arrive dans les **30 prochains jours**, avec un bouton 1-tap pour ouvrir la courbe de trésorerie.

- [x] **1. Interrogation Légère & Filtrage 30 Jours (`BudgetTodayView.tsx`) :**
  * Réutiliser `fetchCashFlowForecast(budgetId, 3)` via TanStack Query (`['cashflow-forecast', budgetId, 3, 'all', undefined]`, partagé avec le cache de `CashFlowProjectionChart`).
  * Déterminer 2 cas d'alerte (strictement masquée si tout est sain — zéro bruit visuel) :
    1. **Risque de découvert (prioritaire, style rouge doux) :** `minBalanceWithVariables < 0` → afficher le montant du point bas et la date exacte (*« ⚠️ Risque de découvert : -X € le JJ/MM »*).
    2. **Grosse échéance dans les 30 jours (style ambre doux) :** premier événement `majorEvents` de type `periodic` (`quarterly` / `semiannual` / `yearly`) dont `dateKey` tombe entre aujourd'hui et `J+30` (*« 📅 Échéance à venir : Assurance auto (-600 €) le JJ/MM »*).
- [x] **2. Action 1-Tap vers la Vue Calendrier & i18n (`FR / EN`) :**
  * Ajouter un bouton compact **`Voir la courbe →`** sur la carte d'alerte qui bascule directement vers l'onglet `Budget → Calendrier`.
  * Ajouter les clés `FR` et `EN` dans `budgetToolsDomain.ts`.
- [x] **3. Tests, Vérification & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/todayCashFlowAlert.test.tsx`) :** affichage de l'alerte découvert rouge quand `minBalanceWithVariables < 0`, affichage de l'alerte échéance ambre dans les 30 jours, masquage complet quand tout est sain, et clic sur `Voir la courbe →`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 119 : Simplification Visuelle de `BudgetTab` (Cockpit « Aujourd'hui » Épuré & Tiroir « Outils & Bilans ») *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Réduire la charge cognitive et la complexité visuelle de l'onglet **`Budget`** (`BudgetTab.tsx`) sans supprimer aucune fonctionnalité : transformer la sous-vue **`Aujourd'hui`** (`BudgetTodayView.tsx`) en un vrai cockpit ultra-épuré limité à **3 blocs essentiels** (*Reste du jour*, *Favoris 1-tap*, *Prochaine échéance*, avec alerte préventive uniquement en cas de risque), et regrouper les outils avancés (*Simulateur « Et si… ? »*, *Comparateur de mois*, *Bilan annuel Wrapped*, *Clôture du mois*, *Export / Import*) derrière un **seul tiroir unifié « Outils & Bilans »** plutôt que dispersés dans la vue.

- [x] **1. Cockpit « Aujourd'hui » Ultra-Épuré (`BudgetTodayView.tsx`) :**
  * Restructurer la vue `Aujourd'hui` autour de **3 blocs principaux maximum** (lisibles immédiatement sans scroll excessif) :
    1. **Bloc 1 — Reste du jour :** budget quotidien disponible (`dailyBudget`), statut d'équilibre Base Zéro discret et raccourci direct vers la saisie rapide.
    2. **Bloc 2 — Favoris 1-tap & Top enveloppes :** accès instantané aux favoris 1-tap (`instantFavorites`) et aux enveloppes épinglées (max 3), avec gestion compacte de l'épinglage.
    3. **Bloc 3 — Prochaine échéance :** prochaine charge fixe à venir pointable en 1 tap (et conservation de l'alerte préventive de trésorerie uniquement lorsqu'un risque de découvert ou une grosse échéance < 30 j est détecté).
  * Supprimer ou reléguer les blocs secondaires redondants afin de garantir un premier écran aéré, calme et orienté action quotidienne.
- [x] **2. Tiroir Unifié « Outils & Bilans » (`BudgetToolsSheet.tsx`, `BudgetTab.tsx`) :**
  * Créer un `BottomSheet` dédié **`BudgetToolsSheet.tsx`** regroupant de façon claire et catégorisée l'ensemble des outils avancés de l'onglet Budget :
    * **Simuler & Comparer :** *Simulateur « Et si… ? »* (`WhatIfSimulatorSheet`), *Comparateur de mois* (`MonthComparatorSheet`).
    * **Bilans & Clôture :** *Bilan hebdomadaire* (`WeeklyDigestSheet`), *Bilan annuel Wrapped* (`WrappedModal`), *Clôture du mois* (`MonthClosingWizard`).
    * **Données & Import/Export :** *Importer un relevé CSV* (`CsvImportSheet`), *Exports CSV / PDF / JSON* (`ExportActionsCard` ou actions directes).
  * Remplacer les boutons et cartes d'outils dispersés dans `BudgetTab.tsx` / `MonthlyInsights.tsx` par un **point d'entrée unique et cohérent** (`Outils & Bilans`) dans l'en-tête ou en pied de vue `Synthèse`.
  * Supporter intégralement les **modes clair et sombre** et traduire tous les libellés en `FR` et `EN` dans `budgetToolsDomain.ts`.
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/budgetToolsSheet.test.tsx` & mise à jour des tests `BudgetTodayView` / `BudgetTab`) :**
    * Vérifier que la vue `Aujourd'hui` affiche bien les 3 blocs essentiels sans encombrement superflu.
    * Vérifier l'ouverture du tiroir `BudgetToolsSheet` et le déclenchement de chaque outil (*What-If*, *Comparateur*, *Wrapped*, *Clôture*, *Export/Import*) en modes clair et sombre.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 120 : Allègement par Défaut de `QuickAddExpenseSheet` (Saisie Express Minimaliste & Barre d'Outils à la Demande) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre la saisie quotidienne de dépenses encore plus rapide et lisible en allégeant l'état par défaut de **`QuickAddExpenseSheet.tsx`** (> 830 lignes) : afficher uniquement l'essentiel au premier regard (**Montant + Enveloppe en chips horizontaux + Libellé + Valider**) et replier tous les modes avancés (saisie naturelle/dictée, OCR ticket, split multi-enveloppes, tags, date, payeur, templates) derrière une **petite barre d'icônes discrète (`🎤`, `📷`, `✂️ Split`, `⚙️ Plus`)** dépliable à la demande.

- [x] **1. Vue par Défaut Ultra-Épurée (`QuickAddExpenseSheet.tsx`) :**
  * Recentrer l'affichage initial du tiroir sur **4 éléments immédiats** :
    1. **Montant Hero** + pavé numérique tactile intégré (`NumericKeypad`).
    2. **Sélecteur d'enveloppe en chips horizontaux** (scroll horizontal tactile au pouce, avec emoji + nom + indicateur visuel de sélection).
    3. **Champ Libellé** (avec suggestions rapides discrètes uniquement lors de la frappe).
    4. **Bouton principal `Ajouter`** bien visible et toujours accessible.
  * Masquer par défaut les blocs secondaires (saisie naturelle, options avancées, date, tags, payeur, mode split) tout en conservant le pré-remplissage automatique (deep-link, `initialPrefill`, règles marchand).
- [x] **2. Barre d'Icônes Discrète & Dépliage à la Demande (`🎤`, `📷`, `✂️ Split`, `⚙️ Plus`) :**
  * Ajouter une barre compacte d'actions secondaires (boutons tactiles ≥ `40px` avec état actif clairement identifié) permettant de déplier chaque mode uniquement quand l'utilisateur en a besoin :
    * **`🎤` Dictée / Saisie naturelle :** déplie la barre de saisie vocale et langage naturel (`parseNaturalExpense`).
    * **`📷` Scanner un ticket :** déclenche directement `ReceiptScanButton` (OCR local).
    * **`✂️` Split :** bascule en mode dépense fractionnée multi-enveloppes.
    * **`⚙️` Plus :** déplie les options complémentaires (**Date** `QuickDateChips`, **Tags** `TagInput`, **Payé par…** en budget commun, et **Enregistrer en favori / template**).
  * Extraire si pertinent les sous-blocs dépliables dans des sous-composants dédiés afin de réduire la taille et améliorer la maintenabilité de `QuickAddExpenseSheet.tsx`.
  * Supporter intégralement les **modes clair et sombre** et traduire tous les libellés/infobulles en `FR` et `EN` dans `transactionsDomain.ts`.
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (mise à jour `quickAddVoice.test.tsx` & nouveaux tests dédiés) :**
    * Vérifier que l'ouverture par défaut n'affiche que Montant, chips d'enveloppes, Libellé, Valider et la barre d'icônes compacte (sans encombrement).
    * Vérifier le dépliage à la demande de chaque icône (`🎤`, `📷`, `✂️`, `⚙️`) et la non-régression complète de la saisie vocale, du split, des tags et de la soumission en modes clair et sombre.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 121 : Refonte Minimaliste de la Popin Revenu (`CreationFormModal.tsx`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Aligner la saisie d'un **Revenu** (`pillar === 'income'`) sur le niveau de simplicité et de rapidité de la saisie rapide : remplacer l'en-tête décoratif statique par des **chips de suggestions 1-tap** (*Salaire*, *Prime*, *Aides / CAF*, *Freelance*, *Remboursement*, *Loyer perçu*), recentrer la vue par défaut sur **Montant Hero + Nom + Toggle `🔄 Tous les mois` + Bouton `Ajouter`**, et replier les options secondaires (**Date**, **Fréquence / durée**, **Icône & couleur**, **Apporté par…**) dans un bloc compact `⚙️ Plus d'options`.

- [x] **1. Suggestions 1-Tap & Vue par Défaut Épurée (`CreationFormModal.tsx`) :**
  * Remplacer le trio de bulles décoratives en mode `income` (création) par une rangée scrollable de **chips 1-tap** (`💼 Salaire` récurrent, `🎁 Prime`, `🏛️ Aides / CAF` récurrent, `💻 Freelance`, `💸 Remboursement`, `🏠 Loyer perçu` récurrent) pré-remplissant nom, icône, couleur et récurrence.
  * Afficher directement **Montant Hero + pavé numérique**, **Nom du revenu** et une **pilule rapide `🔄 Tous les mois`** (toggle 1-tap de `isRecurring`).
  * Replier par défaut la **Date de versement**, la **Fréquence / durée limitée**, l'**Apparence (icône & couleur)** et le sélecteur **Apporté par…** (en budget commun) dans un bloc compact dépliable `⚙️ Plus d'options`.
- [x] **2. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/incomeFormMinimal.test.tsx`) :** vérifier la présence des chips 1-tap (ex. clic sur `Salaire` pré-remplit le nom et active `Tous les mois`), le masquage par défaut des options secondaires, leur dépliage via `Plus d'options`, et la soumission complète.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`.


---

## Étape 122 : Saisie Directe 1-Tap & Appui Long sur les Tuiles d'Enveloppes (`EnvelopesList.tsx` & `PastelEnvelopeCard.tsx`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Supprimer une étape de navigation au quotidien sur l'onglet **`Enveloppes`** : conserver le tap normal sur une tuile pour ouvrir le détail (`EnvelopeDetailPage`), mais permettre d'ouvrir directement la saisie d'une dépense pré-ciblée sur cette enveloppe (`AddExpenseSheet` / `QuickAddExpenseSheet`) en **1 seul geste**, via un **petit bouton `+` discret** dans le coin de la tuile (mode grille et mode liste) et/ou un **appui long** (`>= 450ms`) avec retour haptique.

- [x] **1. Bouton `+` Discret & Appui Long (`PastelEnvelopeCard.tsx`, `EnvelopesList.tsx`) :**
  * Ajouter une prop optionnelle `onQuickAddExpense?: (envelope: EnvelopeItem) => void` sur `PastelEnvelopeCard.tsx`, `EnvelopesList.tsx` et `EnvelopesTab.tsx`.
  * **Bouton `+` en coin de tuile :** afficher un petit bouton rond `+` discret (zone tactile confortable, `stopPropagation()` pour ne pas ouvrir le détail, `aria-label` traduit *« Ajouter une dépense dans {{name}} »*) en haut à droite de chaque tuile en mode **Grille** et à droite de chaque ligne en mode **Liste**.
  * **Appui long tactile (`>= 450ms`) :** déclencher `triggerHaptic('medium')` et `onQuickAddExpense(envelope)` sur maintien prolongé (annulé automatiquement en cas de scroll ou relâchement précoce, et empêchant le clic normal qui suit).
- [x] **2. Branchement dans `App.tsx` & i18n (`FR / EN`) :**
  * Connecter `onQuickAddExpense` dans `App.tsx` pour ouvrir directement `QuickAddExpenseSheet` (ou `AddExpenseSheet`) pré-sélectionné sur l'enveloppe choisie (`initialPrefill={{ envelopeId: envelope.id }}`).
  * Ajouter les clés `FR` et `EN` correspondantes dans `envelopes` (`fr.ts` / `en.ts`).
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/envelopeQuickAdd.test.tsx`) :** vérifier que le clic sur la tuile ouvre toujours le détail, que le clic sur le bouton `+` appelle `onQuickAddExpense` sans déclencher `onSelectEnvelope`, et que l'appui long déclenche `onQuickAddExpense`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 123 : Retour Haptique Généralisé & Sémantique sur Tous les Boutons *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Offrir un ressenti tactile cohérent et natif sur l'ensemble de l'application en généralisant `triggerHaptic` à **tous les boutons interactifs** (boutons d'ajout de dépense fixe/variable/revenu/enveloppe/épargne, FAB `+`, boutons d'enregistrement, de validation, d'annulation et de suppression), avec une intensité sémantique adaptée à chaque action.

- [x] **1. Retour Haptique Automatique dans les Composants UI de Base (`Button.tsx`, `QuickAddButton.tsx`, `BottomSheet.tsx`) :**
  * Enrichir le composant partagé **`Button.tsx`** d'une prop optionnelle `haptic?: HapticPattern | false` avec une valeur par défaut sémantique selon la variante (`primary` → `'light'` ou `'medium'`, `danger` → `'warning'`, `secondary` / `ghost` → `'light'`, désactivé si `disabled` ou `haptic={false}`), garantissant automatiquement un retour haptique sur tous les boutons d'enregistrement, d'annulation, de confirmation et de validation qui utilisent `Button`.
  * Ajouter `triggerHaptic('light')` sur le **FAB `+`** (`QuickAddButton.tsx`) — aussi bien à l'ouverture du menu d'actions qu'au clic sur chaque action (*Ajouter une dépense*, *Ajouter une enveloppe*, *Ajouter un revenu*, *Ajouter une dépense fixe*, *Ajouter un objectif*) — et sur le bouton de fermeture (`✕`) de **`BottomSheet.tsx`**.
- [x] **2. Couverture Complète des Actions de Création, Validation, Annulation & Suppression :**
  * Vérifier et compléter les boutons natifs (`<button>`) hors `Button.tsx` dans les tiroirs et écrans clés :
    * **Création & Saisie :** `QuickAddExpenseSheet.tsx` (bouton *Enregistrer*, toggles de barre d'icônes), `AddExpenseSheet.tsx` (bouton *Ajouter* / *Annuler*), `CreationFormModal.tsx` (*Ajouter* / *Enregistrer*, *Supprimer*, *Annuler*), `GoalFormSheet.tsx`, `GoalContributionSheet.tsx`, `GoalWithdrawalSheet.tsx`.
    * **Actions de liste & Modales :** `RevenuesTab` / `FixedChargesTab` / `EnvelopesTab` / `SavingsTab` (boutons d'ajout, filtres, modes de vue, annulation/confirmation de suppression).
  * Appliquer une **charte haptique homogène** :
    * `'light'` : ouverture de tiroir, changement d'onglet/filtre, annulation (`Annuler` / `Fermer`).
    * `'medium'` : déclenchement d'une action principale (ajout, pointage `✓`, appui long).
    * `'success'` : enregistrement / validation réussie d'un formulaire.
    * `'warning'` : action destructive (suppression, confirmation de réinitialisation).
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/hapticsButtons.test.tsx`) :** mocker `triggerHaptic` et vérifier qu'il est bien appelé avec le bon niveau sémantique sur `Button` (`primary`, `secondary`, `danger`, `haptic={false}`, `disabled`), `QuickAddButton` (FAB + actions du menu) et `BottomSheet` (fermeture).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 123 : Unification & Épuration de la Saisie de Dépense (`AddExpenseSheet` Unique & FAB Enveloppes 1-Tap) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Supprimer la redondance entre `QuickAddExpenseSheet.tsx` (~880 lignes) et `AddExpenseSheet.tsx` (~700 lignes) en les unifiant en **un seul tiroir de saisie ultra-rapide** (< 5 secondes) centré sur **Montant → Enveloppe → Libellé → Valider**, replier toutes les options *power-user* derrière un bloc discret `Plus d'options`, et supprimer le menu intermédiaire du FAB `+` sur l'onglet **Enveloppes** pour revenir à une action directe en 1 tap.

- [x] **1. Tiroir Unique & Vue par Défaut Ultra-Épurée (`frontend/src/features/transactions/AddExpenseSheet.tsx`) :**
  * Enrichir `AddExpenseSheet.tsx` pour absorber les capacités propres à `QuickAddExpenseSheet.tsx` tout en gardant un affichage initial minimaliste (Niveau 1) :
    1. **Montant Hero centré** + sous-titre dynamique `Restant dans [Enveloppe] : X €` (en rouge si dépassement) + pavé numérique tactile (`NumericKeypad`) ouvert par défaut.
    2. **Sélecteur d'enveloppe en pilules horizontales** (pré-sélectionné automatiquement selon `envelope` ou `initialPrefill`, sinon dernière enveloppe utilisée).
    3. **Champ Libellé** (avec suggestions rapides cliquables si pertinentes).
    4. *(En budget commun uniquement)* **Payé par…** pré-sélectionné sur l'utilisateur connecté, modifiable en 1 tap.
    5. **Bouton principal pleine largeur `Ajouter`** (ou `Enregistrer` + `Supprimer` en mode édition quand `initialTransaction` est fourni).
  * Supporter `initialPrefill` (deep-link, widget Android, tuile d'enveloppe, vue *Aujourd'hui*) et la détection de seuil d'anomalie (`anomalyThresholds`).
- [x] **2. Options Secondaires Repliées par Défaut (`Plus d'options ▾`) :**
  * Masquer par défaut toutes les fonctions avancées dans un bloc dépliable discret (fermé en création, ouvert automatiquement en édition si une option avancée est utilisée) :
    * **Date** (`Aujourd'hui` par défaut, modifiable via `QuickDateChips` ou calendrier),
    * **Type** (`Dépense` / `Remboursement`),
    * **Répartir (Split)** multi-enveloppes,
    * **Notes & Tags** (`TagInput`),
    * **Favoris / Templates rapides** (`quickTemplates`, enregistrement et suppression),
    * **Saisie assistée** : *Scanner un ticket (OCR)* (`ReceiptScanButton`) et *Dictée vocale / saisie naturelle* (`useSpeechRecognition`, `parseNaturalExpense`).
  * Extraire les sous-blocs avancés si besoin pour garder un composant lisible et maintenable.
  * Supporter intégralement les **modes clair et sombre** et la parité **i18n `FR` / `EN`** dans `transactionsDomain.ts`.
- [x] **3. Branchement Unique, Suppression de `QuickAddExpenseSheet` & FAB Enveloppes 1-Tap (`frontend/src/App.tsx`) :**
  * Rebrancher tous les points d'entrée (`App.tsx`, `EnvelopeDetailPage`, `BudgetTodayView`, `useQuickAddDeepLink`, bouton `+` / appui long sur les tuiles d'enveloppes) sur ce seul tiroir unifié `AddExpenseSheet`.
  * Supprimer `frontend/src/features/transactions/QuickAddExpenseSheet.tsx` et nettoyer les imports/états devenus inutiles dans `App.tsx` et `useAppModals.ts`.
  * Retirer `fabMenuActions` sur l'onglet **Enveloppes** dans `App.tsx` : le FAB `+` crée **directement une nouvelle enveloppe** en 1 tap (tandis que le `+` / appui long sur une tuile saisit directement une dépense).
- [x] **4. Tests, Accessibilité & Documentation :**
  * **Tests Frontend :** migrer/adapter les tests existants (`quickAddVoice.test.tsx`, `envelopeQuickAdd.test.tsx`, etc.) vers le tiroir unifié et vérifier :
    * l'affichage minimaliste par défaut (Montant, Enveloppe, Libellé, Valider) sans options avancées visibles,
    * le dépliage de `Plus d'options` (date, remboursement, split, notes, tags, OCR, voix, favoris),
    * le mode édition + suppression et le pré-remplissage (`initialPrefill`),
    * le FAB Enveloppes en 1 tap direct (sans menu intermédiaire).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 124 : Harmonisation Minimaliste & Découpage de `CreationFormModal` (Dépenses Fixes & Enveloppes) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Aligner les formulaires de création **Dépense fixe** (`fixed_charge`) et **Enveloppe variable** (`variable_envelope`) sur la même simplicité 1-tap que la popin Revenu (Étape 121), et découper `CreationFormModal.tsx` (> 1 160 lignes) en sous-composants clairs et maintenables.

- [x] **1. Alignement Minimaliste de « Dépense fixe » (`fixed_charge`) :**
  * Remplacer l'en-tête décoratif en création par une rangée scrollable de **chips 1-tap** (`🏠 Loyer`, `⚡ Électricité`, `📱 Mobile`, `🌐 Internet`, `🛡️ Assurance`, `🍿 Abonnement`) pré-remplissant nom, icône, couleur et récurrence.
  * Recentrer la vue par défaut (Niveau 1) sur : **Montant Hero + pavé numérique**, **Nom + pastille icône/couleur cliquable**, **pilule compacte `🔄 Tous les mois`** (remplaçant les 2 cartes séparées Date + Récurrence), et **Bouton `Ajouter`**.
  * Replier dans `▸ Plus d'options` (fermé par défaut en création, ouvert automatiquement en édition si option active) : **Date de prélèvement** (aujourd'hui par défaut), **Fréquence personnalisée & limite** (nombre d'occurrences / date de fin), **Détection d'abonnement + coût annualisé**, et **Payé par…** (en budget commun).
- [x] **2. Alignement Minimaliste de « Enveloppe variable » (`variable_envelope`) :**
  * Ajouter une rangée scrollable de **chips 1-tap** (`🛒 Courses`, `🍽️ Sorties`, `🚗 Transports`, `🎉 Loisirs`, `🩺 Santé`, `🛍️ Shopping`) en création.
  * Recentrer la vue par défaut (Niveau 1) sur : **Montant Hero (plafond mensuel) + pavé numérique**, **Nom + pastille icône/couleur cliquable**, et **Bouton `Ajouter`**.
  * Replier le **Report de solde (Rollover)** (`positive_only` / `both`) et les options secondaires dans `▸ Plus d'options` (fermé par défaut en création, ouvert automatiquement en édition si rollover actif).
- [x] **3. Découpage Modulaire (`frontend/src/features/budget/`) :**
  * Extraire 3 sous-composants dédiés pour alléger durablement `CreationFormModal.tsx` :
    * `QuickPresetChips.tsx` : barre horizontale de suggestions 1-tap partagée entre Revenus, Dépenses fixes et Enveloppes.
    * `RecurrenceAdvancedFields.tsx` : fréquence, limite d'occurrences/date de fin et flag abonnement.
    * `EnvelopeRolloverFields.tsx` : configuration du report de solde (Rollover).
  * Supporter intégralement les **modes clair et sombre** et la parité **i18n `FR` / `EN`**.
- [x] **4. Tests, Accessibilité & Documentation :**
  * **Tests Frontend :** étendre/créer les tests (`creationFormMinimal.test.tsx`) vérifiant les chips 1-tap sur Dépenses fixes et Enveloppes, le masquage par défaut des options avancées, leur ouverture automatique en édition si option active, et la soumission complète.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 125 : Nettoyage des Paramètres & Aplatissement des Tiroirs Imbriqués *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Éliminer les doublons dans les réglages (`budgetStartDay`, exports) et supprimer les cascades de modales imbriquées (jusqu'à 3 couches superposées sur mobile) afin que l'utilisateur n'ait jamais plus d'un seul tiroir actif à l'écran et retrouve chaque réglage à un emplacement unique et évident.

- [x] **1. Source de Vérité Unique pour `budgetStartDay` (`ProfileSheet.tsx`, `BudgetSettingsSheet.tsx`) :**
  * Conserver le réglage du jour de début de cycle (`budgetStartDay`) **uniquement dans `BudgetSettingsSheet.tsx`** (spécifique à chaque espace budgétaire : perso, couple, etc.).
  * Retirer le sélecteur redondant de `ProfileSheet.tsx` (ou le remplacer par une mention discrète renvoyant vers les réglages de l'espace budgétaire actif).
- [x] **2. Point d'Entrée Unique pour les Imports / Exports (`BudgetToolsSheet.tsx`, `BudgetSettingsSheet.tsx`) :**
  * **Onglet *Budget → Outils* (`BudgetToolsSheet`) :** recentrer uniquement sur les outils de pilotage et d'analyse du cycle (*Simulateur What-If*, *Comparateur de mois*, *Clôture de mois*, *Bilan hebdo / Wrapped*).
  * **Paramètres du budget (`BudgetSettingsSheet` → onglet *Données*) :** centraliser toutes les actions fichiers (*Exports CSV / PDF / JSON*, *Import CSV*, *Import / Restauration JSON*) à un seul endroit.
- [x] **3. Aplatissement des Modales Imbriquées (`BudgetSwitcher.tsx`, `BudgetSettingsSheet.tsx`) :**
  * Fermer automatiquement `BudgetSwitcherOverlay` dès l'ouverture de `BudgetSettingsSheet` ou de `ShareBudgetModal`.
  * Remplacer les 4 sous-tiroirs empilés dans `BudgetSettingsSheet` (`JsonImportSheet`, `BudgetTemplatesSheet`, `PayeeRulesSheet`, `ApplePayShortcutGuideSheet`) par une **navigation interne par vue avec bouton `← Retour`** (`subView: 'root' | 'jsonImport' | 'templates' | 'payeeRules' | 'applePay'`), garantissant un seul `BottomSheet` monté à la fois.
  * Dans `ShareBudgetModal`, afficher le **QR Code** en vue interne (`← Retour`) au lieu d'ouvrir `QrCodeModal` en 3e couche par-dessus.
  * Supporter intégralement les **modes clair et sombre** et la parité **i18n `FR` / `EN`**.
- [x] **4. Tests, Accessibilité & Documentation :**
  * **Tests Frontend :** adapter les tests (`budgetSettings`, `budgetToolsSheet`, `profileSheet`, `budgetSwitcher`) pour vérifier :
    * l'absence de `budgetStartDay` dans `ProfileSheet` et sa présence dans `BudgetSettingsSheet`,
    * l'absence de doublon d'exports dans `BudgetToolsSheet`,
    * la navigation interne `← Retour` dans `BudgetSettingsSheet` et `ShareBudgetModal` (zéro tiroir imbriqué).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 126 : Épuration de la Barre de Contrôles de l'Onglet « Enveloppes » (`EnvelopesList.tsx`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Garder l'onglet **Enveloppes** visuellement calme et aéré par défaut en évitant d'afficher en permanence la barre de 4 chips de tri (`Ordre | Restant | % utilisé | Budget`) lorsqu'il y a peu d'enveloppes, tout en conservant un accès immédiat au tri et à la bascule `Grille | Liste` dès que nécessaire.

- [x] **1. Affichage Conditionnel & Compact du Tri (`frontend/src/features/budget/EnvelopesList.tsx`) :**
  * Masquer automatiquement la barre de chips de tri lorsque le nombre d'enveloppes variables est `< 4` (et réinitialiser/ignorer le tri secondaire si inutile).
  * À partir de `4` enveloppes, remplacer la rangée permanente de 4 chips par un **bouton discret `Trier`** (icône `ArrowUpDown` + libellé du tri actif si différent de `Ordre`) dans l'en-tête *Les enveloppes*, dépliant les chips de tri uniquement à la demande (ou les affichant tant qu'un tri personnalisé est actif).
  * Conserver le switch compact `Grille | Liste` dans l'en-tête (affiché dès qu'il y a au moins `2` enveloppes) avec persistance `localStorage`.
- [x] **2. Tests, Accessibilité & Documentation :**
  * **Tests Frontend (`frontend/src/__tests__/envelopesViewMode.test.tsx`) :**
    * Vérifier que la barre de tri est masquée avec `< 4` enveloppes.
    * Vérifier que le bouton `Trier` apparaît dès `4` enveloppes, déplie les options (`Ordre`, `Restant`, `% utilisé`, `Budget`) au clic et indique le tri actif.
    * Vérifier la non-régression de la bascule `Grille | Liste` et du mode sombre / i18n (`FR` / `EN`).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 127 : Allègement du Haut d'Écran (`TopHeader`) & Bandeau Contextuel Unique Priorisé *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre le haut de chaque écran mobile plus respirant et garantir que la carte principale (jauge, donut ou cockpit) reste immédiatement visible au-dessus de la ligne de flottaison, en limitant les icônes permanentes du `TopHeader` et en empêchant l'empilement simultané de plusieurs bandeaux système.

- [x] **1. Allègement de `TopHeader` & Déplacement du Mode Discret (`TopHeader.tsx`, `ProfileSheet.tsx`, `App.tsx`) :**
  * Masquer le bouton rond `👁️ Mode privé` dans `TopHeader` lorsqu'il est **inactif** (ne l'afficher dans le header que lorsque `isPrivacyMode === true` comme repère visuel + désactivation en 1 tap), afin de libérer de l'espace pour le prénom et le nom du budget sur mobile (`360–390 px`).
  * Ajouter un **interrupteur rapide « Mode discret (masquer les montants) »** en haut de l'onglet Profil dans `ProfileSheet.tsx` pour activer/désactiver le mode privé à tout moment.
- [x] **2. Arbitre de Bandeau Contextuel Unique (`App.tsx`) :**
  * Remplacer l'empilement libre de `OfflineBanner`, `PwaInstallBanner`, `periodClosedBanner` et `GettingStartedMiniBar` par une logique de **bandeau unique priorisé** (1 seul bandeau système affiché à la fois) :
    1. **Priorité 1 :** `OfflineBanner` (hors-ligne),
    2. **Priorité 2 :** `periodClosedBanner` (mois clôturé en lecture seule + bouton `Rouvrir`),
    3. **Priorité 3 :** `GettingStartedMiniBar` (premiers pas actifs hors onglet Budget),
    4. **Priorité 4 :** `PwaInstallBanner` (installation PWA).
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend :** vérifier le masquage du bouton Mode discret inactif dans `TopHeader`, son affichage actif en 1 tap, le toggle dans `ProfileSheet`, et le respect strict de l'ordre de priorité du bandeau unique (jamais plus d'un bandeau système affiché simultanément).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 128 : Allègement du Haut d'Écran de l'Onglet « Budget » & Compaction de `PillarInfoPopover` *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Réduire l'empilement vertical avant le premier chiffre utile sur mobile (jusqu'à 5 étages de contrôles aujourd'hui sur l'onglet Budget) en déplaçant les réglages occasionnels d'affichage dans `BudgetToolsSheet` et en compactant `PillarInfoPopover`, afin de faire remonter le contenu principal d'environ `100–120 px`.

- [x] **1. Intégration de `ViewModePillBar` dans `BudgetToolsSheet` (`BudgetTab.tsx`, `BudgetToolsSheet.tsx`) :**
  * Retirer la barre permanente `ViewModePillBar` (`Essentiel | Détaillé` + `Outils` + `Personnaliser`) sous les sous-vues dans `BudgetTab.tsx`.
  * Placer un **bouton compact unique** (`Outils`, icône `SlidersHorizontal` ou `Wrench`, `min-h-10 min-w-10`) directement à droite de la barre de sous-vues (`Aujourd'hui | Synthèse | Calendrier | Patrimoine`).
  * Ajouter une section **« Affichage »** en haut de `BudgetToolsSheet.tsx` regroupant :
    * le sélecteur **Essentiel / Détaillé** (switch 2 options),
    * l'action **« Personnaliser le tableau de bord »** ouvrant `BudgetDashboardConfigSheet` (avec pastille d'état si layout personnalisé).
- [x] **2. Compaction & Mode Sombre de `PillarInfoPopover` (`MobileShell.tsx`, `PillarInfoPopover.tsx`) :**
  * Masquer la ligne dédiée `PillarInfoPopover` sur l'onglet **Budget** (où la barre de sous-vues joue déjà le rôle de titre de vue).
  * Sur les 4 autres onglets (`Revenus`, `Dépenses`, `Enveloppes`, `Épargne`), réduire l'encombrement vertical de `PillarInfoPopover` tout en conservant une cible tactile confortable (`min-h-11` sur le bouton `ⓘ`).
  * Corriger la prise en charge du **mode sombre** dans `PillarInfoPopover.tsx` (`dark:text-slate-100`, `dark:bg-slate-800`, `dark:border-slate-700`, etc.) et vérifier la parité **i18n `FR` / `EN`**.
- [x] **3. Tests, Accessibilité & Documentation :**
  * **Tests Frontend :** adapter/ajouter les tests (`viewModeSwitch.test.tsx`, `budgetToolsSheet.test.tsx`, `ui-layout.test.tsx`) pour vérifier :
    * l'absence de `ViewModePillBar` en ligne dédiée sur `BudgetTab` et l'accès au switch `Essentiel | Détaillé` + `Personnaliser` depuis `BudgetToolsSheet`,
    * le masquage de `PillarInfoPopover` sur l'onglet `Budget` et sa présence sur les autres onglets,
    * la non-régression du mode sombre et des cibles tactiles.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 129 : Clarification de l'Icône de Changement d'Espace dans `TopHeader` *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Lever l'ambiguïté visuelle du bouton de changement d'espace budgétaire dans `TopHeader.tsx` (icône `CreditCard` identique à l'onglet « Dépenses » dans `BottomNav.tsx`) tout en conservant la mise en page épurée à icône ronde à droite.

- [x] **1. Remplacement de l'icône `CreditCard` par `Layers` (`frontend/src/components/layout/TopHeader.tsx`) :**
  * Conserver la mise en page d'origine (bloc Profil à gauche + bouton rond dédié à droite pour `onBudgetSwitcherClick`).
  * Remplacer l'icône `CreditCard` par **`Layers`** (évoquant les espaces budgétaires empilés du `BudgetSwitcherOverlay`) afin de la distinguer clairement de l'onglet « Dépenses ».
- [x] **2. Tests & Validation :**
  * **Tests Frontend (`ui-layout.test.tsx`, `headerAndBannerSimplification.test.tsx`) :** vérifier la présence de l'icône `Layers` sur le bouton `Changer d'espace budget` et la non-régression complète du `TopHeader`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression).


---

## Étape 130 : Sélecteur Rapide de Mois & d'Année dans `PeriodSelector` *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Permettre à l'utilisateur de sauter directement vers n'importe quel mois ou année en 2 taps (et de revenir au mois actuel en 1 tap) sans avoir à cliquer plusieurs fois sur `<` / `>`.

- [x] **1. Tiroir Sélecteur de Période (`PeriodSelector.tsx`, `MobileShell.tsx`, `App.tsx`) :**
  * Rendre le libellé du mois actif dans `PeriodSelector.tsx` cliquable (avec chevron discret `⌄`, cible tactile `min-h-11`) lorsque `onSelectPeriod` est fourni.
  * Ouvrir un `BottomSheet` **« Choisir une période »** contenant un sélecteur d'année (`< Année >`), une **grille 3×4 des 12 mois** (mois actif mis en valeur en violet `#7C3AED`, repère discret sur le mois courant), et un bouton rapide **« Revenir au mois actuel »** dès que la période affichée diffère du mois courant.
  * Connecter `periodYear`, `periodMonth` et `onSelectPeriod` entre `App.tsx`, `MobileShell.tsx` et `PeriodSelector.tsx`.
  * Assurer la prise en charge complète du **mode sombre** et de la parité **i18n `FR` / `EN`**.
- [x] **2. Tests & Validation :**
  * **Tests Frontend :** vérifier l'ouverture du tiroir au tap sur le mois, le changement d'année, la sélection d'un mois et le bouton « Revenir au mois actuel ».
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression).


---

## Étape 131 : Refonte UI/UX du Tiroir « Paramètres de l'espace » (`BudgetSettingsSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Clarifier la hiérarchie visuelle et réduire la charge cognitive de la popin `BudgetSettingsSheet.tsx` en regroupant les réglages par contexte (`Général`, `Membres`, `Données`), en ajoutant un bandeau d'identité + des raccourcis de cycle, et en isolant les actions destructives.

- [x] **1. En-tête d'Identité & Formulaire « Général » Épuré (`BudgetSettingsSheet.tsx`) :**
  * Ajouter un **bandeau récapitulatif d'identité** en tête de popin en mode édition : nom de l'espace, badge `Personnel` ou `Partagé · X membres`, et cycle actif (ex. *« Cycle du 25 au 24 »*).
  * Enrichir le champ **Jour de début de cycle (`budgetStartDay`)** avec **4 chips rapides** (`1er`, `25`, `27`, `28`) et une phrase d'aperçu dynamique (*« Votre mois budgétaire ira du X au Y »*).
  * Ne rendre le bouton **« Enregistrer »** actif (ou accentué) que lorsque `name` ou `budgetStartDay` a réellement été modifié (`isDirty`).
  * Remplacer l'icône `Layers` de *Scénarios de budget* par **`LayoutTemplate`** (ou `Copy`) afin de la distinguer de l'icône du sélecteur d'espaces dans `TopHeader`.
  * Retirer le bouton **« Créer un nouvel espace »** de l'onglet `Général` (sa place étant dans `BudgetSwitcherOverlay`) et isoler **« Supprimer cet espace »** dans une section dédiée **« Zone de danger »** en bas de l'onglet.
- [x] **2. Réorganisation des Onglets « Membres » & « Données » (`BudgetSettingsSheet.tsx`, `ExportActionsCard.tsx`) :**
  * Afficher le compteur de membres sur l'onglet (**`Membres (N)`** ou `Partage`).
  * Déplacer le **Calculateur 50/50 & Prorata** depuis *Général* vers l'onglet **`Membres`** (juste sous `MembersList`, pour les espaces partagés).
  * Dans l'onglet **`Données`**, structurer visuellement en 2 blocs clairs : **Rapports & Exports** (PDF du mois, CSV Excel) et **Sauvegarde & Restauration** (Exporter JSON, Restaurer JSON).
  * Assurer la prise en charge complète du **mode sombre** et de la parité **i18n `FR` / `EN`**.
- [x] **3. Tests & Validation :**
  * **Tests Frontend :** vérifier le bandeau d'identité, les chips rapides de début de cycle, l'état `isDirty` du bouton Enregistrer, le déplacement du calculateur dans `Membres` et la séparation de la Zone de danger.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 132 : Refonte UI/UX du Tiroir « Profil » en Onglets (`ProfileSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Réduire la longueur de scroll et la charge cognitive de `ProfileSheet.tsx` (~780 lignes) en appliquant la même architecture en onglets que `BudgetSettingsSheet` (Étape 131), avec un bandeau d'identité synthétique en tête et 3 onglets contextuels (`Profil`, `Préférences`, `Sécurité`).

- [x] **1. En-tête d'Identité & Navigation par 3 Onglets (`ProfileSheet.tsx`) :**
  * Ajouter un **bandeau récapitulatif d'identité** en tête de popin (avatar emoji, prénom, adresse e-mail et version de l'application).
  * Mettre en place une barre de **3 onglets** (`role="tablist"`) cohérente avec `BudgetSettingsSheet` : **`Profil`**, **`Préférences`** et **`Sécurité`** (réinitialisée sur `Profil` à la réouverture).
- [x] **2. Répartition des Sections par Onglet (`ProfileSheet.tsx`) :**
  * **Onglet `Profil` :** édition du prénom et de l'avatar emoji (avec bouton `Enregistrer` conditionné à l'état `isDirty`), interrupteur rapide **Mode discret (masquer les montants)** et bouton **Se déconnecter**.
  * **Onglet `Préférences` :** choix du **Thème** (clair / sombre), de la **Langue** (`FR` / `EN`), de l'**Onglet par défaut**, du **Jour de début de cycle** par défaut, ainsi que la section **Rappels & Notifications** (`NotificationsSettingsSection` + rappels locaux).
  * **Onglet `Sécurité` :** **Biométrie (Face ID / Empreinte)**, **Clé de récupération** (régénération, copie, téléchargement `.txt`), **Modification du mot de passe** et **Zone de danger** (`ProfileDangerZone` — suppression définitive du compte) isolée en bas d'onglet.
  * Assurer la prise en charge complète du **mode sombre** et de la parité **i18n `FR` / `EN`**.
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`auth-budget.test.tsx`, `webauthn.test.tsx`, `reminders.test.tsx`, `NotificationsSettingsSection.test.tsx`, `accountDeletion.test.tsx`, `headerAndBannerSimplification.test.tsx`) :** adapter/ajouter les tests pour la navigation entre les 3 onglets (`Profil`, `Préférences`, `Sécurité`), le bandeau d'identité, l'état `isDirty` et l'absence de régression sur chaque action.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 133 : Micro-Interactions & « Delight » sur la Méthode Base Zéro *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Rendre les évolutions budgétaires immédiatement perceptibles et valoriser les moments clés de la méthode Base Zéro (atteinte de `0 €` à répartir, objectif d'épargne complété) via des micro-animations fluides, discrètes et respectueuses de `prefers-reduced-motion`.

- [x] **1. Animation Douce des Montants Clés (`AnimatedAmount.tsx`) :**
  * Créer un composant léger `AnimatedAmount` (interpolation `requestAnimationFrame` ~250–350 ms avec easing `ease-out`, respectant `tabular-nums`, le mode discret/confidentialité et `prefers-reduced-motion: reduce`).
  * L'appliquer aux indicateurs principaux : **Reste à dépenser** (`RingGauge` des Dépenses fixes), **Reste dans les enveloppes** (`RingGauge` des Enveloppes), **Reste à attribuer** (`ZeroBasedBanner`) et montant principal du cockpit `Aujourd'hui`, afin que chaque pointage `✓` ou ajout de dépense produise une transition fluide.
- [x] **2. Célébration Subtile Base Zéro (`0 €`) & Objectif d'Épargne Atteint :**
  * Déclencher une **micro-célébration discrète** (animation CSS légère + retour haptique `success` + badge de réussite éphémère) lorsque `remainingToAllocate` passe d'une valeur non nulle à **`0 €`** sur la période active.
  * Déclencher une **micro-célébration équivalente** sur `SavingsGoalCard` / `GoalDetailSheet` lorsqu'un versement fait atteindre ou dépasser `100 %` d'un objectif d'épargne (`currentAmount >= targetAmount`).
  * Garantir l'absence d'animation parasite au chargement initial (déclenchement uniquement sur transition réelle d'état) et désactivation automatique si `prefers-reduced-motion: reduce` est actif.
- [x] **3. Tests & Validation :**
  * **Tests Frontend :** tester `AnimatedAmount` (formatage, transition de valeur, respect de `prefers-reduced-motion` et du mode discret) ainsi que le déclenchement non intrusif des célébrations sur transition vers `0 €` et objectif atteint (`100 %`).
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 134 : Accessibilité (A11y) & Lisibilité en Mobilité *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Améliorer le confort de lecture en extérieur, la précision tactile au pouce et la conformité accessibilité sur les composants de navigation permanents (`BottomNav`, `TopHeader`, `index.css`).

- [x] **1. Contraste de la Navigation Inférieure (`BottomNav.tsx`) :**
  * Remplacer `text-slate-400` par **`text-slate-500 dark:text-slate-400`** sur les onglets inactifs de `BottomNav.tsx` pour améliorer le ratio de contraste sur fond blanc (notamment en plein soleil) tout en conservant une hiérarchie nette avec l'onglet actif violet (`#7C3AED`).
- [x] **2. Cibles Tactiles 44×44 px (`TopHeader.tsx`) :**
  * Aligner tous les boutons ronds d'action de `TopHeader.tsx` (Recherche, Mode discret actif, Activité, Changer d'espace) sur **`h-11 w-11`** (`44×44 px`, standard Apple HIG / Material Design) dès le breakpoint mobile pour éviter les faux taps.
- [x] **3. Préférence Système de Mouvement (`index.css`) :**
  * Vérifier et compléter le bloc `@media (prefers-reduced-motion: reduce)` dans `frontend/src/index.css` pour garantir la désactivation propre des animations (`BottomSheet`, transitions d'onglets, célébrations) chez les utilisateurs sensibles aux mouvements.
- [x] **4. Tests & Validation :**
  * **Tests Frontend (`ui-layout.test.tsx`, `headerAndBannerSimplification.test.tsx`) :** vérifier la classe `text-slate-500` sur les onglets inactifs de `BottomNav` et les cibles `h-11 w-11` sur les boutons de `TopHeader`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 135 : Nettoyage & Centralisation i18n (`FR` / `EN`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Éliminer les derniers libellés codés en dur en français et centraliser les traductions inline (`isEn ? ... : ...`) dans les fichiers de locales (`frontend/src/locales/domains/`) afin de garantir une parité `FR` / `EN` complète et maintenable.

- [x] **1. Traduction des Libellés Encore en Dur en Français :**
  * Migrer les chaînes et `aria-label` français prioritaires vers `useTranslation(...)` et les fichiers `frontend/src/locales/` (`ZeroBasedBanner.tsx`, `NumericKeypad.tsx`, `QuickDateChips.tsx`).
- [x] **2. Centralisation des Ternaires `isEn ? ... : ...` :**
  * Remplacer les traductions inline (`const isEn = language === 'en'`) par des clés i18n dédiées dans `PeriodSelector.tsx` (et `ProfileSheet.tsx`).
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`i18n.test.tsx` + suites existantes) :** vérifier la parité stricte des clés `FR` / `EN` et l'absence de régression sur tous les écrans.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 136 : Réduction de la Densité Cognitive & Slot Unique de Bandeaux sur l'Onglet « Budget » *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Alléger la charge cognitive sur l'onglet **Budget** (`BudgetTab.tsx` / `MonthlyInsights.tsx`) en garantissant qu'un seul bandeau contextuel prioritaire s'affiche à la fois au-dessus de la ligne de flottaison et en appliquant la « règle des 3 secondes » en mode `Essentiel`.

- [x] **1. Slot Unique de Bandeau Prioritaire (`progressiveDisclosure.ts`, `BudgetTab.tsx`, `MonthlyInsights.tsx`) :**
  * Créer un résolveur pur `selectTopBudgetBanner(...)` dans `frontend/src/utils/progressiveDisclosure.ts` arbitrant un **seul bandeau contextuel actif à la fois** en haut de `Budget → Synthèse`, selon un ordre de priorité strict :
    1. **Période clôturée** (`isPeriodClosed`),
    2. **Checklist de démarrage** (`GettingStartedCard`, tant qu'elle n'est pas terminée ni fermée),
    3. **Alerte d'anomalie non ignorée** (`AnomalousExpensesCard`),
    4. **Nudge contextuel** (`ContextualNudgeBanner` : clôture de mois, preset pilotage, modèles rapides).
  * Brancher ce résolveur entre `BudgetTab.tsx` et `MonthlyInsights.tsx` pour empêcher tout empilement simultané de bandeaux (« effet mille-feuille »), tout en révélant naturellement le bandeau suivant lorsque le précédent est fermé ou résolu.
- [x] **2. Règle des 3 Secondes & Suppression des Redondances en Mode `Essentiel` (`MonthlyInsights.tsx`, `dashboardWidgets.ts`) :**
  * En mode `Essentiel` (layout non personnalisé), masquer `BudgetKpiStrip` afin d'éviter la redondance immédiate avec `CashFlowSummaryCard` et `DailyBudgetCard`, et remonter l'information clé au-dessus de la ligne de flottaison.
  * Alléger le rendu de la section essentielle en mode `Essentiel` (sans chrome de section pliable superflu) et conserver un point d'entrée discret vers `BudgetToolsSheet` / le mode `Détaillé`.
  * En mode `Détaillé`, conserver `BudgetKpiStrip` et les 4 sections pliables en veillant à ce que les sections secondaires (`Tendances & Habitudes`, `Outils & Actions`) restent repliées par défaut à la première visite.
  * Vérifier la cohérence des sous-vues visibles dans `BudgetTab.tsx` (`Aujourd'hui` + `Synthèse` uniquement en mode `Essentiel` par défaut) et l'absence de bandeau parasite au-dessus du montant principal dans `BudgetTodayView`.
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`progressiveDisclosure.test.tsx`, `budgetCollapsibleSections.test.tsx`, `analytics.test.tsx`) :** vérifier l'arbitrage du slot unique (un seul bandeau rendu quand plusieurs conditions sont vraies simultanément, passage au suivant après fermeture) et la suppression de la redondance `BudgetKpiStrip` en mode `Essentiel`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 137 : « Native Feel » Mobile, Sticky Footer & Vues Plein Écran (`BottomSheet` & `PeriodSelector`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Améliorer le confort au pouce et le ressenti natif mobile sur les tiroirs (`BottomSheet.tsx`) et la navigation de période (`PeriodSelector.tsx`) en sécurisant la validation face au clavier virtuel, en offrant un gabarit plein écran aux vues analytiques denses et en ajoutant le swipe horizontal sur le sélecteur de mois.

- [x] **1. En-tête Fixe, Pied de Tiroir Collant (`footer`) & Support `visualViewport` (`BottomSheet.tsx`) :**
  * Restructurer `BottomSheet.tsx` en 3 zones (`flex max-h-[90dvh] flex-col`) : en-tête fixe (poignée de swipe + titre + `✕`), corps scrollable (`flex-1 overflow-y-auto overscroll-contain`) et prop optionnelle `footer?: ReactNode` collée en bas (`shrink-0 border-t pb-[calc(1rem+env(safe-area-inset-bottom))]` avec prise en charge claire/sombre).
  * Écouter `window.visualViewport` lorsque le tiroir est ouvert afin d'ajuster dynamiquement la hauteur maximale quand le clavier virtuel mobile apparaît et garder le `footer` visible.
  * Migrer les actions principales dans `footer` sur les formulaires longs prioritaires (`CreationFormModal.tsx`, `GoalFormSheet.tsx`, `BudgetDashboardConfigSheet.tsx`).
- [x] **2. Variante Plein Écran `size="full"` pour les Vues Analytiques Denses (`BottomSheet.tsx`) :**
  * Ajouter une prop `size?: 'default' | 'full'` à `BottomSheet.tsx` (`'full'` : `h-[94dvh] max-h-[94dvh]` avec en-tête fixe et fermeture par swipe conservée).
  * Activer `size="full"` sur `WhatIfSimulatorSheet.tsx`, `MonthComparatorSheet.tsx` et `BudgetDashboardConfigSheet.tsx` afin de distinguer clairement les saisies courtes (`default`) des vues d'exploration/comparaison (`full`).
- [x] **3. Swipe Horizontal sur le Sélecteur de Période (`PeriodSelector.tsx`) :**
  * Ajouter la détection d'un geste de swipe horizontal (seuil tactile franc, verrouillage d'axe pour ne pas gêner le scroll vertical) sur la carte `PeriodSelector.tsx` pour naviguer au mois suivant/précédent avec retour haptique léger, en complément des flèches `<` / `>` et du sélecteur rapide.
- [x] **4. Tests & Validation :**
  * **Tests Frontend (`ui-layout.test.tsx`, `nativeFeelUx.test.tsx`, `swipeGestures.test.tsx`) :** vérifier le rendu du `footer` collant, la variante `size="full"` sur `BottomSheet` et le swipe gauche/droite sur `PeriodSelector`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 138 : Refonte UI/UX du Tiroir « Objectif d'Épargne » (`GoalFormSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Aligner `GoalFormSheet.tsx` sur les nouveaux standards de saisie rapide d'Eparnio (divulgation progressive, chips de projets 1-tap, pied de tiroir collant et mode sombre complet).

- [x] **1. Épuration, Chips Rapides & Divulgation Progressive (`GoalFormSheet.tsx`) :**
  * Supprimer le trio d'icônes décoratif en tête pour réduire la hauteur initiale et remonter `AmountHeroField` + `NumericKeypad` + `Nom`.
  * Ajouter 5 chips rapides de projets en création (`🛡️ Précaution`, `✈️ Vacances`, `🏠 Apport`, `🚗 Voiture`, `🎁 Cadeaux`) pré-remplissant nom, emoji et couleur en 1 tap (`FR` / `EN`).
  * Regrouper les champs secondaires (*Déjà épargné*, *Échéance* + mensualité conseillée, *Compte patrimoine lié*, *Icône*, *Couleur*) dans une section pliable **`Options & personnalisation`** repliée par défaut en création et dépliée automatiquement en édition.
- [x] **2. Sticky Footer & Mode Sombre (`GoalFormSheet.tsx`) :**
  * Migrer les boutons principaux (`Ajouter` / `Enregistrer` et `Supprimer`) dans la prop `footer` collante de `BottomSheet` (liée via `form={formId}`).
  * Corriger les classes manquantes en mode sombre sur la date d'échéance, les badges d'icônes et le bandeau d'erreur.
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`savings.test.tsx`) :** vérifier le repli par défaut des options en création, le dépliage, le calcul en direct et la soumission depuis le footer collant.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`, `ARCHITECTURE.md` et `USER_GUIDE.md`.


---

## Étape 139 : Harmonisation du Design System & Raffinement du Mode Sombre (`PastelEnvelopeCard` & Tokens) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Apaiser le rendu du mode sombre sur les tuiles pastel d'enveloppes (`PastelEnvelopeCard.tsx`) et formaliser les tokens de hiérarchie typographique dans `index.css`.

- [x] **1. Palette Nocturne Apaisée sur les Tuiles Pastel (`PastelEnvelopeCard.tsx`) :**
  * Enrichir `PastelTheme` et `PASTEL_THEME_MAP` avec `darkBackground` et `darkBorder` (teintes profondes menthe, glacier, rose, vanille, lavande) injectées via variables CSS (`--eparnio-pastel-bg`, `--eparnio-pastel-dark-bg`, `--eparnio-pastel-dark-border`).
  * Compléter l'ensemble des classes `dark:` sur les textes, montants, badges (`Dépassée`, `Presque vide`, report), cercle d'emoji et bouton `+` rapide.
- [x] **2. Tokens de Surface & Hiérarchie Typographique (`index.css`) :**
  * Ajouter la classe utilitaire `.eparnio-section-title` pour unifier les titres de section.
- [x] **3. Tests & Validation :**
  * **Validation finale :** Exécuter `npm run typecheck`, les tests (`envelopes-transactions.test.tsx`, `uiUxPolish.test.tsx`) et `npm run build` (0 erreur, 0 régression), puis mettre à jour `ROADMAP.md`.


---

## Étape 140 : Refactoring d'Architecture Frontend — Découpage de `App.tsx` & des Écrans Volumineux *(100 % Frontend — Maintenabilité & Performance)*

> **Objectif :** Réduire la complexité structurelle du frontend sans aucune régression fonctionnelle ni visuelle, en déchargeant `App.tsx` (1 605 lignes) de l'orchestration des ~25 tiroirs/modales et en découpant les 5 composants les plus volumineux (> 800 lignes) en sous-composants métier cohésifs et plus faciles à tester.

- [x] **1. Extraction de l'Orchestration des Modales hors de `App.tsx` (`frontend/src/features/app/`) :**
  * Créer un dossier `frontend/src/features/app/` et extraire les tiroirs/modales lazy de `App.tsx` en hôtes dédiés par domaine fonctionnel :
    * **`TransactionModalsHost.tsx` :** `AddExpenseSheet`, `CreationFormModal`, `CoverOverspendSheet`, `CsvImportSheet`, `GlobalSearchModal`, `TagDetailModal`.
    * **`SavingsModalsHost.tsx` :** `GoalFormSheet`, `GoalContributionSheet`, `GoalWithdrawalSheet`.
    * **`WorkspaceModalsHost.tsx` :** `BudgetSwitcherOverlay`, `BudgetSettingsSheet`, `ProfileSheet`, `ActivityFeedSheet`, `WeeklyDigestSheet`, `MonthClosingWizard`, `BudgetTemplatesSheet`, `OnboardingWizard` et modales secondaires.
    * **`AppModalsHost.tsx` :** point d'entrée léger composant les 3 hôtes de domaine pour ramener `App.tsx` sous la barre des ~500 lignes et limiter les re-renders à la racine.
  * Conserver strictement les imports `lazy()` + `Suspense` et l'ensemble des raccourcis clavier, deep-links, toasts Undo et transitions existants.
- [x] **2. Découpage des Écrans & Tiroirs Volumineux (> 800 lignes) :**
  * **`MonthClosingWizard.tsx` (1 043 lignes → `features/budget/closing/`) :** isoler chaque étape du wizard (récapitulatif de clôture, ventilation/report des enveloppes, épargne & confirmation finale) dans des sous-composants dédiés.
  * **`AddExpenseSheet.tsx` (994 lignes → `features/transactions/add-expense/`) :** séparer la saisie express (voix/texte naturel + OCR ticket), le bloc montant/pavé numérique et le bloc métadonnées (enveloppe, fractionnement, tags, payeur).
  * **`GlobalSearchModal.tsx` (922 lignes → `features/budget/search/`) :** extraire la barre de filtres avancés et la liste/groupement des résultats de recherche.
  * **`ProfileSheet.tsx` (840 lignes → `features/auth/profile/`) :** extraire le contenu de chaque onglet (Compte & Sécurité/Passkeys, Préférences/i18n/Thème, Données/Export/Import) dans des panneaux dédiés.
  * **`CreationFormModal.tsx` (835 lignes → `features/budget/creation/`) :** séparer les sections réutilisables (montant hero + pavé, récurrence, sélecteur icône/couleur, options avancées).
- [x] **3. Tests de Non-Régression & Validation :**
  * Vérifier que l'ensemble de la suite de tests existante passe sans modification de comportement (`npm run typecheck`, `npm run test --prefix frontend`, `npm run build`).
  * Ajouter ou enrichir des tests unitaires ciblés sur les nouveaux hôtes/sous-composants clés si nécessaire.
  * Mettre à jour `ROADMAP.md` et `ARCHITECTURE.md` avec la nouvelle arborescence des composants.


---

## Étape 141 : Cohérence de la Jauge des Enveloppes avec Report (`Rollover`) & Badge de Report *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Corriger l'incohérence de calcul sur la jauge circulaire globale de l'onglet « Enveloppes » (`EnvelopesList.tsx`) lorsqu'un report (*rollover*) positif est présent, et rendre ce report visible de manière claire et discrète.

- [x] **1. Calcul exact du plafond de jauge (`EnvelopesList.tsx`) :**
  * Remplacer `summary.plannedEnvelopes` par `totalAvailable` (`summary.plannedEnvelopes + totalRollover`) dans la prop `max` transmise à `RingGauge` afin que l'arc de progression reflète fidèlement la part réellement consommée sur le budget disponible total (alloué + reporté).
  * Conserver le garde-fou `Math.max(totalAvailable, Math.abs(remainingInEnvelopes), 1)` pour gérer les cas sans budget alloué ou en dépassement.
- [x] **2. Micro-badge discret de report (`EnvelopesList.tsx` & i18n `FR` / `EN`) :**
  * Lorsque `totalRollover > 0`, afficher un micro-badge discret à côté ou sous le montant alloué (ex. `+ X € reportés` / `+ X € rolled over`) avec styles adaptés au mode clair et au mode sombre.
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`envelopes-transactions.test.tsx`) :** vérifier que la jauge `RingGauge` utilise bien `totalAvailable` comme `max` en présence d'un `rolloverAmount > 0` et que le micro-badge de report s'affiche uniquement lorsque `totalRollover > 0`.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis marquer l'étape comme terminée dans `ROADMAP.md`.


---

## Étape 142 : Saisie de Dépense Ultra-Linéaire & Raccourcis Compacts OCR / Voix (`AddExpenseSheet`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Réduire la charge cognitive du tiroir de saisie `AddExpenseSheet.tsx` pour garantir un parcours « 3 secondes » ultra-linéaire (**Montant → Enveloppe pré-sélectionnée ou 1 tap → Valider**), tout en rendant le scan de ticket (OCR) et la dictée vocale accessibles immédiatement sous forme de raccourcis compacts plutôt que de sections supplémentaires.

- [x] **1. Parcours 3 secondes ultra-linéaire (`AddExpenseSheet.tsx`) :**
  * Épurer le niveau 1 par défaut autour de l'enchaînement direct : **Montant Hero + pavé numérique** → **Enveloppe** (pré-sélectionnée ou choix 1 tap) → **Libellé** (optionnel / suggestions rapides) → **Valider** (pied de tiroir collant).
  * Conserver les options avancées (date, remboursement, fractionnement/split, favoris, notes, tags) dans la section pliable **`Plus d'options`** sans alourdir l'écran initial.
- [x] **2. Raccourcis compacts OCR & Dictée vocale à côté du champ Libellé (`AddExpenseSheet.tsx` & `add-expense/ExpressInputSection.tsx`) :**
  * Remplacer les blocs/sections dédiés par **2 boutons-icônes compacts** (`Camera` / OCR ticket et `Mic` / Dictée vocale, zone tactile ≥ 44×44 px avec `aria-label` `FR` / `EN`) intégrés directement à droite du champ **Libellé**.
  * Conserver le retour visuel actif (état d'écoute micro / analyse OCR en cours) et le pré-remplissage automatique du montant, du libellé et de l'enveloppe.
- [x] **3. Tests & Validation :**
  * **Tests Frontend (`expenseSheetsUx.test.tsx`, `quickAddMinimal.test.tsx`, `quickAddVoice.test.tsx`, `receiptScanner.test.tsx`) :** vérifier la présence des raccourcis compacts OCR et Dictée vocale à côté du champ libellé, le bon fonctionnement du pré-remplissage et la simplicité du flux par défaut.
  * **Validation finale :** Exécuter `npm run typecheck`, les tests et `npm run build` (0 erreur, 0 régression), puis marquer l'étape comme terminée dans `ROADMAP.md`.


---

## Étape 143 : Contraste Garanti des Couleurs Pastel Personnalisées (`PastelEnvelopeCard`) *(100 % Frontend — Zéro Recompilation Android)*

> **Objectif :** Garantir un contraste lisible (WCAG AA) en modes clair et sombre sur les tuiles d'enveloppes utilisant une couleur hexadécimale personnalisée hors `PASTEL_THEME_MAP`.

- [x] **1. Normalisation HSL des couleurs personnalisées (`PastelEnvelopeCard.tsx`) :**
  * Remplacer le repli par opacité brute (`${normalized}24` / `${normalized}26`) dans `resolvePastelTheme` par une conversion `hexToHsl` conservant la teinte (`H`) tout en normalisant la saturation et la luminosité :
    * `background` : `hsl(H, S, 90%)` (pastel clair lisible).
    * `darkBackground` : `hsl(H, S, 15%)` + `darkBorder` : `hsla(H, S, 60%, 0.25)` (teinte nocturne apaisée).
    * `ring` : `hsl(H, S, 45%)` (anneau toujours visible en clair comme en sombre).
- [x] **2. Tests & Validation :**
  * Exécuter `npm run typecheck`, les tests (`uiUxPolish.test.tsx`) et `npm run build` (0 erreur, 0 régression).


---

## Étape 144 : Audit & Durcissement Sécurité — Correctifs Critiques *(WebAuthn, Séparation JWT & Anti-SSRF Push)*

> **Objectif :** Corriger les vulnérabilités critiques identifiées lors de l'audit de sécurité applicatif côté backend (WebAuthn, séparation des jetons d'accès/rafraîchissement et validation des endpoints Web Push).

- [x] **1. Verrouillage de l'origine et du RPID WebAuthn (`backend/src/controllers/webauthn.controller.ts`) :**
  * Remplacer la lecture directe de `req.headers.origin` dans `resolveRpConfig` par une validation stricte contre la liste blanche serveur `env.CORS_ORIGIN`.
  * Rejeter explicitement (`403`) toute requête WebAuthn présentant une origine non autorisée.
- [x] **2. Séparation stricte Access Token / Refresh Token (`backend/src/middlewares/auth.middleware.ts`) :**
  * Ajouter la revendication `type: 'access'` dans `signAccessToken`.
  * Exiger `decoded.type === 'access'` dans `verifyAccessToken` afin d'empêcher l'utilisation d'un refresh token (30 jours) en tant que jeton d'accès Bearer (`401`).
- [x] **3. Protection anti-SSRF sur les abonnements Web Push (`backend/src/controllers/notification.controller.ts`) :**
  * Ajouter `isAllowedPushEndpoint` dans `subscribeSchema` pour imposer `HTTPS`, bloquer les identifiants dans l'URL et restreindre les hôtes aux fournisseurs Web Push officiels (FCM/Google, Apple, Mozilla, Windows).
- [x] **4. Tests de Non-Régression & Validation (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Ajouter 3 tests de non-régression couvrant le rejet d'un refresh token en Bearer (`401`), le rejet d'une origine WebAuthn non autorisée (`403`) et le blocage SSRF des endpoints Push internes/arbitraires (`400`).
  * Vérifier le build TypeScript (`npm --prefix backend run build`) et les tests (`webauthn.test.ts`, `securityHardening.test.ts`, `notifications.test.ts`, `auth-budget.test.ts`).


---

## Étape 145 : Durcissement Sécurité — Anti-CSRF, Harmonisation Cookies `HttpOnly` & En-têtes `CSP` / `HSTS`

> **Objectif :** Renforcer la protection des sessions navigateur (cookies `SameSite=None` en production) et durcir les en-têtes de sécurité HTTP déployés sur Vercel.

- [x] **1. Protection anti-CSRF par vérification `Origin` / `Referer` (`backend/src/middlewares/csrf.middleware.ts`, `backend/src/app.ts`) :**
  * Créer `csrfOriginProtection` et le monter sur `/api` pour bloquer (`403`) toute requête mutante (`POST`, `PUT`, `PATCH`, `DELETE`) authentifiée par cookie sans en-tête `Authorization: Bearer` provenant d'une origine ou d'un referer hors `env.CORS_ORIGIN` (et exiger `Origin`/`Referer` en production).
- [x] **2. Harmonisation des cookies `HttpOnly`, retrait du JWT de `localStorage` & anti-énumération WebAuthn (`backend/src/controllers/auth.controller.ts`, `backend/src/controllers/webauthn.controller.ts`, `frontend/src/store/useAuthStore.ts`) :**
  * Appeler `setAuthCookies` de manière homogène sur `register` et `verifyWebAuthnLogin` (en plus de `login`) pour poser systématiquement les cookies `HttpOnly` d'accès et de rafraîchissement.
  * Retirer `token` de la persistance `localStorage` (`partialize` + `merge` dans `useAuthStore.ts`) afin de ne conserver le JWT d'accès qu'en mémoire et de s'appuyer sur les cookies `HttpOnly` au rechargement de page.
  * Empêcher l'énumération d'utilisateurs sur `POST /api/auth/webauthn/login/options` en retournant des options WebAuthn factices indiscernables (`200`) lorsque le compte est inconnu ou sans passkey.
- [x] **3. En-têtes `HSTS` et `CSP` côté Frontend (`frontend/vercel.json`) :**
  * Ajouter `Strict-Transport-Security: max-age=31536000; includeSubDomains` et une `Content-Security-Policy` compatible PWA / Vite / OCR WASM (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`).
- [x] **4. Tests de Non-Régression & Validation (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Ajouter le test anti-CSRF (`403` sur requête mutante par cookie avec origine cross-site non autorisée).
  * Vérifier le build TypeScript (`npm --prefix backend run build`) et les tests (`securityHardening.test.ts`, `webauthn.test.ts`, `auth-budget.test.ts`).


---

## Étape 146 : Durcissement Sécurité — Contrôle d'Accès `viewer` sur le Module Patrimoine (`NetWorth`)

> **Objectif :** Empêcher un membre en lecture seule (`viewer`) d'un budget partagé de créer, modifier ou supprimer des comptes patrimoniaux, des opérations ou d'importer des objectifs.

- [x] **1. Remplacement de `assertBudgetMember` par `assertBudgetAccess` (`backend/src/services/netWorth.service.ts`) :**
  * Utiliser `assertBudgetAccess(budgetId, userId)` pour la lecture (`getBudgetNetWorth`) et `assertBudgetAccess(budgetId, userId, { requireWrite: true })` pour toutes les mutations (`createAssetAccount`, `updateAssetAccount`, `deleteAssetAccount`, `recordAssetOperation`, `deleteAssetOperation`, `importSavingsGoalsToAssets`).
  * Retourner des erreurs HTTP propres (`403`/`404` via `AppError`) au lieu d'erreurs `500` génériques.
- [x] **2. Tests de Non-Régression (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Vérifier qu'un membre `viewer` reçoit `403` sur les mutations `NetWorth` (création/modification/suppression d'actif, opération, import d'objectifs) tout en conservant l'accès en lecture (`200`).


---

## Étape 147 : Durcissement Sécurité — Contrôle d'Accès `viewer` & Validation Zod sur `applyAutoBalance`

> **Objectif :** Empêcher un membre `viewer` d'ajuster les enveloppes via `POST /api/periods/:periodId/auto-balance/apply` et sécuriser la validation des paramètres d'entrée.

- [x] **1. Contrôle d'accès en écriture & erreurs HTTP propres (`backend/src/services/zeroBasedAutoBalance.service.ts`) :**
  * Passer `{ requireWrite: true }` à `assertPeriodAccess(periodId, userId, { requireWrite: true })` dans `applyAutoBalance`.
  * Remplacer les `throw new Error(...)` métier par `AppError` (`400`/`404`).
- [x] **2. Validation Zod stricte du corps de requête (`backend/src/controllers/period.controller.ts`, `backend/src/routes/index.ts`) :**
  * Ajouter `applyAutoBalanceBodySchema` validant `targetEnvelopeId` (`ObjectId` valide) et `deltaAmount` (nombre fini et borné) via le middleware `validate`.
- [x] **3. Tests de Non-Régression (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Vérifier qu'un membre `viewer` reçoit `403` sur `POST /api/periods/:periodId/auto-balance/apply` et qu'un payload invalide (`targetEnvelopeId` invalide ou `deltaAmount` non numérique/infini) est rejeté avec `400`.


---

## Étape 148 : Durcissement Sécurité — Mode *Fail-Closed* sur la Vérification de Révocation JWT

> **Objectif :** Empêcher l'acceptation silencieuse d'un JWT potentiellement révoqué (`tokenVersion`) en cas d'indisponibilité temporaire de MongoDB hors environnement de test.

- [x] **1. Passage en *fail-closed* (`backend/src/middlewares/auth.middleware.ts`) :**
  * Dans `resolveAuthenticatedUser`, rejeter la requête avec `503 Service Unavailable` (`AppError`) lorsque `mongoose.connection.readyState !== 1` en dehors de `NODE_ENV === 'test'`, au lieu d'ignorer la vérification `tokenVersion` et d'existence du compte.
- [x] **2. Tests de Non-Régression (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Vérifier que `requireAuth` rejette proprement (`401`/`503`) en cas d'identifiant invalide ou d'état déconnecté hors test.


---

## Étape 149 : Durcissement Sécurité — Harmonisation `CORS_ORIGIN` Multi-Origines

> **Objectif :** Garantir un parsing identique de `env.CORS_ORIGIN` (liste séparée par des virgules) entre le middleware `cors` et `csrfOriginProtection`.

- [x] **1. Helper partagé `getAllowedOrigins()` (`backend/src/config/env.ts`, `backend/src/app.ts`, `backend/src/middlewares/csrf.middleware.ts`) :**
  * Centraliser `parseAllowedOrigins(rawCorsOrigin)` dans `env.ts` et l'utiliser dans `cors({ origin: allowedOrigins, credentials: true })` (`app.ts`) ainsi que dans `csrfOriginProtection` (`csrf.middleware.ts`).
- [x] **2. Tests de Non-Régression (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Vérifier que `parseAllowedOrigins` découpe et normalise proprement une liste multi-origines séparée par des virgules en ignorant les entrées invalides.


---

## Étape 150 : Durcissement Sécurité — Plafond Mémoire Strict du Rate Limiter

> **Objectif :** Éviter tout risque de saturation mémoire (OOM / DoS) du rate limiter en mémoire en cas de flood distribué depuis un grand nombre d'adresses IP.

- [x] **1. Éviction bornée (`backend/src/middlewares/rateLimit.middleware.ts`) :**
  * Ajouter une option `maxEntries` (par défaut `10000`) à `createRateLimiter` : purger d'abord les entrées expirées puis évincer les plus anciennes entrées (FIFO) si la taille atteint le plafond.
- [x] **2. Tests de Non-Régression (`backend/src/__tests__/securityHardening.test.ts`) :**
  * Vérifier qu'un `createRateLimiter` configuré avec un faible `maxEntries` borne strictement sa taille tout en continuant à bloquer (`429`) les clients dépassant le quota.


---

## Étape 151 : Durcissement Sécurité — Restriction de la CSP (`connect-src`) sur Vercel

> **Objectif :** Réduire la surface d'exfiltration de données côté client en restreignant `connect-src` dans `frontend/vercel.json`.

- [x] **1. Durcissement de `Content-Security-Policy` (`frontend/vercel.json`) :**
  * Remplacer `connect-src 'self' https:;` par une liste blanche explicite (`'self'`, domaine API Render `https://*.onrender.com`, et endpoints de mise à jour/push nécessaires) au lieu d'autoriser tout domaine `https:` arbitraire.


---

## Étape 152 : Polish Typographique, Safe-Area PWA, Design Tokens & Découpage Modulaire (`App.tsx` / `BudgetTab.tsx`)

> **Objectif :** Finaliser l'identité visuelle (polices réellement chargées et cachées hors-ligne, encoches iOS/Android, tokens `eparnio-*` et contrastes WCAG AA) et alléger l'orchestration frontend en extrayant les actions CRUD/undo hors de `App.tsx` et en regroupant les props de `BudgetTab.tsx`.

- [x] **1. Chargement & cache PWA des polices (`frontend/index.html`, `frontend/tailwind.config.js`, `frontend/src/index.css`, `frontend/vite.config.ts`) :**
  * Charger **Inter** (`400`–`800`) et **Plus Jakarta Sans** (`600`–`800`) via Google Fonts (`preconnect` + `display=swap`).
  * Ajouter le token `font-display` (`Plus Jakarta Sans`) appliqué aux titres (`h1`, `h2`, `.eparnio-section-title`).
  * Ajouter les règles Workbox `runtimeCaching` (`StaleWhileRevalidate` / `CacheFirst`) pour les polices afin d'assurer le rendu hors-ligne.
- [x] **2. Intégration PWA, Safe-Area, Tokens & Contrastes (`frontend/index.html`, `frontend/src/index.css`, `TopHeader.tsx`, `MobileShell.tsx`, `BottomNav.tsx`, `PeriodSelector.tsx`, `QuickAddButton.tsx`, `Button.tsx`, `IncomeList.tsx`) :**
  * Ajouter `viewport-fit=cover`, les balises `<meta name="theme-color">` adaptatives (clair `#7C3AED` / sombre `#0F172A`), la classe `.pt-safe` et `pt-[max(1rem,env(safe-area-inset-top))]` sur `TopHeader`.
  * Remplacer les couleurs hexadécimales codées en dur par les tokens Tailwind (`eparnio-bg`, `eparnio-violet`, `eparnio-avatar`, `eparnio-blue`) et renforcer le contraste du sous-titre d'état vide dans `IncomeList.tsx`.
- [x] **3. Découpage Modulaire & Complétude i18n (`frontend/src/hooks/useBudgetActions.ts`, `frontend/src/App.tsx`, `frontend/src/features/tabs/BudgetTab.tsx`, `frontend/src/locales/fr.ts`, `frontend/src/locales/en.ts`, `IncomeList.tsx`) :**
  * Extraire les handlers CRUD, le pointage avec annulation (undo) et l'équilibrage Base Zéro de `App.tsx` vers `useBudgetActions.ts`.
  * Regrouper les 45+ props à plat de `BudgetTab.tsx` en 5 objets métier (`view`, `context`, `insights`, `modals`, `actions`) et dédupliquer `EMPTY_SUMMARY` depuis `useBudgetQueries.ts`.
  * Migrer vers `useTranslation` (FR/EN) les chaînes codées en dur (`TAB_CONFIG`, toasts d'annulation/dépassement, erreurs de chargement de période et CTA d'état vide dans `IncomeList.tsx`).


---

## Étape 153 : Documentation OpenAPI 3.1.0 & Swagger UI Générée depuis Zod v4

> **Objectif :** Exposer un contrat d'API OpenAPI 3.1.0 vivant et une interface Swagger UI générés automatiquement depuis les schémas Zod v4 existants (0 dépendance supplémentaire), afin de faciliter le développement du client Web, de l'app Android Capacitor et d'éventuels clients externes.

- [x] **1. Générateur OpenAPI 3.1.0 (`backend/src/services/openapi.service.ts`) :**
  * Convertir les schémas Zod v4 existants (`registerSchema`, `loginSchema`, `createBudgetSchema`, `allocationTargetSchema`, `createEnvelopeBodySchema`, `createTransactionBodySchema`, `updateTransactionBodySchema`, `createWithdrawalBodySchema`, `applyAutoBalanceBodySchema`, `applyBudgetTemplateBodySchema`) via `z.toJSONSchema(...)`.
  * Exposer les schémas de sécurité (`bearerAuth` JWT + `cookieAuth` HttpOnly) et les endpoints principaux groupés par domaines.
- [x] **2. Routes de documentation (`backend/src/routes/docs.routes.ts`, `backend/src/routes/index.ts`) :**
  * Exposer `GET /api/docs/openapi.json` (spécification OpenAPI 3.1.0 JSON) et `GET /api/docs` (interface Swagger UI avec CSP dédiée).
- [x] **3. Tests de Non-Régression (`backend/src/__tests__/openapi.test.ts`) :**
  * Vérifier la génération des schémas OpenAPI 3.1.0 et la disponibilité HTTP de `/api/docs/openapi.json` et `/api/docs`.


---

## Étape 154 : Fiabilisation Backend — Suppression en Cascade Complète, Gestion `CastError`, Graceful Shutdown & Garde Prod

> **Objectif :** Éliminer les documents orphelins lors de la suppression d'un budget, éviter toute `500` sur identifiant malformé, assurer un arrêt propre HTTP/SSE/MongoDB et restreindre l'endpoint de debug hors production.

- [x] **1. Suppression en cascade complète (`backend/src/controllers/budget.controller.ts`) :**
  * Compléter `deleteBudget` pour supprimer également `AssetAccountModel`, `BudgetTemplateModel`, `PayeeRuleModel` et `BudgetActivityModel` en parallèle via `Promise.all(...)`.
- [x] **2. Validation `ObjectId` & `CastError` → `400` (`budgetAccess.service.ts`, `budget.routes.ts`, `error.middleware.ts`) :**
  * Vérifier `Types.ObjectId.isValid(budgetId)` dans `assertBudgetAccess`.
  * Ajouter la validation Zod `params` sur les routes `/trends`, `/weekly-digest`, `/wrapped`, `/net-worth`, `/checking-balance`, `/assets*` et `/tags/:tag/analytics` (et retirer les `requireAuth` redondants).
  * Mapper `CastError` Mongoose en HTTP `400` dans `errorHandler` en défense en profondeur.
- [x] **3. Graceful Shutdown (`backend/src/server.ts`, `backend/src/services/realtime.service.ts`) :**
  * Ajouter `closeAllRealtimeClients()` et écouter `SIGTERM`/`SIGINT` pour fermer les flux SSE, le serveur HTTP et `disconnectDB()` proprement (avec timeout de sécurité de 10 s).
- [x] **4. Protection de l'endpoint de debug (`backend/src/routes/index.ts`) :**
  * Restreindre `POST /api/health/echo` à `env.NODE_ENV !== 'production'`.


---

## Étape 155 : Découpage Complet de `App.tsx` (1 285 → 318 lignes) & Nettoyage Dépendances

> **Objectif :** Ramener `frontend/src/App.tsx` à un orchestrateur concis et lisible en extrayant les sous-vues, la bannière prioritaire, les hooks de cycle de vie et le câblage des modales, et supprimer la dépendance inutilisée `react-router-dom`.

- [x] **1. Nettoyage dépendances (`frontend/package.json`) :**
  * Supprimer `react-router-dom` (non utilisé, navigation gérée par état).
- [x] **2. Extraction des hooks transverses (`useInviteDeepLink.ts`, `useAppThemeSync.ts`, `useAppModalsProps.ts`) :**
  * Déplacer le parsing `?invite=` / `sessionStorage` vers `useInviteDeepLink.ts`.
  * Déplacer la synchronisation thème (`dark`, `colorScheme`, `dataset.theme`) et langue (`changeLanguage`) vers `useAppThemeSync.ts`.
  * Déplacer l'assemblage des props de `AppModalsHost` vers `useAppModalsProps.ts`.
- [x] **3. Extraction des composants d'orchestration (`AppStatusBanner.tsx`, `AppTabContent.tsx`, `EnvelopeDetailContainer.tsx`) :**
  * Isoler la bannière prioritaire (`OfflineBanner` / période clôturée / checklist / PWA), le rendu des 5 onglets et la vue détail d'enveloppe dans `frontend/src/features/app/`.


---

## Étape 156 : Optimisations Backend (Index, N+1, Cache Auth, Transactions) & Frontend (Lecture Hors-Ligne IndexedDB, i18n, Contexte)

> **Objectif :** Renforcer les performances et l'intégrité des données côté backend, offrir une vraie lecture hors-ligne PWA (y compris au démarrage à froid) via IndexedDB, compléter l'i18n FR/EN et réduire le prop-drilling dans `App.tsx`.

- [x] **1. Performances & Intégrité Backend (`Envelope.model.ts`, `remainingToLive.service.ts`, `transaction.controller.ts`, `auth.middleware.ts`, `auth.controller.ts`, `dbTransaction.ts`, `budget.controller.ts`) :**
  * Ajouter les index MongoDB manquants sur `EnvelopeModel` : `{ budgetId: 1, pillar: 1, linkedGoalId: 1 }` et `{ previousEnvelopeId: 1 }` (`sparse: true`).
  * Éliminer les recalculs N+1 dans `splitTransaction` (`insertMany`), `deleteTransaction` (`scope === 'group'`) et `updateTransaction` (changement d'enveloppe) via `recalculateEnvelopeOnly` et `recalculateEnvelopesAndPeriod`.
  * Unifier la normalisation des tags via un helper unique `normalizeTags` (création et mise à jour).
  * Ajouter un cache mémoire LRU/TTL (`45 s`, max `2 000` entrées) pour `tokenVersion` dans `auth.middleware.ts`, avec invalidation immédiate (`invalidateTokenVersionCache`) lors du changement de mot de passe et de la suppression de compte.
  * Introduire `withOptionalTransaction` (`backend/src/utils/dbTransaction.ts`) utilisant `session.withTransaction` en Replica Set / Atlas avec repli transparent sur MongoDB standalone, et l'appliquer à la suppression en cascade dans `deleteBudget`.
- [x] **2. Complétude i18n FR/EN, Design Tokens & Polish UI (`PastelEnvelopeCard.tsx`, `BottomNav.tsx`, `RingGauge.tsx`, `tailwind.config.js`, `designTokens.ts`, `locales/fr.ts`, `locales/en.ts`) :**
  * Remplacer les libellés français codés en dur (`Dépassée`, `Presque vide`, `reportés`, `Combler`, `Ouvrir l’enveloppe ...`, `Navigation principale`) par des clés `useTranslation` FR/EN.
  * Ajouter un espacement `pr-8` sur le titre de `PastelEnvelopeCard` lorsque le bouton `+` rapide est affiché afin d'éviter tout chevauchement sur petit écran.
  * Centraliser les tokens de couleurs sémantiques (`surface`, `info`, `success`, `warning`, `danger`, `track`) dans `tailwind.config.js` et leur miroir TypeScript `frontend/src/styles/designTokens.ts` (`EPARNIO_COLORS`), consommés par `RingGauge` et `PastelEnvelopeCard`.
- [x] **3. Vrai Mode Lecture Hors-Ligne PWA & Démarrage à Froid (`queryCachePersister.ts`, `main.tsx`, `useAuthStore.ts`, `App.tsx`) :**
  * Créer un persister IndexedDB sans dépendance (`frontend/src/lib/queryCachePersister.ts`) hydratant React Query au démarrage (TTL 7 jours) et persistant les requêtes réussies avec debounce (`500 ms`), purgé automatiquement à la déconnexion (`clearSession`).
  * Configurer `networkMode: 'offlineFirst'` et `gcTime: 24h` dans `main.tsx`.
  * Autoriser l'accès en lecture au cache hydraté lors d'un démarrage à froid 100 % hors-ligne (`isOfflineCachedSession` dans `App.tsx`), avec reconnexion silencieuse automatique (`POST /api/auth/refresh`) dès le retour du réseau.
- [x] **4. Réduction du prop-drilling & Tests Unitaires (`BudgetActionsContext.tsx`, `App.tsx`, `AppTabContent.tsx`, `step156.unit.test.ts`, `step156.test.tsx`) :**
  * Introduire `BudgetActionsProvider` pour fournir `actions`, `mutations`, `modals`, `exportHandlers`, `showToastMessage` et `onCoverOverspend` aux sous-arbres sans prop-drilling.
  * Ajouter les tests unitaires dédiés (`backend/src/__tests__/step156.unit.test.ts` et `frontend/src/__tests__/step156.test.tsx`).


---

## Étape 157 : Synchronisation Hors-Ligne Robuste (Offline Write Queue, Gestion des Conflits & Tiroir UI)

> **Objectif :** Compléter la lecture hors-ligne à froid (Étape 156) par une file d'écriture hors-ligne résiliente : aucune action bloquante (pas de head-of-line blocking), aucun doublon à la reconnexion, isolation par utilisateur, synchronisation déclenchée après restauration du JWT et interface claire permettant d'inspecter, réessayer ou supprimer les actions en attente ou en conflit.

- [x] **1. Enrichissement de la File d'Attente & Réactivité (`frontend/src/utils/offlineQueue.ts`, `frontend/src/store/useAuthStore.ts`) :**
  * Étendre `OfflineAction` avec les métadonnées métier et de suivi : `userId`, `label` (libellé lisible, ex. *« Dépense Courses — 42,50 € »*), `status` (`'pending' | 'conflict' | 'failed'`), `retryCount`, `lastError?: string` et `httpStatus?: number`.
  * Ajouter `updateOfflineAction(id, patch)` et le filtrage par `userId` (`getOfflineQueue(userId?)`) pour isoler la file d'attente par compte.
  * Émettre un événement personnalisé (`eparnio-offline-queue-change`) sur chaque mutation de la file (`enqueueOfflineAction`, `updateOfflineAction`, `removeOfflineAction`, `clearOfflineQueue`) afin de synchroniser l'UI en temps réel.
  * Appeler `clearOfflineQueue()` dans `clearSession()` (`useAuthStore.ts`) lors de la déconnexion pour ne laisser aucune mutation financière en attente sur un appareil partagé.
- [x] **2. Moteur de Synchronisation Résilient & Anti-Doublon (`frontend/src/hooks/useOfflineSync.ts`, `frontend/src/App.tsx`) :**
  * Ajouter un verrou synchrone `isSyncingRef` empêchant tout rejeu concurrent de la file (ex. événement `online` simultané avec un clic manuel).
  * Envoyer un en-tête `X-Idempotency-Key: action.id` sur les requêtes `POST` rejouées depuis la file afin d'éviter les doublons en cas de coupure réseau pendant la réponse.
  * Isoler chaque action dans un `try/catch` individuel :
    * **Erreur réseau / `5xx` / `429` :** conserver l'action en `pending`, incrémenter `retryCount` et interrompre le cycle courant (reprise automatique au prochain retour réseau).
    * **Erreur métier définitive (`400`, `403`, `404`, `409`, `423` période clôturée) :** marquer l'action en `conflict` / `failed` avec `httpStatus` et `lastError`, et **poursuivre la boucle** pour synchroniser les actions suivantes valides.
  * Déclencher automatiquement `syncQueue()` dès que `isOnline && Boolean(token) && pendingCount > 0` afin de garantir la synchronisation après restauration silencieuse du JWT (`attemptSilentRefresh`) lors d'un démarrage à froid hors-ligne.
  * Exposer `actions`, `pendingCount`, `conflictCount`, `isSyncing`, `syncQueue`, `retryAction(id)` et `discardAction(id)` depuis `useOfflineSync`.
- [x] **3. Visibilité UI & Tiroir de Gestion de File (`OfflineBanner.tsx`, `OfflineQueueSheet.tsx`, `AppStatusBanner.tsx`, `locales/fr.ts`, `locales/en.ts`) :**
  * Mettre à jour `OfflineBanner` pour afficher distinctement les actions en attente (`pendingCount`) et les conflits (`conflictCount`), et rendre la bannière cliquable pour ouvrir `OfflineQueueSheet`.
  * Créer `OfflineQueueSheet` (`BottomSheet` compatible thèmes clair/sombre et i18n FR/EN) listant :
    * Les actions **en attente** (`⏳`) avec leur libellé, horodatage relatif et bouton global *« Synchroniser maintenant »*.
    * Les actions **en conflit / échec** (`⚠️`) avec la raison lisible (ex. *« Période clôturée »*, *« Enveloppe introuvable »*) et 2 boutons d'action : **Réessayer** et **Supprimer**.
  * Ajouter les clés de traduction FR/EN dédiées dans `frontend/src/locales/fr.ts` et `frontend/src/locales/en.ts`.
- [x] **4. Tests de Non-Régression (`frontend/src/__tests__/offlineSync.test.tsx`) :**
  * Tester l'isolation par `userId`, la purge à la déconnexion (`clearSession`) et la mise à jour réactive via `eparnio-offline-queue-change`.
  * Tester la non-régression du head-of-line blocking : une action `409` / `423` passe en `conflict` sans bloquer la synchronisation de l'action suivante.
  * Tester le verrou anti-concurrence (`isSyncingRef`), le déclenchement post-refresh JWT (`token` restauré) et les interactions de `OfflineQueueSheet` (réessayer / supprimer un conflit).
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 158 : Palette de Recherche & Actions Rapides Unifiée (`GlobalSearchModal` + `⌘K`)

> **Objectif :** Réduire la surcharge cognitive de l'onglet `Budget` et rendre tous les outils avancés d'Eparnio accessibles en 1 tap + 3 lettres depuis n'importe quel onglet, en enrichissant `GlobalSearchModal` d'une palette d'actions rapides filtrable localement (sans appel réseau) et pilotable au clavier (`⌘K` / `Ctrl+K`).

- [x] **1. Registre & Filtrage Local des Actions Rapides (`frontend/src/features/budget/search/quickActions.ts`) :**
  * Définir le type `QuickPaletteAction` (`id`, `title`, `description`, `keywords`, `category`: `'action' | 'tool' | 'export' | 'navigation'`, `icon`, `isAvailable`, `onRun`).
  * Créer un moteur de filtrage instantané insensible aux accents et à la casse (`filterQuickActions(actions, query)`), couvrant les mots-clés FR/EN (ex. *« pdf »*, *« export »*, *« simu »*, *« what »*, *« clot »*, *« import »*, *« csv »*, *« 50/50 »*, *« prorata »*, *« calendrier »*, *« patrimoine »*, *« wrapped »*).
  * Masquer automatiquement les actions non applicables au contexte (ex. *Calculateur 50/50* uniquement en budget partagé, *Clôturer le mois* masqué si la période est déjà clôturée).
- [x] **2. Intégration dans `GlobalSearchModal` & Raccourci `⌘K` / `Ctrl+K` (`GlobalSearchModal.tsx`, `useAppModalsProps.ts`, `App.tsx`) :**
  * À l'état vide (avant toute saisie), afficher une rangée compacte de **4 à 6 raccourcis d'actions fréquentes** au-dessus des recherches récentes.
  * Pendant la saisie (lorsqu'aucun filtre avancé de transaction n'est actif), afficher un bloc **« Actions & Outils »** instantané (jusqu'à 4 correspondances) au-dessus des résultats `searchBudgetItems`.
  * Ajouter un listener global `⌘K` / `Ctrl+K` dans `App.tsx` pour ouvrir/fermer la palette sur desktop/tablette, ainsi que la navigation clavier `↑` / `↓` / `Entrée` / `Échap` dans `GlobalSearchModal`.
  * Câbler les callbacks d'actions dans `useAppModalsProps.ts` (fermeture automatique de la palette puis ouverture de l'outil ou navigation vers la vue cible).
- [x] **3. Traductions FR/EN (`frontend/src/locales/domains/budgetToolsDomain.ts`, `locales/fr.ts`, `locales/en.ts`) :**
  * Ajouter les libellés de section (*Actions rapides*, *Actions & Outils*), descriptions courtes et indice de raccourci `⌘K` en français et en anglais.
- [x] **4. Tests de Non-Régression (`frontend/src/__tests__/commandPalette.test.tsx`) :**
  * Tester `filterQuickActions` (insensibilité accents/casse, mots-clés FR/EN, filtrage contextuel budget partagé / période clôturée).
  * Tester l'affichage des raccourcis à l'état vide, l'exécution d'une action depuis `GlobalSearchModal` (avec fermeture de la modale) et l'ouverture via `Ctrl+K` / `⌘K`.
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 159 : Micro-Interactions Mobile-First (Pull-to-Refresh Tactile & Badges Intelligents `BottomNav`)

> **Objectif :** Renforcer le ressenti natif PWA/Mobile-First avec un Pull-to-Refresh tactile (retour haptique léger, idéal en budget partagé) et des pastilles d'alerte discrètes sur la `BottomNav` signalant immédiatement un dépassement d'enveloppe ou une charge fixe à échéance imminente (≤ 48 h).

- [x] **1. Hook `usePullToRefresh` & Intégration `MobileShell` (`frontend/src/hooks/usePullToRefresh.ts`, `MobileShell.tsx`, `App.tsx`) :**
  * Créer `usePullToRefresh({ onRefresh, disabled, thresholdPx })` gérant `onTouchStart` / `onTouchMove` / `onTouchEnd` uniquement lorsque `window.scrollY <= 0`, avec amortissement élastique (`pullDistance`), déclenchement unique de `triggerHaptic('light')` au franchissement du seuil (`56 px`) et état `isRefreshing`.
  * Afficher dans `MobileShell` une pilule de rafraîchissement centrée avec rotation proportionnelle à la traction, animée pendant le rechargement, et appliquer `overscroll-y-contain`.
  * Câbler `onRefresh` dans `App.tsx` pour invalider les requêtes actives React Query (`period`, `envelopes`, `transactions`, `goals`, `analytics`).
- [x] **2. Calcul Pur & Affichage des Badges `BottomNav` (`frontend/src/utils/navBadges.ts`, `BottomNav.tsx`, `MobileShell.tsx`, `App.tsx`, `locales/fr.ts`, `locales/en.ts`) :**
  * Créer `computeNavBadges({ fixedCharges, variableEnvelopes, now })` retournant un dictionnaire `Partial<Record<TabId, 'danger' | 'warning'>>` :
    * `enveloppes`: `'danger'` (pastille rouge) si au moins une enveloppe variable est dépassée (`spentOrPaidAmount > allocatedAmount`), sinon `'warning'` (pastille ambre) si au moins une enveloppe atteint `>= 85 %` de son plafond.
    * `depenses`: `'warning'` (pastille ambre) si au moins une charge fixe non payée (`!isPaid`) arrive à échéance dans les prochaines **48 h** (ou est déjà échue sur la période).
  * Afficher la pastille discrète (`h-2 w-2 rounded-full ring-2`) dans le coin supérieur droit de l'icône dans `BottomNav`, avec un `aria-label` accessible FR/EN.
- [x] **3. Tests de Non-Régression (`frontend/src/__tests__/mobileMicroInteractions.test.tsx`) :**
  * Tester `computeNavBadges` sur les cas limites (enveloppe normale, ≥ 85 %, dépassée, charge fixe payée vs non payée à J+1 / J+3 / échue).
  * Tester le rendu des pastilles et attributs accessibles dans `BottomNav`.
  * Tester le geste tactile Pull-to-Refresh dans `MobileShell` (traction sous seuil vs au-dessus du seuil déclenchant `onRefresh` et `triggerHaptic`).
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 160 : Remboursements & Dépenses Avancées (Suivi, Recrédit Enveloppe, Widget Dashboard & Mode Discret)

> **Objectif :** Permettre de marquer une dépense comme « Remboursement attendu » (frais pro, restaurant entre amis, mutuelle), suivre ce qu'on nous doit tous mois confondus et recréditer automatiquement l'enveloppe d'origine lors de l'encaissement — sans jamais fausser les revenus, sans alourdir la saisie rapide par défaut, et en respectant le mode discret ainsi que le paramétrage du dashboard.

- [x] **1. Modèle & Moteur Comptable Backend (`Transaction.model.ts`, `remainingToLive.service.ts`, `transaction.controller.ts`, `transaction.routes.ts`, `budget.routes.ts`) :**
  * Ajouter 4 champs optionnels rétro-compatibles sur `Transaction` : `reimbursementStatus` (`'none' | 'expected' | 'partial' | 'reimbursed'`, défaut `'none'`), `reimbursementExpectedAmount?: number`, `reimbursedAmount?: number` (défaut `0`), `reimbursementFrom?: string`.
  * Indexer `{ budgetId: 1, reimbursementStatus: 1 }` (`sparse: true`) pour lister rapidement les remboursements en attente.
  * Mettre à jour `remainingToLive.service.ts` afin que le coût net d'une dépense variable soit `Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0))` : avant remboursement l'enveloppe consomme 100 % du montant avancé (reste à vivre prudent) ; à la réception, l'enveloppe d'origine et le reste à vivre sont automatiquement recrédités sans gonfler les revenus.
  * Exposer `POST /api/periods/:periodId/transactions/:id/reimburse` (encaissement total ou partiel `{ amount }`, recalcul enveloppe + période) et `GET /api/budgets/:budgetId/reimbursements/pending` (liste multi-mois des remboursements attendus + total).
- [x] **2. Saisie Rapide Préservée & Encaissement (`AddExpenseSheet.tsx`, `TransactionHistory.tsx`, `EnvelopeDetailPage.tsx`) :**
  * **Ne pas afficher les champs de remboursement par défaut** dans `AddExpenseSheet` afin de préserver la saisie au pouce en < 5 secondes : les placer dans un bloc replié à la demande (*« + Remboursement attendu »* dans les options avancées, ou déplié automatiquement en édition si la dépense est déjà marquée remboursable).
  * Afficher dans `TransactionHistory` une pastille ambre `⏳ X € attendus` (ou verte `✓ Remboursé`) respectant le **mode discret** (`isPrivacyMode`), avec action rapide **« Encaisser »** (total en 1 tap ou partiel).
- [x] **3. Widget Dashboard Configurable, Mode Discret & Palette `⌘K` (`PendingReimbursementsCard.tsx`, `dashboardWidgets.ts`, `BudgetDashboardConfigSheet.tsx`, `BudgetTab.tsx`, `useAppModalsProps.ts`) :**
  * Créer `PendingReimbursementsCard` listant les remboursements en attente (tous mois confondus), le total à récupérer et un bouton « Reçu » en 1 tap, avec masquage complet des montants en **mode discret** (`isPrivacyMode`).
  * Intégrer le widget `reimbursements` dans `dashboardWidgets.ts` (`BudgetWidgetId`, `DASHBOARD_WIDGET_META`, `DASHBOARD_PRESETS` Essentiel/Avancé) et `BudgetDashboardConfigSheet.tsx` pour permettre à l'utilisateur de l'afficher, le masquer ou le réordonner.
  * Ajouter un raccourci *« Remboursements en attente »* dans la palette `⌘K` (`useAppModalsProps.ts`) et les traductions FR/EN associées.
- [x] **4. Tests de Non-Régression (`backend/src/__tests__/reimbursements.test.ts`, `frontend/src/__tests__/reimbursements.test.tsx`) :**
  * **Backend :** création d'une dépense avec remboursement attendu, remboursement partiel puis total, vérification du recrédit exact de `spentOrPaidAmount` et `remainingToLive`, endpoint `/reimbursements/pending` multi-mois.
  * **Frontend :** vérifier que les champs de remboursement sont masqués par défaut dans `AddExpenseSheet`, tester le widget `PendingReimbursementsCard` (mode normal + mode discret) et sa présence dans `BudgetDashboardConfigSheet`.
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 161 : Drag & Drop Tactile pour Réorganiser (Enveloppes, Widgets Dashboard & Listes)

> **Objectif :** Remplacer les flèches haut/bas peu intuitives sur mobile par un vrai glisser-déposer tactile fluide avec retour haptique (`triggerHaptic`), sans dépendance lourde, pour réorganiser les widgets dans `BudgetDashboardConfigSheet`, les enveloppes variables dans `EnvelopesList` et les lignes de revenus/dépenses fixes en mode édition (`CheckableListCard`), tout en conservant une accessibilité clavier complète.

- [x] **1. Hook Générique `useTouchDragReorder` (`frontend/src/hooks/useTouchDragReorder.ts`) :**
  * Implémenter un moteur léger basé sur les Pointer Events (`onPointerDown` / `onPointerMove` / `onPointerUp` / `onPointerCancel` + `setPointerCapture`) avec poignée dédiée (`touch-action: none`) pour ne jamais bloquer le scroll vertical naturel de la page ou du `BottomSheet`.
  * Calculer dynamiquement l'index cible à partir des `getBoundingClientRect()` des éléments (support liste verticale **et** grille 2 colonnes pour les tuiles d'enveloppes).
  * Déclencher `triggerHaptic('light')` à la saisie de l'élément puis à chaque franchissement d'index, et exposer l'état visuel (`draggingId`, `overId`, `dragOffset`) pour animer l'élément soulevé (`scale`, ombre portée, z-index) et l'emplacement cible.
  * Respecter `prefers-reduced-motion` et conserver le support clavier (`Alt+↑` / `Alt+↓` ou boutons accessibles discrets) pour l'accessibilité WCAG AA.
- [x] **2. Réorganisation Tactile des Widgets (`frontend/src/features/analytics/BudgetDashboardConfigSheet.tsx`) :**
  * Remplacer les boutons `ArrowUp` / `ArrowDown` principaux par une poignée tactile `GripVertical` branchée sur `useTouchDragReorder` pour réordonner les widgets au sein de chaque section (`Essentiel`, `Santé`, `Tendances`, `Outils`).
  * Mettre à jour `order` en temps réel lors du relâchement, avec feedback visuel clair (bordure violette `eparnio-violet` / ombre) compatible thèmes clair et sombre.
- [x] **3. Réorganisation Tactile des Enveloppes & Listes (`EnvelopesList.tsx`, `EnvelopesTab.tsx`, `AppTabContent.tsx`, `CheckableListCard.tsx`) :**
  * Câbler `onReorder={actions.handleReorder}` sur `EnvelopesTab` → `EnvelopesList` (le tri manuel `order` étant déjà persisté côté API via `PATCH /api/periods/:periodId/envelopes/reorder`).
  * Ajouter un mode réorganisation (bouton compact en tête de section *« Les enveloppes »* lorsque le tri est sur `Ordre personnalisé`) affichant la poignée `GripVertical` sur chaque carte (mode grille 2 colonnes et mode liste) avec glisser-déposer tactile et haptique.
  * Enrichir `CheckableListCard.tsx` (onglets `Revenus` et `Dépenses fixes` en mode `⚙️`) avec la même poignée `GripVertical` tactile pour harmoniser l'expérience dans toute l'application.
- [x] **4. Traductions FR/EN & Tests de Non-Régression (`locales/fr.ts`, `locales/en.ts`, `frontend/src/__tests__/touchDragReorder.test.tsx`) :**
  * Ajouter les libellés et attributs `aria-label` FR/EN (*« Maintenir et glisser pour réorganiser »*, *« Réorganiser »*, *« Terminer »*).
  * Tester `useTouchDragReorder` (calcul d'index cible, réordonnancement sur relâchement, déclenchement de `triggerHaptic`, annulation sur `pointercancel`), le drag & drop dans `BudgetDashboardConfigSheet` et la réorganisation persistée dans `EnvelopesList`.
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 162 : Transferts Transverses (Enveloppe ↔ Épargne) à Delta Nul

> **Objectif :** Permettre de basculer en 1 geste le surplus d'une enveloppe variable vers un objectif d'épargne (ou de puiser dans un objectif d'épargne pour absorber un imprévu sur une enveloppe) de manière atomique, sans casser l'équilibre Base Zéro et sans édition manuelle des deux côtés.

- [x] **1. Endpoint Atomique & Moteur Comptable Backend (`envelopeSavingsTransfer.service.ts`, `period.controller.ts`, `period.routes.ts`, `openapi.service.ts`) :**
  * Exposer `POST /api/periods/:periodId/transfers/envelope-savings` (protégé par `authMiddleware`, `periodLockMiddleware` HTTP `423` si clôturée, validation Zod `{ direction: 'envelope_to_savings' | 'savings_to_envelope', envelopeId, goalId, amount, label? }`).
  * Exécuter la mutation via `withOptionalTransaction` :
    * **`envelope_to_savings` :** vérifier `0 < amount <= restantDisponible(envelope)`, diminuer `allocatedAmount` de l'enveloppe variable de `amount`, créer/incrémenter une enveloppe `pillar: 'savings'` liée à `goalId` sur la période active, recalculer `currentAmount` de l'objectif (et synchroniser le compte patrimonial lié si actif) et recalculer le résumé de période (`remainingToAllocate` strictement inchangé).
    * **`savings_to_envelope` :** vérifier `0 < amount <= goal.currentAmount`, enregistrer un retrait sur l'objectif d'épargne (`currentAmount` diminué de `amount`), augmenter `allocatedAmount` de l'enveloppe variable cible de `amount` et recalculer le résumé de période.
  * Journaliser l'opération dans `BudgetActivity` pour les budgets partagés et émettre l'événement SSE temps réel.
- [x] **2. Tiroir `EnvelopeSavingsTransferSheet` & Service Frontend (`envelopeSavingsTransfer.service.ts`, `EnvelopeSavingsTransferSheet.tsx`) :**
  * Créer le service client `transferEnvelopeSavings(periodId, payload)` et le tiroir `BottomSheet` compatible thèmes clair/sombre et mode discret (`isPrivacyMode`).
  * Intégrer un switch de sens (`Enveloppe → Épargne` / `Épargne → Enveloppe`), les sélecteurs visuels d'enveloppe et d'objectif, le montant pré-rempli intelligemment (surplus restant ou dépassement exact) avec puces rapides (`25 %`, `50 %`, `Tout`), et un aperçu **Avant / Après** en direct confirmant la préservation de la Base Zéro.
- [x] **3. Points d'Entrée UX & Palette `⌘K` (`EnvelopeDetailPage.tsx`, `CoverOverspendSheet.tsx`, `useAppModals.ts`, `useAppModalsProps.ts`) :**
  * Ajouter *« Transférer vers une épargne »* dans le menu `⚙️` de `EnvelopeDetailPage` (lorsque l'enveloppe a un restant positif).
  * Ajouter une option *« Puiser dans une épargne »* dans `CoverOverspendSheet` pour couvrir un dépassement directement depuis un objectif (ex. *Fonds d'urgence*).
  * Exposer le raccourci *« Transférer Enveloppe ↔ Épargne »* dans la palette `⌘K` et invalider automatiquement les requêtes `period`, `goals`, `analytics` et `netWorth`.
- [x] **4. Traductions FR/EN & Tests de Non-Régression (`locales/fr.ts`, `locales/en.ts`, `backend/src/__tests__/envelopeSavingsTransfer.test.ts`, `frontend/src/__tests__/envelopeSavingsTransfer.test.tsx`) :**
  * **Backend :** tester `envelope_to_savings` (Base Zéro préservée, `currentAmount` crédité, refus si montant > restant), `savings_to_envelope` (retrait objectif + hausse plafond enveloppe, refus si montant > solde objectif) et blocage `423` sur période clôturée.
  * **Frontend :** tester `EnvelopeSavingsTransferSheet` (switch de sens, puces `25 %` / `50 %` / `Tout`, aperçu Avant/Après, soumission) et l'ouverture depuis `EnvelopeDetailPage` / `CoverOverspendSheet`.
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 163 : Gestes Tactiles « Swipe-to-Action » sur les Listes (Dépenses Fixes & Historique des Transactions)

> **Objectif :** Compléter le swipe vers la droite déjà présent sur `CheckableListCard` (pointage `✓` des revenus et dépenses fixes) par un swipe vers la gauche fluide avec retour haptique sur `TransactionHistory` pour révéler instantanément les actions Modifier / Supprimer d'une dépense.

- [x] **1. Swipe-to-Action sur `TransactionHistory.tsx` :**
  * Implémenter la détection tactile horizontale (`onTouchStart` / `onTouchMove` / `onTouchEnd` / `onTouchCancel`) avec verrouillage d'axe (`x` vs `y` au-delà de `8 px`) pour préserver le scroll vertical naturel.
  * Glisser vers la gauche (`<= -48 px`) révèle un fond d'action dégradé (`Pencil` + `Trash2`), déclenche `triggerHaptic('light')` et ouvre les boutons Modifier / Supprimer de la ligne ; glisser vers la droite referme les actions.
  * Conserver le tap classique sur la ligne pour desktop et accessibilité clavier.
- [x] **2. Tests de Non-Régression (`frontend/src/__tests__/swipeToAction.test.tsx`) :**
  * Tester le swipe vers la gauche sur `TransactionHistory` (révélation des boutons Modifier / Supprimer + `triggerHaptic('light')`, fermeture par swipe vers la droite, non-déclenchement sur mouvement vertical).
  * Tester le swipe vers la droite sur `CheckableListCard` (pointage `✓` avec `triggerHaptic('medium')`).
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---

## Étape 164 : Simplification de l'Onglet Budget & Tiroir « Outils & Bilans » Contextuel (Anti Feature Creep)

> **Objectif :** Réduire la densité visuelle de l'onglet `Budget` sans supprimer aucune fonctionnalité : éliminer la duplication entre la section `Outils` de `MonthlyInsights` et `BudgetToolsSheet`, réorganiser le tiroir `BudgetToolsSheet` en 3 catégories claires avec badges contextuels (Clôture à J-5, Bilan hebdo, Wrapped en déc./janv.), et enrichir la règle « 1 seul bandeau contextuel » dans `progressiveDisclosure.ts`.

- [x] **1. Suppression de la Duplication dans `MonthlyInsights` (`frontend/src/features/analytics/MonthlyInsights.tsx`, `dashboardWidgets.ts`) :**
  * Retirer la 4e sous-section redondante `Outils` de la barre d'onglets de `MonthlyInsights` afin de ne conserver dans `Synthèse` que **3 piliers lisibles** (`Essentiel`, `Santé`, `Tendances`) et libérer de l'espace vertical sur mobile.
  * Conserver la carte d'état de clôture uniquement si la période est clôturée (lecture seule) ou dans les 5 derniers jours du cycle en mode Essentiel.
  * Vérifier que la personnalisation `BudgetDashboardConfigSheet` reste cohérente avec les 3 sections restantes.
- [x] **2. Tiroir `BudgetToolsSheet` Catégorisé & Badges Contextuels (`frontend/src/features/budget/BudgetToolsSheet.tsx`) :**
  * Structurer le tiroir en **3 blocs lisibles** :
    * **Simuler & Comparer :** *Simulateur « Et si… ? »*, *Comparer 2 mois*.
    * **Bilans & Rituels :** *Bilan hebdomadaire* (badge discret `Nouveau` si disponible), *Clôturer le mois* (badge `Recommandé` si `daysRemaining <= 5` et période ouverte), *Eparnio Wrapped* (badge `Annuel` en décembre/janvier).
    * **Données & Affichage :** *Import CSV/OFX*, *Exports PDF / CSV / JSON*, *Mode Essentiel / Détaillé*, *Personnaliser les widgets*.
  * Conserver une compatibilité complète modes clair/sombre et zones tactiles `≥ 44×44 px`.
- [x] **3. Priorisation Stricte du Bandeau Contextuel & Indicateur sur le Bouton Outils (`progressiveDisclosure.ts`, `BudgetSubViewSwitcher.tsx`, `BudgetSynthesisSection.tsx`) :**
  * Enrichir `selectTopBudgetBanner` avec un ordre de priorité strict pour n'afficher **qu'un seul bandeau** au-dessus de la synthèse :
    1. Checklist de démarrage (tant que le 1er budget n'est pas configuré),
    2. Clôture de mois (`daysRemaining <= 5` et période non clôturée),
    3. Anomalie de dépense non ignorée,
    4. Bilan annuel *Wrapped* (uniquement en décembre/janvier, masquable pour l'année),
    5. Nudge contextuel secondaire.
  * Afficher un indicateur discret sur le bouton d'accès à `BudgetToolsSheet` dans `BudgetSubViewSwitcher.tsx` lorsqu'un rituel est recommandé (clôture à J-5 ou Wrapped annuel) ou qu'un layout personnalisé est actif.
- [x] **4. Traductions FR/EN & Tests de Non-Régression (`locales/fr.ts`, `locales/en.ts`, `progressiveDisclosure.test.tsx`, `budgetToolsSheet.test.tsx`, `analytics.test.tsx`) :**
  * Ajouter les libellés FR/EN des 3 catégories et des badges contextuels (`Recommandé`, `Annuel`, `Nouveau`).
  * Mettre à jour et compléter les tests unitaires sur `selectTopBudgetBanner` (priorité Clôture/Wrapped), `BudgetToolsSheet` (catégories + badges contextuels) et `MonthlyInsights` (3 onglets `Essentiel` / `Santé` / `Tendances`).
  * Valider par `npm run typecheck && npm run test:coverage && npm run build`.


---


````

---

## `package.json`

```json
{
  "name": "eparnio",
  "version": "0.24.0",
  "private": true,
  "description": "Orchestrateur racine pour l'application Eparnio (Frontend React + Backend Express/MongoDB)",
  "scripts": {
    "dev": "concurrently -n API,WEB -c blue,magenta \"npm run dev --prefix backend\" \"npm run dev --prefix frontend\"",
    "build": "npm run build --prefix backend && npm run build --prefix frontend",
    "typecheck": "npm run typecheck --prefix backend && npm run typecheck --prefix frontend",
    "test": "npm run test --prefix backend && npm run test --prefix frontend",
    "test:coverage": "npm run test:coverage --prefix backend && npm run test:coverage --prefix frontend",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui"
  },
  "devDependencies": {
    "@playwright/test": "^1.65.2",
    "concurrently": "^9.1.2"
  }
}
```

---

## `playwright.config.ts`

```ts
import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.CI
);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: 'http://127.0.0.1:5174',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'fr-FR',
    ...devices['iPhone 13'],
    browserName: 'chromium',
  },
  webServer: [
    {
      command: 'PORT=4100 npx tsx src/e2eServer.ts',
      cwd: './backend',
      url: 'http://127.0.0.1:4100/api/health',
      reuseExistingServer: !isCI,
      timeout: 30_000,
    },
    {
      command: 'VITE_PORT=5174 VITE_API_PROXY_TARGET=http://127.0.0.1:4100 npm run dev -- --host 127.0.0.1',
      cwd: './frontend',
      url: 'http://127.0.0.1:5174',
      reuseExistingServer: !isCI,
      timeout: 30_000,
    },
  ],
});

```
