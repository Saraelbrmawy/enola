import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products.json";

const CATEGORIES = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

export default function Products({ onAddToCart, onViewDetail, addedIds }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const filtered = products
    .filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price;
      if (sort === "desc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="pt-[74px] min-h-screen bg-[#faf7f0]">
      {/* ── Banner ── */}
      <div className="bg-[#0d2b1f] relative overflow-hidden py-16 px-6 text-center">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: `linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)`, backgroundSize: "50px 50px" }} />
        <p className="text-[8px] tracking-[6px] uppercase text-[#c9a84c]/70 mb-3">✦ Timeless Elegance ✦</p>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-[#faf7f0] font-light tracking-wide">
          Our Collection
        </h1>
        <p className="text-white/30 text-xs tracking-widest mt-2">{products.length} Exclusive Pieces</p>
      </div>


      <div className="sticky top-[74px] z-40 bg-white border-b border-[#e8e0cc] shadow-sm px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center">
  
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8a7a] w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className="w-full pl-9 pr-4 py-2.5 border border-[#e8e0cc] focus:border-[#c9a84c] text-[11px] tracking-wide outline-none text-[#1a1a1a] placeholder-[#8a8a7a] bg-[#faf7f0] transition-colors"
              placeholder="Search jewelry..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

       
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-[8px] tracking-[2px] uppercase font-semibold border transition-all duration-150 ${
                  category === cat
                    ? "bg-[#0d2b1f] text-[#c9a84c] border-[#0d2b1f]"
                    : "border-[#e8e0cc] text-[#4a4a4a] hover:border-[#c9a84c]/60 hover:text-[#1a3d2b] bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

  
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="ml-auto border border-[#e8e0cc] focus:border-[#c9a84c] text-[10px] tracking-wide text-[#4a4a4a] px-3 py-2.5 outline-none bg-white cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
        </div>
      </div>


      <div className="py-14 px-6">
        <div className="max-w-6xl mx-auto">
       
          <p className="text-[9px] tracking-[2px] uppercase text-[#8a8a7a] mb-8">
            Showing {filtered.length} piece{filtered.length !== 1 ? "s" : ""}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-5xl opacity-20 mb-4">💎</div>
              <p className="font-serif text-2xl text-[#8a8a7a]">No pieces found matching "{search}"</p>
              <button
                onClick={() => { setSearch(""); setCategory("All"); }}
                className="mt-6 text-[9px] tracking-[3px] uppercase text-[#c9a84c] hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onViewDetail={onViewDetail}
                  addedIds={addedIds}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
