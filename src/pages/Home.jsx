import { Link } from "react-router-dom";
import { useFetch } from "../utils/hooks/useFetch";
import { getMoviesCategoriesEndpoint } from "../api/endpoints";
import MovieCard from "../components/MovieCard";

function Home() {
  const { data, loading, error } = useFetch(
    getMoviesCategoriesEndpoint("popular"),
  );

  return (
    <div className="container py-5">
      <section className="text-center mb-5">
        <h1>Welcome to Coscope</h1>
        <p className="text-muted fs-5">
          Discover popular movies, read their details and save your favourites.
        </p>
        <Link to="/movies" className="btn btn-primary">
          Browse movies
        </Link>
        <Link to="/quiz" className="btn btn-outline-light ms-2">
          What should I watch?
        </Link>
      </section>

      <h2 className="mb-4">Popular right now</h2>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {data && (
        <div className="row g-4">
          {data.results.slice(0, 4).map(
            (
              movie, //pastrez doar primele 4 filme
            ) => (
              <div key={movie.id} className="col-6 col-md-4 col-lg-3">
                <MovieCard movie={movie} />
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
