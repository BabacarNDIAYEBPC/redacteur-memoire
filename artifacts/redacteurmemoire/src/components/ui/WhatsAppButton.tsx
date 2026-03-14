import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  // Placeholder number - user will update later
  const phoneNumber = "33600000000"; 
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Bonjour,%20je%20souhaite%20avoir%20des%20informations%20sur%20vos%20services%20de%20r%C3%A9daction.`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-lg shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 border border-gray-100">
        Discutons sur WhatsApp !
      </span>
      
      {/* Ping animation */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping" style={{ animationDuration: '3s' }}></span>
    </motion.a>
  );
}
