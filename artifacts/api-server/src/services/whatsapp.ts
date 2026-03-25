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

function pick(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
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

function buildContextualReply(text: string, history: ChatMessage[]): string {
  const hour = new Date().getHours();
  const greeting = hour < 18 ? "Bonjour" : "Bonsoir";
  const isFirstMessage = history.filter(m => m.role === "client").length <= 1;
  const clientMessages = history.filter(m => m.role === "client").map(m => m.text.toLowerCase());
  const allContext = clientMessages.join(" ");

  const alreadyGavePrice = history.some(m => m.role === "me" && m.text.includes("30 euros"));
  const alreadyGaveRIB = history.some(m => m.role === "me" && (m.text.includes("IBAN") || m.text.includes("coordonnees bancaires")));
  const alreadyIntroduced = history.some(m => m.role === "me" && m.text.includes("redaction de memoires"));

  const has = (keywords: string[]) => keywords.some(k => text.includes(k));

  if (has(["rib", "virement", "coordonnee", "coordonnée", "banque", "iban"])) {
    if (alreadyGaveRIB) return `Les voici a nouveau :\n\n${getRIB()}`;
    return isFirstMessage
      ? `Bien sur, voici nos coordonnees bancaires :\n\n${getRIB()}\n\nN'hesitez pas si vous avez des questions.`
      : `Voila :\n\n${getRIB()}`;
  }

  if (has(["acompte", "payer", "paiement", "regler", "reglement", "comment payer"])) {
    if (alreadyGavePrice) {
      return pick([
        `L'acompte c'est 30% du montant total, par virement. Vous voulez que je vous envoie les coordonnees ?`,
        `C'est 30% a la commande par virement bancaire. Des que c'est recu on lance la redaction. Je vous envoie le RIB ?`,
      ]);
    }
    return `L'acompte est de 30% du montant total, par virement bancaire. Une fois recu on demarre directement.\n\nVous souhaitez les coordonnees pour le virement ?`;
  }

  if (has(["plagiat", "turnitin", "unicheck", "anti-plagiat", "similitude", "taux"])) {
    return pick([
      `On garantit un taux inferieur a 5%. On utilise Unicheck et on vous fournit le rapport avec le travail final.`,
      `Le rapport anti-plagiat est inclus dans la prestation. Taux garanti sous les 5%, verifie avec Unicheck.\n\nSi votre fac utilise un autre logiciel dites-le moi, on s'adapte.`,
    ]);
  }

  if (has(["correction", "relecture", "corriger", "faute", "orthographe", "reformuler", "ameliorer"])) {
    return pick([
      `Oui bien sur, on fait aussi la correction et relecture. C'est illimite jusqu'a votre validation.\n\nVous avez deja un document ou c'est pour une redaction complete ?`,
      `On peut corriger et ameliorer votre document, pas de souci. Envoyez-le moi et je vous fais un retour.`,
    ]);
  }

  if (has(["urgent", "rapidement", "vite", "pressé", "deadline", "demain", "cette semaine", "dans 3 jours", "en 2 jours"])) {
    return pick([
      `On gere les urgences, ca depend du volume. Dites-moi combien de pages et votre date limite, je vous dis tout de suite si c'est faisable.`,
      `Pas de panique, on a l'habitude des delais serres. Envoyez-moi les details et je vous confirme rapidement.`,
    ]);
  }

  if (has(["devis", "prix", "tarif", "combien", "coût", "cout", "budget", "estimation"])) {
    if (alreadyGavePrice) {
      return pick([
        `Pour rappel c'est 30 euros la page. Envoyez-moi les details de votre projet et je vous prepare un devis precis.`,
        `Comme je disais, c'est 30€/page avec acompte 30%. Dites-moi votre sujet et le nombre de pages.`,
      ]);
    }
    return pick([
      `C'est 30 euros la page, avec un acompte de 30% pour demarrer. Corrections illimitees et rapport anti-plagiat inclus.\n\nDonnez-moi votre sujet, le nombre de pages et votre delai.`,
      `Nos tarifs : 30€ par page, acompte 30% au demarrage. Tout est inclus (corrections, anti-plagiat).\n\nQuel est votre projet ?`,
    ]);
  }

  if (has(["bonjour", "bonsoir", "salut", "hello", "bsr", "bjr"]) || text === "hi") {
    if (alreadyIntroduced) {
      return pick([
        `${greeting} ! Comment je peux vous aider ?`,
        `${greeting} ! Qu'est-ce que je peux faire pour vous ?`,
        `${greeting}, je vous ecoute.`,
      ]);
    }
    return pick([
      `${greeting} ! Merci de nous contacter. On accompagne les etudiants pour la redaction de memoires, theses, TFE, VAE... avec un taux de plagiat garanti sous les 5%.\n\nQuel est votre projet ?`,
      `${greeting} ! Je suis specialise dans la redaction academique (memoires, theses, rapports de stage...). Dites-moi ce dont vous avez besoin, je vous reponds rapidement.`,
    ]);
  }

  if (has(["appel", "rappel", "téléphone", "telephone", "appeler"])) {
    return pick([
      `Pas de souci, je vous rappelle des que possible. Si c'est urgent appelez-moi directement au +33 6 61 95 64 95.`,
      `C'est note, je vous appelle rapidement. Sinon vous pouvez me joindre au +33 6 61 95 64 95.`,
    ]);
  }

  if (has(["merci", "super", "parfait", "d'accord", "entendu", "top", "genial", "nickel", "ok merci", "cool"])) {
    return pick([
      `Avec plaisir ! N'hesitez pas si vous avez d'autres questions.`,
      `De rien, je suis la si besoin.`,
      `Pas de quoi ! A bientot.`,
    ]);
  }

  if (has(["memoire", "mémoire", "these", "thèse", "rapport", "stage", "tfe", "vae", "dossier", "dissertation", "essai"])) {
    const hasPages = text.match(/(\d+)\s*pages?/);
    if (hasPages) {
      const pages = parseInt(hasPages[1]);
      const total = pages * 30;
      const acompte = Math.round(total * 0.3);
      return `Pour ${pages} pages ca ferait ${total}€ au total, avec un acompte de ${acompte}€ pour demarrer.\n\nEnvoyez-moi votre sujet et votre delai, je vous fais un devis precis.`;
    }
    return pick([
      `D'accord, je peux vous aider pour ca. Quel est votre sujet exactement, combien de pages et pour quand ?`,
      `Pas de souci, c'est notre specialite. Dites-moi le sujet, le nombre de pages et votre echeance.`,
      `On gere ca regulierement. Envoyez-moi les details (sujet, pages, deadline) et je vous fais une proposition.`,
    ]);
  }

  if (has(["page", "pages"]) && text.match(/\d+/)) {
    const pagesMatch = text.match(/(\d+)/);
    if (pagesMatch) {
      const pages = parseInt(pagesMatch[1]);
      if (pages > 0 && pages < 500) {
        const total = pages * 30;
        const acompte = Math.round(total * 0.3);
        return `Pour ${pages} pages, ca fait ${total}€ au total (30€/page). L'acompte serait de ${acompte}€.\n\nQuel est votre sujet et votre delai ?`;
      }
    }
  }

  if (has(["delai", "délai", "combien de temps", "quand", "livraison", "duree", "durée"])) {
    return pick([
      `Ca depend du volume et de la complexite. En general comptez 5 a 7 jours pour un memoire standard. Pour les urgences on peut accelerer.\n\nC'est combien de pages ?`,
      `Les delais varient selon le projet. Dites-moi le nombre de pages et je vous donne un calendrier precis.`,
    ]);
  }

  if (has(["garantie", "remboursement", "satisfait", "pas content", "probleme"])) {
    return pick([
      `Les corrections sont illimitees jusqu'a votre satisfaction. On ne vous lache pas tant que le travail n'est pas valide par vous.`,
      `On travaille jusqu'a votre validation complete. Corrections illimitees, c'est inclus dans le tarif.`,
    ]);
  }

  if (has(["exemple", "echantillon", "extrait", "voir", "montrer", "preuve"])) {
    return `On ne partage pas les travaux d'autres clients par confidentialite, mais on peut vous faire un premier chapitre ou une introduction pour que vous jugiez la qualite avant de continuer. Ca vous interesse ?`;
  }

  if (has(["comment", "fonctionnement", "processus", "etape", "procedure", "comment ca marche", "comment ca se passe"])) {
    return `C'est simple :\n\n1. Vous m'envoyez votre sujet et les consignes\n2. Je vous fais un devis\n3. Vous versez l'acompte de 30%\n4. On redige et on vous envoie le travail\n5. Corrections illimitees jusqu'a validation\n6. Solde a la livraison finale\n\nUne question ?`;
  }

  if (text.length > 80) {
    return pick([
      `Merci pour ces details, je regarde ca attentivement et je reviens vers vous avec une proposition.`,
      `Bien recu, c'est tres clair. Je vous prepare un retour rapidement.`,
      `Ok j'ai bien note tout ca. Je reviens vers vous avec un devis et un calendrier.`,
    ]);
  }

  if (text.length < 15) {
    return pick([
      `Dites-moi en plus, je suis la pour vous aider.`,
      `Je vous ecoute, n'hesitez pas a detailler votre besoin.`,
      `Allez-y, je suis disponible.`,
    ]);
  }

  return pick([
    `Bien recu, je regarde ca et je vous reponds rapidement.`,
    `Ok, je prends note. Je reviens vers vous.`,
    `C'est note ! Je vous fais un retour tres vite.`,
    `Merci pour votre message, je m'en occupe.`,
  ]);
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
  const response = buildContextualReply(text, history);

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
