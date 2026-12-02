import { useState } from "react";
import { categories, albumsOf } from "../data/portfolioData.js";
import { CategoryCard, AlbumCard } from "../components/Cards.jsx";
export default function Portfolio() {
  const [f, setF] = useState("all");
  const cur = categories.find((c) => c.id === f);
  return (
    <div className="max-w-7xl mx-auto px-5 pt-32">
      <h1 className="font-serif text-5xl md:text-7xl">Portfolio</h1>
      <div className="flex flex-wrap gap-2 mt-8">
        {[{ id: "all", title: "All Categories" }, ...categories].map((c) => (
          <button
            key={c.id}
            onClick={() => setF(c.id)}
            aria-pressed={f === c.id}
            className={`px-4 py-2 text-sm border border-ink ${f === c.id ? "bg-ink text-bone" : "hover:bg-ink/10"}`}
          >
            {c.id === "all" ? c.title : c.title.replace(" Photography", "")}
          </button>
        ))}
      </div>
      {f === "all" ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <div key={c.id} className={i % 5 === 0 ? "lg:row-span-2" : ""}>
              <CategoryCard c={c} tall={i % 5 === 0} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <h2 className="font-serif text-3xl">{cur.title}</h2>
          <div className="mt-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {albumsOf(f).map((a) => (
              <AlbumCard key={a.id} a={a} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
