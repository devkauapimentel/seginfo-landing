import { Target, Users, BookOpen, ShieldCheck, GraduationCap, Building2 } from "lucide-react";
import { NX_FEATS } from "../data/content";

export default function BentoDashboard() {
  return (
    <section id="contexto" className="relative py-24 z-10">
      <div className="max-w-[1060px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
            Contexto do Projeto
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-[500px]">
            Unindo o rigor acadêmico da Universidade Veiga de Almeida às necessidades reais do microempreendedorismo brasileiro.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          
          {/* Main UVA Card */}
          <div className="bento-item-large glass-card rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap size={120} className="text-cyan-400" />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-widest uppercase text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-lg w-fit mb-6">
                Origem Acadêmica
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">Trabalho de Extensão UVA</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-[400px]">
                Projeto desenvolvido no curso de Análise e Desenvolvimento de Sistemas (ADS). Extensão universitária é a ponte entre a academia e a sociedade — transformando conhecimento técnico em impacto social real para os 15 milhões de MEIs no Brasil.
              </p>
              
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full neon-cyan flex items-center justify-center font-display font-bold text-white bg-black">
                  RV
                </div>
                <div>
                  <span className="block text-sm text-white font-bold">Raphael Armando Baia Vazquez</span>
                  <span className="block text-xs font-mono text-cyan-400 mt-1">Autor • ADS 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main NEXTAR Card */}
          <div className="bento-item-wide glass-card rounded-3xl p-8 neon-emerald relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--color-nextar)]/10 rounded-full blur-2xl group-hover:bg-[var(--color-nextar)]/20 transition-colors" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-widest uppercase text-[var(--color-nextar)] bg-[var(--color-nextar)]/10 border border-[var(--color-nextar)]/20 px-3 py-1.5 rounded-lg w-fit mb-6">
                <Building2 size={12} />
                Parceria MEI Real
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-nextar)] flex items-center justify-center text-[#030712] shrink-0 shadow-[0_0_20px_rgba(61,220,132,0.3)]">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">NEXTAR</h3>
                  <span className="font-mono text-xs text-slate-400">Rio de Janeiro, RJ</span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Desenvolvido com foco no CNAE 4752-1/00 (Comércio de equipamentos de comunicação). Um caso real de MEI de tecnologia que lida diariamente com dados sensíveis e necessita de proteção.
              </p>
            </div>
          </div>

          {/* Small Cards */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
              <Target size={20} />
            </div>
            <h4 className="font-display text-white font-bold mb-2">Objetivo</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Levar segurança digital acessível e gratuita, sem jargões complexos.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <BookOpen size={20} />
            </div>
            <h4 className="font-display text-white font-bold mb-2">Base Científica</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fundamentado rigorosamente nas normas internacionais ISO 27001/27002.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
