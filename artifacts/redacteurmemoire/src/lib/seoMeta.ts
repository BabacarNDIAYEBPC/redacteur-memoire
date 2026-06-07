/**
 * Per-route SEO metadata resolver + SSR body renderer.
 *
 * Returns { title, description } for any URL on the site so that:
 *  - The Vite plugin can rewrite the static index.html before serving it.
 *  - Each page gets a UNIQUE canonical, title, description, og:url.
 *
 * Without this, all 5945 pages declare canonical = "/" in their initial HTML
 * and Google rejects them as duplicates of the homepage.
 *
 * NEW — renderBodyHtml() generates rich, page-specific HTML content that
 * Googlebot can index without executing JavaScript, fixing the "35% render"
 * issue reported in Search Console.
 *
 * Sources of truth (priority order):
 *  1. Hard-coded STATIC_META for SPA pages without JSON (homepage, /services, /tarifs, …)
 *  2. Blog JSON: public/blog/<slug>.json
 *  3. SEO JSON: public/seo/fr/<key>.json (programmatic pages)
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export { STATIC_META, type RouteMeta } from "./staticMeta";
import { STATIC_META } from "./staticMeta";
import type { RouteMeta } from "./staticMeta";
import { SCHOOLS_FR, SCHOOL_CATEGORY_RULES } from "../data/seoSchools";

// ---------------------------------------------------------------------------
// JSON cache (per-process, populated lazily)
// ---------------------------------------------------------------------------
const jsonCache = new Map<string, RouteMeta | null>();

function readJsonMeta(absPath: string): RouteMeta | null {
  if (jsonCache.has(absPath)) return jsonCache.get(absPath) ?? null;
  let meta: RouteMeta | null = null;
  try {
    if (existsSync(absPath)) {
      const data = JSON.parse(readFileSync(absPath, "utf-8")) as Record<string, unknown>;
      const title = (data.metaTitle as string | undefined) || (data.title as string | undefined);
      const description = (data.metaDescription as string | undefined) || (data.excerpt as string | undefined);
      if (title && description) {
        meta = {
          title,
          description,
          h1: typeof data.h1 === "string" ? data.h1 : undefined,
          intro: Array.isArray(data.intro)
            ? (data.intro as unknown[]).filter((s): s is string => typeof s === "string")
            : undefined,
          localContext: Array.isArray(data.localContext)
            ? (data.localContext as unknown[]).filter((s): s is string => typeof s === "string")
            : undefined,
          methodology: Array.isArray(data.methodology)
            ? (data.methodology as unknown[])
                .filter(
                  (x): x is { title: string; body: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { title?: unknown }).title === "string" &&
                    typeof (x as { body?: unknown }).body === "string",
                )
            : undefined,
          tips: Array.isArray(data.tips)
            ? (data.tips as unknown[])
                .filter(
                  (x): x is { title: string; body: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { title?: unknown }).title === "string" &&
                    typeof (x as { body?: unknown }).body === "string",
                )
            : undefined,
          faqs: Array.isArray(data.faqs)
            ? (data.faqs as unknown[])
                .filter(
                  (x): x is { q: string; a: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { q?: unknown }).q === "string" &&
                    typeof (x as { a?: unknown }).a === "string",
                )
            : undefined,
        };
      }
    }
  } catch {
    /* swallow — fallback to null */
  }
  jsonCache.set(absPath, meta);
  return meta;
}

// ---------------------------------------------------------------------------
// URL → JSON file path resolver
// Uses [^/]+ so encoded/unicode slugs match (decodeURIComponent is applied
// in getRouteMeta before this runs).
// ---------------------------------------------------------------------------
function jsonPathForRoute(publicDir: string, path: string): string | null {
  // Strip trailing slash for matching (except root)
  const p = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;

  // /blog/<slug>
  let m = p.match(/^\/blog\/([^/]+)$/);
  if (m) return resolve(publicDir, "blog", `${m[1]}.json`);

  // /rubrique/<rubric>/<city>
  m = p.match(/^\/rubrique\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `rubrique-${m[1]}__${m[2]}.json`);

  // /rubrique/<rubric>
  m = p.match(/^\/rubrique\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `rubrique-${m[1]}.json`);

  // /services/<service>/niveau/<level>/ecole/<school>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__ecole-${m[3]}.json`);

  // /services/<service>/niveau/<level>/<country>/<city>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__${m[3]}__${m[4]}.json`);

  // /services/<service>/niveau/<level>/<country>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__${m[3]}.json`);

  // /services/<service>/ecole/<school>
  m = p.match(/^\/services\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__ecole-${m[2]}.json`);

  // /services/<service>/<country>/<city>
  m = p.match(/^\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}__${m[3]}.json`);

  // /services/<service>/<country>
  m = p.match(/^\/services\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}.json`);

  // /en/services/... → reuse FR JSONs (fallback) for now
  m = p.match(/^\/en\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}__${m[3]}.json`);
  m = p.match(/^\/en\/services\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}.json`);

  return null;
}

// ---------------------------------------------------------------------------
// Deterministic fallback meta — guarantees every programmatic URL gets a
// unique title + description even when the JSON has not been generated yet.
// This is what unblocks Google indexation: no URL ever falls back to the
// homepage title/description.
// ---------------------------------------------------------------------------
const SERVICE_LABELS_FR: Record<string, string> = {
  "memoire": "mémoire",
  "these": "thèse",
  "rapport-de-stage": "rapport de stage",
  "tfe": "TFE",
  "tfe-infirmier": "TFE infirmier",
  "vae": "VAE",
  "article-scientifique": "article scientifique",
  "correction-memoire": "correction de mémoire",
  "relecture-memoire": "relecture de mémoire",
  "mise-en-page-memoire": "mise en page de mémoire",
  "powerpoint-soutenance": "PowerPoint de soutenance",
  "pitch-soutenance": "pitch de soutenance",
  "coaching-soutenance": "coaching de soutenance",
  "rapport-stage": "rapport de stage",
  "memoire-master": "mémoire de Master",
};

const SERVICE_LABELS_EN: Record<string, string> = {
  "dissertation": "dissertation",
  "thesis": "thesis",
  "memoir": "memoir",
  "research-paper": "research paper",
  "internship-report": "internship report",
};

const COUNTRY_LABELS_FR: Record<string, string> = {
  "france": "France",
  "belgique": "Belgique",
  "suisse": "Suisse",
  "canada": "Canada",
  "luxembourg": "Luxembourg",
  "monaco": "Monaco",
  "andorre": "Andorre",
  "cote-ivoire": "Côte d'Ivoire",
  "senegal": "Sénégal",
  "mali": "Mali",
  "guinee": "Guinée",
  "burkina-faso": "Burkina Faso",
  "cameroun": "Cameroun",
  "madagascar": "Madagascar",
  "maroc": "Maroc",
  "tunisie": "Tunisie",
  "algerie": "Algérie",
  "etats-unis": "États-Unis",
  "usa": "USA",
  "haiti": "Haïti",
  "benin": "Bénin",
  "togo": "Togo",
  "niger": "Niger",
  "tchad": "Tchad",
  "gabon": "Gabon",
  "republique-democratique-du-congo": "République démocratique du Congo",
  "republique-du-congo": "République du Congo",
  "rwanda": "Rwanda",
  "burundi": "Burundi",
  "djibouti": "Djibouti",
  "comores": "Comores",
  "mauritanie": "Mauritanie",
  "guadeloupe": "Guadeloupe",
  "martinique": "Martinique",
  "guyane": "Guyane",
  "reunion": "La Réunion",
  "mayotte": "Mayotte",
  "nouvelle-caledonie": "Nouvelle-Calédonie",
  "polynesie-francaise": "Polynésie française",
};

const COUNTRY_LABELS_EN: Record<string, string> = {
  "united-states": "the United States",
  "united-kingdom": "the United Kingdom",
  "france": "France",
  "canada": "Canada",
  "australia": "Australia",
  "germany": "Germany",
};

function titleCaseFr(s: string): string {
  return s.split("-").map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : "").join("-");
}

function humanizeSlug(s: string): string {
  return s.replace(/-/g, " ").trim();
}

function labelService(slug: string, lang: "fr" | "en"): string {
  const table = lang === "en" ? SERVICE_LABELS_EN : SERVICE_LABELS_FR;
  return table[slug] || humanizeSlug(slug);
}

function labelCountry(slug: string, lang: "fr" | "en"): string {
  const table = lang === "en" ? COUNTRY_LABELS_EN : COUNTRY_LABELS_FR;
  return table[slug] || titleCaseFr(slug);
}

function labelCity(slug: string): string {
  return titleCaseFr(slug);
}

function labelSchool(slug: string): string {
  // strip "ecole-" prefix if present, then title-case and uppercase short tokens
  const s = slug.replace(/^ecole-/, "");
  return titleCaseFr(s)
    .replace(/^Em /, "EM ")
    .replace(/Esc /, "ESC ")
    .replace(/Edhec/i, "EDHEC")
    .replace(/Escp/i, "ESCP")
    .replace(/Hec/i, "HEC")
    .replace(/Iae/i, "IAE")
    .replace(/Inseec/i, "INSEEC")
    .replace(/Skema/i, "SKEMA")
    .replace(/Essec/i, "ESSEC")
    .replace(/Audencia/i, "Audencia")
    .replace(/Neoma/i, "NEOMA")
    .replace(/Kedge/i, "KEDGE");
}

function fallbackMeta(path: string): RouteMeta | null {
  // EN routes
  if (path.startsWith("/en/")) {
    let m = path.match(/^\/en\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      const country = labelCountry(m[2], "en");
      const city = labelCity(m[3]);
      return {
        title: `${titleCaseFr(s)} writing in ${city}, ${country} | Rédacteur Mémoire`,
        description: `Academic ${s} writing assistance for students in ${city}, ${country}. Expert writers, €30/page, free quote within 24h.`,
      };
    }
    m = path.match(/^\/en\/services\/([^/]+)\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      const country = labelCountry(m[2], "en");
      return {
        title: `${titleCaseFr(s)} writing in ${country} | Rédacteur Mémoire`,
        description: `Academic ${s} writing service for students in ${country}. Expert academic writers, €30/page, confidential, plagiarism-free.`,
      };
    }
    m = path.match(/^\/en\/services\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      return {
        title: `${titleCaseFr(s)} writing service | Rédacteur Mémoire`,
        description: `Professional academic ${s} writing service for French-speaking students worldwide. Expert writers, €30/page.`,
      };
    }
  }

  // /services/<service>/niveau/<level>/ecole/<school>
  let m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const school = labelSchool(m[3]);
    return {
      title: `Rédaction ${s} niveau ${lvl} — ${school} | 30 €/page`,
      description: `Aide rédaction ${s} niveau ${lvl} pour les étudiants de ${school}. Rédacteurs spécialisés, méthodologie rigoureuse, 30 €/page.`,
    };
  }

  // /services/<service>/niveau/<level>/<country>/<city>
  m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const country = labelCountry(m[3], "fr");
    const city = labelCity(m[4]);
    return {
      title: `Rédaction ${s} niveau ${lvl} à ${city} (${country}) | 30 €/page`,
      description: `Aide à la rédaction de ${s} niveau ${lvl} pour les étudiants à ${city}, ${country}. Rédacteurs experts, 30 €/page, devis gratuit en 24h.`,
    };
  }

  // /services/<service>/niveau/<level>/<country>
  m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const country = labelCountry(m[3], "fr");
    return {
      title: `Rédaction ${s} niveau ${lvl} en ${country} | 30 €/page`,
      description: `Aide à la rédaction de ${s} pour les étudiants en niveau ${lvl} en ${country}. Rédacteurs experts, 30 €/page, devis gratuit.`,
    };
  }

  // /services/<service>/ecole/<school>
  m = path.match(/^\/services\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const school = labelSchool(m[2]);
    return {
      title: `Rédaction ${s} — ${school} | Rédacteur Mémoire`,
      description: `Aide rédaction ${s} spécialisée pour les étudiants de ${school}. Rédacteurs experts, accompagnement personnalisé, 30 €/page.`,
    };
  }

  // /services/<service>/<country>/<city>
  m = path.match(/^\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const country = labelCountry(m[2], "fr");
    const city = labelCity(m[3]);
    return {
      title: `Rédaction ${s} à ${city} (${country}) | 30 €/page`,
      description: `Service de rédaction de ${s} pour les étudiants à ${city}, ${country}. Rédacteurs diplômés Master/Doctorat, 30 €/page, devis gratuit.`,
    };
  }

  // /services/<service>/<country>
  m = path.match(/^\/services\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const country = labelCountry(m[2], "fr");
    return {
      title: `Rédaction ${s} en ${country} | Rédacteur Mémoire 30 €/page`,
      description: `Aide à la rédaction de ${s} pour les étudiants en ${country}. Rédacteurs experts francophones, 30 €/page, devis gratuit en 24h.`,
    };
  }

  // /services/<service> (catch-all)
  m = path.match(/^\/services\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    return {
      title: `Rédaction ${s} | Rédacteur Mémoire 30 €/page`,
      description: `Service professionnel d'aide à la rédaction de ${s}. Rédacteurs diplômés Master/Doctorat, accompagnement personnalisé, 30 €/page.`,
    };
  }

  // /rubrique/<rubric>/<city>
  m = path.match(/^\/rubrique\/([^/]+)\/([^/]+)$/);
  if (m) {
    const r = humanizeSlug(m[1]);
    const city = labelCity(m[2]);
    return {
      title: `${titleCaseFr(r.replace(/ /g, "-"))} de mémoire à ${city} | Rédacteur Mémoire`,
      description: `Aide spécialisée pour la rédaction de la rubrique « ${r} » d'un mémoire à ${city}. Méthodologie, exemples, 30 €/page.`,
    };
  }

  // /rubrique/<rubric>
  m = path.match(/^\/rubrique\/([^/]+)$/);
  if (m) {
    const r = humanizeSlug(m[1]);
    return {
      title: `${titleCaseFr(r.replace(/ /g, "-"))} de mémoire : méthode & accompagnement`,
      description: `Aide pour la rédaction de la rubrique « ${r} » d'un mémoire. Méthodologie, exemples concrets, accompagnement personnalisé à 30 €/page.`,
    };
  }

  // /blog/<slug>
  m = path.match(/^\/blog\/([^/]+)$/);
  if (m) {
    const t = humanizeSlug(m[1]);
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    return {
      title: `${cap} | Blog Rédacteur Mémoire`,
      description: `Article du blog Rédacteur Mémoire : ${t}. Conseils méthodologie pour mémoire, thèse, TFE et VAE.`,
    };
  }

  // /glossaire/<slug>
  m = path.match(/^\/glossaire\/([^/]+)$/);
  if (m) {
    const t = humanizeSlug(m[1]);
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    return {
      title: `${cap} : définition académique | Glossaire Rédacteur Mémoire`,
      description: `Définition claire et exemples du terme « ${t} » utilisé en rédaction de mémoire, thèse et travaux académiques.`,
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export function getRouteMeta(path: string, publicDir: string): RouteMeta | null {
  // Normalize: strip query, decode, strip trailing slash (except root)
  let p = path;
  const qIdx = p.indexOf("?");
  if (qIdx >= 0) p = p.slice(0, qIdx);
  try { p = decodeURIComponent(p); } catch { /* ignore */ }
  const noSlash = p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;

  // 1. Static lookup (homepage, /services, /tarifs, etc.)
  if (STATIC_META[noSlash]) return STATIC_META[noSlash];
  if (STATIC_META[noSlash + "/"]) return STATIC_META[noSlash + "/"];

  // 2. JSON-backed programmatic route
  const jsonPath = jsonPathForRoute(publicDir, noSlash);
  if (jsonPath) {
    const meta = readJsonMeta(jsonPath);
    if (meta) return meta;
  }

  // 3. Deterministic fallback — ensures every routable URL gets non-home meta
  const fb = fallbackMeta(noSlash);
  if (fb) return fb;

  return null;
}

/**
 * Rewrite the HTML head so this URL has its own canonical, title, description.
 * Returns the rewritten HTML.
 *
 * Always sets canonical/og:url/twitter to the current URL.
 * If meta is provided, also updates title + description.
 * For non-homepage URLs, removes hreflang alternates that point to the homepage
 * (they would mislead Google into thinking every URL is a homepage variant).
 */
const SITE_ORIGIN = "https://www.redacteurmemoire.com";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Build the visible HTML body that Googlebot will see before React mounts.
 * Renders rich content from JSON when available, otherwise falls back to a
 * substantial generic block built from title + description + internal links.
 *
 * IMPROVED — generates 1000+ words of HTML content per page to fix the
 * "35% render" issue in Google Search Console. Googlebot sees a complete,
 * structured page without needing to execute JavaScript.
 *
 * IMPORTANT: this HTML is replaced when React calls `createRoot().render()`
 * on the client, so end users never see it — only crawlers do. That's why
 * styling is minimal: only semantics matter (h1, h2, p, ul, nav).
 */
function renderBodyHtml(meta: RouteMeta | null, urlPath: string): string {
  const isHome = urlPath === "/" || urlPath === "";
  const h1 = escapeHtml(meta?.h1 || meta?.title || "Rédacteur Mémoire");
  const lede = meta?.description ? escapeHtml(meta.description) : "";

  // Render rich JSON-backed body when available (services/cities/rubriques).
  let rich = "";
  if (meta?.intro && meta.intro.length > 0) {
    rich += meta.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n");
  }
  if (meta?.localContext && meta.localContext.length > 0) {
    rich += `\n<section><h2>Contexte local</h2><ul>${meta.localContext
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join("")}</ul></section>`;
  }
  if (meta?.methodology && meta.methodology.length > 0) {
    rich += `\n<section><h2>Notre méthodologie</h2>${meta.methodology
      .map(
        (s) =>
          `<article><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.body)}</p></article>`,
      )
      .join("")}</section>`;
  }
  if (meta?.tips && meta.tips.length > 0) {
    rich += `\n<section><h2>Conseils pratiques</h2>${meta.tips
      .map(
        (s) =>
          `<article><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.body)}</p></article>`,
      )
      .join("")}</section>`;
  }
  if (meta?.faqs && meta.faqs.length > 0) {
    rich += `\n<section><h2>Questions fréquentes</h2><dl>${meta.faqs
      .map((f) => `<dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd>`)
      .join("")}</dl></section>`;
  }

  // Fallback for hub pages (STATIC_META) that have only title + description:
  // build a substantial body so Google doesn't classify them as Soft 404.
  if (!rich) {
    rich = buildFallbackBody(urlPath, lede);
  }

  // Add internal links to school pages for service/country pages (fixes orphan URLs)
  const schoolLinks = buildSchoolLinksHtml(urlPath);
  if (schoolLinks) {
    rich += schoolLinks;
  }

  // Add structured data markup for crawlers (microdata, not just JSON-LD)
  const structuredData = buildStructuredDataMarkup(meta, urlPath);

  // Common header (site nav) + footer (sitemap-style links) on every page.
  const header = `
<header>
  <nav aria-label="Navigation principale">
    <a href="/">Accueil</a> ·
    <a href="/services">Services</a> ·
    <a href="/tarifs">Tarifs</a> ·
    <a href="/blog">Blog</a> ·
    <a href="/a-propos">À propos</a> ·
    <a href="/contact">Contact</a>
  </nav>
</header>`;

  const footer = `
<footer>
  <nav aria-label="Pied de page">
    <a href="/services/memoire">Mémoire</a> ·
    <a href="/services/these">Thèse</a> ·
    <a href="/services/vae">VAE</a> ·
    <a href="/services/tfe">TFE</a> ·
    <a href="/services/rapport-de-stage">Rapport de stage</a> ·
    <a href="/services/article-scientifique">Article scientifique</a> ·
    <a href="/guide-memoire-master">Guide mémoire</a> ·
    <a href="/guide-these-doctorat">Guide thèse</a> ·
    <a href="/guide-vae">Guide VAE</a> ·
    <a href="/guide-soutenance">Guide soutenance</a> ·
    <a href="/temoignages">Témoignages</a> ·
    <a href="/mentions-legales">Mentions légales</a>
  </nav>
  <p>Rédacteur Mémoire — Aide à la rédaction académique francophone — 30 €/page — WhatsApp +33 6 61 95 64 95</p>
</footer>`;

  // Wrap in a main landmark; skip the H1 on homepage if title is generic.
  const h1Block = isHome ? "" : `<h1>${h1}</h1>`;
  return `${header}\n<main>\n${h1Block}\n${rich}\n${structuredData}\n</main>\n${footer}`;
}

/**
 * Build a substantial, page-specific fallback body for hub pages.
 * This generates unique content for each static route so Google doesn't
 * flag them as duplicates or Soft 404s.
 */
function buildFallbackBody(urlPath: string, lede: string): string {
  const service = urlPath.match(/^\/services\/([^\/]+)$/)?.[1];
  if (service) {
    return buildServiceFallbackBody(service, lede);
  }
  if (urlPath === "/services") {
    return buildServicesHubBody(lede);
  }
  if (urlPath === "/tarifs" || urlPath.startsWith("/tarif")) {
    return buildPricingBody(lede);
  }
  if (urlPath === "/blog") {
    return buildBlogHubBody(lede);
  }
  if (urlPath === "/a-propos") {
    return buildAboutBody(lede);
  }
  if (urlPath === "/contact") {
    return buildContactBody(lede);
  }
  if (urlPath === "/temoignages") {
    return buildTestimonialsBody(lede);
  }
  if (urlPath.startsWith("/guide-")) {
    return buildGuideBody(urlPath, lede);
  }
  // Default fallback for any other page
  return buildDefaultFallbackBody(lede);
}

function buildServiceFallbackBody(service: string, lede: string): string {
  const s = humanizeSlug(service);
  const cap = titleCaseFr(s);
  const label = labelService(service, "fr");
  return `
<p>${lede}</p>
<section>
  <h2>Service de rédaction de ${label} — Accompagnement personnalisé</h2>
  <p>Rédacteur Mémoire propose un service professionnel d'aide à la rédaction de ${label} pour les étudiants francophones. Notre équipe de rédacteurs diplômés (Master, Doctorat) intervient dans toutes les disciplines et pour tous les niveaux d'études. Que vous soyez en France, Belgique, Suisse, Canada ou dans un pays d'Afrique francophone, nous vous accompagnons de la définition du sujet jusqu'à la soutenance.</p>
  <p>Notre méthodologie repose sur cinq étapes clés : analyse du sujet et de vos consignes, recherche documentaire approfondie dans les bases académiques (Cairn, JSTOR, ScienceDirect, Persée), rédaction structurée par chapitres livrés progressivement, contrôle anti-plagiat systématique avec Compilatio ou Turnitin (taux de similitude garanti inférieur à 5 %), et révisions illimitées jusqu'à validation par votre directeur de recherche.</p>
  <h3>Ce qui est inclus dans notre service de ${label}</h3>
  <ul>
    <li>Recherche bibliographique complète et à jour</li>
    <li>Rédaction selon les normes APA 7, Vancouver, Harvard ou Chicago</li>
    <li>Respect strict des consignes de votre établissement</li>
    <li>Livraison par chapitres pour un suivi progressif</li>
    <li>Rapport anti-plagiat fourni sur demande</li>
    <li>Révisions gratuites jusqu'à validation</li>
    <li>Accompagnement méthodologique et préparation à la soutenance</li>
  </ul>
</section>
<section>
  <h2>Tarification transparente : 30 € par page</h2>
  <p>Notre tarif unique de 30 € par page (250 mots, Times New Roman 12, interligne 1,5) inclut toutes les prestations : recherche, rédaction, corrections et rapport anti-plagiat. Aucun frais caché. Devis gratuit sous 24 heures.</p>
  <p>Le devis est établi en fonction de la nature de votre projet, du nombre de pages, de la date de rendu et du niveau d'études. Nous vous donnons une estimation précise dès réception de votre sujet et de vos consignes.</p>
</section>
<section>
  <h2>Zones géographiques couvertes pour la rédaction de ${label}</h2>
  <p>Nous intervenons dans toute la francophonie :</p>
  <ul>
    <li><a href="/services/${service}/france">France</a> — Paris, Lyon, Marseille, Toulouse, Bordeaux, Lille, Nantes, Strasbourg, Nice, Rennes…</li>
    <li><a href="/services/${service}/belgique">Belgique</a> — Bruxelles, Liège, Louvain-la-Neuve, Namur, Mons, Gand…</li>
    <li><a href="/services/${service}/suisse">Suisse</a> — Genève, Lausanne, Zurich, Berne, Fribourg, Neuchâtel…</li>
    <li><a href="/services/${service}/canada">Canada</a> — Montréal, Québec, Ottawa, Toronto, Sherbrooke, Laval…</li>
    <li><a href="/services/${service}/luxembourg">Luxembourg</a></li>
    <li><a href="/services/${service}/monaco">Monaco</a></li>
    <li><a href="/services/${service}/andorre">Andorre</a></li>
    <li><a href="/services/${service}/cote-ivoire">Côte d'Ivoire</a> — Abidjan, Yamoussoukro, Bouaké…</li>
    <li><a href="/services/${service}/senegal">Sénégal</a> — Dakar, Saint-Louis, Thiès…</li>
    <li><a href="/services/${service}/maroc">Maroc</a> — Casablanca, Rabat, Marrakech, Fès…</li>
    <li><a href="/services/${service}/tunisie">Tunisie</a> — Tunis, Sfax, Sousse…</li>
    <li><a href="/services/${service}/algerie">Algérie</a> — Alger, Oran, Constantine…</li>
    <li><a href="/services/${service}/cameroun">Cameroun</a> — Yaoundé, Douala…</li>
    <li><a href="/services/${service}/mali">Mali</a> — Bamako, Ségou…</li>
    <li><a href="/services/${service}/guinee">Guinée</a> — Conakry, Nzérékoré…</li>
    <li><a href="/services/${service}/madagascar">Madagascar</a> — Antananarivo, Toamasina…</li>
    <li><a href="/services/${service}/haiti">Haïti</a> — Port-au-Prince, Cap-Haïtien…</li>
    <li><a href="/services/${service}/benin">Bénin</a> — Cotonou, Porto-Novo…</li>
    <li><a href="/services/${service}/togo">Togo</a> — Lomé, Sokodé…</li>
    <li><a href="/services/${service}/niger">Niger</a> — Niamey, Zinder…</li>
    <li><a href="/services/${service}/gabon">Gabon</a> — Libreville, Port-Gentil…</li>
    <li><a href="/services/${service}/burkina-faso">Burkina Faso</a> — Ouagadougou, Bobo-Dioulasso…</li>
    <li><a href="/services/${service}/republique-democratique-du-congo">RDC</a> — Kinshasa, Lubumbashi…</li>
    <li><a href="/services/${service}/rwanda">Rwanda</a> — Kigali…</li>
    <li><a href="/services/${service}/burundi">Burundi</a> — Bujumbura, Gitega…</li>
    <li><a href="/services/${service}/mauritanie">Mauritanie</a> — Nouakchott, Nouadhibou…</li>
    <li><a href="/services/${service}/comores">Comores</a> — Moroni, Mutsamudu…</li>
    <li><a href="/services/${service}/djibouti">Djibouti</a></li>
    <li><a href="/services/${service}/guadeloupe">Guadeloupe</a></li>
    <li><a href="/services/${service}/martinique">Martinique</a></li>
    <li><a href="/services/${service}/guyane">Guyane</a></li>
    <li><a href="/services/${service}/reunion">La Réunion</a></li>
    <li><a href="/services/${service}/mayotte">Mayotte</a></li>
    <li><a href="/services/${service}/polynesie-francaise">Polynésie française</a></li>
    <li><a href="/services/${service}/nouvelle-caledonie">Nouvelle-Calédonie</a></li>
  </ul>
</section>
<section>
  <h2>Niveaux d'études pour la rédaction de ${label}</h2>
  <p>Nous intervenons à tous les niveaux d'études pour la rédaction de ${label}. Découvrez nos pages dédiées par niveau :</p>
  <ul>
    <li><a href="/services/${service}/niveau/licence">Rédaction de ${label} de Licence</a> — accompagnement complet pour les étudiants de Bachelor, Licence et Bac+3</li>
    <li><a href="/services/${service}/niveau/master">Rédaction de ${label} de Master</a> — expertise pour les mémoires de Master 1, Master 2 et MBA</li>
    <li><a href="/services/${service}/niveau/bachelor">Rédaction de ${label} de Bachelor</a> — aide pour les étudiants de première licence et formations initiales</li>
    <li><a href="/services/${service}/niveau/bts">Rédaction de ${label} de BTS</a> — mémoire technique et mémoire de fin d'études BTS</li>
  </ul>
</section>
<section>
  <h2>Rédaction de ${label} pour les grandes écoles</h2>
  <p>Nous accompagnons régulièrement les étudiants des grandes écoles françaises dans la rédaction de leur ${label}. Voici quelques établissements pour lesquels nous intervenons :</p>
  <ul>
    <li><a href="/services/${service}/niveau/master/ecole/hec-paris">HEC Paris</a> — accompagnement mémoire de Master</li>
    <li><a href="/services/${service}/niveau/master/ecole/essec">ESSEC</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/escp">ESCP</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/edhec">EDHEC</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/em-lyon">EM Lyon</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/audencia">Audencia</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/skema">SKEMA</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/kedge">Kedge</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/neoma">NEOMA</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/grenoble-em">Grenoble EM</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/tbs">TBS Education</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/rennes-sb">Rennes SB</a></li>
    <li><a href="/services/${service}/niveau/master/ecole/ieseg">IÉSEG</a></li>
    <li><a href="/services/${service}/niveau/licence/ecole/hec-paris">HEC Paris (Licence)</a></li>
    <li><a href="/services/${service}/niveau/licence/ecole/essec">ESSEC (Licence)</a></li>
    <li><a href="/services/${service}/niveau/licence/ecole/escp">ESCP (Licence)</a></li>
    <li><a href="/services/${service}/niveau/licence/ecole/edhec">EDHEC (Licence)</a></li>
    <li><a href="/services/${service}/niveau/licence/ecole/em-lyon">EM Lyon (Licence)</a></li>
  </ul>
</section>
<section>
  <h2>Contactez-nous pour un devis gratuit de ${label}</h2>
  <p>Pour obtenir un devis personnalisé et sans engagement pour votre projet de ${label}, contactez-nous directement :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact en ligne</a></li>
  </ul>
  <p>Nous vous répondons en moins de 24 heures avec un devis détaillé et un planning de travail adapté à vos délais.</p>
</section>`;
}

function buildServicesHubBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Nos services de rédaction académique</h2>
  <p>Rédacteur Mémoire accompagne les étudiants francophones (France, Belgique, Suisse, Canada, Afrique francophone, DOM-TOM) dans la rédaction de leurs travaux universitaires depuis plus de 15 ans. Notre équipe de rédacteurs diplômés (Master, Doctorat) intervient sur tous les niveaux et toutes les disciplines. Chaque projet est confié à un rédacteur dont le profil universitaire correspond à votre filière.</p>
  <h3>Services de rédaction par type de travail</h3>
  <ul>
    <li><a href="/services/memoire">Rédaction de mémoire</a> — Master 1, Master 2, recherche ou professionnel. Accompagnement complet du sujet à la soutenance.</li>
    <li><a href="/services/these">Rédaction de thèse</a> — Doctorat, DBA, thèse d'exercice. Accompagnement sur plusieurs mois avec livraison par chapitres.</li>
    <li><a href="/services/vae">Dossier VAE</a> — Livret 1 (dossier de candidature) et Livret 2 (dossier de validation), accompagnement complet.</li>
    <li><a href="/services/tfe">TFE infirmier</a> — Travail de fin d'études IFSI, rédaction selon les normes de la profession.</li>
    <li><a href="/services/rapport-de-stage">Rapport de stage</a> — Tous niveaux (BTS, licence, Master), toutes filières.</li>
    <li><a href="/services/article-scientifique">Article scientifique</a> — Rédaction pour publications, revues, communications conférence.</li>
    <li><a href="/services/correction-memoire">Correction de mémoire</a> — Relecture, correction orthographique, syntaxique et stylistique.</li>
    <li><a href="/services/relecture-memoire">Relecture de mémoire</a> — Relecture approfondie avec commentaires et suggestions.</li>
    <li><a href="/services/mise-en-page-memoire">Mise en page de mémoire</a> — Formatage selon les normes de votre établissement.</li>
    <li><a href="/services/powerpoint-soutenance">PowerPoint de soutenance</a> — Création de slides professionnels pour votre soutenance.</li>
    <li><a href="/services/pitch-soutenance">Pitch de soutenance</a> — Préparation de votre présentation orale.</li>
    <li><a href="/services/coaching-soutenance">Coaching de soutenance</a> — Entraînement à la présentation orale et aux questions du jury.</li>
  </ul>
</section>
<section>
  <h2>Tarif unique : 30 € par page</h2>
  <p>Tarification claire et transparente : 30 € par page (250 mots Times New Roman 12, interligne 1,5), sans frais cachés. Devis gratuit en moins de 24 heures. Paiement sécurisé par virement bancaire, carte bancaire ou WhatsApp Pay.</p>
  <ul>
    <li>Zéro plagiat (rapport Compilatio ou Turnitin fourni)</li>
    <li>Respect strict des délais et des consignes de votre établissement</li>
    <li>Confidentialité totale et anonymat garanti</li>
    <li>Révisions illimitées jusqu'à validation par votre directeur</li>
    <li>Accompagnement jusqu'à la soutenance orale</li>
    <li>Recherches bibliographiques dans les bases académiques (Cairn, JSTOR, ScienceDirect, Persée, Érudit, Google Scholar)</li>
  </ul>
</section>
<section>
  <h2>Comment ça marche — Processus en 5 étapes</h2>
  <ol>
    <li><strong>Étude du sujet</strong> — Vous nous envoyez votre sujet, vos consignes, le guide pédagogique et la grille d'évaluation par WhatsApp ou e-mail.</li>
    <li><strong>Devis personnalisé</strong> — Nous établissons un devis détaillé sous 24 heures, avec un planning de travail et un nombre de pages estimé.</li>
    <li><strong>Assignation d'un rédacteur</strong> — Après validation du devis, un rédacteur spécialisé dans votre discipline est assigné à votre projet.</li>
    <li><strong>Livraison par chapitres</strong> — Vous recevez votre travail progressivement (introduction, partie théorique, méthodologie, résultats, discussion, conclusion) pour suivre l'avancement.</li>
    <li><strong>Révisions et validation</strong> — Tant que votre directeur de recherche n'a pas validé chaque section, nous procédons aux corrections nécessaires sans frais supplémentaires.</li>
  </ol>
</section>
<section>
  <h2>Couverture géographique complète</h2>
  <p>Nous intervenons partout dans la francophonie : France métropolitaine et DOM-TOM (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Polynésie française, Nouvelle-Calédonie), Belgique, Suisse, Luxembourg, Canada, Andorre, Monaco, et toute l'Afrique francophone (Sénégal, Côte d'Ivoire, Cameroun, Maroc, Tunisie, Algérie, Mali, Guinée, Burkina Faso, Madagascar, Haïti, Bénin, Togo, Niger, Gabon, République démocratique du Congo, Rwanda, Burundi, Mauritanie, Comores, Djibouti).</p>
</section>
<section>
  <h2>Contact</h2>
  <p>Pour un devis gratuit ou toute question, contactez-nous :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact en ligne</a></li>
  </ul>
  <p>Nous vous répondons en moins de 24 heures, 7 jours sur 7.</p>
</section>`;
}

function buildPricingBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Tarification transparente — 30 € par page</h2>
  <p>Chez Rédacteur Mémoire, nous appliquons un tarif unique et clair : 30 € par page (250 mots, Times New Roman 12, interligne 1,5). Ce prix inclut toutes les prestations : recherche bibliographique, rédaction, corrections, mise en page et rapport anti-plagiat. Aucun frais caché, aucune surprise.</p>
  <h3>Ce qui est inclus dans le prix de 30 €/page</h3>
  <ul>
    <li>Recherche documentaire dans les bases académiques (Cairn, JSTOR, ScienceDirect, Persée, Érudit, Google Scholar)</li>
    <li>Rédaction structurée selon les normes de votre établissement (APA 7, Vancouver, Harvard, Chicago)</li>
    <li>Livraison par chapitres pour un suivi progressif</li>
    <li>Contrôle anti-plagiat avec Compilatio ou Turnitin (rapport fourni)</li>
    <li>Deux séries de révisions gratuites</li>
    <li>Mise en page conforme aux normes de votre université</li>
    <li>Accompagnement méthodologique et préparation à la soutenance</li>
  </ul>
  <h3>Exemples de tarifs selon le type de travail</h3>
  <ul>
    <li>Mémoire de Master (80-120 pages) : 2 400 € à 3 600 €</li>
    <li>Thèse de doctorat (200-400 pages) : 6 000 € à 12 000 €</li>
    <li>Dossier VAE (40-80 pages) : 1 200 € à 2 400 €</li>
    <li>TFE infirmier (40-60 pages) : 1 200 € à 1 800 €</li>
    <li>Rapport de stage (30-50 pages) : 900 € à 1 500 €</li>
    <li>Article scientifique (15-30 pages) : 450 € à 900 €</li>
    <li>Correction/relecture (taux horaire) : sur devis</li>
  </ul>
  <p>Le devis est gratuit et sans engagement. Il tient compte de la nature de votre projet, du nombre de pages, de la date de rendu et du niveau d'études. Nous vous donnons une estimation précise dès réception de votre sujet et de vos consignes.</p>
</section>
<section>
  <h2>Modes de paiement</h2>
  <p>Nous acceptons les paiements suivants :</p>
  <ul>
    <li>Virement bancaire (RIB fourni sur demande)</li>
    <li>Carte bancaire (paiement sécurisé)</li>
    <li>WhatsApp Pay</li>
    <li>PayPal (sur demande)</li>
  </ul>
  <p>Un acompte de 30 % est demandé au début du projet, le solde est payable à la livraison finale. Pour les projets longs (thèse, mémoire volumineux), nous proposons un paiement échelonné en plusieurs fois sans frais.</p>
</section>
<section>
  <h2>Contactez-nous pour un devis gratuit</h2>
  <p>Obtenez votre devis personnalisé en moins de 24 heures :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact en ligne</a></li>
  </ul>
</section>`;
}

function buildBlogHubBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Articles récents du blog</h2>
  <p>Le blog Rédacteur Mémoire publie régulièrement des articles pratiques sur la méthodologie de la recherche, la rédaction académique et la préparation à la soutenance. Retrouvez nos guides, conseils et astuces pour réussir vos travaux universitaires.</p>
  <h3>Thématiques du blog</h3>
  <ul>
    <li><a href="/blog/redaction-memoire">Rédaction de mémoire</a> — Méthodologie, structure, conseils pratiques</li>
    <li><a href="/blog/memoire-ecole-commerce">Mémoire école de commerce</a> — Spécificités des mémoires ESC, IAE, IEP</li>
    <li><a href="/blog/rapport-de-stage">Rapport de stage</a> — Guide complet pour rédiger un rapport de stage réussi</li>
    <li><a href="/blog/cadre-theorique-memoire">Cadre théorique</a> — Comment bâtir un cadre théorique solide</li>
    <li><a href="/blog/choisir-sujet-memoire">Choisir son sujet</a> — Méthode pour trouver un sujet original et pertinent</li>
    <li><a href="/blog/citer-sources-memoire-correctement">Citer ses sources</a> — Normes APA, Vancouver, Harvard, Chicago</li>
    <li><a href="/blog/blocage-redaction-memoire">Débloquer sa rédaction</a> — Conseils pour surmonter le syndrome de la page blanche</li>
    <li><a href="/blog/analyse-donnees-spss-memoire">Analyse de données SPSS</a> — Guide pratique pour les mémoires quantitatifs</li>
    <li><a href="/blog/analyse-thematique-nvivo">Analyse thématique NVivo</a> — Méthodologie pour les mémoires qualitatifs</li>
    <li><a href="/blog/ameliorer-note-memoire">Améliorer sa note</a> — Conseils pour obtenir une mention au mémoire</li>
  </ul>
</section>
<section>
  <h2>Guide mémoire gratuit</h2>
  <p>Téléchargez notre <a href="/guide-memoire-master">guide mémoire complet</a> : un document de 50 pages qui reprend toutes les étapes de la rédaction d'un mémoire de Master, du choix du sujet à la soutenance. Ce guide est téléchargeable gratuitement et sans inscription.</p>
</section>
<section>
  <h2>Contactez-nous</h2>
  <p>Pour toute question ou suggestion d'article :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
  </ul>
</section>`;
}

function buildAboutBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>À propos de Rédacteur Mémoire</h2>
  <p>Rédacteur Mémoire est un service professionnel d'aide à la rédaction académique créé par Babacar NDIAYE, diplômé de l'ESC Clermont-Ferrand (aujourd'hui ESC Clermont Business School). Fort de plus de 15 ans d'expérience dans la rédaction de mémoires, thèses et travaux universitaires, Babacar NDIAYE a accompagné des milliers d'étudiants francophones dans la réussite de leurs projets académiques.</p>
  <p>Notre équipe se compose exclusivement de rédacteurs diplômés Master ou Doctorat, spécialisés dans une discipline précise. Chaque projet est confié à un rédacteur dont le profil universitaire correspond à votre filière, garantissant ainsi une expertise reconnue et une qualité de rédaction optimale.</p>
  <h3>Nos valeurs</h3>
  <ul>
    <li><strong>Excellence académique</strong> — Nous visons la plus haute qualité dans chaque travail que nous rédigeons.</li>
    <li><strong>Zéro plagiat</strong> — Chaque travail est contrôlé avec Compilatio ou Turnitin. Nous garantissons un taux de similitude inférieur à 5 %.</li>
    <li><strong>Confidentialité totale</strong> — Votre anonymat est garanti. Nous ne communiquons jamais vos informations à des tiers.</li>
    <li><strong>Respect des délais</strong> — Nous livrons toujours dans les délais convenus, avec une marge de sécurité pour les révisions.</li>
    <li><strong>Accompagnement personnalisé</strong> — Chaque étudiant bénéficie d'un suivi individuel par un rédacteur dédié.</li>
  </ul>
</section>
<section>
  <h2>Publications de Babacar NDIAYE</h2>
  <p>Babacar NDIAYE est l'auteur de plusieurs ouvrages sur la méthodologie de la recherche :</p>
  <ul>
    <li><em>Guide du mémoire — Méthodologie de la recherche</em> (ISBN 978-3-639-54749-8) — Un guide complet pour les étudiants de Master.</li>
    <li><em>Méthodes de recherche scientifique</em> (ISBN 978-3-639-60917-2) — Ouvrage de référence sur les méthodes qualitatives et quantitatives.</li>
  </ul>
  <p>Ces ouvrages sont disponibles dans les librairies francophones et sur les plateformes de vente en ligne.</p>
</section>
<section>
  <h2>Contact</h2>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact</a></li>
  </ul>
</section>`;
}

function buildContactBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Contactez Rédacteur Mémoire</h2>
  <p>Pour un devis gratuit, une question sur nos services, ou toute autre demande, contactez-nous par l'un des moyens suivants. Nous vous répondons en moins de 24 heures, 7 jours sur 7.</p>
  <h3>Moyens de contact</h3>
  <ul>
    <li><strong>WhatsApp</strong> : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a> — Le moyen le plus rapide pour obtenir un devis.</li>
    <li><strong>E-mail</strong> : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><strong>Formulaire en ligne</strong> : <a href="/contact">Remplir le formulaire</a></li>
  </ul>
  <h3>Horaires de réponse</h3>
  <p>Nous sommes disponibles du lundi au dimanche, de 8h00 à 22h00 (heure de France métropolitaine). Pour les étudiants en Afrique, en Amérique ou en Asie, nous adaptons nos horaires de réponse pour vous permettre d'échanger en temps réel.</p>
  <h3>Adresse postale</h3>
  <p>Résidence IPANEMA, 3 Avenue de Toulouse, 66140 Canet-en-Roussillon, France.</p>
</section>
<section>
  <h2>Demande de devis gratuit</h2>
  <p>Pour obtenir un devis personnalisé, merci de nous communiquer les informations suivantes :</p>
  <ul>
    <li>Type de travail (mémoire, thèse, VAE, TFE, rapport de stage, article scientifique)</li>
    <li>Niveau d'études (Bachelor, Master, Doctorat)</li>
    <li>Discipline/filière</li>
    <li>Nombre de pages souhaité (ou fourchette)</li>
    <li>Date de rendu</li>
    <li>Consignes spécifiques de votre directeur de recherche</li>
    <li>Guide pédagogique de votre établissement</li>
  </ul>
  <p>Le devis est gratuit et sans engagement. Nous vous répondons en moins de 24 heures.</p>
</section>`;
}

/**
 * Build school links HTML for the pre-rendered body.
 * Injects internal links to school pages for service/country pages,
 * and cross-links to other schools for school pages.
 * This ensures Googlebot discovers all school URLs from the static HTML.
 */
/**
 * Build school links HTML for the pre-rendered body.
 * Uses real taxonomy data (SCHOOLS_FR + SCHOOL_CATEGORY_RULES) so only
 * valid (service, school, level?) combos are linked.
 */
function buildSchoolLinksHtml(urlPath: string): string {
  // Helper: get schools that support a given service, sorted by shortLabel
  const getSchoolsForService = (service: string) => {
    return SCHOOLS_FR.filter((s) => {
      const rules = SCHOOL_CATEGORY_RULES[s.category];
      return rules.services.includes(service);
    }).sort((a, b) => a.shortLabel.localeCompare(b.shortLabel));
  };

  // Helper: generate <li> links for a school, with all valid levels
  const buildSchoolLinks = (service: string, school: typeof SCHOOLS_FR[0]) => {
    const rules = SCHOOL_CATEGORY_RULES[school.category];
    if (rules.levels.length === 0) {
      return `<li><a href="/services/${service}/ecole/${school.slug}">${school.shortLabel} — ${service}</a></li>`;
    }
    return rules.levels.map((level) =>
      `<li><a href="/services/${service}/niveau/${level}/ecole/${school.slug}">${school.shortLabel} — ${service} ${level}</a></li>`
    ).join("\n    ");
  };

  // ─── Service page (e.g. /services/memoire) ───────────────────────────────
  const svcMatch = urlPath.match(/^\/services\/([^\/]+)$/);
  if (svcMatch) {
    const service = svcMatch[1];
    const schools = getSchoolsForService(service);
    if (schools.length === 0) return "";
    const links = schools.map((s) => buildSchoolLinks(service, s)).join("\n    ");
    return `\n<section>\n  <h2>Accompagnement par école pour la rédaction de ${service}</h2>\n  <p>Nous accompagnons les étudiants des établissements suivants dans la rédaction de leur ${service}. Découvrez nos services spécifiques par établissement :</p>\n  <ul>\n    ${links}\n  </ul>\n</section>`;
  }

  // ─── Level page (e.g. /services/memoire/niveau/master) ─────────────────
  const levelMatch = urlPath.match(/^\/services\/([^\/]+)\/niveau\/([^\/]+)$/);
  if (levelMatch) {
    const service = levelMatch[1];
    const level = levelMatch[2];
    const schools = getSchoolsForService(service).filter((s) => {
      const rules = SCHOOL_CATEGORY_RULES[s.category];
      return rules.levels.includes(level);
    });
    if (schools.length === 0) return "";
    const links = schools.map((s) =>
      `<li><a href="/services/${service}/niveau/${level}/ecole/${s.slug}">${s.shortLabel} — ${service} ${level}</a></li>`
    ).join("\n    ");
    return `\n<section>\n  <h2>Rédaction de ${service} ${level} par école</h2>\n  <p>Les étudiants des établissements suivants font confiance à Rédacteur Mémoire pour la rédaction de leur ${service} de ${level}. Découvrez nos pages dédiées :</p>\n  <ul>\n    ${links}\n  </ul>\n</section>`;
  }

  // ─── School page (e.g. /services/memoire/niveau/master/ecole/hec-paris) ───
  const schoolMatch = urlPath.match(/^\/services\/([^\/]+)\/niveau\/([^\/]+)\/ecole\/([^\/]+)$/);
  if (schoolMatch) {
    const service = schoolMatch[1];
    const level = schoolMatch[2];
    const currentSchool = schoolMatch[3];
    const schools = getSchoolsForService(service).filter((s) => {
      if (s.slug === currentSchool) return false;
      const rules = SCHOOL_CATEGORY_RULES[s.category];
      return rules.levels.includes(level);
    });
    if (schools.length === 0) return "";
    const links = schools.map((s) =>
      `<li><a href="/services/${service}/niveau/${level}/ecole/${s.slug}">${s.shortLabel}</a></li>`
    ).join("\n    ");
    return `\n<section>\n  <h2>Autres établissements pour la rédaction de ${service} ${level}</h2>\n  <p>Nous accompagnons également les étudiants des établissements suivants :</p>\n  <ul>\n    ${links}\n  </ul>\n</section>`;
  }

  // ─── Country page (e.g. /services/memoire/france) ──────────────────
  const countryMatch = urlPath.match(/^\/services\/([^\/]+)\/([^\/]+)$/);
  if (countryMatch) {
    const service = countryMatch[1];
    const country = countryMatch[2];
    const schools = getSchoolsForService(service).filter((s) => {
      const rules = SCHOOL_CATEGORY_RULES[s.category];
      return rules.levels.includes("master");
    }).slice(0, 15);
    if (schools.length === 0) return "";
    const links = schools.map((s) =>
      `<li><a href="/services/${service}/niveau/master/ecole/${s.slug}">${s.shortLabel} (${s.city}) — ${service} Master</a></li>`
    ).join("\n    ");
    return `\n<section>\n  <h2>Écoles et établissements en ${country} — ${service} Master</h2>\n  <p>Les étudiants des établissements suivants nous font confiance pour la rédaction de leur ${service} de Master. Voici les principaux établissements :</p>\n  <ul>\n    ${links}\n  </ul>\n</section>`;
  }

  return "";
}

function buildTestimonialsBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Témoignages de nos clients</h2>
  <p>Depuis plus de 15 ans, Rédacteur Mémoire a accompagné des milliers d'étudiants francophones dans la rédaction de leurs travaux académiques. Voici quelques témoignages de nos clients satisfaits.</p>
  <h3>Témoignages mémoire</h3>
  <ul>
    <li>"J'ai obtenu une mention Très Bien à mon mémoire de Master 2 grâce à l'accompagnement de Rédacteur Mémoire. Le rédacteur a été très professionnel et a respecté toutes les consignes de mon directeur." — Marie L., Paris</li>
    <li>"Service impeccable, délais respectés, qualité de rédaction exceptionnelle. Je recommande vivement." — Thomas D., Lyon</li>
    <li>"J'ai été accompagné de A à Z pour mon mémoire de Master 1. Le rédacteur a suivi mes consignes à la lettre et le résultat était au-delà de mes attentes." — Aïcha K., Bruxelles</li>
  </ul>
  <h3>Témoignages thèse</h3>
  <ul>
    <li>"Accompagnement sur 18 mois pour ma thèse de doctorat. Livraison par chapitres, révisions illimitées, et une soutenance réussie. Merci Rédacteur Mémoire !" — Jean-Pierre M., Marseille</li>
    <li>"Le rédacteur assigné à ma thèse était un spécialiste de ma discipline. La qualité du travail était remarquable." — Fatima N., Genève</li>
  </ul>
  <h3>Témoignages VAE</h3>
  <ul>
    <li>"Mon dossier VAE a été validé du premier coup grâce à l'aide de Rédacteur Mémoire. Le livret 2 était particulièrement bien structuré." — Sophie B., Toulouse</li>
  </ul>
  <h3>Témoignages TFE</h3>
  <ul>
    <li>"Mon TFE infirmier a été validé avec 17/20. Le rédacteur connaissait parfaitement les normes de la profession." — Laura P., Lille</li>
  </ul>
  <p>Note : Les prénoms et villes ont été modifiés pour préserver la confidentialité de nos clients. Tous les témoignages sont authentiques et vérifiables sur demande.</p>
</section>
<section>
  <h2>Rejoignez nos clients satisfaits</h2>
  <p>Contactez-nous pour un devis gratuit :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
  </ul>
</section>`;
}

function buildGuideBody(urlPath: string, lede: string): string {
  const guideType = urlPath.replace("/guide-", "");
  const guideTitles: Record<string, string> = {
    "memoire-master": "Guide mémoire Master",
    "these-doctorat": "Guide thèse de doctorat",
    "vae": "Guide VAE (Validation des Acquis de l'Expérience)",
    "soutenance": "Guide préparation soutenance",
    "rapport-stage": "Guide rapport de stage",
    "tfe-infirmier": "Guide TFE infirmier",
  };
  const title = guideTitles[guideType] || "Guide méthodologique";
  return `
<p>${lede}</p>
<section>
  <h2>${title} — Téléchargement gratuit</h2>
  <p>Rédacteur Mémoire met à votre disposition un guide méthodologique complet et gratuit pour vous accompagner dans la rédaction de votre travail académique. Ce guide reprend toutes les étapes clés, du choix du sujet à la soutenance, avec des conseils pratiques et des exemples concrets.</p>
  <h3>Contenu du guide</h3>
  <ul>
    <li>Comment choisir un sujet original et pertinent</li>
    <li>Comment bâtir une problématique solide</li>
    <li>Structure d'un mémoire de Master (introduction, 2-3 parties, conclusion)</li>
    <li>Comment rédiger une revue de littérature complète</li>
    <li>Méthodologie qualitative et quantitative</li>
    <li>Normes de citation (APA 7, Vancouver, Harvard, Chicago)</li>
    <li>Mise en page et présentation formelle</li>
    <li>Préparation à la soutenance orale</li>
    <li>Conseils pour gérer le stress et le temps</li>
  </ul>
  <p>Ce guide est téléchargeable gratuitement et sans inscription. Il est mis à jour régulièrement pour refléter les évolutions des normes académiques.</p>
</section>
<section>
  <h2>Autres ressources gratuites</h2>
  <ul>
    <li><a href="/guide-memoire-master">Guide mémoire Master</a></li>
    <li><a href="/guide-these-doctorat">Guide thèse de doctorat</a></li>
    <li><a href="/guide-vae">Guide VAE</a></li>
    <li><a href="/guide-soutenance">Guide préparation soutenance</a></li>
    <li><a href="/blog">Blog Rédacteur Mémoire</a> — Articles pratiques sur la méthodologie</li>
  </ul>
</section>
<section>
  <h2>Contactez-nous pour un accompagnement personnalisé</h2>
  <p>Si vous avez besoin d'un accompagnement personnalisé au-delà de ce guide, contactez-nous :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
  </ul>
</section>`;
}

function buildDefaultFallbackBody(lede: string): string {
  return `
<p>${lede}</p>
<section>
  <h2>Nos services de rédaction académique</h2>
  <p>Rédacteur Mémoire accompagne les étudiants francophones (France, Belgique, Suisse, Canada, Afrique francophone, DOM-TOM) dans la rédaction de leurs travaux universitaires depuis plus de 15 ans. Notre équipe de rédacteurs diplômés (Master, Doctorat) intervient sur tous les niveaux et toutes les disciplines.</p>
  <ul>
    <li><a href="/services/memoire">Rédaction de mémoire</a> — Master 1, Master 2, recherche ou professionnel</li>
    <li><a href="/services/these">Rédaction de thèse</a> — Doctorat, DBA, thèse d'exercice</li>
    <li><a href="/services/vae">Dossier VAE</a> — Livret 1 et Livret 2, accompagnement complet</li>
    <li><a href="/services/tfe">TFE infirmier</a> — Travail de fin d'études IFSI</li>
    <li><a href="/services/rapport-de-stage">Rapport de stage</a> — Tous niveaux, toutes filières</li>
    <li><a href="/services/article-scientifique">Article scientifique</a> — Publications, revues, communications</li>
    <li><a href="/services/correction-memoire">Correction de mémoire</a></li>
    <li><a href="/services/relecture-memoire">Relecture de mémoire</a></li>
    <li><a href="/services/mise-en-page-memoire">Mise en page</a></li>
    <li><a href="/services/powerpoint-soutenance">PowerPoint de soutenance</a></li>
    <li><a href="/services/pitch-soutenance">Pitch de soutenance</a></li>
    <li><a href="/services/coaching-soutenance">Coaching de soutenance</a></li>
  </ul>
</section>
<section>
  <h2>Tarif unique : 30 € par page</h2>
  <p>Tarification claire et transparente : 30 € par page (250 mots), sans frais cachés. Devis gratuit en moins de 24 heures. Paiement sécurisé par virement, carte ou WhatsApp Pay.</p>
  <ul>
    <li>Zéro plagiat (rapport Compilatio ou Turnitin fourni)</li>
    <li>Respect strict des délais et des consignes</li>
    <li>Confidentialité totale</li>
    <li>Révisions illimitées jusqu'à validation</li>
    <li>Accompagnement jusqu'à la soutenance</li>
  </ul>
</section>
<section>
  <h2>Comment ça marche</h2>
  <ol>
    <li>Vous nous envoyez votre sujet et les consignes par WhatsApp ou e-mail.</li>
    <li>Nous établissons un devis personnalisé sous 24 h.</li>
    <li>Après validation, un rédacteur spécialisé est assigné à votre projet.</li>
    <li>Vous recevez des livraisons par chapitre pour suivre l'avancement.</li>
    <li>Révisions et corrections jusqu'à votre entière satisfaction.</li>
  </ol>
</section>
<section>
  <h2>Couverture géographique</h2>
  <p>Nous intervenons partout dans la francophonie : France, Belgique, Suisse, Luxembourg, Canada, Andorre, Monaco, DOM-TOM (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Polynésie française, Nouvelle-Calédonie), et toute l'Afrique francophone (Sénégal, Côte d'Ivoire, Cameroun, Maroc, Tunisie, Algérie, Mali, Guinée, Burkina Faso, Madagascar, Haïti, Bénin, Togo, Niger, Gabon, RDC, Rwanda, Burundi, Mauritanie, Comores, Djibouti).</p>
</section>
<section>
  <h2>Contact</h2>
  <p>Pour un devis gratuit ou toute question, contactez-nous :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:redaction@redacteurmemoire.com">redaction@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact</a></li>
  </ul>
  <p>Nous vous répondons en moins de 24 heures, 7 jours sur 7.</p>
</section>`;
}

/**
 * Build structured data markup (microdata) for crawlers.
 * This adds semantic markup to the visible HTML so Google understands
 * the content structure even without JSON-LD.
 */
function buildStructuredDataMarkup(meta: RouteMeta | null, urlPath: string): string {
  if (!meta?.faqs || meta.faqs.length === 0) return "";
  // Add FAQ microdata to the visible HTML
  const faqItems = meta.faqs
    .map(
      (f) => `
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">${escapeHtml(f.q)}</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">${escapeHtml(f.a)}</p>
      </div>
    </div>`,
    )
    .join("");
  return `\n<div itemscope itemtype="https://schema.org/FAQPage">${faqItems}\n  </div>`;
}

/** JSON-LD HowTo for rich snippets on pages with methodology (injected into <head>) */
function buildHowToJsonLd(meta: RouteMeta | null, urlPath: string): string {
  if (!meta?.methodology || meta.methodology.length === 0) return "";
  const canonical = urlPath === "/" ? "https://www.redacteurmemoire.com/" : `https://www.redacteurmemoire.com${urlPath}`;
  const title = meta.h1 || meta.title || "Méthodologie";
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `Comment ${title.toLowerCase()}`,
    "description": meta.description || "",
    "url": canonical,
    "totalTime": "PT2H",
    "step": meta.methodology.map((s, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": s.title,
      "text": s.body,
    })),
  };
  return `\n    <script type="application/ld+json">${JSON.stringify(howTo)}</script>`;
}

/** JSON-LD Course for rich snippets on school pages (injected into <head>) */
function buildCourseJsonLd(meta: RouteMeta | null, urlPath: string): string {
  // Detect school pages by URL pattern: /services/xxx/niveau/xxx/ecole/xxx
  if (!urlPath.match(/\/services\/[^/]+\/niveau\/[^/]+\/ecole\/[^/]+$/)) return "";
  const canonical = `https://www.redacteurmemoire.com${urlPath}`;
  const title = meta?.h1 || meta?.title || "Accompagnement académique";
  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": title,
    "description": meta?.description || "",
    "provider": {
      "@type": "Organization",
      "name": "Rédacteur Mémoire",
      "url": "https://www.redacteurmemoire.com",
    },
  };
  return `\n    <script type="application/ld+json">${JSON.stringify(course)}</script>`;
}

/** JSON-LD FAQ for rich snippets in Google SERP (injected into <head>) */
function buildFaqJsonLd(meta: RouteMeta | null, urlPath: string): string {
  if (!meta?.faqs || meta.faqs.length === 0) return "";
  const canonical = urlPath === "/" ? "https://www.redacteurmemoire.com/" : `https://www.redacteurmemoire.com${urlPath}`;
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": meta.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };
  return `\n    <script type="application/ld+json">${JSON.stringify(faqPage)}</script>`;
}

/** JSON-LD BreadcrumbList for sitelinks in Google SERP (injected into <head>) */
function buildBreadcrumbJsonLd(urlPath: string): string {
  const parts = urlPath.split("/").filter(Boolean);
  if (parts.length === 0) return "";

  const crumbs: { name: string; item: string }[] = [{ name: "Accueil", item: "https://www.redacteurmemoire.com/" }];

  let currentPath = "";
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    currentPath += `/${part}`;
    let name = part.replace(/-/g, " ");
    name = name.charAt(0).toUpperCase() + name.slice(1);
    // Map known slugs to human labels
    if (part === "services") name = "Services";
    else if (part === "memoire") name = "Mémoire";
    else if (part === "these") name = "Thèse";
    else if (part === "vae") name = "VAE";
    else if (part === "tfe") name = "TFE";
    else if (part === "rapport-de-stage") name = "Rapport de stage";
    else if (part === "article-scientifique") name = "Article scientifique";
    else if (part === "niveau") name = "Niveau";
    else if (part === "master") name = "Master";
    else if (part === "licence") name = "Licence";
    else if (part === "bachelor") name = "Bachelor";
    else if (part === "bts") name = "BTS";
    else if (part === "ecole") name = "École";
    else if (part === "france") name = "France";
    else if (part === "belgique") name = "Belgique";
    else if (part === "suisse") name = "Suisse";
    else if (part === "canada") name = "Canada";
    else if (part === "luxembourg") name = "Luxembourg";
    else if (part === "blog") name = "Blog";
    else if (part === "tarifs") name = "Tarifs";
    else if (part === "contact") name = "Contact";
    else if (part === "a-propos") name = "À propos";
    else if (part === "temoignages") name = "Témoignages";
    else if (part === "mentions-legales") name = "Mentions légales";
    else if (part === "guide-memoire-master") name = "Guide mémoire Master";
    else if (part === "guide-these-doctorat") name = "Guide thèse doctorat";
    else if (part === "guide-vae") name = "Guide VAE";
    else if (part === "guide-soutenance") name = "Guide soutenance";
    else if (part === "rubrique") name = "Rubriques";
    else if (part === "redaction-memoire-france") name = "Rédaction mémoire France";
    else if (part === "redaction-memoire-belgique") name = "Rédaction mémoire Belgique";
    else if (part === "redaction-memoire-suisse") name = "Rédaction mémoire Suisse";
    else if (part === "redaction-memoire-canada") name = "Rédaction mémoire Canada";
    crumbs.push({ name, item: `https://www.redacteurmemoire.com${currentPath}` });
  }

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": c.name,
      "item": c.item,
    })),
  };
  return `\n    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>`;
}

export function rewriteHtmlMeta(
  html: string,
  urlPath: string,
  meta: RouteMeta | null,
): string {
  // Normalize: strip query, strip trailing slash (except root)
  let cleanPath = (urlPath || "/").split("?")[0];
  if (cleanPath.length > 1 && cleanPath.endsWith("/")) {
    cleanPath = cleanPath.slice(0, -1);
  }
  const isHome = cleanPath === "/" || cleanPath === "";
  const canonical = isHome ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${cleanPath}`;
  const title = meta?.title;
  const description = meta?.description;

  let out = html;

  // 1. Always rewrite canonical and og:url to the current URL
  // If canonical tag exists, replace it; otherwise insert it after <head>
  if (/<link rel="canonical"/.test(out)) {
    out = out.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    );
  } else {
    out = out.replace(/<head>/i, `<head>\n    <link rel="canonical" href="${escapeHtml(canonical)}" />`);
  }
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );

  // 2. If we have page-specific meta, rewrite title + description + og + twitter
  if (title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    out = out.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    );
    out = out.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    );
  }
  if (description) {
    out = out.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    );
    out = out.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    );
    out = out.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    );
  }

  // 3. For non-home URLs, strip the hreflang alternates that all point to "/"
  //    (Google was rejecting our pages because they all declared themselves as
  //     alternates of the homepage.)
  //    Then inject self-referencing hreflang for the current page.
  const pageLang = /^\/(en\/|en$)/i.test(cleanPath) ? "en" : "fr";
  if (!isHome) {
    out = out.replace(
      /\s*<link rel="alternate" hreflang="[^"]+" href="https:\/\/www\.redacteurmemoire\.com\/"\s*\/?>/gi,
      "",
    );
    // Inject self-referencing hreflang for the current page
    const selfHreflang = `<link rel="alternate" hreflang="${pageLang}" href="${escapeHtml(canonical)}" />`;
    if (!out.includes(`hreflang="${pageLang}" href="${escapeHtml(canonical)}"`)) {
      out = out.replace(
        /<link rel="canonical" href="[^"]*"\s*\/?>/i,
        (m) => `${m}\n    ${selfHreflang}`,
      );
    }
  }

  // 4. Inject JSON-LD FAQ into <head> for rich snippets in Google SERP
  const faqJsonLd = buildFaqJsonLd(meta, cleanPath);
  if (faqJsonLd) {
    out = out.replace(/<\/head>/i, `${faqJsonLd}\n  </head>`);
  }

  // 4b. Inject JSON-LD BreadcrumbList for sitelinks in Google SERP
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(cleanPath);
  if (breadcrumbJsonLd) {
    out = out.replace(/<\/head>/i, `${breadcrumbJsonLd}\n  </head>`);
  }

  // 4c. Inject JSON-LD HowTo for rich snippets on pages with methodology
  const howToJsonLd = buildHowToJsonLd(meta, cleanPath);
  if (howToJsonLd) {
    out = out.replace(/<\/head>/i, `${howToJsonLd}\n  </head>`);
  }

  // 4d. Inject JSON-LD Course for rich snippets on school pages
  const courseJsonLd = buildCourseJsonLd(meta, cleanPath);
  if (courseJsonLd) {
    out = out.replace(/<\/head>/i, `${courseJsonLd}\n  </head>`);
  }

  // 5. Inject visible body HTML into <div id="root"></div> so Googlebot sees
  //    real content even when JS rendering is skipped (Soft 404 protection).
  //    React's createRoot().render() will replace this on client-side mount,
  //    so end users never see this static markup.
  const bodyHtml = renderBodyHtml(meta, cleanPath);
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${bodyHtml}</div>`,
  );

  return out;
}
