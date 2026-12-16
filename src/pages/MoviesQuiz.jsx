import { useState } from "react";
import { getDiscoverEndpoint } from "../api/endpoints";
import MovieCard from "../components/MovieCard";

// ID gen filme
const GENRES = [
  { value: 35, label: "Something funny" },
  { value: 28, label: "Action" },
  { value: 27, label: "Scary" },
  { value: 10749, label: "Romantic" },
  { value: 878, label: "Sci-fi" },
  { value: 18, label: "Drama" },
];

const ERAS = [
  { value: "recent", label: "Recent (2015 or newer)" },
  { value: "classic", label: "Classic (before 2000)" },
  { value: "any", label: "Any era" },
];

function MoviesQuiz() {
  const [genre, setGenre] = useState(null);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  function findMovie(era) {
    setLoading(true);
    setError(false);

    // Alege un nr random intr 1 si 5
    const page = Math.floor(Math.random() * 5) + 1;

    fetch(getDiscoverEndpoint(genre, era, page))
      .then((res) => res.json())
      .then((data) => {
        const list = data.results;
        if (list.length === 0) {
          setError(true);
        } else {
          // Alege un film random dintr-o lista de filme
          setMovie(list[Math.floor(Math.random() * list.length)]);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  function restart() {
    setGenre(null);
    setMovie(null);
    setError(false);
  }

  return (
    <div className="container py-5 text-center">
      <h1 className="mb-4">What should I watch?</h1>

      {loading && <p>Finding a movie...</p>}

      {error && (
        <p>
          Couldn't find a movie.{" "}
          <button className="btn btn-sm btn-outline-light" onClick={restart}>
            Try again
          </button>
        </p>
      )}

      {/* Result */}
      {movie && (
        <div>
          <h2 className="h4 mb-4">Tonight you should watch:</h2>
          <div className="mx-auto mb-4" style={{ maxWidth: "280px" }}>
            <MovieCard movie={movie} />
          </div>
          <button className="btn btn-primary" onClick={restart}>
            Start again
          </button>
        </div>
      )}

      {/* Question 1 */}
      {!movie && !loading && !error && genre === null && (
        <div>
          <h2 className="h4 mb-4">What are you in the mood for?</h2>
          {GENRES.map((g) => (
            <button
              key={g.value}
              className="btn btn-outline-light m-2"
              onClick={() => setGenre(g.value)}
            >
              {g.label}
            </button>
          ))}
        </div>
      )}

      {/* Question 2 */}
      {!movie && !loading && !error && genre !== null && (
        <div>
          <h2 className="h4 mb-4">Which era?</h2>
          {ERAS.map((e) => (
            <button
              key={e.value}
              className="btn btn-outline-light m-2"
              onClick={() => findMovie(e.value)}
            >
              {e.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default MoviesQuiz;
