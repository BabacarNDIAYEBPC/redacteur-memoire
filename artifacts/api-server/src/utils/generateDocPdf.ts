import PDFDocument from "pdfkit";
import path from "path";
import fs from "fs";

export async function insertWithUniqueNumber<T>(
  prefix: "DEV" | "FAC",
  insertFn: (number: string) => Promise<T>,
  maxAttempts = 6,
): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < maxAttempts; i++) {
    const n = buildNumber(prefix);
    try {
      return await insertFn(n);
    } catch (err) {
      lastErr = err;
      const code = (err as { code?: string }).code;
      if (code !== "23505") throw err;
    }
  }
  throw lastErr ?? new Error("Impossible de générer un numéro unique.");
}

const IMAGES_DIR = path.resolve(process.cwd(), "artifacts/redacteurmemoire/public/images");

const COLORS = {
  navy: "#0277BD",
  cyan: "#29D5F8",
  lightGray: "#f5f6f8",
  darkGray: "#374151",
  midGray: "#6b7280",
  border: "#e2e6ea",
  white: "#ffffff",
};

export interface DocLine {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface DocData {
  type: "devis" | "facture";
  number: string;
  date: string;
  validUntil?: string;
  dueDate?: string;
  client: { name: string; email?: string; phone?: string; address?: string };
  subject?: string;
  lines: DocLine[];
  totalHt: number;
  depositPercent?: number;
  depositAmount?: number;
  paymentMethod?: string;
  notes?: string;
}

function moneyFr(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

export function generateDocPdf(data: DocData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 20, bottom: 30, left: 36, right: 36 },
      info: {
        Title: `${data.type === "devis" ? "Devis" : "Facture"} ${data.number} - ${data.client.name}`,
        Author: "Babacar NDIAYE — Rédacteur Mémoire",
        Creator: "Rédacteur Mémoire Admin",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const margin = 36;
    const pageW = 595;
    let y = doc.page.margins.top;

    // ── HEADER ───────────────────────────────────────────────────────────────
    const headerGrad = doc.linearGradient(0, 0, pageW, 110);
    headerGrad.stop(0, COLORS.navy).stop(1, COLORS.cyan);
    doc.rect(0, 0, pageW, 110).fill(headerGrad);

    const logoPath = path.join(IMAGES_DIR, "logo.png");
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, margin, 14, { height: 56, fit: [120, 56] });
    }

    doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.white)
      .text("RÉDACTEUR MÉMOIRE — Babacar NDIAYE", pageW / 2 - 10, 18, { align: "right", width: pageW / 2 - margin });
    doc.font("Helvetica").fontSize(7.5).fillColor("rgba(255,255,255,0.85)");
    const companyLines = [
      "Résidence IPANEMA 3 Avenue de Toulouse",
      "66140 Canet-en-Roussillon, France",
      "Tél : +33 6 61 95 64 95",
      "redaction@redacteurmemoire.com",
      "www.redacteurmemoire.com",
    ];
    let lineY = 35;
    for (const line of companyLines) {
      doc.text(line, pageW / 2 - 10, lineY, { align: "right", width: pageW / 2 - margin, lineBreak: false });
      lineY += 11;
    }
    doc.rect(0, 108, pageW, 3).fillColor(COLORS.cyan).fill();

    y = 124;

    // ── TITLE BADGE ──────────────────────────────────────────────────────────
    const docLabel = data.type === "devis" ? `DEVIS N° ${data.number}` : `FACTURE N° ${data.number}`;
    doc.roundedRect(margin, y, 220, 34, 6).fillColor(COLORS.navy).fill();
    doc.font("Helvetica-Bold").fontSize(13).fillColor(COLORS.white).text(docLabel, margin + 8, y + 10, { lineBreak: false });

    doc.font("Helvetica").fontSize(8).fillColor(COLORS.darkGray)
      .text(`Date d'émission : ${data.date}`, pageW / 2, y + 4, { lineBreak: false, width: pageW / 2 - margin, align: "right" });
    if (data.validUntil) {
      doc.fillColor(COLORS.midGray).text(`Valable jusqu'au : ${data.validUntil}`, pageW / 2, y + 18, { lineBreak: false, width: pageW / 2 - margin, align: "right" });
    }
    if (data.dueDate) {
      doc.fillColor(COLORS.midGray).text(`Échéance de paiement : ${data.dueDate}`, pageW / 2, y + 18, { lineBreak: false, width: pageW / 2 - margin, align: "right" });
    }

    y += 48;

    // ── CLIENT ────────────────────────────────────────────────────────────────
    doc.rect(margin, y, 530, 22).fillColor(COLORS.navy).fill();
    doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.white).text("CLIENT", margin + 10, y + 6, { lineBreak: false });
    y += 22;

    const clientRows: Array<[string, string, boolean]> = [["Nom", data.client.name, false]];
    if (data.client.email) clientRows.push(["Email", data.client.email, true]);
    if (data.client.phone) clientRows.push(["Téléphone", data.client.phone, clientRows.length % 2 === 0]);
    if (data.client.address) clientRows.push(["Adresse", data.client.address, clientRows.length % 2 === 0]);
    if (data.subject) clientRows.push(["Objet", data.subject, clientRows.length % 2 === 0]);

    for (const [label, val, shade] of clientRows) {
      const h = 20;
      if (shade) doc.rect(margin, y, 530, h).fillColor(COLORS.lightGray).fill();
      doc.rect(margin, y, 530, h).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      doc.font("Helvetica-Bold").fontSize(8).fillColor(COLORS.navy).text(label, margin + 8, y + 6, { lineBreak: false, width: 130 });
      doc.font("Helvetica").fontSize(8).fillColor(COLORS.darkGray).text(val, margin + 142, y + 6, { lineBreak: false, width: 380 });
      y += h;
    }

    y += 14;

    // ── LINES TABLE ───────────────────────────────────────────────────────────
    doc.rect(margin, y, 530, 22).fillColor(COLORS.navy).fill();
    doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.white).text("PRESTATIONS", margin + 10, y + 6, { lineBreak: false });
    y += 22;

    // table header
    const colDescX = margin;
    const colQtyX = margin + 320;
    const colPriceX = margin + 380;
    const colTotalX = margin + 460;

    doc.rect(margin, y, 530, 18).fillColor("#eef2f6").fill();
    doc.rect(margin, y, 530, 18).strokeColor(COLORS.border).lineWidth(0.5).stroke();
    doc.font("Helvetica-Bold").fontSize(8).fillColor(COLORS.navy);
    doc.text("Description", colDescX + 8, y + 5, { lineBreak: false, width: 300 });
    doc.text("Qté", colQtyX, y + 5, { lineBreak: false, width: 50, align: "right" });
    doc.text("PU HT", colPriceX, y + 5, { lineBreak: false, width: 70, align: "right" });
    doc.text("Total HT", colTotalX, y + 5, { lineBreak: false, width: 60, align: "right" });
    y += 18;

    let i = 0;
    for (const line of data.lines) {
      const lineTotal = line.quantity * line.unitPrice;
      const descHeight = doc.heightOfString(line.description, { width: 300 });
      const h = Math.max(20, descHeight + 8);

      if (i % 2 === 1) doc.rect(margin, y, 530, h).fillColor(COLORS.lightGray).fill();
      doc.rect(margin, y, 530, h).strokeColor(COLORS.border).lineWidth(0.5).stroke();

      doc.font("Helvetica").fontSize(8).fillColor(COLORS.darkGray);
      doc.text(line.description, colDescX + 8, y + 5, { width: 300 });
      doc.text(String(line.quantity), colQtyX, y + 5, { lineBreak: false, width: 50, align: "right" });
      doc.text(moneyFr(line.unitPrice), colPriceX, y + 5, { lineBreak: false, width: 70, align: "right" });
      doc.font("Helvetica-Bold").text(moneyFr(lineTotal), colTotalX, y + 5, { lineBreak: false, width: 60, align: "right" });

      y += h;
      i++;
    }

    y += 8;

    // ── TOTALS ────────────────────────────────────────────────────────────────
    const totalHt = data.totalHt;
    const totalsRows: Array<[string, string, boolean]> = [
      ["Total HT (Auto-entrepreneur — TVA non applicable, art. 293 B du CGI)", moneyFr(totalHt), false],
      ["TOTAL TTC", moneyFr(totalHt), true],
    ];
    if (data.type === "devis" && data.depositAmount && data.depositAmount > 0) {
      totalsRows.push([`Acompte (${data.depositPercent ?? 30} %) à régler à la commande`, moneyFr(data.depositAmount), false]);
      totalsRows.push(["Solde à la livraison finale", moneyFr(totalHt - data.depositAmount), false]);
    }

    for (const [label, val, bold] of totalsRows) {
      const h = 22;
      if (bold) doc.rect(margin, y, 530, h).fillColor("#D4F1FB").fill();
      doc.rect(margin, y, 530, h).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").fontSize(bold ? 10 : 8)
        .fillColor(bold ? COLORS.navy : COLORS.darkGray)
        .text(label, margin + 8, y + 7, { lineBreak: false, width: 380 });
      doc.font("Helvetica-Bold").fontSize(bold ? 11 : 9).fillColor(bold ? COLORS.navy : COLORS.darkGray)
        .text(val, margin + 380, y + 6, { lineBreak: false, width: 140, align: "right" });
      y += h;
    }

    y += 14;

    // ── PAYMENT INFO (facture) ──────────────────────────────────────────────
    if (data.type === "facture") {
      doc.rect(margin, y, 530, 22).fillColor(COLORS.navy).fill();
      doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.white).text("RÈGLEMENT", margin + 10, y + 6, { lineBreak: false });
      y += 22;
      doc.rect(margin, y, 530, 38).fillColor(COLORS.lightGray).fill();
      doc.rect(margin, y, 530, 38).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      doc.font("Helvetica").fontSize(8.5).fillColor(COLORS.darkGray);
      const payText = data.paymentMethod
        ? `Mode de règlement : ${data.paymentMethod}`
        : "Mode de règlement : Virement bancaire (IBAN transmis sur demande via WhatsApp), PayPal ou carte bancaire.";
      doc.text(payText, margin + 10, y + 8, { width: 510 });
      doc.text("Coordonnées bancaires (RIB) communiquées uniquement par WhatsApp sécurisé : +33 6 61 95 64 95.", margin + 10, y + 22, { width: 510 });
      y += 46;
    }

    // ── NOTES ─────────────────────────────────────────────────────────────────
    if (data.notes) {
      doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.navy).text("Note :", margin, y, { lineBreak: false });
      doc.font("Helvetica").fontSize(8).fillColor(COLORS.midGray).text(data.notes, margin + 35, y, { width: 495 });
      y = doc.y + 10;
    }

    // ── FOOTER ────────────────────────────────────────────────────────────────
    const footerGrad = doc.linearGradient(0, doc.page.height - 36, pageW, doc.page.height);
    footerGrad.stop(0, COLORS.navy).stop(1, COLORS.cyan);
    doc.rect(0, doc.page.height - 36, pageW, 36).fill(footerGrad);
    doc.rect(0, doc.page.height - 39, pageW, 3).fillColor(COLORS.cyan).fill();
    doc.font("Helvetica").fontSize(7).fillColor("rgba(255,255,255,0.65)")
      .text("RÉDACTEUR MÉMOIRE · Babacar NDIAYE · Auto-entrepreneur · redaction@redacteurmemoire.com · +33 6 61 95 64 95",
        0, doc.page.height - 24, { align: "center", width: pageW, lineBreak: false });

    doc.end();
  });
}

export function generateContractPdf(opts: {
  title: string;
  clientName: string;
  clientAddress?: string;
  date: string;
  contentMarkdown: string;
}): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 56, bottom: 56, left: 56, right: 56 },
      info: { Title: opts.title, Author: "Babacar NDIAYE — Rédacteur Mémoire" },
    });
    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const pageW = 595;
    // Top accent
    doc.rect(0, 0, pageW, 6).fillColor(COLORS.navy).fill();
    doc.rect(0, 6, pageW, 2).fillColor(COLORS.cyan).fill();

    // Logo
    const logoPath = path.join(IMAGES_DIR, "logo.png");
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 56, 22, { height: 36, fit: [110, 36] });
    }
    doc.font("Helvetica-Bold").fontSize(10).fillColor(COLORS.navy)
      .text("RÉDACTEUR MÉMOIRE — Babacar NDIAYE", 0, 28, { align: "right", width: pageW - 56 });
    doc.font("Helvetica").fontSize(8).fillColor(COLORS.midGray)
      .text("redaction@redacteurmemoire.com  ·  +33 6 61 95 64 95", 0, 42, { align: "right", width: pageW - 56 });

    doc.moveDown(4);
    doc.x = 56;
    doc.y = 84;

    // Render markdown-ish content
    const lines = opts.contentMarkdown.split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.startsWith("## ")) {
        doc.moveDown(0.6);
        doc.font("Helvetica-Bold").fontSize(15).fillColor(COLORS.navy).text(line.slice(3), { align: "center" });
        doc.moveDown(0.4);
        doc.rect(56, doc.y, pageW - 112, 1.2).fillColor(COLORS.cyan).fill();
        doc.moveDown(0.6);
      } else if (line.startsWith("### ")) {
        doc.moveDown(0.5);
        doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.navy).text(line.slice(4));
        doc.moveDown(0.2);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        doc.font("Helvetica").fontSize(10).fillColor(COLORS.darkGray).text("•  " + line.slice(2), { indent: 12 });
      } else if (line.length === 0) {
        doc.moveDown(0.4);
      } else {
        // simple bold support **xxx**
        const segments = line.split(/(\*\*[^*]+\*\*)/g);
        let first = true;
        for (const seg of segments) {
          if (!seg) continue;
          const isBold = seg.startsWith("**") && seg.endsWith("**");
          const text = isBold ? seg.slice(2, -2) : seg;
          doc.font(isBold ? "Helvetica-Bold" : "Helvetica").fontSize(10).fillColor(COLORS.darkGray);
          doc.text(text, { continued: !(seg === segments[segments.length - 1]) });
          first = false;
        }
        if (segments.length === 0) doc.text("");
      }
    }

    // Footer page numbers
    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);
      doc.font("Helvetica").fontSize(8).fillColor(COLORS.midGray)
        .text(`Page ${i + 1} / ${range.count}  ·  ${opts.title}  ·  ${opts.date}`,
          56, doc.page.height - 36, { align: "center", width: pageW - 112, lineBreak: false });
    }

    doc.end();
  });
}

export function buildNumber(prefix: "DEV" | "FAC"): string {
  const now = new Date();
  const yy = now.getFullYear().toString().slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rnd = String(Math.floor(Math.random() * 900) + 100);
  return `${prefix}${yy}${mm}${dd}-${rnd}`;
}

export function fmtDateFr(d = new Date()): string {
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}
