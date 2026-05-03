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
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #0277BD 0%, #29D5F8 100%); padding: 32px 40px; border-radius: 16px 16px 0 0; text-align: center;">
        <p style="color: #ffffff; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 8px; opacity: 0.85;">Service académique d'excellence</p>
        <h1 style="color: #fff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.3px;">Rédacteur Mémoire</h1>
        <p style="color: rgba(255,255,255,0.7); font-size: 12px; margin: 6px 0 0;">redacteurmemoire.com · Paris, France</p>
      </div>
      <div style="background: #fff; padding: 36px 40px; border-left: 1px solid #e8ecf0; border-right: 1px solid #e8ecf0;">
        ${content}
      </div>
      <div style="background: #0277BD; padding: 20px 40px; border-radius: 0 0 16px 16px; text-align: center;">
        <p style="color: rgba(255,255,255,0.6); font-size: 11px; margin: 0;">© ${new Date().getFullYear()} ${SITE_NAME} · 10 Rue Penthièvre, Paris 75008 · <a href="mailto:redaction@redacteurmemoire.com" style="color: #29D5F8; text-decoration: none;">redaction@redacteurmemoire.com</a></p>
      </div>
    </div>`;
}

function email1_notification(data: { name: string; email: string; phone?: string; countryCode?: string; service?: string; message: string }): string {
  const phoneDisplay = data.phone
    ? (data.countryCode ? `<strong style="color: #0277BD; background: #fef3c7; padding: 2px 8px; border-radius: 6px; font-size: 14px;">${data.countryCode}</strong> ${data.phone.replace(data.countryCode || "", "").trim()}` : data.phone)
    : "";
  return emailBase(`
    <div style="background: #fffbeb; border-left: 4px solid #0277BD; padding: 16px 20px; border-radius: 8px; margin-bottom: 24px;">
      <p style="margin: 0; font-size: 15px; font-weight: 600; color: #0277BD;">📬 Nouvelle demande reçue</p>
      <p style="margin: 4px 0 0; font-size: 13px; color: #6b7280;">Reçue le ${new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}</p>
    </div>
    <table style="border-collapse: collapse; width: 100%; margin-bottom: 24px;">
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; width: 140px; color: #0277BD; font-size: 13px;">Nom</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.name}</td></tr>
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0277BD; font-size: 13px;">Email</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;"><a href="mailto:${data.email}" style="color: #0277BD;">${data.email}</a></td></tr>
      ${data.phone ? `<tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0277BD; font-size: 13px;">Téléphone${data.countryCode ? ' (avec indicatif)' : ''}</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;"><a href="tel:${data.phone}" style="color: #0277BD; text-decoration: none;">${phoneDisplay}</a></td></tr>` : ""}
      ${data.service ? `<tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0277BD; font-size: 13px;">Prestation</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.service}</td></tr>` : ""}
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; vertical-align: top; color: #0277BD; font-size: 13px;">Message</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.message.replace(/\n/g, "<br>")}</td></tr>
    </table>
  `);
}

function email2_confirmation(name: string, service: string, wantsCallback: boolean): string {
  const firstName = name.split(" ")[0];
  const callbackLine = wantsCallback
    ? `Notre équipe vous <strong>contactera personnellement par téléphone dans les 24h</strong> pour discuter de votre projet et répondre à toutes vos questions.`
    : `Notre équipe va <strong>étudier votre demande et vous contactera dans les meilleurs délais</strong> pour discuter de votre projet et vous proposer un accompagnement personnalisé.`;
  return emailBase(`
    <h2 style="color: #0277BD; font-size: 22px; margin: 0 0 8px;">Bonjour ${firstName},</h2>
    <p style="color: #6b7280; font-size: 14px; margin: 0 0 24px; font-style: italic;">Demande bien reçue ✅</p>

    <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
      Merci pour votre confiance ! Nous avons bien reçu votre demande concernant votre <strong>${service || "projet académique"}</strong>.
    </p>

    <div style="background: #eff6ff; border-radius: 14px; padding: 20px 24px; margin-bottom: 24px;">
      <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.7;">
        ${callbackLine}
      </p>
    </div>

    <div style="background: #f0fdf4; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px;">
      <p style="margin: 0 0 8px; font-weight: 600; color: #166534; font-size: 14px;">💬 Vous préférez WhatsApp ?</p>
      <p style="margin: 0; color: #374151; font-size: 13px;">N'hésitez pas à nous écrire directement sur <a href="https://wa.me/33661956495" style="color: #16a34a; font-weight: 600;">+33 6 61 95 64 95</a> pour un échange plus rapide.</p>
    </div>

    <div style="text-align: center; padding-top: 8px;">
      <a href="https://wa.me/33661956495" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 14px 32px; border-radius: 10px; font-weight: 700; font-size: 15px; margin-bottom: 12px;">Nous contacter sur WhatsApp</a>
      <p style="color: #9ca3af; font-size: 12px; margin: 0;">À très vite,<br>L'équipe Rédacteur Mémoire</p>
    </div>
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

router.post("/contact", async (req, res) => {
  const parsed = SendContactMessageBody.safeParse(req.body);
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

  const callbackNote = wantsCallback ? " [📞 RAPPEL DEMANDÉ]" : "";
  sendEmail(transporter, {
    to: RECIPIENT_EMAIL,
    replyTo: email,
    from: `"${SITE_NAME} - Contact" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
    subject: `📬 [Nouvelle demande]${callbackNote} ${service || "Contact"} — ${name}`,
    html: email1_notification({ name, email, phone, countryCode, service, message: cleanMessage }),
  }).catch((err) => console.error("[SMTP] Notification email error:", err));

  sendEmail(transporter, {
    to: email,
    subject: `✅ Demande bien reçue — ${SITE_NAME}`,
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
