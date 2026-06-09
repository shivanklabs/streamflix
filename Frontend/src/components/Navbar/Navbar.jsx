import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-10 py-4">
        <h1 className="text-red-600 text-3xl font-bold">
          STREAMFLIX
        </h1>

        <div className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/watchlist">My List</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>

          <Link to="/signup">Signup</Link>
        </div> 
      </div>
    </nav>
  );
}