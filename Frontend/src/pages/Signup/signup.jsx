import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../../services/authApi";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name || !email || password.length < 6) {
      setMessage("Please enter a name, email, and password of at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      await signupUser({ name, email, password });
      setMessage("Account created. Please sign in now.");
      setTimeout(() => navigate("/login"), 800);
    } catch (error) {
      console.error(error);
      setMessage("Signup failed. Start the backend server or try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-5">
      <form
        onSubmit={handleSignup}
        className="bg-zinc-900 p-8 sm:p-10 rounded w-full max-w-[400px] border border-white/10"
      >
        <h1 className="text-4xl mb-8">Sign Up</h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 bg-zinc-800 rounded outline-none focus:ring-2 focus:ring-red-600"
          aria-label="Name"
          required
        />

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
          minLength="6"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 p-3 rounded font-semibold hover:bg-red-700 disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>

        {message && (
          <p className="mt-4 text-sm text-gray-300">
            {message}
          </p>
        )}

        <p className="mt-6 text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
