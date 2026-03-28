import { Phone, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-primary text-white text-sm py-2 px-4 hidden md:block">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a
            href="tel:+33661956495"
            className="flex items-center gap-2 hover:text-secondary transition-colors"
          >
            <Phone size={14} />
            <span>+33 6 61 95 64 95</span>
          </a>
          <a
            href="mailto:redaction@redacteurmemoire.com"
            className="flex items-center gap-2 hover:text-secondary transition-colors"
          >
            <Mail size={14} />
            <span>redaction@redacteurmemoire.com</span>
          </a>
        </div>
        <a
          href="/contact"
          className="bg-[#1a6fb5] text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-[#155d99] transition-colors"
        >
          Demander un devis gratuit
        </a>
      </div>
    </div>
  );
}
