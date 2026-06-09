import MovieCard from "../MovieCard/MovieCard";

export default function MovieRow({ title, movies }) {
  return (
    <div className="px-10 mb-10">
      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>

      <div className="flex gap-4 overflow-x-auto">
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