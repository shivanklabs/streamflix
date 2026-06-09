import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Banner from "../../components/Banner/Banner";
import MovieRow from "../../components/MovieRow/MovieRow";

import {
  fetchTrending,
  fetchPopular,
  fetchTopRated,
} from "../../services/tmdbApi";

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const trendingData = await fetchTrending();
        const popularData = await fetchPopular();
        const topRatedData = await fetchTopRated();

        setTrending(trendingData);
        setPopular(popularData);
        setTopRated(topRatedData);
      } catch (error) {
        console.error(error);
      }
    };

    loadMovies();
  }, []);

  return (
    <>
      <Navbar />
      <Banner />

      <MovieRow
        title="Trending Now"
        movies={trending}
      />

      <MovieRow
        title="Popular Movies"
        movies={popular}
      />

      <MovieRow
        title="Top Rated"
        movies={topRated}
      />
    </>
  );
}