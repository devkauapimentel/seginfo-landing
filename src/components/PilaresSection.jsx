import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { CHECKLIST, THREATS } from "../data/content";

export default function PilaresSection() {
  return (
    <section id="pilares" className="relative py-24 z-10">
      <div className="max-w-[1060px] mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
            A Tríade CID
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-[600px]">
            O núcleo da norma ISO/IEC 27001. Entender esses três pilares é o suficiente para blindar 80% dos riscos de qualquer pequeno negócio.
          </p>
        </div>

        {/* Floating 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          
          {/* Confidencialidade */}
          <div className="group relative glass-card p-8 rounded-[2rem] overflow-hidden hover:-translate-y-2 border border-white/5 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)_inset] bg-[#0a1120] transition-all duration-500">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/40 transition-colors" />
            <div className="font-display text-7xl font-black text-cyan-400/40 mb-6 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-500 origin-left">C</div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">Confidencialidade</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Garantir que os dados do seu negócio sejam acessados apenas por quem tem permissão.
            </p>
            <ul className="flex flex-col gap-3">
              {['Senhas fortes e únicas', 'Criptografia de dados sensíveis', 'Controle de acesso restrito'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-mono text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Integridade */}
          <div className="group relative glass-card p-8 rounded-[2rem] overflow-hidden hover:-translate-y-2 border border-white/5 hover:border-cyan-400/30 shadow-[0_0_15px_rgba(34,211,238,0.1)_inset] bg-[#0a1120] transition-all duration-500">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-full blur-3xl group-hover:from-cyan-500/40 group-hover:to-emerald-500/40 transition-colors" />
            <div className="font-display text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400/40 to-emerald-400/40 mb-6 group-hover:from-cyan-400 group-hover:to-emerald-400 group-hover:scale-110 transition-all duration-500 origin-left">I</div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">Integridade</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Assegurar que os dados (como planilhas financeiras) não sejam adulterados ou corrompidos.
            </p>
            <ul className="flex flex-col gap-3">
              {['Backup regular testado', 'Verificação de arquivos', 'Logs de auditoria'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-mono text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Disponibilidade */}
          <div className="group relative glass-card p-8 rounded-[2rem] overflow-hidden hover:-translate-y-2 border border-white/5 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)_inset] bg-[#0a1120] transition-all duration-500">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/40 transition-colors" />
            <div className="font-display text-7xl font-black text-cyan-400/40 mb-6 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-500 origin-left">D</div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">Disponibilidade</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Garantir que os sistemas vitais estejam funcionando quando você ou seu cliente precisarem.
            </p>
            <ul className="flex flex-col gap-3">
              {['Plano de contingência', 'Sistemas em nuvem', 'Internet redundante'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-mono text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Dashboard Threats & Checklist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6">
          
          {/* Threats */}
          <div className="glass-card rounded-[2rem] p-8">
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-white mb-6">
              <ShieldAlert className="text-cyan-400" />
              Cenário de Ameaças
            </h3>
            <div className="flex flex-col gap-4">
              {THREATS.map((t, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                  <div className="flex flex-col">
                    <span className="text-sm text-slate-200 font-bold">{t.name}</span>
                    <span className="text-[0.7rem] font-mono text-slate-500">{t.desc}</span>
                  </div>
                  <div className={`px-2 py-1 rounded text-[0.6rem] font-mono font-bold border ${
                    t.lvl === 'crit' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                    t.lvl === 'high' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                    'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                  }`}>
                    {t.lbl.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div className="glass-panel neon-cyan rounded-[2rem] p-8 relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none" />
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-white mb-8 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-cyan-500 text-black flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>
              Checklist Tático de Defesa
            </h3>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 relative z-10 mt-8">
              {CHECKLIST.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 py-3 px-2 border-b border-cyan-500/10 hover:bg-white/5 transition-colors">
                  <div className="w-5 h-5 rounded border border-cyan-500/50 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={12} className="text-cyan-400" />
                  </div>
                  <span className="text-xs font-mono text-slate-300 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
