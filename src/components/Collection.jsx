export default function Collection() {
  return (
    <div className="mt-16 bg-[#070d1f] rounded-3xl p-8 shadow-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <p className="text-xs tracking-widest text-blue-400 uppercase">
            Collections
          </p>
          <h2 className="text-2xl font-semibold mt-1">
            Curated starting points
          </h2>
        </div>
        <p className="text-sm text-gray-400 mt-4 md:mt-0">
          Click a card to search instantly.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <CollectionCard
          title="Calm Study"
          desc="Focus-friendly desks, books, and soft light."
          tag="STUDY DESK MINIMAL"
        />
        <CollectionCard
          title="Smart Work"
          desc="Modern tech, product shots, and sleek setups."
          tag="TECHNOLOGY WORKSPACE"
        />
        <CollectionCard
          title="Urban Lines"
          desc="Clean architecture with sharp geometry."
          tag="MODERN ARCHITECTURE FACADE"
        />
        <CollectionCard
          title="Green Escape"
          desc="Nature scenes to reset the mood."
          tag="FOREST LANDSCAPE"
        />
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-10 text-sm">
        <button className="px-4 py-2 rounded-full bg-[#0b122e] text-gray-400 hover:bg-[#111a3d]">
          Previous
        </button>

        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            className={`w-9 h-9 rounded-full flex items-center justify-center
              ${
                num === 1
                  ? "bg-emerald-400 text-black"
                  : "bg-[#0b122e] text-gray-300 hover:bg-[#111a3d]"
              }`}
          >
            {num}
          </button>
        ))}

        <button className="px-4 py-2 rounded-full bg-[#0b122e] text-white hover:bg-[#111a3d]">
          Next
        </button>
      </div>
    </div>
  );
}

function CollectionCard({ title, desc, tag }) {
  return (
    <div className="rounded-2xl bg-[#0b122e] p-6 hover:bg-[#111a3d] transition cursor-pointer">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-4">{desc}</p>
      <span className="text-xs tracking-widest text-emerald-400">{tag}</span>
    </div>
  );
}
