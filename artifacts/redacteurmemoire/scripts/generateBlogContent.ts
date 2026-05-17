#!/usr/bin/env node
/**
 * Génère 50 articles de blog longs (1500-2000 mots) via OpenAI.
 * Écrit un JSON par sujet dans public/blog/<slug>.json
 *
 * Idempotent : skip si le fichier existe (sauf --force).
 *
 * Usage :
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run blog:generate
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run blog:generate -- --force
 *   OPENAI_API_KEY=sk-... pnpm --filter @workspace/redacteurmemoire run blog:generate -- --concurrency=4
 */
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_TOPICS, type BlogTopic } from "../src/data/blogTopics";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "..", "public", "blog");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? "true"] : [a, "true"];
  }),
);
const FORCE = args.force === "true";
const LIMIT = args.limit ? parseInt(args.limit, 10) : Infinity;
const MODEL = args.model || "gpt-4o-mini";
const CONCURRENCY = parseInt(args.concurrency || "4", 10);
const ONLY_SLUG = args.slug;

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) {
  console.error("❌ OPENAI_API_KEY missing");
  process.exit(1);
}
const OPENAI_BASE = "https://api.openai.com/v1";

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

function promptFor(t: BlogTopic) {
  const system = `Tu es un rédacteur académique senior pour Rédacteur Mémoire (redacteurmemoire.com). Tu écris en français impeccable, sur un ton professionnel mais accessible, à destination d'étudiants francophones (France, Belgique, Suisse, Québec, Luxembourg, Afrique francophone). Tu ne mentionnes JAMAIS de nom de personne — uniquement « Rédacteur Mémoire ». Tu cites des auteurs académiques réels et reconnus quand pertinent. Tu connais le tarif unique : 30 € la page.`;

  const user = `Rédige un article de blog complet et SEO sur le sujet : "${t.title}".
Catégorie : ${t.category}.
Mots-clés à intégrer naturellement : ${t.keywords.join(", ")}.

Renvoie un JSON strict avec ces clés :
{
  "metaTitle": "max 65 chars, optimisé Google, inclut le mot-clé principal",
  "metaDescription": "max 160 chars, accrocheur, donne envie de cliquer",
  "excerpt": "résumé de 30-40 mots, ton chaleureux, pour la carte du blog",
  "readTime": "ex: 8 min de lecture",
  "intro": "paragraphe d'introduction de 120-180 mots, riche, contextualise le sujet",
  "sections": [
    {
      "h2": "titre H2 (8-12 mots, optimisé SEO)",
      "paragraphs": ["paragraphe 1 (80-150 mots)", "paragraphe 2 (80-150 mots)"],
      "bullets": ["puce 1 (15-25 mots)", "puce 2", "..."]
    }
  ],
  "conclusion": "paragraphe de conclusion de 100-150 mots, invite à contacter Rédacteur Mémoire (30€/page, WhatsApp)",
  "faqs": [{"q": "question fréquente", "a": "réponse de 50-100 mots"}]
}

Contraintes impératives :
- 6 à 8 sections (H2) au total, chaque section avec 2-3 paragraphes
- 4 sections au minimum doivent inclure des bullets (3-6 puces chacune)
- Volume total visé : 1500 à 2000 mots
- 5 FAQ pertinentes en fin d'article
- Cite au moins 2 auteurs/références académiques réels (ex: Bourdieu, Bardin, Quivy & Campenhoudt, Beaud & Weber, APA, Compilatio, etc.) — pas d'invention
- Ton : pédagogique, concret, exemples si pertinent
- Mentionne Compilatio (FR/CH/BE) ou Turnitin (CA/international) si l'article parle d'anti-plagiat
- JAMAIS de nom de personne (auteur, fondateur, rédacteur) — uniquement « Rédacteur Mémoire »
- Tarif si mentionné : 30 € / page
- Renvoie un JSON STRICT (guillemets échappés, pas de commentaires)`;

  return { system, user };
}

class RateLimitError extends Error {
  retryAfterMs: number;
  constructor(ms: number, msg: string) { super(msg); this.retryAfterMs = ms; }
}

async function generateOne(t: BlogTopic) {
  const { system, user } = promptFor(t);
  const res = await fetch(`${OPENAI_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      response_format: { type: "json_object" },
      temperature: 0.75,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const txt = await res.text();
    if (res.status === 429 || res.status === 503) {
      const retryAfter = res.headers.get("retry-after");
      const ms = retryAfter ? parseFloat(retryAfter) * 1000 : 15000;
      throw new RateLimitError(ms, `HTTP ${res.status}`);
    }
    throw new Error(`OpenAI HTTP ${res.status}: ${txt.slice(0, 300)}`);
  }
  const json = await res.json();
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty content");
  return JSON.parse(content);
}

async function withRetry<T>(fn: () => Promise<T>, retries = 6): Promise<T> {
  let lastErr: any;
  for (let i = 0; i < retries; i++) {
    try { return await fn(); }
    catch (e: any) {
      lastErr = e;
      const waitMs = e instanceof RateLimitError
        ? e.retryAfterMs + 500 + i * 1500
        : Math.min(20000, 2000 * Math.pow(2, i));
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
  throw lastErr;
}

async function runPool<T>(items: T[], worker: (t: T) => Promise<void>, conc: number) {
  let i = 0; let done = 0; const total = items.length;
  const startedAt = Date.now();
  const errors: any[] = [];
  async function next() {
    while (true) {
      const idx = i++;
      if (idx >= total) return;
      try { await worker(items[idx]); done++; }
      catch (e) { errors.push({ item: items[idx], error: String(e) }); }
      if (done % 2 === 0 || done === total) {
        const elapsed = (Date.now() - startedAt) / 1000;
        const rate = done / Math.max(elapsed, 1);
        const eta = Math.round((total - done) / Math.max(rate, 0.01));
        console.log(`  ${done}/${total} done (${rate.toFixed(2)}/s, ETA ${eta}s)`);
      }
    }
  }
  await Promise.all(Array.from({ length: conc }, () => next()));
  return errors;
}

async function main() {
  let topics = BLOG_TOPICS;
  if (ONLY_SLUG) topics = topics.filter((t) => t.slug === ONLY_SLUG);
  const planned = topics.slice(0, LIMIT);
  const todo = planned.filter((t) => FORCE || !existsSync(resolve(OUT_DIR, `${t.slug}.json`)));
  console.log(`Planned: ${planned.length} | To generate: ${todo.length} | Skip existing: ${planned.length - todo.length}`);
  if (todo.length === 0) { console.log("✅ Nothing to do."); return; }

  const errors = await runPool(todo, async (t) => {
    const data = await withRetry(() => generateOne(t));
    const merged = { ...t, ...data };
    writeFileSync(resolve(OUT_DIR, `${t.slug}.json`), JSON.stringify(merged, null, 2), "utf8");
  }, CONCURRENCY);

  console.log("─────────────────────────────────");
  console.log(`✅ Generated ${todo.length - errors.length}/${todo.length} articles`);
  if (errors.length > 0) {
    console.log(`❌ ${errors.length} errors:`);
    for (const e of errors.slice(0, 5)) console.log(`  - ${(e.item as BlogTopic).slug}: ${e.error.slice(0, 150)}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
