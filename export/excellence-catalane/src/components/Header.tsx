import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, MATIERES, BRAND } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [matOpen, setMatOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 group" aria-label={`${BRAND} — accueil`}>
            <span className="inline-block w-2 h-8 bg-primary rounded-sm" aria-hidden />
            <span className="inline-block w-2 h-8 bg-secondary rounded-sm -ml-1" aria-hidden />
            <div className="ml-2 leading-tight">
              <div className="font-serif text-lg lg:text-xl font-semibold text-foreground">
                Excellence <span className="text-primary">Catalane</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground hidden sm:block">
                Cours particuliers · Perpignan
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            <Link
              href="/"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive("/") && location === "/" ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Accueil
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setMatOpen(true)}
              onMouseLeave={() => setMatOpen(false)}
            >
              <button
                className={`px-3 py-2 text-sm font-medium rounded-md flex items-center gap-1 transition-colors ${location.startsWith("/matieres") ? "text-primary" : "text-foreground hover:text-primary"}`}
                onClick={() => setMatOpen((v) => !v)}
                aria-expanded={matOpen}
                aria-haspopup="true"
              >
                Matières <ChevronDown className="w-4 h-4" />
              </button>
              {matOpen && (
                <div className="absolute top-full left-0 pt-2 w-64">
                  <div className="bg-card border border-border rounded-lg shadow-lg py-2">
                    {MATIERES.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/matieres/${m.slug}`}
                        className="block px-4 py-2 text-sm hover:bg-accent transition-colors"
                        onClick={() => setMatOpen(false)}
                      >
                        {m.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {navLinks.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive(l.href) ? "text-primary" : "text-foreground hover:text-primary"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold shadow-sm hover:bg-primary/90 transition-colors"
              aria-label={`Appeler le ${PHONE_DISPLAY}`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">{PHONE_DISPLAY}</span>
              <span className="md:hidden">Appeler</span>
            </a>
            <a
              href={PHONE_HREF}
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-md"
              aria-label={`Appeler le ${PHONE_DISPLAY}`}
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-accent"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border bg-background" aria-label="Navigation mobile">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(l.href) ? "bg-accent text-primary" : "text-foreground hover:bg-accent"}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 px-3 text-xs uppercase tracking-widest text-muted-foreground">
              Matières
            </div>
            {MATIERES.map((m) => (
              <Link
                key={m.slug}
                href={`/matieres/${m.slug}`}
                className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-accent"
                onClick={() => setOpen(false)}
              >
                {m.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
