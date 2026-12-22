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

---

## Étape 191 : Hub Unifié « Pilotage & Prédictions » — Centralisation UX, Actions 1-Tap & Optimisation du Cache *(100 % Frontend)*

> **Objectif :** Rassembler toute l’intelligence prédictive d’Eparnio (Atterrissage, Dérives silencieuses et Habitudes & rythme) dans **un seul hub lisible à 3 vues** sans ajouter d’onglet à `BottomNav`, désencombrer `BudgetToolsSheet` pour qu’il redevienne un menu d’actions rapide, et rendre chaque insight immédiatement actionnable en 1 tap.

- [x] **1. Refactorisation de `PredictionsSheet.tsx` en Hub à 3 Onglets Segmentés :**
  * Ajouter une barre segmentée compacte en haut du tiroir (compatible `prefers-reduced-motion`, modes clair/sombre et FR/EN) :
    1. **`Atterrissage`** *(existant)* : projection fin de mois, risque de dépassement et bouton `Combler` (solveur optimal backend).
    2. **`Dérives`** : déplacer `SilentDriftsCard` depuis `BudgetToolsSheet` (dérives de prix, clusters *Effet Latte*, outliers IQR) avec un état vide positif et discret si aucune alerte.
    3. **`Habitudes`** : déplacer `BehavioralInsightsCard` depuis `BudgetToolsSheet` (jours de pic, enveloppes *front-loaded*, *sinking fund* saisonnier et délais de remboursement).
  * Conserver la compatibilité avec le **Mode Discret** (`.privacy-amount`) et `tabular-nums`.
- [x] **2. Allègement de `BudgetToolsSheet.tsx` & Signalement Discret (*Just-in-Time*) :**
  * Retirer `SilentDriftsCard` et `BehavioralInsightsCard` du haut de `BudgetToolsSheet` pour retrouver un menu d’actions court et rapide.
  * Afficher un **badge numérique ambre discret** sur la ligne d’entrée **« Pilotage & Prédictions »** uniquement lorsqu’au moins 1 alerte active existe (dérive de prix ou risque de dépassement).
- [x] **3. Actions Concrètes en 1 Tap sur les Cartes :**
  * **Lissage saisonnier** → bouton **« Créer l’enveloppe »** (pré-remplie avec la mensualité conseillée).
  * **Dérive de prix** → bouton **« Voir la charge »** (bascule vers l’onglet `Fixes`).
  * **Cluster *Effet Latte*** → bouton **« Filtrer »** (ouvre la recherche `⌘K` pré-remplie sur le mot-clé du cluster).
  * **Outlier contextuel** → action **« Ignorer »** (masquage local persistant par transaction ID) ou tap pour inspecter.
- [x] **4. Optimisation du Cache TanStack Query & Validation :**
  * Passer le `staleTime` des requêtes `silent-drifts` et `behavioral-insights` à **`5 min`** (`300_000 ms`) pour éviter les requêtes redondantes.
  * Valider par `npm --prefix frontend run typecheck`, tests unitaires ciblés (`PredictionsSheet.test.tsx`) et `npm --prefix frontend run build`.

---

## Étape 192 : Score de Résilience (*Runway*) & Capacité d’Achat en Temps Réel *(Backend + Frontend)*

> **Objectif :** Ajouter deux indicateurs d’aide à la décision **100 % côté backend, déterministes et explicables** (sans dépendance IA externe) intégrés directement dans le hub `PredictionsSheet` : le nombre de **mois de survie (*Runway*)** couvert par l’épargne liquide et la **capacité d’achat sûre avant la fin du cycle** (*« Puis-je acheter X aujourd’hui ? »*).

- [x] **1. Backend — Service de Résilience (`resilience.service.ts`) :**
  * **`computeRunway({ liquidSavings, monthlyFixed, essentialVariablesMonthly })` :** calculer `runwayMonths = liquidSavings / monthlyMinimalCost` avec paliers (`< 1` critique, `1–3` fragile, `3–6` correct, `≥ 6` serein) et montant restant pour atteindre le prochain palier.
  * **`computeSafePurchaseCapacity({ currentBalance, remainingFixed, remainingVariableProjected, expectedReimbursementsBeforeEnd, flexibleRemaining, amount? })` :** calculer `safeMargin` (en intégrant uniquement les remboursements attendus estimés **avant** `endDate`) et retourner un verdict clair (`ok` / `tight` / `risk`) avec justification lisible.
- [x] **2. Backend — Endpoint REST & OpenAPI :**
  * Exposer `GET /api/budgets/:budgetId/periods/:periodId/resilience?checkAmount=...` protégé par `requireAuth` et `assertBudgetAccess`, validé par Zod et documenté dans `openapi.service.ts`.
- [x] **3. Frontend — Intégration dans `PredictionsSheet` :**
  * Ajouter `fetchResilienceMetrics(budgetId, periodId, checkAmount?)` dans `analytics.service.ts`.
  * Afficher la jauge **Mois de survie (*Runway*)** et le mini-testeur **« Tester un achat (€) »** (`OK` / `Serré` / `Risque`) dans le hub `PredictionsSheet` (`tabular-nums`, `.privacy-amount`, thèmes clair/sombre et FR/EN).
- [x] **4. Tests & Validation (`resilience.service.test.ts`, `typecheck`, `test`, `build`) :**
  * Couvrir la division par zéro (`monthlyMinimalCost === 0`), les 4 paliers de *Runway*, les 3 verdicts d’achat (`ok`, `tight`, `risk`) et l’exclusion des remboursements attendus après fin de cycle.
  * Valider par `npm run typecheck`, tests backend/frontend et `npm run build`.
