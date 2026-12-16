import { useState } from "react";
import SearchBar from "../components/SearchBar";
import { useFetch } from "../utils/hooks/useFetch";
import { getSearchEndpoint, getImageUrl } from "../api/endpoints";
import "./Search.css";

function Search() {
  const [searchQuery, setSearchQuery] = useState("");

  const url = searchQuery ? getSearchEndpoint(searchQuery) : null;

  const { data, loading, error } = useFetch(url);

  const handleSearch = (query) => {
    setSearchQuery(query.trim());
  };

  const movies = data?.results || [];

  return (
    <div className="search-page">
      <h1>Search Movies</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && searchQuery && <p>Loading movies...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && searchQuery && !error && movies.length === 0 && (
        <p>No movies found. Try another title.</p>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img src={getImageUrl(movie.poster_path)} alt={movie.title} />

            <h3>{movie.title}</h3>

            <p>
              {movie.release_date
                ? movie.release_date.slice(0, 4)
                : "Unknown year"}
            </p>

            <p>⭐ {movie.vote_average?.toFixed(1)}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
