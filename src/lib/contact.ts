export const CONTACT_PHONE_DISPLAY = "+39 347 483 4813";
export const CONTACT_PHONE_E164 = "393474834813";
export const CONTACT_EMAIL = "viscardaone@gmail.com";
export const WHATSAPP_MESSAGE = "Buongiorno, vorrei richiedere un preventivo.";

export const isMobileDevice = () => {
  if (typeof navigator === "undefined") return false;
  return (
    /Android|iPhone|iPad|iPod|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile/i.test(
      navigator.userAgent
    ) ||
    (typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth < 1024)
  );
};

export const getWhatsAppHref = () => {
  const phoneDigits = CONTACT_PHONE_E164.replace(/\D/g, "");
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  if (isMobileDevice()) {
    return `whatsapp://send?phone=${phoneDigits}&text=${text}`;
  }
  return `https://web.whatsapp.com/send?phone=${phoneDigits}&text=${text}`;
};
