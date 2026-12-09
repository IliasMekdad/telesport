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

Organisation choisie :

* `models/` : interfaces TypeScript (`Participation`, `Olympic`, `Indicator`), pour supprimer les `any`.
* `hooks/` : **tous les accès aux données passent par ici** (hook `useData`).
* `components/` : composants **dumb**, qui reçoivent leurs données en props et ne font que de l'affichage.
* `pages/` : composants **smart**, qui appellent le hook et assemblent les composants.

Patterns : Custom Hook pour la logique, Smart / Dumb components, un composant par fichier, composant réutilisable affiché avec `.map()`, routage par identifiant unique (`/country/:id`).

Back-end : aujourd'hui les données sont simulées dans le hook. Avec une vraie API REST, seul le hook changera.

## 4. Refactorisation (Étape 3)

* Découpage de `App.tsx` : il ne contient plus que les routes.
* Interfaces dans `models/`, plus aucun `any`.
* Composants d'affichage dans `components/`, pages dans `pages/`.
* Suppression des `console.log` et du code inutilisé.
* Passage de Tailwind au CSS classique.

## 5. Hook useData (Étape 4)

* Le hook s'appelle maintenant `useData` (`src/hooks/useData.ts`), comme demandé dans les spécifications.
* Il contient le tableau des pays, un état `loading` et un état `error`.
* Les pages `DashboardPage` et `CountryDetailPage` l'importent. Aucun tableau n'est écrit en dur dans les composants.
* Ajout des écrans de chargement (`Loader`), « No data » et erreur (`StatusMessage` + bouton retour).
* Interface alignée sur les maquettes : composant réutilisable `HeaderComponent`, textes en anglais, couleurs, noms des pays autour du camembert, responsive.

## 6. Documentation (Étape 5)

L'architecture finale est décrite dans `ARCHITECTURE.md`.
