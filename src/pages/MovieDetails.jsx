import { useParams } from "react-router-dom";
import { useFetch } from "../utils/hooks/useFetch";
import { getMovieDetailsEndpoint, getImageUrl } from "../api/endpoints";

function MovieDetails() {
  const { id } = useParams();

  const { data, loading, error } = useFetch(
    id ? getMovieDetailsEndpoint(id) : null,
  );

  if (loading || !data) {
    return <p className="text-light p-4">Loading movie...</p>;
  }

  if (error) {
    return <p className="text-light p-4">Error: {error}</p>;
  }

  if (!data.id) {
    return <p className="text-light p-4">Movie not found.</p>;
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-12 col-md-4">
          <img
            className="movie-poster rounded"
            src={getImageUrl(data.poster_path)}
            alt={data.title || "Movie poster"}
          />
        </div>

        <div className="col-12 col-md-8">
          <h1>{data.title}</h1>

          <p>
            <span className="rating">
              {typeof data.vote_average === "number"
                ? data.vote_average.toFixed(1)
                : "N/A"}
            </span>

            <span className="text-muted ms-3">
              {data.release_date || "Unknown"}
            </span>
          </p>

          <p>{data.overview || "No description available."}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
