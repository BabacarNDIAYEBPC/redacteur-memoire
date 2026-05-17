#!/usr/bin/env node
/**
 * Submit every URL in the sitemap index to IndexNow (Bing + Yandex + Naver).
 *
 * IndexNow is keyless from the publisher side: you self-host a `<key>.txt`
 * file at the site root whose body is the same key. Bing/Yandex GETs that
 * file when you call the API. No registration, no rate limit (10000 URLs
 * per batch).
 *
 * Run after a full generation pass:
 *   pnpm --filter @workspace/redacteurmemoire run seo:indexnow
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE = "https://www.redacteurmemoire.com";
const HOST = "www.redacteurmemoire.com";
const PUBLIC_DIR = resolve(__dirname, "..", "public");

// Read the IndexNow key from public/<key>.txt (the key file's basename IS the key)
function readKey(): string {
  const fs = require("node:fs") as typeof import("node:fs");
  const files = fs.readdirSync(PUBLIC_DIR);
  const keyFile = files.find((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
  if (!keyFile) {
    throw new Error("IndexNow key file not found in public/. Expected a <32-hex>.txt file.");
  }
  const key = keyFile.replace(/\.txt$/, "");
  const body = fs.readFileSync(resolve(PUBLIC_DIR, keyFile), "utf8").trim();
  if (body !== key) {
    throw new Error(`IndexNow key file content (${body}) must equal its filename (${key}).`);
  }
  return key;
}

/** Pull all <loc> entries from every child sitemap. */
function loadUrls(): string[] {
  const indexPath = resolve(PUBLIC_DIR, "sitemap.xml");
  if (!existsSync(indexPath)) {
    throw new Error("public/sitemap.xml missing. Run seo:sitemap first.");
  }
  const indexXml = readFileSync(indexPath, "utf8");
  const childFiles = Array.from(indexXml.matchAll(/<loc>([^<]+)<\/loc>/g))
    .map((m) => m[1].replace(SITE + "/", ""));

  const urls: string[] = [];
  for (const child of childFiles) {
    const p = resolve(PUBLIC_DIR, child);
    if (!existsSync(p)) continue;
    const xml = readFileSync(p, "utf8");
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urls.push(m[1]);
    }
  }
  // Dedupe
  return Array.from(new Set(urls));
}

async function submitBatch(endpoint: string, key: string, urls: string[]) {
  const body = { host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls };
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  return { status: res.status, ok: res.ok, text: res.ok ? "" : await res.text() };
}

async function main() {
  const key = readKey();
  const urls = loadUrls();
  console.log(`Loaded ${urls.length} URLs. Key: ${key.slice(0, 6)}…`);

  const endpoints = [
    "https://api.indexnow.org/IndexNow",
    "https://www.bing.com/indexnow",
    "https://yandex.com/indexnow",
  ];

  const BATCH = 10000;
  for (const endpoint of endpoints) {
    for (let i = 0; i < urls.length; i += BATCH) {
      const slice = urls.slice(i, i + BATCH);
      try {
        const r = await submitBatch(endpoint, key, slice);
        console.log(`  ${endpoint} [${i}-${i + slice.length}] → HTTP ${r.status}${r.ok ? " ✓" : ` ✗ ${r.text.slice(0, 200)}`}`);
      } catch (e: any) {
        console.error(`  ${endpoint} batch ${i} failed:`, e.message);
      }
    }
  }
  console.log("Done. Bing/Yandex will fetch and (usually) crawl within 24-48 h.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
