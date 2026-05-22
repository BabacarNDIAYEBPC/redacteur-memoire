import { useLocation } from "wouter";
import { Phone, MessageCircle } from "lucide-react";
import { PHONE_HREF, PHONE_DISPLAY, WHATSAPP_HREF } from "@/lib/constants";

export default function FloatingCTAs() {
  const [location] = useLocation();
  if (location.startsWith("/contact")) return null;

  return (
    <div className="lg:hidden fixed bottom-4 right-4 z-30 flex flex-col gap-3">
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Écrire sur WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href={PHONE_HREF}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        aria-label={`Appeler le ${PHONE_DISPLAY}`}
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
