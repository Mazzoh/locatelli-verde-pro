import { TreePine } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <TreePine className="h-5 w-5" />
              Locatelli Amedeo
            </div>
            <p className="text-primary-foreground/70 text-sm">
              Manutentore del Verde — Libero Professionista
              <br />
              Oltre 20 anni di esperienza in Lombardia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Link rapidi</h4>
            <ul className="space-y-1 text-sm text-primary-foreground/70">
              <li><a href="#home" className="hover:text-primary-foreground transition-colors">Home</a></li>
              <li><a href="#chi-sono" className="hover:text-primary-foreground transition-colors">Chi Sono</a></li>
              <li><a href="#servizi" className="hover:text-primary-foreground transition-colors">Servizi</a></li>
              <li><a href="#galleria" className="hover:text-primary-foreground transition-colors">Galleria</a></li>
              <li><a href="#testimonianze" className="hover:text-primary-foreground transition-colors">Testimonianze</a></li>
              <li><a href="#contatti" className="hover:text-primary-foreground transition-colors">Contatti</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contatti</h4>
            <ul className="space-y-1 text-sm text-primary-foreground/70">
              <li>Tel: +39 000 000 0000</li>
              <li>Email: info@locatelliamedeo.it</li>
              <li>Zona: Lombardia e limitrofe</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Locatelli Amedeo — Tutti i diritti riservati
        </div>
      </div>
    </footer>
  );
};

export default Footer;
