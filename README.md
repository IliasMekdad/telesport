# TéléSport - Historique des Jeux Olympiques

Un site en React + TypeScript qui montre les résultats des pays aux Jeux Olympiques.

* **La page d'accueil** (`/`) : le nombre de JO, le nombre de pays et un camembert des médailles par pays.
* **La page d'un pays** (`/country/:id`) : son nombre de participations, ses médailles, ses athlètes et une courbe de ses médailles par année.
* **La page 404** : si l'adresse ou le pays n'existe pas.

## Ce qu'il faut avoir

* Node.js 22 (LTS) ou plus récent
* npm (installé avec Node.js)

## Installer le projet

Dans un terminal, à la racine du projet :

```bash
npm install
```

## Lancer le projet

```bash
npm run dev
```

Ensuite, ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.

## Les autres commandes

```bash
npx tsc --noEmit   # vérifie qu'il n'y a pas d'erreur TypeScript
npm run lint       # vérifie la qualité du code
npm run build      # crée la version finale du site
```

## Comment le projet est rangé

```
src/
  ├── models/      -> la description des données (types TypeScript)
  ├── hooks/       -> le hook useData (les données et le chargement)
  ├── constants/   -> les couleurs des graphiques
  ├── utils/       -> le petit plugin pour les noms autour du camembert
  ├── components/  -> les morceaux d'affichage réutilisables
  ├── pages/       -> les pages : accueil, page d'un pays, 404
  ├── App.tsx      -> les routes
  └── index.css    -> le style
```

Tout est expliqué en détail dans [ARCHITECTURE.md](./ARCHITECTURE.md). Mon analyse du code de départ est dans [notes-architecture.md](./notes-architecture.md).

## Mes choix techniques

* **Toutes les données passent par le hook `useData`.** Il n'y a aucun tableau de données dans les composants. Pour brancher une vraie API plus tard, il suffira de changer ce hook.
* **Composants smart / dumb** : les pages vont chercher les données, les composants les affichent.
* **On retrouve un pays avec son id** : `/country/:id`.
* **CSS classique** (j'ai enlevé Tailwind) et un site qui s'adapte à l'ordinateur, à la tablette et au téléphone.
* **TypeScript sans `any`.**

## Les outils utilisés

* React 19, TypeScript, Vite
* React Router (pour passer d'une page à l'autre)
* Chart.js avec react-chartjs-2 (pour les graphiques)

## Les données

Les données sont des fausses données (mock), écrites dans `src/hooks/useData.ts`.
