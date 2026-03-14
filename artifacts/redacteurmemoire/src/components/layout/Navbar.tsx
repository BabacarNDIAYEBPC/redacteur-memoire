import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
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
];

const navLinks = [
  { name: "Accueil", path: "/" },
  // Services is replaced by mega-menu
  { name: "Tarifs", path: "/tarifs" },
  { name: "À Propos", path: "/a-propos" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled || mobileMenuOpen ? "glass shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Logo" 
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<span class="text-secondary font-display font-bold text-xl">R</span>';
                }}
              />
            </div>
            <span className={cn(
              "font-display font-bold text-xl tracking-wide",
              isScrolled || mobileMenuOpen ? "text-primary" : "text-primary md:text-white"
            )}>
              Rédacteur<span className="text-secondary">Mémoire</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-secondary relative py-1",
                location === "/"
                  ? "text-secondary"
                  : isScrolled ? "text-foreground" : "text-white/90 hover:text-white"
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
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors hover:text-secondary relative py-1 focus:outline-none",
                  location.includes("/memoire") || location === "/services" || location === "/vae" || location === "/rapport-de-stage" || location === "/article-scientifique"
                    ? "text-secondary"
                    : isScrolled ? "text-foreground" : "text-white/90 hover:text-white"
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
                    : isScrolled ? "text-foreground" : "text-white/90 hover:text-white"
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
            <Link 
              href="/contact" 
              className={cn(
                "px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
                isScrolled 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "bg-secondary text-primary hover:bg-secondary/90"
              )}
            >
              Devis Gratuit
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} color={isScrolled ? undefined : "white"} />}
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
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 text-center px-5 py-3 rounded-xl bg-primary text-white font-medium shadow-md"
              >
                Demander un devis
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
