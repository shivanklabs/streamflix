import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

const checkApiKey = () => {
  if (!API_KEY) {
    throw new Error("TMDB API key is missing in Frontend/.env");
  }
};

const cleanMovies = (movies = []) => {
  return movies.filter((movie) => movie && movie.poster_path);
};

export const fetchMovieTrailer = async (id) => {
  const response = await axios.get(
    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
  );

  return response.data.results;
};
export const fetchTrending = async () => {
  checkApiKey();
  const response = await tmdbClient.get("/trending/movie/week");
  return cleanMovies(response.data.results);
};

export const fetchPopular = async () => {
  checkApiKey();
  const response = await tmdbClient.get("/movie/popular");
  return cleanMovies(response.data.results);
};

export const fetchTopRated = async () => {
  checkApiKey();
  const response = await tmdbClient.get("/movie/top_rated");
  return cleanMovies(response.data.results);
};

export const fetchMovieDetails = async (id) => {
  checkApiKey();
  const response = await tmdbClient.get(`/movie/${id}`);
  return response.data;
};

export const searchMovies = async (query) => {
  checkApiKey();
  const response = await tmdbClient.get("/search/movie", {
    params: {
      query,
    },
  });

  return cleanMovies(response.data.results);
};
