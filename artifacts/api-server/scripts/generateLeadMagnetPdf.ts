import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "..", "..", "redacteurmemoire", "public", "lead-magnets", "50-erreurs-memoire.pdf");
const NAVY = "#0E2C4D";
const GOLD = "#C8A555";
const GRAY = "#4b5563";

interface Mistake { num: number; title: string; body: string; cat: string }

const MISTAKES: Mistake[] = [
  { num: 1, title: "Choisir un sujet trop large", body: "Un sujet trop large empêche d'approfondir et noie le lecteur. Délimitez précisément : période, terrain, secteur, public cible.", cat: "Sujet & Cadrage" },
  { num: 2, title: "Confondre sujet et problématique", body: "Le sujet décrit un thème ; la problématique pose une question précise à laquelle votre mémoire apporte une réponse argumentée.", cat: "Sujet & Cadrage" },
  { num: 3, title: "Ne pas valider le sujet avec son directeur", body: "Un sujet validé tôt évite les réécritures massives. Soumettez 2-3 angles avant d'engager la rédaction.", cat: "Sujet & Cadrage" },
  { num: 4, title: "Choisir un sujet sans accès terrain", body: "Si vous ne pouvez pas interroger, observer ou analyser des données réelles, votre méthodologie restera théorique.", cat: "Sujet & Cadrage" },
  { num: 5, title: "Sous-estimer la revue de littérature", body: "La revue de littérature représente 30-40% du mémoire. Comptez 100+ sources lues, 40-50 citées.", cat: "Recherche documentaire" },
  { num: 6, title: "Citer uniquement Wikipédia ou Google", body: "Mobilisez Google Scholar, Cairn, Persée, JSTOR, ResearchGate. Wikipédia uniquement comme point d'entrée, jamais comme source citée.", cat: "Recherche documentaire" },
  { num: 7, title: "Ignorer les sources anglophones", body: "70% de la recherche scientifique est en anglais. Sans ces sources, votre travail paraît superficiel.", cat: "Recherche documentaire" },
  { num: 8, title: "Ne pas tenir de fichier bibliographique", body: "Utilisez Zotero dès la première lecture. Une bibliographie reconstituée à la fin = nuits blanches garanties.", cat: "Recherche documentaire" },
  { num: 9, title: "Lister les auteurs sans les confronter", body: "Une revue de littérature compare, oppose, nuance. Ne faites pas un catalogue : construisez un dialogue entre auteurs.", cat: "Recherche documentaire" },
  { num: 10, title: "Oublier le cadre théorique", body: "Le cadre théorique justifie pourquoi telle théorie éclaire votre objet. Sans lui, l'analyse devient impressionniste.", cat: "Cadre théorique" },
  { num: 11, title: "Multiplier les cadres théoriques", body: "Un mémoire de Master = 1 cadre théorique principal, 1-2 secondaires. Au-delà, on dilue.", cat: "Cadre théorique" },
  { num: 12, title: "Confondre concept et définition", body: "Un concept se construit (Bourdieu, Foucault, Crozier...) ; une définition s'extrait d'un dictionnaire. Le mémoire mobilise des concepts.", cat: "Cadre théorique" },
  { num: 13, title: "Choisir une méthodologie inadaptée", body: "Si votre question explore des vécus : qualitatif (entretiens). Si elle mesure : quantitatif (questionnaire). Le mix est possible.", cat: "Méthodologie" },
  { num: 14, title: "Sous-dimensionner l'échantillon", body: "Quantitatif : 100+ répondants minimum. Qualitatif : 10-25 entretiens. Sinon, la validité s'effondre.", cat: "Méthodologie" },
  { num: 15, title: "Ne pas tester son questionnaire", body: "Faites passer le questionnaire à 5-10 personnes avant le déploiement. Vous corrigerez 30% des questions mal formulées.", cat: "Méthodologie" },
  { num: 16, title: "Mener un entretien sans guide", body: "Le guide d'entretien semi-directif structure sans rigidifier. 5-8 thèmes, 2-3 relances par thème.", cat: "Méthodologie" },
  { num: 17, title: "Ne pas retranscrire intégralement", body: "Les entretiens retranscrits intégralement font 30-50 pages chacun. C'est la condition d'une analyse rigoureuse.", cat: "Méthodologie" },
  { num: 18, title: "Confondre résultats et discussion", body: "Résultats = ce que disent les données (factuel). Discussion = ce que ça signifie (interprétation, lien avec la littérature).", cat: "Analyse" },
  { num: 19, title: "Présenter sans visualisation", body: "Tableaux, graphiques, schémas accélèrent la compréhension. 1 visuel par 3-4 pages de résultats minimum.", cat: "Analyse" },
  { num: 20, title: "Sur-interpréter les données", body: "20% d'écart sur 50 répondants n'est pas une tendance statistique. Restez prudent dans les conclusions.", cat: "Analyse" },
  { num: 21, title: "Ne pas reconnaître les limites", body: "Toute recherche a des limites (échantillon, biais, contexte). Les avouer = montrer son honnêteté scientifique.", cat: "Analyse" },
  { num: 22, title: "Plan déséquilibré", body: "Revue de littérature : 30-35%. Méthodologie + résultats : 40-45%. Discussion + conclusion : 20-25%.", cat: "Structure & Rédaction" },
  { num: 23, title: "Introduction écrite en premier", body: "L'introduction se rédige en dernier : elle doit refléter fidèlement le contenu final, pas vos intentions de départ.", cat: "Structure & Rédaction" },
  { num: 24, title: "Phrases trop longues", body: "Au-delà de 25 mots, le lecteur décroche. Préférez les phrases courtes, factuelles.", cat: "Structure & Rédaction" },
  { num: 25, title: "Abus de jargon", body: "Définissez chaque terme technique à sa première occurrence. Le jury évalue aussi la clarté pédagogique.", cat: "Structure & Rédaction" },
  { num: 26, title: "Style trop personnel", body: "Évitez 'je pense', 'à mon avis'. Préférez : 'L'analyse révèle', 'Les données suggèrent'.", cat: "Structure & Rédaction" },
  { num: 27, title: "Titres bateau", body: "Préférez 'Le burn-out des soignants : un phénomène structurel' à 'Première partie : analyse'.", cat: "Structure & Rédaction" },
  { num: 28, title: "Transitions absentes", body: "Chaque chapitre se termine par une mini-conclusion qui annonce le suivant. C'est ce qui fait la fluidité.", cat: "Structure & Rédaction" },
  { num: 29, title: "Plagier sans le savoir", body: "Copier-coller même 3 lignes sans guillemets ni source = plagiat. Les détecteurs (Compilatio, Turnitin) repèrent tout.", cat: "Plagiat & Citations" },
  { num: 30, title: "Paraphrase superficielle", body: "Changer 2 mots ne suffit pas. Une bonne paraphrase reformule la phrase entière, garde le sens, change la syntaxe.", cat: "Plagiat & Citations" },
  { num: 31, title: "Citations sans pagination", body: "(Auteur, année, p. XX) : la page est obligatoire pour toute citation directe. Sans elle, le jury sanctionne.", cat: "Plagiat & Citations" },
  { num: 32, title: "Bibliographie incomplète", body: "Toute source citée doit figurer en bibliographie. Toute source en biblio doit avoir été citée. Vérifiez à la fin.", cat: "Plagiat & Citations" },
  { num: 33, title: "Mélanger les normes", body: "Choisissez APA ou ISO 690 et tenez-vous-y. Mélanger les deux = -2 points minimum.", cat: "Plagiat & Citations" },
  { num: 34, title: "Utiliser ChatGPT sans relire", body: "Les détecteurs IA (Turnitin AI, GPTZero) repèrent les textes générés. Réécrivez en profondeur, ne copiez jamais brut.", cat: "Plagiat & Citations" },
  { num: 35, title: "Pas de proofreading", body: "Faites lire à 2-3 personnes (un proche, un pair, votre rédacteur). 30% des fautes vous échappent.", cat: "Relecture & Finition" },
  { num: 36, title: "Mise en page bâclée", body: "Times New Roman 12 ou Garamond 12, interligne 1,5, marges 2,5cm. Page de garde, sommaire automatique, pagination.", cat: "Relecture & Finition" },
  { num: 37, title: "Tableaux et figures non numérotés", body: "Tableau 1, Figure 1, etc. Avec titre clair et source. Référencés dans le texte (cf. Figure 3).", cat: "Relecture & Finition" },
  { num: 38, title: "Sommaire non actualisé", body: "Word génère automatiquement le sommaire. Mettez-le à jour à chaque modification importante.", cat: "Relecture & Finition" },
  { num: 39, title: "Oublier les annexes", body: "Guide d'entretien, questionnaire, retranscriptions, tableaux bruts vont en annexe. Le jury les consulte.", cat: "Relecture & Finition" },
  { num: 40, title: "Rendre au dernier moment", body: "Prévoyez 7 jours d'avance pour l'impression, la reliure, la dépose. Une imprimante en panne ne pardonne pas.", cat: "Relecture & Finition" },
  { num: 41, title: "Apprendre par cœur", body: "Le jury repère immédiatement la récitation. Maîtrisez votre plan, improvisez les transitions.", cat: "Soutenance" },
  { num: 42, title: "Lire ses slides", body: "Les slides accompagnent, ne remplacent pas. Regardez le jury, vos slides en peripheral vision.", cat: "Soutenance" },
  { num: 43, title: "Slides surchargées", body: "Maximum 7 mots par ligne, 5 lignes par slide. Privilégiez schémas et chiffres-clés.", cat: "Soutenance" },
  { num: 44, title: "Dépasser le temps imparti", body: "20 min = 20 min. Le président coupe sans préavis. Entraînez-vous avec chronomètre.", cat: "Soutenance" },
  { num: 45, title: "Ne pas anticiper les questions", body: "Listez 20 questions probables (limites, méthodo, contradictions). Préparez 1 min de réponse pour chacune.", cat: "Soutenance" },
  { num: 46, title: "Répondre sans réfléchir", body: "Reformulez la question, prenez 3 secondes, puis répondez. Le silence est plus pro que l'à-peu-près.", cat: "Soutenance" },
  { num: 47, title: "Se disputer avec le jury", body: "Même s'ils ont tort, acceptez la remarque, nuancez. La soutenance évalue aussi votre posture professionnelle.", cat: "Soutenance" },
  { num: 48, title: "Oublier l'ouverture finale", body: "Terminez sur une perspective : nouvelle question, application pratique, prolongement de recherche.", cat: "Soutenance" },
  { num: 49, title: "Tenue inadaptée", body: "Tenue de cocktail professionnelle. Pas trop habillé, jamais trop casual. Pensez 'entretien d'embauche'.", cat: "Soutenance" },
  { num: 50, title: "Négliger le jour J", body: "Bonne nuit, petit-déjeuner consistant, arrivée 30 min avant, eau à portée de main. Le corps soutient la pensée.", cat: "Soutenance" },
];

async function main() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const doc = new PDFDocument({ size: "A4", margin: 60, info: { Title: "50 erreurs à éviter dans son mémoire", Author: "Rédacteur Mémoire" } });
  const stream = fs.createWriteStream(OUT);
  doc.pipe(stream);

  // Couverture
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(NAVY);
  doc.fillColor("#fff").fontSize(14).text("Rédacteur Mémoire · Guide gratuit", 60, 100, { width: doc.page.width - 120, align: "left" });
  doc.fillColor(GOLD).fontSize(46).text("50 erreurs", 60, 220, { width: doc.page.width - 120 });
  doc.fillColor("#fff").fontSize(36).text("à éviter dans son mémoire", 60, 280, { width: doc.page.width - 120 });
  doc.fillColor("#cbd5e1").fontSize(14).text("Le condensé de 4 ans d'accompagnement et 500+ étudiants suivis — par notre fondateur, auteur publié aux Éditions universitaires européennes.", 60, 420, { width: doc.page.width - 120, align: "left" });
  doc.fillColor(GOLD).fontSize(12).text("redacteurmemoire.com", 60, doc.page.height - 80);
  doc.fillColor("#fff").fontSize(11).text("WhatsApp : +33 6 61 95 64 95   ·   redaction@redacteurmemoire.com", 60, doc.page.height - 60);

  // Intro
  doc.addPage();
  doc.fillColor(NAVY).fontSize(22).text("Introduction", { underline: false });
  doc.moveDown(0.7);
  doc.fillColor(GRAY).fontSize(11).text(
    "Un mémoire raté coûte une année. Et dans 80% des cas, l'échec ne vient pas d'un manque de travail, mais d'erreurs évitables : sujet mal cadré, plagiat involontaire, soutenance impréparée. Ce guide rassemble les 50 pièges les plus fréquents rencontrés en 4 années d'accompagnement de plus de 500 étudiants — du Master au Doctorat, en France, en Belgique, en Suisse, au Canada et en Afrique francophone.\n\nChaque erreur est expliquée en quelques lignes, suivie d'un conseil opérationnel. Lisez-le en une heure, gardez-le sous la main pendant toute votre rédaction.\n\nBonne lecture — et bonne soutenance.",
    { align: "justify", lineGap: 4 }
  );

  // Erreurs
  let currentCat = "";
  for (const m of MISTAKES) {
    if (doc.y > doc.page.height - 150) doc.addPage();
    if (m.cat !== currentCat) {
      doc.moveDown(1);
      doc.fillColor(GOLD).fontSize(9).text(m.cat.toUpperCase(), { characterSpacing: 2 });
      doc.moveTo(60, doc.y + 2).lineTo(doc.page.width - 60, doc.y + 2).strokeColor(GOLD).lineWidth(0.5).stroke();
      doc.moveDown(0.8);
      currentCat = m.cat;
    }
    doc.fillColor(NAVY).fontSize(14).text(`${m.num}. ${m.title}`, { continued: false });
    doc.moveDown(0.2);
    doc.fillColor(GRAY).fontSize(10.5).text(m.body, { align: "justify", lineGap: 3 });
    doc.moveDown(0.6);
  }

  // Outro / CTA
  doc.addPage();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(NAVY);
  doc.fillColor(GOLD).fontSize(28).text("Besoin d'aide concrète ?", 60, 120, { width: doc.page.width - 120 });
  doc.fillColor("#fff").fontSize(13).text(
    "Notre équipe accompagne les étudiants de A à Z : rédaction, mise aux normes, anti-plagiat, préparation à la soutenance.",
    60, 180, { width: doc.page.width - 120, align: "left", lineGap: 5 }
  );
  doc.fillColor("#cbd5e1").fontSize(12).text("Tarif unique : 30€ / page · Devis gratuit sous 24h · Plagiat < 5% garanti", 60, 260, { width: doc.page.width - 120 });

  doc.fillColor(GOLD).fontSize(14).text("Contactez-nous :", 60, 340);
  doc.fillColor("#fff").fontSize(12).text("WhatsApp : +33 6 61 95 64 95", 60, 365);
  doc.fillColor("#fff").fontSize(12).text("Email : redaction@redacteurmemoire.com", 60, 385);
  doc.fillColor("#fff").fontSize(12).text("Site : redacteurmemoire.com", 60, 405);

  doc.fillColor("#94a3b8").fontSize(9).text("© Rédacteur Mémoire · 10 Rue Penthièvre, 75008 Paris · Tous droits réservés", 60, doc.page.height - 60, { width: doc.page.width - 120, align: "center" });

  doc.end();
  await new Promise<void>((resolve) => stream.on("finish", () => resolve()));
  console.log("✓ PDF généré :", OUT, `(${(fs.statSync(OUT).size / 1024).toFixed(1)} Ko)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
