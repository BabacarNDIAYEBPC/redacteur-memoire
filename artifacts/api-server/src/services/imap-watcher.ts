import nodemailer from "nodemailer";

const SITE_NAME = "Redacteur Memoire";
const SITE_URL = "https://redacteurmemoire.com";
const SYSTEM_EMAIL = "redaction@redacteurmemoire.com";

const IGNORED_SENDERS = [
  SYSTEM_EMAIL,
  "noreply@",
  "no-reply@",
  "mailer-daemon@",
  "postmaster@",
  "notifications@",
  "daemon@",
];

const recentlyReplied = new Map<string, number>();
const REPLY_COOLDOWN = 4 * 60 * 60 * 1000;
const MIN_EMAIL_DELAY = 3 * 60 * 1000;
const MAX_EMAIL_DELAY = 6 * 60 * 1000;

function shouldIgnore(from: string): boolean {
  const lower = from.toLowerCase();
  return IGNORED_SENDERS.some((s) => lower.includes(s));
}

function alreadyReplied(email: string): boolean {
  const last = recentlyReplied.get(email.toLowerCase());
  if (!last) return false;
  return Date.now() - last < REPLY_COOLDOWN;
}

function markReplied(email: string) {
  recentlyReplied.set(email.toLowerCase(), Date.now());
  if (recentlyReplied.size > 500) {
    const oldest = [...recentlyReplied.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(0, 100);
    for (const [k] of oldest) recentlyReplied.delete(k);
  }
}

function extractEmail(from: string): string {
  const match = from.match(/<([^>]+)>/);
  return match ? match[1] : from.trim();
}

function extractName(from: string): string {
  const match = from.match(/^"?([^"<]+)"?\s*</);
  if (match) return match[1].trim();
  const email = extractEmail(from);
  const local = email.split("@")[0];
  return local.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectIntent(subject: string, body: string): "devis" | "urgence" | "question" | "remerciement" | "general" {
  const text = `${subject} ${body}`.toLowerCase();
  if (text.includes("merci") || text.includes("super") || text.includes("parfait") || text.includes("excellent")) return "remerciement";
  if (text.includes("urgent") || text.includes("vite") || text.includes("rapidement") || text.includes("délai")) return "urgence";
  if (text.includes("devis") || text.includes("prix") || text.includes("tarif") || text.includes("combien") || text.includes("coût")) return "devis";
  if (text.includes("?") || text.includes("comment") || text.includes("quand") || text.includes("est-ce que")) return "question";
  return "general";
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getEmailDelay(): number {
  return MIN_EMAIL_DELAY + Math.random() * (MAX_EMAIL_DELAY - MIN_EMAIL_DELAY);
}

function buildAutoReply(name: string, intent: string, subject: string): { subject: string; html: string } {
  const firstName = name.split(" ")[0];
  const replySubject = subject.startsWith("Re:") ? subject : `Re: ${subject}`;
  const hour = new Date().getHours();
  const greeting = hour < 18 ? "Bonjour" : "Bonsoir";

  let mainContent = "";

  switch (intent) {
    case "devis":
      mainContent = `
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Nous avons bien recu votre demande de devis. Nous analysons votre projet en detail et 
          nous vous envoyons une <strong>proposition personnalisee dans les meilleurs delais</strong>.
        </p>
        <div style="background: #eff6ff; border-radius: 12px; padding: 18px 22px; margin-bottom: 24px;">
          <p style="margin: 0 0 8px; font-weight: 700; color: #0f2862; font-size: 14px;">Pour information, nos tarifs :</p>
          <ul style="margin: 0; padding-left: 18px; color: #374151; font-size: 14px; line-height: 2;">
            <li><strong>30 euros / page</strong> -- redaction 100% originale</li>
            <li>Acompte 30% au demarrage</li>
            <li>Anti-plagiat Unicheck inclus</li>
            <li>Corrections illimitees</li>
          </ul>
        </div>
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Si vous pouvez nous preciser le sujet, le nombre de pages et votre echeance, nous pourrons vous faire un chiffrage precis.
        </p>`;
      break;

    case "urgence":
      mainContent = `
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Nous comprenons l'urgence de votre demande. Nous traitons votre dossier en priorite et 
          nous revenons vers vous <strong>dans les plus brefs delais</strong>.
        </p>
        <div style="background: #fef3c7; border: 1px solid #f59e0b; border-radius: 12px; padding: 18px 22px; margin-bottom: 24px;">
          <p style="margin: 0 0 8px; font-weight: 700; color: #b45309; font-size: 14px;">Pour une reponse immediate</p>
          <p style="margin: 0; color: #374151; font-size: 14px;">
            N'hesitez pas a nous contacter directement sur WhatsApp au +33 6 61 95 64 95, nous sommes reactifs.
          </p>
        </div>`;
      break;

    case "remerciement":
      mainContent = `
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Merci pour votre retour, cela nous fait plaisir. Nous mettons un point d'honneur a offrir 
          un accompagnement de qualite a chacun de nos etudiants.
        </p>
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Si vous avez d'autres besoins academiques ou si vous connaissez quelqu'un qui pourrait avoir besoin 
          de nos services, n'hesitez pas a nous en parler. Nous sommes toujours disponibles.
        </p>`;
      break;

    case "question":
      mainContent = `
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Nous avons bien recu votre question. Nous vous preparons une <strong>reponse detaillee 
          et personnalisee</strong> dans les meilleurs delais.
        </p>
        <div style="background: #eff6ff; border-radius: 12px; padding: 18px 22px; margin-bottom: 24px;">
          <p style="margin: 0 0 8px; font-weight: 700; color: #0f2862; font-size: 14px;">En attendant, vous pouvez :</p>
          <ul style="margin: 0; padding-left: 18px; color: #374151; font-size: 14px; line-height: 2;">
            <li>Consulter nos services : <a href="${SITE_URL}" style="color: #0f2862;">${SITE_URL}</a></li>
            <li>Preparer les details de votre projet (sujet, nombre de pages, delai)</li>
            <li>Nous ecrire sur WhatsApp pour un echange plus rapide</li>
          </ul>
        </div>`;
      break;

    default:
      mainContent = `
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Nous avons bien recu votre message. Nous vous repondons 
          <strong>dans les meilleurs delais</strong>.
        </p>
        <p style="color: #374151; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          Nous traitons chaque demande avec la plus grande attention pour vous offrir 
          un accompagnement academique adapte a vos besoins.
        </p>`;
  }

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fa;">
      <div style="background: linear-gradient(135deg, #0f2862 0%, #1a3d8a 100%); padding: 28px 36px; border-radius: 16px 16px 0 0; text-align: center;">
        <p style="color: #c8a951; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 6px;">Service academique d'excellence</p>
        <h1 style="color: #fff; margin: 0; font-size: 20px; font-weight: 700;">Redacteur Memoire</h1>
      </div>
      <div style="background: #fff; padding: 32px 36px; border-left: 1px solid #e8ecf0; border-right: 1px solid #e8ecf0;">
        <h2 style="color: #0f2862; font-size: 18px; margin: 0 0 20px;">${greeting} ${firstName},</h2>
        ${mainContent}
        <div style="text-align: center; margin: 28px 0 20px;">
          <a href="https://wa.me/33661956495" style="display: inline-block; background: #25d366; color: white; text-decoration: none; padding: 13px 30px; border-radius: 10px; font-weight: 700; font-size: 14px;">Nous contacter sur WhatsApp</a>
        </div>
        <div style="background: #fafafa; border-radius: 10px; padding: 16px 20px; text-align: center;">
          <p style="margin: 0; color: #6b7280; font-size: 13px;">
            Babacar NDIAYE -- ESC Clermont -- Redaction academique<br>
            <a href="tel:+33661956495" style="color: #0f2862;">+33 6 61 95 64 95</a> | 
            <a href="mailto:redaction@redacteurmemoire.com" style="color: #0f2862;">redaction@redacteurmemoire.com</a>
          </p>
        </div>
      </div>
      <div style="background: #0f2862; padding: 16px 36px; border-radius: 0 0 16px 16px; text-align: center;">
        <p style="color: rgba(255,255,255,0.5); font-size: 11px; margin: 0;">${new Date().getFullYear()} ${SITE_NAME} -- redacteurmemoire.com</p>
      </div>
    </div>`;

  return { subject: replySubject, html };
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function processNewEmail(from: string, subject: string, body: string) {
  const senderEmail = extractEmail(from);
  const senderName = extractName(from);

  if (shouldIgnore(senderEmail)) {
    console.log(`[IMAP] Ignored system email from ${senderEmail}`);
    return;
  }

  if (alreadyReplied(senderEmail)) {
    console.log(`[IMAP] Cooldown active for ${senderEmail} -- skipping auto-reply`);
    return;
  }

  const intent = detectIntent(subject, body);
  console.log(`[IMAP] New email from ${senderName} <${senderEmail}> | Intent: ${intent} | Subject: "${subject}"`);

  const delay = getEmailDelay();
  console.log(`[IMAP] Scheduling reply in ${Math.round(delay / 1000)}s to simulate human response time`);
  await sleep(delay);

  if (alreadyReplied(senderEmail)) return;

  const reply = buildAutoReply(senderName, intent, subject);
  const transporter = createTransporter();

  try {
    await transporter.sendMail({
      from: `"${SITE_NAME}" <${process.env.SMTP_USER}>`,
      to: senderEmail,
      subject: reply.subject,
      html: reply.html,
      replyTo: SYSTEM_EMAIL,
      headers: {
        "X-Auto-Response": "true",
        "Auto-Submitted": "auto-replied",
      },
    });
    markReplied(senderEmail);
    console.log(`[IMAP] Auto-reply sent to ${senderEmail} (${intent})`);
  } catch (err) {
    console.error(`[IMAP] Failed to send auto-reply to ${senderEmail}:`, err);
  }
}

let imapRunning = false;

export async function initImapWatcher() {
  if (imapRunning) return;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    console.log("[IMAP] SMTP_USER or SMTP_PASS not set -- inbox watcher disabled.");
    return;
  }

  try {
    const { ImapFlow } = await import("imapflow");

    const client = new ImapFlow({
      host: "imap.gmail.com",
      port: 993,
      secure: true,
      auth: { user, pass },
      logger: false,
    });

    await client.connect();
    imapRunning = true;
    console.log("[IMAP] Connected to inbox -- watching for new emails");

    await client.mailboxOpen("INBOX");

    client.on("exists", async () => {
      try {
        const lock = await client.getMailboxLock("INBOX");
        try {
          const msgs = client.fetch({ seq: `${client.mailbox?.exists}:*` }, {
            envelope: true,
            source: true,
          });

          for await (const msg of msgs) {
            const env = msg.envelope;
            if (!env) continue;

            const fromAddr = env.from?.[0];
            if (!fromAddr) continue;

            const from = fromAddr.name
              ? `"${fromAddr.name}" <${fromAddr.address}>`
              : fromAddr.address || "";
            const subject = env.subject || "(sans objet)";

            let bodyText = "";
            if (msg.source) {
              const raw = msg.source.toString("utf-8");
              const parts = raw.split(/\r?\n\r?\n/);
              if (parts.length > 1) {
                bodyText = parts.slice(1).join("\n").slice(0, 500);
              }
            }

            await processNewEmail(from, subject, bodyText);
          }
        } finally {
          lock.release();
        }
      } catch (err) {
        console.error("[IMAP] Error processing new email:", err);
      }
    });

    client.on("close", () => {
      imapRunning = false;
      console.log("[IMAP] Connection closed -- reconnecting in 10s...");
      setTimeout(initImapWatcher, 10000);
    });

    client.on("error", (err: Error) => {
      console.error("[IMAP] Error:", err.message);
      imapRunning = false;
      setTimeout(initImapWatcher, 30000);
    });

  } catch (err) {
    imapRunning = false;
    console.error("[IMAP] Failed to start inbox watcher:", (err as Error).message);
    console.log("[IMAP] Will retry in 60 seconds...");
    setTimeout(initImapWatcher, 60000);
  }
}
