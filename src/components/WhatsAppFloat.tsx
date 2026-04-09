import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  return (
    <a
      href={`https://api.whatsapp.com/send?phone=390000000000&text=${encodeURIComponent("Buongiorno, vorrei richiedere un preventivo.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Contattaci su WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
};

export default WhatsAppFloat;
