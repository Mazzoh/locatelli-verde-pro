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

        <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Telefono</p>
              <a href="tel:+390000000000" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                +39 000 000 0000
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Email</p>
              <a href="mailto:info@locatelliamedeo.it" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                info@locatelliamedeo.it
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <MessageCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">WhatsApp</p>
              <a
                href={`https://wa.me/390000000000?text=${encodeURIComponent("Buongiorno, vorrei richiedere un preventivo.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Scrivimi su WhatsApp
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Zona operativa</p>
              <p className="text-muted-foreground text-sm">Lombardia e zone limitrofe</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContattiSection;
