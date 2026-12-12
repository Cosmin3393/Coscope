import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="container py-4">
      <h1 className="mb-4">My Favourites</h1>

      {favorites.length === 0 && <p>No favourite movies yet.</p>}

      <div className="row g-4">
        {favorites.map((movie) => (
          <div key={movie.id} className="col-6 col-md-4 col-lg-3">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
