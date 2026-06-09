import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToWatchlist } from "../../redux/slices/watchlistSlice";
import { fetchMovieDetails } from "../../services/tmdbApi";

export default function MovieDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    };

    loadMovie();
  }, [id]);

  if (!movie) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="p-10 text-white">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <h1 className="text-4xl mt-5">
        {movie.title}
      </h1>

      <p className="mt-4">
        {movie.overview}
      </p>

      <p className="mt-2">
        Rating: {movie.vote_average}
      </p>

      <button
        onClick={() => dispatch(addToWatchlist(movie))}
        className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Add to Watchlist
      </button>
    </div>
    
  );
}