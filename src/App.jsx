import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import BentoDashboard from "./components/BentoDashboard";
import PilaresSection from "./components/PilaresSection";
import GuiaSection from "./components/GuiaSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ReferencesSection from "./components/ReferencesSection";
import FooterSection from "./components/FooterSection";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      {/* Global Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-glow-pulse" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      
      <NavBar />
      <main>
        <HeroSection />
        <BentoDashboard />
        <PilaresSection />
        <GuiaSection />
        <TestimonialsSection />
        <ReferencesSection />
      </main>
      <FooterSection />

      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-cyan-400 hover:text-[#030712] hover:bg-cyan-400 transition-all duration-500 shadow-[0_0_20px_rgba(34,211,238,0.2)] ${
          scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}

export default App;
