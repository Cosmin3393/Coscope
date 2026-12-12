import { useFetch } from "../utils/hooks/useFetch";
import { getMoviesCategoriesEndpoint } from "../api/endpoints";
import MovieCard from "../components/MovieCard";

function Movies() {
  const { data, loading, error } = useFetch(
    getMoviesCategoriesEndpoint("popular"),
  );

  if (loading) return <p className="text-light p-4">Loading...</p>;
  if (error) return <p className="text-light p-4">Error: {error}</p>;

  return (
    <div className="container py-4">
      <div className="row g-4">
        {data.results.map((movie) => (
          <div key={movie.id} className="col-6 col-md-4 col-lg-3">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
