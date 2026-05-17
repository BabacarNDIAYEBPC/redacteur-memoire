import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, "..", "..", "redacteurmemoire", "public", "pinterest");
const SITE = "redacteurmemoire.com";

interface Pin { slug: string; category: string; title: string; bullets: string[]; bg: string; fg: string; accent: string }

const PALETTES = [
  { bg: "#0E2C4D", fg: "#ffffff", accent: "#C8A555" },
  { bg: "#F5F1E8", fg: "#0E2C4D", accent: "#C8A555" },
  { bg: "#1a3a5c", fg: "#ffffff", accent: "#FFD180" },
  { bg: "#0A66C2", fg: "#ffffff", accent: "#FFE082" },
  { bg: "#F0F4F8", fg: "#0E2C4D", accent: "#0277BD" },
];

const PINS: Omit<Pin, "bg" | "fg" | "accent">[] = [
  { slug: "01-plan-memoire", category: "Méthodologie", title: "Le plan parfait d'un mémoire de Master", bullets: ["Introduction (8%)", "Revue de littérature (30%)", "Méthodologie (15%)", "Résultats (25%)", "Discussion (15%)", "Conclusion (7%)"] },
  { slug: "02-problematique", category: "Méthodologie", title: "5 critères d'une bonne problématique", bullets: ["Question précise", "Originale (gap de littérature)", "Faisable en 6 mois", "Documentée (sources)", "Falsifiable"] },
  { slug: "03-revue-litterature", category: "Recherche", title: "Réussir sa revue de littérature", bullets: ["Cartographier le champ", "Identifier les auteurs-clés", "Lire 80–120 sources", "Construire des thèmes", "Confronter les auteurs", "Identifier le gap"] },
  { slug: "04-anti-plagiat", category: "Anti-plagiat", title: "Passer sous 5% de plagiat", bullets: ["Reformuler chaque idée", "Citer systématiquement", "Pagination obligatoire", "Vérifier avec Compilatio", "Conserver les sources"] },
  { slug: "05-normes-apa", category: "Normes", title: "Les normes APA en 1 minute", bullets: ["(Auteur, année, p. XX)", "Citation longue : indentée", "Biblio par ordre alpha.", "Italique pour les titres", "DOI obligatoire si dispo."] },
  { slug: "06-soutenance", category: "Soutenance", title: "Check-list pour réussir sa soutenance", bullets: ["20 min, 15 slides max", "1 idée par slide", "Anticiper 20 questions", "Tenue pro", "Eau, chrono, sourire"] },
  { slug: "07-tfe-infirmier", category: "TFE", title: "TFE Infirmier : la structure type", bullets: ["Situation clinique", "Question de départ", "Cadre conceptuel", "Question de recherche", "Enquête professionnels", "Analyse + perspectives"] },
  { slug: "08-vae", category: "VAE", title: "Réussir son dossier VAE", bullets: ["Choisir 4–6 activités-clés", "Décrire en méthode STAR", "Relier au référentiel", "Preuves concrètes", "Vocabulaire métier", "Relecture par un pair"] },
  { slug: "09-introduction", category: "Rédaction", title: "L'introduction parfaite en 5 blocs", bullets: ["Accroche (chiffre, citation)", "Contexte du sujet", "Justification de l'intérêt", "Problématique", "Annonce du plan"] },
  { slug: "10-conclusion", category: "Rédaction", title: "Conclusion de mémoire : 4 réflexes", bullets: ["Rappeler la problématique", "Synthétiser les résultats", "Reconnaître les limites", "Ouvrir sur des perspectives"] },
  { slug: "11-methodologie", category: "Méthodologie", title: "Qualitatif ou quantitatif ?", bullets: ["Comprendre = qualitatif", "Mesurer = quantitatif", "Les deux = mixte", "Échantillon adapté", "Justifier le choix"] },
  { slug: "12-entretien", category: "Recherche", title: "Conduire un entretien semi-directif", bullets: ["Guide en 5–8 thèmes", "45–90 min par entretien", "Enregistrer (avec accord)", "Retranscrire intégralement", "Saturation = 10–25 entretiens"] },
  { slug: "13-questionnaire", category: "Recherche", title: "Concevoir un bon questionnaire", bullets: ["10–15 min max", "Échelles de Likert", "Tester sur 5 personnes", "Cibler 100+ répondants", "Google Forms / LimeSurvey"] },
  { slug: "14-bibliographie", category: "Normes", title: "Bibliographie : 5 règles d'or", bullets: ["Zotero dès le début", "Tout ce qui est cité y est", "Tri alphabétique", "Format APA ou ISO 690", "Sources de moins de 10 ans"] },
  { slug: "15-erreurs-frequentes", category: "Conseils", title: "Top 5 erreurs qui font rater un mémoire", bullets: ["Sujet trop large", "Plagiat involontaire", "Méthodologie floue", "Plan déséquilibré", "Soutenance non préparée"] },
  { slug: "16-cadre-theorique", category: "Méthodologie", title: "Construire un cadre théorique solide", bullets: ["1 théorie principale", "1–2 théories complémentaires", "Auteurs incontournables", "Concepts opérationnels", "Justifier les choix"] },
  { slug: "17-discussion", category: "Rédaction", title: "Discussion : la partie qui fait la différence", bullets: ["Confronter à la littérature", "Expliquer les écarts", "Apports théoriques", "Implications pratiques", "Limites assumées"] },
  { slug: "18-powerpoint", category: "Soutenance", title: "PowerPoint de soutenance : la règle 7×5", bullets: ["7 mots / ligne max", "5 lignes / slide max", "1 idée par slide", "Visuels > texte", "Police 24pt+"] },
  { slug: "19-anti-stress-soutenance", category: "Soutenance", title: "Gérer le stress de la soutenance", bullets: ["Préparer 3 semaines avant", "Répéter à voix haute", "Visualiser le succès", "Respiration 4-7-8", "Bonne nuit la veille"] },
  { slug: "20-checklist-finale", category: "Conseils", title: "Check-list avant de rendre son mémoire", bullets: ["Sommaire actualisé", "Pagination cohérente", "Bibliographie complète", "Anti-plagiat < 5%", "Reliure + 2 exemplaires"] },
];

function escape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Wrap text by approximate character width at a given font size.
function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur ? cur + " " : "") + w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function svgFor(pin: Pin): string {
  const W = 1000, H = 1500;
  const isDarkBg = pin.bg.startsWith("#0") || pin.bg.startsWith("#1");
  const mutedFg = isDarkBg ? "rgba(255,255,255,0.75)" : "rgba(14,44,77,0.7)";

  const titleLines = wrapText(pin.title, 18);
  const titleStartY = 320;
  const titleLineHeight = 92;
  const titleSvg = titleLines.map((line, i) => `<text x="80" y="${titleStartY + i * titleLineHeight}" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="${pin.fg}" letter-spacing="-1">${escape(line)}</text>`).join("\n  ");

  const bulletsStartY = Math.max(titleStartY + titleLines.length * titleLineHeight + 80, 780);
  const bulletItems = pin.bullets.map((b, i) => {
    const y = bulletsStartY + i * 75;
    return `
      <circle cx="100" cy="${y - 12}" r="11" fill="${pin.accent}" />
      <text x="135" y="${y}" font-family="Georgia, serif" font-size="30" fill="${pin.fg}">${escape(b)}</text>`;
  }).join("");

  const catBadgeW = pin.category.length * 18 + 80;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${pin.bg}"/>
  <rect x="0" y="0" width="${W}" height="14" fill="${pin.accent}"/>

  <rect x="80" y="140" width="${catBadgeW}" height="56" rx="28" fill="${pin.accent}" opacity="0.95"/>
  <text x="${110}" y="${178}" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="${pin.bg}" letter-spacing="3">${escape(pin.category.toUpperCase())}</text>

  ${titleSvg}

  <rect x="80" y="${bulletsStartY - 60}" width="120" height="6" fill="${pin.accent}"/>

  ${bulletItems}

  <rect x="0" y="${H - 140}" width="${W}" height="140" fill="${pin.accent}" opacity="0.12"/>
  <text x="80" y="${H - 78}" font-family="Helvetica, Arial, sans-serif" font-size="36" font-weight="700" fill="${pin.fg}">Rédacteur Mémoire</text>
  <text x="80" y="${H - 38}" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="${mutedFg}">${escape(SITE)} · 30€/page · plagiat &lt; 5%</text>
  <circle cx="${W - 110}" cy="${H - 68}" r="52" fill="${pin.accent}"/>
  <text x="${W - 110}" y="${H - 52}" font-family="Georgia, serif" font-size="48" font-weight="700" fill="${pin.bg}" text-anchor="middle">RM</text>
</svg>`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const meta: Array<{ file: string; title: string; description: string; alt: string }> = [];
  let i = 0;
  for (const base of PINS) {
    const palette = PALETTES[i % PALETTES.length];
    const pin: Pin = { ...base, ...palette };
    const svg = svgFor(pin);
    const file = `${pin.slug}.jpg`;
    const out = path.join(OUT_DIR, file);
    await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(out);
    meta.push({
      file,
      title: `${pin.title} | Rédacteur Mémoire`,
      description: `${pin.title}. ${pin.bullets.slice(0, 3).join(" · ")}. Service de rédaction académique professionnel (30€/page, plagiat <5%). #memoire #etudiant #methodologie`,
      alt: `Infographie : ${pin.title}`,
    });
    console.log("✓", file);
    i++;
  }
  fs.writeFileSync(path.join(OUT_DIR, "pins.json"), JSON.stringify(meta, null, 2));
  console.log(`\n${PINS.length} visuels Pinterest générés dans ${OUT_DIR}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
