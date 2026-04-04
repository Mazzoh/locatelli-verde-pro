import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContattiSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ nome: "", email: "", telefono: "", messaggio: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.email.trim() || !form.messaggio.trim()) {
      toast({ title: "Compila tutti i campi obbligatori", variant: "destructive" });
      return;
    }
    toast({ title: "Messaggio inviato!", description: "Ti ricontatteremo al più presto." });
    setForm({ nome: "", email: "", telefono: "", messaggio: "" });
  };

  return (
    <section id="contatti" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Contatti</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Richiedi un preventivo gratuito o contattami per qualsiasi informazione.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Nome e Cognome *"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              maxLength={100}
            />
            <Input
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              maxLength={255}
            />
            <Input
              type="tel"
              placeholder="Telefono"
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              maxLength={20}
            />
            <Textarea
              placeholder="Descrivi il tuo progetto o la tua richiesta *"
              rows={5}
              value={form.messaggio}
              onChange={(e) => setForm({ ...form, messaggio: e.target.value })}
              maxLength={1000}
            />
            <Button type="submit" className="w-full" size="lg">
              Invia richiesta
            </Button>
          </form>

          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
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

            <div className="flex items-start gap-4">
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

            <div className="flex items-start gap-4">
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

            <div className="flex items-start gap-4">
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
      </div>
    </section>
  );
};

export default ContattiSection;
