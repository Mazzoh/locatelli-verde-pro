export const CONTACT_PHONE_DISPLAY = "+39 000 000 0000";
export const CONTACT_PHONE_E164 = "390000000000";
export const CONTACT_EMAIL = "info@locatelliamedeo.it";
export const WHATSAPP_MESSAGE = "Buongiorno, vorrei richiedere un preventivo.";

export const getWhatsAppHref = () => {
  const phoneDigits = CONTACT_PHONE_E164.replace(/\D/g, "");
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
};
