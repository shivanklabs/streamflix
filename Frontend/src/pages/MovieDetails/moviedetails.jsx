import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { fetchMovieDetails } from "../../services/tmdbApi";

export default function MovieDetails() {
  const { id } = useParams();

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
    </div>
  );
}