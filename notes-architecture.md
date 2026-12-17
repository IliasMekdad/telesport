# Notes d'architecture - TéléSport

Dans ce fichier, j'explique ce que j'ai trouvé dans le code de départ, les problèmes que j'ai vus, et comment j'ai réorganisé le projet.

---

## 1. Ce que j'ai trouvé dans le code de départ

### 1.1 Ce qui marche

J'ai lancé le projet avec `npm install` puis `npm run dev`. Le site s'ouvre et affiche :

* un titre et un petit texte de présentation ;
* 2 cartes : le nombre de pays (5) et le nombre de JO (5) ;
* un camembert avec le total des médailles de chaque pays ;
* le texte « Chargement... » pendant une demi-seconde avant que tout s'affiche.

### 1.2 Ce qui ne marche pas

* **La page d'un pays existe dans le code, mais on ne peut pas y aller.** Il n'y a pas de route pour elle.
* **Quand on clique sur le camembert, il ne se passe rien**, alors que le site dit « Cliquez sur un pays pour voir ses détails ».
* **Si on met un pays qui n'existe pas, le site plante** et la page devient blanche.
* **Il n'y a pas de page 404** quand on tape une mauvaise adresse.
* **Ce n'est pas adapté au téléphone** : le graphique a une taille fixe.
* **Ça ne ressemble pas à la maquette** : le fond est noir au lieu d'être blanc, et les couleurs ne sont pas les mêmes.

### 1.3 Les problèmes dans le code

Tout le site est dans un seul fichier, `src/App.tsx`, qui fait environ 400 lignes. Voici ce que j'ai repéré :

| # | Le problème | Où | Pourquoi c'est gênant |
|---|-------------|----|-----------------------|
| 1 | Les données sont écrites directement dans le fichier | `olympicsData` dans `App.tsx` | Les données et l'affichage sont mélangés. Quand on aura une vraie API, il faudra tout changer. |
| 2 | Les noms ne correspondent pas | `Home` et `Country` sont dans `App.tsx` | On ne sait pas où trouver chaque partie du site. |
| 3 | Il y a des `any` partout | `olympicsData: any`, `useState<any>`... | `any` veut dire « n'importe quel type ». TypeScript ne peut plus nous prévenir des erreurs. |
| 4 | Le chargement des données est dans l'affichage | `useEffect` + `setTimeout` dans `Home` | Ça devrait être dans un hook à part, qu'on peut réutiliser. |
| 5 | Il reste des `console.log` | 6 fois dans le fichier | Ce sont des messages de test qu'on a oublié d'enlever. |
| 6 | Les calculs sont dans l'affichage | `calculateTotalMedals` et les `reduce` | Les calculs devraient être à part pour être réutilisés. |
| 7 | Pas de vrai état de chargement | `if (!data)` | On ne peut pas savoir si ça charge, s'il y a une erreur ou s'il n'y a pas de données. |
| 8 | Les cartes sont copiées-collées | 2 dans `Home`, 3 dans `Country` | Le même code est écrit 5 fois. Si on veut changer une carte, il faut le faire 5 fois. |
| 9 | Plusieurs composants dans un seul fichier | `Home`, `Country` et `App` | Le fichier est trop long et difficile à lire. |
| 10 | Les données des graphiques sont préparées dans l'affichage | `chartData`, `evolutionData` | Encore un mélange entre les données et l'affichage. |
| 11 | Les routes sont dans le même fichier | `App` | Il n'y a qu'une seule route (`/`), donc la page d'un pays ne s'affiche jamais. |

### 1.4 Le code répété (redondant)

* **Les cartes** : le même bloc est écrit 5 fois. Seuls le titre et le chiffre changent.
* **Le calcul des médailles** : il est écrit 2 fois, une fois dans `Home` et une fois dans `Country`.
* **Les réglages des graphiques** : les couleurs et les axes sont réécrits pour chaque graphique.
* **`BarElement`** est activé dans Chart.js mais on ne s'en sert nulle part.
* **Le nombre de JO** est écrit à la main (`5`) au lieu d'être calculé avec les données.

### 1.5 La partie données / serveur

* Il n'y a **pas de vrai serveur**. Les données sont juste un tableau dans le fichier.
* Le `setTimeout` de 500 ms **fait semblant** d'attendre la réponse d'un serveur.
* La page d'un pays ne passe même pas par ce chargement : elle lit le tableau directement. Les 2 pages ne récupèrent donc pas les données de la même façon.
* Pour préparer la suite, quand il y aura une vraie API, il faut que **toutes les données passent par un seul endroit**.

---

## 2. L'architecture que je propose

### 2.1 Les morceaux du site

En regardant l'écran, j'ai découpé le site en morceaux :

1. **Les données** : la liste des pays et leurs participations aux JO.
2. **Les calculs** : le total des médailles, le total des athlètes, le nombre de JO.
3. **Le haut de page** : un titre et des cartes. On le retrouve sur les 2 pages.
4. **Une carte** : un titre et un chiffre.
5. **Les graphiques** : le camembert sur l'accueil, et la courbe sur la page d'un pays.
6. **Les messages** : chargement, pas de données, erreur, page introuvable.
7. **Les pages** : l'accueil et la page d'un pays.

### 2.2 Composants smart et dumb

* Un composant **smart** va chercher les données et décide quoi afficher.
* Un composant **dumb** affiche juste ce qu'on lui donne (ses props).

| Type | Composants |
|------|------------|
| **Smart** | `DashboardPage` (l'accueil), `CountryDetailPage` (la page d'un pays) |
| **Dumb** | `HeaderComponent`, `IndicatorCard`, `MedalChart`, `MedalLineChart`, `Loader`, `StatusMessage`, `BackButton`, `NotFoundPage` |

### 2.3 Les dossiers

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
  ├── components/                  -> les morceaux d'affichage (dumb)
  │     ├── HeaderComponent.tsx    -> le haut de page (titre + cartes)
  │     ├── IndicatorCard.tsx      -> une carte
  │     ├── MedalChart.tsx         -> le camembert
  │     ├── MedalLineChart.tsx     -> la courbe
  │     ├── Loader.tsx             -> le chargement
  │     ├── StatusMessage.tsx      -> les messages (pas de données, erreur)
  │     └── BackButton.tsx         -> le bouton retour
  ├── pages/                       -> les pages (smart) + la 404
  │     ├── DashboardPage.tsx
  │     ├── CountryDetailPage.tsx
  │     └── NotFoundPage.tsx
  ├── App.tsx                      -> seulement les routes
  ├── main.tsx
  └── index.css                    -> le style
```

### 2.4 Où chaque chose est partie (avant / après)

| Avant (dans `App.tsx`) | Après |
|------------------------|-------|
| le tableau des données (`any`) | `hooks/useData.ts`, avec un vrai type |
| `useEffect` + `setTimeout` | `hooks/useData.ts` (avec `loading` et `error`) |
| les calculs (`reduce`) | `getTotalMedals`, `getTotalAthletes`, `getEditionsCount` dans `useData.ts` |
| les `any` | les types dans `models/olympics.ts` |
| les 5 cartes copiées-collées | 1 seul composant `IndicatorCard`, affiché avec `.map()` |
| le camembert | `components/MedalChart.tsx` |
| la courbe | `components/MedalLineChart.tsx` |
| `Home` | `pages/DashboardPage.tsx` |
| `Country` | `pages/CountryDetailPage.tsx` |
| `if (!data)` | `Loader` et `StatusMessage` |
| (n'existait pas) | `NotFoundPage` pour la 404 |
| 1 seule route | 3 routes : `/`, `/country/:id` et `*` |

### 2.5 Schéma

Mon schéma : les données passent par `useData`, puis vont dans les 2 pages, qui affichent les composants.

```mermaid
flowchart TD
    A[Les données] --> B[useData]
    B --> C[Page d'accueil]
    B --> D[Page d'un pays]
    C --> E[Haut de page + cartes]
    C --> F[Camembert]
    D --> E
    D --> G[Courbe]
```

Le même schéma en texte :

```
          Les données
               |
            useData
           /       \
  Page d'accueil   Page d'un pays
     |      |         |       |
  Cartes  Camembert  Cartes  Courbe
```

### 2.6 Pourquoi j'ai fait ces choix

* **Un seul hook pour les données (`useData`)** : les 2 pages récupèrent les données de la même façon.
* **Smart / dumb** : les pages s'occupent de la logique, les composants s'occupent de l'affichage. On peut réutiliser un composant d'affichage partout.
* **Un composant par fichier** : les fichiers sont courts et on les trouve facilement.
* **Une seule carte réutilisée avec `.map()`** : au lieu de 5 blocs copiés-collés.
* **Des types partout** : plus aucun `any`, TypeScript peut nous prévenir des erreurs.
* **L'id du pays dans l'adresse** (`/country/:id`) : l'id ne change jamais, alors qu'un nom peut changer.
* **Un message pour chaque cas** : chargement, pas de données, erreur, page introuvable. L'utilisateur n'a jamais de page blanche.

### 2.7 Pour la suite, avec un vrai back-end

* Pour l'instant, la fonction `fetchOlympics()` dans `useData.ts` fait semblant d'appeler un serveur.
* Quand il y aura une vraie API, je remplacerai juste cette fonction par un `fetch('/api/olympics')`.
* Les pages et les composants n'auront pas besoin de changer, parce qu'ils passent tous par `useData`.

---

## 3. Ce que j'ai fait ensuite (étapes 3 à 5)

* **Étape 3** : j'ai découpé `App.tsx` en plusieurs fichiers, j'ai ajouté les types, j'ai enlevé les `any` et les `console.log`, et je suis passé au CSS classique.
* **Étape 4** : j'ai créé le hook `useData` avec `loading` et `error`. Il n'y a plus aucun tableau de données dans les composants.
* **Étape 5** : j'ai expliqué l'architecture finale dans `ARCHITECTURE.md`.
* **Le design** : le site ressemble à la maquette, il marche sur ordinateur, tablette et téléphone, et il y a une page 404.
