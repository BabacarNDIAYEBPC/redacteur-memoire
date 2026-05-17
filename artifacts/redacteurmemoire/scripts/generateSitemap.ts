#!/usr/bin/env node
/**
 * Generates public/sitemap.xml enumerating the full SEO matrix.
 * Run: pnpm --filter @workspace/redacteurmemoire run seo:sitemap
 */
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SERVICES_FR, SERVICES_EN, COUNTRIES_FR, COUNTRIES_EN,
  SERVICE_FR_TO_EN, COUNTRY_FR_TO_EN, findCountry,
} from "../src/data/seoTaxonomy";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE = "https://www.redacteurmemoire.com";
const STATIC_ROUTES = [
  "/", "/services", "/tarifs", "/a-propos", "/blog", "/contact", "/faq",
  "/memoire-dscg", "/memoire-dec", "/memoire-finance", "/memoire-marketing",
  "/memoire-psychologie", "/memoire-management", "/memoire-educateur-specialise",
  "/memoire-rh", "/tfe-infirmier", "/memoire-communication", "/rapport-de-stage",
  "/article-scientifique", "/vae", "/powerpoint-soutenance", "/pitch-soutenance",
  "/coaching-soutenance", "/mentions-legales", "/cgv", "/politique-de-confidentialite",
];

const today = new Date().toISOString().split("T")[0];

function enumerateMatrix(services, countries) {
  const urls = [];
  for (const s of services) {
    for (const c of countries) {
      // country-level
      urls.push({ s: s.slug, c: c.slug, city: null });
      // city-level
      for (const city of c.cities) {
        urls.push({ s: s.slug, c: c.slug, city: city.slug });
      }
    }
  }
  return urls;
}

function urlFor(lang, s, c, city) {
  const prefix = lang === "en" ? "/en" : "";
  return city ? `${prefix}/services/${s}/${c}/${city}` : `${prefix}/services/${s}/${c}`;
}

function altPair(lang: "fr" | "en", s: string, c: string, city: string | null) {
  if (lang !== "fr") return null;
  const es = SERVICE_FR_TO_EN[s];
  const ec = COUNTRY_FR_TO_EN[c];
  if (!es || !ec) return null;
  if (city) {
    // Only carry city if it exists in the EN country
    const enCountry = findCountry("en", ec);
    if (!enCountry?.cities.some((x) => x.slug === city)) return null;
  }
  return { lang: "en" as const, s: es, c: ec };
}

const frUrls = enumerateMatrix(SERVICES_FR, COUNTRIES_FR);
const enUrls = enumerateMatrix(SERVICES_EN, COUNTRIES_EN);

console.log(`FR matrix URLs: ${frUrls.length}`);
console.log(`EN matrix URLs: ${enUrls.length}`);
console.log(`Static routes:  ${STATIC_ROUTES.length}`);
console.log(`TOTAL:          ${frUrls.length + enUrls.length + STATIC_ROUTES.length}`);

function xmlEscape(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

for (const path of STATIC_ROUTES) {
  xml += `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
}

for (const { s, c, city } of frUrls) {
  const path = urlFor("fr", s, c, city);
  const alt = altPair("fr", s, c, city);
  const altPath = alt ? urlFor("en", alt.s, alt.c, city) : null;
  xml += `  <url>\n    <loc>${SITE}${xmlEscape(path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n`;
  if (altPath) {
    xml += `    <xhtml:link rel="alternate" hreflang="fr" href="${SITE}${xmlEscape(path)}"/>\n`;
    xml += `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${xmlEscape(altPath)}"/>\n`;
    xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${xmlEscape(path)}"/>\n`;
  }
  xml += `  </url>\n`;
}

for (const { s, c, city } of enUrls) {
  const path = urlFor("en", s, c, city);
  xml += `  <url><loc>${SITE}${xmlEscape(path)}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n`;
}

xml += "</urlset>\n";

const outPath = resolve(__dirname, "..", "public", "sitemap.xml");
writeFileSync(outPath, xml, "utf8");
console.log(`✅ Sitemap written: ${outPath}`);
