import { Router, type IRouter, type Request } from "express";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { z } from "zod";
import { db, contactMessages } from "@workspace/db";

const router: IRouter = Router();
const RECIPIENT_EMAIL = "redaction@redacteurmemoire.com";
const SITE_NAME = "Rédacteur Mémoire";
const PDF_PATH = path.resolve(
  process.cwd(),
  "artifacts/redacteurmemoire/public/lead-magnets/50-erreurs-memoire.pdf"
);

const Body = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  firstName: z.string().trim().max(80).optional().default(""),
  // honeypot — un bot le remplira, un humain non
  website: z.string().optional(),
});

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// Rate limit en mémoire : 3 req/IP/h, 1 req/email/24h
const ipHits = new Map<string, number[]>();
const emailHits = new Map<string, number>();
function getIp(req: Request): string {
  const xf = req.headers["x-forwarded-for"];
  if (typeof xf === "string") return xf.split(",")[0].trim();
  return req.socket.remoteAddress ?? "unknown";
}
function checkRate(ip: string, email: string): { ok: true } | { ok: false; reason: string } {
  const now = Date.now();
  const hourAgo = now - 3600_000;
  const dayAgo = now - 86_400_000;
  const hits = (ipHits.get(ip) ?? []).filter((t) => t > hourAgo);
  if (hits.length >= 3) return { ok: false, reason: "Trop de requêtes. Réessayez plus tard." };
  hits.push(now);
  ipHits.set(ip, hits);
  const last = emailHits.get(email);
  if (last && last > dayAgo) return { ok: false, reason: "Email déjà inscrit récemment." };
  emailHits.set(email, now);
  // nettoyage périodique (best-effort)
  if (ipHits.size > 5000) for (const [k, v] of ipHits) { if (v.every((t) => t < hourAgo)) ipHits.delete(k); }
  if (emailHits.size > 10000) for (const [k, t] of emailHits) { if (t < dayAgo) emailHits.delete(k); }
  return { ok: true };
}

function createTransporter() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return nodemailer.createTransport({ sendmail: true, newline: "unix", path: "/usr/sbin/sendmail" });
}

router.post("/lead-magnet", async (req, res) => {
  const parsed = Body.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Données invalides." }); return; }
  const { email, firstName, website } = parsed.data;
  // Honeypot : si rempli, on simule un succès sans rien envoyer
  if (website && website.length > 0) { res.json({ success: true }); return; }
  const ip = getIp(req);
  const rate = checkRate(ip, email);
  if (!rate.ok) { res.status(429).json({ error: rate.reason }); return; }
  res.json({ success: true });

  const safeFirstName = escapeHtml(firstName);
  const safeEmail = escapeHtml(email);

  db.insert(contactMessages).values({
    name: firstName || "Lead Magnet",
    email,
    phone: null,
    service: "Lead Magnet – Guide 50 erreurs",
    message: "Téléchargement du guide PDF gratuit.",
    wantsCallback: "false",
    status: "new",
  }).catch((err) => console.error("[DB] leadMagnet insert error:", err));

  const transporter = createTransporter();
  const greet = firstName ? `Bonjour ${escapeHtml(firstName.split(" ")[0])},` : "Bonjour,";

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #0277BD 0%, #29D5F8 100%); padding: 32px 40px; border-radius: 16px 16px 0 0; text-align: center;">
        <h1 style="color: #fff; margin: 0; font-size: 22px;">Votre guide est arrivé 🎁</h1>
      </div>
      <div style="background: #fff; padding: 36px 40px;">
        <h2 style="color: #0277BD; font-size: 20px; margin: 0 0 12px;">${greet}</h2>
        <p style="color: #374151; font-size: 15px; line-height: 1.7;">
          Voici le guide promis : <strong>« 50 erreurs à éviter dans son mémoire »</strong> en pièce jointe.
        </p>
        <p style="color: #374151; font-size: 15px; line-height: 1.7;">
          Écrit par notre fondateur, <strong>auteur publié aux Éditions universitaires européennes</strong>, ce guide condense 4 ans d'accompagnement de 500+ étudiants.
        </p>
        <div style="background: #f0fdf4; border-radius: 10px; padding: 16px 20px; margin: 24px 0;">
          <p style="margin: 0 0 6px; font-weight: 600; color: #166534;">Besoin d'aide concrète ?</p>
          <p style="margin: 0; color: #374151; font-size: 13px;">
            Devis gratuit sous 24h · 30€/page · Plagiat &lt; 5% garanti<br>
            <a href="https://wa.me/33661956495" style="color: #16a34a; font-weight: 600;">WhatsApp : +33 6 61 95 64 95</a>
          </p>
        </div>
        <p style="color: #9ca3af; font-size: 12px; margin: 24px 0 0;">À très vite,<br>L'équipe ${SITE_NAME}</p>
      </div>
    </div>`;

  const attachments: Array<{ filename: string; path: string; contentType: string }> = [];
  if (fs.existsSync(PDF_PATH)) {
    attachments.push({ filename: "50-erreurs-a-eviter-dans-son-memoire.pdf", path: PDF_PATH, contentType: "application/pdf" });
  } else {
    console.warn("[lead-magnet] PDF introuvable:", PDF_PATH);
  }

  transporter.sendMail({
    from: `"${SITE_NAME}" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
    to: email,
    replyTo: RECIPIENT_EMAIL,
    subject: "🎁 Votre guide gratuit : 50 erreurs à éviter dans son mémoire",
    html,
    attachments,
  }).catch((err) => console.error("[SMTP] leadMagnet email error:", err));

  transporter.sendMail({
    from: `"${SITE_NAME}" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
    to: RECIPIENT_EMAIL,
    subject: `📥 Nouveau lead magnet : ${safeEmail}`,
    html: `<p>Nouvelle inscription guide PDF :</p><ul><li>Email : <strong>${safeEmail}</strong></li><li>Prénom : ${safeFirstName || "—"}</li><li>IP : ${escapeHtml(ip)}</li></ul>`,
  }).catch((err) => console.error("[SMTP] leadMagnet admin email error:", err));
});

export default router;
