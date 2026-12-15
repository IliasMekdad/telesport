# Architecture front-end - TéléSport

Ce document explique comment le projet est organisé, pour qu'un nouveau développeur puisse s'y retrouver rapidement.

## 1. Arborescence

```
src/
  ├── models/
  │     └── olympics.ts           -> interfaces Participation, Olympic, Indicator
  ├── hooks/
  │     └── useData.ts            -> données simulées, chargement, erreurs, calculs
  ├── constants/
  │     └── chartColors.ts        -> couleurs des graphiques
  ├── utils/
  │     └── pieLabelsPlugin.ts    -> noms des pays autour du camembert
  ├── components/                 -> composants "dumb" (affichage)
  │     ├── HeaderComponent.tsx   -> titre + liste d'indicateurs (réutilisable)
  │     ├── IndicatorCard.tsx     -> une carte indicateur (libellé + valeur)
  │     ├── MedalChart.tsx        -> camembert des médailles par pays
  │     ├── MedalLineChart.tsx    -> courbe des médailles par année
  │     ├── BackButton.tsx        -> bouton "Retour" vers le tableau de bord
  │     ├── Loader.tsx            -> écran de chargement
  │     └── StatusMessage.tsx     -> message "Aucune donnée" / erreur
  ├── pages/                      -> composants "smart" (pages conteneurs)
  │     ├── DashboardPage.tsx     -> page d'accueil
  │     ├── CountryDetailPage.tsx -> page détail d'un pays
  │     └── NotFoundPage.tsx      -> page d'erreur 404
  ├── App.tsx                     -> routes
  ├── main.tsx                    -> point d'entrée React
  └── index.css                   -> styles (CSS classique + responsive)
```

## 2. Les routes

| Route          | Page                | Rôle                                           |
| -------------- | ------------------- | ---------------------------------------------- |
| `/`            | `DashboardPage`     | Vue d'ensemble : indicateurs + camembert        |
| `/country/:id` | `CountryDetailPage` | Détail d'un pays : indicateurs + courbe         |
| `*`            | `NotFoundPage`      | Page 404 + bouton retour                       |

Un pays est toujours retrouvé grâce à son **identifiant unique** (`id`), jamais grâce à son nom.

## 3. Les composants

### Composants "smart" (pages)

Ils récupèrent les données avec le hook `useData`, préparent les indicateurs et assemblent les composants d'affichage.

* **DashboardPage** : affiche le `HeaderComponent` (nombre de JOs, nombre de pays), le camembert et des liens vers chaque pays. Un clic sur une part du camembert ouvre `/country/:id`.
* **CountryDetailPage** : lit l'`id` dans l'URL, retrouve le pays, puis affiche le `HeaderComponent` (participations, médailles, athlètes) et la courbe. Si l'`id` n'existe pas, l'utilisateur est redirigé vers la page 404.

### Composants "dumb" (affichage)

Ils reçoivent leurs données en **props** et ne font que de l'affichage.

* **HeaderComponent** : composant réutilisable sur les deux pages. Il affiche un titre et parcourt la liste d'indicateurs avec `.map()`.
* **IndicatorCard** : affiche un indicateur (libellé + valeur).
* **MedalChart** / **MedalLineChart** : graphiques Chart.js. Ils ont une description texte (`aria-label`) pour les lecteurs d'écran.
* **BackButton**, **Loader**, **StatusMessage** : navigation et états de la page (chargement, vide, erreur).

## 4. Le Custom Hook `useData`

`src/hooks/useData.ts` est le **seul endroit** qui donne accès aux données. Aucun tableau de données n'est écrit dans les composants.

Il renvoie :

* `olympics` : la liste des pays ;
* `loading` : `true` pendant le chargement ;
* `error` : un message si le chargement échoue ;
* `getOlympicById(id)` : retrouve un pays avec son identifiant.

Le fichier contient aussi les calculs, sortis de l'affichage : `getTotalMedals`, `getTotalAthletes` et `getEditionsCount`.

## 5. États de l'interface

* **Chargement** : `Loader` (spinner) tant que `loading` vaut `true`.
* **Vide** : `StatusMessage` avec « Aucune donnée ».
* **Erreur** : `StatusMessage` avec un message clair et un bouton retour.
* **Id invalide ou adresse inconnue** : redirection vers `NotFoundPage` (404) avec un bouton retour.

## 6. Préparation à un back-end / API

Aujourd'hui, `useData` utilise des données simulées et la fonction `fetchOlympics()` fait semblant d'appeler un serveur (attente de 500 ms).

Pour brancher une vraie API REST, il suffira de remplacer le contenu de `fetchOlympics()` par un `fetch()` vers l'API. Les pages et les composants n'auront pas besoin d'être modifiés, car ils passent tous par `useData` et gèrent déjà le chargement et les erreurs.

## 7. Choix techniques

* **TypeScript strict**, aucun `any` : les données sont décrites dans `models/`.
* **Un composant par fichier**, fichiers courts (moins de 300 lignes).
* **CSS classique** dans `index.css`, avec 3 tailles d'écran : ordinateur (≥ 1200px), tablette (768–1199px) et mobile (≤ 767px).
* **Accessibilité de base** : focus visible, `aria-label` sur le bouton retour et les graphiques, liens clavier vers chaque pays.
* **Noms des pays autour du camembert** avec un petit plugin Chart.js (`utils/pieLabelsPlugin.ts`), comme sur la maquette.
