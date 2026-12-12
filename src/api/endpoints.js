const API_KEY = process.env.REACT_APP_TMDB_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";

export function getMoviesCategoriesEndpoint(category, pageNumber = 1) {
  return `${BASE_URL}/movie/${category}?api_key=${API_KEY}&page=${pageNumber}`;
}
// Detalii filme
export function getMovieDetailsEndpoint(id) {
  return `${BASE_URL}/movie/${id}?api_key=${API_KEY}`;
}

// Cauta dupa titlu
export function getSearchEndpoint(query, pageNumber = 1) {
  return `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${pageNumber}`;
}

// Actori
export function getMovieCreditsEndpoint(id) {
  return `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`; // cast
}

// Imagini
export function getImageUrl(path, size = "w500") {
  return path ? `${IMAGE_URL}/${size}${path}` : "/placeholder.png";
}
