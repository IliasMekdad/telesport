# TéléSport - Jeux Olympiques

Application React + TypeScript pour visualiser les performances des pays aux Jeux Olympiques.

* **Tableau de bord** (`/`) : nombre de JOs, nombre de pays et camembert des médailles par pays.
* **Détail d'un pays** (`/country/:id`) : participations, médailles, athlètes et courbe des médailles par année.

## Prérequis

* Node.js 22 LTS ou plus
* npm

## Installation

```bash
npm install
```

## Lancer le projet

```bash
npm run dev
```

L'application est disponible sur [http://localhost:5173](http://localhost:5173).

## Autres commandes

```bash
npx tsc --noEmit   # vérifie les types TypeScript
npm run lint       # vérifie la qualité du code
npm run build      # crée la version de production
```

## Structure

```
src/
  ├── models/      -> interfaces TypeScript
  ├── hooks/       -> hook useData (données + chargement)
  ├── constants/   -> constantes (couleurs des graphiques)
  ├── utils/       -> plugin pour écrire les noms autour du camembert
  ├── components/  -> composants d'affichage réutilisables
  ├── pages/       -> pages DashboardPage et CountryDetailPage
  ├── App.tsx      -> routes
  └── index.css    -> styles
```

Le détail de l'architecture est expliqué dans [ARCHITECTURE.md](./ARCHITECTURE.md).

## Décisions

* **Données centralisées** dans le hook `useData` : aucun tableau en dur dans les composants. Il suffira de changer ce hook pour brancher une vraie API.
* **Composants smart / dumb** : les pages récupèrent les données, les composants affichent.
* **Navigation par identifiant unique** : `/country/:id`.
* **CSS classique** (Tailwind retiré) et design responsive (ordinateur, tablette, mobile).
* **TypeScript strict** sans `any`.
* **Interface en anglais**, comme les maquettes.

## Stack

* React 19, TypeScript, Vite
* React Router
* Chart.js (react-chartjs-2)

## Données

Les données sont simulées (mock) dans `src/hooks/useData.ts`.
