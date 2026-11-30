import { searchMovies } from "./api.js";
import { renderMovies, setStatus } from "./ui.js";

const grid = document.querySelector("#featured-grid");
const status = document.querySelector("#home-status");
const loadMoreButton = document.querySelector("#load-more-home");

// Une sélection éditoriale pour donner une identité à la page d'accueil.
const featuredTitles = [
  "Dune: Part Two",
  "Interstellar",
  "Spider-Man: Across the Spider-Verse",
  "The Batman",
  "Everything Everywhere All at Once",
  "Guardians of the Galaxy",
  "The Grand Budapest Hotel",
  "Inception",
  "The Truman Show",
  "Whiplash",
  "Arrival",
  "The Dark Knight",
  "La La Land",
  "Parasite",
  "Coco",
  "Gladiator",
];
let visibleCount = 6;
let loadedMovies = [];

async function loadSelection() {
  setStatus(status, "La sélection arrive…");
  loadMoreButton.disabled = true;
  try {
    const results = await Promise.all(
      featuredTitles.slice(0, visibleCount).map(async (title) => {
        try {
          const data = await searchMovies(title, 1);
          return data.Search?.[0] || null;
        } catch {
          return null;
        }
      }),
    );
    const unique = new Map();
    [...loadedMovies, ...results]
      .filter(Boolean)
      .forEach((movie) => unique.set(movie.imdbID, movie));
    loadedMovies = [...unique.values()];
    renderMovies(grid, loadedMovies);
    if (loadedMovies.length) {
      setStatus(
        status,
        `${loadedMovies.length} films sélectionnés pour toi.`,
        "success",
      );
    } else {
      setStatus(
        status,
        "Impossible de charger la sélection. Vérifie ta clé API dans js/config.js.",
        "error",
      );
    }
    loadMoreButton.hidden = visibleCount >= featuredTitles.length;
  } catch (error) {
    setStatus(status, error.message, "error");
  } finally {
    loadMoreButton.disabled = false;
  }
}

loadMoreButton.addEventListener("click", () => {
  visibleCount = Math.min(visibleCount + 5, featuredTitles.length);
  loadSelection();
});

loadSelection();
