import { ShieldAlert, ArrowUp } from "lucide-react";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#010308] py-16 mt-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      
      <div className="max-w-[1060px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-4 lg:col-span-2 lg:pr-12">
            <div className="flex items-center gap-2 text-white font-black font-display text-xl">
              <div className="w-8 h-8 shrink-0 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30">
                <ShieldAlert size={16} className="text-cyan-400" />
              </div>
              SegInfo<span className="text-cyan-400">MEI</span>
            </div>
            
            <div className="flex items-center gap-2 -mt-1">
              <span className="text-[0.62rem] text-slate-500 font-mono">Em parceria com</span>
              <div className="flex items-center gap-1 font-black text-[0.65rem] tracking-widest text-slate-300">
                <span className="text-white bg-white/10 px-1 rounded-sm">NEXTAR</span>
              </div>
            </div>
            
            <p className="text-xs font-mono text-slate-400 leading-relaxed mt-2">
              Guia educativo gratuito de Segurança da Informação para Microempreendedores. Trabalho de Extensão — Universidade Veiga de Almeida, ADS, em parceria com MEI do setor de tecnologia e comunicação. Sem fins comerciais.
            </p>
          </div>

          {/* Seções Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold font-display tracking-wide text-sm">Seções</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#topo" className="text-slate-400 hover:text-cyan-400 font-mono text-xs transition-colors">Início</a></li>
              <li><a href="#contexto" className="text-slate-400 hover:text-cyan-400 font-mono text-xs transition-colors">Sobre o Projeto</a></li>
              <li><a href="#contexto" className="text-cyan-400 hover:text-cyan-300 font-mono text-xs transition-colors font-bold">Parceria MEI × UVA</a></li>
              <li><a href="#pilares" className="text-slate-400 hover:text-cyan-400 font-mono text-xs transition-colors">Pilares CID</a></li>
              <li><a href="#guia" className="text-slate-400 hover:text-cyan-400 font-mono text-xs transition-colors">Módulos do Guia</a></li>
              <li><a href="#casos" className="text-slate-400 hover:text-cyan-400 font-mono text-xs transition-colors">Casos Reais</a></li>
            </ul>
          </div>

          {/* Normas Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold font-display tracking-wide text-sm">Normas & Leis</h4>
            <ul className="flex flex-col gap-3">
              <li><span className="text-slate-400 font-mono text-xs">ISO/IEC 27001:2013</span></li>
              <li><span className="text-slate-400 font-mono text-xs">ISO/IEC 27002:2013</span></li>
              <li><span className="text-slate-400 font-mono text-xs">LGPD — Lei 13.709/2018</span></li>
              <li><span className="text-slate-400 font-mono text-xs">ABNT NBR 6023:2018</span></li>
              <li><a href="https://cartilha.cert.br" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 font-mono text-xs transition-colors">Cartilha CERT.br ↗</a></li>
              <li><a href="https://www.gov.br/anpd" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 font-mono text-xs transition-colors">Portal ANPD ↗</a></li>
            </ul>
          </div>

          {/* Info Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold font-display tracking-wide text-sm">Informações</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-slate-400 font-mono text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600" /> Raphael A. B. Vazquez
              </div>
              <div className="flex items-center gap-2 text-slate-400 font-mono text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600" /> ADS — Extensão UVA
              </div>
              <div className="flex items-center gap-2 text-slate-400 font-mono text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600" /> Univ. Veiga de Almeida
              </div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Parceria MEI · 2026
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5">
          <span className="font-mono text-[0.65rem] text-slate-500 text-center lg:text-left leading-relaxed">
            © 2026 Raphael Armando Baia Vazquez · UVA · Extensão · Parceria MEI TI/Comunicação · Conteúdo educativo gratuito
          </span>
          <div className="flex flex-wrap justify-center gap-2 font-mono text-[0.6rem] uppercase tracking-widest font-bold">
            <span className="px-2 py-1 rounded-sm bg-white/5 text-slate-400 border border-white/5">ISO 27001</span>
            <span className="px-2 py-1 rounded-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">LGPD</span>
            <span className="px-2 py-1 rounded-sm bg-white/5 text-slate-400 border border-white/5">ABNT</span>
            <span className="px-2 py-1 rounded-sm bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Extensão UVA</span>
          </div>
        </div>
      </div>
      
      {/* Back to top button */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all"
        aria-label="Voltar ao topo"
      >
        <ArrowUp size={16} />
      </button>
    </footer>
  );
}
