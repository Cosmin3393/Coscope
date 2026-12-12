import { Link } from "react-router-dom";
import { getImageUrl } from "../api/endpoints";

function MovieCard({ movie }) {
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
    </div>
  );
}

export default MovieCard;
