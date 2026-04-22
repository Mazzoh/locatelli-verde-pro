export const CONTACT_PHONE_DISPLAY = "+39 347 483 4813";
export const CONTACT_PHONE_E164 = "393474834813";
export const CONTACT_EMAIL = "viscardaone@gmail.com";
export const WHATSAPP_MESSAGE = "Buongiorno, vorrei richiedere un preventivo.";

export const getWhatsAppHref = () => {
  const phoneDigits = CONTACT_PHONE_E164.replace(/\D/g, "");
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
};
