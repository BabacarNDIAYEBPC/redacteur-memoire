import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { buildWhatsAppUrl, detectLangFromPath } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const [location] = useLocation();
  const lang = detectLangFromPath(location);
  const whatsappUrl = buildWhatsAppUrl({ lang });
  const tooltip = lang === "en" ? "Chat with us on WhatsApp!" : "Discutons sur WhatsApp !";
  const mobileLabel = lang === "en" ? "Chat on WhatsApp" : "Discutons sur WhatsApp";
  const aria = lang === "en" ? "Contact us on WhatsApp" : "Contactez-nous sur WhatsApp";

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      aria-label={aria}
    >
      <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />

      {/* Desktop tooltip (visible on hover only) */}
      <span className="hidden md:block absolute right-full mr-4 bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-lg shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 border border-gray-100">
        {tooltip}
      </span>

      {/* Mobile label (always visible, positioned above icon) */}
      <span className="md:hidden absolute bottom-full mb-2 right-0 bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md whitespace-nowrap pointer-events-none border border-gray-100">
        {mobileLabel}
      </span>

      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping" style={{ animationDuration: '3s' }}></span>
    </motion.a>
  );
}
