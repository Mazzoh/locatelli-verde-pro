import { Button } from "@/components/ui/button";
import { Award, Clock, Heart, Users } from "lucide-react";

const badges = [
  { icon: Award, label: "Esperienza pluriennale" },
  { icon: Clock, label: "Interventi rapidi" },
  { icon: Heart, label: "Cura artigianale" },
  { icon: Users, label: "Privati e aziende" },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16"
      style={{
        background:
          "linear-gradient(135deg, hsl(104 55% 20% / 0.92), hsl(104 55% 20% / 0.75)), url('https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=1920&q=80') center/cover no-repeat",
      }}
    >
      <div className="container mx-auto px-4 text-center py-20">
        <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mb-4 font-medium">
          Libero Professionista — Lombardia
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
          Locatelli Amedeo
          <br />
          <span className="text-primary-foreground/90 text-3xl md:text-5xl font-semibold">
            Manutentore del Verde
          </span>
        </h1>
        <p className="text-primary-foreground/85 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Oltre 20 anni di esperienza nella cura, gestione e valorizzazione di spazi verdi privati e condominiali in tutta la Lombardia.
        </p>
        <Button size="lg" className="text-base px-10 py-7 font-bold rounded-full bg-background text-primary shadow-[0_8px_30px_-6px_hsl(var(--primary)/0.5)] hover:shadow-[0_12px_40px_-4px_hsl(var(--primary)/0.6)] hover:scale-105 active:scale-100 transition-all duration-300 border-2 border-background/20 hover:bg-background/90" asChild>
          <a href="#contatti">Richiedi un preventivo gratuito</a>
        </Button>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4 border border-primary-foreground/20"
            >
              <badge.icon className="h-6 w-6 text-primary-foreground" />
              <span className="text-primary-foreground/90 text-xs font-medium text-center">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
