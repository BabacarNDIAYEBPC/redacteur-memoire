import { Link, useLocation } from "wouter";
import { Mail, Phone, MapPin, ArrowRight, BookOpen, Clock, ShieldCheck, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
import { SERVICES_FR, COUNTRIES_FR } from "@/data/seoTaxonomy";
import { RUBRICS_FR } from "@/data/seoRubrics";
import { SCHOOLS_FR } from "@/data/seoSchools";

const TOP_CITY_SLUGS = [
  "paris", "lyon", "marseille", "toulouse", "bordeaux", "lille", "nantes", "strasbourg",
  "montpellier", "nice", "rennes", "reims", "saint-etienne", "le-havre", "toulon",
  "grenoble", "dijon", "angers", "nimes", "villeurbanne",
  "bruxelles", "liege", "namur",
  "geneve", "lausanne", "zurich",
  "montreal", "quebec",
  "luxembourg-ville", "casablanca", "rabat", "abidjan", "dakar", "tunis",
];

function topCityLinks() {
  const links: { name: string; path: string; countrySlug: string }[] = [];
  for (const slug of TOP_CITY_SLUGS) {
    for (const country of COUNTRIES_FR) {
      const city = country.cities.find((c) => c.slug === slug);
      if (city) {
        links.push({ name: city.name, path: `/services/memoire/${country.slug}/${city.slug}`, countrySlug: country.slug });
        break;
      }
    }
  }
  return links.slice(0, 30);
}

function topSchoolLinks() {
  const top = [
    "hec-paris", "essec", "escp", "edhec", "em-lyon", "audencia",
    "skema", "kedge", "neoma", "grenoble-em", "tbs", "sciences-po-paris",
  ];
  return SCHOOLS_FR
    .filter((s) => top.includes(s.slug))
    .map((s) => ({ name: s.shortLabel ?? s.name, path: `/services/memoire/niveau/master/ecole/${s.slug}` }));
}

export function Footer() {
  const [, setLocation] = useLocation();
  const [clicks, setClicks] = useState(0);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  function handleAdminClick() {
    const next = clicks + 1;
    setClicks(next);
    if (timer) clearTimeout(timer);
    if (next >= 3) {
      setClicks(0);
      setLocation("/admin/devis");
    } else {
      const t = setTimeout(() => setClicks(0), 2000);
      setTimer(t);
    }
  }

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex hover:opacity-90 transition-opacity">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="Rédacteur Mémoire"
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Service professionnel d'accompagnement à la rédaction académique en France. Excellence, confidentialité et respect des délais garantis.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-white/80 text-xs font-medium">
                <ShieldCheck size={16} className="text-secondary" />
                Service 100% Garanti
              </div>
            </div>
            <div className="flex gap-3 mt-2">
              <a
                href="https://www.facebook.com/RedacteurMemoire"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Rédacteur Mémoire"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-secondary hover:text-primary transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.youtube.com/@redacteurmemoire"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Rédacteur Mémoire"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-secondary hover:text-primary transition-all duration-300"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Liens Rapides</h3>
            <ul className="space-y-3">
              {[
                { name: "Accueil", path: "/" },
                { name: "Guide mémoire de Master", path: "/guide-memoire-master" },
                { name: "Guide TFE infirmier", path: "/guide-tfe-infirmier" },
                { name: "Guide VAE", path: "/guide-vae" },
                { name: "Guide soutenance", path: "/guide-soutenance" },
                { name: "Guide thèse doctorat", path: "/guide-these-doctorat" },
                { name: "Statistiques 2026", path: "/statistiques-redaction-memoire" },
                { name: "Tarifs", path: "/tarifs" },
                { name: "Blog", path: "/blog" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.path}
                    className="text-white/70 hover:text-secondary transition-colors flex items-center gap-2 text-sm group"
                  >
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Types de Mémoires</h3>
            <ul className="space-y-3">
              {[
                { name: "Mémoire DSCG", path: "/memoire-dscg" },
                { name: "Mémoire Finance", path: "/memoire-finance" },
                { name: "Mémoire Marketing", path: "/memoire-marketing" },
                { name: "Mémoire Psychologie", path: "/memoire-psychologie" },
                { name: "TFE Infirmier", path: "/tfe-infirmier" },
                { name: "Tous les services", path: "/services" }
              ].map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.path} 
                    className="text-white/70 hover:text-secondary transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:redaction@redacteurmemoire.com" className="flex items-start gap-3 text-white/70 hover:text-secondary transition-colors">
                  <Mail size={20} className="mt-0.5 text-secondary flex-shrink-0" />
                  <span className="text-sm">redaction@redacteurmemoire.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white/70 hover:text-secondary transition-colors">
                  <Phone size={20} className="mt-0.5 text-secondary flex-shrink-0" />
                  <span className="text-sm">+33 6 61 95 64 95<br/>(Lundi - Dimanche, 8h-22h)</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin size={20} className="mt-0.5 text-secondary flex-shrink-0" />
                <span className="text-sm">Service disponible partout en France et pays francophones.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic SEO link clusters — maillage interne renforcé */}
        <div className="border-t border-white/10 pt-12 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Villes principales</h4>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
              {topCityLinks().map((c) => (
                <li key={c.path}>
                  <Link href={c.path} className="text-white/60 hover:text-secondary text-xs transition-colors">
                    Mémoire {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Tous nos services</h4>
            <ul className="grid grid-cols-1 gap-y-2">
              {SERVICES_FR.slice(0, 14).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/france`} className="text-white/60 hover:text-secondary text-xs transition-colors">
                    {s.metaNoun}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Grandes écoles</h4>
            <ul className="grid grid-cols-1 gap-y-2">
              {topSchoolLinks().map((s) => (
                <li key={s.path}>
                  <Link href={s.path} className="text-white/60 hover:text-secondary text-xs transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Méthodologie</h4>
            <ul className="grid grid-cols-1 gap-y-2">
              {RUBRICS_FR.filter((r) => r.category === "methode" || r.category === "section").slice(0, 14).map((r) => (
                <li key={r.slug}>
                  <Link href={`/rubrique/${r.slug}`} className="text-white/60 hover:text-secondary text-xs transition-colors">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p
            onClick={handleAdminClick}
            className="cursor-default select-none"
            title=""
          >
            © {new Date().getFullYear()} Rédacteur Mémoire. Tous droits réservés.
            {clicks > 0 && (
              <span className="ml-1 opacity-30">{Array(clicks).fill("·").join("")}</span>
            )}
          </p>
          <div className="flex gap-6">
            <Link href="/plan-du-site" className="hover:text-white transition-colors">Plan du site</Link>
            <Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link href="/cgv" className="hover:text-white transition-colors">CGV</Link>
            <Link href="/politique-de-confidentialite" className="hover:text-white transition-colors">Politique de Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
