import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Banner from "../../components/Banner/Banner";
import MovieRow from "../../components/MovieRow/MovieRow";
import Footer from "../../components/Footer/Footer";

import {
  fetchTrending,
  fetchPopular,
  fetchTopRated,
} from "../../services/tmdbApi";

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const [trendingData, popularData, topRatedData] = await Promise.all([
          fetchTrending(),
          fetchPopular(),
          fetchTopRated(),
        ]);

        setTrending(trendingData);
        setPopular(popularData);
        setTopRated(topRatedData);
      } catch (error) {
        console.error(error);
        setError("Unable to load movies. Please check your TMDB API key or internet connection.");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center">
          <h1 className="text-3xl font-semibold">
            Loading movies...
          </h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Banner />

      {error && (
        <div className="mx-5 my-6 rounded border border-red-500/30 bg-red-950/40 p-4 text-red-100 sm:mx-10">
          {error}
        </div>
      )}

      <MovieRow title="Trending Now" movies={trending} />
      <MovieRow title="Popular Movies" movies={popular} />
      <MovieRow title="Top Rated" movies={topRated} />
      <Footer />
    </>
  );
}
