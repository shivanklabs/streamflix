export default function Banner() {
  return (
    <div
      className="h-[80vh] bg-cover bg-center flex items-center px-20"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >
      <div className="max-w-xl">
        <h1 className="text-6xl font-bold mb-4">
          Stranger Things
        </h1>

        <p className="mb-6">
          A thrilling mystery series inspired by the
          classic Netflix experience.
        </p>

        <div className="flex gap-4">
          <button className="bg-white text-black px-6 py-2 rounded">
            ▶ Play
          </button>

          <button className="bg-gray-700 px-6 py-2 rounded">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}