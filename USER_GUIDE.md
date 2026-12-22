# 📖 Manuel Utilisateur — Eparnio

> **Version :** `0.24.1`  
> **Application :** Gestion budgétaire personnelle & partagée — Méthode **Budget Base Zéro**  
> **Philosophie :** 100 % gratuit, souverain, sans connexion bancaire et conçu pour la saisie rapide au pouce.

---

## 📑 Sommaire

1. [Bienvenue sur Eparnio](#1-bienvenue-sur-eparnio)
2. [Démarrer en 3 minutes](#2-démarrer-en-3-minutes)
3. [Comprendre l’interface](#3-comprendre-linterface)
4. [Gérer ses revenus, charges fixes et enveloppes](#4-gérer-ses-revenus-charges-fixes-et-enveloppes)
5. [Saisir une dépense en moins de 5 secondes](#5-saisir-une-dépense-en-moins-de-5-secondes)
6. [Rééquilibrer son budget (« Combler »)](#6-rééquilibrer-son-budget--combler-)
7. [Pilotage, prédictions & sérénité](#7-pilotage-prédictions--sérénité)
8. [Épargne, objectifs & patrimoine net](#8-épargne-objectifs--patrimoine-net)
9. [Règles automatiques & gains de temps](#9-règles-automatiques--gains-de-temps)
10. [Budget partagé (couple / colocation)](#10-budget-partagé-couple--colocation)
11. [Clôturer son mois & préparer le suivant](#11-clôturer-son-mois--préparer-le-suivant)
12. [Mode hors-ligne, confidentialité & sécurité](#12-mode-hors-ligne-confidentialité--sécurité)
13. [Raccourcis clavier & astuces](#13-raccourcis-clavier--astuces)

---

## 1. Bienvenue sur Eparnio

La plupart des applications de budget vous montrent où est parti votre argent **après coup**. Eparnio fonctionne à l’inverse : chaque euro reçoit une **mission précise avant d’être dépensé**.

```mermaid
flowchart LR
  R["💰 Revenus du mois"] --> F["🏠 Charges fixes"]
  R --> E["✉️ Enveloppes variables"]
  R --> S["🎯 Épargne & projets"]
  F --> Z["✅ Restant à répartir : 0,00 €"]
  E --> Z
  S --> Z
```

> [!TIP]
> **La règle d’or :** `Revenus − Charges fixes − Enveloppes − Épargne = 0,00 €`.  
> Tant que ce compteur n’est pas à zéro, il reste de l’argent sans mission — ou un léger dépassement à ajuster.

---

## 2. Démarrer en 3 minutes

```mermaid
flowchart TD
  A["Créer son compte\n(Email + mot de passe)"] --> B["Choisir son jour de paie\n(ex. 1er ou 28 du mois)"]
  B --> C["Indiquer ses revenus\net charges fixes"]
  C --> D["Créer ses premières enveloppes\n(Courses, Sorties, Transport…)"]
  D --> E["Atteindre 0,00 €\nrestant à répartir"]
  E --> F["Saisir ses dépenses\nau fil de l’eau"]
```

1. **Inscrivez-vous** (aucune donnée bancaire n’est jamais demandée).
2. **Enregistrez votre clé de récupération** proposée lors de la création du compte (elle permet de retrouver l’accès si vous oubliez votre mot de passe).
3. **Suivez l’assistant de démarrage** pour définir votre cycle budgétaire et vos premiers montants.

---

## 3. Comprendre l’interface

L’application est organisée autour de **4 onglets symétriques** et d’un **bouton central `(+)`** accessible au pouce :

```mermaid
flowchart TB
  Top["Barre supérieure\nAvatar · Budget actif · Recherche 🔍 · Mode Discret · Espaces"]
  Period["Sélecteur de période\n‹ Mois Année › (glisser gauche/droite)"]
  Main["Écran actif"]
  Nav["Barre de navigation inférieure\nBudget  ·  Enveloppes  ·  ( + )  ·  Fixes  ·  Épargne"]

  Top --> Period --> Main --> Nav
```

| Onglet | À quoi il sert |
| :--- | :--- |
| **Budget** | Votre tableau de bord quotidien (`Aujourd’hui`, `Synthèse`, `Calendrier`) et le réservoir **Revenus du mois** en haut de l’écran. |
| **Enveloppes** | Vos budgets variables du quotidien (Courses, Restaurants, Loisirs…). |
| **(+)** *(bouton central)* | **Tap court :** ajouter rapidement une dépense ou un élément de l’onglet actif. **Appui long :** menu radial (**Dicter**, **Scanner**, **Transférer**). |
| **Fixes** | Vos charges récurrentes (loyer, factures, assurances) et vos **abonnements**. |
| **Épargne** | Vos **Objectifs** de financement et votre **Patrimoine net** (actifs − passifs). |

---

## 4. Gérer ses revenus, charges fixes et enveloppes

### Revenus du mois
Ouvrez l’onglet **Budget**, puis touchez le réservoir **Revenus du mois** en haut de l’écran pour ajouter, modifier ou pointer (`✓`) vos entrées d’argent.

### Charges fixes & abonnements
* Activez **Récurrent** pour qu’une charge soit reconduite automatiquement chaque mois.
* Activez **Abonnement** pour visualiser son coût annuel et simuler l’économie réalisée en cas de résiliation.
* Touchez la coche **`✓`** dès qu’un prélèvement est réellement passé sur votre compte.

### Enveloppes variables
Chaque enveloppe affiche en un coup d’œil ce qu’il vous **reste à dépenser** avant la fin du cycle. Vous pouvez activer le **report de solde** (*rollover*) dans les réglages d’une enveloppe pour conserver un excédent le mois suivant.

---

## 5. Saisir une dépense en moins de 5 secondes

```mermaid
flowchart LR
  S["Bouton ( + )"] --> M1["Saisie tactile\n(pavé + calculatrice 12+8)"]
  S --> M2["Appui long → Dicter\n(dictée vocale locale)"]
  S --> M3["Appui long → Scanner\n(lecture photo locale)"]
  M1 --> C["Catégorisation suggérée\n& validation"]
  M2 --> C
  M3 --> C
```

* **Options avancées (repliées par défaut) :**
  * **Date personnalisée** (ou saisie directe depuis une case du `Calendrier`).
  * **Remboursement attendu** : si vous avancez des frais (mutuelle, ami, frais pro), marquez la dépense *Remboursement attendu*. Dès réception, votre enveloppe d’origine est recréditée sans fausser vos revenus.
  * **Fractionner (Split)** : répartir un seul ticket (ex. supermarché) entre plusieurs enveloppes.
  * **Notes & `#tags`** : retrouver facilement tous les achats liés à un projet (ex. `#vacances`, `#travaux`).

> [!NOTE]
> **Une erreur ?** Un bandeau **« Annuler »** apparaît pendant 5 secondes après une suppression ou une duplication.

---

## 6. Rééquilibrer son budget (« Combler »)

Dépasser une enveloppe arrive à tout le monde. Au lieu de culpabiliser, utilisez le bouton **Combler** :

```mermaid
flowchart LR
  O["Enveloppe dépassée\n(ex. Restaurants −40 €)"] --> Solver["Suggestion optimale"]
  Solver --> S1["Passe 1 : Excédent sûr\n(enveloppes avec marge projetée)"]
  Solver --> S2["Passe 2 : À surveiller\n(seulement si nécessaire)"]
  S1 --> Done["Budget toujours équilibré à 0 €"]
  S2 --> Done
```

* Les charges fixes et l’épargne ne sont **jamais prélevées par défaut**.
* Vous pouvez valider la suggestion en **1 tap** ou choisir manuellement une autre enveloppe source.

---

## 7. Pilotage, prédictions & sérénité

Ouvrez **Budget → Outils → Prédictions & Calibrage** pour accéder au hub unifié :

| Onglet | Ce que vous y voyez |
| :--- | :--- |
| **Atterrissage** | Votre reste à vivre projeté en fin de mois et les enveloppes à risque de dépassement (avec raccourci **Combler**). |
| **Calibrage** | Plafonds suggérés à partir de votre historique réel, applicables en 1 tap. |
| **Revenus** | Fourchette de revenus (*prudent / médian / optimiste*) et dépenses récurrentes cachées détectées. |
| **Dérives** | Alertes discrètes : hausses de prix sur abonnements, micro-dépenses cumulées (*Effet Latte*), et dépenses inhabituelles dans leur contexte (semaine vs week-end). |
| **Habitudes** | **Mois de survie (*Runway*)**, testeur **« Puis-je acheter X avant la fin du cycle ? »**, jours de pic, enveloppes consommées tôt (`J1–J10`), lissage saisonnier conseillé et délais moyens de remboursement. |

> [!TIP]
> **Principe de surface calme :** ces analyses restent volontairement silencieuses lorsqu’il n’y a rien d’anormal ou pas encore assez d’historique.

---

## 8. Épargne, objectifs & patrimoine net

* **Objectifs d’épargne :** suivez chaque projet grâce à une barre segmentée en **4 paliers (`25 % · 50 % · 75 % · 100 %`)**.
* **Transfert depuis une enveloppe :** en fin de mois, transférez facilement le restant d’une enveloppe vers un objectif d’épargne.
* **Patrimoine net (`Actifs − Passifs`) :** suivez vos comptes bancaires, livrets et crédits dans la sous-vue **Patrimoine**. Un objectif lié à un compte n’est jamais compté deux fois.

---

## 9. Règles automatiques & gains de temps

* **Auto-catégorisation évolutive :** Eparnio apprend progressivement de vos habitudes et pré-sélectionne l’enveloppe la plus probable lors de la saisie (toujours modifiable en 1 tap).
* **Règles personnalisées (*Payee Rules*) :** dès qu’un commerçant revient régulièrement sur la même enveloppe, l’écran de gestion des règles vous propose de **créer la règle en 1 tap**.
* **Import CSV / OFX :** importez vos relevés bancaires depuis les paramètres du budget (onglet *Données*).
* **Scénarios de budget :** préparez des modèles (*Mois normal*, *Vacances*, *Mois serré*) applicables rapidement.

---

## 10. Budget partagé (couple / colocation)

1. Créez un nouvel espace de type **Partagé** depuis l’icône **Espaces** en haut à droite.
2. Générez un **lien ou QR Code d’invitation** (valable 24 h).
3. Choisissez le rôle de chaque membre (**Éditeur** ou **Lecteur**).
4. Profitez des **pastilles de couleur** (*qui a payé quoi*), du **calculateur 50/50 ou Prorata** et de la **synchronisation en temps réel**.

---

## 11. Clôturer son mois & préparer le suivant

```mermaid
flowchart LR
  B["1. Bilan du mois\n(entrées, sorties, épargne)"] --> S["2. Répartir le surplus\n(vers épargne ou report)"]
  S --> N["3. Aperçu du mois suivant\n(calibrage + lissage saisonnier)"]
  N --> L["🔒 Mois clôturé\n(rouvrable en 1 tap)"]
```

En fin de cycle, ouvrez **Budget → Outils → Clôturer le mois** :
* L’assistant vous permet d’appliquer en 1 tap les **plafonds calibrés** selon votre historique.
* Si votre historique révèle des mois à tension (rentrée, fêtes, vacances), il vous propose d’**inclure le lissage saisonnier** recommandé.
* Une période clôturée passe en lecture seule, mais peut être **rouverte à tout moment** en 1 tap.

---

## 12. Mode hors-ligne, confidentialité & sécurité

* **Mode hors-ligne :** consultez votre budget et saisissez vos dépenses même sans réseau (métro, avion). Elles se synchronisent automatiquement dès le retour de la connexion.
* **Mode Discret (`Alt + H` sur ordinateur) :** floute instantanément tous les montants à l’écran pour consulter votre budget en public.
* **Sécurité :** verrouillage biométrique (Face ID / empreinte selon l’appareil) et clé de récupération personnelle.
* **Exports complets :** exportez vos données en **JSON**, **CSV** ou **PDF** à tout moment depuis les paramètres.

---

## 13. Raccourcis clavier & astuces

| Raccourci / Geste | Action |
| :--- | :--- |
| **`⌘K`** *(ou `Ctrl+K`)* | Ouvrir la recherche rapide & les actions express. |
| **`Alt + H`** | Activer / désactiver le Mode Discret (flouter les montants). |
| **Appui long sur `(+)`** | Ouvrir le menu radial (**Dicter**, **Scanner**, **Transférer**). |
| **Glisser sur le mois** | Passer au mois précédent ou suivant. |
| **Tirer vers le bas** | Rafraîchir les données sur mobile (*Pull-to-Refresh*). |
| **Calculatrice intégrée** | Taper directement `12+8` ou `45-5` sur le pavé numérique. |

> [!TIP]
> **Réafficher les astuces contextuelles :** si vous souhaitez revoir les petits conseils d’aide à la découverte, utilisez **« Réafficher les astuces »** dans votre **Profil**.
