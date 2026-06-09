import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { fetchProfile } from "../../services/authApi";

export default function Profile() {
  const savedUser = localStorage.getItem("streamflixUser");
  const savedToken = localStorage.getItem("streamflixToken");
  const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null);
  const [message, setMessage] = useState(
    savedToken ? "" : "Sign in to load your protected profile."
  );

  useEffect(() => {
    if (!savedToken) {
      return;
    }

    const loadProfile = async () => {
      try {
        const data = await fetchProfile(savedToken);
        setUser((currentUser) => currentUser || data.user);
        setMessage(data.message);
      } catch (error) {
        console.error(error);
        setMessage("Profile could not be verified. Please sign in again.");
      }
    };

    loadProfile();
  }, [savedToken]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-5 pt-32 sm:px-10">
        <div className="max-w-2xl rounded border border-white/10 bg-white/5 p-6">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Profile
          </h1>

          <p className="mt-4 text-gray-300">
            {message || "Demo user profile for the StreamFlix college project."}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded bg-black/40 p-4">
              <p className="text-sm text-gray-400">Name</p>
              <p className="mt-1 font-semibold">
                {user?.name || "Guest User"}
              </p>
            </div>

            <div className="rounded bg-black/40 p-4">
              <p className="text-sm text-gray-400">Email</p>
              <p className="mt-1 font-semibold">
                {user?.email || "Not signed in"}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
