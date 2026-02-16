import { useState } from "react";
import { Menu, X } from "lucide-react";
import LAOlogo from "@/assets/LAOlogo.jpg"

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-lao-dark/90 backdrop-blur py-4">
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        {/* Left links */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#services" className="text-[11px] tracking-editorial uppercase text-lao-cream/80 hover:text-lao-gold transition-colors">
            Servicios
          </a>
          <a href="#process" className="text-[11px] tracking-editorial uppercase text-lao-cream/80 hover:text-lao-gold transition-colors">
            Procesos
          </a>
        </div>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <a href="#" className="font-display text-2xl md:text-3xl tracking-editorial uppercase">
            <img src={LAOlogo} alt="LAO" className="h-20 w-auto object-contain" />
          </a>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-8 ml-auto">
          
          <a href="#appointment" className="hidden md:block text-[11px] tracking-editorial uppercase text-lao-cream/80 hover:text-lao-gold transition-colors">
            Agendar una cita
          </a>
          <a href="https://wa.me/8299152598" className="hidden md:block text-[11px] tracking-editorial uppercase text-lao-cream/80 hover:text-lao-gold transition-colors">
            Escribenos
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-lao-cream p-1 lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} strokeWidth={1} /> : <Menu size={20} strokeWidth={1} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-lao-dark border-t border-border px-6 py-8 space-y-6">
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-lao-cream/80">Bespoke</a>
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-lao-cream/80">Made-to-Measure</a>
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-lao-cream/80">Experience</a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
