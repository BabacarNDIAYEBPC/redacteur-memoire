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

export interface RouteMeta {
  title: string;
  description: string;
  // Optional rich content used to pre-render visible body HTML so Googlebot
  // sees real content even before React hydrates. Populated from the SEO
  // JSONs in public/seo/fr/*.json (and public/blog/*.json) when available.
  h1?: string;
  intro?: string[];
  localContext?: string[];
  methodology?: Array<{ title: string; body: string }>;
  tips?: Array<{ title: string; body: string }>;
  faqs?: Array<{ q: string; a: string }>;
}

// ---------------------------------------------------------------------------
// Hard-coded metadata for static SPA routes (no JSON backing).
// Keep titles ≤ 60 chars and descriptions ≤ 160 chars for Google.
// ---------------------------------------------------------------------------
export const STATIC_META: Record<string, RouteMeta> = {
  "/": {
    title: "Rédacteur Mémoire — Aide rédaction mémoire, thèse, VAE à 30 €/page",
    description:
      "Service professionnel d'aide à la rédaction de mémoires, thèses et VAE. Francophone (France, Belgique, Suisse, Canada, Afrique). Zéro plagiat, 30 €/page.",
  },
  "/services": {
    title: "Nos services de rédaction académique | Rédacteur Mémoire",
    description:
      "Rédaction de mémoire, thèse, rapport de stage, VAE, article scientifique. Tous services académiques à 30 €/page avec accompagnement personnalisé.",
  },
  "/tarifs": {
    title: "Tarifs : 30 €/page pour la rédaction de votre mémoire",
    description:
      "Tarification claire : 30 € par page pour rédaction de mémoire, thèse, VAE. Devis gratuit en moins de 24h. Paiement sécurisé, satisfaction garantie.",
  },
  "/a-propos": {
    title: "À propos — Babacar Ndiaye, expert rédaction académique",
    description:
      "Babacar Ndiaye fonde Rédacteur Mémoire avec une équipe de rédacteurs diplômés Master/Doctorat. Plus de 15 ans d'accompagnement d'étudiants francophones.",
  },
  "/guide-memoire-master": {
    title: "Guide complet : rédiger un mémoire de Master en 2026",
    description:
      "Méthodologie pas à pas : choisir le sujet, problématique, plan, revue de littérature, méthodologie, soutenance. Guide gratuit Rédacteur Mémoire.",
  },
  "/guide-tfe-infirmier": {
    title: "Guide TFE infirmier 2026 : méthodologie complète",
    description:
      "Travail de fin d'études infirmier : choisir le thème, cadre conceptuel, démarche de soin, analyse réflexive, soutenance. Guide pratique 100 % gratuit.",
  },
  "/guide-vae": {
    title: "Guide VAE 2026 : Livret 1, Livret 2, jury — tout savoir",
    description:
      "Comment réussir sa Validation des Acquis de l'Expérience : recevabilité, dossier expérience, soutenance. Conseils d'experts pour décrocher votre diplôme.",
  },
  "/guide-soutenance": {
    title: "Guide soutenance de mémoire : préparation, questions, jury",
    description:
      "Préparer sa soutenance orale : structure de la présentation, questions jury fréquentes, gestion du stress. Méthode complète Rédacteur Mémoire.",
  },
  "/guide-these-doctorat": {
    title: "Guide thèse de doctorat : tout savoir sur l'épreuve",
    description:
      "Rédiger une thèse de doctorat : problématique, état de l'art, méthodologie, soutenance. Conseils pour tenir le marathon doctoral.",
  },
  "/temoignages": {
    title: "Témoignages d'étudiants accompagnés par Rédacteur Mémoire",
    description:
      "Lisez les retours d'étudiants en Master, Doctorat, VAE qui ont obtenu leur diplôme grâce à notre accompagnement. Notes 16-18/20 récurrentes.",
  },
  "/pourquoi-nous-choisir": {
    title: "Pourquoi choisir Rédacteur Mémoire ? Comparatif détaillé",
    description:
      "Comparez Rédacteur Mémoire à la concurrence : tarif 30 €/page, rédacteurs diplômés, zéro plagiat (Compilatio+Turnitin), confidentialité totale.",
  },
  "/glossaire": {
    title: "Glossaire mémoire & thèse : termes académiques expliqués",
    description:
      "Définitions claires des termes utilisés en rédaction académique : abstract, problématique, hypothèse, état de l'art, paradigme épistémologique…",
  },
  "/blog": {
    title: "Blog Rédacteur Mémoire — Conseils méthodologie & rédaction",
    description:
      "Articles d'experts pour rédiger mémoire, thèse, TFE, VAE : méthodologie, plan, problématique, sources, soutenance. Mis à jour 2026.",
  },
  "/contact": {
    title: "Contact — Devis gratuit pour votre mémoire en 24h",
    description:
      "Contactez Rédacteur Mémoire par WhatsApp (+33 6 61 95 64 95) ou email pour un devis gratuit. Réponse sous 24h, accompagnement immédiat.",
  },
  "/videos": {
    title: "Vidéos méthodologie mémoire & thèse | Rédacteur Mémoire",
    description:
      "Bibliothèque de vidéos pédagogiques sur la rédaction de mémoire, thèse, TFE et VAE. Méthodologie, conseils pratiques, exemples concrets.",
  },
  "/plan-du-site": {
    title: "Plan du site Rédacteur Mémoire",
    description:
      "Toutes les pages du site Rédacteur Mémoire : services, guides, articles de blog, pages par ville et par école. Navigation facilitée.",
  },
  "/faq": {
    title: "FAQ — Questions fréquentes sur la rédaction de mémoire",
    description:
      "Réponses aux questions : tarif, délais, confidentialité, garantie anti-plagiat, modalités de paiement. Tout sur Rédacteur Mémoire.",
  },
  "/statistiques-redaction-memoire": {
    title: "Statistiques rédaction de mémoire en France & francophonie",
    description:
      "Chiffres clés : nombre d'étudiants en Master, taux de soutenance, durée moyenne de rédaction, salaire post-diplôme. Données 2026.",
  },

  // Pages mémoire spécialisées (composants React dédiés)
  "/memoire-dscg": {
    title: "Rédaction Mémoire DSCG : aide expert 30 €/page",
    description:
      "Aide rédaction Mémoire DSCG (UE 7) : démarche professionnelle, problématique, analyse. Rédacteurs experts comptables. 30 €/page.",
  },
  "/memoire-dec": {
    title: "Rédaction Mémoire DEC : aide expert pour expertise comptable",
    description:
      "Accompagnement Mémoire DEC (Diplôme d'Expertise Comptable) : sujet, mission, démarche méthodologique. Rédacteurs spécialisés. 30 €/page.",
  },
  "/memoire-finance": {
    title: "Mémoire Finance : rédaction par experts financiers",
    description:
      "Rédaction de mémoire en finance : finance d'entreprise, marchés, banque, fintech. Rédacteurs Master Finance / CFA. 30 €/page.",
  },
  "/memoire-marketing": {
    title: "Mémoire Marketing : rédaction par experts marketing digital",
    description:
      "Aide rédaction mémoire marketing : digital, social media, B2B, neuromarketing. Rédacteurs Master Marketing. 30 €/page.",
  },
  "/memoire-psychologie": {
    title: "Mémoire Psychologie : rédaction Master 1 & Master 2",
    description:
      "Accompagnement mémoire de psychologie (clinique, cognitive, sociale, travail). Rédacteurs Master Psychologie. 30 €/page.",
  },
  "/memoire-management": {
    title: "Mémoire Management : rédaction Master & MBA",
    description:
      "Aide rédaction mémoire de management : stratégie, RH, organisation, leadership. Rédacteurs Master Management. 30 €/page.",
  },
  "/memoire-educateur-specialise": {
    title: "Mémoire Éducateur Spécialisé (DEES) : accompagnement",
    description:
      "Rédaction mémoire DEES (Diplôme d'État d'Éducateur Spécialisé) : pratique professionnelle, public, projet éducatif. 30 €/page.",
  },
  "/memoire-rh": {
    title: "Mémoire Ressources Humaines : rédaction Master RH",
    description:
      "Rédaction mémoire RH : recrutement, GPEC, QVT, formation, talent management. Rédacteurs Master RH. 30 €/page.",
  },
  "/tfe-infirmier": {
    title: "TFE Infirmier : aide rédaction travail de fin d'études",
    description:
      "Accompagnement TFE infirmier (IFSI) : démarche de soin, cadre conceptuel, analyse réflexive. Rédacteurs ex-cadres de santé. 30 €/page.",
  },
  "/memoire-communication": {
    title: "Mémoire Communication : rédaction Master Com",
    description:
      "Aide rédaction mémoire en communication : corporate, digitale, événementielle, RP. Rédacteurs Master Com. 30 €/page.",
  },
  "/rapport-de-stage": {
    title: "Rédaction Rapport de Stage : Licence, Master, BTS",
    description:
      "Aide rédaction rapport de stage (Licence, Master, BTS, DUT) : présentation, missions, analyse, conclusion. 30 €/page.",
  },
  "/article-scientifique": {
    title: "Rédaction Article Scientifique : publication revue à comité",
    description:
      "Accompagnement rédaction article scientifique (IMRaD) pour publication revue à comité de lecture. Mise au format APA, Vancouver. 30 €/page.",
  },
  "/vae": {
    title: "VAE — Validation des Acquis de l'Expérience : rédaction Livret 1 & 2",
    description:
      "Aide rédaction Livret 1 et Livret 2 VAE pour tous diplômes : DEAES, DEES, Master, BTS. Préparation jury VAE. 30 €/page.",
  },
  "/powerpoint-soutenance": {
    title: "PowerPoint Soutenance Mémoire : création par experts",
    description:
      "Création PowerPoint pour votre soutenance de mémoire : design pro, structure claire, animations. Forfait dès 90 €.",
  },
  "/pitch-soutenance": {
    title: "Pitch Soutenance : rédaction du discours oral",
    description:
      "Rédaction du pitch de soutenance (10-20 min) : accroche, problématique, méthode, résultats, conclusion. Forfait dès 90 €.",
  },
  "/coaching-soutenance": {
    title: "Coaching Soutenance Mémoire : préparation orale individuelle",
    description:
      "Coaching individuel pour soutenance : simulation jury, gestion stress, questions pièges, posture. Séance dès 60 €.",
  },
  "/mentions-legales": {
    title: "Mentions légales | Rédacteur Mémoire",
    description: "Mentions légales du site Rédacteur Mémoire — éditeur, hébergeur, RGPD.",
  },
  "/cgv": {
    title: "Conditions Générales de Vente | Rédacteur Mémoire",
    description: "CGV : tarifs, modalités de paiement, délais, droit de rétractation, confidentialité.",
  },
  "/politique-de-confidentialite": {
    title: "Politique de confidentialité | Rédacteur Mémoire",
    description: "Traitement de vos données personnelles selon le RGPD. Aucune donnée revendue, confidentialité totale garantie.",
  },

  // Pages pays dédiées
  "/redaction-memoire-france": {
    title: "Rédaction de Mémoire en France — 30 €/page",
    description: "Aide rédaction mémoire pour les étudiants en France : Paris, Lyon, Marseille, Toulouse, Bordeaux. Toutes universités. 30 €/page.",
  },
  "/redaction-memoire-belgique": {
    title: "Rédaction de Mémoire en Belgique — UCLouvain, ULB, Liège",
    description: "Aide mémoire en Belgique pour étudiants UCLouvain, ULB, Université de Liège, UNamur. Normes belges respectées. 30 €/page.",
  },
  "/redaction-memoire-suisse": {
    title: "Rédaction de Mémoire en Suisse — UNIGE, UNIL, UNIFR",
    description: "Aide rédaction mémoire en Suisse : Genève, Lausanne, Fribourg, Neuchâtel. Universités UNIGE, UNIL, UNIFR. 30 €/page.",
  },
  "/redaction-memoire-canada": {
    title: "Rédaction de Mémoire au Canada (Québec) — UQAM, UdeM, Laval",
    description: "Aide mémoire pour étudiants au Québec : UQAM, Université de Montréal, Laval, Sherbrooke. Normes APA. 30 €/page.",
  },
  "/redaction-memoire-luxembourg": {
    title: "Rédaction de Mémoire au Luxembourg — Université du Luxembourg",
    description: "Aide mémoire au Luxembourg pour les étudiants de l'Université du Luxembourg (Esch-Belval). 30 €/page.",
  },
  "/redaction-memoire-cote-ivoire": {
    title: "Rédaction de Mémoire en Côte d'Ivoire — UFHB, UAO",
    description: "Aide mémoire pour étudiants ivoiriens : UFHB Abidjan, UAO Bouaké, INPHB. 30 €/page.",
  },
  "/redaction-memoire-senegal": {
    title: "Rédaction de Mémoire au Sénégal — UCAD, Gaston Berger",
    description: "Aide mémoire pour étudiants sénégalais : UCAD Dakar, Université Gaston Berger Saint-Louis. 30 €/page.",
  },
  "/redaction-memoire-guinee": {
    title: "Rédaction de Mémoire en Guinée — UGANC, UGLC-SC",
    description: "Aide mémoire pour étudiants guinéens : Université Gamal Abdel Nasser Conakry, UGLC-SC. 30 €/page.",
  },
  "/redaction-memoire-mali": {
    title: "Rédaction de Mémoire au Mali — USTTB, USJPB",
    description: "Aide mémoire pour étudiants maliens : USTTB Bamako, USJPB. 30 €/page.",
  },
  "/redaction-memoire-usa": {
    title: "Rédaction de Mémoire aux USA (étudiants francophones)",
    description: "Aide rédaction mémoire en français pour les étudiants francophones aux États-Unis. Normes APA. 30 €/page.",
  },
  "/redaction-memoire-monaco": {
    title: "Rédaction de Mémoire à Monaco — IUM, étudiants monégasques",
    description: "Aide mémoire à Monaco pour les étudiants de l'International University of Monaco et programmes francophones. 30 €/page.",
  },

  // Articles de blog statiques (composants React dédiés — pas de JSON)
  "/blog/comment-structurer-memoire-master": {
    title: "Comment structurer parfaitement son mémoire de Master",
    description: "Plan type d'un mémoire de Master : introduction, revue de littérature, méthodologie, résultats, discussion, conclusion. Exemples concrets.",
  },
  "/blog/normes-apa-guide-complet": {
    title: "Normes APA : guide complet pour citer vos sources",
    description: "Maîtrisez les normes APA 7e édition : citations dans le texte, bibliographie, références électroniques. Exemples pratiques.",
  },
  "/blog/comment-reussir-soutenance-these": {
    title: "Comment réussir sa soutenance de thèse : guide étape par étape",
    description: "Préparer sa soutenance de thèse : structure, présentation, questions jury, gestion du stress. Méthodologie complète.",
  },
  "/blog/eviter-plagiat-memoire": {
    title: "Éviter le plagiat dans votre mémoire : guide pratique",
    description: "Comment éviter le plagiat involontaire : paraphrase, citation, gestion des sources. Tests Compilatio et Turnitin expliqués.",
  },
};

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
