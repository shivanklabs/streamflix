import { useState } from "react";
import { searchMovies } from "../../services/tmdbApi";
import MovieCard from "../../components/MovieCard/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) return;

    const results = await searchMovies(query);
    setMovies(results);
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl mb-5">
        Search Movies
      </h1>

      <div className="flex gap-3 mb-5">
        <input
          type="text"
          placeholder="Search movie..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          className="bg-gray-800 p-3 rounded w-80"
        />

        <button
          onClick={handleSearch}
          className="bg-red-600 px-5 rounded"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}