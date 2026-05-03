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
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <div style="padding: 28px 36px 18px; border-bottom: 1px solid #ECEFF3;">
        <p style="margin: 0; color: #0F2A3F; font-size: 15px; font-weight: 600; letter-spacing: 0.3px;">${SITE_NAME}</p>
        <p style="margin: 2px 0 0; color: #9CA3AF; font-size: 11px;">redacteurmemoire.com</p>
      </div>
      <div style="padding: 28px 36px; color: #1F2937; font-size: 14px; line-height: 1.65;">
        ${content}
      </div>
      <div style="padding: 16px 36px 24px; border-top: 1px solid #ECEFF3; color: #9CA3AF; font-size: 11px; line-height: 1.5;">
        © ${new Date().getFullYear()} Rédacteur Mémoire — Performance Consulting Groupe<br>
        ${COMPANY_PHONE} · <a href="mailto:${COMPANY_EMAIL}" style="color: #6B7280; text-decoration: none;">${COMPANY_EMAIL}</a>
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
