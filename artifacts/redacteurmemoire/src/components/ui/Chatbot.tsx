import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, ChevronRight } from "lucide-react";
import { Link } from "wouter";

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  isHtml?: boolean;
};

const INITIAL_OPTIONS = [
  "Quels sont vos délais ?",
  "Quels sont vos tarifs ?",
  "Comment ça marche ?",
  "Faites-vous les thèses ?",
  "Je veux vous contacter"
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Bonjour ! Je suis l'assistant de Rédacteur Mémoire. Comment puis-je vous aider aujourd'hui ?"
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleOptionClick = (option: string) => {
    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: option };
    setMessages(prev => [...prev, userMsg]);

    // Simulate thinking
    setTimeout(() => {
      let botResponse = "";
      let isHtml = false;

      switch (option) {
        case "Quels sont vos délais ?":
          botResponse = "Nous pouvons nous adapter à vos contraintes. En général, comptez 2 à 4 semaines pour un mémoire complet, mais nous proposons aussi des services d'urgence (moins de 7 jours).";
          break;
        case "Quels sont vos tarifs ?":
          botResponse = "Nos tarifs dépendent de la complexité, du nombre de pages et du délai. Vous pouvez consulter notre grille indicative sur la page Tarifs, ou demander un devis gratuit pour un prix exact.";
          break;
        case "Comment ça marche ?":
          botResponse = "1. Vous demandez un devis.\n2. Nous validons le plan ensemble.\n3. Rédaction avec livraisons partielles pour validation.\n4. Livraison finale avec rapport anti-plagiat.";
          break;
        case "Faites-vous les thèses ?":
          botResponse = "Oui ! Nous avons des rédacteurs de niveau doctoral pour vous accompagner dans la rédaction, correction ou structuration de votre thèse de doctorat.";
          break;
        case "Je veux vous contacter":
          botResponse = "Parfait ! Vous pouvez utiliser notre formulaire de contact ou nous joindre sur WhatsApp.";
          break;
        default:
          botResponse = "Je n'ai pas bien compris. Souhaitez-vous parler à un humain ?";
      }

      const botMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        sender: 'bot', 
        text: botResponse,
        isHtml
      };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  return (
    <>
      {/* Chat Toggle Button (positioned slightly above WhatsApp) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-40 bg-primary text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border-2 border-secondary/20"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-40 right-6 z-50 w-[350px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ height: '500px', maxHeight: '60vh' }}
          >
            {/* Header */}
            <div className="bg-primary p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Bot size={24} className="text-secondary" />
                </div>
                <div>
                  <h3 className="font-display font-bold">Assistant RM</h3>
                  <p className="text-xs text-white/70">En ligne</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-tr-sm' 
                        : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {/* Predefined Options - only show if last message is from bot */}
              {messages[messages.length - 1].sender === 'bot' && (
                <div className="flex flex-col gap-2 mt-2">
                  <p className="text-xs text-gray-500 font-medium ml-1">Questions fréquentes :</p>
                  <div className="flex flex-wrap gap-2">
                    {INITIAL_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleOptionClick(opt)}
                        className="text-left text-xs bg-white border border-secondary/30 text-primary px-3 py-2 rounded-xl hover:bg-secondary hover:text-white transition-colors flex items-center gap-1 group shadow-sm"
                      >
                        {opt}
                        <ChevronRight size={12} className="opacity-50 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 text-center">
                    <Link 
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-block text-xs font-medium text-secondary hover:underline"
                    >
                      Aller au formulaire de contact
                    </Link>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area (Disabled for this simple version, forces use of options) */}
            <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" 
                placeholder="Choisissez une question ci-dessus..." 
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 text-sm focus:outline-none focus:border-secondary cursor-not-allowed text-gray-400"
                disabled
              />
              <button 
                disabled
                className="w-10 h-10 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center cursor-not-allowed"
              >
                <Send size={18} className="ml-1" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
