# 📋 Cahier des Charges & Spécifications Produit (PRD) — Eparnio

> **Version :** `0.24.1` (Étapes 1 à 192 réalisées)  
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
