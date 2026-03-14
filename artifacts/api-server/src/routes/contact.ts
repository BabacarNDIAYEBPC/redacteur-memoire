import { Router, type IRouter } from "express";
import { SendContactMessageBody } from "@workspace/api-zod";
import nodemailer from "nodemailer";

const router: IRouter = Router();

const RECIPIENT_EMAIL = "redaction@redacteurmemoire.com";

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

router.post("/contact", async (req, res) => {
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides. Veuillez vérifier les champs." });
    return;
  }

  const { name, email, phone, subject, message, service } = parsed.data;

  const htmlBody = `
    <h2>Nouveau message de contact - Rédacteur Mémoire</h2>
    <table style="border-collapse: collapse; width: 100%;">
      <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Nom</td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
      <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
      ${phone ? `<tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Téléphone</td><td style="padding: 8px; border: 1px solid #ddd;">${phone}</td></tr>` : ""}
      ${service ? `<tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Service demandé</td><td style="padding: 8px; border: 1px solid #ddd;">${service}</td></tr>` : ""}
      ${subject ? `<tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Sujet</td><td style="padding: 8px; border: 1px solid #ddd;">${subject}</td></tr>` : ""}
      <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; vertical-align: top;">Message</td><td style="padding: 8px; border: 1px solid #ddd;">${message.replace(/\n/g, "<br>")}</td></tr>
    </table>
  `;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Rédacteur Mémoire - Contact" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `[Contact] ${subject || `Demande de ${name}`}`,
      html: htmlBody,
      text: `Nom: ${name}\nEmail: ${email}\n${phone ? `Téléphone: ${phone}\n` : ""}${service ? `Service: ${service}\n` : ""}${subject ? `Sujet: ${subject}\n` : ""}\nMessage:\n${message}`,
    });

    res.json({ success: true, message: "Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais." });
  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ error: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par email." });
  }
});

export default router;
