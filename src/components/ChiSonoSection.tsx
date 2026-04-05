import { Shield, Leaf, Handshake, CalendarCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const values = [
  { icon: Shield, title: "Affidabilità", desc: "Puntualità, serietà e continuità nel rapporto con ogni cliente." },
  { icon: Leaf, title: "Cura artigianale", desc: "Ogni intervento è eseguito con attenzione e passione per il dettaglio." },
  { icon: Handshake, title: "Su misura", desc: "Soluzioni personalizzate per ogni tipo di spazio verde." },
  { icon: CalendarCheck, title: "Continuità", desc: "Manutenzione programmata per un verde sempre in ordine." },
];

const ChiSonoSection = () => {
  const ref = useScrollAnimation();
  return (
    <section id="chi-sono" className="py-20 bg-card scroll-fade-up" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Chi Sono</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-10 rounded-full" />

        <div className="max-w-3xl mx-auto mb-14">
          <p className="text-muted-foreground leading-relaxed text-center text-base md:text-lg">
            Mi chiamo <strong className="text-foreground">Amedeo Locatelli</strong> e da oltre 20 anni mi occupo della cura e manutenzione del verde in Lombardia. 
            Sono un libero professionista che ha fatto della passione per la natura il proprio mestiere. 
            Ogni giardino, ogni spazio verde, riceve la mia attenzione personale: lavoro con precisione, 
            rispetto dei tempi e un approccio artigianale che garantisce risultati duraturi.
          </p>
          <p className="text-muted-foreground leading-relaxed text-center text-base md:text-lg mt-4">
            Collaboro con privati, amministratori condominiali, aziende e residence, 
            offrendo un servizio affidabile e costante nel tempo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-background rounded-xl p-6 text-center border hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary mb-4">
                <v.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChiSonoSection;
