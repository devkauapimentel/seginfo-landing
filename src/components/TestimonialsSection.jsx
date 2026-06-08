import { MessageSquareQuote, Star } from "lucide-react";
import { DEPOIMENTOS } from "../data/content";

export default function TestimonialsSection() {
  return (
    <section id="casos" className="relative py-24 z-10">
      <div className="max-w-[1060px] mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-1 rounded-full bg-emerald-400 mb-6 shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
            Casos Reais. Impacto Real.
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-[600px]">
            Como o conhecimento de segurança digital aplicado previne prejuízos reais para microempreendedores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPOIMENTOS.map((dep, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-8 rounded-[2rem] flex flex-col relative overflow-hidden group ${
                dep.featured ? "neon-cyan bg-cyan-950/10" : ""
              }`}
            >
              <div className="absolute -top-6 -right-6 text-white/5 font-display text-9xl font-black rotate-12 group-hover:text-cyan-400/5 transition-colors">
                "
              </div>
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-cyan-400 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                ))}
              </div>

              <p className="text-sm font-mono text-slate-300 leading-relaxed mb-8 flex-grow relative z-10">
                "{dep.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto relative z-10 border-t border-white/5 pt-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] shrink-0 bg-gradient-to-br ${dep.av}`}>
                  {dep.ini}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-white font-bold">{dep.name}</span>
                  <span className="text-xs font-mono text-cyan-400 mt-0.5">{dep.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
