/**
 * Language- and context-aware WhatsApp link builder.
 * The phone is constant. Only the prefilled message changes.
 */

const PHONE = "33661956495";

interface BuildArgs {
  lang?: "fr" | "en";
  serviceLabel?: string;
  countryName?: string;
  cityName?: string;
}

export function buildWhatsAppMessage({ lang = "fr", serviceLabel, countryName, cityName }: BuildArgs = {}): string {
  if (lang === "en") {
    const loc = cityName ? `from ${cityName}` : countryName ? `from ${countryName}` : "";
    const svc = serviceLabel ? ` about ${serviceLabel}` : "";
    return `Hello, I would like more information${svc}${loc ? `, ${loc}` : ""}.`.trim();
  }
  const loc = cityName ? `depuis ${cityName}` : countryName ? `depuis ${countryName}` : "";
  const svc = serviceLabel ? ` concernant ${serviceLabel}` : "";
  return `Bonjour, je souhaite plus d'informations${svc}${loc ? `, ${loc}` : ""}.`.trim();
}

export function buildWhatsAppUrl(args: BuildArgs = {}): string {
  const msg = buildWhatsAppMessage(args);
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}

/**
 * Detect language from the current pathname (returns "en" if path starts with /en/).
 */
export function detectLangFromPath(pathname: string): "fr" | "en" {
  // Strip Vite base from comparison
  const base = (import.meta as any).env?.BASE_URL?.replace(/\/$/, "") ?? "";
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return path === "/en" || path.startsWith("/en/") ? "en" : "fr";
}
