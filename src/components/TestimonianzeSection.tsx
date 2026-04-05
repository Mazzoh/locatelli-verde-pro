import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const testimonials = [
  {
    name: "Marco Bianchi",
    role: "Proprietario villa, Bergamo",
    text: "Amedeo cura il nostro giardino da oltre 5 anni. È puntuale, preciso e ha un occhio incredibile per i dettagli. Il prato non è mai stato così bello.",
    stars: 5,
  },
  {
    name: "Laura Colombo",
    role: "Amministratrice condominiale, Milano",
    text: "Gestiamo tre condomini e ci affidiamo a Locatelli per tutta la manutenzione del verde. Professionalità e affidabilità che fanno la differenza per i nostri residenti.",
    stars: 5,
  },
  {
    name: "Giuseppe Ferretti",
    role: "Titolare azienda agricola, Lecco",
    text: "Abbiamo chiamato Amedeo per un abbattimento controllato urgente dopo una tempesta. Intervento rapido, sicuro e pulizia impeccabile. Consigliatissimo.",
    stars: 5,
  },
];

const TestimonianzeSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="testimonianze" className="py-20 bg-secondary/30 scroll-fade-up" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Cosa Dicono i Clienti
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          La soddisfazione dei clienti è la mia migliore referenza.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative flex flex-col bg-card rounded-2xl border p-6 pt-8 hover:shadow-lg transition-shadow duration-300"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/15" />

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6 italic">
                "{t.text}"
              </p>

              <div className="border-t pt-4">
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonianzeSection;
