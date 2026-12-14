# FRAMEFLIX — Mini-projet cinéma

FrameFlix est un site de découverte de films composé de trois pages HTML indépendantes. Le projet utilise HTML, CSS, JavaScript en modules et l'API OMDb.

## 1. Ouvrir le projet

1. Télécharge ou clone le dépôt GitHub.
2. Ouvre le dossier FRAMEFLIX entier dans Visual Studio Code (Fichier > Ouvrir le dossier).
3. Installe l'extension Live Server si tu ne l'as pas déjà.
4. Configure la clé API OMDb en suivant les instructions ci-dessous.
5. Ouvre index.html, puis clique sur Go Live en bas à droite.

> Important : lance le site avec Live Server, pas en ouvrant directement le fichier HTML. Les fichiers JavaScript utilisent des modules ES.

## 2. Configurer l'API OMDb

Le site utilise OMDb pour récupérer les affiches et les informations des films.

1. Va sur https://www.omdbapi.com/apikey.aspx et demande une clé API (la formule gratuite suffit pour tester le projet).
2. Copie le fichier js/config.example.js et renomme la copie en js/config.js.
3. Ouvre js/config.js et remplace la valeur d'exemple par ta clé API, en gardant les guillemets :

```javascript
export const API_KEY = "ta_cle_api";
export const API_BASE_URL = "https://www.omdbapi.com/";
```

4. Enregistre le fichier et actualise le site.

Sans clé API valide, le design s'affiche mais les films ne peuvent pas être chargés.

Le fichier config.js est exclu du dépôt GitHub grâce au fichier .gitignore afin de ne pas publier la clé API dans le dépôt.

## 3. Organisation des fichiers

```text
FRAMEFLIX/
├── index.html             # Page d'accueil et sélection de films
├── search.html            # Recherche dynamique sans rechargement
├── movie.html             # Fiche détaillée d'un film
├── css/
│   └── style.css          # Styles communs et responsive
├── js/
│   ├── config.example.js  # Exemple de configuration API
│   ├── config.js          # Configuration locale ignorée par Git
│   ├── api.js             # Requêtes vers OMDb
│   ├── ui.js              # Création des cartes et affichage
│   ├── home.js            # Fonctionnement de la page d'accueil
│   ├── search.js          # Recherche en direct et pagination
│   └── movie.js           # Détails d'un film
├── assets/
│   └── poster-placeholder.svg
├── README.md
└── .gitignore
```

## 4. Fonctionnalités

- Accueil avec une sélection de films et un bouton pour en charger davantage.
- Recherche en direct avec temporisation pour éviter d'envoyer une requête à chaque frappe.
- Résultats paginés avec un bouton « Voir plus ».
- Une page distincte pour chaque film, avec affiche, résumé complet, genre, acteurs, réalisateur, date de sortie, durée, pays, langues et notes disponibles.
- Affichage de la date DVD quand OMDb la fournit.
- Mise en page adaptée aux téléphones, tablettes et ordinateurs.
- Messages d'erreur et textes alternatifs pour les affiches.

## 5. Technologies utilisées

- HTML : structure des pages.
- CSS : design et mise en page responsive.
- JavaScript : fonctionnement et interactions du site.
- API OMDb : récupération des informations sur les films.
- Git et GitHub : gestion des versions du projet.

## 6. Organisation Git

Le projet est organisé en quatre branches :

- main : version stable du site.
- develop : branche de développement.
- feature/readme : amélioration de la documentation.
- feature/api : amélioration de la vérification de la clé API.

Les branches feature/readme et feature/api ont été fusionnées dans develop, puis develop a été fusionnée dans main.

## 7. Dépôt GitHub

https://github.com/azizirayane95-max/Frameflixxx

