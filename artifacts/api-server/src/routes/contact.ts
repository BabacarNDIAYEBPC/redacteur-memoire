import { Router, type IRouter } from "express";
import { SendContactMessageBody } from "@workspace/api-zod";
import nodemailer from "nodemailer";
import { generatePdf, buildDevisNumber, formatDate, addDays, type DevisData } from "../utils/generatePdf.js";
import { sendWhatsAppMessage } from "../services/whatsapp.js";

const router: IRouter = Router();

const RECIPIENT_EMAIL = "redaction@redacteurmemoire.com";
const SITE_NAME = "Rédacteur Mémoire";
const SITE_URL = "https://redacteurmemoire.com";

const WA_TEMPLATE = encodeURIComponent(`Bonjour,

Merci d'avoir choisi notre accompagnement pour vos projets de mémoire, thèse, VAE ou TFE infirmier. Notre équipe est là pour vous guider.

Pour une aide personnalisée, pourriez-vous préciser votre sujet, le nombre de pages et le délai souhaité ? Forts d'une expérience avec plus de 500 étudiants, nous sommes déterminés à assurer votre réussite.

Hâte de participer à votre succès académique.`);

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

function cleanPhone(phone: string): string {
  return phone.replace(/[\s\-().+]/g, "");
}

function emailBase(content: string): string {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #0f2862 0%, #1a3d8a 100%); padding: 32px 40px; border-radius: 16px 16px 0 0; text-align: center;">
        <p style="color: #c8a951; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 8px;">Service académique d'excellence</p>
        <h1 style="color: #fff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.3px;">Rédacteur Mémoire</h1>
        <p style="color: rgba(255,255,255,0.6); font-size: 12px; margin: 6px 0 0;">redacteurmemoire.com · Paris, France</p>
      </div>
      <div style="background: #fff; padding: 36px 40px; border-left: 1px solid #e8ecf0; border-right: 1px solid #e8ecf0;">
        ${content}
      </div>
      <div style="background: #0f2862; padding: 20px 40px; border-radius: 0 0 16px 16px; text-align: center;">
        <p style="color: rgba(255,255,255,0.5); font-size: 11px; margin: 0;">© ${new Date().getFullYear()} ${SITE_NAME} · 10 Rue Penthièvre, Paris 75008 · <a href="mailto:redaction@redacteurmemoire.com" style="color: #c8a951; text-decoration: none;">redaction@redacteurmemoire.com</a></p>
      </div>
    </div>`;
}

function email1_notification(data: { name: string; email: string; phone?: string; service?: string; message: string; waLink: string | null }): string {
  return emailBase(`
    <div style="background: #fffbeb; border-left: 4px solid #c8a951; padding: 16px 20px; border-radius: 8px; margin-bottom: 24px;">
      <p style="margin: 0; font-size: 15px; font-weight: 600; color: #0f2862;">📬 Nouvelle demande reçue</p>
      <p style="margin: 4px 0 0; font-size: 13px; color: #6b7280;">Reçue le ${new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}</p>
    </div>
    <table style="border-collapse: collapse; width: 100%; margin-bottom: 24px;">
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; width: 140px; color: #0f2862; font-size: 13px;">Nom</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.name}</td></tr>
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0f2862; font-size: 13px;">Email</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;"><a href="mailto:${data.email}" style="color: #0f2862;">${data.email}</a></td></tr>
      ${data.phone ? `<tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0f2862; font-size: 13px;">Téléphone</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;"><a href="tel:${data.phone}" style="color: #0f2862;">${data.phone}</a></td></tr>` : ""}
      ${data.service ? `<tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; color: #0f2862; font-size: 13px;">Prestation</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.service}</td></tr>` : ""}
      <tr><td style="padding: 10px 14px; border: 1px solid #e8ecf0; background: #f8f9fa; font-weight: 600; vertical-align: top; color: #0f2862; font-size: 13px;">Message</td><td style="padding: 10px 14px; border: 1px solid #e8ecf0; font-size: 14px;">${data.message.replace(/\n/g, "<br>")}</td></tr>
    </table>
    ${data.waLink ? `
    <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 12px; padding: 20px 24px; text-align: center;">
      <p style="margin: 0 0 14px; color: #15803d; font-size: 14px; font-weight: 600;">📱 Répondre immédiatement par WhatsApp</p>
      <a href="${data.waLink}" target="_blank" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 700; font-size: 15px;">💬 Ouvrir WhatsApp → ${data.phone}</a>
      <p style="margin: 10px 0 0; color: #6b7280; font-size: 11px;">Message de bienvenue pré-rempli, prêt à envoyer en 1 clic</p>
    </div>` : ""}
  `);
}

function email2_welcome(name: string, service: string, devisNum: string, wantsCallback: boolean): string {
  const firstName = name.split(" ")[0];
  const callbackBlock = wantsCallback
    ? `<div style="background: #f0fdf4; border: 2px solid #86efac; border-radius: 14px; padding: 24px 28px; margin-bottom: 24px; text-align: center;">
        <p style="font-size: 32px; margin: 0 0 8px;">📞</p>
        <p style="margin: 0 0 8px; font-weight: 700; color: #166534; font-size: 16px;">Babacar va vous appeler dans les 24h</p>
        <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6;">
          Notre expert vous contactera personnellement pour répondre à toutes vos questions, 
          affiner votre projet et convenir ensemble des modalités de démarrage.
        </p>
      </div>`
    : `<div style="background: #eff6ff; border-radius: 14px; padding: 20px 24px; margin-bottom: 24px; text-align: center;">
        <p style="margin: 0 0 10px; color: #374151; font-size: 14px; line-height: 1.6;">
          Une question sur votre devis ? Nous sommes disponibles immédiatement sur WhatsApp ou par email.
        </p>
        <a href="https://wa.me/33661956495" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 700; font-size: 14px;">💬 Nous rejoindre sur WhatsApp</a>
      </div>`;
  return emailBase(`
    <h2 style="color: #0f2862; font-size: 22px; margin: 0 0 8px;">Bonjour ${firstName}, votre devis est prêt ✅</h2>
    <p style="color: #6b7280; font-size: 14px; margin: 0 0 24px; font-style: italic;">Devis n° ${devisNum} — ${service || "Projet académique"}</p>

    <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
      Merci pour votre confiance. <strong>Votre devis personnalisé est joint à cet email</strong> (PDF). 
      Vous y trouverez le détail complet de notre accompagnement pour votre <strong>${service || "projet académique"}</strong>.
    </p>

    ${callbackBlock}

    <div style="background: #eff6ff; border-radius: 12px; padding: 20px 24px; margin-bottom: 24px;">
      <p style="margin: 0 0 10px; font-weight: 700; color: #0f2862; font-size: 14px;">Ce que contient votre devis :</p>
      <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 2.2;">
        <li>Le tarif détaillé pour <strong>${service || "votre projet"}</strong></li>
        <li>Les modalités de paiement (acompte 30%)</li>
        <li>Les délais de livraison garantis</li>
        <li>Les conditions de confidentialité et droits d'auteur</li>
      </ul>
    </div>

    <div style="background: #fafafa; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px;">
      <p style="margin: 0 0 6px; font-weight: 600; color: #0f2862; font-size: 14px;">Vous préférez ne pas attendre ?</p>
      <p style="margin: 0; color: #374151; font-size: 13px;">Contactez directement Babacar sur WhatsApp pour démarrer immédiatement.</p>
    </div>

    <div style="background: #f0fdf4; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px; display: flex; align-items: flex-start; gap: 12px;">
      <span style="font-size: 22px;">💬</span>
      <div>
        <p style="margin: 0 0 6px; font-weight: 600; color: #166534; font-size: 14px;">Vous préférez WhatsApp ?</p>
        <p style="margin: 0; color: #374151; font-size: 13px;">Envoyez-nous ces éléments directement sur <a href="https://wa.me/33661956495" style="color: #16a34a; font-weight: 600;">+33 6 61 95 64 95</a> — nous vous répondons rapidement !</p>
      </div>
    </div>

    <div style="text-align: center; padding-top: 8px;">
      <a href="https://wa.me/33661956495" style="display: inline-block; background: #0f2862; color: white; text-decoration: none; padding: 14px 32px; border-radius: 10px; font-weight: 700; font-size: 15px; margin-bottom: 12px;">Nous contacter sur WhatsApp</a>
      <p style="color: #9ca3af; font-size: 12px; margin: 0;">ou répondez directement à cet email — Babacar vous répondra personnellement.</p>
    </div>
  `);
}

function email3_proposal(name: string, service: string): string {
  const firstName = name.split(" ")[0];
  return emailBase(`
    <h2 style="color: #0f2862; font-size: 20px; margin: 0 0 6px;">Votre proposition tarifaire, ${firstName} 📄</h2>
    <p style="color: #6b7280; font-size: 13px; margin: 0 0 28px;">Transparence totale sur nos tarifs et conditions</p>

    <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 24px;">
      Nous avons analysé votre demande pour <strong>${service || "votre projet"}</strong>. Voici notre grille tarifaire claire et sans surprise.
    </p>

    <div style="border: 2px solid #0f2862; border-radius: 14px; overflow: hidden; margin-bottom: 28px;">
      <div style="background: #0f2862; padding: 16px 24px;">
        <p style="color: #c8a951; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px;">Tarification</p>
        <p style="color: #fff; font-size: 20px; font-weight: 700; margin: 0;">30 € <span style="font-size: 14px; font-weight: 400; color: rgba(255,255,255,0.7)">/ page rédigée</span></p>
      </div>
      <div style="padding: 20px 24px; background: #fff;">
        <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 2;">
          <li>Rédaction 100% originale, sans plagiat garanti (&lt; 5%)</li>
          <li>Rapport anti-plagiat Unicheck inclus</li>
          <li>Livraisons partielles pour validation étape par étape</li>
          <li>Corrections illimitées jusqu'à votre satisfaction</li>
          <li>Confidentialité absolue — cession totale des droits d'auteur</li>
          <li>Accompagnement jusqu'à la soutenance</li>
        </ul>
      </div>
    </div>

    <div style="background: #fafafa; border-radius: 10px; padding: 18px 22px; margin-bottom: 28px; border: 1px solid #e8ecf0;">
      <p style="margin: 0 0 10px; font-weight: 700; color: #0f2862; font-size: 14px;">💳 Modalités de paiement</p>
      <ul style="margin: 0; padding-left: 18px; color: #374151; font-size: 13px; line-height: 2;">
        <li><strong>Acompte de 30%</strong> au démarrage pour sécuriser votre place</li>
        <li>Solde à la livraison finale</li>
        <li>Virement bancaire / PayPal / Carte bancaire acceptés</li>
        <li>Les coordonnées bancaires sont transmises par WhatsApp sécurisé</li>
      </ul>
    </div>

    <div style="text-align: center;">
      <a href="https://wa.me/33661956495" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 14px 32px; border-radius: 10px; font-weight: 700; font-size: 15px; margin-bottom: 10px;">💬 Valider mon projet sur WhatsApp</a>
      <br>
      <a href="mailto:redaction@redacteurmemoire.com" style="color: #0f2862; font-size: 13px;">ou répondre à cet email</a>
    </div>
  `);
}

function email4_followup(name: string, service: string): string {
  const firstName = name.split(" ")[0];
  return emailBase(`
    <h2 style="color: #0f2862; font-size: 20px; margin: 0 0 6px;">Avez-vous eu le temps d'y réfléchir, ${firstName} ? 🎓</h2>
    <p style="color: #6b7280; font-size: 13px; margin: 0 0 28px;">Votre réussite académique est notre priorité</p>

    <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
      Nous voulions simplement prendre des nouvelles concernant votre projet <strong>${service || "académique"}</strong>. 
      Babacar est disponible et prêt à démarrer — les places sont limitées et nous voulons nous assurer que vous puissiez bénéficier du meilleur accompagnement dans les délais.
    </p>

    <div style="background: #fffbeb; border: 1px solid #f59e0b; border-radius: 12px; padding: 20px 24px; margin-bottom: 24px;">
      <p style="margin: 0 0 12px; font-weight: 700; color: #b45309; font-size: 14px;">⏰ Pourquoi démarrer maintenant ?</p>
      <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 2.1;">
        <li>Les délais académiques n'attendent pas</li>
        <li>Plus vous démarrez tôt, plus le travail sera soigné</li>
        <li>Nos rédacteurs experts ont un agenda chargé</li>
        <li>Nous garantissons votre livraison à temps</li>
      </ul>
    </div>

    <div style="background: #f0fdf4; border-radius: 10px; padding: 18px 22px; margin-bottom: 24px; text-align: center;">
      <p style="margin: 0 0 8px; color: #166534; font-weight: 600; font-size: 14px;">Vous avez des questions ou souhaitez négocier ?</p>
      <p style="margin: 0 0 14px; color: #374151; font-size: 13px;">N'hésitez pas — nous sommes flexibles et à l'écoute de votre situation.</p>
      <a href="https://wa.me/33661956495" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 700; font-size: 14px;">💬 Discutons sur WhatsApp</a>
    </div>

    <p style="color: #9ca3af; font-size: 12px; text-align: center; margin: 0;">
      Si votre projet est annulé ou si vous ne souhaitez plus être contacté, répondez à cet email. Nous respectons votre choix.
    </p>
  `);
}

async function sendEmail(transporter: nodemailer.Transporter, options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  from?: string;
  attachments?: nodemailer.Attachment[];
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

  const { name, email, phone, subject, message, service } = parsed.data;
  const wantsCallback = message.startsWith("[📞 DEMANDE DE RAPPEL");
  const cleanMessage = wantsCallback ? message.replace(/^\[📞 DEMANDE DE RAPPEL TÉLÉPHONIQUE\]\n\n/, "") : message;
  const phoneClean = phone ? cleanPhone(phone) : "";
  const waLink = phoneClean ? `https://wa.me/${phoneClean}?text=${WA_TEMPLATE}` : null;
  const transporter = createTransporter();

  // ─── Génération automatique du devis PDF ────────────────────────────────
  const devisNum = buildDevisNumber();
  const today = new Date();
  const devisData: DevisData = {
    type: "devis",
    number: devisNum,
    date: formatDate(today),
    validUntil: formatDate(addDays(today, 30)),
    client: { name, email, phone },
    service: service || "Rédaction de mémoire / Travaux académiques",
    description: cleanMessage.slice(0, 200) + (cleanMessage.length > 200 ? "…" : ""),
    pages: 50,
    unitPrice: 30,
  };

  let pdfBuffer: Buffer | null = null;
  try {
    pdfBuffer = await generatePdf(devisData);
  } catch (pdfErr) {
    console.error("PDF generation error:", pdfErr);
  }

  try {
    // ─── Email 0 : Notification immédiate à Babacar (avec PDF joint) ─────
    const attachments: nodemailer.Attachment[] = [];
    if (pdfBuffer) {
      attachments.push({
        filename: `Devis-${devisNum}-${name.replace(/\s+/g, "_")}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      });
    }

    const callbackNote = wantsCallback ? " [📞 RAPPEL DEMANDÉ]" : "";
    await sendEmail(transporter, {
      to: RECIPIENT_EMAIL,
      replyTo: email,
      from: `"${SITE_NAME} - Contact" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
      subject: `📬 [Devis ${devisNum}]${callbackNote} ${service || "Demande"} — ${name}`,
      html: email1_notification({ name, email, phone, service, message: cleanMessage, waLink }),
      attachments,
    });

    res.json({ success: true, message: "Votre demande a bien été envoyée. Vous recevrez une confirmation par email dans quelques instants." });

    // ─── Email + WA 1 : Devis PDF (10 min) ───────────────────────────────
    setTimeout(() => {
      sendEmail(transporter, {
        to: email,
        subject: `📋 Votre devis n° ${devisNum} — ${SITE_NAME}`,
        html: email2_welcome(name, service ?? "", devisNum, wantsCallback),
        attachments,
      });
      if (phone) {
        const firstName = name.split(" ")[0];
        const callbackMsg = wantsCallback
          ? `📞 Babacar va vous appeler dans les 24h pour en discuter.`
          : `💬 Des questions ? Répondez ici ou sur WhatsApp — nous répondons rapidement !`;
        sendWhatsAppMessage(
          phone,
          `👋 Bonjour ${firstName} !\n\n` +
          `Votre devis n° *${devisNum}* pour *${service || "votre projet académique"}* vient de vous être envoyé par email.\n\n` +
          `${callbackMsg}\n\n` +
          `🌐 ${SITE_URL}`
        );
      }
    }, 10 * 60 * 1000);

    // ─── Email + WA 2 : Relance J+1 (24h) ───────────────────────────────
    setTimeout(() => {
      sendEmail(transporter, {
        to: email,
        subject: `📄 Votre proposition tarifaire personnalisée | ${SITE_NAME}`,
        html: email3_proposal(name, service ?? ""),
      });
      if (phone) {
        const firstName = name.split(" ")[0];
        sendWhatsAppMessage(
          phone,
          `🎓 Bonjour ${firstName},\n\n` +
          `Avez-vous eu le temps de consulter votre devis ?\n\n` +
          `📋 *Rappel tarifs :*\n• 30€ / page rédigée\n• Acompte 30% au démarrage\n• Anti-plagiat inclus\n\n` +
          `Pour démarrer votre projet, répondez ici ou visitez :\n${SITE_URL}/contact`
        );
      }
    }, 24 * 60 * 60 * 1000);

    // ─── Email + WA 3 : Relance J+2 (48h) ───────────────────────────────
    setTimeout(() => {
      sendEmail(transporter, {
        to: email,
        subject: `🎓 Un accompagnement sur mesure vous attend | ${SITE_NAME}`,
        html: email4_followup(name, service ?? ""),
      });
      if (phone) {
        const firstName = name.split(" ")[0];
        sendWhatsAppMessage(
          phone,
          `⏰ Bonjour ${firstName},\n\n` +
          `Votre place est encore disponible ! Les délais académiques approchent et nos rédacteurs experts sont prêts pour votre *${service || "projet"}*.\n\n` +
          `➡️ Un simple message ici suffit pour démarrer.\n\n` +
          `Si vous ne souhaitez plus être contacté, répondez *STOP*.`
        );
      }
    }, 48 * 60 * 60 * 1000);

  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ error: "Une erreur est survenue lors de l'envoi. Veuillez nous contacter directement sur WhatsApp ou par email." });
  }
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
