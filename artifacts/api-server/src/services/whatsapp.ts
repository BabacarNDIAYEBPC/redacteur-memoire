import qrcode from "qrcode";
import path from "path";

const SESSION_DIR = path.join(process.cwd(), "artifacts/api-server/.whatsapp_session");
const BUSINESS_NUMBER = "33661956495";
const SITE_URL = "https://redacteurmemoire.com";

let sock: any = null;
let currentQRData: string | null = null;
let isConnected = false;
let isConnecting = false;
let waAvailable = false;

const lastBabacarReply: Map<string, number> = new Map();
const lastAutoReply: Map<string, number> = new Map();

const BABACAR_ACTIVE_WINDOW = 30 * 60 * 1000;
const AUTO_REPLY_COOLDOWN = 10 * 60 * 1000;

function getRIB(): string {
  return process.env.WHATSAPP_RIB ||
    "RIB non configure. Contactez Babacar directement sur WhatsApp.";
}

function buildJid(phone: string): string {
  const clean = phone.replace(/[\s\-().+]/g, "");
  return clean.includes("@") ? clean : `${clean}@s.whatsapp.net`;
}

function shouldAutoReply(jid: string): boolean {
  const now = Date.now();

  const lastBab = lastBabacarReply.get(jid);
  if (lastBab && now - lastBab < BABACAR_ACTIVE_WINDOW) {
    return false;
  }

  const lastAuto = lastAutoReply.get(jid);
  if (lastAuto && now - lastAuto < AUTO_REPLY_COOLDOWN) {
    return false;
  }

  return true;
}

function trackAutoReply(jid: string) {
  lastAutoReply.set(jid, Date.now());
}

function trackBabacarReply(jid: string) {
  lastBabacarReply.set(jid, Date.now());
}

async function handleIncomingMessage(msg: any) {
  if (!sock || !isConnected) return;

  const from = msg.key.remoteJid;
  if (!from) return;

  if (msg.key.fromMe) {
    trackBabacarReply(from);
    return;
  }

  if (!shouldAutoReply(from)) return;

  const text = (
    msg.message?.conversation ||
    msg.message?.extendedTextMessage?.text ||
    ""
  ).toLowerCase().trim();

  if (!text) return;

  if (
    text.includes("rib") ||
    text.includes("virement") ||
    text.includes("coordonnee") ||
    text.includes("coordonnée") ||
    text.includes("banque") ||
    text.includes("iban")
  ) {
    await sendText(
      from,
      `*Coordonnees bancaires - Performance Consulting Groupe*\n\n${getRIB()}\n\nCes informations sont strictement confidentielles.`
    );
    trackAutoReply(from);
  } else if (
    text.includes("devis") ||
    text.includes("prix") ||
    text.includes("tarif") ||
    text.includes("combien") ||
    text.includes("coût") ||
    text.includes("cout")
  ) {
    await sendText(
      from,
      `*Nos tarifs*\n\n` +
      `- 30 euros par page redigee\n` +
      `- Acompte de 30% pour demarrer\n` +
      `- Corrections illimitees incluses\n` +
      `- Rapport anti-plagiat Unicheck fourni\n` +
      `- Livraison dans les delais convenus\n\n` +
      `Vous pouvez remplir une demande de devis directement ici :\n${SITE_URL}/contact\n\n` +
      `Babacar revient vers vous rapidement pour en discuter.`
    );
    trackAutoReply(from);
  } else if (
    text.includes("bonjour") ||
    text.includes("bonsoir") ||
    text.includes("salut") ||
    text.includes("hello") ||
    text.includes("bsr") ||
    text.includes("bjr") ||
    text === "hi"
  ) {
    await sendText(
      from,
      `Bonjour, bienvenue chez Redacteur Memoire.\n\n` +
      `Babacar NDIAYE prend en charge votre demande personnellement. Il vous repond dans les meilleurs delais.\n\n` +
      `Si vous avez besoin d'une information rapide :\n` +
      `- Tapez "devis" pour connaitre nos tarifs\n` +
      `- Tapez "rib" pour recevoir nos coordonnees bancaires\n\n` +
      `Nous accompagnons chaque etudiant avec rigueur et confidentialite.`
    );
    trackAutoReply(from);
  } else if (
    text.includes("appel") ||
    text.includes("rappel") ||
    text.includes("téléphone") ||
    text.includes("telephone")
  ) {
    await sendText(
      from,
      `Votre demande de rappel est bien notee.\n\n` +
      `Babacar vous contactera dans les plus brefs delais.\n\n` +
      `En attendant, vous pouvez consulter nos prestations et remplir une demande de devis :\n${SITE_URL}/contact`
    );
    trackAutoReply(from);
  } else if (text.includes("merci") || text.includes("ok") || text.includes("super") || text.includes("parfait") || text.includes("d'accord")) {
    // Ne pas repondre aux messages de politesse - Babacar gere la relation
  } else {
    await sendText(
      from,
      `Merci pour votre message.\n\n` +
      `Babacar NDIAYE, responsable de votre dossier, vous repond personnellement dans les meilleurs delais.\n\n` +
      `Pour gagner du temps :\n` +
      `- Tapez "devis" pour nos tarifs\n` +
      `- Tapez "rib" pour un reglement par virement\n` +
      `- ${SITE_URL}`
    );
    trackAutoReply(from);
  }
}

async function sendText(jid: string, text: string): Promise<boolean> {
  if (!sock || !isConnected) return false;
  try {
    await sock.sendMessage(jid, { text });
    return true;
  } catch (err) {
    console.error("[WA] Send text error:", err);
    return false;
  }
}

export async function sendWhatsAppMessage(
  toPhone: string,
  text: string,
  pdfBuffer?: Buffer,
  pdfName?: string
): Promise<boolean> {
  if (!waAvailable || !sock || !isConnected) {
    console.log("[WA] Not connected — message skipped for", toPhone);
    return false;
  }
  try {
    const jid = buildJid(toPhone);
    await sock.sendMessage(jid, { text });
    if (pdfBuffer && pdfName) {
      await sock.sendMessage(jid, {
        document: pdfBuffer,
        fileName: pdfName,
        mimetype: "application/pdf",
        caption: `Votre devis personnalise est en piece jointe.`,
      });
    }
    return true;
  } catch (err) {
    console.error("[WA] Send error:", err);
    return false;
  }
}

export function getWhatsAppStatus(): { connected: boolean; hasQR: boolean; connecting: boolean; available: boolean } {
  return {
    connected: isConnected,
    hasQR: !!currentQRData,
    connecting: isConnecting,
    available: waAvailable,
  };
}

export function getWhatsAppQR(): string | null {
  return currentQRData;
}

export async function initWhatsApp() {
  if (isConnecting) return;

  try {
    const [
      { default: makeWASocket, DisconnectReason, useMultiFileAuthState, fetchLatestBaileysVersion },
      { default: pino },
    ] = await Promise.all([
      import("@whiskeysockets/baileys") as any,
      import("pino") as any,
    ]);

    waAvailable = true;
    isConnecting = true;

    const { state, saveCreds } = await useMultiFileAuthState(SESSION_DIR);
    const { version } = await fetchLatestBaileysVersion();

    sock = makeWASocket({
      version,
      auth: state,
      logger: pino({ level: "silent" }),
      browser: ["Rédacteur Mémoire", "Chrome", "1.0"],
      getMessage: async () => undefined,
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async (update: any) => {
      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        currentQRData = await qrcode.toDataURL(qr);
        console.log("[WA] QR code ready — scan at /api/whatsapp/qr");
      }

      if (connection === "close") {
        isConnected = false;
        isConnecting = false;
        currentQRData = null;
        const statusCode = (lastDisconnect?.error as any)?.output?.statusCode;
        const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
        console.log(`[WA] Connection closed (code ${statusCode}), reconnect: ${shouldReconnect}`);
        if (shouldReconnect) {
          setTimeout(initWhatsApp, 5000);
        }
      } else if (connection === "open") {
        isConnected = true;
        isConnecting = false;
        currentQRData = null;
        console.log("[WA] WhatsApp connected successfully!");
      }
    });

    sock.ev.on("messages.upsert", async (m: any) => {
      for (const msg of m.messages) {
        if (m.type === "notify") {
          await handleIncomingMessage(msg);
        }
      }
    });

  } catch (err) {
    isConnecting = false;
    waAvailable = false;
    console.error("[WA] Failed to initialize WhatsApp (Baileys unavailable):", (err as Error).message);
    console.log("[WA] Server will continue without WhatsApp integration.");
  }
}
