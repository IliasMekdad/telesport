# Architecture du projet TéléSport

Ce fichier explique comment le projet est rangé, pour qu'un nouveau développeur puisse le comprendre rapidement.

## 1. Les dossiers

```
src/
  ├── models/
  │     └── olympics.ts            -> la description des données (types)
  ├── hooks/
  │     └── useData.ts             -> les données, le chargement et les calculs
  ├── constants/
  │     └── chartColors.ts         -> les couleurs des graphiques
  ├── utils/
  │     └── pieLabelsPlugin.ts     -> les noms des pays autour du camembert
  ├── components/                  -> les morceaux d'affichage
  │     ├── HeaderComponent.tsx    -> le haut de page (titre + cartes)
  │     ├── IndicatorCard.tsx      -> une carte (un titre + un chiffre)
  │     ├── MedalChart.tsx         -> le camembert des médailles par pays
  │     ├── MedalLineChart.tsx     -> la courbe des médailles par année
  │     ├── BackButton.tsx         -> le bouton "Retour"
  │     ├── Loader.tsx             -> l'écran de chargement
  │     └── StatusMessage.tsx      -> les messages "Aucune donnée" ou erreur
  ├── pages/                       -> les pages du site
  │     ├── DashboardPage.tsx      -> la page d'accueil
  │     ├── CountryDetailPage.tsx  -> la page d'un pays
  │     └── NotFoundPage.tsx       -> la page 404
  ├── App.tsx                      -> les routes (quelle page pour quelle adresse)
  ├── main.tsx                     -> le point de départ de React
  └── index.css                    -> le style (CSS classique)
```

## 2. Les pages et leurs adresses

| Adresse | Page | Ce qu'elle affiche |
|---------|------|--------------------|
| `/` | `DashboardPage` | Le nombre de JO, le nombre de pays et le camembert |
| `/country/:id` | `CountryDetailPage` | Les chiffres d'un pays et la courbe de ses médailles |
| `*` (toute autre adresse) | `NotFoundPage` | La page 404 avec un bouton retour |

On retrouve toujours un pays grâce à son **id** (son numéro unique), jamais grâce à son nom.

## 3. Les composants

### Les composants "smart" (les pages)

Ils vont chercher les données avec le hook `useData`, préparent les chiffres à afficher et assemblent les autres composants.

* **DashboardPage** : affiche le haut de page (nombre de JO, nombre de pays), le camembert et des liens vers chaque pays. Quand on clique sur une part du camembert, ça ouvre la page du pays.
* **CountryDetailPage** : lit l'id dans l'adresse, retrouve le pays, puis affiche le haut de page (participations, médailles, athlètes) et la courbe. Si le pays n'existe pas, elle envoie vers la page 404.

### Les composants "dumb" (l'affichage)

Ils reçoivent leurs données en **props** et ne font que les afficher.

* **HeaderComponent** : un titre et une liste de cartes. Il est utilisé sur les 2 pages. Il affiche les cartes avec `.map()`.
* **IndicatorCard** : une carte avec un titre et un chiffre.
* **MedalChart** et **MedalLineChart** : les graphiques (avec la librairie Chart.js). Ils ont une description en texte pour les personnes qui utilisent un lecteur d'écran.
* **BackButton**, **Loader**, **StatusMessage** : le bouton retour et les messages (chargement, pas de données, erreur).
* **NotFoundPage** : la page 404.

## 4. Le hook `useData`

`src/hooks/useData.ts` est **le seul endroit** qui donne les données. Il n'y a aucun tableau de données dans les composants.

Il donne aux pages :

* `olympics` : la liste des pays ;
* `loading` : `true` tant que ça charge ;
* `error` : un message si le chargement a raté ;
* `getOlympicById(id)` : une fonction pour retrouver un pays avec son id.

Il contient aussi les calculs : `getTotalMedals` (total des médailles), `getTotalAthletes` (total des athlètes) et `getEditionsCount` (nombre de JO).

## 5. Les messages affichés

* **Pendant le chargement** : `Loader` (un rond qui tourne).
* **S'il n'y a pas de données** : `StatusMessage` avec « Aucune donnée ».
* **S'il y a une erreur** : `StatusMessage` avec un message clair et un bouton retour.
* **Si le pays ou l'adresse n'existe pas** : la page 404 avec un bouton retour.

L'utilisateur ne tombe jamais sur une page blanche.

## 6. Pour la suite, avec un vrai back-end

Pour l'instant, les données sont écrites dans `useData.ts`, et la fonction `fetchOlympics()` fait semblant d'appeler un serveur (elle attend 500 ms).

Quand il y aura une vraie API, il suffira de remplacer cette fonction par un `fetch()` vers l'API. Les pages et les composants n'auront pas besoin de changer, parce qu'ils passent tous par `useData` et gèrent déjà le chargement et les erreurs.

## 7. Mes choix

* **TypeScript sans `any`** : toutes les données sont décrites dans `models/`.
* **Un composant par fichier**, avec des fichiers courts.
* **CSS classique** dans `index.css`, avec 3 tailles d'écran : ordinateur (1200px et plus), tablette (de 768 à 1199px) et téléphone (767px et moins).
* **Accessibilité** : on voit bien où on est quand on navigue au clavier (touche Tab), les graphiques ont une description en texte, et il y a des liens vers chaque pays sous le camembert.
* **Les noms des pays autour du camembert**, avec des traits, comme sur la maquette. Chart.js ne le fait pas tout seul, alors j'ai fait un petit plugin (`utils/pieLabelsPlugin.ts`).
