import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const ContattiSection = () => {
  const ref = useScrollAnimation();
  return (
    <section id="contatti" className="py-20 bg-background scroll-fade-up" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Contatti</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Richiedi un preventivo gratuito o contattami per qualsiasi informazione.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            {
              icon: Phone,
              title: "Telefono",
              content: <a href="tel:+390000000000" className="text-muted-foreground hover:text-primary transition-colors text-sm">+39 000 000 0000</a>,
            },
            {
              icon: Mail,
              title: "Email",
              content: <a href="mailto:info@locatelliamedeo.it" className="text-muted-foreground hover:text-primary transition-colors text-sm">info@locatelliamedeo.it</a>,
            },
            {
              icon: MessageCircle,
              title: "WhatsApp",
              content: (
                <a
                  href={`https://wa.me/390000000000?text=${encodeURIComponent("Buongiorno, vorrei richiedere un preventivo.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Scrivimi su WhatsApp
                </a>
              ),
            },
            {
              icon: MapPin,
              title: "Zona operativa",
              content: <p className="text-muted-foreground text-sm">Lombardia e zone limitrofe</p>,
            },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-card border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="font-semibold text-foreground">{item.title}</p>
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContattiSection;
