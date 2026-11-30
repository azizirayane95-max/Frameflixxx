import { getMovieById } from "./api.js";
import { POSTER_FALLBACK } from "./config.js";
import { formatFrenchDate, setStatus, valueOrDash } from "./ui.js";

const status = document.querySelector("#movie-status");
const detail = document.querySelector("#movie-detail");
const params = new URLSearchParams(window.location.search);
const imdbID = params.get("id");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function addFact(list, label, value) {
  const item = makeElement("div", "fact-item");
  item.append(
    makeElement("dt", "fact-label", label),
    makeElement("dd", "fact-value", valueOrDash(value)),
  );
  list.append(item);
}

function renderDetail(movie) {
  detail.replaceChildren();
  const posterColumn = makeElement("div", "detail-poster-column");
  const poster = makeElement("img", "detail-poster");
  poster.src =
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : POSTER_FALLBACK;
  poster.alt = `Affiche du film ${movie.Title}`;
  poster.addEventListener(
    "error",
    () => {
      poster.src = POSTER_FALLBACK;
    },
    { once: true },
  );
  posterColumn.append(
    poster,
    makeElement(
      "span",
      "detail-poster-caption",
      `FRAMEFLIX / ${movie.Year || "FILM"}`,
    ),
  );

  const content = makeElement("div", "detail-content");
  content.append(makeElement("p", "eyebrow", "LA FICHE DU FILM"));
  content.append(makeElement("h1", "detail-title", movie.Title));
  content.append(
    makeElement(
      "p",
      "detail-subtitle",
      `${valueOrDash(movie.Year)}  ·  ${valueOrDash(movie.Runtime)}  ·  ${valueOrDash(movie.Rated)}`,
    ),
  );

  const genres = makeElement("div", "genre-list");
  (movie.Genre && movie.Genre !== "N/A"
    ? movie.Genre.split(", ")
    : ["Genre non renseigné"]
  ).forEach((genre) => genres.append(makeElement("span", "genre-chip", genre)));
  content.append(genres);

  content.append(makeElement("h2", "detail-section-title", "L'histoire"));
  content.append(makeElement("p", "detail-plot", valueOrDash(movie.Plot)));

  const facts = makeElement("dl", "facts-grid");
  addFact(facts, "Réalisation", movie.Director);
  addFact(facts, "Avec", movie.Actors);
  addFact(facts, "Date de sortie", formatFrenchDate(movie.Released));
  addFact(facts, "Pays", movie.Country);
  addFact(facts, "Langue", movie.Language);
  addFact(facts, "Scénario", movie.Writer);
  addFact(
    facts,
    "Durée DVD",
    movie.DVD && movie.DVD !== "N/A"
      ? formatFrenchDate(movie.DVD)
      : "Non communiquée",
  );
  content.append(facts);

  const ratingsHeading = makeElement(
    "h2",
    "detail-section-title ratings-title",
    "Les notes",
  );
  content.append(ratingsHeading);
  const ratings = makeElement("div", "ratings-grid");
  const ratingSources = movie.Ratings?.length
    ? movie.Ratings
    : [
        {
          Source: "IMDb",
          Value:
            movie.imdbRating && movie.imdbRating !== "N/A"
              ? `${movie.imdbRating}/10`
              : "Non noté",
        },
      ];
  ratingSources.forEach((rating) => {
    const ratingCard = makeElement("div", "rating-card");
    ratingCard.append(
      makeElement("span", "rating-source", rating.Source),
      makeElement("strong", "rating-value", rating.Value),
    );
    ratings.append(ratingCard);
  });
  content.append(ratings);

  detail.append(posterColumn, content);
  detail.hidden = false;
  document.title = `${movie.Title} — FrameFlix`;
}

async function init() {
  if (!imdbID) {
    setStatus(
      status,
      "Aucun film n'a été sélectionné. Retourne au catalogue pour choisir un film.",
      "error",
    );
    return;
  }
  try {
    const movie = await getMovieById(imdbID);
    renderDetail(movie);
    setStatus(status, "Fiche chargée.", "success");
  } catch (error) {
    setStatus(status, error.message, "error");
  }
}

init();
