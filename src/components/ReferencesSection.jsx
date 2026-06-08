import { Terminal, ExternalLink, ShieldCheck } from "lucide-react";
import { REFS } from "../data/content";
import { useState, useEffect, useRef } from "react";

export default function ReferencesSection() {
  const [bootSeq, setBootSeq] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer1 = setTimeout(() => setBootSeq(1), 1500);
          const timer2 = setTimeout(() => setBootSeq(2), 3000);
          const timer3 = setTimeout(() => setBootSeq(3), 4500);
          const timer4 = setTimeout(() => setBootSeq(4), 5500);
          return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
            clearTimeout(timer4);
          };
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="referencias" className="relative py-24 z-10">
      <div className="max-w-[1060px] mx-auto px-6">
        
        <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
          <Terminal className="text-cyan-400" size={24} />
          <h2 className="font-mono text-xl font-bold text-white tracking-widest uppercase">
            System.References
          </h2>
        </div>

        {/* Hacker Terminal Window */}
        <div className="glass-panel bg-[#01050b] rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(34,211,238,0.05)] overflow-hidden font-mono text-sm">
          
          {/* Terminal Header */}
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="mx-auto text-xs text-slate-500 tracking-widest">
              root@seginfo:~/knowledge_base
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 md:p-8 relative h-[450px] overflow-y-auto custom-scrollbar">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-2">
              <div className="text-emerald-400">
                <span className="text-cyan-400">root@seginfo:~$</span> ./decrypt_abnt.sh
              </div>
              
              {bootSeq >= 1 && (
                <div className="text-slate-400">
                  [+] INICIANDO CONEXÃO SEGURA COM SERVIDOR ABNT... OK
                </div>
              )}
              {bootSeq >= 2 && (
                <div className="text-slate-400">
                  [+] BAIXANDO PACOTES DE NORMAS NBR 6023:2018... OK
                </div>
              )}
              {bootSeq >= 3 && (
                <div className="text-emerald-400 flex items-center gap-2">
                  <ShieldCheck size={14} /> DESCRIPTOGRAFIA CONCLUÍDA. 13 REGISTROS ENCONTRADOS.
                </div>
              )}
              
              {bootSeq >= 4 && (
                <div className="mt-8 flex flex-col gap-6 animate-fade-in">
                  {REFS.map((ref, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row gap-4 border-l-2 border-cyan-500/30 pl-4 py-1 hover:border-cyan-400 hover:bg-cyan-500/5 transition-colors group">
                      <div className="w-24 shrink-0">
                        <span className="text-xs text-cyan-500 group-hover:text-cyan-300">
                          [{ref.type.toUpperCase()}]
                        </span>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <p className="text-slate-300 leading-relaxed mb-2 group-hover:text-white transition-colors text-xs md:text-sm">
                          {ref.citation}
                        </p>
                        {ref.url && (
                          <a href={ref.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-emerald-500 hover:text-emerald-400 w-fit underline decoration-emerald-500/30 underline-offset-4">
                            <ExternalLink size={12} />
                            Acessar Fonte Original
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="mt-6 flex items-center text-cyan-400">
                    <span className="mr-2">root@seginfo:~$</span> 
                    <span className="w-2 h-4 bg-cyan-400 animate-pulse" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
