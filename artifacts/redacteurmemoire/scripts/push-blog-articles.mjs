#!/usr/bin/env node
/**
 * Pousse les articles markdown de /seo-articles/ vers le blog du site :
 *   1. Convertit chaque .md (frontmatter + body) → JSON conforme au schéma BlogArticleDynamic
 *   2. Écrit le JSON dans /public/blog/<slug>.json
 *   3. Copie les images de couverture vers /public/blog/images/
 *   4. Met à jour /src/data/blogTopics.ts (ajoute les entrées manquantes)
 *   5. Met à jour /public/sitemap-blog.xml (ajoute les URLs manquantes)
 *
 * Usage : node scripts/push-blog-articles.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../../..");
const ARTIFACT_ROOT = path.resolve(__dirname, "..");
const SOURCE_DIR = path.join(REPO_ROOT, "seo-articles");
const SOURCE_IMG_DIR = path.join(SOURCE_DIR, "images");
const BLOG_JSON_DIR = path.join(ARTIFACT_ROOT, "public/blog");
const BLOG_IMG_DIR = path.join(ARTIFACT_ROOT, "public/blog/images");
const BLOG_TOPICS_FILE = path.join(ARTIFACT_ROOT, "src/data/blogTopics.ts");
const SITEMAP_FILE = path.join(ARTIFACT_ROOT, "public/sitemap-blog.xml");
const SITE_URL = "https://www.redacteurmemoire.com";

// ─── 1. Parse frontmatter YAML (simple, gère nos clés connues) ───
function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("No frontmatter found");
  const yaml = m[1];
  const body = m[2];
  const fm = {};
  let currentListKey = null;
  for (const line of yaml.split("\n")) {
    if (!line.trim()) continue;
    if (currentListKey && line.startsWith("  - ")) {
      fm[currentListKey].push(line.slice(4).trim());
      continue;
    }
    currentListKey = null;
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    if (val === "") {
      fm[key] = [];
      currentListKey = key;
    } else if (val.startsWith("[") && val.endsWith("]")) {
      fm[key] = val.slice(1, -1).split(",").map((s) => s.trim());
    } else {
      fm[key] = val.replace(/^["']|["']$/g, "");
    }
  }
  return { frontmatter: fm, body };
}

// ─── 2. Convertit le body markdown en structure { intro, sections, conclusion } ───
function parseBody(body) {
  // Nettoie : retire image cover + caption + ligne "Temps de lecture"
  const lines = body.split("\n");
  const cleaned = [];
  let skippedH1 = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!skippedH1 && l.startsWith("# ")) {
      skippedH1 = true;
      // skip next 3 lines : blank, ![cover], *caption*, blank, *temps de lecture*
      let j = i + 1;
      while (j < lines.length && (lines[j].trim() === "" || lines[j].startsWith("![") || lines[j].startsWith("*"))) j++;
      i = j - 1;
      continue;
    }
    cleaned.push(l);
  }

  // Split par H2
  const blocks = [];
  let current = { title: null, content: [] };
  for (const l of cleaned) {
    if (l.startsWith("## ")) {
      if (current.title || current.content.length) blocks.push(current);
      current = { title: l.slice(3).trim(), content: [] };
    } else {
      current.content.push(l);
    }
  }
  if (current.title || current.content.length) blocks.push(current);

  // 1er bloc sans titre = intro
  let intro = "";
  let firstBlockIndex = 0;
  if (!blocks[0].title) {
    intro = blocks[0].content
      .join("\n")
      .split(/\n\n+/)
      .filter((p) => p.trim() && !p.startsWith("![") && !p.startsWith("*Temps de lecture"))
      .map((p) => stripMd(p.replace(/\n/g, " ").trim()))
      .join(" ")
      .trim();
    firstBlockIndex = 1;
  }
  // limite intro à ~600 chars (premier paragraphe ou deux)
  if (intro.length > 800) {
    intro = intro.slice(0, intro.lastIndexOf(".", 800) + 1);
  }

  // Dernier bloc avec titre "Conclusion" → champ conclusion
  let conclusion = "";
  let lastBlockIndex = blocks.length;
  const last = blocks[blocks.length - 1];
  if (last && last.title && /^conclusion/i.test(last.title)) {
    conclusion = last.content
      .join("\n")
      .split(/\n\n+/)
      .filter((p) => p.trim() && !p.startsWith("---") && !p.startsWith("*À propos"))
      .map((p) => stripMd(p.replace(/\n/g, " ").trim()))
      .join(" ")
      .trim();
    lastBlockIndex = blocks.length - 1;
  }

  // Sections restantes
  const sections = [];
  for (let i = firstBlockIndex; i < lastBlockIndex; i++) {
    const b = blocks[i];
    if (!b.title) continue;
    const { paragraphs, bullets } = parseSection(b.content);
    const section = { h2: b.title };
    if (paragraphs.length) section.paragraphs = paragraphs;
    if (bullets.length) section.bullets = bullets;
    sections.push(section);
  }

  return { intro, sections, conclusion };
}

function parseSection(contentLines) {
  const paragraphs = [];
  const bullets = [];
  let buffer = [];
  let inTable = false;
  const flushBuffer = () => {
    if (buffer.length) {
      const text = stripMd(buffer.join(" ").trim());
      if (text) paragraphs.push(text);
      buffer = [];
    }
  };
  for (const raw of contentLines) {
    const l = raw.trimEnd();
    if (l.startsWith("![") || l.startsWith("---") || l.startsWith("*À propos")) continue;
    if (l.startsWith("|")) {
      // tableau markdown → ignore (trop complexe pour la structure JSON)
      inTable = true;
      continue;
    }
    if (inTable && !l.startsWith("|")) inTable = false;
    if (l.startsWith("### ")) {
      flushBuffer();
      paragraphs.push(`**${stripMd(l.slice(4))}** —`);
      continue;
    }
    if (l.startsWith("- ") || l.startsWith("* ")) {
      flushBuffer();
      bullets.push(stripMd(l.slice(2).trim()));
      continue;
    }
    if (/^\d+\.\s/.test(l)) {
      flushBuffer();
      bullets.push(stripMd(l.replace(/^\d+\.\s/, "").trim()));
      continue;
    }
    if (l.trim() === "") {
      flushBuffer();
      continue;
    }
    if (l.startsWith("> ")) {
      flushBuffer();
      paragraphs.push(stripMd(l.slice(2).trim()));
      continue;
    }
    buffer.push(l);
  }
  flushBuffer();
  // Fusionne "**Title** —" avec le paragraphe SUIVANT uniquement si ce paragraphe
  // est un vrai texte (pas un autre H3 fusionné, pas vide).
  const merged = [];
  for (let i = 0; i < paragraphs.length; i++) {
    const cur = paragraphs[i];
    const next = paragraphs[i + 1];
    const isH3 = cur.endsWith("—");
    const nextIsH3 = next && next.endsWith("—");
    if (isH3 && next && !nextIsH3) {
      merged.push(cur + " " + next);
      i++;
    } else if (isH3) {
      // H3 orphelin (suivi d'un tableau ignoré ou d'un autre H3) → on garde juste le titre, sans tiret
      merged.push(cur.replace(/\s*—$/, ""));
    } else {
      merged.push(cur);
    }
  }
  return { paragraphs: merged, bullets };
}

function stripMd(s) {
  return s
    // On PRÉSERVE les liens markdown [texte](url) (rendus par BlogArticleDynamic,
    // maillage interne SEO) ET le gras **texte** ; on retire seulement l'italique
    // simple *texte* et le code inline `texte`.
    .replace(/`([^`]+)`/g, "$1") // code inline
    .replace(/(\*\*[^*]+\*\*)|\*([^*]+)\*/g, (_m, bold, ital) => bold ?? ital) // garde **gras**, retire *italique*
    .replace(/\s+/g, " ")
    .trim();
}

function formatFrenchDate(iso) {
  const months = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

function categoryFromKeywords(kws) {
  const s = kws.join(" ").toLowerCase();
  if (s.includes("soutenance") || s.includes("oral") || s.includes("jury")) return "Soutenance";
  if (s.includes("tfe") || s.includes("vae")) return "Méthodologie";
  if (s.includes("différence") || s.includes("vs")) return "Méthodologie";
  return "Méthodologie";
}

// ─── 3. Pipeline principal ───
function pushArticles() {
  const FORCE = process.argv.includes("--force");
  fs.mkdirSync(BLOG_JSON_DIR, { recursive: true });
  fs.mkdirSync(BLOG_IMG_DIR, { recursive: true });

  const mdFiles = fs.readdirSync(SOURCE_DIR).filter((f) => f.endsWith(".md"));
  const generated = [];

  for (const file of mdFiles) {
    const raw = fs.readFileSync(path.join(SOURCE_DIR, file), "utf8");
    const { frontmatter, body } = parseFrontmatter(raw);
    const slug = frontmatter.slug;
    if (!slug) {
      console.warn(`⚠️  ${file} : pas de slug → ignoré`);
      continue;
    }

    const jsonPath = path.join(BLOG_JSON_DIR, `${slug}.json`);
    if (fs.existsSync(jsonPath) && !FORCE) {
      console.log(`↻  ${slug}.json existe déjà (utilisez --force pour régénérer)`);
      // On garde tout de même l'entrée pour vérifier blogTopics / sitemap
      const existing = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
      generated.push({ slug, title: existing.title, json: existing, publishDateISO: existing.publishDateISO });
      continue;
    }

    const { intro, sections, conclusion } = parseBody(body);

    // Copie l'image de couverture
    const coverSrc = frontmatter.cover_image?.replace(/^\.\//, "");
    const coverFilename = `${slug}-cover.png`;
    let imageUrl = `/blog/images/${coverFilename}`;
    let imageAlt = frontmatter.title || slug;
    if (coverSrc) {
      const srcPath = path.join(SOURCE_DIR, coverSrc);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, path.join(BLOG_IMG_DIR, coverFilename));
      } else {
        console.warn(`⚠️  Image introuvable : ${srcPath}`);
      }
    }

    const publishDateISO = frontmatter.date || new Date().toISOString().slice(0, 10);
    const json = {
      slug,
      title: frontmatter.title,
      category: categoryFromKeywords(frontmatter.keywords || []),
      keywords: frontmatter.keywords || [],
      imageUrl,
      imageAlt,
      publishDate: formatFrenchDate(publishDateISO),
      publishDateISO,
      metaTitle: frontmatter.title.length > 60 ? frontmatter.title.slice(0, 57) + "…" : frontmatter.title,
      metaDescription: frontmatter.description || "",
      excerpt: frontmatter.description || intro.slice(0, 200),
      readTime: `${frontmatter.reading_time || 12} min de lecture`,
      intro,
      sections,
      conclusion,
      faqs: [],
    };

    fs.writeFileSync(jsonPath, JSON.stringify(json, null, 2), "utf8");
    generated.push({ slug, title: frontmatter.title, json, publishDateISO });
    console.log(`✅ ${slug}.json (${sections.length} sections, ${conclusion ? "+conclusion" : "-"})`);
  }

  // ─── 4. Update blogTopics.ts (ajoute les manquants) ───
  let topics = fs.readFileSync(BLOG_TOPICS_FILE, "utf8");
  const TOPICS_ANCHOR = /\n\];\n\nexport const BLOG_CATEGORIES/;
  for (const g of generated) {
    if (topics.includes(`slug: "${g.slug}"`)) {
      console.log(`↻  blogTopics.ts : ${g.slug} déjà présent`);
      continue;
    }
    const entry = `\n  { slug: "${g.slug}", title: "${escape(g.title)}", category: "${g.json.category}", keywords: ${JSON.stringify(g.json.keywords)}, imageUrl: "${SITE_URL}${g.json.imageUrl}", imageAlt: "${escape(g.json.imageAlt)}", publishDate: "${g.json.publishDate}", publishDateISO: "${g.publishDateISO}" },`;
    const before = topics;
    topics = topics.replace(TOPICS_ANCHOR, `${entry}\n];\n\nexport const BLOG_CATEGORIES`);
    if (topics === before) {
      throw new Error(`Échec injection blogTopics.ts pour ${g.slug} : pattern d'ancrage introuvable`);
    }
    console.log(`➕ blogTopics.ts : ${g.slug}`);
  }
  fs.writeFileSync(BLOG_TOPICS_FILE, topics, "utf8");

  // ─── 5. Update sitemap-blog.xml ───
  let sitemap = fs.readFileSync(SITEMAP_FILE, "utf8");
  for (const g of generated) {
    const loc = `${SITE_URL}/blog/${g.slug}`;
    if (sitemap.includes(loc)) {
      console.log(`↻  sitemap : ${g.slug} déjà présent`);
      continue;
    }
    const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${g.publishDateISO}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    const before = sitemap;
    sitemap = sitemap.replace(/(<\/urlset>)/, `${entry}$1`);
    if (sitemap === before) {
      throw new Error(`Échec injection sitemap-blog.xml pour ${g.slug} : balise </urlset> introuvable`);
    }
    console.log(`➕ sitemap : ${g.slug}`);
  }
  fs.writeFileSync(SITEMAP_FILE, sitemap, "utf8");

  console.log(`\n🎉 ${generated.length} article(s) poussé(s) dans le blog.`);
  console.log(`Republiez le site pour les voir en ligne :`);
  for (const g of generated) console.log(`   ${SITE_URL}/blog/${g.slug}`);
}

function escape(s) {
  return s.replace(/"/g, '\\"');
}

pushArticles();
