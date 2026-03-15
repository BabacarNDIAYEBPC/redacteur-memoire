import PDFDocument from "pdfkit";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const IMAGES_DIR = path.join(
  __dirname,
  "../../../redacteurmemoire/public/images"
);

const COLORS = {
  navy: "#0f2862",
  gold: "#c8a951",
  lightGray: "#f5f6f8",
  darkGray: "#374151",
  midGray: "#6b7280",
  border: "#e2e6ea",
  white: "#ffffff",
  green: "#16a34a",
};

function drawStamp(doc: PDFKit.PDFDocument, x: number, y: number, r = 42) {
  doc.save();
  doc
    .circle(x, y, r)
    .lineWidth(3)
    .strokeColor(COLORS.navy)
    .stroke();
  doc
    .circle(x, y, r - 6)
    .lineWidth(1)
    .strokeColor(COLORS.navy)
    .stroke();
  doc
    .circle(x, y, r - 12)
    .lineWidth(0.5)
    .strokeColor(COLORS.gold)
    .stroke();

  const innerR = r - 8;
  const texts = ["PERFORMANCE", "CONSULTING", "GROUPE"];
  const arcStart = Math.PI + 0.3;
  const arcEnd = 2 * Math.PI - 0.3;
  const step = (arcEnd - arcStart) / (texts[0].length + texts[1].length + texts[2].length + 3);

  let combined = "★ PERFORMANCE CONSULTING GROUPE ★";
  let charAngle = -Math.PI / 2 - (combined.length * step * 0.5);
  doc.fontSize(5.5).fillColor(COLORS.navy);
  for (let i = 0; i < combined.length; i++) {
    const angle = charAngle + i * step * 1.05;
    const cx = x + innerR * Math.cos(angle);
    const cy = y + innerR * Math.sin(angle);
    doc.save();
    doc.translate(cx, cy);
    doc.rotate((angle * 180) / Math.PI + 90);
    doc.text(combined[i], -2, -3, { lineBreak: false });
    doc.restore();
  }

  doc
    .fontSize(7)
    .font("Helvetica-Bold")
    .fillColor(COLORS.navy)
    .text("OFFICIEL", x - 14, y - 5, { lineBreak: false });
  doc
    .fontSize(5)
    .font("Helvetica")
    .fillColor(COLORS.midGray)
    .text("CANET-EN-ROUSSILLON", x - 24, y + 3, { lineBreak: false });

  doc.restore();
}

function drawSectionTitle(
  doc: PDFKit.PDFDocument,
  label: string,
  y: number,
  margin: number
) {
  doc
    .rect(margin, y, 530, 22)
    .fillColor(COLORS.navy)
    .fill();
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(COLORS.white)
    .text(label, margin + 10, y + 6, { lineBreak: false });
  return y + 22;
}

function drawRow(
  doc: PDFKit.PDFDocument,
  label: string,
  value: string,
  y: number,
  margin: number,
  shaded = false
) {
  const rowH = 20;
  if (shaded) {
    doc.rect(margin, y, 530, rowH).fillColor(COLORS.lightGray).fill();
  }
  doc
    .rect(margin, y, 530, rowH)
    .strokeColor(COLORS.border)
    .lineWidth(0.5)
    .stroke();
  doc
    .font("Helvetica-Bold")
    .fontSize(8)
    .fillColor(COLORS.navy)
    .text(label, margin + 8, y + 6, { lineBreak: false, width: 160 });
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(COLORS.darkGray)
    .text(value, margin + 180, y + 6, { lineBreak: false, width: 350 });
  return y + rowH;
}

export interface DevisData {
  type: "devis" | "facture";
  number: string;
  date: string;
  validUntil?: string;
  client: {
    name: string;
    email: string;
    phone?: string;
    address?: string;
  };
  service: string;
  description: string;
  pages: number;
  unitPrice: number;
  acompte?: number;
  notes?: string;
  clientSignature?: string;
  companySignature?: string;
  companyStamp?: string;
}

export function generatePdf(data: DevisData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 20, bottom: 30, left: 36, right: 36 },
      info: {
        Title: `${data.type === "devis" ? "Devis" : "Facture"} - ${data.client.name}`,
        Author: "Performance Consulting Groupe",
        Creator: "Rédacteur Mémoire",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const margin = 36;
    const pageW = 595;
    let y = doc.page.margins.top;

    // ── HEADER BAND ─────────────────────────────────────────────────────────
    doc.rect(0, 0, pageW, 110).fillColor(COLORS.navy).fill();

    // Logo
    const logoPath = path.join(IMAGES_DIR, "logo.png");
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, margin, 14, { height: 56, fit: [120, 56] });
    }

    // Company info right side
    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor(COLORS.gold)
      .text("PERFORMANCE CONSULTING GROUPE", pageW / 2 - 10, 18, {
        align: "right",
        width: pageW / 2 - margin,
      });
    doc
      .font("Helvetica")
      .fontSize(7.5)
      .fillColor("rgba(255,255,255,0.85)");

    const companyLines = [
      "Résidence IPANEMA 3 Avenue de Toulouse",
      "66140 Canet-en-Roussillon, France",
      "Tél : +33 6 61 95 64 95",
      "redaction@redacteurmemoire.com",
      "www.redacteurmemoire.com",
      "SIRET : 839 481 234 00019",
    ];
    let lineY = 35;
    for (const line of companyLines) {
      doc.text(line, pageW / 2 - 10, lineY, {
        align: "right",
        width: pageW / 2 - margin,
        lineBreak: false,
      });
      lineY += 11;
    }

    // Gold accent line
    doc
      .rect(0, 108, pageW, 3)
      .fillColor(COLORS.gold)
      .fill();

    y = 124;

    // ── DOCUMENT TYPE BADGE ──────────────────────────────────────────────────
    const docLabel =
      data.type === "devis"
        ? `DEVIS N° ${data.number}`
        : `FACTURE N° ${data.number}`;

    doc
      .roundedRect(margin, y, 200, 34, 6)
      .fillColor(COLORS.navy)
      .fill();
    doc
      .font("Helvetica-Bold")
      .fontSize(13)
      .fillColor(COLORS.white)
      .text(docLabel, margin + 8, y + 10, { lineBreak: false });

    // Date info right
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(COLORS.darkGray)
      .text(`Date d'émission : ${data.date}`, pageW / 2, y + 4, {
        lineBreak: false,
        width: pageW / 2 - margin,
        align: "right",
      });
    if (data.validUntil) {
      doc
        .font("Helvetica")
        .fontSize(8)
        .fillColor(COLORS.midGray)
        .text(`Valable jusqu'au : ${data.validUntil}`, pageW / 2, y + 18, {
          lineBreak: false,
          width: pageW / 2 - margin,
          align: "right",
        });
    }

    y += 48;

    // ── CLIENT SECTION ───────────────────────────────────────────────────────
    y = drawSectionTitle(doc, "CLIENT", y, margin);

    let r = drawRow(doc, "Nom complet", data.client.name, y, margin, false);
    r = drawRow(doc, "Adresse e-mail", data.client.email, r, margin, true);
    if (data.client.phone) {
      r = drawRow(doc, "Téléphone", data.client.phone, r, margin, false);
    }
    if (data.client.address) {
      r = drawRow(doc, "Adresse", data.client.address, r, margin, true);
    }

    y = r + 14;

    // ── SERVICE SECTION ──────────────────────────────────────────────────────
    y = drawSectionTitle(doc, "DESCRIPTION DE LA PRESTATION", y, margin);

    const serviceRows: [string, string, boolean][] = [
      ["Prestation demandée", data.service, false],
      ["Description", data.description, true],
      ["Nombre de pages", `${data.pages} page${data.pages > 1 ? "s" : ""}`, false],
      ["Tarif unitaire HT", `${data.unitPrice.toFixed(2)} €/page`, true],
    ];
    r = y;
    for (const [label, val, shade] of serviceRows) {
      r = drawRow(doc, label, val, r, margin, shade);
    }

    y = r + 14;

    // ── PRICING TABLE ────────────────────────────────────────────────────────
    y = drawSectionTitle(doc, "RÉCAPITULATIF FINANCIER", y, margin);

    const totalHT = data.pages * data.unitPrice;
    const acompte = data.acompte ?? totalHT * 0.3;
    const solde = totalHT - acompte;

    const pricingRows: [string, string, boolean, boolean][] = [
      ["Total HT (Auto-entrepreneur – TVA non applicable)", `${totalHT.toFixed(2)} €`, false, false],
      ["TVA", "Non applicable — Art. 293 B du CGI", true, false],
      ["TOTAL TTC", `${totalHT.toFixed(2)} €`, false, true],
      [`Acompte à régler (30%) — dès validation`, `${acompte.toFixed(2)} €`, true, false],
      ["Solde à la livraison finale", `${solde.toFixed(2)} €`, false, false],
    ];

    r = y;
    for (const [label, val, shade, bold] of pricingRows) {
      const rowH = 20;
      if (shade) {
        doc.rect(margin, r, 530, rowH).fillColor(COLORS.lightGray).fill();
      }
      if (bold) {
        doc.rect(margin, r, 530, rowH).fillColor(COLORS.gold).fill();
      }
      doc.rect(margin, r, 530, rowH).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      doc
        .font(bold ? "Helvetica-Bold" : "Helvetica")
        .fontSize(8)
        .fillColor(bold ? COLORS.navy : COLORS.darkGray)
        .text(label, margin + 8, r + 6, { lineBreak: false, width: 360 });
      doc
        .font("Helvetica-Bold")
        .fontSize(bold ? 9 : 8)
        .fillColor(bold ? COLORS.navy : COLORS.darkGray)
        .text(val, margin + 380, r + 6, { lineBreak: false, width: 140, align: "right" });
      r += rowH;
    }

    y = r + 14;

    // ── CONDITIONS ───────────────────────────────────────────────────────────
    y = drawSectionTitle(doc, "CONDITIONS & ENGAGEMENTS", y, margin);

    const conditions = [
      "✓  Rédaction 100% originale — Rapport anti-plagiat Unicheck inclus (taux < 5% garanti)",
      "✓  Livraisons partielles par chapitre pour validation avant la suite",
      "✓  Corrections illimitées jusqu'à votre entière satisfaction",
      "✓  Cession totale des droits d'auteur — confidentialité absolue garantie",
      "✓  Accompagnement personnalisé jusqu'à la soutenance",
      "✓  Les coordonnées bancaires (RIB) sont transmises uniquement par WhatsApp sécurisé",
      data.type === "devis" ? `✓  Ce devis est valable 30 jours à compter de la date d'émission` : "✓  Paiement par virement bancaire, PayPal ou carte bancaire",
    ];

    doc.rect(margin, y, 530, conditions.length * 14 + 12).fillColor(COLORS.lightGray).fill();
    doc.rect(margin, y, 3, conditions.length * 14 + 12).fillColor(COLORS.gold).fill();
    doc.rect(margin, y, 530, conditions.length * 14 + 12).strokeColor(COLORS.border).lineWidth(0.5).stroke();

    let cy = y + 8;
    for (const cond of conditions) {
      doc.font("Helvetica").fontSize(7.5).fillColor(COLORS.darkGray).text(cond, margin + 10, cy, { lineBreak: false });
      cy += 14;
    }

    y = cy + 14;

    // ── NOTES ────────────────────────────────────────────────────────────────
    if (data.notes) {
      doc.font("Helvetica-Bold").fontSize(8).fillColor(COLORS.navy).text("Note :", margin, y, { lineBreak: false });
      doc.font("Helvetica").fontSize(7.5).fillColor(COLORS.midGray).text(data.notes, margin + 35, y, { width: 495, lineBreak: true });
      y = doc.y + 10;
    }

    // ── SIGNATURE ZONE ───────────────────────────────────────────────────────
    y = Math.max(y, 630);

    const sigBoxL = margin;
    const sigBoxR = 330;

    doc.rect(sigBoxL, y, 240, 90).strokeColor(COLORS.border).lineWidth(0.5).stroke();
    doc.font("Helvetica-Bold").fontSize(7.5).fillColor(COLORS.navy).text("Signature et cachet du prestataire", sigBoxL + 8, y + 4, { lineBreak: false });
    doc.font("Helvetica").fontSize(7).fillColor(COLORS.midGray).text("Babacar NDIAYE — Gérant PERFORMANCE CONSULTING GROUPE", sigBoxL + 8, y + 14, { lineBreak: false });

    // Company signature — custom or default file
    const useSig = data.companySignature ?? null;
    if (useSig && useSig.startsWith("data:")) {
      const buf = Buffer.from(useSig.split(",")[1], "base64");
      doc.image(buf, sigBoxL + 8, y + 22, { height: 36, fit: [110, 36] });
    } else {
      const sigPath = path.join(IMAGES_DIR, "signature.png");
      if (fs.existsSync(sigPath)) {
        doc.image(sigPath, sigBoxL + 8, y + 22, { height: 36, fit: [110, 36] });
      }
    }

    // Company stamp — custom or programmatic
    if (data.companyStamp && data.companyStamp.startsWith("data:")) {
      const buf = Buffer.from(data.companyStamp.split(",")[1], "base64");
      doc.image(buf, sigBoxL + 178, y + 18, { width: 54, height: 54, fit: [54, 54] });
    } else {
      drawStamp(doc, sigBoxL + 205, y + 52, 34);
    }

    // Client signature box
    doc.rect(sigBoxR, y, 233, 90).strokeColor(COLORS.border).lineWidth(0.5).stroke();
    doc.font("Helvetica-Bold").fontSize(7.5).fillColor(COLORS.navy).text("Bon pour accord — Signature du client", sigBoxR + 8, y + 4, { lineBreak: false });
    doc.font("Helvetica").fontSize(7).fillColor(COLORS.midGray).text(data.client.name, sigBoxR + 8, y + 14, { lineBreak: false });

    if (data.clientSignature && data.clientSignature.startsWith("data:")) {
      const buf = Buffer.from(data.clientSignature.split(",")[1], "base64");
      doc.image(buf, sigBoxR + 8, y + 24, { height: 40, fit: [215, 40] });
      doc
        .font("Helvetica-Bold")
        .fontSize(7)
        .fillColor(COLORS.green)
        .text("✓ Signé électroniquement", sigBoxR + 8, y + 66, { lineBreak: false });
    } else {
      doc
        .rect(sigBoxR + 8, y + 24, 215, 40)
        .dash(3, { space: 3 })
        .strokeColor("#d1d5db")
        .lineWidth(0.5)
        .stroke();
      doc
        .font("Helvetica")
        .fontSize(7.5)
        .fillColor("#d1d5db")
        .text("Signature du client", sigBoxR + 70, y + 40, { lineBreak: false });
    }
    doc.font("Helvetica").fontSize(7).fillColor(COLORS.midGray).text("Date : _____ / _____ / __________", sigBoxR + 8, y + 72, { lineBreak: false });

    // ── FOOTER ───────────────────────────────────────────────────────────────
    doc.rect(0, doc.page.height - 36, pageW, 36).fillColor(COLORS.navy).fill();
    doc.rect(0, doc.page.height - 39, pageW, 3).fillColor(COLORS.gold).fill();
    doc
      .font("Helvetica")
      .fontSize(7)
      .fillColor("rgba(255,255,255,0.65)")
      .text(
        "PERFORMANCE CONSULTING GROUPE  ·  Résidence IPANEMA 3 Avenue de Toulouse, 66140 Canet-en-Roussillon  ·  SIRET : 839 481 234 00019  ·  redaction@redacteurmemoire.com",
        0,
        doc.page.height - 26,
        { align: "center", width: pageW, lineBreak: false }
      );

    doc.end();
  });
}

export function buildDevisNumber(): string {
  const now = new Date();
  const yy = now.getFullYear().toString().slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const rnd = String(Math.floor(Math.random() * 900) + 100);
  return `RM${yy}${mm}-${rnd}`;
}

export function formatDate(d = new Date()): string {
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}
