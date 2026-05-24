import { Router, type IRouter } from "express";
import { SendContactMessageBody } from "@workspace/api-zod";
import nodemailer from "nodemailer";
import { generatePdf, buildDevisNumber, formatDate, addDays, type DevisData } from "../utils/generatePdf.js";
import { db, contactMessages } from "@workspace/db";

const router: IRouter = Router();

const RECIPIENT_EMAIL = "redaction@redacteurmemoire.com";
const SITE_NAME = "Rédacteur Mémoire";

function createTransporter() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return nodemailer.createTransport({
    sendmail: true,
    newline: "unix",
    path: "/usr/sbin/sendmail",
  });
}

function emailBase(content: string): string {
  return `
    <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 600px; margin: 0 auto; background: #ffffff; color: #1a1a1a;">
      <div style="padding: 36px 40px 28px; border-bottom: 1px solid #d8d8d8;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 400; letter-spacing: 0.5px; color: #1a1a1a;">Rédacteur Mémoire</h1>
        <p style="margin: 6px 0 0; font-size: 12px; color: #6b6b6b; letter-spacing: 0.3px; font-family: Arial, sans-serif;">Rédaction académique — Paris</p>
      </div>
      <div style="padding: 32px 40px;">
        ${content}
      </div>
      <div style="padding: 20px 40px 28px; border-top: 1px solid #d8d8d8;">
        <p style="margin: 0; font-size: 11px; color: #8a8a8a; line-height: 1.6; font-family: Arial, sans-serif;">
          ${SITE_NAME} · 10 rue Penthièvre, 75008 Paris<br>
          <a href="mailto:redaction@redacteurmemoire.com" style="color: #8a8a8a; text-decoration: underline;">redaction@redacteurmemoire.com</a> · <a href="https://www.redacteurmemoire.com" style="color: #8a8a8a; text-decoration: underline;">redacteurmemoire.com</a>
        </p>
      </div>
    </div>`;
}

function email1_notification(data: { name: string; email: string; phone?: string; countryCode?: string; service?: string; message: string }): string {
  const phoneDisplay = data.phone
    ? (data.countryCode ? `<span style="color: #1a1a1a;">${data.countryCode}</span> ${data.phone.replace(data.countryCode || "", "").trim()}` : data.phone)
    : "";
  const labelStyle = `padding: 12px 16px; border-bottom: 1px solid #ececec; font-weight: 400; width: 140px; color: #6b6b6b; font-size: 13px; vertical-align: top; font-family: Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.5px;`;
  const valueStyle = `padding: 12px 16px; border-bottom: 1px solid #ececec; font-size: 14px; color: #1a1a1a; font-family: Arial, sans-serif; line-height: 1.6;`;
  return emailBase(`
    <p style="margin: 0 0 4px; font-size: 13px; color: #6b6b6b; font-family: Arial, sans-serif; text-transform: uppercase; letter-spacing: 1px;">Nouvelle demande</p>
    <p style="margin: 0 0 28px; font-size: 13px; color: #8a8a8a; font-family: Arial, sans-serif;">Reçue le ${new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}</p>

    <table style="border-collapse: collapse; width: 100%; border-top: 1px solid #ececec;">
      <tr><td style="${labelStyle}">Nom</td><td style="${valueStyle}">${data.name}</td></tr>
      <tr><td style="${labelStyle}">Email</td><td style="${valueStyle}"><a href="mailto:${data.email}" style="color: #1a1a1a; text-decoration: underline;">${data.email}</a></td></tr>
      ${data.phone ? `<tr><td style="${labelStyle}">Téléphone</td><td style="${valueStyle}"><a href="tel:${data.phone}" style="color: #1a1a1a; text-decoration: none;">${phoneDisplay}</a></td></tr>` : ""}
      ${data.service ? `<tr><td style="${labelStyle}">Prestation</td><td style="${valueStyle}">${data.service}</td></tr>` : ""}
      <tr><td style="${labelStyle}">Message</td><td style="${valueStyle}">${data.message.replace(/\n/g, "<br>")}</td></tr>
    </table>
  `);
}

function email2_confirmation(name: string, service: string, wantsCallback: boolean): string {
  const firstName = name.split(" ")[0];
  const callbackLine = wantsCallback
    ? `Notre équipe vous contactera par téléphone dans les vingt-quatre heures afin d'échanger sur votre projet.`
    : `Notre équipe étudie votre demande et reviendra vers vous dans les meilleurs délais avec une proposition d'accompagnement personnalisée.`;
  return emailBase(`
    <p style="margin: 0 0 24px; font-size: 17px; color: #1a1a1a; line-height: 1.6;">Bonjour ${firstName},</p>

    <p style="margin: 0 0 18px; color: #1a1a1a; font-size: 15px; line-height: 1.75; font-family: Arial, sans-serif;">
      Nous accusons réception de votre demande${service ? ` concernant <span style="color: #1a1a1a;">${service.toLowerCase()}</span>` : ""} et vous en remercions.
    </p>

    <p style="margin: 0 0 28px; color: #1a1a1a; font-size: 15px; line-height: 1.75; font-family: Arial, sans-serif;">
      ${callbackLine}
    </p>

    <div style="border-top: 1px solid #ececec; border-bottom: 1px solid #ececec; padding: 20px 0; margin-bottom: 28px;">
      <p style="margin: 0 0 6px; font-size: 12px; color: #6b6b6b; font-family: Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.8px;">Réponse immédiate</p>
      <p style="margin: 0; font-size: 14px; color: #1a1a1a; line-height: 1.7; font-family: Arial, sans-serif;">
        Pour un échange plus rapide, vous pouvez nous joindre sur WhatsApp au <a href="https://wa.me/33661956495" style="color: #1a1a1a; text-decoration: underline;">+33 6 61 95 64 95</a>.
      </p>
    </div>

    <p style="margin: 0; color: #1a1a1a; font-size: 15px; line-height: 1.6; font-family: Arial, sans-serif;">
      Cordialement,<br>
      <span style="color: #6b6b6b;">L'équipe Rédacteur Mémoire</span>
    </p>
  `);
}

async function sendEmail(transporter: nodemailer.Transporter, options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  from?: string;
  attachments?: Array<{ filename: string; content: Buffer; contentType?: string }>;
}) {
  try {
    await transporter.sendMail({
      from: options.from ?? `"${SITE_NAME}" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
      to: options.to,
      replyTo: options.replyTo ?? RECIPIENT_EMAIL,
      subject: options.subject,
      html: options.html,
      attachments: options.attachments ?? [],
    });
  } catch (err) {
    console.error(`Email send error (to ${options.to}):`, err);
  }
}

// ─── Anti-spam helpers ────────────────────────────────────────────────────────
function looksLikeGibberish(s: string): boolean {
  if (!s) return false;
  const trimmed = s.trim();
  if (trimmed.length < 3) return false;
  const letters = trimmed.replace(/[^a-zA-ZÀ-ÿ]/g, "");
  if (letters.length < 4) return false;
  const vowels = (letters.match(/[aeiouyàâäéèêëîïôöùûüAEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜ]/g) || []).length;
  const vowelRatio = vowels / letters.length;
  // Texte humain : ratio voyelles ~ 35-50%. < 18% = quasi sûr du charabia.
  if (vowelRatio < 0.18) return true;
  // Suite de 6+ consonnes d'affilée = charabia
  if (/[^aeiouyàâäéèêëîïôöùûüAEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜ\s\d\W]{6,}/.test(trimmed)) return true;
  return false;
}

function silentDrop(res: import("express").Response, reason: string) {
  console.warn(`[CONTACT/spam] dropped: ${reason}`);
  // Réponse 200 normale pour ne pas signaler au bot qu'il a été détecté
  res.json({ success: true, message: "Votre demande a bien été envoyée. Notre équipe vous contactera dans les meilleurs délais." });
}

router.post("/contact", async (req, res) => {
  // ─── Anti-spam: honeypot, timing, charabia ─────────────────────────────────
  const body = req.body ?? {};
  const honeypot = typeof body._hp === "string" ? body._hp : "";
  const submittedAt = typeof body._ts === "number" && Number.isFinite(body._ts) ? body._ts : 0;
  const now = Date.now();
  const elapsedMs = now - submittedAt;
  // _ts valide = entre maintenant - 6h et maintenant + 5s
  const tsValid = submittedAt > 0 && submittedAt <= now + 5000 && elapsedMs <= 6 * 60 * 60 * 1000;

  if (honeypot.trim().length > 0) return silentDrop(res, "honeypot filled");
  if (!tsValid) return silentDrop(res, `_ts missing or invalid (got ${body._ts})`);
  if (elapsedMs < 3000) return silentDrop(res, `submitted in ${elapsedMs}ms (< 3s)`);
  if (typeof body.name === "string" && looksLikeGibberish(body.name)) return silentDrop(res, "name gibberish");
  if (typeof body.message === "string" && looksLikeGibberish(body.message)) return silentDrop(res, "message gibberish");
  if (typeof body.phone === "string" && body.phone.length > 0) {
    const phoneDigits = body.phone.replace(/\D/g, "");
    if (phoneDigits.length < 6 || phoneDigits.length > 18) return silentDrop(res, "phone length invalid");
  }

  // Strip helper fields before schema validation (they're not in the OpenAPI schema)
  const { _hp: _h, _ts: _t, pages, ...cleanBody } = body;
  const parsed = SendContactMessageBody.safeParse(cleanBody);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides. Veuillez vérifier les champs." });
    return;
  }

  const { name, email, phone, message, service } = parsed.data;
  const wantsCallback = message.startsWith("[📞 DEMANDE DE RAPPEL");
  const cleanMessage = wantsCallback ? message.replace(/^\[📞 DEMANDE DE RAPPEL TÉLÉPHONIQUE\]\n\n/, "") : message;

  // Extract country code from phone (must start with +XX or +XXX)
  let countryCode: string | undefined;
  if (phone) {
    const match = phone.match(/^(\+\d{1,4})/);
    if (match) countryCode = match[1];
  }

  res.json({ success: true, message: "Votre demande a bien été envoyée. Notre équipe vous contactera dans les meilleurs délais." });

  // Persist message for admin dashboard (best-effort, never blocks the response)
  db.insert(contactMessages).values({
    name,
    email,
    phone: phone || null,
    service: service || null,
    message: cleanMessage,
    wantsCallback: wantsCallback ? "true" : "false",
    status: "new",
  }).catch((err) => console.error("[DB] contactMessages insert error:", err));

  const transporter = createTransporter();

  const callbackNote = wantsCallback ? " [Rappel demandé]" : "";
  sendEmail(transporter, {
    to: RECIPIENT_EMAIL,
    replyTo: email,
    from: `"${SITE_NAME} - Contact" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
    subject: `Nouvelle demande${callbackNote} — ${service || "Contact"} — ${name}`,
    html: email1_notification({ name, email, phone, countryCode, service, message: cleanMessage }),
  }).catch((err) => console.error("[SMTP] Notification email error:", err));

  sendEmail(transporter, {
    to: email,
    subject: `Votre demande — ${SITE_NAME}`,
    html: email2_confirmation(name, service ?? "", wantsCallback),
  }).catch((err) => console.error("[SMTP] Confirmation email error:", err));
});

// ─── Route: Générer un devis ou facture PDF à la demande ──────────────────────
router.post("/devis", async (req, res) => {
  const {
    type = "devis",
    name,
    email,
    phone,
    address,
    service,
    description,
    pages,
    unitPrice = 30,
    acompte,
    notes,
    number,
    clientSignature,
    companySignature,
    companyStamp,
  } = req.body;

  if (!name || !email) {
    res.status(400).json({ error: "Nom et email sont requis." });
    return;
  }

  const today = new Date();
  const devisData: DevisData = {
    type: type === "facture" ? "facture" : "devis",
    number: number || buildDevisNumber(),
    date: formatDate(today),
    validUntil: type === "devis" ? formatDate(addDays(today, 30)) : undefined,
    client: { name, email, phone, address },
    service: service || "Rédaction de mémoire / Travaux académiques",
    description: description || "Prestation de rédaction académique personnalisée",
    pages: Number(pages) || 50,
    unitPrice: Number(unitPrice) || 30,
    acompte: acompte ? Number(acompte) : undefined,
    notes,
    clientSignature: typeof clientSignature === "string" ? clientSignature : undefined,
    companySignature: typeof companySignature === "string" ? companySignature : undefined,
    companyStamp: typeof companyStamp === "string" ? companyStamp : undefined,
  };

  try {
    const pdfBuffer = await generatePdf(devisData);
    const docLabel = type === "facture" ? "Facture" : "Devis";
    const fileName = `${docLabel}-${devisData.number}-${name.replace(/\s+/g, "_")}.pdf`;
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("Content-Length", pdfBuffer.length);
    res.send(pdfBuffer);
  } catch (err) {
    console.error("PDF generation error:", err);
    res.status(500).json({ error: "Erreur lors de la génération du PDF." });
  }
});

export default router;
