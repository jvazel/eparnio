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
