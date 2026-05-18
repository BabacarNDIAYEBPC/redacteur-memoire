import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const memoiresTypes = [
  { name: "DSCG", path: "/memoire-dscg" },
  { name: "DEC", path: "/memoire-dec" },
  { name: "Finance", path: "/memoire-finance" },
  { name: "Marketing", path: "/memoire-marketing" },
  { name: "Psychologie", path: "/memoire-psychologie" },
  { name: "Management", path: "/memoire-management" },
  { name: "Éduc Spécialisé", path: "/memoire-educateur-specialise" },
  { name: "RH", path: "/memoire-rh" },
  { name: "TFE Infirmier", path: "/tfe-infirmier" },
  { name: "Communication", path: "/memoire-communication" },
];

const autresServices = [
  { name: "Tous nos services", path: "/services" },
  { name: "Dossier VAE", path: "/vae" },
  { name: "Rapport de Stage", path: "/rapport-de-stage" },
  { name: "Article Scientifique", path: "/article-scientifique" },
  { name: "PowerPoint Soutenance", path: "/powerpoint-soutenance" },
  { name: "Pitch de Soutenance", path: "/pitch-soutenance" },
  { name: "Coaching Soutenance", path: "/coaching-soutenance" },
];

const navLinks = [
  { name: "Accueil", path: "/" },
  // Services is replaced by mega-menu
  { name: "Tarifs", path: "/tarifs" },
  { name: "À Propos", path: "/a-propos" },
  { name: "Témoignages", path: "/temoignages" },
  { name: "Glossaire", path: "/glossaire" },
  { name: "Blog", path: "/blog" },
  { name: "Vidéos", path: "/videos" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isHome = location === "/";
  const isOpaque = isScrolled || mobileMenuOpen || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Top Contact Bar */}
      {!mobileMenuOpen && (
        <div className={cn("text-white py-2.5 px-4 hidden md:block border-b border-white/10 transition-all duration-300", isScrolled ? "bg-primary py-1.5" : "bg-primary/95")}>
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="tel:+33661956495" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <span className="inline-flex w-[20px] h-[14px] rounded-[2px] overflow-hidden shadow-sm flex-shrink-0">
                  <span className="w-1/3 h-full bg-[#002395]"></span>
                  <span className="w-1/3 h-full bg-white"></span>
                  <span className="w-1/3 h-full bg-[#ED2939]"></span>
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span className="text-sm font-semibold tracking-wide">+33 6 61 95 64 95</span>
              </a>
              <a href="mailto:redaction@redacteurmemoire.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span className="text-sm font-semibold tracking-wide">redaction@redacteurmemoire.com</span>
              </a>
              <div className="flex items-center gap-2 text-white/90">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span className="text-sm font-semibold tracking-wide">7j/7 · 8h-20h</span>
              </div>
            </div>
            <a href="#devis" onClick={(e) => { e.preventDefault(); document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }); }} className="bg-secondary text-primary text-sm font-bold px-4 py-1.5 rounded-full hover:bg-white transition-colors cursor-pointer">
              Demander un devis →
            </a>
          </div>
        </div>
      )}
      <div
        className={cn(
          "transition-all duration-300 w-full",
          isOpaque ? "bg-white shadow-sm py-2" : "bg-transparent py-3"
        )}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center group hover:opacity-90 transition-opacity">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="Rédacteur Mémoire"
              className="h-[72px] md:h-[104px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-secondary relative py-1",
                location === "/"
                  ? "text-secondary"
                  : "text-foreground"
              )}
            >
              Accueil
              {location === "/" && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                />
              )}
            </Link>

            {/* Mega Menu Services */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="Ouvrir le menu Services"
                aria-expanded={dropdownOpen}
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors hover:text-secondary relative py-1 focus:outline-none",
                  location.includes("/memoire") || location === "/services" || location === "/vae" || location === "/rapport-de-stage" || location === "/article-scientifique"
                    ? "text-secondary"
                    : "text-foreground"
                )}
              >
                Services <ChevronDown size={16} className={cn("transition-transform duration-200", dropdownOpen && "rotate-180")} />
                {(location.includes("/memoire") || location === "/services" || location === "/vae" || location === "/rapport-de-stage" || location === "/article-scientifique") && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex gap-8 z-50"
                  >
                    {/* Types de Mémoires */}
                    <div className="flex-1">
                      <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Types de Mémoires</h3>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                        {memoiresTypes.map((item) => (
                          <Link 
                            key={item.path} 
                            href={item.path}
                            onClick={() => setDropdownOpen(false)}
                            className="text-sm text-foreground hover:text-secondary hover:bg-gray-50 px-2 py-1.5 rounded-lg transition-colors block"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                    
                    {/* Autres Services */}
                    <div className="w-1/3 bg-gray-50 -my-6 -mr-6 p-6 rounded-r-2xl border-l border-gray-100">
                      <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Autres Services</h3>
                      <div className="flex flex-col gap-3">
                        {autresServices.map((item) => (
                          <Link 
                            key={item.path} 
                            href={item.path}
                            onClick={() => setDropdownOpen(false)}
                            className="text-sm font-medium text-primary hover:text-secondary transition-colors block"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.filter(l => l.path !== "/").map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-secondary relative py-1",
                  location === link.path
                    ? "text-secondary"
                    : "text-foreground"
                )}
              >
                {link.name}
                {location === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </Link>
            ))}
            <a 
              href="#devis"
              onClick={(e) => { e.preventDefault(); document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }); }}
              className={cn(
                "px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer",
                "bg-[#1a6fb5] text-white hover:bg-[#155d99]"
              )}
            >
              Devis Gratuit
            </a>
          </nav>

          {/* Phone number — mobile only */}
          <a
            href="tel:+33661956495"
            className="md:hidden flex items-center gap-1.5 text-white font-semibold text-sm bg-[#ED2939] px-3 py-2 rounded-lg shadow-sm"
          >
            <span className="inline-flex w-[18px] h-[12px] rounded-[2px] overflow-hidden flex-shrink-0 border border-white/30">
              <span className="w-1/3 h-full bg-[#002395]"></span>
              <span className="w-1/3 h-full bg-white"></span>
              <span className="w-1/3 h-full bg-[#ED2939]"></span>
            </span>
            <Phone size={15} className="text-white flex-shrink-0" />
            <span className="whitespace-nowrap">+33 6 61 95 64 95</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2.5 rounded-lg bg-white text-primary shadow-sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden h-[calc(100vh-70px)] overflow-y-auto"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-medium p-2 rounded-lg transition-colors",
                  location === "/" ? "bg-primary/5 text-primary" : "text-foreground hover:bg-gray-50"
                )}
              >
                Accueil
              </Link>

              <div className="border-y border-gray-100 py-3 my-2">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3 px-2">Mémoires par domaine</p>
                <div className="grid grid-cols-2 gap-2 pl-4">
                  {memoiresTypes.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm p-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-b border-gray-100 pb-3 mb-2">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3 px-2">Autres Services</p>
                <div className="flex flex-col gap-2 pl-4">
                  {autresServices.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm p-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {navLinks.filter(l => l.path !== "/").map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium p-2 rounded-lg transition-colors",
                    location === link.path
                      ? "bg-primary/5 text-primary"
                      : "text-foreground hover:bg-gray-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#devis"
                onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }); }}
                className="mt-4 text-center px-5 py-3 rounded-xl bg-[#1a6fb5] text-white font-medium shadow-md cursor-pointer"
              >
                Demander un devis
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
}
