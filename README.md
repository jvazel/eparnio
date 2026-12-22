<div align="center">
  <img src="frontend/public/icon.svg" alt="Logo Eparnio" width="84" />
  <h1>Eparnio</h1>
  <p><strong>Reprenez le contrôle de vos finances sans connecter votre banque.</strong></p>
  <p>Application Mobile-First (PWA) de gestion budgétaire personnelle et partagée, basée sur le <strong>Budget Base Zéro</strong> et la saisie proactive.</p>

  <p>
    <img src="https://img.shields.io/badge/version-0.24.1-7C3AED?style=flat-square" alt="Version 0.24.1" />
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
