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

const lastManualReply: Map<string, number> = new Map();
const lastAutoReply: Map<string, number> = new Map();
const lastClientMessage: Map<string, number> = new Map();
const messageCount: Map<string, number> = new Map();

const MANUAL_REPLY_WINDOW = 30 * 60 * 1000;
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

  const lastManual = lastManualReply.get(jid);
  if (lastManual && now - lastManual < MANUAL_REPLY_WINDOW) {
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

function trackManualReply(jid: string) {
  lastManualReply.set(jid, Date.now());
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
    trackManualReply(from);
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

  const ribKeywords = ["rib", "virement", "coordonnee", "coordonnée", "banque", "iban"];
  const pricingKeywords = ["devis", "prix", "tarif", "combien", "coût", "cout"];
  const greetingKeywords = ["bonjour", "bonsoir", "salut", "hello", "bsr", "bjr"];
  const callKeywords = ["appel", "rappel", "téléphone", "telephone"];
  const thankKeywords = ["merci", "ok super", "parfait", "d'accord", "entendu", "top", "genial", "nickel"];
  const urgentKeywords = ["urgent", "rapidement", "vite", "pressé", "deadline", "demain", "cette semaine"];
  const plagiatKeywords = ["plagiat", "turnitin", "unicheck", "anti-plagiat", "similitude"];
  const correctionKeywords = ["correction", "relecture", "corriger", "faute", "orthographe"];
  const acompteKeywords = ["acompte", "payer", "paiement", "regler", "reglement", "comment payer"];

  const hour = new Date().getHours();
  const greeting = hour < 18 ? "Bonjour" : "Bonsoir";
  let response = "";

  if (ribKeywords.some(k => text.includes(k))) {
    response = stage === "new"
      ? `Bien sur, voici nos coordonnees bancaires :\n\n${getRIB()}\n\nN'hesitez pas si vous avez des questions.`
      : `Voila pour les coordonnees :\n\n${getRIB()}`;
  } else if (acompteKeywords.some(k => text.includes(k))) {
    response = `L'acompte est de 30% du montant total, par virement bancaire. Une fois l'acompte recu on demarre la redaction.\n\nVous souhaitez les coordonnees pour le virement ?`;
  } else if (plagiatKeywords.some(k => text.includes(k))) {
    response = stage === "new"
      ? `On garantit un taux de plagiat inferieur a 5%. Chaque travail est verifie avec le logiciel Unicheck et on vous fournit le rapport.\n\nSi votre universite utilise Turnitin ou un autre outil, dites-le nous on s'adapte.`
      : `Le rapport anti-plagiat est inclus, on vous l'envoie avec le travail final. Taux garanti en dessous de 5%.`;
  } else if (correctionKeywords.some(k => text.includes(k))) {
    response = `Oui on fait aussi la correction et relecture. Les corrections sont illimitees jusqu'a validation de votre part.\n\nVous avez deja un document a corriger ou c'est pour une redaction complete ?`;
  } else if (urgentKeywords.some(k => text.includes(k))) {
    response = `On peut gerer les delais courts, ca depend du volume. Envoyez-moi les details (sujet, nombre de pages, date limite) et je vous dis tout de suite si c'est faisable.`;
  } else if (pricingKeywords.some(k => text.includes(k))) {
    response = stage === "new"
      ? `C'est 30 euros la page, avec un acompte de 30% pour demarrer. Les corrections sont illimitees et le rapport anti-plagiat est inclus.\n\nDonnez-moi votre sujet, le nombre de pages et votre delai, je vous fais un devis.`
      : `Pour rappel c'est 30 euros la page, acompte 30% au demarrage.\n\nEnvoyez-moi les details et je vous prepare le devis.`;
    } else if (greetingKeywords.some(k => text.includes(k)) || text === "hi") {
    response = stage === "new"
      ? `${greeting} ! Merci de nous contacter. On accompagne les etudiants pour la redaction de memoires, theses, TFE, VAE... avec un taux de plagiat garanti sous les 5%.\n\nQuel est votre projet ?`
      : `${greeting} ! Comment je peux vous aider ?`;
  } else if (callKeywords.some(k => text.includes(k))) {
    response = `Pas de souci, je vous rappelle des que possible. Si c'est urgent vous pouvez aussi m'appeler directement au +33 6 61 95 64 95.`;
  } else {
    const variants = stage === "new"
      ? [
          `Merci pour votre message ! Vous pouvez m'envoyer votre sujet, le nombre de pages et votre delai, je vous fais un devis rapidement.`,
          `Bien recu. Pour vous faire une proposition, j'aurais besoin de connaitre votre sujet, le nombre de pages souhaite et votre echeance.`,
          `Merci de nous contacter. Dites-moi en plus sur votre projet (sujet, pages, delai) et je reviens vers vous avec un devis.`,
        ]
      : stage === "returning"
      ? [
          `Bien recu, je regarde ca et je reviens vers vous.`,
          `Ok je prends note, je vous reponds rapidement.`,
          `C'est note, je m'en occupe.`,
        ]
      : [
          `Bien recu, je reviens vers vous tres vite.`,
          `Ok, je regarde et je vous tiens au courant.`,
          `C'est note !`,
        ];
    response = variants[Math.floor(Math.random() * variants.length)];
  }

  await sendWithTyping(from, response);
  trackAutoReply(from);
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
