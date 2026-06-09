import { Link } from "react-router-dom";

export default function Banner() {
  return (
    <div
      className="min-h-[78vh] bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://image.tmdb.org/t/p/original/8Y43POKjjKDGI9MH89NW0NAzzp8.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414] to-transparent" />

      <div className="relative z-10 flex items-center min-h-[78vh] px-5 pt-24 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-red-500 mb-3">
            Featured on StreamFlix
          </p>

          <h1 className="text-4xl font-bold mb-5 sm:text-6xl lg:text-7xl">
            Weekend Watch Picks
          </h1>

          <p className="text-base text-gray-200 mb-6 sm:text-lg">
            Explore trending films, top rated stories, and build your own
            watchlist for a simple Netflix-inspired movie experience.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/search"
              className="bg-white text-black px-7 py-3 rounded font-semibold hover:bg-gray-200"
            >
              Search Movies
            </Link>

            <Link
              to="/watchlist"
              className="bg-white/20 px-7 py-3 rounded font-semibold hover:bg-white/30"
            >
              My List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
