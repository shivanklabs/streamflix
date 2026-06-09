import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/search", label: "Search" },
  { path: "/watchlist", label: "My List" },
  { path: "/profile", label: "Profile" },
  { path: "/login", label: "Login" },
  { path: "/signup", label: "Signup" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/85 backdrop-blur-md border-b border-white/10">
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <NavLink to="/" className="text-red-600 text-2xl sm:text-3xl font-bold tracking-wide">
          STREAMFLIX
        </NavLink>

        <div className="flex flex-wrap gap-4 text-sm text-gray-200 sm:gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
