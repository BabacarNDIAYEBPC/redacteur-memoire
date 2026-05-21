/**
 * Per-route SEO metadata resolver.
 *
 * Returns { title, description } for any URL on the site so that:
 *  - The Vite plugin can rewrite the static index.html before serving it.
 *  - Each page gets a UNIQUE canonical, title, description, og:url.
 *
 * Without this, all 5945 pages declare canonical = "/" in their initial HTML
 * and Google rejects them as duplicates of the homepage.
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
    rich = `
<p>${lede}</p>
<section>
  <h2>Nos services de rédaction académique</h2>
  <p>Rédacteur Mémoire accompagne les étudiants francophones (France, Belgique, Suisse, Canada, Afrique francophone) dans la rédaction de leurs travaux universitaires depuis plus de 15 ans. Notre équipe de rédacteurs diplômés (Master, Doctorat) intervient sur tous les niveaux et toutes les disciplines.</p>
  <ul>
    <li><a href="/services/memoire">Rédaction de mémoire</a> — Master 1, Master 2, recherche ou professionnel</li>
    <li><a href="/services/these">Rédaction de thèse</a> — Doctorat, DBA, thèse d'exercice</li>
    <li><a href="/services/vae">Dossier VAE</a> — Livret 1 et Livret 2, accompagnement complet</li>
    <li><a href="/services/tfe">TFE infirmier</a> — Travail de fin d'études IFSI</li>
    <li><a href="/services/rapport-de-stage">Rapport de stage</a> — Tous niveaux, toutes filières</li>
    <li><a href="/services/article-scientifique">Article scientifique</a> — Publications, revues, communications</li>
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
  <p>Nous intervenons partout dans la francophonie :</p>
  <ul>
    <li><a href="/redaction-memoire-france">France</a> — Paris, Lyon, Marseille, Toulouse, Bordeaux, Lille…</li>
    <li><a href="/redaction-memoire-belgique">Belgique</a> — Bruxelles, Liège, Louvain, Namur, Mons…</li>
    <li><a href="/redaction-memoire-suisse">Suisse</a> — Genève, Lausanne, Zurich, Berne…</li>
    <li><a href="/redaction-memoire-canada">Canada</a> — Montréal, Québec, Ottawa, Toronto…</li>
  </ul>
</section>
<section>
  <h2>Contact</h2>
  <p>Pour un devis gratuit ou toute question, contactez-nous :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:contact@redacteurmemoire.com">contact@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact</a></li>
  </ul>
</section>`;
  }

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
  return `${header}\n<main>\n${h1Block}\n${rich}\n</main>\n${footer}`;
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
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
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
  if (!isHome) {
    out = out.replace(
      /\s*<link rel="alternate" hreflang="[^"]+" href="https:\/\/www\.redacteurmemoire\.com\/"\s*\/?>/gi,
      "",
    );
  }

  // 4. Inject visible body HTML into <div id="root"></div> so Googlebot sees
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
