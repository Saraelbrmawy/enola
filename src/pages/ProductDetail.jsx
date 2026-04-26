import products from "../data/products.json";

export default function ProductDetail({ productId, onAddToCart, onBack, addedIds }) {
  const product = products.find((p) => p.id === productId);

  if (!product)
    return (
      <div className="pt-[74px] min-h-screen flex items-center justify-center">
        <p className="font-serif text-2xl text-[#8a8a7a]">Product not found.</p>
      </div>
    );

  const added = addedIds.includes(product.id);

  return (
    <div className="pt-[74px] min-h-screen bg-[#faf7f0]">
      <div className="max-w-5xl mx-auto px-6 py-12">

        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[9px] tracking-[2.5px] uppercase text-[#8a8a7a] hover:text-[#1a3d2b] mb-10 transition-colors group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
       
          <div className="relative">
            <div className="absolute -inset-3 border border-[#c9a84c]/15 pointer-events-none" />
            <div className="aspect-square bg-[#f0ebe0] border border-[#e8e0cc] overflow-hidden shadow-[0_20px_80px_rgba(13,43,31,0.1)] relative">
            
              <span className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#c9a84c]/30 z-10" />
              <span className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#c9a84c]/30 z-10" />
              <span className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#c9a84c]/30 z-10" />
              <span className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#c9a84c]/30 z-10" />
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.badge && (
              <span className="absolute top-2 left-2 bg-[#0d2b1f] text-[#c9a84c] text-[8px] tracking-[2px] uppercase px-3 py-1.5 font-bold z-10">
                {product.badge}
              </span>
            )}
          </div>

     
          <div className="pt-3">
            <p className="text-[8px] tracking-[4px] uppercase text-[#c9a84c] mb-3">{product.category}</p>
            <h1 className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] text-[#0d2b1f] font-light leading-tight mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-[#1a3d2b] font-bold text-2xl">${product.price.toLocaleString()}</span>
              <div className="flex-1 h-px bg-[#c9a84c]/20" />
              <span className="text-[#c9a84c] text-xs">◆</span>
            </div>

            <p className="text-sm text-[#4a4a4a] leading-relaxed mb-8 font-light">{product.desc}</p>

            <div className="bg-white border border-[#e8e0cc] p-5 mb-8">
              <p className="text-[8px] tracking-[3px] uppercase text-[#8a8a7a] mb-4">Piece Details</p>
              <div className="grid grid-cols-1 gap-2.5">
                {product.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-[#4a4a4a]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onAddToCart(product)}
              className={`w-full py-4 text-[9px] tracking-[4px] uppercase font-bold transition-all duration-200 ${
                added
                  ? "bg-[#c9a84c] text-[#0d2b1f]"
                  : "bg-[#0d2b1f] text-[#c9a84c] hover:bg-[#1a3d2b]"
              }`}
            >
              {added ? "✓  Added to Cart" : "+ Add to Cart"}
            </button>

            <p className="text-center text-[8px] tracking-[2px] text-[#8a8a7a] mt-4">
              Free shipping on orders over $500 · Authenticity Guaranteed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
