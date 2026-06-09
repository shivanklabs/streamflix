import { useSelector } from "react-redux";

export default function Watchlist() {
  const movies = useSelector(
    (state) => state.watchlist.items
  );

  return (
    <div className="p-10">
      <h1 className="text-4xl mb-5">
        My List
      </h1>

      {movies.map((movie) => (
        <div key={movie.id}>
          {movie.title}
        </div>
      ))}
    </div>
  );
}