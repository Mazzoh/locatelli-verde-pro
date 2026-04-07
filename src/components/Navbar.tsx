import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, TreePine } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Chi Sono", href: "#chi-sono" },
  { label: "Servizi", href: "#servizi" },
  { label: "Galleria", href: "#galleria" },
  { label: "Testimonianze", href: "#testimonianze" },
  { label: "Contatti", href: "#contatti" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-bold text-xl text-primary">
          <TreePine className="h-6 w-6" />
          <span>Locatelli Amedeo</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm">
            <a href="#contatti">Richiedi Preventivo</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b pb-4 px-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="w-full">
            <a href="#contatti" onClick={() => setIsOpen(false)}>Richiedi Preventivo</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
