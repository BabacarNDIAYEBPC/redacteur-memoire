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

function getRIB(): string {
  return process.env.WHATSAPP_RIB ||
    "RIB non configuré. Contactez Babacar directement sur WhatsApp.";
}

function buildJid(phone: string): string {
  const clean = phone.replace(/[\s\-().+]/g, "");
  return clean.includes("@") ? clean : `${clean}@s.whatsapp.net`;
}

async function handleIncomingMessage(msg: any) {
  if (!sock || !isConnected) return;

  const text = (
    msg.message?.conversation ||
    msg.message?.extendedTextMessage?.text ||
    ""
  ).toLowerCase().trim();

  const from = msg.key.remoteJid;
  if (!from || msg.key.fromMe) return;

  if (
    text.includes("rib") ||
    text.includes("virement") ||
    text.includes("coordonnée") ||
    text.includes("banque") ||
    text.includes("iban")
  ) {
    await sendText(
      from,
      `💳 *Coordonnées bancaires — Performance Consulting Groupe*\n\n${getRIB()}\n\n_Ces informations sont strictement confidentielles._`
    );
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
      `📋 *Tarifs Rédacteur Mémoire*\n\n` +
      `• *30 € par page rédigée*\n` +
      `• Acompte de 30% au démarrage\n` +
      `• Corrections illimitées incluses\n` +
      `• Anti-plagiat Unicheck fourni\n` +
      `• Livraison dans les délais garantis\n\n` +
      `Pour votre devis personnalisé :\n${SITE_URL}/contact\n\n` +
      `_Babacar vous répondra sous 24h_ 🎓`
    );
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
      `👋 *Bonjour ! Je suis l'assistant de Rédacteur Mémoire.*\n\n` +
      `Je peux vous aider avec :\n\n` +
      `📋 Tapez *"devis"* → tarifs et conditions\n` +
      `💳 Tapez *"rib"* → coordonnées bancaires\n` +
      `📞 Tapez *"appel"* → demander à être rappelé\n\n` +
      `Ou Babacar vous répond directement 😊`
    );
  } else if (
    text.includes("appel") ||
    text.includes("rappel") ||
    text.includes("téléphone") ||
    text.includes("telephone")
  ) {
    await sendText(
      from,
      `📞 *Rappel téléphonique*\n\n` +
      `Votre demande de rappel a bien été notée.\n` +
      `Babacar NDIAYE vous contactera dans les *24 heures*.\n\n` +
      `En attendant, vous pouvez :\n` +
      `• Remplir notre formulaire pour un devis rapide :\n${SITE_URL}/contact\n` +
      `• Nous écrire directement ici — nous répondons vite !`
    );
  } else if (text.includes("merci") || text.includes("ok") || text.includes("super")) {
    await sendText(
      from,
      `😊 Avec plaisir ! N'hésitez pas si vous avez d'autres questions.\n\n` +
      `Bonne continuation — toute l'équipe de Rédacteur Mémoire est là pour votre réussite ! 🎓`
    );
  } else {
    await sendText(
      from,
      `🎓 *Rédacteur Mémoire — Service académique d'excellence*\n\n` +
      `Merci pour votre message ! Babacar NDIAYE vous répondra très prochainement.\n\n` +
      `En attendant :\n` +
      `📋 Tapez *"devis"* pour les tarifs\n` +
      `💳 Tapez *"rib"* pour le virement\n` +
      `🌐 ${SITE_URL}`
    );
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
        caption: `📋 Votre devis personnalisé est en pièce jointe.`,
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
        console.log("[WA] ✅ WhatsApp connected successfully!");
      }
    });

    sock.ev.on("messages.upsert", async (m: any) => {
      for (const msg of m.messages) {
        if (!msg.key.fromMe && m.type === "notify") {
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
