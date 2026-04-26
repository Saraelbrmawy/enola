import { useState, useEffect } from "react";
import img from "../assets/img.png"
export default function Navbar({ currentPage, setPage, cartCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { key: "home", label: "Home" },
    { key: "products", label: "Collection" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0d2b1f]/97 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-[#0d2b1f]"
      }`}
    >
  
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
     
        <button
          onClick={() => setPage("home")}
          className="flex items-center gap-3 group"
        >
       
          <div className="w-11 h-11 rounded-full bg-[#1a3d2b] border border-[#c9a84c]/30 flex items-center justify-center group-hover:border-[#c9a84c]/70 transition-all duration-300 overflow-hidden">
       <p className="text-[#c9a84c] fs-1 fw-bold ">E</p>

          </div>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-[#c9a84c] text-[1.3rem] tracking-[5px] font-medium group-hover:text-[#e4c877] transition-colors duration-300">
              ENOLA
            </span>
            <span className="text-[8px] tracking-[3px] text-[#c9a84c]/40 uppercase mt-0.5">
              Luxury Jewelry
            </span>
          </div>
        </button>

      
        <nav className="hidden md:flex items-center gap-10">
          {links.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              className={`relative text-[10px] tracking-[3px] uppercase font-medium transition-colors duration-200 pb-1 group ${
                currentPage === key
                  ? "text-[#c9a84c]"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-px bg-[#c9a84c] transition-all duration-300 ${
                  currentPage === key ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}

    
          <button
            onClick={() => setPage("cart")}
            className="relative flex items-center gap-2.5 bg-[#c9a84c]/10 border border-[#c9a84c]/30 hover:border-[#c9a84c] hover:bg-[#c9a84c]/15 text-[#c9a84c] px-5 py-2.5 text-[10px] tracking-[2.5px] uppercase font-medium transition-all duration-200"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#c9a84c] text-[#0d2b1f] text-[9px] font-bold flex items-center justify-center shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
        </nav>

        <button
          className="md:hidden text-[#c9a84c] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className={`w-5 h-0.5 bg-current transition-all mb-1 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}/>
          <div className={`w-5 h-0.5 bg-current transition-all mb-1 ${menuOpen ? "opacity-0" : ""}`}/>
          <div className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}/>
        </button>
      </div>


      {menuOpen && (
        <div className="md:hidden bg-[#0d2b1f] border-t border-[#c9a84c]/20 px-6 py-4 flex flex-col gap-4">
          {links.map(({ key, label }) => (
            <button key={key} onClick={() => { setPage(key); setMenuOpen(false); }}
              className="text-left text-[10px] tracking-[3px] uppercase text-white/70 hover:text-[#c9a84c] transition-colors py-1">
              {label}
            </button>
          ))}
          <button onClick={() => { setPage("cart"); setMenuOpen(false); }}
            className="text-left text-[10px] tracking-[3px] uppercase text-[#c9a84c] py-1">
            Cart {cartCount > 0 && `(${cartCount})`}
          </button>
        </div>
      )}

      <div className="h-px w-full bg-[#c9a84c]/15" />
    </header>
  );
}
