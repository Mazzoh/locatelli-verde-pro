import { useState } from "react";
import { TreePine, Home, Building2, Trees, Wrench, ChevronDown, ChevronUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const categories = [
  {
    icon: TreePine,
    title: "Manutenzione del Verde",
    items: [
      "Taglio erba e rifinitura bordi",
      "Potatura siepi, arbusti e piante ornamentali",
      "Potature in altezza",
      "Trattamenti fitosanitari",
      "Concimazione e rigenerazione prato",
      "Creazione e manutenzione aiuole",
      "Rimozione foglie e pulizia stagionale",
    ],
  },
  {
    icon: Home,
    title: "Giardini Privati",
    items: [
      "Progettazione base e riordino giardini",
      "Installazione e manutenzione impianti di irrigazione",
      "Piantumazioni stagionali",
      "Cura del prato e gestione malattie",
    ],
  },
  {
    icon: Building2,
    title: "Condomini e Residence",
    items: [
      "Manutenzione programmata",
      "Interventi periodici o su richiesta",
      "Pulizia aree verdi comuni",
      "Gestione siepi perimetrali",
    ],
  },
  {
    icon: Trees,
    title: "Lavori Forestali",
    items: [
      "Taglio boschi",
      "Abbattimento controllato alberi",
      "Messa in sicurezza aree verdi",
      "Smaltimento ramaglie",
    ],
  },
  {
    icon: Wrench,
    title: "Altri Servizi",
    items: [
      "Sgombero verde e pulizia terreni incolti",
      "Ripristino aree abbandonate",
      "Consulenza sulla cura del verde",
    ],
  },
];

const ServiziSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useScrollAnimation();

  return (
    <section id="servizi" className="py-20 bg-background scroll-fade-up" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">I Miei Servizi</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Servizi professionali per la cura del verde, rivolti a privati, condomini, aziende e residence.
        </p>

        <div className="max-w-3xl mx-auto space-y-4">
          {categories.map((cat, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={cat.title} className="border rounded-xl overflow-hidden bg-card">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-5 text-left hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary shrink-0">
                    <cat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground flex-1">{cat.title}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
                <div
                  className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-2">
                      <ul className="space-y-2 ml-14">
                        {cat.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiziSection;
