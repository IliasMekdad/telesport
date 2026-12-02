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

## 3. Plan de refactorisation proposé

1. **Création d'une structure de dossiers claire :**
   * `src/components/` : Éléments d'interface réutilisables (tableaux, cartes, boutons).
   * `src/pages/` : Vues principales de l'application (Dashboard et Détail pays).
   * `src/services/` ou `src/data/` : Isolation des données mockées et des fonctions d'accès.

2. **Découpage atomique des composants :** Extraire les blocs du fichier `App` vers des composants modulaires recevant leurs données via des props.

3. **Mise en place du routage :** Intégrer React Router pour gérer l'affichage dynamique de la page détail via l'identifiant du pays dans l'URL.