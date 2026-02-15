import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        {/* Left links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-[11px] tracking-editorial uppercase text-foreground/80 hover:text-foreground transition-colors">
            Bespoke
          </a>
          <a href="#" className="text-[11px] tracking-editorial uppercase text-foreground/80 hover:text-foreground transition-colors">
            Made-to-Measure
          </a>
        </div>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <a href="#" className="font-display text-2xl md:text-3xl tracking-editorial uppercase">
            LAO
          </a>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-8 ml-auto">
          <a href="#" className="hidden md:block text-[11px] tracking-editorial uppercase text-foreground/80 hover:text-foreground transition-colors">
            Experience
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-foreground p-1"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} strokeWidth={1} /> : <Menu size={20} strokeWidth={1} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-8 space-y-6">
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-foreground/80">Bespoke</a>
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-foreground/80">Made-to-Measure</a>
          <a href="#" className="block text-[11px] tracking-editorial uppercase text-foreground/80">Experience</a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
