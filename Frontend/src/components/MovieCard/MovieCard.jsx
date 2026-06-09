import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {

  if (!movie.poster_path) return null;

  return (
    <div className="min-w-[200px] hover:scale-105 transition duration-300 cursor-pointer">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="rounded-md"
      />
    </div>
  );
}