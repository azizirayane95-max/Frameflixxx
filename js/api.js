import { API_KEY, API_BASE_URL } from "./config.js";

function checkApiKey() {
  if (!API_KEY) {
    throw new Error(
      "Ajoute d'abord ta clé API OMDb dans le fichier js/config.js.",
    );
  }
}

async function request(params) {
  checkApiKey();
  const url = new URL(API_BASE_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params }).toString();
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(
      "Le service cinéma ne répond pas. Réessaie dans un instant.",
    );
  const data = await response.json();
  if (data.Response === "False")
    throw new Error(data.Error || "Aucun résultat trouvé.");
  return data;
}

export async function searchMovies(query, page = 1) {
  return request({ s: query, type: "movie", page: String(page) });
}

export async function getMovieById(imdbID) {
  return request({ i: imdbID, plot: "full" });
}

export async function getMovieByTitle(title) {
  return request({ t: title, plot: "short" });
}
