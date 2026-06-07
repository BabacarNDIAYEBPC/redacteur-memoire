import { Phone } from "lucide-react";

export function CallButton() {
  return (
    <a
      href="tel:+33661956495"
      className="fixed z-50 flex items-center gap-2 bg-[#ED2939] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      style={{ bottom: '24px', right: '88px' }}
      aria-label="Appeler le Rédacteur Mémoire"
    >
      {/* Desktop: full text */}
      <span className="hidden md:flex items-center gap-2 px-5 py-3">
        <Phone size={24} />
        <span className="font-bold text-sm whitespace-nowrap">+33 6 61 95 64 95</span>
      </span>

      {/* Mobile: compact icon */}
      <span className="md:hidden flex items-center justify-center w-14 h-14">
        <Phone size={28} />
      </span>

      {/* Mobile label above */}
      <span className="md:hidden absolute bottom-full mb-2 right-0 bg-[#ED2939] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md whitespace-nowrap pointer-events-none">
        Appeler
      </span>

      {/* Desktop tooltip left */}
      <span className="hidden md:block absolute right-full mr-3 bg-white text-gray-800 text-sm font-bold px-3 py-2 rounded-lg shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 border border-gray-100">
        Appeler maintenant
      </span>

      {/* Pulse animation ring */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#ED2939] opacity-30 animate-ping" style={{ animationDuration: '2s' }}></span>
    </a>
  );
}
