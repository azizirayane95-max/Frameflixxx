# FRAMEFLIX — Mini-projet cinéma

FrameFlix est un site de découverte de films composé de **trois pages HTML indépendantes**. Le projet utilise HTML, CSS, JavaScript en modules et l'API OMDb.

## 1. Ouvrir le projet

1. Décompresse ou place le dossier `FRAMEFLIX` où tu veux.
2. Ouvre **le dossier FRAMEFLIX entier** dans Visual Studio Code (`Fichier > Ouvrir le dossier`).
3. Installe l'extension **Live Server** si tu ne l'as pas déjà.
4. Ouvre `index.html`, puis clique sur **Go Live** en bas à droite.

> Important : lance le site avec Live Server, pas en ouvrant directement le fichier HTML. Les fichiers JavaScript utilisent des modules ES.

## 2. Configurer l'API OMDb

Le site utilise OMDb pour récupérer les affiches et les informations des films.

1. Va sur https://www.omdbapi.com/apikey.aspx et demande une clé API (la formule gratuite suffit pour tester le projet).
2. Ouvre `js/config.js`.
3. Remplace `VOTRE_CLE_API_ICI` par ta clé, en gardant les guillemets :

```js
export const API_KEY = "ta_cle_api";
```

4. Enregistre le fichier et actualise le site.

Sans clé API valide, le design s'affiche mais les films ne peuvent pas être chargés.

## 3. Organisation des fichiers

```text
FRAMEFLIX/
├── index.html              # Page d'accueil et sélection de films
├── search.html             # Recherche dynamique sans rechargement
├── movie.html              # Fiche détaillée d'un film
├── css/
│   └── style.css           # Styles communs et responsive
├── js/
│   ├── config.js           # Clé API et configuration
│   ├── api.js              # Requêtes vers OMDb
│   ├── ui.js               # Création des cartes et fonctions d'affichage
│   ├── home.js              # Fonctionnement de la page d'accueil
│   ├── search.js            # Recherche en direct et pagination
│   └── movie.js             # Détails d'un film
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

## 5. Git — exemple de travail

Tu peux adapter ces commandes à tes branches et aux consignes de ton professeur :

```bash
git init
git add .
git commit -m "Initialisation du projet FrameFlix"
git branch develop
git switch develop
git add .
git commit -m "Ajout des pages et du design"
```

Avant de rendre le projet, vérifie que le dépôt GitHub reste privé si c'est demandé par ton professeur, et n'ajoute pas ta clé API dans un dépôt public.

# frameflixx

# frameflixx

## Dépôt GitHub

https://github.com/azizirayane95-max/Frameflixxx

## Installation

1. Ouvrir le projet dans VS Code.
2. Copier js/config.example.js vers js/config.js.
3. Ajouter sa clé API OMDb dans config.js.
4. Lancer index.html avec Live Server.

## Organisation Git

- main : version stable du site.
- develop : branche de développement.
- feature/readme : amélioration de la documentation.
