import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  addToWatchlist,
  removeFromWatchlist,
} from "../../redux/slices/watchlistSlice";

import {
  fetchMovieDetails,
  fetchMovieTrailer,
} from "../../services/tmdbApi";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

export default function MovieDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const watchlist = useSelector(
    (state) => state.watchlist.items
  );

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [trailerKey, setTrailerKey] = useState("");

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);

        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);

        const videos = await fetchMovieTrailer(id);

        const trailer = videos.find(
          (video) =>
            video.type === "Trailer" &&
            video.site === "YouTube"
        );

        if (trailer) {
          setTrailerKey(trailer.key);
        }
      } catch (error) {
        console.error(error);
        setError("Movie details could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen items-center justify-center">
          <h1 className="text-3xl font-semibold">
            Loading details...
          </h1>
        </div>
      </>
    );
  }

  if (error || !movie) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen px-5 pt-32 sm:px-10">
          <div className="rounded border border-red-500/30 bg-red-950/40 p-4 text-red-100">
            {error || "Movie not found."}
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const isSaved = watchlist.some(
    (item) => item.id === movie.id
  );

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  const handleWatchlist = () => {
    if (isSaved) {
      dispatch(removeFromWatchlist(movie.id));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  return (
    <>
      <Navbar />

      <main
        className="min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: backdropUrl
            ? `url('${backdropUrl}')`
            : "none",
        }}
      >
        <div className="min-h-screen bg-black/80 px-5 pt-32 pb-10 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full max-w-[320px] rounded shadow-2xl"
              />
            ) : (
              <div className="flex h-[460px] w-full max-w-[320px] items-center justify-center rounded bg-zinc-800 text-gray-400">
                Poster unavailable
              </div>
            )}

            <section className="max-w-2xl">
              <h1 className="text-4xl font-bold sm:text-5xl">
                {movie.title}
              </h1>

              <p className="mt-4 text-gray-200">
                {movie.overview ||
                  "No overview is available for this movie."}
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-300">
                <span>
                  ⭐ Rating:{" "}
                  {movie.vote_average
                    ? movie.vote_average.toFixed(1)
                    : "N/A"}
                </span>

                <span>
                  📅 Release:{" "}
                  {movie.release_date || "N/A"}
                </span>

                <span>
                  ⏱ Runtime:{" "}
                  {movie.runtime
                    ? `${movie.runtime} min`
                    : "N/A"}
                </span>
              </div>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleWatchlist}
                  className="rounded bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
                >
                  {isSaved
                    ? "Remove from Watchlist"
                    : "Add to Watchlist"}
                </button>
              </div>

              {trailerKey && (
                <div className="mt-10">
                  <h2 className="mb-4 text-2xl font-bold">
                    Official Trailer
                  </h2>

                  <iframe
                    width="100%"
                    height="500"
                    src={`https://www.youtube.com/embed/${trailerKey}`}
                    title="Movie Trailer"
                    allowFullScreen
                    className="rounded-lg"
                  />
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}