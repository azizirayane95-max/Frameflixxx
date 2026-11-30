import { POSTER_FALLBACK } from "./config.js";

export function setStatus(element, message = "", type = "info") {
  if (!element) return;
  element.textContent = message;
  element.className = `status-message${type === "error" ? " status-error" : ""}${type === "success" ? " status-success" : ""}`;
  element.hidden = !message;
}

function safeText(value, fallback = "Information non disponible") {
  return value && value !== "N/A" ? value : fallback;
}

export function createMovieCard(movie) {
  const article = document.createElement("article");
  article.className = "movie-card";

  const link = document.createElement("a");
  link.className = "movie-card-link";
  link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  link.setAttribute(
    "aria-label",
    `Voir la fiche de ${movie.Title || "ce film"}`,
  );

  const posterWrap = document.createElement("div");
  posterWrap.className = "poster-wrap";
  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.src = safeText(movie.Poster, POSTER_FALLBACK);
  poster.alt = movie.Title
    ? `Affiche du film ${movie.Title}`
    : "Affiche du film";
  poster.loading = "lazy";
  poster.addEventListener(
    "error",
    () => {
      poster.src = POSTER_FALLBACK;
    },
    { once: true },
  );
  const index = document.createElement("span");
  index.className = "poster-index";
  index.textContent = "FF / FILM";
  posterWrap.append(poster, index);

  const info = document.createElement("div");
  info.className = "movie-card-info";
  const title = document.createElement("h3");
  title.textContent = safeText(movie.Title, "Titre inconnu");
  const meta = document.createElement("p");
  meta.textContent = safeText(movie.Year, "Année inconnue");
  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  info.append(title, meta, arrow);
  link.append(posterWrap, info);
  article.append(link);
  return article;
}

export function renderMovies(container, movies, { append = false } = {}) {
  if (!container) return;
  if (!append) container.replaceChildren();
  const fragment = document.createDocumentFragment();
  movies.forEach((movie) => fragment.append(createMovieCard(movie)));
  container.append(fragment);
}

export function formatFrenchDate(dateString) {
  if (!dateString || dateString === "N/A") return "Non communiquée";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function valueOrDash(value) {
  return value && value !== "N/A" ? value : "Non renseigné";
}
