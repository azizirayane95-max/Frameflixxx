import { searchMovies } from "./api.js";
import { renderMovies, setStatus } from "./ui.js";

const input = document.querySelector("#movie-query");
const grid = document.querySelector("#search-grid");
const status = document.querySelector("#search-status");
const title = document.querySelector("#results-title");
const count = document.querySelector("#results-count");
const loadMoreButton = document.querySelector("#load-more-search");

let debounceTimer;
let currentQuery = "";
let currentPage = 1;
let totalResults = 0;
let requestNumber = 0;

async function runSearch(query, { append = false } = {}) {
  const thisRequest = ++requestNumber;
  if (!append) {
    currentQuery = query;
    currentPage = 1;
    totalResults = 0;
    count.textContent = "";
    grid.replaceChildren();
    loadMoreButton.hidden = true;
  }
  if (!query.trim()) {
    title.textContent = "À toi de jouer.";
    setStatus(status, "Commence par saisir un titre ou un nom.");
    return;
  }

  title.textContent = `Résultats pour « ${query} »`;
  setStatus(status, "Recherche en cours…");
  loadMoreButton.disabled = true;

  try {
    const data = await searchMovies(query, append ? currentPage + 1 : 1);
    if (thisRequest !== requestNumber) return;
    const movies = data.Search || [];
    totalResults = Number(data.totalResults || 0);
    currentPage = append ? currentPage + 1 : 1;
    renderMovies(grid, movies, { append });
    count.textContent = `${totalResults} résultat${totalResults > 1 ? "s" : ""}`;
    setStatus(
      status,
      movies.length
        ? "Sélectionne un film pour ouvrir sa fiche complète."
        : "Aucun film trouvé.",
      movies.length ? "success" : "info",
    );
    loadMoreButton.hidden = currentPage * 10 >= totalResults;
  } catch (error) {
    if (thisRequest !== requestNumber) return;
    if (!append) grid.replaceChildren();
    setStatus(status, error.message, "error");
    loadMoreButton.hidden = true;
  } finally {
    if (thisRequest === requestNumber) loadMoreButton.disabled = false;
  }
}

input.addEventListener("input", () => {
  window.clearTimeout(debounceTimer);
  const query = input.value.trim();
  debounceTimer = window.setTimeout(() => runSearch(query), 350);
});

loadMoreButton.addEventListener("click", () => {
  if (currentQuery) runSearch(currentQuery, { append: true });
});
