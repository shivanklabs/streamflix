import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/login";
import Signup from "../pages/Signup/signup";
import Search from "../pages/Search/search";
import MovieDetails from "../pages/MovieDetails/moviedetails";
import Profile from "../pages/Profile/profile";
import Watchlist from "../pages/Watchlist/watchlist";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/search" element={<Search />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/watchlist" element={<Watchlist />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
