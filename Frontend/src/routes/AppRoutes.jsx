import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Search from "../pages/Search/Search";
import MovieDetails from "../pages/MovieDetails/MovieDetails";
import Profile from "../pages/Profile/Profile";
import Watchlist from "../pages/Watchlist/Watchlist";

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
    </Routes>
  );
}