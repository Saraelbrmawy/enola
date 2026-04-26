import ProductCard from "../components/ProductCard";
import products from "../data/products.json";


export default function Home({ onAddToCart, onViewDetail, addedIds, setPage }) {
  const featured = products.slice(0, 6);

  return (
    <div className="pt-[74px]">
  
      <section className="relative min-h-[calc(100vh-74px)] bg-[#0d2b1f] flex items-center overflow-hidden">

        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
   
        <div className="absolute inset-0  pointer-events-none" />

    
   
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full flex flex-col lg:flex-row items-center gap-16 py-16">
      
          <div className="flex-1 max-w-xl">
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-10 bg-[#c9a84c]/50" />
              <span className="text-[9px] tracking-[6px] text-[#c9a84c] uppercase">Crafted for Eternity</span>
              <div className="h-px w-10 bg-[#c9a84c]/50" />
            </div>

            <h1 className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-light text-[#faf7f0] leading-[1.05] tracking-wide mb-6">
              Where<br />
              <em className="not-italic text-[#c9a84c]">Luxury</em> Meets<br />
              Artistry
            </h1>

            <p className="text-sm text-white/40 leading-relaxed max-w-md mb-10 font-light tracking-wide">
              Discover handcrafted jewelry that tells a story of timeless elegance. Each piece — a masterwork of precision, passion, and the world's finest materials.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setPage("products")}
                className="bg-[#c9a84c] text-[#0d2b1f] px-10 py-4 text-[9px] tracking-[4px] uppercase font-bold hover:bg-[#e4c877] transition-colors duration-200 shadow-[0_8px_30px_rgba(201,168,76,0.25)]"
              >
                Explore Collection
              </button>
              <button
                onClick={() => document.getElementById("featured").scrollIntoView({ behavior: "smooth" })}
                className="border border-[#c9a84c]/40 text-[#c9a84c] px-10 py-4 text-[9px] tracking-[4px] uppercase font-medium hover:border-[#c9a84c] hover:bg-[#c9a84c]/8 transition-all duration-200"
              >
                Featured Pieces
              </button>
            </div>
          </div>

          <div className="lg:w-72 grid grid-cols-2 gap-3">
            {[
              { num: "30+", label: "Exclusive Pieces" },
              { num: "4", label: "Collections" },
              { num: "18K", label: "Gold Standard" },
              { num: "100%", label: "Authenticated" },
            ].map((s) => (
              <div key={s.label} className="bg-[#1a3d2b]/80 border border-[#c9a84c]/15 p-5 text-center backdrop-blur-sm">
                <p className="font-serif text-[#c9a84c] text-2xl font-medium mb-1">{s.num}</p>
                <p className="text-[8px] tracking-[2px] uppercase text-white/30">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
      
         
        </div>
      </section>

  
      <section id="featured" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
       
          <div className="flex flex-col items-center mb-16">
            <span className="text-[8px] tracking-[6px] uppercase text-[#c9a84c] mb-4">✦ Curated Selection ✦</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-[#0d2b1f] font-light text-center tracking-wide mb-4">
              Featured Pieces
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-px w-20 bg-[#c9a84c]/40" />
              <span className="text-[#c9a84c] text-xs">◆</span>
              <div className="h-px w-20 bg-[#c9a84c]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onViewDetail={onViewDetail}
                addedIds={addedIds}
              />
            ))}
          </div>

          <div className="text-center mt-14">
            <button
              onClick={() => setPage("products")}
              className="bg-[#0d2b1f] text-[#c9a84c] px-12 py-4 text-[9px] tracking-[4px] uppercase font-bold hover:bg-[#1a3d2b] transition-colors"
            >
              View All Jewelry
            </button>
          </div>
        </div>
      </section>


  
    </div>
  );
}
