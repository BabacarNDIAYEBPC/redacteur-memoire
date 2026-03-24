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
const lastClientMessage: Map<string, number> = new Map();
const messageCount: Map<string, number> = new Map();

const BABACAR_ACTIVE_WINDOW = 30 * 60 * 1000;
const AUTO_REPLY_COOLDOWN = 10 * 60 * 1000;
const MIN_REPLY_DELAY = 90 * 1000;
const MAX_REPLY_DELAY = 200 * 1000;
const TYPING_BASE_DURATION = 4000;
const TYPING_PER_CHAR = 35;

function getRIB(): string {
  return process.env.WHATSAPP_RIB ||
    "RIB non configure. Contactez-nous directement sur WhatsApp.";
}

function buildJid(phone: string): string {
  const clean = phone.replace(/[\s\-().+]/g, "");
  return clean.includes("@") ? clean : `${clean}@s.whatsapp.net`;
}

function getReplyDelay(jid: string): number {
  const lastMsg = lastClientMessage.get(jid);
  if (lastMsg) {
    const clientResponseTime = Date.now() - lastMsg;
    if (clientResponseTime < 30000) {
      return MIN_REPLY_DELAY + Math.random() * 30000;
    }
  }
  return MIN_REPLY_DELAY + Math.random() * (MAX_REPLY_DELAY - MIN_REPLY_DELAY);
}

function getTypingDuration(text: string): number {
  return TYPING_BASE_DURATION + text.length * TYPING_PER_CHAR + Math.random() * 3000;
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

function trackClientMessage(jid: string) {
  lastClientMessage.set(jid, Date.now());
  const count = messageCount.get(jid) || 0;
  messageCount.set(jid, count + 1);
}

function getConversationStage(jid: string): "new" | "returning" | "advanced" {
  const count = messageCount.get(jid) || 0;
  if (count <= 1) return "new";
  if (count <= 4) return "returning";
  return "advanced";
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function sendWithTyping(jid: string, text: string): Promise<boolean> {
  if (!sock || !isConnected) return false;
  try {
    await sock.presenceSubscribe(jid);
    await sock.sendPresenceUpdate("composing", jid);
    await sleep(getTypingDuration(text));
    await sock.sendPresenceUpdate("paused", jid);
    await sock.sendMessage(jid, { text });
    return true;
  } catch (err) {
    console.error("[WA] Send text error:", err);
    return false;
  }
}

async function handleIncomingMessage(msg: any) {
  if (!sock || !isConnected) return;

  const from = msg.key.remoteJid;
  if (!from) return;

  if (msg.key.fromMe) {
    trackBabacarReply(from);
    return;
  }

  trackClientMessage(from);

  if (!shouldAutoReply(from)) return;

  const text = (
    msg.message?.conversation ||
    msg.message?.extendedTextMessage?.text ||
    ""
  ).toLowerCase().trim();

  if (!text) return;

  if (text.includes("merci") || text.includes("ok") || text.includes("super") || text.includes("parfait") || text.includes("d'accord") || text.includes("entendu")) {
    return;
  }

  const delay = getReplyDelay(from);
  console.log(`[WA] Scheduling reply to ${from} in ${Math.round(delay / 1000)}s`);
  await sleep(delay);

  if (!shouldAutoReply(from)) return;

  const stage = getConversationStage(from);

  if (
    text.includes("rib") ||
    text.includes("virement") ||
    text.includes("coordonnee") ||
    text.includes("coordonnée") ||
    text.includes("banque") ||
    text.includes("iban")
  ) {
    await sendWithTyping(
      from,
      `Voici nos coordonnees bancaires :\n\n${getRIB()}\n\nCes informations sont confidentielles, bien entendu.`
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
    const response = stage === "new"
      ? `Bien sur. Nos tarifs :\n\n` +
        `- 30 euros par page\n` +
        `- Un acompte de 30% pour lancer la redaction\n` +
        `- Les corrections sont illimitees\n` +
        `- Le rapport anti-plagiat Unicheck est inclus\n\n` +
        `Si vous nous donnez le sujet, le nombre de pages et le delai souhaite, on vous fait un devis precis.`
      : `Pour rappel nos tarifs sont de 30 euros par page, acompte 30% au demarrage.\n\n` +
        `Dites-nous les details de votre projet et on vous prepare ca rapidement.`;
    await sendWithTyping(from, response);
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
    const hour = new Date().getHours();
    const greeting = hour < 18 ? "Bonjour" : "Bonsoir";
    const response = stage === "new"
      ? `${greeting}, merci de nous contacter.\n\n` +
        `Nous sommes specialises dans la redaction de memoires, theses et travaux academiques. On accompagne les etudiants de A a Z avec un taux de plagiat garanti inferieur a 5%.\n\n` +
        `Quel est votre projet ? On vous repond rapidement avec une proposition adaptee.`
      : `${greeting}, content de vous retrouver.\n\nComment pouvons-nous vous aider ?`;
    await sendWithTyping(from, response);
    trackAutoReply(from);
  } else if (
    text.includes("appel") ||
    text.includes("rappel") ||
    text.includes("téléphone") ||
    text.includes("telephone")
  ) {
    await sendWithTyping(
      from,
      `C'est note, on vous rappelle dans les meilleurs delais.\n\nSi c'est urgent vous pouvez aussi nous joindre directement au +33 6 61 95 64 95.`
    );
    trackAutoReply(from);
  } else {
    const response = stage === "new"
      ? `Merci pour votre message. On revient vers vous rapidement.\n\n` +
        `En attendant si vous avez besoin d'un devis, envoyez-nous le sujet de votre travail, le nombre de pages et votre delai.`
      : stage === "returning"
      ? `Bien recu, on s'en occupe.\n\nBabacar NDIAYE, qui gere votre dossier, vous repond des que possible.`
      : `Bien recu, Babacar revient vers vous tres vite.`;
    await sendWithTyping(from, response);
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
        caption: `Votre devis personnalise en piece jointe.`,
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
          try {
            await handleIncomingMessage(msg);
          } catch (msgErr) {
            console.error("[WA] Error handling message:", (msgErr as Error).message);
          }
        }
      }
    });

    sock.ws?.on("error", (err: Error) => {
      console.error("[WA] WebSocket error (non-fatal):", err.message);
    });

  } catch (err) {
    isConnecting = false;
    waAvailable = false;
    console.error("[WA] Failed to initialize WhatsApp (Baileys unavailable):", (err as Error).message);
    console.log("[WA] Server will continue without WhatsApp integration.");
  }
}
