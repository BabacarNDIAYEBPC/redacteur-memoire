import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, FileText } from "lucide-react";

const navLinks = [
  { label: "Services", path: "/services" },
  { label: "Devis", path: "/devis" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 text-secondary" />
            </div>
            <span className="font-display font-bold text-lg text-primary tracking-tight group-hover:text-secondary transition-colors">
              Rédacteur Rapport de Stage
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  location === link.path ? "text-secondary" : "text-text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+33661956495"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              06 61 95 64 95
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setOpen(false)}
              className={`block text-sm font-medium py-2 ${
                location === link.path ? "text-secondary" : "text-text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+33661956495"
            className="flex items-center gap-2 px-4 py-3 bg-primary text-white text-sm font-semibold rounded-lg"
          >
            <Phone className="w-4 h-4" />
            06 61 95 64 95
          </a>
        </div>
      )}
    </nav>
  );
}
