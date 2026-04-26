import CartItem from "../components/CartItem";

export default function Cart({ cart, onUpdateQty, onRemove, setPage }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  if (cart.length === 0)
    return (
      <div className="pt-[74px] min-h-screen bg-[#faf7f0] flex items-center justify-center">
        <div className="text-center py-20 px-6">
          <div className="w-20 h-20 rounded-full border border-[#c9a84c]/30 flex items-center justify-center text-3xl mx-auto mb-6 bg-[#f5efe0]">
            🛍
          </div>
          <h2 className="font-serif text-3xl text-[#0d2b1f] font-light mb-3">Your cart is empty</h2>
          <p className="text-sm text-[#8a8a7a] mb-8">Discover our exquisite collection of handcrafted jewelry.</p>
          <button
            onClick={() => setPage("products")}
            className="bg-[#0d2b1f] text-[#c9a84c] px-10 py-3.5 text-[9px] tracking-[3px] uppercase font-bold hover:bg-[#1a3d2b] transition-colors"
          >
            Discover Jewelry
          </button>
        </div>
      </div>
    );

  return (
    <div className="pt-[74px] min-h-screen bg-[#faf7f0]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[8px] tracking-[5px] uppercase text-[#c9a84c] mb-1">✦ Review Order</p>
            <h1 className="font-serif text-4xl text-[#0d2b1f] font-light">Your Cart</h1>
          </div>
          <p className="text-[9px] tracking-[2px] uppercase text-[#8a8a7a]">
            {cart.reduce((s, i) => s + i.qty, 0)} item{cart.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
       
          <div className="space-y-2">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} onUpdateQty={onUpdateQty} onRemove={onRemove} />
            ))}
          </div>

     
          <div className="bg-[#0d2b1f] p-6 sticky top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-[#c9a84c]/20" />
              <p className="text-[8px] tracking-[4px] uppercase text-[#c9a84c]">Summary</p>
              <div className="h-px flex-1 bg-[#c9a84c]/20" />
            </div>

            <div className="space-y-3 mb-5">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-[10px] text-white/40 gap-3">
                  <span className="truncate">{item.name} ×{item.qty}</span>
                  <span className="shrink-0">${(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-3 pb-3 flex justify-between text-[10px] text-white/40">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-[#c9a84c]" : ""}>{shipping === 0 ? "Free" : `$${shipping}`}</span>
            </div>

            <div className="border-t border-[#c9a84c]/20 pt-4 mb-6 flex justify-between">
              <span className="text-[10px] tracking-[2px] uppercase text-white/60">Total</span>
              <span className="text-[#c9a84c] text-xl font-serif font-medium">${total.toLocaleString()}</span>
            </div>

            <button
              onClick={() => setPage("checkout")}
              className="w-full bg-[#c9a84c] text-[#0d2b1f] py-4 text-[9px] tracking-[3px] uppercase font-bold hover:bg-[#e4c877] transition-colors shadow-[0_8px_30px_rgba(201,168,76,0.2)]"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => setPage("products")}
              className="w-full mt-3 py-2.5 text-[8px] tracking-[2px] uppercase text-white/30 hover:text-white/60 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
