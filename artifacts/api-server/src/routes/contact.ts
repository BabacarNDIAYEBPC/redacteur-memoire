import { Router, type IRouter } from "express";
import { SendContactMessageBody } from "@workspace/api-zod";
import nodemailer from "nodemailer";

const router: IRouter = Router();

const RECIPIENT_EMAIL = "redaction@redacteurmemoire.com";
const WA_NUMBER = "33661956495";

const WA_TEMPLATE = `Bonjour,

Merci d'avoir choisi notre accompagnement pour vos projets de mémoire, thèse, VAE ou TFE infirmier. Notre équipe est là pour vous guider.

Pour une aide personnalisée, pourriez-vous préciser votre sujet, le nombre de pages et le délai souhaité ? Forts d'une expérience avec plus de 500 étudiants, nous sommes déterminés à assurer votre réussite.

Hâte de participer à votre succès académique.`;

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

router.post("/contact", async (req, res) => {
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides. Veuillez vérifier les champs." });
    return;
  }

  const { name, email, phone, subject, message, service } = parsed.data;

  const waText = encodeURIComponent(WA_TEMPLATE);
  const phoneClean = phone ? cleanPhone(phone) : "";
  const waLink = phoneClean
    ? `https://wa.me/${phoneClean}?text=${waText}`
    : null;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto;">
      <div style="background: #0f2862; padding: 24px 32px; border-radius: 12px 12px 0 0;">
        <h2 style="color: #fff; margin: 0; font-size: 20px;">📬 Nouvelle demande de contact</h2>
        <p style="color: rgba(255,255,255,0.7); margin: 6px 0 0; font-size: 14px;">Rédacteur Mémoire — redacteurmemoire.com</p>
      </div>

      <div style="background: #f9fafb; padding: 24px 32px; border: 1px solid #e5e7eb;">
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff; font-weight: bold; width: 160px; color: #0f2862;">Nom complet</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: bold; color: #0f2862;">Email</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb;"><a href="mailto:${email}" style="color: #0f2862;">${email}</a></td>
          </tr>
          ${phone ? `
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff; font-weight: bold; color: #0f2862;">Téléphone</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff;"><a href="tel:${phone}" style="color: #0f2862;">${phone}</a></td>
          </tr>` : ""}
          ${service ? `
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: bold; color: #0f2862;">Prestation souhaitée</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb;">${service}</td>
          </tr>` : ""}
          ${subject ? `
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff; font-weight: bold; color: #0f2862;">Sujet</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #fff;">${subject}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: bold; vertical-align: top; color: #0f2862;">Message</td>
            <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb;">${message.replace(/\n/g, "<br>")}</td>
          </tr>
        </table>
      </div>

      ${waLink ? `
      <div style="background: #ffffff; padding: 24px 32px; border: 1px solid #e5e7eb; border-top: none;">
        <p style="margin: 0 0 12px; color: #374151; font-size: 14px;">📱 Ce prospect a fourni un numéro de téléphone. Cliquez ci-dessous pour lui envoyer le message de bienvenue via WhatsApp :</p>
        <a href="${waLink}" target="_blank" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 15px;">
          💬 Répondre via WhatsApp → ${phone}
        </a>
        <p style="margin: 12px 0 0; color: #9ca3af; font-size: 12px;">Ce lien ouvre WhatsApp avec le message de bienvenue pré-rempli, prêt à envoyer.</p>
      </div>` : ""}

      <div style="background: #f3f4f6; padding: 16px 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
        <p style="margin: 0; color: #9ca3af; font-size: 12px;">Message reçu le ${new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })} · redacteurmemoire.com</p>
      </div>
    </div>
  `;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Rédacteur Mémoire - Contact" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `[Devis] ${service || "Demande"} — ${name}`,
      html: htmlBody,
      text: `Nom: ${name}\nEmail: ${email}\n${phone ? `Téléphone: ${phone}\n` : ""}${service ? `Prestation: ${service}\n` : ""}${subject ? `Sujet: ${subject}\n` : ""}\nMessage:\n${message}${waLink ? `\n\nRépondre sur WhatsApp: ${waLink}` : ""}`,
    });

    res.json({ success: true, message: "Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.", whatsapp: waLink });
  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ error: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par email." });
  }
});

export default router;
