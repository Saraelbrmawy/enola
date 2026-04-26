export default function ProductCard({ product, onAddToCart, onViewDetail, addedIds }) {
  const added = addedIds.includes(product.id);

  return (
    <article className="group relative bg-[#faf7f0] border border-[#e8e0cc] hover:border-[#c9a84c]/50 transition-all duration-400 hover:shadow-[0_20px_60px_rgba(13,43,31,0.12)] overflow-hidden flex flex-col">
   
      <div
        className="relative overflow-hidden cursor-pointer bg-[#f0ebe0]"
        style={{ height: "240px" }}
        onClick={() => onViewDetail(product.id)}
      >
    
        <span className="absolute top-2 left-2 w-5 h-5 border-t border-l border-[#c9a84c]/40 z-10 pointer-events-none" />
        <span className="absolute top-2 right-2 w-5 h-5 border-t border-r border-[#c9a84c]/40 z-10 pointer-events-none" />
        <span className="absolute bottom-2 left-2 w-5 h-5 border-b border-l border-[#c9a84c]/40 z-10 pointer-events-none" />
        <span className="absolute bottom-2 right-2 w-5 h-5 border-b border-r border-[#c9a84c]/40 z-10 pointer-events-none" />

  
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-[#0d2b1f]/0 group-hover:bg-[#0d2b1f]/30 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-[9px] tracking-[3px] uppercase text-[#0d2b1f] bg-[#c9a84c] px-5 py-2 font-bold shadow-lg">
            View Details
          </span>
        </div>

  
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#0d2b1f] text-[#c9a84c] text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-semibold shadow-md z-10">
            {product.badge}
          </span>
        )}
      </div>

   
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[8px] tracking-[3px] uppercase text-[#8a8a7a] mb-1.5">{product.category}</p>
        <h3
          className="font-serif text-[1.05rem] text-[#1a1a1a] leading-snug mb-3 cursor-pointer hover:text-[#1a3d2b] transition-colors line-clamp-2"
          onClick={() => onViewDetail(product.id)}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 h-px bg-[#c9a84c]/20" />
          <span className="text-[#c9a84c]/50 text-[8px]">◆</span>
          <div className="flex-1 h-px bg-[#c9a84c]/20" />
        </div>

        <p className="text-[#1a3d2b] font-bold text-base mb-4 mt-auto">
          ${product.price.toLocaleString()}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className={`w-full py-2.5 text-[9px] tracking-[3px] uppercase font-bold transition-all duration-200 ${
            added
              ? "bg-[#c9a84c] text-[#0d2b1f]"
              : "bg-[#0d2b1f] text-[#e4c877] hover:bg-[#1a3d2b] hover:text-[#c9a84c]"
          }`}
        >
          {added ? "✓  Added to Cart" : "+ Add to Cart"}
        </button>
      </div>
    </article>
  );
}
