import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { Link } from "wouter";

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  isHtml?: boolean;
  options?: string[];
};

type QA = {
  keywords: string[];
  answer: string;
  isHtml?: boolean;
  delay?: number;
};

const QA_BASE: QA[] = [
  {
    keywords: ["délai", "temps", "urgent", "rapide", "semaine", "jour"],
    answer: "Nos délais s'adaptent à votre situation :\n• Standard : 3 à 6 semaines pour un mémoire complet\n• Express : 7 à 14 jours\n• Urgent : moins de 7 jours (sur devis)\n\nNous livrons toujours à l'heure, même en urgence.",
    delay: 1200,
  },
  {
    keywords: ["tarif", "prix", "coût", "combien", "budget", "euro", "page"],
    answer: "Notre tarif standard est de 30 €/page, tout inclus :\n• Rédaction 100% originale\n• Rapport anti-plagiat (< 5%)\n• Corrections illimitées\n• Accompagnement soutenance\n\nDemandez un devis gratuit pour un tarif personnalisé selon votre projet et votre délai.",
    delay: 1100,
  },
  {
    keywords: ["comment", "fonctionne", "processus", "étape", "marche"],
    answer: "Le processus est simple :\n1. Vous demandez un devis gratuit\n2. Nous validons votre plan ensemble\n3. Rédaction avec livraisons partielles\n4. Vous validez chaque partie\n5. Livraison finale + rapport anti-plagiat",
    delay: 1400,
  },
  {
    keywords: ["thèse", "doctorat", "phd"],
    answer: "Oui, absolument ! Nous avons des rédacteurs de niveau doctoral pour accompagner la rédaction, structuration, correction et amélioration de votre thèse de doctorat, dans tous les domaines.",
    delay: 900,
  },
  {
    keywords: ["tfe", "infirmier", "soignant", "infirmière"],
    answer: "Le TFE infirmier est l'une de nos spécialités ! Nous avons des rédacteurs experts en sciences infirmières, capables de traiter des problématiques cliniques complexes avec rigueur.",
    delay: 900,
  },
  {
    keywords: ["vae", "validation", "acquis", "expérience"],
    answer: "Nous rédigeons des dossiers VAE complets — livret 1 et livret 2 — en valorisant votre expérience professionnelle selon les référentiels de compétences de votre certification.",
    delay: 1000,
  },
  {
    keywords: ["rapport", "stage"],
    answer: "Oui, nous rédigeons des rapports de stage pour tous les niveaux : BTS, Licence, Master. Structure professionnelle, analyse critique, recommandations — tout y est.",
    delay: 800,
  },
  {
    keywords: ["plagiat", "original", "copie", "similitude"],
    answer: "Zéro plagiat garanti ! Chaque document est rédigé 100% sur mesure. Nous utilisons des logiciels professionnels (Unicheck, PlagScan) et livrons un rapport anti-plagiat avec un taux inférieur à 5%.",
    delay: 1000,
  },
  {
    keywords: ["confidential", "secret", "anonyme", "discret", "privé"],
    answer: "La confidentialité absolue est notre engagement. Vos informations ne sont jamais partagées. Nous signons si besoin un accord de confidentialité et cédons tous les droits d'auteur.",
    delay: 900,
  },
  {
    keywords: ["contact", "parler", "humain", "telephone", "whatsapp", "joindre", "appel"],
    answer: "Bien sûr ! Vous pouvez nous contacter par :\n• 📱 WhatsApp : +33 6 61 95 64 95\n• 📧 Email : redaction@redacteurmemoire.com\n• 📝 Formulaire de devis sur notre site\n\nNous répondons en général dans la journée.",
    isHtml: false,
    delay: 800,
  },
  {
    keywords: ["domaine", "matière", "spécialité", "sujet", "droit", "finance", "marketing", "psychologie"],
    answer: "Nous couvrons tous les domaines : Finance, Marketing, Commerce, Droit, Économie, Sociologie, Psychologie, Géographie, Sciences Politiques, Santé, Éducation spécialisée, Géopolitique et bien d'autres.",
    delay: 1000,
  },
  {
    keywords: ["paiement", "virement", "carte", "paypal", "acompte", "rib", "coordonnées bancaires", "banque"],
    answer: "Modalités de paiement :\n• Acompte de 30% au démarrage\n• Solde à la livraison finale\n• Virement bancaire, PayPal ou carte bancaire\n\nLes coordonnées bancaires (RIB) sont transmises uniquement par WhatsApp sécurisé après validation de votre projet. 📱",
    delay: 900,
  },
  {
    keywords: ["correction", "relecture", "révision", "améliorer"],
    answer: "Oui ! Nous proposons aussi des services de correction et relecture approfondies — fond, forme, style, bibliographie — pour des mémoires déjà rédigés.",
    delay: 800,
  },
];

function getResponse(text: string): { answer: string; isHtml?: boolean; delay: number } {
  const lower = text.toLowerCase();
  for (const qa of QA_BASE) {
    if (qa.keywords.some(k => lower.includes(k))) {
      return { answer: qa.answer, isHtml: qa.isHtml, delay: qa.delay ?? 1000 };
    }
  }
  return {
    answer: "Je n'ai pas bien compris votre question. Vous pouvez nous écrire directement sur WhatsApp (+33 6 61 95 64 95) ou utiliser le formulaire de devis pour une réponse rapide.",
    delay: 800,
  };
}

const QUICK_OPTIONS = [
  "Quels sont vos délais ?",
  "Quels sont vos tarifs ?",
  "Comment ça marche ?",
  "Faites-vous les thèses ?",
  "TFE infirmier ?",
  "Zéro plagiat garanti ?",
  "Je veux vous contacter",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [hasNewMsg, setHasNewMsg] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Bonjour ! 👋 Je suis l'assistant de Rédacteur Mémoire. Comment puis-je vous aider ?",
      options: QUICK_OPTIONS.slice(0, 4),
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => setHasNewMsg(true), 8000);
      return () => clearTimeout(t);
    } else {
      setHasNewMsg(false);
    }
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    const { answer, isHtml, delay } = getResponse(text);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: answer,
        isHtml,
      }]);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") sendMessage(inputValue);
  };

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-24 right-5 z-50">
        <AnimatePresence>
          {(isHovered || hasNewMsg) && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute -top-12 right-0 bg-white text-primary text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-gray-100 whitespace-nowrap"
            >
              💬 Une question ?
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-14 h-14 rounded-full bg-primary text-white shadow-xl flex items-center justify-center hover:bg-primary/90 transition-colors"
          aria-label="Chat"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          {hasNewMsg && !isOpen && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white animate-pulse" />
          )}
        </motion.button>
      </div>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed bottom-44 right-5 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ maxHeight: "70vh" }}
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">Assistant Rédacteur Mémoire</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70 text-xs">En ligne</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div className="max-w-[78%] space-y-2">
                    <div className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-tr-sm'
                        : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                    {msg.options && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => sendMessage(opt)}
                            className="text-xs px-2.5 py-1.5 rounded-full bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all font-medium"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-3.5 h-3.5 text-primary" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-100">
                    <div className="flex gap-1 items-center">
                      {[0, 1, 2].map(i => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                          className="w-2 h-2 rounded-full bg-primary/40 block"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick options row */}
            <div className="px-3 pt-2 pb-1 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto scrollbar-none">
              {QUICK_OPTIONS.slice(4).map(opt => (
                <button
                  key={opt}
                  onClick={() => sendMessage(opt)}
                  className="text-xs whitespace-nowrap px-2.5 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-primary hover:text-white transition-all font-medium flex-shrink-0"
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Posez votre question..."
                className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                disabled={isTyping}
              />
              <button
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
