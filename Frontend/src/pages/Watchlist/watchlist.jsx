import { useDispatch, useSelector } from "react-redux";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import MovieCard from "../../components/MovieCard/MovieCard";
import { removeFromWatchlist } from "../../redux/slices/watchlistSlice";

export default function Watchlist() {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.watchlist.items);

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-5 pt-32 sm:px-10">
        <h1 className="text-3xl sm:text-4xl mb-5">
          My List
        </h1>

        {movies.length === 0 ? (
          <div className="rounded border border-white/10 bg-white/5 p-6 text-gray-300">
            Your watchlist is empty. Add movies from the home, search, or details page.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <div key={movie.id}>
                <MovieCard movie={movie} />
                <button
                  type="button"
                  onClick={() => dispatch(removeFromWatchlist(movie.id))}
                  className="mt-3 w-full rounded border border-white/20 px-3 py-2 text-sm hover:bg-white/10"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
