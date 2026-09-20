// Single source of truth for contact / phone data.
// Imported by Astro component frontmatter and used for tel:, wa.me, and JSON-LD.

export const phoneTel = "+50499505549"; // tel: href format (E.164, no spaces)
export const phoneDisplay = "+504 9950-5549"; // human-readable display format
export const whatsappNumber = "50499505549"; // wa.me path segment (country code + number, no +)

export const defaultWhatsappMessage = "Hola, vi su página y quiero más información.";

export const mapsLink = "https://maps.app.goo.gl/7FSxQtjbjdvgrZr77";

/**
 * Build a wa.me link with an optional prefilled message.
 * @param message text to prefill in WhatsApp (defaults to the greeting)
 */
export function whatsappLink(message: string = defaultWhatsappMessage): string {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
