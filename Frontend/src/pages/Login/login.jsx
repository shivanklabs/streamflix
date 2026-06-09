import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-10 rounded w-[400px]"
      >
        <h1 className="text-4xl mb-8">
          Sign In
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-3 mb-4 bg-zinc-800 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-3 mb-4 bg-zinc-800 rounded"
        />

        <button
          type="submit"
          className="w-full bg-red-600 p-3 rounded"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}