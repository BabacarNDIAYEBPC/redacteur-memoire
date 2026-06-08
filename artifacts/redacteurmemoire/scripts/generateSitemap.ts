#!/usr/bin/env node
/**
 * Generates sitemap-index.xml + child sitemaps under public/.
 * Splits URLs into logical buckets to stay well below Google's 50k / 50MB limits
 * and let Search Console show per-bucket indexing stats.
 *
 * Run: pnpm --filter @workspace/redacteurmemoire run seo:sitemap
 */
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SERVICES_FR, SERVICES_EN, COUNTRIES_FR, COUNTRIES_EN, LEVELS_FR, SERVICE_LEVELS_FR,
  SERVICE_FR_TO_EN, COUNTRY_FR_TO_EN, findCountry,
} from "../src/data/seoTaxonomy";
import { enumerateSchoolCombos } from "../src/data/seoSchools";
import { enumerateRubricCombos } from "../src/data/seoRubrics";
import { BLOG_TOPICS } from "../src/data/blogTopics";
import { GLOSSAIRE } from "../src/data/glossaire";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE = "https://www.redacteurmemoire.com";
const STATIC_ROUTES = [
  "/", "/services", "/tarifs", "/a-propos", "/temoignages", "/pourquoi-nous-choisir", "/glossaire", "/blog", "/videos", "/contact", "/faq",
  "/memoire-dscg", "/memoire-dec", "/memoire-finance", "/memoire-marketing",
  "/memoire-psychologie", "/memoire-management", "/memoire-educateur-specialise",
  "/memoire-rh", "/tfe-infirmier", "/memoire-communication", "/rapport-de-stage",
  "/article-scientifique", "/vae", "/powerpoint-soutenance", "/pitch-soutenance",
  "/coaching-soutenance", "/mentions-legales", "/cgv", "/politique-de-confidentialite",
  // Pillar guides (priorité 0.9 dans sitemap-static.xml — voir gestion manuelle)
  "/guide-memoire-master", "/guide-tfe-infirmier", "/guide-vae", "/guide-soutenance", "/guide-these-doctorat",
  // Guides experts — pages de fond éditoriales (VAE, TFE infirmier, rapport de stage)
  "/vae-educateur-specialise", "/vae-moniteur-educateur", "/vae-petite-enfance",
  "/vae-aide-soignant", "/memoire-fle",
  "/tfe-infirmier-exemple", "/tfe-infirmier-sujet", "/tfe-infirmier-problematique",
  "/tfe-infirmier-cadre-conceptuel", "/tfe-infirmier-soutenance",
  "/rapport-de-stage-3eme", "/rapport-de-stage-bts", "/rapport-de-stage-master", "/rapport-de-stage-bac-pro",
  // Pillar articles — guides complets
  "/comment-faire-un-memoire",
  "/plan-de-memoire",
  "/aide-redaction-memoire",
  "/redaction-memoire-tarif",
  "/faire-rediger-son-memoire",
  // Données originales (E-E-A-T pour moteurs IA)
  "/statistiques-redaction-memoire",
];

const today = new Date().toISOString().split("T")[0];

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

type UrlEntry = {
  path: string;
  /** Language of THIS entry's URL (self). */
  lang?: "fr" | "en";
  priority?: string;
  changefreq?: string;
  alternates?: { lang: "fr" | "en"; path: string }[];
};

function writeUrlset(filename: string, entries: UrlEntry[]) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  for (const e of entries) {
    xml += `  <url>\n    <loc>${SITE}${xmlEscape(e.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq ?? "monthly"}</changefreq>\n    <priority>${e.priority ?? "0.7"}</priority>\n`;
    if (e.alternates && e.alternates.length > 0 && e.lang) {
      // Self
      xml += `    <xhtml:link rel="alternate" hreflang="${e.lang}" href="${SITE}${xmlEscape(e.path)}"/>\n`;
      // Alternates
      for (const a of e.alternates) {
        xml += `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${SITE}${xmlEscape(a.path)}"/>\n`;
      }
      // x-default → FR
      const frPath = e.lang === "fr" ? e.path : e.alternates.find((a) => a.lang === "fr")?.path;
      if (frPath) {
        xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${xmlEscape(frPath)}"/>\n`;
      }
    }
    xml += `  </url>\n`;
  }
  xml += "</urlset>\n";
  const outPath = resolve(__dirname, "..", "public", filename);
  writeFileSync(outPath, xml, "utf8");
  return { file: filename, count: entries.length };
}

// ─── Build URL buckets ────────────────────────────────────────────────────
const staticEntries: UrlEntry[] = STATIC_ROUTES.map((p) => ({
  path: p, priority: p === "/" ? "1.0" : "0.8", changefreq: "weekly",
}));

const glossaireEntries: UrlEntry[] = GLOSSAIRE.map((t) => ({
  path: `/glossaire/${t.slug}`, priority: "0.6", changefreq: "monthly",
}));
staticEntries.push(...glossaireEntries);

// Phase 1 — Service × Pays × Ville (FR)
const phase1Fr: UrlEntry[] = [];
for (const s of SERVICES_FR) {
  for (const c of COUNTRIES_FR) {
    const enS = SERVICE_FR_TO_EN[s.slug];
    const enC = COUNTRY_FR_TO_EN[c.slug];
    phase1Fr.push({
      path: `/services/${s.slug}/${c.slug}`,
      lang: "fr",
      priority: "0.7",
      alternates: enS && enC ? [{ lang: "en", path: `/en/services/${enS}/${enC}` }] : undefined,
    });
    for (const city of c.cities) {
      const enHasCity = enS && enC && findCountry("en", enC)?.cities.some((x) => x.slug === city.slug);
      phase1Fr.push({
        path: `/services/${s.slug}/${c.slug}/${city.slug}`,
        lang: "fr",
        priority: "0.7",
        alternates: enHasCity ? [{ lang: "en", path: `/en/services/${enS}/${enC}/${city.slug}` }] : undefined,
      });
    }
  }
}

// Phase 1 — EN
const phase1En: UrlEntry[] = [];
for (const s of SERVICES_EN) {
  for (const c of COUNTRIES_EN) {
    phase1En.push({ path: `/en/services/${s.slug}/${c.slug}`, priority: "0.7" });
    for (const city of c.cities) {
      phase1En.push({ path: `/en/services/${s.slug}/${c.slug}/${city.slug}`, priority: "0.7" });
    }
  }
}

// Phase 2 — Service × Niveau × Géo
const phase2: UrlEntry[] = [];
for (const s of SERVICES_FR) {
  const lvls = SERVICE_LEVELS_FR[s.slug];
  if (!lvls) continue;
  for (const level of lvls) {
    for (const c of COUNTRIES_FR) {
      phase2.push({ path: `/services/${s.slug}/niveau/${level}/${c.slug}`, priority: "0.6" });
      for (const city of c.cities) {
        phase2.push({ path: `/services/${s.slug}/niveau/${level}/${c.slug}/${city.slug}`, priority: "0.6" });
      }
    }
  }
}

// Phase 3 — Écoles
const phase3: UrlEntry[] = enumerateSchoolCombos().map((co) => ({
  path: co.level
    ? `/services/${co.service}/niveau/${co.level}/ecole/${co.school.slug}`
    : `/services/${co.service}/ecole/${co.school.slug}`,
  priority: "0.7",
}));

// Phase 4 — Rubriques [× ville]
const phase4: UrlEntry[] = enumerateRubricCombos().map((co) => ({
  path: co.city ? `/rubrique/${co.rubric.slug}/${co.city.slug}` : `/rubrique/${co.rubric.slug}`,
  priority: co.city ? "0.5" : "0.6",
}));

// Phase 5 — Blog programmatique (FR)
const phase5Blog: UrlEntry[] = [
  // 4 articles manuels existants
  { path: "/blog/comment-structurer-memoire-master", priority: "0.6", changefreq: "monthly" },
  { path: "/blog/normes-apa-guide-complet", priority: "0.6", changefreq: "monthly" },
  { path: "/blog/comment-reussir-soutenance-these", priority: "0.6", changefreq: "monthly" },
  { path: "/blog/eviter-plagiat-memoire", priority: "0.6", changefreq: "monthly" },
  // 50 articles programmatiques
  ...BLOG_TOPICS.map((t) => ({
    path: `/blog/${t.slug}`,
    priority: "0.6",
    changefreq: "monthly",
  })),
];

// ─── Write child sitemaps ─────────────────────────────────────────────────
const written = [
  writeUrlset("sitemap-static.xml", staticEntries),
  writeUrlset("sitemap-services-fr.xml", phase1Fr),
  writeUrlset("sitemap-services-en.xml", phase1En),
  writeUrlset("sitemap-niveau.xml", phase2),
  writeUrlset("sitemap-ecoles.xml", phase3),
  writeUrlset("sitemap-rubriques.xml", phase4),
  writeUrlset("sitemap-blog.xml", phase5Blog),
];

// ─── Sitemap index at /sitemap.xml (proven to work with Google) ───────────
// We keep the index format because Google Search Console successfully ingested
// it and discovered all 5946 URLs after ~15 min. The flat variant is also
// written to sitemap-flat.xml as a fallback.
let idx = '<?xml version="1.0" encoding="UTF-8"?>\n';
idx += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
for (const w of written) {
  idx += `  <sitemap><loc>${SITE}/${w.file}</loc><lastmod>${today}</lastmod></sitemap>\n`;
}
idx += "</sitemapindex>\n";
const indexPath = resolve(__dirname, "..", "public", "sitemap.xml");
writeFileSync(indexPath, idx, "utf8");

// Optional flat fallback
const allEntries: UrlEntry[] = [
  ...staticEntries, ...phase1Fr, ...phase1En, ...phase2, ...phase3, ...phase4, ...phase5Blog,
];
writeUrlset("sitemap-flat.xml", allEntries);

// ─── Summary ──────────────────────────────────────────────────────────────
const total = allEntries.length;
console.log("─────────────────────────────────────────────");
console.log(" Sitemap index written (proven to work with Google)");
console.log("─────────────────────────────────────────────");
console.log(`  sitemap.xml (INDEX)        ← submit this to Google`);
for (const w of written) console.log(`  ${w.file.padEnd(28)} ${String(w.count).padStart(6)} URLs`);
console.log(`  sitemap-flat.xml             ${String(total).padStart(6)} URLs  (fallback, single file)`);
console.log("─────────────────────────────────────────────");
console.log(`  TOTAL UNIQUE URLs            ${String(total).padStart(6)}`);
console.log(`  Index: ${indexPath}`);
