import MovieCard from "../MovieCard/MovieCard";

export default function MovieRow({ title, movies }) {
  const availableMovies = movies.filter((movie) => movie.poster_path);

  return (
    <section className="px-5 mb-10 sm:px-10">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">
        {title}
      </h2>

      {availableMovies.length === 0 ? (
        <div className="rounded border border-white/10 bg-white/5 p-6 text-gray-300">
          No movies available right now.
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-5">
          {availableMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
