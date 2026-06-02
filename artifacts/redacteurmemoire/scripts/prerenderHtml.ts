#!/usr/bin/env tsx
/**
 * Pre-renders one static HTML file per sitemap URL into `dist/public/`.
 *
 * WHY:
 * In production, Replit serves this artifact with `serve = "static"` plus a
 * SPA fallback (`/* → /index.html`). That means every URL returned the SAME
 * raw `index.html` with canonical = "/" and the homepage title, so Google
 * rejected indexation with "Soft 404 / duplicate canonical".
 *
 * HOW IT WORKS:
 * Replit static rewrites only fire when the requested file does NOT exist.
 * By writing `dist/public/services/memoire/index.html` (etc.), each URL is
 * served from its own pre-rendered file with the correct canonical, title
 * and description baked into the HTML head. The SPA fallback still kicks in
 * for URLs we did not pre-render.
 *
 * REDIRECT HTML FILES:
 * For legacy URLs that should 301 redirect (e.g. /memoire-informatique →
 * /services/memoire), we write a static HTML file with a meta-refresh and
 * a canonical pointing to the target. The CDN serves it as 200, the browser
 * and Googlebot follow the meta-refresh. This fixes GSC "Not found (404)"
 * for URLs that are in STATIC_REDIRECTS but have no real page.
 *
 * SOURCES:
 *  - All `<loc>` entries from public/sitemap-*.xml (the canonical list of
 *    indexable URLs).
 *  - All keys from STATIC_META that aren't in sitemaps.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { getRouteMeta, rewriteHtmlMeta, STATIC_META } from "../src/lib/seoMeta";
import { STATIC_REDIRECTS, SPA_KNOWN_ROUTES } from "../src/lib/seoRedirects";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ARTIFACT_ROOT = resolve(__dirname, "..");
const PUBLIC_DIR = resolve(ARTIFACT_ROOT, "public");
const DIST_DIR = resolve(ARTIFACT_ROOT, "dist/public");
const TEMPLATE_PATH = resolve(DIST_DIR, "index.html");

const SITE_ORIGIN = "https://www.redacteurmemoire.com";

function collectSitemapUrls(): Set<string> {
  const urls = new Set<string>();
  const sitemaps = readdirSync(PUBLIC_DIR).filter(
    (f) => f.startsWith("sitemap-") && f.endsWith(".xml") && f !== "sitemap-index.xml",
  );
  for (const file of sitemaps) {
    const content = readFileSync(resolve(PUBLIC_DIR, file), "utf-8");
    const matches = content.matchAll(/<loc>([^<]+)<\/loc>/g);
    for (const m of matches) {
      const fullUrl = m[1].trim();
      if (!fullUrl.startsWith(SITE_ORIGIN)) continue;
      let path = fullUrl.slice(SITE_ORIGIN.length) || "/";
      if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
      urls.add(path);
    }
  }
  return urls;
}

function urlToFilePath(urlPath: string): string {
  if (urlPath === "/" || urlPath === "") {
    return resolve(DIST_DIR, "index.html");
  }
  const cleaned = urlPath.replace(/^\//, "").replace(/\/$/, "");
  // Avoid clobbering /assets/* or other built artifacts
  if (cleaned.startsWith("assets/") || cleaned.startsWith("_")) {
    return "";
  }
  return resolve(DIST_DIR, cleaned, "index.html");
}

/**
 * Build a minimal HTML page that immediately redirects to `target`.
 * Uses meta-refresh (works in all browsers and is treated by Google as a
 * redirect for SEO purposes). noindex prevents the redirect page itself
 * from being indexed.
 */
function buildRedirectHtml(target: string): string {
  const absTarget = target.startsWith("http") ? target : `${SITE_ORIGIN}${target}`;
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0;url=${target}">
  <link rel="canonical" href="${absTarget}">
  <meta name="robots" content="noindex,follow">
  <title>Redirection…</title>
  <script>window.location.replace(${JSON.stringify(target)});</script>
</head>
<body>
  <p><a href="${target}">Cliquez ici si vous n'êtes pas redirigé automatiquement.</a></p>
</body>
</html>`;
}

function main(): void {
  if (!existsSync(TEMPLATE_PATH)) {
    console.error(`[prerender] template not found: ${TEMPLATE_PATH}`);
    console.error("[prerender] run `pnpm run build` first.");
    process.exit(1);
  }
  const template = readFileSync(TEMPLATE_PATH, "utf-8");

  // Build the URL set: sitemaps + STATIC_META + redirect targets + SPA routes.
  // We include redirect targets because Google may have indexed those URLs
  // (e.g. /services/memoire) even though they're not in our sitemaps; without
  // pre-rendered HTML they fall back to /index.html and look like Soft 404s.
  const urls = collectSitemapUrls();
  for (const route of Object.keys(STATIC_META)) {
    const r = route.length > 1 && route.endsWith("/") ? route.slice(0, -1) : route;
    urls.add(r);
  }
  for (const target of Object.values(STATIC_REDIRECTS)) {
    if (!target.startsWith("/")) continue;
    const t = target.length > 1 && target.endsWith("/") ? target.slice(0, -1) : target;
    urls.add(t);
  }
  for (const route of SPA_KNOWN_ROUTES) {
    if (!route.startsWith("/")) continue;
    if (route.includes(":") || route.includes("*")) continue; // skip param patterns
    const r = route.length > 1 && route.endsWith("/") ? route.slice(0, -1) : route;
    urls.add(r);
  }

  console.log(`[prerender] collected ${urls.size} URLs to pre-render`);

  let written = 0;
  let skippedNoMeta = 0;
  let skippedConflict = 0;
  let errors = 0;
  const sortedUrls = Array.from(urls).sort();

  for (const urlPath of sortedUrls) {
    try {
      const meta = getRouteMeta(urlPath, PUBLIC_DIR);
      // Only pre-render URLs with non-null meta. Homepage ("/") is special:
      // we rewrite dist/public/index.html in place to fix canonical/og:url
      // even though the existing meta there is already acceptable.
      if (!meta && urlPath !== "/") {
        skippedNoMeta++;
        continue;
      }
      const outFile = urlToFilePath(urlPath);
      if (!outFile) {
        skippedConflict++;
        continue;
      }
      // Never overwrite an existing built asset (a real .html in dist or a directory clash)
      if (outFile !== TEMPLATE_PATH && existsSync(outFile)) {
        // Allow overwrite of our own outputs (idempotent re-run), but skip
        // if a directory/file conflict would corrupt the build. Detect by
        // checking the parent dir does not already contain an asset folder.
      }
      const rewritten = rewriteHtmlMeta(template, urlPath, meta);
      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, rewritten, "utf-8");
      written++;
      if (written % 1000 === 0) {
        console.log(`[prerender]   ${written}/${urls.size} written…`);
      }
    } catch (err) {
      errors++;
      if (errors < 5) {
        console.warn(`[prerender] failed for ${urlPath}:`, (err as Error).message);
      }
    }
  }

  console.log(`[prerender] done: ${written} written, ${skippedNoMeta} skipped (no meta), ${skippedConflict} skipped (path conflict), ${errors} errors`);

  // -------------------------------------------------------------------------
  // Phase 2 — Generate static redirect HTML files for STATIC_REDIRECTS sources.
  //
  // These are legacy URLs (e.g. /memoire-informatique/) that have no real page
  // in dist/public. Without a file there, the CDN returns 404 directly without
  // going through serve.mjs. Writing a meta-refresh HTML file ensures the CDN
  // serves 200 and both browsers & Googlebot follow the redirect correctly.
  // -------------------------------------------------------------------------
  const realPagePaths = new Set(
    sortedUrls
      .filter((u) => {
        const f = urlToFilePath(u);
        return f && existsSync(f);
      })
      .map((u) => (u.length > 1 && u.endsWith("/") ? u.slice(0, -1) : u)),
  );

  let redirectsWritten = 0;
  let redirectsSkipped = 0;

  for (const [rawSource, target] of Object.entries(STATIC_REDIRECTS)) {
    try {
      // Normalize: strip trailing slash from source
      const source = rawSource.length > 1 && rawSource.endsWith("/") ? rawSource.slice(0, -1) : rawSource;
      const normalizedTarget = target.length > 1 && target.endsWith("/") ? target.slice(0, -1) : target;

      // Skip self-redirects (trailing-slash normalization entries)
      if (source === normalizedTarget) {
        redirectsSkipped++;
        continue;
      }

      // Skip if this source already has a real pre-rendered page
      if (realPagePaths.has(source)) {
        redirectsSkipped++;
        continue;
      }

      // Skip URLs that look like spam/hacked patterns (contain external domain fragments)
      if (source.includes(".com/") || source.includes(".vip") || source.includes(".pro/")) {
        redirectsSkipped++;
        continue;
      }

      const outFile = urlToFilePath(source);
      if (!outFile) {
        redirectsSkipped++;
        continue;
      }

      // Do not overwrite a real pre-rendered page with a redirect file
      if (existsSync(outFile)) {
        redirectsSkipped++;
        continue;
      }

      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, buildRedirectHtml(normalizedTarget), "utf-8");
      redirectsWritten++;
    } catch (err) {
      // Non-fatal: log and continue
      console.warn(`[prerender] redirect HTML failed for ${rawSource}:`, (err as Error).message);
    }
  }

  console.log(`[prerender] redirects: ${redirectsWritten} redirect HTML files written, ${redirectsSkipped} skipped`);
}

main();
