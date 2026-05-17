#!/usr/bin/env node
/**
 * Generates rich content for each (service × country [× city]) combo via OpenAI.
 * Writes JSON files to public/seo/<lang>/<service>__<country>[__<city>].json
 *
 * Requires OPENAI_API_KEY in env.
 * Resumable: skips files that already exist (use --force to regenerate).
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run seo:generate
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run seo:generate -- --lang=fr --limit=50
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run seo:generate -- --service=memoire --country=france
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run seo:generate -- --force
 */
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SERVICES_FR, SERVICES_EN, COUNTRIES_FR, COUNTRIES_EN, LEVELS_FR, SERVICE_LEVELS_FR, findService } from "../src/data/seoTaxonomy";
import { SCHOOLS_FR, SCHOOL_CATEGORY_RULES, enumerateSchoolCombos } from "../src/data/seoSchools";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = resolve(__dirname, "..", "public", "seo");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? "true"] : [a, "true"];
  })
);
const FORCE = args.force === "true";
const LIMIT = args.limit ? parseInt(args.limit, 10) : Infinity;
const ONLY_LANG = args.lang;          // "fr" | "en"
const ONLY_SERVICE = args.service;    // slug
const ONLY_COUNTRY = args.country;    // slug
const MODEL = args.model || "gpt-4o-mini";
const CONCURRENCY = parseInt(args.concurrency || "5", 10);

// Use the user's direct OpenAI API key (their credits).
const OPENAI_KEY = process.env.OPENAI_API_KEY;
const OPENAI_BASE = "https://api.openai.com/v1";
if (!OPENAI_KEY) {
  console.error("❌ OPENAI_API_KEY is not set. Add it via the Secrets pane.");
  process.exit(1);
}
console.log(`Using OpenAI endpoint: ${OPENAI_BASE}`);

function tasks() {
  const out = [];
  const matrix = [
    { lang: "fr", services: SERVICES_FR, countries: COUNTRIES_FR },
    { lang: "en", services: SERVICES_EN, countries: COUNTRIES_EN },
  ];
  for (const { lang, services, countries } of matrix) {
    if (ONLY_LANG && ONLY_LANG !== lang) continue;
    for (const s of services) {
      if (ONLY_SERVICE && ONLY_SERVICE !== s.slug) continue;
      for (const c of countries) {
        if (ONLY_COUNTRY && ONLY_COUNTRY !== c.slug) continue;
        out.push({ lang, service: s, country: c, city: null });
        for (const city of c.cities) {
          out.push({ lang, service: s, country: c, city });
        }
      }
    }
  }
  return out;
}

function filePath({ lang, service, country, city }) {
  const key = [service.slug, country.slug, city?.slug].filter(Boolean).join("__");
  return resolve(PUBLIC_DIR, lang, `${key}.json`);
}

function promptFor(t) {
  const { lang, service, country, city } = t;
  const locLabel = city ? `${city.name}, ${country.name}` : country.name;
  const fr = lang === "fr";
  const sys = fr
    ? "Tu es un expert SEO et rédacteur académique pour Rédacteur Mémoire (redacteurmemoire.com). Tu produis du contenu en français, professionnel, riche et factuel. JAMAIS mentionner de nom de personne, juste « Rédacteur Mémoire ». Cible : étudiants et doctorants."
    : "You are an SEO expert and academic writer for Rédacteur Mémoire (redacteurmemoire.com). You produce rich, professional, factual content in English. NEVER mention any person's name, only « Rédacteur Mémoire ». Target audience: students and PhD candidates.";

  const userFr = `Rédige le contenu d'une page SEO ciblant : "${service.metaNoun} ${city ? `à ${city.name}` : country.prep}".
Service : ${service.noun} (${service.metaNoun}, volume moyen ${service.averageVolume}).
Lieu : ${locLabel}.
Tarif : ${country.pricePerPage} / page.
Universités cibles : ${country.universities.join(", ")}.
Contexte académique local : ${country.academicNotes}

Renvoie un JSON strict avec ces clés :
{
  "metaTitle": "max 65 chars, optimisé SEO, mentionne le service ET le lieu",
  "metaDescription": "max 160 chars, accroche, mentionne le tarif et un CTA",
  "h1": "titre H1 percutant, 8-12 mots, mentionne service + lieu",
  "intro": ["paragraphe 1", "paragraphe 2", "paragraphe 3"]  // 3 paragraphes de 60-100 mots chacun, riches, factuels, mentionnent ${locLabel} et au moins 1 université locale
  "localContext": ["6 points", "courts", "spécifiques au lieu"],   // 6 phrases courtes (15-25 mots) sur l'accompagnement local
  "methodology": [{"title": "...", "body": "60-100 mots détaillés"}],   // 5-6 étapes méthodologiques pour ${service.noun}, adaptées au contexte ${locLabel}
  "tips": [{"title": "court", "body": "40-70 mots concrets"}],          // 5 conseils d'expert spécifiques, pas génériques
  "faqs": [{"q": "question", "a": "réponse de 40-80 mots"}]              // 6 FAQ adaptées au lieu et au service, mentionnent prix et universités
}

Contraintes impératives :
- 100% français correct, ton professionnel mais accessible
- AUCUN texte générique ; chaque page doit être unique pour ${service.metaNoun} × ${locLabel}
- Mentionne au moins 2 universités locales par paragraphe d'intro
- Anti-plagiat : Compilatio (FR/CA) ou Turnitin selon le pays
- Tarif exact : ${country.pricePerPage} par page
- Aucun nom de personne, juste « Rédacteur Mémoire »
- JSON strict, échappement correct des guillemets`;

  const userEn = `Write the content of an SEO page targeting: "${service.metaNoun} ${city ? `in ${city.name}` : country.prep}".
Service: ${service.noun} (${service.metaNoun}, typical volume ${service.averageVolume}).
Location: ${locLabel}.
Rate: ${country.pricePerPage} / page.
Target universities: ${country.universities.join(", ")}.
Local academic context: ${country.academicNotes}

Return a strict JSON with these keys:
{
  "metaTitle": "max 65 chars, SEO-optimized, mentions service AND location",
  "metaDescription": "max 160 chars, hook, mentions rate and CTA",
  "h1": "punchy H1, 8-12 words, mentions service + location",
  "intro": ["paragraph 1", "paragraph 2", "paragraph 3"]   // 3 paragraphs of 60-100 words each, rich, factual, mention ${locLabel} and at least 1 local university
  "localContext": ["6 short points specific to the location"],   // 6 short sentences (15-25 words) on local support
  "methodology": [{"title": "...", "body": "60-100 detailed words"}],   // 5-6 methodology steps for ${service.noun}, adapted to ${locLabel}
  "tips": [{"title": "short", "body": "40-70 concrete words"}],          // 5 specific expert tips, not generic
  "faqs": [{"q": "question", "a": "40-80 word answer"}]                  // 6 FAQ adapted to location and service, mention price and universities
}

Hard constraints:
- 100% correct English, professional but accessible tone
- NO generic content; each page must be unique for ${service.metaNoun} × ${locLabel}
- Mention at least 2 local universities per intro paragraph
- Plagiarism check: Turnitin (or Compilatio for FR/CA)
- Exact rate: ${country.pricePerPage} per page
- No person's name, only « Rédacteur Mémoire »
- Strict JSON, proper escaping`;

  return { system: sys, user: fr ? userFr : userEn };
}

class RateLimitError extends Error {
  retryAfterMs: number;
  constructor(retryAfterMs: number, msg: string) { super(msg); this.retryAfterMs = retryAfterMs; }
}

async function generateOne(t) {
  const { system, user } = promptFor(t);
  const res = await fetch(`${OPENAI_BASE.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      response_format: { type: "json_object" },
      temperature: 0.7,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const txt = await res.text();
    if (res.status === 429 || res.status === 503) {
      const retryAfterHeader = res.headers.get("retry-after");
      let retryMs = retryAfterHeader ? parseFloat(retryAfterHeader) * 1000 : 0;
      const reset = res.headers.get("x-ratelimit-reset-requests") || res.headers.get("x-ratelimit-reset");
      if (!retryMs && reset) {
        const m = String(reset).match(/(\d+(?:\.\d+)?)s/);
        if (m) retryMs = parseFloat(m[1]) * 1000;
      }
      if (!retryMs) retryMs = 15000;
      throw new RateLimitError(retryMs, `HTTP ${res.status} (rate-limit, retry in ${Math.round(retryMs / 1000)}s)`);
    }
    throw new Error(`OpenAI HTTP ${res.status}: ${txt.slice(0, 300)}`);
  }
  const json = await res.json();
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty content");
  const parsed = JSON.parse(content);
  return parsed;
}

async function withRetry(fn, retries = 8) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try { return await fn(); }
    catch (e: any) {
      lastErr = e;
      let waitMs: number;
      if (e instanceof RateLimitError) {
        // Use server-suggested delay, plus small jitter + escalating cushion.
        waitMs = e.retryAfterMs + 500 + i * 2000 + Math.random() * 1000;
      } else {
        waitMs = Math.min(30000, 2000 * Math.pow(2, i)) + Math.random() * 500;
      }
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
  throw lastErr;
}

async function runPool(items, worker, concurrency) {
  let i = 0; let done = 0; const total = items.length;
  const errors = [];
  const startedAt = Date.now();
  async function next() {
    while (true) {
      const idx = i++;
      if (idx >= total) return;
      const t = items[idx];
      try {
        await worker(t);
        done++;
        if (done % 10 === 0 || done === total) {
          const elapsed = (Date.now() - startedAt) / 1000;
          const rate = done / elapsed;
          const eta = Math.round((total - done) / rate);
          console.log(`  ${done}/${total} done (${rate.toFixed(1)}/s, ETA ${eta}s)`);
        }
      } catch (e) {
        errors.push({ t, error: String(e) });
        console.error(`  ❌ ${t.lang} ${t.service.slug}/${t.country.slug}${t.city ? `/${t.city.slug}` : ""}: ${String(e).slice(0, 200)}`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return errors;
}

const all = tasks();
const todo = [];
for (const t of all) {
  const p = filePath(t);
  if (!FORCE && existsSync(p)) continue;
  todo.push(t);
  if (todo.length >= LIMIT) break;
}

console.log(`Total combos in matrix: ${all.length}`);
console.log(`To generate this run:   ${todo.length}`);
console.log(`Model: ${MODEL}, concurrency: ${CONCURRENCY}, force: ${FORCE}`);
if (todo.length === 0) {
  console.log("Nothing to do. Use --force to regenerate.");
  process.exit(0);
}

const errors = await runPool(todo, async (t) => {
  const content = await withRetry(() => generateOne(t));
  const p = filePath(t);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, JSON.stringify(content, null, 2), "utf8");
}, CONCURRENCY);

console.log(`\n✅ Done. Errors: ${errors.length}`);
if (errors.length > 0) {
  const errLog = resolve(__dirname, "..", "seo-errors.log");
  writeFileSync(errLog, errors.map((e) => `${e.t.lang} ${e.t.service.slug}/${e.t.country.slug}${e.t.city ? `/${e.t.city.slug}` : ""}\n  ${e.error}\n`).join("\n"));
  console.log(`Error details: ${errLog}`);
}
