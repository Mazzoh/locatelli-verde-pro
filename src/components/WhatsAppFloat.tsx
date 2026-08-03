import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "@/lib/contact";

const WhatsAppFloat = () => {
  const [href, setHref] = useState(getWhatsAppHref());

  useEffect(() => {
    const update = () => setHref(getWhatsAppHref());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <a
      href={href}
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
