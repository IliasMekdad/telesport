# Notes d'architecture - Audit du starter code TéléSport

## 1. Constat général et dette technique

L'application actuelle fonctionne au premier abord, mais le code présente plusieurs limites importantes pour la maintenance et l'évolution future :

* **Composant monolithique :** Le fichier `App` concentre la quasi-totalité de l'application (près de 400 lignes). Il cumule le rendu visuel, la logique de calcul des médailles et la gestion de l'affichage.

* **Absence d'organisation modulaire :** Le dossier `src/` ne contient aucun sous-dossier structurel pour séparer les responsabilités (`components/`, `pages/`, `services/`).

* **Couplage fort des données :** La liste des pays et des médailles est codée en dur directement dans le composant d'affichage au lieu d'être externalisée dans un module de données ou un service.

* **Navigation absente :** Il n'existe aucun système de routage client permettant de basculer du dashboard vers la vue détaillée d'un pays sélectionné.

## 2. Risques identifiés

* **Évolutivité limitée :** L'ajout de nouvelles fonctionnalités (filtres, nouvelles pages) risque d'alourdir davantage le fichier principal et d'introduire des bugs.

* **Connexion API complexe :** Le format actuel ne sépare pas la couche d'accès aux données du rendu. Le passage futur à une API réelle demandera une refonte importante si les données ne sont pas isolées en amont.

* **Lisibilité et travail en équipe :** L'absence de composants découpés rend la relecture et les tests particulièrement difficiles.

## 3. Nouvelle architecture (Étape 2)

### Arborescence

```
src/
  ├── models/
  │     └── olympics.ts            -> interfaces Country, Participation, IndicatorItem
  ├── hooks/
  │     └── useOlympicsData.ts     -> données mockées + calculs + accès par id
  ├── components/                  -> composants "dumb" (affichage uniquement)
  │     ├── IndicatorCard.tsx      -> carte indicateur réutilisable
  │     ├── MedalChart.tsx         -> camembert des médailles (page d'accueil)
  │     └── MedalLineChart.tsx     -> courbe des médailles (page pays)
  ├── pages/                       -> composants "smart" (récupèrent les données)
  │     ├── HomePage.tsx           -> page d'accueil
  │     └── CountryDetailPage.tsx  -> page détail d'un pays
  ├── App.tsx                      -> routes uniquement
  ├── main.tsx
  └── index.css                    -> CSS classique
```

### Rôle de chaque dossier

* `models/` : les interfaces TypeScript qui décrivent les données. Elles remplacent tous les `any`.
* `hooks/` : **tous les accès aux données passent par ici**. Le hook `useOlympicsData` fournit la liste des pays, un état `loading` et la fonction `getCountryById`. Les calculs (total médailles, total athlètes, nombre d'éditions) sont aussi ici, en dehors du JSX.
* `components/` : composants **dumb**. Ils reçoivent leurs données en props et ne font que de l'affichage.
* `pages/` : composants **smart**. Ils appellent le hook, préparent les données et assemblent les composants.

### Patterns choisis

* **Custom Hook** pour la logique et les données (séparation component / hook).
* **Smart / Dumb components** pour séparer la logique de l'affichage.
* **Un composant par fichier**, nommé comme le fichier.
* **Composant réutilisable** `IndicatorCard` affiché avec `.map()` au lieu de cartes dupliquées.
* **Routage par identifiant unique** : `/country/:id`, on retrouve toujours un pays avec son `id`.

### Intégration future d'un back-end

Aujourd'hui, les données sont mockées dans le hook. Le jour où une API REST est disponible, seul l'intérieur de `useOlympicsData` change (un `fetch` à la place des données en dur). Les pages et les composants n'ont pas besoin d'être modifiés, car ils passent toujours par le hook.

## 4. Refactorisation réalisée (Étape 3)

* Découpage de `App.tsx` : il ne contient plus que les routes `/` et `/country/:id`.
* Création des interfaces dans `models/olympics.ts` : plus aucun `any`.
* Données et calculs déplacés dans `hooks/useOlympicsData.ts`, avec un état `loading` dédié.
* Création de `IndicatorCard`, `MedalChart` et `MedalLineChart` dans `components/`.
* Création de `HomePage` et `CountryDetailPage` dans `pages/`.
* Gestion du cas "pays introuvable" sur la page détail.
* Suppression des `console.log` et du code inutilisé.
* Passage de Tailwind au CSS classique dans `index.css`.
* Vérification avec `npx tsc --noEmit` : aucune erreur.
