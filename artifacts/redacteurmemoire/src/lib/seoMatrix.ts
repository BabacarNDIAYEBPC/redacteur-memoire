/**
 * URL helpers and content fallback for the SEO matrix
 * (Service × Country × City [× Level]).
 */

import {
  findService, findCountry, findCity, findLevel,
  type Lang, type ServiceDef, type CountryDef, type LevelDef,
  SERVICE_FR_TO_EN, SERVICE_EN_TO_FR, COUNTRY_FR_TO_EN, COUNTRY_EN_TO_FR,
} from "@/data/seoTaxonomy";

export interface MatrixUrlParts {
  lang: Lang;
  service: string;
  country: string;
  city?: string;
  level?: string;
}

export interface ResolvedMatrix {
  lang: Lang;
  service: ServiceDef;
  country: CountryDef;
  city?: { slug: string; name: string };
  level?: LevelDef;
}

export function resolveMatrix(parts: MatrixUrlParts): ResolvedMatrix | null {
  const service = findService(parts.lang, parts.service);
  const country = findCountry(parts.lang, parts.country);
  if (!service || !country) return null;
  const city = parts.city ? findCity(country, parts.city) : undefined;
  if (parts.city && !city) return null;
  const level = parts.level ? findLevel(parts.lang, parts.level) : undefined;
  if (parts.level && !level) return null;
  return { lang: parts.lang, service, country, city, level };
}

export function buildMatrixPath(m: MatrixUrlParts): string {
  const langPrefix = m.lang === "en" ? "/en" : "";
  const parts = ["/services", m.service, m.country];
  if (m.city) parts.push(m.city);
  let p = langPrefix + parts.join("/");
  if (m.level) p = `${langPrefix}/niveau/${m.level}/${m.service}/${m.country}${m.city ? `/${m.city}` : ""}`;
  return p;
}

/**
 * Returns the equivalent path in the other language, or null if no equivalent exists.
 * Used for hreflang and language switcher.
 */
export function buildAlternateLangPath(m: MatrixUrlParts): string | null {
  const targetLang: Lang = m.lang === "fr" ? "en" : "fr";
  const svcMap = m.lang === "fr" ? SERVICE_FR_TO_EN : SERVICE_EN_TO_FR;
  const ctyMap = m.lang === "fr" ? COUNTRY_FR_TO_EN : COUNTRY_EN_TO_FR;
  const targetService = svcMap[m.service];
  const targetCountry = ctyMap[m.country];
  if (!targetService || !targetCountry) return null;
  // Only carry the city across if it exists in the target-language country taxonomy.
  let targetCity: string | undefined = undefined;
  if (m.city) {
    const country = findCountry(targetLang, targetCountry);
    if (country?.cities.some((c) => c.slug === m.city)) targetCity = m.city;
    else return null; // city-level page has no exact equivalent — don't emit a bad alternate
  }
  // Also verify the resulting route fully resolves.
  if (!resolveMatrix({ lang: targetLang, service: targetService, country: targetCountry, city: targetCity })) {
    return null;
  }
  return buildMatrixPath({ lang: targetLang, service: targetService, country: targetCountry, city: targetCity });
}

/**
 * Content shape that can come from a pre-generated JSON file
 * (under /seo/<lang>/<service>__<country>[__<city>].json) or fall back to template.
 */
export interface PageContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  localContext: string[];
  methodology: { title: string; body: string }[];
  tips: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export function fallbackContent(r: ResolvedMatrix): PageContent {
  const { lang, service, country, city, level } = r;
  const loc = city ? `${city.name}, ${country.name}` : country.name;

  if (lang === "fr") {
    const fr = (s: string) => s;
    const prepLoc = city ? `à ${city.name}` : country.prep;
    const h1Bits = [service.metaNoun];
    if (level) h1Bits.push(level.name);
    h1Bits.push(prepLoc);
    return {
      metaTitle: `${service.metaNoun}${level ? ` ${level.name}` : ""} ${prepLoc} | Rédacteur Mémoire`,
      metaDescription: `Service expert de ${service.noun}${level ? ` niveau ${level.name}` : ""} ${prepLoc}. Devis gratuit, zéro plagiat, accompagnement par des rédacteurs diplômés. Tarif ${country.pricePerPage}/page.`,
      h1: h1Bits.join(" — "),
      intro: [
        `Vous recherchez un service professionnel de ${service.noun} ${prepLoc} ? Rédacteur Mémoire accompagne depuis plus de 10 ans les étudiants ${prepLoc} dans la réussite de leur projet académique.`,
        `Notre équipe de rédacteurs diplômés (Master 2 et Doctorat) maîtrise les exigences académiques spécifiques ${prepLoc}. ${country.academicNotes}`,
        `Que vous soyez ${city ? `étudiant à ${city.name}` : `étudiant ${prepLoc}`}, vous bénéficiez d'un suivi personnalisé, d'une livraison dans les délais et de révisions illimitées jusqu'à satisfaction.`,
      ],
      localContext: [
        `Connaissance fine des normes universitaires ${prepLoc}.`,
        `Tarif unique de ${country.pricePerPage} par page, sans surprise.`,
        `Communication ${country.phoneFormat} par WhatsApp, email ou téléphone.`,
        `Anti-plagiat professionnel (Compilatio ou Turnitin) inclus.`,
        `Acompte de 30 % à la commande, solde à la livraison.`,
        `Conformité totale au RGPD pour vos données d'enquête.`,
      ],
      methodology: service.methodology,
      tips: service.tips,
      faqs: [
        { q: `Travaillez-vous avec toutes les universités ${prepLoc} ?`, a: `Oui, nous intervenons pour toutes les universités et grandes écoles ${prepLoc}, y compris ${country.universities.slice(0, 3).join(", ")} et toutes les autres.` },
        { q: `Quel est le tarif pour un ${service.metaNoun.toLowerCase()} ${prepLoc} ?`, a: `Le tarif est de ${country.pricePerPage} par page, quel que soit le sujet ou la discipline. Un acompte de 30 % est demandé à la commande.` },
        { q: `Combien de temps faut-il prévoir ?`, a: `Pour ${service.averageVolume}, comptez 4 à 8 semaines selon votre délai et la complexité du sujet. Un service express est disponible pour les demandes urgentes.` },
        { q: `Mon ${service.metaNoun.toLowerCase()} sera-t-il original ?`, a: `Oui, 100 %. Chaque document est rédigé from scratch et vérifié par Compilatio ou Turnitin. Vous recevez le rapport anti-plagiat avec la livraison finale.` },
        { q: `Mes données sont-elles confidentielles ?`, a: `Absolument. Nous signons un engagement de confidentialité, vos données ne sont jamais partagées et sont supprimées après la livraison.` },
      ],
    };
  }

  // EN
  const prepLoc = city ? `in ${city.name}` : country.prep;
  return {
    metaTitle: `${service.metaNoun}${level ? ` (${level.name})` : ""} ${prepLoc} | Rédacteur Mémoire`,
    metaDescription: `Expert ${service.noun} service${level ? ` for ${level.name} level` : ""} ${prepLoc}. Free quote, zero plagiarism, support by qualified writers. Rate ${country.pricePerPage}/page.`,
    h1: `${service.metaNoun}${level ? ` — ${level.name}` : ""} ${prepLoc}`,
    intro: [
      `Looking for a professional ${service.noun} service ${prepLoc}? Rédacteur Mémoire has supported students ${prepLoc} for over 10 years in the success of their academic projects.`,
      `Our team of qualified writers (Master's and PhD level) understands the specific academic standards ${prepLoc}. ${country.academicNotes}`,
      `Whether you are ${city ? `a student in ${city.name}` : `studying ${prepLoc}`}, you benefit from personal support, on-time delivery, and unlimited revisions until full satisfaction.`,
    ],
    localContext: [
      `Deep knowledge of academic norms ${prepLoc}.`,
      `Flat rate of ${country.pricePerPage} per page, no surprises.`,
      `${country.phoneFormat} communication via WhatsApp, email, or phone.`,
      `Professional plagiarism check (Turnitin or Compilatio) included.`,
      `30% deposit upon order, balance on delivery.`,
      `Full GDPR compliance for your survey data.`,
    ],
    methodology: service.methodology,
    tips: service.tips,
    faqs: [
      { q: `Do you work with all universities ${prepLoc}?`, a: `Yes, we work with all universities and graduate schools ${prepLoc}, including ${country.universities.slice(0, 3).join(", ")} and many more.` },
      { q: `What is the rate for ${service.metaNoun.toLowerCase()} ${prepLoc}?`, a: `Our flat rate is ${country.pricePerPage} per page, regardless of subject or discipline. A 30% deposit is required upon order.` },
      { q: `How long does it take?`, a: `For ${service.averageVolume}, allow 4 to 8 weeks depending on your deadline and topic complexity. Express service is available for urgent requests.` },
      { q: `Will my ${service.metaNoun.toLowerCase()} be original?`, a: `Yes, 100%. Every document is written from scratch and verified via Turnitin or Compilatio. You receive the plagiarism report with final delivery.` },
      { q: `Is my data confidential?`, a: `Absolutely. We sign a confidentiality agreement, your data is never shared, and is deleted after delivery.` },
    ],
  };
}

/**
 * Try to load pre-generated content from public/seo. Returns null if missing (use fallback).
 */
export async function loadPreGeneratedContent(m: MatrixUrlParts): Promise<PageContent | null> {
  const base = (import.meta as any).env?.BASE_URL ?? "/";
  const key = [m.service, m.country, m.city].filter(Boolean).join("__");
  const url = `${base}seo/${m.lang}/${key}.json`.replace(/\/+/g, "/");
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) return null;
    return (await res.json()) as PageContent;
  } catch {
    return null;
  }
}
