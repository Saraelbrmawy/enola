export default function CartItem({ item, onUpdateQty, onRemove }) {
  return (
    <div className="flex gap-4 items-center bg-white border border-[#e8e0cc] hover:border-[#c9a84c]/30 p-4 transition-all duration-200">

      <div className="w-20 h-20 shrink-0 bg-[#f0ebe0] border border-[#c9a84c]/15 overflow-hidden rounded-sm">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

     
      <div className="flex-1 min-w-0">
        <p className="font-serif text-[#1a1a1a] text-base leading-tight mb-0.5 truncate">{item.name}</p>
        <p className="text-[9px] tracking-[2px] uppercase text-[#8a8a7a] mb-3">{item.category}</p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onUpdateQty(item.id, -1)}
            className="w-7 h-7 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 text-[#4a4a4a] flex items-center justify-center text-sm transition-all"
          >
            −
          </button>
          <span className="text-sm font-semibold text-[#1a1a1a] w-6 text-center">{item.qty}</span>
          <button
            onClick={() => onUpdateQty(item.id, 1)}
            className="w-7 h-7 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 text-[#4a4a4a] flex items-center justify-center text-sm transition-all"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3 shrink-0">
        <button
          onClick={() => onRemove(item.id)}
          className="text-[#c9a84c]/30 hover:text-red-400 transition-colors text-lg leading-none"
          title="Remove"
        >
      
        </button>
        <div className="text-right">
          <p className="text-[8px] tracking-[2px] uppercase text-[#8a8a7a]">${item.price.toLocaleString()} each</p>
          <p className="font-bold text-[#1a3d2b] text-base">${(item.price * item.qty).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
