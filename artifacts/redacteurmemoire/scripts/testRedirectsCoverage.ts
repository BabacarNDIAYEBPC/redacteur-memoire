/**
 * Test coverage of seoRedirects against the Soft 404 export from Search Console.
 * Usage: pnpm exec tsx scripts/testRedirectsCoverage.ts
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveRedirect } from "../src/lib/seoRedirects";

const __dirname = dirname(fileURLToPath(import.meta.url));
const exportPath = resolve(
  __dirname,
  "..",
  "..",
  "..",
  "attached_assets",
  "Pasted-URL-Last-crawled-https-redacteurmemoire-com-memoire-fle_1779356286587.txt",
);

const raw = readFileSync(exportPath, "utf-8");
const urls: string[] = [];
for (const line of raw.split(/\r?\n/)) {
  const t = line.trim();
  if (t.startsWith("https://redacteurmemoire.com")) {
    const u = new URL(t);
    urls.push(u.pathname + (u.search || ""));
  }
}

console.log(`Total URLs in export: ${urls.length}`);

let redirect301 = 0;
let gone410 = 0;
let passthrough = 0;
const unhandled: string[] = [];

for (const u of urls) {
  const d = resolveRedirect(u);
  if (!d) {
    passthrough++;
    unhandled.push(u);
  } else if (d.status === 301) redirect301++;
  else if (d.status === 410) gone410++;
}

console.log(`\n=== Coverage ===`);
console.log(`301 redirects : ${redirect301} (${(100 * redirect301 / urls.length).toFixed(1)}%)`);
console.log(`410 gone      : ${gone410} (${(100 * gone410 / urls.length).toFixed(1)}%)`);
console.log(`passthrough   : ${passthrough} (${(100 * passthrough / urls.length).toFixed(1)}%)`);
console.log(`COVERED (301+410): ${redirect301 + gone410} / ${urls.length} (${(100 * (redirect301 + gone410) / urls.length).toFixed(1)}%)`);

if (unhandled.length) {
  console.log(`\n=== Unhandled URLs (sample 40) ===`);
  unhandled.slice(0, 40).forEach((u) => console.log("  " + u));
  if (unhandled.length > 40) console.log(`  ... +${unhandled.length - 40} more`);
}

// Regression: real SPA routes must PASS THROUGH (no redirect)
console.log(`\n=== Regression: SPA routes must pass through ===`);
const spaMustPass = [
  "/",
  "/memoire-dscg",
  "/services/memoire/france/paris",
  "/en/services/memoire/france/paris",
  "/en/services/memoire/france",
  "/rubrique/introduction/lyon",
  "/blog/rediger-conclusion-memoire",
  "/redaction-memoire-belgique",
];
let regressed = 0;
for (const s of spaMustPass) {
  const d = resolveRedirect(s);
  const ok = d === null;
  if (!ok) regressed++;
  console.log(`  ${ok ? "OK  " : "FAIL"}  ${s.padEnd(55)} → ${d ? `${d.status} ${d.status === 301 ? d.target : "Gone"}` : "PASS"}`);
}
if (regressed > 0) {
  console.error(`\n❌ ${regressed} regression(s) detected on SPA routes!`);
  process.exit(1);
}

// Show a few sample redirects
console.log(`\n=== Sample redirect decisions ===`);
const samples = [
  "/memoire-fle/",
  "/these-en-anglais/",
  "/memoire-ide/lidyabet.pro",
  "/tag/methodologie-tfe/",
  "/fr-ch/memoire-informatique/",
  "/2023/02/",
  "/comment-conclusion-de-memoire/",
  "/memoire-dscg",
  "/Galabet giriş",
  "/wp-content/uploads/2022/03/TFE.docx",
];
for (const s of samples) {
  const d = resolveRedirect(s);
  console.log(`  ${s.padEnd(70)} → ${d ? `${d.status} ${d.status === 301 ? d.target : "Gone"}` : "PASS"}`);
}
