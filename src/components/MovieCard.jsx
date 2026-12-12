import { Link } from "react-router-dom";
import { getImageUrl } from "../api/endpoints";
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="movie-card h-100">
      <Link to={`/movie/${movie.id}`}>
        <img
          className="movie-poster"
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
        />
        <div className="p-3">
          <h3 className="h6 text-light">{movie.title}</h3>
          <span className="rating">{movie.vote_average.toFixed(1)}</span>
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
