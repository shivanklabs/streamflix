import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authApi";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const data = await loginUser({ email, password });
      localStorage.setItem("streamflixToken", data.token);
      localStorage.setItem("streamflixUser", JSON.stringify(data.user));
      navigate("/profile");
    } catch (error) {
      console.error(error);
      setMessage("Login failed. Start the backend server and check your email/password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-5">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-8 sm:p-10 rounded w-full max-w-[400px] border border-white/10"
      >
        <h1 className="text-4xl mb-8">Sign In</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 bg-zinc-800 rounded outline-none focus:ring-2 focus:ring-red-600"
          aria-label="Email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 bg-zinc-800 rounded outline-none focus:ring-2 focus:ring-red-600"
          aria-label="Password"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 p-3 rounded font-semibold hover:bg-red-700 disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        {message && (
          <p className="mt-4 text-sm text-gray-300">
            {message}
          </p>
        )}

        <p className="mt-6 text-sm text-gray-400">
          New here?{" "}
          <Link to="/signup" className="text-white hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
