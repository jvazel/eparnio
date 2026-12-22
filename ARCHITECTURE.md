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

---

## Architecture des Moteurs Prédictifs & d'Intelligence (`v0.24.1`)

Tous les algorithmes analytiques et prédictifs s'exécutent **100 % côté backend en TypeScript pur** (déterministes, explicables, sans API IA externe) avec MongoDB comme source de vérité multi-appareils.

```mermaid
flowchart LR
  subgraph UI["Frontend (React + TanStack Query)"]
    PS["PredictionsSheet\n(Hub 5 onglets)"]
    CO["CoverOverspendSheet\n(Combler)"]
    AE["AddExpenseSheet\n(Saisie rapide)"]
    PR["PayeeRulesSheet\n(Règles auto)"]
    MC["MonthClosingWizard\n(Clôture M+1)"]
  end

  subgraph API["Backend REST (/api) — Auth + Zod + OpenAPI 3.1.0"]
    P1["prediction.service.ts\nAtterrissage · Calibrage · Récurrences"]
    P2["rebalanceSolver.service.ts\nGlouton 2 passes (safe / watch)"]
    P3["smartCategorizer.service.ts\nPayeeRule → Naïve Bayes"]
    P4["silentDrift.service.ts\nEffet Latte · Dérive prix · IQR"]
    P5["behavioralInsights.service.ts\nRythme · Saisonnalité · Délais"]
    P6["resilience.service.ts\nRunway · Capacité d'achat"]
  end

  PS --> P1
  PS --> P4
  PS --> P5
  PS --> P6
  CO --> P2
  AE --> P3
  PR --> P3
  MC --> P1
  MC --> P5
```

---

## Flux de Données Temps Réel, Hors-Ligne & Sécurité

```mermaid
sequenceDiagram
  participant C as Client PWA (React + IDB)
  participant Q as File Hors-Ligne (userId)
  participant A as API Express (JWT HttpOnly + CSRF)
  participant DB as MongoDB
  participant SSE as Canal SSE Partagé

  C->>A: POST /api/... (Cookie HttpOnly + X-Idempotency-Key)
  alt Réseau disponible
    A->>DB: Validation Zod + Persistance atomique
    DB-->>A: Document enregistré
    A-->>C: 201 Created
    A-->>SSE: Diffusion événement temps réel
  else Hors-ligne
    C->>Q: Mise en file locale isolée par userId
    Note over Q: Rejeu automatique au retour du réseau\n(conflits 4xx isolés sans bloquer la file)
  end
```

---

## Référentiel Contrat API — Swagger / OpenAPI 3.1.0 (`/api/docs`)

Le contrat vivant est généré par `backend/src/services/openapi.service.ts` et exposé via `/api/docs`.

| Domaine | Méthode | Endpoint | Rôle |
| :--- | :--- | :--- | :--- |
| **Enveloppes** | `GET` | `/periods/{periodId}/envelopes/{id}/rebalance-suggestion` | Plan optimal de rééquilibrage (solveur *Combler*, 2 passes). |
| **Catégorisation** | `POST` | `/budgets/{budgetId}/categorize-suggest` | Suggestion d’enveloppe (`PayeeRule` → Naïve Bayes multinomial). |
| **Règles** | `GET` | `/budgets/{budgetId}/payee-rules/suggestions` | Motifs récurrents (`≥ 2` occurrences) sans règle active. |
| **Prédictions** | `GET` | `/budgets/{budgetId}/periods/{periodId}/predictions` | Atterrissage fin de mois, calibrage Base Zéro, revenus variables. |
| **Dérives** | `GET` | `/budgets/{budgetId}/periods/{periodId}/silent-drifts` | Clusters *Effet Latte*, dérives de prix, outliers contextuels IQR. |
| **Habitudes** | `GET` | `/budgets/{budgetId}/periods/{periodId}/behavioral-insights` | Jours de pic, enveloppes *front-loaded*, *sinking fund*, délais de remboursement. |
| **Résilience** | `GET` | `/budgets/{budgetId}/periods/{periodId}/resilience` | *Runway* (mois de survie) et capacité d’achat (`?checkAmount=...`). |

> **Notes développeur :**
> * Tous les endpoints ci-dessus exigent `requireAuth` (cookie `HttpOnly` JWT `access`) et `assertBudgetAccess`.
> * Les délais de remboursement exploitent le champ dédié `Transaction.reimbursedAt` (renseigné automatiquement par `updateTransaction` et `recordReimbursement`, avec fallback sur `updatedAt` pour l’historique antérieur).
> * Les bundles `notebooklm-export/*.md` sont régénérés à tout moment via `node scripts/export-notebooklm.mjs` (en excluant automatiquement `DEPLOY_GUIDE.md`).
