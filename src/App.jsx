import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";


function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed bottom-8 right-8 z-[9999] flex items-center gap-3 bg-[#0d2b1f] text-[#e4c877] px-5 py-4 text-[10px] tracking-[2px] uppercase font-medium border-l-2 border-[#c9a84c] shadow-[0_10px_40px_rgba(0,0,0,0.3)] animate-[slideIn_0.3s_ease]">
      <span className="text-[#c9a84c]">✦</span>
      {message}
    </div>
  );
}


function Footer({ setPage }) {
  return (
    <footer className="bg-[#0d2b1f] pt-14 pb-7 px-6 relative overflow-hidden">
    
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `radial-gradient(circle, #c9a84c 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
       
          <div>
            <div className="font-serif text-[#c9a84c] text-2xl tracking-[4px] mb-1">ENOLA</div>
            <div className="text-[7px] tracking-[3px] text-[#c9a84c]/35 uppercase mb-4">Luxury Jewelry Store</div>
            <p className="text-[11px] text-white/25 leading-relaxed">
              Handcrafted jewelry for those who appreciate the finest things in life. Every piece tells a story of timeless elegance.
            </p>
          </div>

       
          <div>
            <h4 className="text-[8px] tracking-[3px] uppercase text-[#c9a84c]/60 mb-5">Navigate</h4>
            {["home", "products", "cart"].map((p) => (
              <button key={p} onClick={() => setPage(p)}
                className="block text-[11px] text-white/30 hover:text-[#c9a84c] mb-2.5 transition-colors capitalize tracking-wide text-left">
                {p}
              </button>
            ))}
          </div>

        
          <div>
            <h4 className="text-[8px] tracking-[3px] uppercase text-[#c9a84c]/60 mb-5">Collections</h4>
            {["Rings", "Necklaces", "Earrings", "Bracelets"].map((c) => (
              <button key={c} onClick={() => setPage("products")}
                className="block text-[11px] text-white/30 hover:text-[#c9a84c] mb-2.5 transition-colors tracking-wide text-left">
                {c}
              </button>
            ))}
          </div>
        </div>

   
        <div className="border-t border-[#c9a84c]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[9px] text-white/20 tracking-widest">
            © 2026 ENOLA Luxury Jewelry · All Rights Reserved
          </p>
          <p className="text-[9px] text-white/15 tracking-widest">Cairo, Egypt</p>
        </div>
      </div>
    </footer>
  );
}


export default function App() {
  const [page, setPage] = useState("home");
  const [detailId, setDetailId] = useState(null);
  const [prevPage, setPrevPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [addedIds, setAddedIds] = useState([]);

  const navigate = useCallback((p) => {
    setPrevPage((prev) => prev);
    setPage((curr) => { setPrevPage(curr); return p; });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleAddToCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedIds((prev) => (prev.includes(product.id) ? prev : [...prev, product.id]));
    setToast(`${product.name} added to cart`);
  }, []);

  const handleViewDetail = useCallback((id) => {
    setDetailId(id);
    navigate("detail");
  }, [navigate]);

  const handleUpdateQty = useCallback((id, delta) =>
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))), []);

  const handleRemove = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    setAddedIds((prev) => prev.filter((i) => i !== id));
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home onAddToCart={handleAddToCart} onViewDetail={handleViewDetail} addedIds={addedIds} setPage={navigate} />;
      case "products":
        return <Products onAddToCart={handleAddToCart} onViewDetail={handleViewDetail} addedIds={addedIds} />;
      case "detail":
        return <ProductDetail productId={detailId} onAddToCart={handleAddToCart} onBack={() => navigate(prevPage)} addedIds={addedIds} />;
      case "cart":
        return <Cart cart={cart} onUpdateQty={handleUpdateQty} onRemove={handleRemove} setPage={navigate} />;
      case "checkout":
        return <Checkout cart={cart} onOrderPlaced={() => { setCart([]); setAddedIds([]); }} />;
      default:
        return null;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
        * { font-family: 'Jost', sans-serif; }
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif !important; }
        @keyframes slideIn { from { transform: translateX(90px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d2b1f; }
        ::-webkit-scrollbar-thumb { background: #c9a84c40; }
        ::-webkit-scrollbar-thumb:hover { background: #c9a84c; }
      `}</style>

      <div className="min-h-screen bg-[#faf7f0] text-[#1a1a1a]">
        <Navbar currentPage={page} setPage={navigate} cartCount={cartCount} />
        <main>{renderPage()}</main>
        {page !== "checkout" && <Footer setPage={navigate} />}
        {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      </div>
    </>
  );
}
