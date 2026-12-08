// Single source of truth for contact / phone data.
// Imported by Astro component frontmatter and used for tel:, wa.me, and JSON-LD.

export const phoneTel = "+50499505549"; // tel: href format (E.164, no spaces)
export const phoneDisplay = "+504 9950-5549"; // human-readable display format
export const whatsappNumber = "50499505549"; // wa.me path segment (country code + number, no +)

export const defaultWhatsappMessage = "Hola, vi su página y quiero más información.";

export const streetAddress = "Calle Central Este, entre 11 y 12 avenida";

export const mapsLink = "https://maps.app.goo.gl/MNTXCdLWBbNa4rNr5";

// Canonical Google Business Profile place (CID from the owner's embed). Crawlers resolve this, not the shortener.
export const mapsCidLink = "https://www.google.com/maps?cid=9844488410120699632";
export const geo = { latitude: 15.744551687387986, longitude: -85.72867304278077 };
export const mapsEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7680.249001830275!2d-85.72867304278077!3d15.744551687387986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f6a53002691e003%3A0x889ea60cf8b1bef0!2sTaller%20de%20soldadura%20Los%20Camilos!5e0!3m2!1ses!2shn!4v1796741566929!5m2!1ses!2shn";

/**
 * Build a wa.me link with an optional prefilled message.
 * @param message text to prefill in WhatsApp (defaults to the greeting)
 */
export function whatsappLink(message: string = defaultWhatsappMessage): string {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
