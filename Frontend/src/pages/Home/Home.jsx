import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Banner from "../../components/Banner/Banner";
import MovieRow from "../../components/MovieRow/MovieRow";

import { fetchTrending } from "../../services/tmdbApi";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchTrending();
        setMovies(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadData();
  }, []);

  return (
    <>
      <Navbar />
      <Banner />

      <MovieRow
        title="Trending Now"
        movies={movies}
      />
      {/* <MovieRow
        title="Top 10  movies"
        movies={movies}
      /> */}
    </>
  );
}