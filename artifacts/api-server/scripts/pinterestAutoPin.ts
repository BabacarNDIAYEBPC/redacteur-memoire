/**
 * Pinterest auto-pin script.
 *
 * Prérequis (à faire une fois) :
 *   1. Aller sur https://developers.pinterest.com/apps/  et cliquer "Create app".
 *   2. Activer "Sandbox / Trial access" (immédiat) — pas besoin de validation App Review pour pinner sur ses propres boards.
 *   3. Dans l'app, onglet "Configuration" → cocher les scopes : boards:read, pins:read, pins:write.
 *   4. Onglet "Trial access" → générer un access token. Le copier.
 *   5. Définir les variables d'environnement :
 *        PINTEREST_ACCESS_TOKEN=...   (le token ci-dessus)
 *        PINTEREST_BOARD_ID=...       (récupéré via l'API ou l'URL : pinterest.com/<user>/<board>)
 *
 * Usage :
 *   tsx artifacts/api-server/scripts/pinterestAutoPin.ts            # pin tout pins.json
 *   tsx artifacts/api-server/scripts/pinterestAutoPin.ts --slug=01  # un seul pin
 *   tsx artifacts/api-server/scripts/pinterestAutoPin.ts --list-boards
 *
 * Le script :
 *   - Lit public/pinterest/pins.json
 *   - Upload chaque image vers Pinterest avec titre + description optimisés SEO
 *   - Lien retour vers redacteurmemoire.com pour générer du trafic
 *   - Respecte un délai de 30s entre chaque pin (pour ne pas se faire rate-limit)
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const API = "https://api.pinterest.com/v5";
const TOKEN = process.env.PINTEREST_ACCESS_TOKEN;
const BOARD_ID = process.env.PINTEREST_BOARD_ID;
const SITE = "https://www.redacteurmemoire.com";
const PINTEREST_DIR = path.resolve(__dirname, "..", "..", "redacteurmemoire", "public", "pinterest");
const PUBLIC_URL_BASE = `${SITE}/pinterest`; // les images doivent être publiques pour Pinterest

interface PinMeta { file: string; title: string; description: string; alt: string }

async function listBoards() {
  if (!TOKEN) throw new Error("PINTEREST_ACCESS_TOKEN manquant");
  const r = await fetch(`${API}/boards?page_size=50`, { headers: { Authorization: `Bearer ${TOKEN}` } });
  const data = await r.json();
  if (!r.ok) { console.error(data); throw new Error("Erreur API"); }
  console.log("\nBoards disponibles :\n");
  for (const b of data.items ?? []) {
    console.log(`  ${b.id}  →  ${b.name}`);
  }
  console.log("\nCopiez l'ID du board cible dans PINTEREST_BOARD_ID.\n");
}

async function createPin(meta: PinMeta) {
  if (!TOKEN || !BOARD_ID) throw new Error("PINTEREST_ACCESS_TOKEN ou PINTEREST_BOARD_ID manquant");
  const imageUrl = `${PUBLIC_URL_BASE}/${meta.file}`;
  const targetSlug = meta.file.replace(/^[0-9]+-/, "").replace(/\.jpg$/, "");
  const body = {
    board_id: BOARD_ID,
    title: meta.title.slice(0, 100),
    description: meta.description.slice(0, 500),
    alt_text: meta.alt.slice(0, 500),
    link: `${SITE}/glossaire?utm_source=pinterest&utm_medium=organic&utm_campaign=${targetSlug}`,
    media_source: { source_type: "image_url", url: imageUrl },
  };
  const r = await fetch(`${API}/pins`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!r.ok) {
    console.error(`✗ ${meta.file}:`, data);
    return false;
  }
  console.log(`✓ ${meta.file} → pin ${data.id}`);
  return true;
}

async function main() {
  if (!TOKEN) {
    console.error("\n❌ PINTEREST_ACCESS_TOKEN manquant.\nSuivez les étapes en haut de ce fichier pour le créer.\n");
    process.exit(1);
  }
  const args = process.argv.slice(2);
  if (args.includes("--list-boards")) return listBoards();
  if (!BOARD_ID) {
    console.error("\n❌ PINTEREST_BOARD_ID manquant.\nLancez d'abord : tsx pinterestAutoPin.ts --list-boards\n");
    process.exit(1);
  }
  const slugFilter = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const pinsJson = path.join(PINTEREST_DIR, "pins.json");
  if (!fs.existsSync(pinsJson)) {
    console.error(`pins.json introuvable. Lancez d'abord : tsx generatePinterestImages.ts`);
    process.exit(1);
  }
  let pins: PinMeta[] = JSON.parse(fs.readFileSync(pinsJson, "utf-8"));
  if (slugFilter) pins = pins.filter((p) => p.file.includes(slugFilter));
  console.log(`\nPinning ${pins.length} image(s) vers le board ${BOARD_ID}...\n`);
  let success = 0;
  for (const p of pins) {
    const ok = await createPin(p);
    if (ok) success++;
    if (pins.length > 1) await new Promise((r) => setTimeout(r, 30_000)); // 30s entre chaque
  }
  console.log(`\n✅ ${success} / ${pins.length} pins créés.\n`);
}

main().catch((e) => { console.error(e); process.exit(1); });
