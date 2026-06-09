import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../../redux/slices/watchlistSlice";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.items);
  const isSaved = watchlist.some((item) => item.id === movie.id);

  if (!movie.poster_path) return null;

  const handleWatchlist = (event) => {
    event.stopPropagation();

    if (isSaved) {
      dispatch(removeFromWatchlist(movie.id));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  return (
    <article
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="group min-w-[150px] max-w-[150px] sm:min-w-[190px] sm:max-w-[190px] cursor-pointer transition duration-300 hover:scale-105 hover:z-20"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title || "Movie poster"}
        className="h-[225px] w-full rounded object-cover shadow-lg sm:h-[285px]"
      />

      <div className="mt-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-white">
          {movie.title || movie.name}
        </h3>

        <button
          type="button"
          onClick={handleWatchlist}
          className="mt-2 w-full rounded bg-white/10 px-3 py-2 text-sm text-white hover:bg-red-600"
          aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
        >
          {isSaved ? "Remove" : "Add to List"}
        </button>
      </div>
    </article>
  );
}
