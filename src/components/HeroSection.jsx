import { Lock, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="topo" className="relative min-h-screen flex items-center justify-center pt-28 pb-12 overflow-hidden bg-[#030712]">
      
      {/* Radar Spin Background Elements */}
      <div 
        className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full animate-radar-spin pointer-events-none"
        style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 10%, black 25%, black 100%)', maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 10%, black 25%, black 100%)' }}
      >
        <div className="absolute top-0 left-1/2 w-[2px] h-[600px] bg-gradient-to-b from-cyan-400/30 to-transparent origin-bottom rotate-45" />
        <div className="absolute inset-0 rounded-full border border-cyan-500/10 scale-75" />
        <div className="absolute inset-0 rounded-full border border-cyan-500/5 scale-50" />
        <div className="absolute inset-0 rounded-full border border-cyan-500/5 scale-25" />
        <div className="absolute inset-0 rounded-full border border-cyan-500/10" />
      </div>

      <div className="absolute inset-0 hero-grid opacity-30" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[800px] w-full px-6 flex flex-col items-center text-center animate-fade-in">
        
        {/* Floating Top Badge */}
        <div className="glass-card px-4 py-1.5 rounded-full inline-flex items-center gap-2 mb-8 mt-4 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="font-mono text-[0.6rem] tracking-widest text-cyan-200 uppercase font-bold">
            Extensão UVA 2026
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight drop-shadow-lg">
          Proteção Digital <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            Sem Complicação.
          </span>
        </h1>

        {/* Description */}
        <p className="text-base md:text-lg text-slate-400 font-mono max-w-[600px] leading-relaxed mb-10">
          Um guia definitivo e gratuito desenhado exclusivamente para <span className="text-white">Microempreendedores Individuais (MEI)</span>. Proteja seus dados, seu dinheiro e seus clientes de ameaças reais.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full mt-4">
          <a href="#guia" className="relative group w-full sm:w-auto">
            <div className="absolute inset-0 bg-cyan-400 blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300 rounded-xl" />
            <div className="relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#030712] rounded-xl font-bold font-mono text-sm uppercase tracking-wider hover:scale-[1.02] transition-transform duration-300">
              <Lock size={18} />
              Acessar Módulos
            </div>
          </a>
          
          <a href="#contexto" className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold font-mono text-sm text-white uppercase tracking-wider transition-all duration-300 hover:border-cyan-400/50">
            <ArrowDown size={18} className="text-cyan-400 animate-bounce" />
            Entender o Projeto
          </a>
        </div>

      </div>

      {/* Ambient particles or scanlines */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent animate-scanline pointer-events-none" />

    </section>
  );
}
