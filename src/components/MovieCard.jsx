import { Link } from "react-router-dom";
import { getImageUrl } from "../api/endpoints";
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  // Prevent errors if a movie is missing
  if (!movie || !movie.id) {
    return null;
  }

  return (
    <div className="movie-card h-100">
      <Link to={`/movie/${movie.id}`}>
        <img
          className="movie-poster"
          src={getImageUrl(movie.poster_path)}
          alt={movie.title || "Movie poster"}
        />

        <div className="p-3">
          <h3 className="h6 text-light">{movie.title || "Untitled movie"}</h3>

          <span className="rating">
            {typeof movie.vote_average === "number"
              ? movie.vote_average.toFixed(1)
              : "N/A"}
          </span>
        </div>
      </Link>

      <button
        className="btn btn-sm btn-outline-light m-3 mt-0"
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite(movie.id) ? "♥ Remove" : "♡ Add to favourites"}
      </button>
    </div>
  );
}

export default MovieCard;
