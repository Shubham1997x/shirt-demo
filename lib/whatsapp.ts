// Demo number — replace with the real business WhatsApp number (country code, no + or spaces).
export const WHATSAPP_NUMBER = "911234567890";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
