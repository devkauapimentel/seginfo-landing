import { useState } from "react";
import { Lightbulb, Database, Target, Shield, BookOpen, Key, Lock, Smartphone, Users, MailWarning, MessageSquareWarning, BrainCircuit, AlertTriangle, Copy, Cloud, FolderArchive, TestTube, Router, Network, Wifi, Activity, Scale, FileText, CheckSquare, Siren, QrCode, CreditCard, ShoppingCart, LineChart, OctagonAlert, ShieldAlert, Megaphone, Wrench } from "lucide-react";
import { MODULES } from "../data/content";

const ICON_MAP = {
  Database, Target, Shield, BookOpen, Key, Lock, Smartphone, Users,
  MailWarning, MessageSquareWarning, BrainCircuit, AlertTriangle, Copy, Cloud,
  FolderArchive, TestTube, Router, Network, Wifi, Activity, Scale, FileText,
  CheckSquare, Siren, QrCode, CreditCard, ShoppingCart, LineChart, OctagonAlert,
  ShieldAlert, Megaphone, Wrench
};

export default function GuiaSection() {
  const [activeModId, setActiveModId] = useState(MODULES[0].id);
  const activeModule = MODULES.find(m => m.id === activeModId);

  return (
    <section id="guia" className="relative py-24 z-10">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-1 rounded-full bg-cyan-400 mb-6 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Central de Inteligência
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-[600px]">
            Acesse os 8 módulos de defesa desenhados para proteger cada frente do seu negócio.
          </p>
        </div>

        {/* Dashboard Layout */}
        <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[800px]">
          
          {/* Sidebar Tabs */}
          <div className="w-full lg:w-[350px] glass-card rounded-[2rem] p-4 flex flex-col gap-2 overflow-y-auto custom-scrollbar shrink-0">
            {MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActiveModId(mod.id)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4 ${
                  activeModId === mod.id 
                    ? "bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)_inset]" 
                    : "bg-transparent border border-transparent hover:bg-white/5"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold shrink-0 text-sm ${
                  activeModId === mod.id ? "bg-cyan-400 text-black shadow-[0_0_15px_rgba(34,211,238,0.5)]" : "bg-white/5 text-slate-400 border border-white/10"
                }`}>
                  {String(mod.id).padStart(2, '0')}
                </div>
                <span className={`font-mono text-[0.7rem] font-bold leading-snug ${
                  activeModId === mod.id ? "text-cyan-400" : "text-slate-400"
                }`}>
                  {mod.title}
                </span>
              </button>
            ))}
          </div>

          {/* Main Content Pane */}
          <div className="flex-1 glass-panel neon-cyan rounded-[2rem] p-6 md:p-12 overflow-y-auto custom-scrollbar relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-emerald-400 to-transparent" />
            
            {/* The "key" prop forces React to remount the component and replay animations when activeModId changes */}
            <div key={activeModule.id} className="animate-fade-in flex flex-col min-h-full pb-8">
              
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono font-black text-2xl w-16 h-16 rounded-2xl shadow-[0_0_15px_rgba(34,211,238,0.2)] shrink-0">
                  {String(activeModule.id).padStart(2, '0')}
                </div>
                <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {activeModule.title}
                </h3>
              </div>

              <p className="text-sm font-mono text-slate-300 leading-relaxed mb-12 max-w-[700px]">
                {activeModule.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {activeModule.blocks.map((block, bIdx) => {
                  const IconComponent = ICON_MAP[block.icon] || Shield;
                  return (
                    <div key={bIdx} className="bg-black/30 border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 transition-colors">
                      <h4 className="flex items-center gap-3 font-display text-lg font-bold text-cyan-400 mb-5">
                        <IconComponent size={20} className="shrink-0 text-emerald-400" />
                        {block.title}
                      </h4>
                      <ul className="flex flex-col gap-3">
                        {block.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-3 text-xs font-mono text-slate-400 leading-relaxed">
                            <span className="text-cyan-500/50 mt-1">»</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {activeModule.tip && (
                <div className="mt-auto glass-card neon-emerald rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,1)]" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Lightbulb size={24} />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-bold text-emerald-400 tracking-widest uppercase mb-2">Protocolo de Ação Imediata</h4>
                      <p className="text-sm text-slate-300 font-mono leading-relaxed">
                        {activeModule.tip}
                      </p>
                    </div>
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
