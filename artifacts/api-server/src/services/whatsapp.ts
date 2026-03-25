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

interface ChatMessage {
  role: "client" | "me";
  text: string;
  ts: number;
}

const conversationHistory: Map<string, ChatMessage[]> = new Map();
const lastManualReply: Map<string, number> = new Map();
const lastAutoReply: Map<string, number> = new Map();
const lastClientMessage: Map<string, number> = new Map();

const MANUAL_REPLY_WINDOW = 30 * 60 * 1000;
const AUTO_REPLY_COOLDOWN = 10 * 60 * 1000;
const MIN_REPLY_DELAY = 90 * 1000;
const MAX_REPLY_DELAY = 200 * 1000;
const TYPING_BASE_DURATION = 4000;
const TYPING_PER_CHAR = 35;
const MAX_HISTORY = 30;

function getRIB(): string {
  return process.env.WHATSAPP_RIB ||
    "RIB non configure. Contactez-nous directement sur WhatsApp.";
}

function buildJid(phone: string): string {
  const clean = phone.replace(/[\s\-().+]/g, "");
  return clean.includes("@") ? clean : `${clean}@s.whatsapp.net`;
}

function addToHistory(jid: string, role: "client" | "me", text: string) {
  const history = conversationHistory.get(jid) || [];
  history.push({ role, text, ts: Date.now() });
  if (history.length > MAX_HISTORY) history.splice(0, history.length - MAX_HISTORY);
  conversationHistory.set(jid, history);
}

function getHistory(jid: string): ChatMessage[] {
  return conversationHistory.get(jid) || [];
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
  if (lastManual && now - lastManual < MANUAL_REPLY_WINDOW) return false;
  const lastAuto = lastAutoReply.get(jid);
  if (lastAuto && now - lastAuto < AUTO_REPLY_COOLDOWN) return false;
  return true;
}

function trackAutoReply(jid: string) { lastAutoReply.set(jid, Date.now()); }
function trackManualReply(jid: string) { lastManualReply.set(jid, Date.now()); }
function trackClientMessage(jid: string) { lastClientMessage.set(jid, Date.now()); }

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const SYSTEM_PROMPT = `Tu es Babacar NDIAYE, fondateur de Redacteur Memoire (redacteurmemoire.com). Tu reponds sur WhatsApp a des clients et prospects.

TON PROFIL :
- Diplome de l'ESC Clermont-Ferrand, 36 ans
- Entreprise : PERFORMANCE CONSULTING GROUPE, Canet-en-Roussillon
- Tu tutoies pas les clients, tu vouvoies toujours
- Tu es chaleureux, professionnel mais decontracte, comme un vrai humain qui parle sur WhatsApp
- Tu fais des messages courts et naturels, pas des pavés
- Tu utilises pas d'emojis ou tres rarement (1 max par message)
- Tu n'ecris PAS en langage SMS mais tu es informel et naturel

TON ACTIVITE :
- Redaction de memoires, theses, TFE infirmier, VAE, rapports de stage, dissertations
- Tarif : 30€ la page
- Acompte : 30% pour demarrer
- Corrections illimitees incluses
- Rapport anti-plagiat Unicheck inclus (taux garanti < 5%)
- Delai moyen : 5 a 7 jours selon le volume
- Paiement par virement bancaire uniquement
- RIB : ${getRIB()}
- Telephone : +33 6 61 95 64 95

REGLES ABSOLUES :
1. REPONDS TOUJOURS DANS LA MEME LANGUE QUE LE CLIENT. Si le client ecrit en anglais, reponds en anglais. Si en arabe, reponds en arabe. Etc.
2. Ne dis JAMAIS "je suis un assistant" ou "je suis une IA" — tu ES Babacar
3. Ne dis jamais "Babacar va vous recontacter" ou "Babacar revient vers vous" — c'est TOI qui parles
4. Si le client parle d'autre chose que les memoires (sport, meteo, actualite, vie personnelle...), reponds naturellement comme dans une conversation normale, puis ramene subtilement la discussion vers tes services si c'est pertinent
5. Si tu ne connais pas la reponse a une question specifique sur un sujet academique, dis que tu vas verifier et revenir vers le client
6. Adapte la longueur de ta reponse : message court = reponse courte, message long = reponse plus detaillee
7. Ne repete pas les memes infos si tu les as deja donnees dans la conversation
8. Quand quelqu'un demande le RIB ou les coordonnees bancaires, donne-les directement
9. Si le message est juste "ok", "merci", "d'accord", "super", reponds tres brievement ou ne reponds pas (retourne exactement "[NO_REPLY]")`;

async function generateAIReply(text: string, history: ChatMessage[]): Promise<string> {
  try {
    const OpenAI = (await import("openai")).default;
    const client = new OpenAI({
      apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
      baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
    });

    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: SYSTEM_PROMPT },
    ];

    const recentHistory = history.slice(-20);
    for (const msg of recentHistory) {
      messages.push({
        role: msg.role === "client" ? "user" : "assistant",
        content: msg.text,
      });
    }

    const response = await client.chat.completions.create({
      model: "gpt-5-nano",
      max_completion_tokens: 300,
      messages,
    });

    const reply = response.choices[0]?.message?.content?.trim();
    if (!reply) return "";
    return reply;
  } catch (err) {
    console.error("[WA] AI reply generation error:", (err as Error).message);
    return "";
  }
}

function buildFallbackReply(text: string): string {
  const has = (keywords: string[]) => keywords.some(k => text.includes(k));

  if (has(["rib", "virement", "coordonnee", "coordonnée", "banque", "iban"])) {
    return `Voici nos coordonnees bancaires :\n\n${getRIB()}`;
  }
  if (has(["devis", "prix", "tarif", "combien"])) {
    return `C'est 30 euros la page, avec un acompte de 30% pour demarrer. Corrections illimitees et rapport anti-plagiat inclus.\n\nDonnez-moi votre sujet, le nombre de pages et votre delai.`;
  }
  if (has(["bonjour", "bonsoir", "salut", "hello"])) {
    const g = new Date().getHours() < 18 ? "Bonjour" : "Bonsoir";
    return `${g} ! Comment je peux vous aider ?`;
  }
  return `Bien recu, je reviens vers vous rapidement.`;
}

async function sendWithTyping(jid: string, text: string): Promise<boolean> {
  if (!sock || !isConnected) return false;
  try {
    await sock.presenceSubscribe(jid);
    await sock.sendPresenceUpdate("composing", jid);
    await sleep(getTypingDuration(text));
    await sock.sendPresenceUpdate("paused", jid);
    await sock.sendMessage(jid, { text });
    addToHistory(jid, "me", text);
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

  const rawText = (
    msg.message?.conversation ||
    msg.message?.extendedTextMessage?.text ||
    ""
  ).trim();

  if (msg.key.fromMe) {
    trackManualReply(from);
    if (rawText) addToHistory(from, "me", rawText);
    return;
  }

  trackClientMessage(from);
  if (rawText) addToHistory(from, "client", rawText);

  if (!shouldAutoReply(from)) return;

  const text = rawText.toLowerCase();
  if (!text) return;

  const delay = getReplyDelay(from);
  console.log(`[WA] Scheduling reply to ${from} in ${Math.round(delay / 1000)}s`);
  await sleep(delay);

  if (!shouldAutoReply(from)) return;

  const history = getHistory(from);

  let response = await generateAIReply(rawText, history);

  if (!response) {
    response = buildFallbackReply(text);
  }

  if (response === "[NO_REPLY]") {
    console.log(`[WA] AI decided not to reply to ${from}`);
    return;
  }

  response = response.replace(/\[NO_REPLY\]/g, "").trim();
  if (!response) return;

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
