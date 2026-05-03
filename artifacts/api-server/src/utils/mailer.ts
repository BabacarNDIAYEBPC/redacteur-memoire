import nodemailer from "nodemailer";

export const SITE_NAME = "Rédacteur Mémoire";
export const COMPANY_EMAIL = "redaction@redacteurmemoire.com";
export const COMPANY_PHONE = "+33 6 61 95 64 95";
export const COMPANY_ADDRESS = "Résidence IPANEMA 3 Avenue de Toulouse, 66140 Canet-en-Roussillon, France";

export function createTransporter() {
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

export function emailBase(content: string): string {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #0277BD 0%, #29D5F8 100%); padding: 32px 40px; border-radius: 16px 16px 0 0; text-align: center;">
        <p style="color: #ffffff; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 8px; opacity: 0.85;">Service académique d'excellence</p>
        <h1 style="color: #fff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.3px;">${SITE_NAME}</h1>
        <p style="color: rgba(255,255,255,0.7); font-size: 12px; margin: 6px 0 0;">redacteurmemoire.com · Babacar NDIAYE</p>
      </div>
      <div style="background: #fff; padding: 36px 40px; border-left: 1px solid #e8ecf0; border-right: 1px solid #e8ecf0;">
        ${content}
      </div>
      <div style="background: #0277BD; padding: 20px 40px; border-radius: 0 0 16px 16px; text-align: center;">
        <p style="color: rgba(255,255,255,0.6); font-size: 11px; margin: 0;">© ${new Date().getFullYear()} ${SITE_NAME} · ${COMPANY_PHONE} · <a href="mailto:${COMPANY_EMAIL}" style="color: #29D5F8; text-decoration: none;">${COMPANY_EMAIL}</a></p>
      </div>
    </div>`;
}

export async function sendEmail(transporter: nodemailer.Transporter, options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  from?: string;
  attachments?: Array<{ filename: string; content: Buffer; contentType?: string }>;
}) {
  await transporter.sendMail({
    from: options.from ?? `"${SITE_NAME}" <${process.env.SMTP_USER || "noreply@redacteurmemoire.com"}>`,
    to: options.to,
    replyTo: options.replyTo ?? COMPANY_EMAIL,
    subject: options.subject,
    html: options.html,
    attachments: options.attachments ?? [],
  });
}
