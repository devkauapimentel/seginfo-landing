import { useState, useEffect } from "react";
import { ShieldAlert, Menu, X } from "lucide-react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none transition-all duration-700">
      <div className={`mx-auto w-full max-w-[1000px] pointer-events-auto transition-all duration-700 ${
        scrolled || menuOpen
          ? "bg-slate-900/95 backdrop-blur-3xl py-4 px-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-3xl border-t border-white/10 border-b border-transparent border-x border-transparent" 
          : "bg-transparent py-6 px-4 rounded-none border-t border-transparent border-b border-transparent border-x border-transparent"
      }`}>
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#topo" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-xl blur-md group-hover:bg-cyan-500/40 transition-all duration-500" />
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center">
                <ShieldAlert size={16} className="text-[#030712]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-white text-lg leading-none tracking-wide group-hover:text-cyan-400 transition-colors">
                SegInfo
              </span>
              <span className="font-mono text-[0.6rem] text-emerald-400 font-bold tracking-widest mt-0.5 uppercase">
                UVA × NEXTAR
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 transition-all duration-700">
            {["Contexto", "Pilares", "Guia", "Casos"].map((item) => (
              <li key={item} className="relative group">
                <a
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="py-2 text-[0.8rem] font-mono font-bold uppercase tracking-widest text-slate-300 group-hover:text-cyan-400 transition-colors"
                >
                  {item}
                </a>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a href="#guia" className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-[#030712] bg-cyan-400 hover:bg-white transition-colors shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              Acessar Guia
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 p-4 bg-[#030712] backdrop-blur-3xl rounded-2xl mx-4 flex flex-col gap-2 border border-cyan-500/20 shadow-[0_20px_40px_rgba(0,0,0,0.9)] z-50">
            {["Contexto", "Pilares", "Guia", "Casos"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="p-3 text-sm font-mono text-slate-300 border-b border-white/5"
              >
                {item}
              </a>
            ))}
            <a href="#guia" onClick={() => setMenuOpen(false)} className="mt-2 p-3 text-center text-sm font-bold bg-cyan-400 text-[#030712] rounded-lg">
              Acessar Guia
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
