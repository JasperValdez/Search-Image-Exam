const categories = [
  "Student & School",
  "Technology",
  "Architecture",
  "Nature",
  "Food",
  "Travel",
  "Minimal",
  "Fitness",
];

export default function SearchSection({
  query,
  setQuery,
  handleSearch,
  inputRef,
  totalResults,
}) {
  return (
    <div className="mb-12">
      {/* HERO + INSIGHT */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* HERO */}
        <div className="md:col-span-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-8">
          <p className="text-xs text-cyan-300 tracking-widest mb-3">
            CURATED SEARCH
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Find the mood. Build the board.
          </h1>

          <p className="text-white/70 leading-relaxed max-w-xl">
            Explore premium imagery with a clean, fintech-inspired experience.
            Search by theme, vibe, or subject and curate the visuals you need.
          </p>
        </div>

        {/* INSIGHT */}
        <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-8">
          <p className="text-xs text-cyan-300 tracking-widest mb-3">INSIGHT</p>

          <h2 className="text-4xl font-bold mb-1">{totalResults}</h2>
          <p className="text-white/60 mb-6">images per search</p>

          <h3 className="font-semibold">Unsplash</h3>
          <p className="text-sm text-white/60">Trusted provider</p>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-6">
        <div className="flex gap-4">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search images..."
            className="flex-1 px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button
            onClick={handleSearch}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold hover:opacity-90 transition"
          >
            Search
          </button>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap gap-3 mt-5">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => {
                setQuery(cat);
                handleSearch();
              }}
              className="px-4 py-2 text-sm rounded-full bg-white/10 border border-white/15 hover:bg-white/20 transition"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
