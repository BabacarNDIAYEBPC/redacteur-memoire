/**
 * URL helpers and content fallback for the SEO matrix
 * (Service × Country × City [× Level]) and (Service × School [× Level]).
 */

import {
  findService, findCountry, findCity, findLevel,
  type Lang, type ServiceDef, type CountryDef, type LevelDef,
  SERVICE_FR_TO_EN, SERVICE_EN_TO_FR, COUNTRY_FR_TO_EN, COUNTRY_EN_TO_FR,
} from "@/data/seoTaxonomy";
import { findSchool, SCHOOL_CATEGORY_RULES, type SchoolDef } from "@/data/seoSchools";

export interface MatrixUrlParts {
  lang: Lang;
  service: string;
  country?: string;
  city?: string;
  level?: string;
  school?: string;
}

export interface ResolvedMatrix {
  lang: Lang;
  service: ServiceDef;
  country?: CountryDef;
  city?: { slug: string; name: string };
  level?: LevelDef;
  school?: SchoolDef;
}

export function resolveMatrix(parts: MatrixUrlParts): ResolvedMatrix | null {
  const service = findService(parts.lang, parts.service);
  if (!service) return null;
  const level = parts.level ? findLevel(parts.lang, parts.level) : undefined;
  if (parts.level && !level) return null;

  // School branch
  if (parts.school) {
    const school = findSchool(parts.school);
    if (!school) return null;
    const rules = SCHOOL_CATEGORY_RULES[school.category];
    if (!rules.services.includes(parts.service)) return null;
    if (rules.levels.length > 0 && parts.level && !rules.levels.includes(parts.level)) return null;
    if (rules.levels.length > 0 && !parts.level) return null; // level required for this category
    if (rules.levels.length === 0 && parts.level) return null; // no level for this category
    return { lang: parts.lang, service, level, school };
  }

  // Country/City branch
  if (!parts.country) return null;
  const country = findCountry(parts.lang, parts.country);
  if (!country) return null;
  const city = parts.city ? findCity(country, parts.city) : undefined;
  if (parts.city && !city) return null;
  return { lang: parts.lang, service, country, city, level };
}

export function buildMatrixPath(m: MatrixUrlParts): string {
  const langPrefix = m.lang === "en" ? "/en" : "";
  const parts: string[] = ["/services", m.service];
  if (m.level) parts.push("niveau", m.level);
  if (m.school) {
    parts.push("ecole", m.school);
  } else if (m.country) {
    parts.push(m.country);
    if (m.city) parts.push(m.city);
  }
  return langPrefix + parts.join("/");
}

/**
 * Returns the equivalent path in the other language, or null if no equivalent exists.
 * School pages are FR-only for now, so we skip them.
 */
export function buildAlternateLangPath(m: MatrixUrlParts): string | null {
  if (m.school) return null;
  const targetLang: Lang = m.lang === "fr" ? "en" : "fr";
  const svcMap = m.lang === "fr" ? SERVICE_FR_TO_EN : SERVICE_EN_TO_FR;
  const ctyMap = m.lang === "fr" ? COUNTRY_FR_TO_EN : COUNTRY_EN_TO_FR;
  const targetService = svcMap[m.service];
  if (!targetService) return null;
  if (!m.country) return null;
  const targetCountry = ctyMap[m.country];
  if (!targetCountry) return null;
  let targetCity: string | undefined = undefined;
  if (m.city) {
    const country = findCountry(targetLang, targetCountry);
    if (country?.cities.some((c) => c.slug === m.city)) targetCity = m.city;
    else return null;
  }
  // Levels are FR-only at the moment too — strip when crossing languages.
  if (!resolveMatrix({ lang: targetLang, service: targetService, country: targetCountry, city: targetCity })) {
    return null;
  }
  return buildMatrixPath({ lang: targetLang, service: targetService, country: targetCountry, city: targetCity });
}

/**
 * Content shape that can come from a pre-generated JSON file
 * (under /seo/<lang>/<key>.json) or fall back to template.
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

/**
 * Build the filename key (without .json) for a matrix entry.
 * Examples:
 *   memoire__france
 *   memoire__france__lyon
 *   memoire__niveau-master__france__lyon
 *   memoire__niveau-master__ecole-hec-paris
 *   tfe-infirmier__ecole-ifsi-pitie-salpetriere
 */
export function buildContentKey(m: MatrixUrlParts): string {
  const parts: string[] = [m.service];
  if (m.level) parts.push(`niveau-${m.level}`);
  if (m.school) {
    parts.push(`ecole-${m.school}`);
  } else if (m.country) {
    parts.push(m.country);
    if (m.city) parts.push(m.city);
  }
  return parts.join("__");
}

export function fallbackContent(r: ResolvedMatrix): PageContent {
  const { lang, service, country, city, level, school } = r;

  if (school) {
    const loc = `${school.shortLabel}`;
    const cityLabel = school.city;
    const levelLabel = level ? ` ${level.name}` : "";
    return {
      metaTitle: `${service.metaNoun}${levelLabel} pour ${school.shortLabel} | Rédacteur Mémoire`,
      metaDescription: `Service expert de ${service.noun}${levelLabel ? ` niveau${levelLabel}` : ""} pour les étudiants de ${school.shortLabel} (${cityLabel}). Devis gratuit, zéro plagiat.`,
      h1: `${service.metaNoun}${levelLabel} — ${school.shortLabel}`,
      intro: [
        `Vous êtes étudiant à ${school.shortLabel} et vous recherchez un service professionnel de ${service.noun}${levelLabel} ? Rédacteur Mémoire accompagne depuis plus de 10 ans les étudiants des grandes écoles françaises.`,
        `Notre équipe de rédacteurs diplômés (Master 2 et Doctorat) connaît les exigences académiques spécifiques de ${school.shortLabel}, ses normes de rédaction et les attentes du jury.`,
        `Suivi personnalisé, livraison dans les délais, révisions illimitées jusqu'à validation par votre encadrant. Tarif unique, sans surprise.`,
      ],
      localContext: [
        `Connaissance fine des standards de ${school.shortLabel}.`,
        `Rédacteurs spécialisés dans les disciplines enseignées à ${school.shortLabel}.`,
        `Anti-plagiat Compilatio ou Turnitin inclus.`,
        `Acompte 30 % à la commande, solde à la livraison.`,
        `Confidentialité totale et conformité RGPD.`,
        `Communication WhatsApp, email ou téléphone — réponse sous 24 h.`,
      ],
      methodology: service.methodology,
      tips: service.tips,
      faqs: [
        { q: `Travaillez-vous pour ${school.shortLabel} ?`, a: `Oui. Nous accompagnons régulièrement des étudiants de ${school.shortLabel}. Nos rédacteurs maîtrisent les attentes méthodologiques et académiques de l'établissement.` },
        { q: `Quel est le tarif d'un ${service.metaNoun.toLowerCase()}${levelLabel} pour ${school.shortLabel} ?`, a: `Le tarif est de 30 € par page, quel que soit le sujet. Un acompte de 30 % est demandé à la commande.` },
        { q: `Combien de temps faut-il prévoir ?`, a: `Pour ${service.averageVolume}, comptez 4 à 8 semaines selon votre délai. Un service express existe pour les demandes urgentes.` },
        { q: `Mon document sera-t-il original ?`, a: `Oui, 100 %. Chaque document est rédigé from scratch et vérifié par Compilatio ou Turnitin. Vous recevez le rapport anti-plagiat avec la livraison finale.` },
        { q: `Mes données sont-elles confidentielles ?`, a: `Absolument. Nous signons un engagement de confidentialité, vos données ne sont jamais partagées et sont supprimées après livraison.` },
      ],
    };
  }

  if (!country) {
    // Should not happen since resolveMatrix requires either school or country.
    return { metaTitle: "", metaDescription: "", h1: "", intro: [], localContext: [], methodology: [], tips: [], faqs: [] };
  }

  if (lang === "fr") {
    const prepLoc = city ? `à ${city.name}` : country.prep;
    const levelLabel = level ? ` ${level.name}` : "";
    return {
      metaTitle: `${service.metaNoun}${levelLabel} ${prepLoc} | Rédacteur Mémoire`,
      metaDescription: `Service expert de ${service.noun}${level ? ` niveau ${level.name}` : ""} ${prepLoc}. Devis gratuit, zéro plagiat, accompagnement par des rédacteurs diplômés. Tarif ${country.pricePerPage}/page.`,
      h1: `${service.metaNoun}${levelLabel} ${prepLoc}`,
      intro: [
        `Vous recherchez un service professionnel de ${service.noun}${levelLabel ? ` niveau${levelLabel}` : ""} ${prepLoc} ? Rédacteur Mémoire accompagne depuis plus de 10 ans les étudiants ${prepLoc} dans la réussite de leur projet académique.`,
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
        { q: `Quel est le tarif pour un ${service.metaNoun.toLowerCase()}${levelLabel} ${prepLoc} ?`, a: `Le tarif est de ${country.pricePerPage} par page, quel que soit le sujet ou la discipline. Un acompte de 30 % est demandé à la commande.` },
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
  const key = buildContentKey(m);
  const url = `${base}seo/${m.lang}/${key}.json`.replace(/\/+/g, "/");
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) return null;
    return (await res.json()) as PageContent;
  } catch {
    return null;
  }
}
