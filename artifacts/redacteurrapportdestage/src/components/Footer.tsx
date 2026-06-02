import { Link } from "wouter";
import { FileText, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <FileText className="w-4 h-4 text-secondary" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                Rédacteur Rapport de Stage
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Rédaction académique de haut niveau pour rapports de stage, mémoires et thèses.
              Expertise, confidentialité et délais rapides.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4 text-secondary">Navigation</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/devis" className="hover:text-white transition-colors">Demande de devis</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/a-propos" className="hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4 text-secondary">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <a href="tel:+33661956495" className="hover:text-white transition-colors">+33 06 61 95 64 95</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <a href="mailto:redaction@redacteurmemoire.com" className="hover:text-white transition-colors">redaction@redacteurmemoire.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <span>10 Rue Penthièvre, 75008 Paris</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© 2026 Rédacteur Rapport de Stage. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link>
            <Link href="/cgv" className="hover:text-white transition-colors">CGV</Link>
            <Link href="/politique-de-confidentialite" className="hover:text-white transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
