import { useState } from "react";
import { searchMovies } from "../../services/tmdbApi";
import MovieCard from "../../components/MovieCard/MovieCard";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!query.trim()) {
      setMovies([]);
      setHasSearched(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setHasSearched(true);
      const results = await searchMovies(query.trim());
      setMovies(results);
    } catch (error) {
      console.error(error);
      setMovies([]);
      setError("Search failed. Please try again after checking the API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-5 pt-32 sm:px-10">
        <h1 className="text-3xl sm:text-4xl mb-5">
          Search Movies
        </h1>

        <form onSubmit={handleSearch} className="flex flex-col gap-3 mb-8 sm:flex-row">
          <input
            type="text"
            placeholder="Search movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-gray-800 p-3 rounded w-full sm:w-96 outline-none focus:ring-2 focus:ring-red-600"
            aria-label="Search movie"
          />

          <button
            type="submit"
            className="bg-red-600 px-6 py-3 rounded font-semibold hover:bg-red-700 disabled:opacity-70"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && (
          <div className="mb-6 rounded border border-red-500/30 bg-red-950/40 p-4 text-red-100">
            {error}
          </div>
        )}

        {!loading && hasSearched && movies.length === 0 && !error && (
          <div className="rounded border border-white/10 bg-white/5 p-6 text-gray-300">
            No movies found for "{query}".
          </div>
        )}

        {!hasSearched && (
          <div className="rounded border border-white/10 bg-white/5 p-6 text-gray-300">
            Type a movie name and press Search.
          </div>
        )}

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
