# Tickets Manage — Dashboard

[![CI](https://github.com/Tickets-management/ticket-manage-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/Tickets-management/ticket-manage-dashboard/actions/workflows/ci.yml)

Tableau de bord d'administration de la billetterie Tickets Manage : gestion des événements, des billets,
des réservations et des utilisateurs. Il consomme l'API REST
[`tickets-manage-api`](https://github.com/Tickets-management/tickets-manage-api) (Spring Boot + PostgreSQL).

| Dépôt | Rôle |
|-------|------|
| [`tickets-manage-api`](https://github.com/Tickets-management/tickets-manage-api) | API REST |
| [`tickets-management-ui`](https://github.com/Tickets-management/tickets-management-ui) | Site public (Next.js) |
| [`ticket-manage-dashboard`](https://github.com/Tickets-management/ticket-manage-dashboard) | Ce tableau de bord |

> Projet réalisé en 2025, mis à jour en 2026 (connexion à l'API sécurisée, corrections, dépendances, CI).
> L'état d'origine est conservé par le tag [`v1-2025`](https://github.com/Tickets-management/ticket-manage-dashboard/tree/v1-2025).

## Fonctionnalités

- **Connexion réservée aux administrateurs** : jeton JWT de l'API envoyé à chaque requête, retour automatique à la
  page de connexion quand la session expire. Un compte non administrateur est refusé.
- **Événements** : liste paginée et triable, recherche par titre, filtres par statut et par lieu ; création
  (en brouillon), modification, publication ou annulation en un clic, suppression simple ou multiple.
- **Billets** : prix en ariary, places disponibles, limite par personne, billets vendus ; modification.
- **Réservations** : liste triable, changement de statut (en attente, validée, annulée, archivée).
- **Utilisateurs** : liste, recherche par nom, changement de rôle.
- **Tableau de bord** : indicateurs clés (événements, places en vente, réservations, montant réservé, utilisateurs),
  places restantes par événement, réservations par statut, prochains événements publiés.
- **Mode clair et mode sombre**, interface en **français**, utilisable sur mobile.

## Stack

React 19 · TypeScript · Vite · React Admin 5 · Material UI · Recharts · axios · ESLint · GitHub Actions · Render

Le design s'inspire de [Horizon UI](https://github.com/horizon-ui/horizon-ui-chakra) (licence MIT) : police DM Sans,
violet `#422AFB`, cartes arrondies sans bordure, menu à barre verticale, page de connexion en deux colonnes. Il est
réimplémenté sous forme de thème Material UI pour React Admin (`src/theme/horizonTheme.ts`), sans reprise de code.

## Prérequis

- **Node.js 20.19+** (la CI utilise Node 24)
- L'API Tickets Manage accessible, avec l'origine du dashboard autorisée dans sa variable `CORS_ALLOWED_ORIGINS`
  (`http://localhost:5173` est autorisée par défaut).

## Lancement en local

```bash
npm install
cp .env.example .env.local   # puis renseigner l'URL de l'API
npm run dev                  # http://localhost:5173
```

| Variable | Rôle | Exemple / défaut |
|----------|------|------------------|
| `VITE_API_URL` | URL de l'API, sans `/` final | défaut `http://localhost:8080`, en ligne `https://tickets-manage-api.onrender.com` |

> Les variables `VITE_*` sont intégrées au code envoyé au navigateur : n'y mettre aucun secret.
> La connexion se fait avec un compte **ADMIN** de l'API (créé au démarrage de l'API via `ADMIN_EMAIL` /
> `ADMIN_PASSWORD`, ou promu par un autre administrateur).

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Vérification TypeScript et build de production (`dist/`) |
| `npm run lint` | Analyse statique (ESLint) |
| `npm run preview` | Prévisualise le build de production |

## Intégration continue

À chaque push et pull request sur `main` et `dev`, la CI GitHub Actions ([`ci.yml`](.github/workflows/ci.yml))
vérifie les dépendances (`npm audit`), lance le lint, la vérification TypeScript et le build. Sur `main`, une fois ces
étapes réussies, elle déclenche le déploiement sur Render.

## Déploiement (Render — Static Site)

Mise en place, une seule fois :

1. Sur Render : **New → Static Site**, choisir ce dépôt, branche `main`.
2. **Build Command** : `npm ci && npm run build` — **Publish Directory** : `dist`.
3. **Environment** : `VITE_API_URL=https://tickets-manage-api.onrender.com`.
4. **Settings → Auto-Deploy** : `Off` (c'est la CI qui déploie, après le lint et le build), puis copier l'URL du
   **Deploy Hook** et l'ajouter comme secret GitHub `RENDER_DEPLOY_HOOK_URL` :
   `gh secret set RENDER_DEPLOY_HOOK_URL -R Tickets-management/ticket-manage-dashboard`.
5. Côté API, ajouter l'URL du dashboard (ex. `https://ticket-manage-dashboard.onrender.com`) à
   `CORS_ALLOWED_ORIGINS`.

Tant que le secret n'est pas défini, l'étape de déploiement est ignorée (avec un avertissement) sans faire échouer la CI.

## Structure

```
src/
├── api/          # Client HTTP (URL de l'API, jeton JWT, erreurs) et session
├── provider/     # Fournisseurs React Admin : authentification et données par ressource
├── layout/       # Mise en page (menu, barre du haut) et page de connexion
├── screen/       # Écrans : dashboard, events, tickets, reservations, users
├── theme/        # Thème inspiré d'Horizon UI (clair et sombre)
├── i18n/         # Traduction française
├── data-provider.ts  # Aiguillage des appels vers le fournisseur de chaque ressource
└── App.tsx       # Déclaration des ressources
```
