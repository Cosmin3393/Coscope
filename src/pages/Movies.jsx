import { useState } from "react";
import { useFetch } from "../utils/hooks/useFetch";
import { getMoviesCategoriesEndpoint } from "../api/endpoints";
import MovieCard from "../components/MovieCard";

const CATEGORIES = [
  { value: "popular", label: "Popular" },
  { value: "top_rated", label: "Top Rated" },
  { value: "upcoming", label: "Upcoming" },
];

function Movies() {
  const [category, setCategory] = useState("popular");

  const { data, loading, error } = useFetch(
    getMoviesCategoriesEndpoint(category),
  );

  const movies = Array.isArray(data?.results)
    ? data.results.filter((movie) => movie && movie.id)
    : [];

  return (
    <div className="container py-4">
      <div className="mb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={
              category === cat.value
                ? "btn btn-primary me-2"
                : "btn btn-outline-light me-2"
            }
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && movies.length === 0 && <p>No movies found.</p>}

      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie.id} className="col-6 col-md-4 col-lg-3">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
