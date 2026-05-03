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

const COMPANY = {
  name: "Babacar NDIAYE",
  brand: "Rédacteur Mémoire",
  status: "Auto-entrepreneur — TVA non applicable, art. 293 B du CGI",
  siret: "839 481 234 00019",
  address: "Résidence IPANEMA, 3 Avenue de Toulouse, 66140 Canet-en-Roussillon",
  phone: "+33 6 61 95 64 95",
  email: "redaction@redacteurmemoire.com",
  web: "www.redacteurmemoire.com",
};

const C = {
  navy: "#0F2A3F",
  accent: "#1E6FA8",
  ink: "#1F2937",
  muted: "#6B7280",
  faint: "#9CA3AF",
  rule: "#D8DEE5",
  ruleSoft: "#ECEFF3",
  bg: "#F8FAFC",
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
  // Format with French locale then replace narrow no-break space (U+202F / U+00A0)
  // with a regular space — Helvetica in PDFKit doesn't render U+202F correctly.
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .replace(/[\u202F\u00A0]/g, " ") + " €";
}

function drawHeader(doc: PDFKit.PDFDocument, pageW: number, margin: number) {
  const logoPath = path.join(IMAGES_DIR, "logo.png");
  if (fs.existsSync(logoPath)) {
    doc.image(logoPath, margin, 36, { height: 38, fit: [110, 38] });
  }
  const rightX = pageW / 2;
  const rightW = pageW - margin - rightX;
  doc.font("Helvetica-Bold").fontSize(10).fillColor(C.navy)
    .text(COMPANY.brand.toUpperCase(), rightX, 38, { align: "right", width: rightW, lineBreak: false, characterSpacing: 1.2 });
  doc.font("Helvetica").fontSize(8.5).fillColor(C.muted)
    .text(COMPANY.name, rightX, 52, { align: "right", width: rightW, lineBreak: false });
  doc.fontSize(7.5).fillColor(C.faint)
    .text(`${COMPANY.address}`, rightX, 64, { align: "right", width: rightW, lineBreak: false })
    .text(`${COMPANY.phone}  ·  ${COMPANY.email}`, rightX, 74, { align: "right", width: rightW, lineBreak: false });

  doc.moveTo(margin, 92).lineTo(pageW - margin, 92).strokeColor(C.navy).lineWidth(1.2).stroke();
  doc.moveTo(margin, 95).lineTo(margin + 40, 95).strokeColor(C.accent).lineWidth(1.2).stroke();
}

function drawFooter(doc: PDFKit.PDFDocument, pageW: number, margin: number) {
  const y = doc.page.height - 44;
  doc.moveTo(margin, y).lineTo(pageW - margin, y).strokeColor(C.ruleSoft).lineWidth(0.8).stroke();
  doc.font("Helvetica").fontSize(7).fillColor(C.faint)
    .text(`${COMPANY.brand} · ${COMPANY.name} · ${COMPANY.status}`,
      margin, y + 8, { width: pageW - margin * 2, align: "center", lineBreak: false });
  doc.fontSize(6.8).fillColor(C.faint)
    .text(`SIRET ${COMPANY.siret} · ${COMPANY.address} · ${COMPANY.phone} · ${COMPANY.email} · ${COMPANY.web}`,
      margin, y + 18, { width: pageW - margin * 2, align: "center", lineBreak: false });
}

function drawSignatureBlock(doc: PDFKit.PDFDocument, pageW: number, margin: number, opts: { type: "devis" | "facture"; date: string }) {
  if (opts.type === "facture") return;
  const colW = (pageW - margin * 2 - 24) / 2;
  let y = doc.y + 24;
  if (y > doc.page.height - 200) {
    doc.addPage();
    drawHeader(doc, pageW, margin);
    y = 120;
  }
  doc.font("Helvetica-Bold").fontSize(9).fillColor(C.navy)
    .text("SIGNATURES", margin, y, { lineBreak: false });
  doc.moveTo(margin, y + 14).lineTo(margin + 60, y + 14).strokeColor(C.accent).lineWidth(0.8).stroke();
  y += 28;

  // Left — prestataire
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor(C.ink)
    .text("Le prestataire", margin, y, { lineBreak: false, width: colW });
  doc.font("Helvetica").fontSize(8).fillColor(C.muted)
    .text(`${COMPANY.name}`, margin, y + 12, { lineBreak: false, width: colW })
    .text(`Fait à Canet-en-Roussillon, le ${opts.date}`, margin, y + 24, { lineBreak: false, width: colW });
  doc.font("Helvetica-Oblique").fontSize(13).fillColor(C.navy)
    .text(COMPANY.name, margin, y + 44, { lineBreak: false, width: colW });
  doc.moveTo(margin, y + 76).lineTo(margin + colW - 8, y + 76).strokeColor(C.rule).lineWidth(0.6).stroke();
  doc.font("Helvetica").fontSize(7).fillColor(C.faint)
    .text("Signature", margin, y + 80, { lineBreak: false, width: colW });

  // Right — client
  const rx = margin + colW + 24;
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor(C.ink)
    .text("Le client", rx, y, { lineBreak: false, width: colW });
  doc.font("Helvetica").fontSize(8).fillColor(C.muted)
    .text("Mention manuscrite obligatoire :", rx, y + 12, { lineBreak: false, width: colW })
    .font("Helvetica-Oblique").text("« Bon pour accord et acceptation du devis »", rx, y + 24, { lineBreak: false, width: colW });
  doc.font("Helvetica").fontSize(8).fillColor(C.muted)
    .text("Date et lieu :", rx, y + 48, { lineBreak: false, width: colW });
  doc.moveTo(rx, y + 76).lineTo(rx + colW - 8, y + 76).strokeColor(C.rule).lineWidth(0.6).stroke();
  doc.font("Helvetica").fontSize(7).fillColor(C.faint)
    .text("Signature précédée de la mention", rx, y + 80, { lineBreak: false, width: colW });

  doc.y = y + 100;
}

export function generateDocPdf(data: DocData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 110, bottom: 60, left: 48, right: 48 },
      info: {
        Title: `${data.type === "devis" ? "Devis" : "Facture"} ${data.number} - ${data.client.name}`,
        Author: `${COMPANY.name} — ${COMPANY.brand}`,
        Creator: `${COMPANY.brand} Admin`,
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const margin = 48;
    const pageW = 595;
    const innerW = pageW - margin * 2;

    drawHeader(doc, pageW, margin);

    let y = 118;

    // ── TITLE & META ─────────────────────────────────────────────────────────
    const docLabel = data.type === "devis" ? "Devis" : "Facture";
    doc.font("Helvetica-Bold").fontSize(20).fillColor(C.navy)
      .text(docLabel, margin, y, { lineBreak: false });
    doc.font("Helvetica").fontSize(9).fillColor(C.muted)
      .text(`N° ${data.number}`, margin, y + 26, { lineBreak: false });

    // right — meta
    const metaX = margin + innerW * 0.55;
    const metaW = innerW * 0.45;
    let metaY = y + 4;
    const metaItem = (label: string, value: string) => {
      doc.font("Helvetica").fontSize(7.5).fillColor(C.faint)
        .text(label.toUpperCase(), metaX, metaY, { width: metaW, align: "right", lineBreak: false, characterSpacing: 0.6 });
      doc.font("Helvetica").fontSize(9).fillColor(C.ink)
        .text(value, metaX, metaY + 9, { width: metaW, align: "right", lineBreak: false });
      metaY += 24;
    };
    metaItem("Date d'émission", data.date);
    if (data.validUntil) metaItem("Valable jusqu'au", data.validUntil);
    if (data.dueDate) metaItem("Échéance", data.dueDate);

    y += 56;

    // ── CLIENT ───────────────────────────────────────────────────────────────
    doc.font("Helvetica-Bold").fontSize(9).fillColor(C.navy)
      .text("ADRESSÉ À", margin, y, { lineBreak: false, characterSpacing: 0.8 });
    doc.moveTo(margin, y + 14).lineTo(margin + 60, y + 14).strokeColor(C.accent).lineWidth(0.8).stroke();
    y += 22;

    doc.font("Helvetica-Bold").fontSize(11).fillColor(C.ink)
      .text(data.client.name, margin, y, { width: innerW, lineBreak: false });
    y += 16;
    doc.font("Helvetica").fontSize(9).fillColor(C.muted);
    if (data.client.address) { doc.text(data.client.address, margin, y, { width: innerW, lineBreak: false }); y += 12; }
    const contactBits: string[] = [];
    if (data.client.email) contactBits.push(data.client.email);
    if (data.client.phone) contactBits.push(data.client.phone);
    if (contactBits.length) { doc.text(contactBits.join("  ·  "), margin, y, { width: innerW, lineBreak: false }); y += 12; }
    if (data.subject) {
      y += 6;
      doc.font("Helvetica").fontSize(8).fillColor(C.faint).text("OBJET", margin, y, { lineBreak: false, characterSpacing: 0.8 });
      y += 11;
      doc.font("Helvetica").fontSize(10).fillColor(C.ink).text(data.subject, margin, y, { width: innerW });
      y = doc.y;
    }

    y += 22;

    // ── LINES TABLE ──────────────────────────────────────────────────────────
    const colDescX = margin;
    const colQtyX = margin + innerW - 220;
    const colPriceX = margin + innerW - 150;
    const colTotalX = margin + innerW - 70;

    // header row
    doc.font("Helvetica-Bold").fontSize(8).fillColor(C.faint).text("DESCRIPTION", colDescX, y, { lineBreak: false, characterSpacing: 0.6 });
    doc.text("QTÉ", colQtyX, y, { lineBreak: false, width: 50, align: "right", characterSpacing: 0.6 });
    doc.text("PU HT", colPriceX, y, { lineBreak: false, width: 60, align: "right", characterSpacing: 0.6 });
    doc.text("TOTAL HT", colTotalX, y, { lineBreak: false, width: 70, align: "right", characterSpacing: 0.6 });
    y += 14;
    doc.moveTo(margin, y).lineTo(margin + innerW, y).strokeColor(C.rule).lineWidth(0.6).stroke();
    y += 8;

    for (const line of data.lines) {
      const lineTotal = line.quantity * line.unitPrice;
      doc.font("Helvetica").fontSize(9.5).fillColor(C.ink);
      const descHeight = doc.heightOfString(line.description, { width: colQtyX - colDescX - 12 });
      doc.text(line.description, colDescX, y, { width: colQtyX - colDescX - 12 });
      doc.font("Helvetica").fontSize(9.5).fillColor(C.muted);
      doc.text(String(line.quantity), colQtyX, y, { lineBreak: false, width: 50, align: "right" });
      doc.text(moneyFr(line.unitPrice), colPriceX, y, { lineBreak: false, width: 60, align: "right" });
      doc.font("Helvetica-Bold").fillColor(C.ink).text(moneyFr(lineTotal), colTotalX, y, { lineBreak: false, width: 70, align: "right" });
      y += Math.max(descHeight, 14) + 8;
      doc.moveTo(margin, y - 2).lineTo(margin + innerW, y - 2).strokeColor(C.ruleSoft).lineWidth(0.4).stroke();
    }

    y += 14;

    // ── TOTALS (right column) ────────────────────────────────────────────────
    const totalsX = margin + innerW - 240;
    const totalsW = 240;
    const labelW = 150;
    const valueX = totalsX + labelW;
    const valueW = totalsW - labelW;

    const drawRow = (label: string, value: string, bold = false, accent = false) => {
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").fontSize(bold ? 10.5 : 9).fillColor(bold ? C.navy : C.muted)
        .text(label, totalsX, y, { width: labelW, lineBreak: false });
      doc.font("Helvetica-Bold").fontSize(bold ? 11.5 : 9.5).fillColor(bold ? C.navy : C.ink)
        .text(value, valueX, y, { width: valueW, align: "right", lineBreak: false });
      y += bold ? 22 : 16;
      if (accent) {
        doc.moveTo(totalsX, y - 6).lineTo(totalsX + totalsW, y - 6).strokeColor(C.navy).lineWidth(0.8).stroke();
        y += 4;
      }
    };

    drawRow("Total HT", moneyFr(data.totalHt));
    drawRow("Total TTC", moneyFr(data.totalHt), true, true);
    if (data.type === "devis" && data.depositAmount && data.depositAmount > 0) {
      drawRow(`Acompte ${data.depositPercent ?? 30} % à la commande`, moneyFr(data.depositAmount));
      drawRow("Solde à la livraison finale", moneyFr(data.totalHt - data.depositAmount));
    }
    doc.font("Helvetica-Oblique").fontSize(7.5).fillColor(C.faint)
      .text("TVA non applicable, art. 293 B du CGI.", totalsX, y, { width: totalsW, align: "right", lineBreak: false });

    y += 30;

    // ── PAYMENT (facture only) ───────────────────────────────────────────────
    if (data.type === "facture") {
      doc.font("Helvetica-Bold").fontSize(9).fillColor(C.navy)
        .text("RÈGLEMENT", margin, y, { lineBreak: false, characterSpacing: 0.8 });
      doc.moveTo(margin, y + 14).lineTo(margin + 60, y + 14).strokeColor(C.accent).lineWidth(0.8).stroke();
      y += 22;
      doc.font("Helvetica").fontSize(9).fillColor(C.muted);
      const payText = data.paymentMethod
        ? `Mode de règlement : ${data.paymentMethod}.`
        : "Mode de règlement : Virement bancaire (IBAN transmis sur demande), PayPal ou carte bancaire.";
      doc.text(payText, margin, y, { width: innerW });
      y = doc.y + 4;
      doc.text(`Coordonnées bancaires (RIB) communiquées sur demande via WhatsApp sécurisé : ${COMPANY.phone}.`, margin, y, { width: innerW });
      y = doc.y + 16;
    }

    // ── NOTES ────────────────────────────────────────────────────────────────
    if (data.notes) {
      doc.font("Helvetica-Bold").fontSize(9).fillColor(C.navy)
        .text("NOTE", margin, y, { lineBreak: false, characterSpacing: 0.8 });
      doc.moveTo(margin, y + 14).lineTo(margin + 30, y + 14).strokeColor(C.accent).lineWidth(0.8).stroke();
      y += 22;
      doc.font("Helvetica").fontSize(9).fillColor(C.muted).text(data.notes, margin, y, { width: innerW });
      doc.y = doc.y + 6;
    } else {
      doc.y = y;
    }

    // ── SIGNATURES (devis) ───────────────────────────────────────────────────
    drawSignatureBlock(doc, pageW, margin, { type: data.type, date: data.date });

    // ── FOOTER on all pages ──────────────────────────────────────────────────
    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);
      drawFooter(doc, pageW, margin);
    }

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
      margins: { top: 110, bottom: 60, left: 56, right: 56 },
      info: { Title: opts.title, Author: `${COMPANY.name} — ${COMPANY.brand}` },
    });
    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const pageW = 595;
    const margin = 56;
    const innerW = pageW - margin * 2;

    drawHeader(doc, pageW, margin);

    doc.x = margin;
    doc.y = 124;

    // Title
    doc.font("Helvetica-Bold").fontSize(16).fillColor(C.navy)
      .text(opts.title, { align: "center", width: innerW });
    doc.moveDown(0.3);
    doc.font("Helvetica").fontSize(9).fillColor(C.muted)
      .text(`Fait le ${opts.date}`, { align: "center", width: innerW });
    doc.moveDown(1.2);

    // Render markdown-ish content
    const lines = opts.contentMarkdown.split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.startsWith("## ")) {
        doc.moveDown(0.6);
        doc.font("Helvetica-Bold").fontSize(13).fillColor(C.navy).text(line.slice(3));
        doc.moveDown(0.2);
        doc.moveTo(margin, doc.y).lineTo(margin + 40, doc.y).strokeColor(C.accent).lineWidth(0.8).stroke();
        doc.moveDown(0.6);
      } else if (line.startsWith("### ")) {
        doc.moveDown(0.5);
        doc.font("Helvetica-Bold").fontSize(10.5).fillColor(C.navy).text(line.slice(4));
        doc.moveDown(0.2);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        doc.font("Helvetica").fontSize(10).fillColor(C.ink).text("•  " + line.slice(2), { indent: 12 });
      } else if (line.length === 0) {
        doc.moveDown(0.4);
      } else {
        const segments = line.split(/(\*\*[^*]+\*\*)/g);
        for (const seg of segments) {
          if (!seg) continue;
          const isBold = seg.startsWith("**") && seg.endsWith("**");
          const text = isBold ? seg.slice(2, -2) : seg;
          doc.font(isBold ? "Helvetica-Bold" : "Helvetica").fontSize(10).fillColor(C.ink);
          doc.text(text, { continued: !(seg === segments[segments.length - 1]) });
        }
        if (segments.length === 0) doc.text("");
      }
    }

    // Signatures
    doc.moveDown(2);
    if (doc.y > doc.page.height - 200) {
      doc.addPage();
      drawHeader(doc, pageW, margin);
      doc.y = 124;
    }
    let y = doc.y;
    doc.font("Helvetica-Bold").fontSize(10).fillColor(C.navy)
      .text("Fait en deux exemplaires originaux", margin, y, { width: innerW, align: "center", lineBreak: false });
    y += 24;
    const colW = (innerW - 24) / 2;
    // prestataire
    doc.font("Helvetica-Bold").fontSize(9).fillColor(C.ink)
      .text("Le prestataire", margin, y, { lineBreak: false, width: colW });
    doc.font("Helvetica").fontSize(8.5).fillColor(C.muted)
      .text(`${COMPANY.name}`, margin, y + 12, { lineBreak: false, width: colW })
      .text(`Fait à Canet-en-Roussillon, le ${opts.date}`, margin, y + 24, { lineBreak: false, width: colW });
    doc.font("Helvetica-Oblique").fontSize(13).fillColor(C.navy)
      .text(COMPANY.name, margin, y + 44, { lineBreak: false, width: colW });
    doc.moveTo(margin, y + 76).lineTo(margin + colW - 8, y + 76).strokeColor(C.rule).lineWidth(0.6).stroke();
    doc.font("Helvetica").fontSize(7).fillColor(C.faint)
      .text("Signature", margin, y + 80, { lineBreak: false, width: colW });

    // client
    const rx = margin + colW + 24;
    doc.font("Helvetica-Bold").fontSize(9).fillColor(C.ink)
      .text("Le client", rx, y, { lineBreak: false, width: colW });
    doc.font("Helvetica").fontSize(8.5).fillColor(C.muted)
      .text(`${opts.clientName}`, rx, y + 12, { lineBreak: false, width: colW })
      .text("Mention manuscrite : « Lu et approuvé »", rx, y + 24, { lineBreak: false, width: colW })
      .text("Date et lieu :", rx, y + 48, { lineBreak: false, width: colW });
    doc.moveTo(rx, y + 76).lineTo(rx + colW - 8, y + 76).strokeColor(C.rule).lineWidth(0.6).stroke();
    doc.font("Helvetica").fontSize(7).fillColor(C.faint)
      .text("Signature précédée de la mention", rx, y + 80, { lineBreak: false, width: colW });

    // Footer + page numbers
    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);
      drawFooter(doc, pageW, margin);
      doc.font("Helvetica").fontSize(7).fillColor(C.faint)
        .text(`Page ${i + 1} / ${range.count}`,
          margin, doc.page.height - 30, { align: "right", width: innerW, lineBreak: false });
    }

    doc.end();
  });
}

export function buildNumber(prefix: "DEV" | "FAC"): string {
  const d = new Date();
  const yymmdd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rnd = Math.floor(100 + Math.random() * 900);
  return `${prefix}${yymmdd}-${rnd}`;
}

export function fmtDateFr(d: Date = new Date()): string {
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
}

export function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}
