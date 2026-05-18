import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, CheckCircle, GraduationCap, Clock, Shield, PenTool, ArrowRight, Star, FileText, Send, Phone } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { applySEO, applyStructuredData } from "@/lib/seo";
import { YouTubeWidget } from "@/components/YouTubeWidget";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { useToast } from "@/hooks/use-toast";
import { COUNTRIES } from "@/lib/countries";
import { SERVICES_FR, COUNTRIES_FR } from "@/data/seoTaxonomy";
import { RUBRICS_FR } from "@/data/seoRubrics";
import { SCHOOLS_FR } from "@/data/seoSchools";

const memoireTypes = [
  { title: "Mémoire DSCG", path: "/memoire-dscg" },
  { title: "Mémoire DEC", path: "/memoire-dec" },
  { title: "Mémoire Finance", path: "/memoire-finance" },
  { title: "Mémoire Marketing", path: "/memoire-marketing" },
  { title: "Mémoire Psychologie", path: "/memoire-psychologie" },
  { title: "Mémoire Management", path: "/memoire-management" },
  { title: "Mémoire Éduc Spécialisé", path: "/memoire-educateur-specialise" },
  { title: "Mémoire RH", path: "/memoire-rh" },
  { title: "TFE Infirmier", path: "/tfe-infirmier" },
  { title: "Mémoire Communication", path: "/memoire-communication" },
  { title: "Rapport de Stage", path: "/rapport-de-stage" },
  { title: "Dossier VAE", path: "/vae" },
];

const rotatingWords = [
  "mémoire",
  "thèse",
  "VAE",
  "rapport de stage",
  "TFE infirmier",
  "mémoire DSCG",
  "article scientifique",
];

const features = [
  {
    icon: <Shield className="w-8 h-8 text-secondary" />,
    title: "Service 100% Garanti",
    description: "Vos données et votre identité sont strictement protégées. Cession totale des droits d'auteur."
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-secondary" />,
    title: "0% de Plagiat",
    description: "Chaque document est original, rédigé sur mesure et vérifié avec des logiciels anti-plagiat professionnels."
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary" />,
    title: "Respect des Délais et Consignes",
    description: "Nous livrons votre travail à temps, même pour des demandes urgentes. Votre sérénité est notre priorité."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-secondary" />,
    title: "Réponse en 1h",
    description: "Notre équipe est disponible et réactive. Recevez une réponse personnalisée en moins d'une heure, 7j/7."
  }
];

const services = [
  {
    title: "Rédaction de Mémoire",
    description: "Un accompagnement complet de la problématique à la conclusion pour votre mémoire de Master ou Licence.",
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    title: "Aide à la Thèse",
    description: "Soutien méthodologique, rédactionnel et statistique pour les doctorants exigeants.",
    icon: <GraduationCap className="w-6 h-6" />
  },
  {
    title: "Correction & Relecture",
    description: "Élimination des fautes, amélioration du style et vérification de la syntaxe académique.",
    icon: <PenTool className="w-6 h-6" />
  }
];

export function Home() {
  applySEO("Rédacteur Mémoire - Aide Rédaction Mémoire, Thèse, VAE | Expert Académique Francophone", "Service professionnel d'aide à la rédaction de mémoires, thèses et travaux académiques. France, Belgique, Suisse, Canada, Afrique. Zéro plagiat, confidentialité garantie. Devis gratuit sous 24h.", "/");

  applyStructuredData([
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Rédacteur Mémoire",
      "url": "https://www.redacteurmemoire.com",
      "description": "Service professionnel d'aide à la rédaction de mémoires, thèses, VAE et travaux académiques pour étudiants francophones. France, Belgique, Suisse, Luxembourg, Canada, USA, Monaco, Andorre, Guadeloupe, Martinique, Guyane, Côte d'Ivoire, Mali, Guinée.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.redacteurmemoire.com/blog?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://www.redacteurmemoire.com/#organization",
      "name": "Rédacteur Mémoire",
      "url": "https://www.redacteurmemoire.com",
      "logo": "https://www.redacteurmemoire.com/opengraph.jpg",
      "image": "https://www.redacteurmemoire.com/opengraph.jpg",
      "telephone": "+33661956495",
      "email": "redaction@redacteurmemoire.com",
      "priceRange": "€€",
      "description": "Service professionnel d'aide à la rédaction de mémoires, thèses, VAE et travaux académiques. 30€ par page. 500+ étudiants accompagnés depuis 2015.",
      "areaServed": [
        { "@type": "Country", "name": "France" },
        { "@type": "Country", "name": "Belgique" },
        { "@type": "Country", "name": "Suisse" },
        { "@type": "Country", "name": "Luxembourg" },
        { "@type": "Country", "name": "Canada" },
        { "@type": "Country", "name": "Côte d'Ivoire" },
        { "@type": "Country", "name": "Sénégal" }
      ],
      "sameAs": [
        "https://share.google/z1XTitWV05ptcNxLu",
        "https://www.facebook.com/RedacteurMemoire",
        "https://www.youtube.com/@redacteurmemoire",
        "https://www.linkedin.com/in/babacar-ndiaye-m",
        "https://www.superprof.fr"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "152",
        "bestRating": "5",
        "worstRating": "1"
      },
      "founder": {
        "@type": "Person",
        "@id": "https://www.redacteurmemoire.com/#founder",
        "name": "Babacar Ndiaye",
        "alternateName": "Rédacteur Mémoire",
        "jobTitle": "Rédacteur académique, auteur publié",
        "description": "Expert en rédaction académique, auteur de deux ouvrages méthodologiques publiés aux Éditions universitaires européennes (distribués chez Cultura, Decitre, LesLibraires.ca).",
        "sameAs": [
          "https://www.linkedin.com/in/babacar-ndiaye-m",
          "https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html",
          "https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html"
        ],
        "knowsAbout": [
          "Rédaction de mémoire",
          "Rédaction de thèse",
          "Méthodologie de recherche",
          "Aide VAE",
          "Correction académique",
          "Statistiques appliquées"
        ],
        "worksFor": { "@id": "https://www.redacteurmemoire.com/#organization" }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Book",
      "name": "Guide du mémoire — Méthodologie de la recherche",
      "author": { "@id": "https://www.redacteurmemoire.com/#founder" },
      "isbn": "9783639547498",
      "publisher": { "@type": "Organization", "name": "Éditions universitaires européennes" },
      "inLanguage": "fr",
      "url": "https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html"
    },
    {
      "@context": "https://schema.org",
      "@type": "Book",
      "name": "Méthodes de recherche scientifique",
      "author": { "@id": "https://www.redacteurmemoire.com/#founder" },
      "isbn": "9783639609172",
      "publisher": { "@type": "Organization", "name": "Éditions universitaires européennes" },
      "inLanguage": "fr",
      "url": "https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html"
    }
  ]);

  const { toast } = useToast();
  const [quickForm, setQuickForm] = useState({ name: "", email: "", phone: "", pages: "", service: "", message: "" });
  const [quickSent, setQuickSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Country code selector state
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setShowCountryDropdown(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [avisVisible, setAvisVisible] = useState(5);
  const [wordIndex, setWordIndex] = useState(0);

  // Auto-défilement du carrousel "Garanties" sur mobile (boucle infinie, pause à l'interaction)
  const featuresScrollRef = useRef<HTMLDivElement>(null);
  const [featuresPaused, setFeaturesPaused] = useState(false);
  useEffect(() => {
    if (featuresPaused) return;
    const el = featuresScrollRef.current;
    if (!el) return;
    if (window.matchMedia("(min-width: 768px)").matches) return; // desktop : pas d'auto-scroll
    const interval = setInterval(() => {
      const cardWidth = el.children[0]?.getBoundingClientRect().width ?? el.clientWidth * 0.92;
      const gap = 16;
      const step = cardWidth + gap;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const next = el.scrollLeft + step;
      el.scrollTo({ left: next > maxScroll - 10 ? 0 : next, behavior: "smooth" });
    }, 3500);
    return () => clearInterval(interval);
  }, [featuresPaused]);

  // Reprise auto 8s après interaction utilisateur
  useEffect(() => {
    if (!featuresPaused) return;
    const t = setTimeout(() => setFeaturesPaused(false), 8000);
    return () => clearTimeout(t);
  }, [featuresPaused]);
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickForm.phone.trim()) {
      toast({ title: "Téléphone requis", description: "Veuillez renseigner votre numéro de téléphone (l'indicatif est déjà sélectionné).", variant: "destructive" });
      return;
    }
    setIsSending(true);
    try {
      const pagesInfo = quickForm.pages ? `\n\nNombre de pages souhaité : ${quickForm.pages}` : "";
      const fullPhone = `${selectedCountry.dial} ${quickForm.phone.trim()}`;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickForm.name,
          email: quickForm.email,
          phone: fullPhone,
          service: quickForm.service || undefined,
          message: quickForm.message + pagesInfo,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setQuickSent(true);
      setQuickForm({ name: "", email: "", phone: "", pages: "", service: "", message: "" });
      toast({ title: "Message envoyé !", description: "Nous vous répondrons sous 24h." });
    } catch (err) {
      console.error("Quick form error:", err);
      toast({ title: "Erreur", description: "Veuillez réessayer ou nous contacter par WhatsApp.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section — full-screen background, unified layout */}
      {/* ══ MOBILE HERO ══ image + dégradé transparent→blanc + texte ancré en bas */}
      <div className="md:hidden relative mt-14" style={{ height: "calc(100dvh - 56px)" }}>
        {/* Image */}
        <img
          src={`${import.meta.env.BASE_URL}images/hero-photo.jpg`}
          alt="Babacar NDIAYE, expert en rédaction académique"
          className="absolute inset-0 w-full h-full object-cover [object-position:10%_center]"
        />

        {/* Dégradé : transparent en haut → blanc en bas à partir du milieu */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[35%] via-white/85 via-[52%] to-white" />

        {/* Texte ancré en bas — commence à mi-image */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-6 z-10">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 space-y-2 shadow-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a6fb5] animate-pulse" />
            Service d'excellence académique
          </div>

          <h1 className="text-2xl font-display font-bold text-primary leading-tight">
            Rédaction de{" "}
            <span className="inline-block relative">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-block text-[#1a6fb5]"
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            <span className="text-[#1a6fb5]">SANS PLAGIAT</span>
          </h1>

          <p className="text-xs text-gray-800 leading-snug">
            Rédacteurs experts en mémoires, thèses, TFE & VAE — <strong>+500 travaux rédigés</strong>. France, Belgique, Suisse, Canada, Afrique.
          </p>

          <div className="flex flex-col gap-2">
            <a
              href="#devis"
              onClick={(e) => { e.preventDefault(); document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }); }}
              className="w-full py-3.5 rounded-xl bg-[#1a6fb5] text-white font-bold text-sm text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              Demander un devis gratuit <ArrowRight size={15} />
            </a>
            <Link
              href="/services"
              className="w-full py-3 rounded-xl border-2 border-primary/40 text-primary font-semibold text-sm text-center bg-white/60 backdrop-blur-sm"
            >
              Découvrir nos services
            </Link>
          </div>
          </div>
        </div>
      </div>

      {/* ══ DESKTOP HERO ══ original full-screen layout */}
      <section className="relative min-h-screen hidden md:flex items-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-photo.jpg`}
          alt="Rédacteur Mémoire - Service d'aide à la rédaction académique"
          className="absolute inset-0 w-full h-full object-cover object-left"
        />
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-end">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-2xl space-y-5 bg-white/85 backdrop-blur-md rounded-2xl p-8 shadow-xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#1a6fb5] animate-pulse" />
                  Service d'excellence académique
                </div>
                <h1 className="text-3xl md:text-[2rem] lg:text-[2.25rem] font-display font-bold text-primary leading-tight">
                  Rédaction de{" "}
                  <span className="inline-block relative">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={wordIndex}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -30, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="inline-block text-[#1a6fb5]"
                      >
                        {rotatingWords[wordIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </span>{" "}
                  <span className="text-[#1a6fb5]">SANS PLAGIAT</span>
                </h1>
                <p className="text-base text-gray-800 leading-relaxed">
                  Vous cherchez une aide à la rédaction de mémoire ? Que vous soyez en France, Belgique, Suisse, Canada ou Afrique, notre équipe de rédacteurs experts — mémoires, thèses, TFE, VAE —{" "}
                  <strong className="text-primary">+500 travaux rédigés</strong>{" "}
                  avec validation et confidentialité garanties. Délais express disponibles.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    href="#devis"
                    onClick={(e) => { e.preventDefault(); document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }); }}
                    className="px-7 py-4 rounded-xl bg-[#1a6fb5] text-white font-bold text-base text-center hover:bg-primary hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
                  >
                    Demander un devis gratuit
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <Link
                    href="/services"
                    className="px-7 py-4 rounded-xl border border-primary/30 text-primary font-medium text-base text-center hover:bg-primary/5 transition-all duration-300 whitespace-nowrap"
                  >
                    Découvrir nos services
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#1a6fb5]">8 ans</div>
                    <div className="text-xs text-gray-600">d'expérience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#1a6fb5]">+500</div>
                    <div className="text-xs text-gray-600">travaux rédigés</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#1a6fb5]">98,5%</div>
                    <div className="text-xs text-gray-600">satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#1a6fb5]">7j/7</div>
                    <div className="text-xs text-gray-600">8h - 20h</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Features Section */}
      <section className="py-20 bg-background relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto md:px-4 sm:px-6 lg:px-8">
          {/* Mobile : 1 carte plein écran qui défile automatiquement · Desktop : grille */}
          <div
            ref={featuresScrollRef}
            tabIndex={0}
            role="region"
            aria-label="Nos garanties — défilement automatique"
            onTouchStart={() => setFeaturesPaused(true)}
            onMouseDown={() => setFeaturesPaused(true)}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-4 md:px-0 pb-4 md:pb-0 no-scrollbar focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-2xl"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group snap-center shrink-0 w-[92%] md:w-auto md:shrink"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-primary mb-3 font-display whitespace-nowrap">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Types de Mémoires */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6">
              Types de Mémoires que nous rédigeons
            </h2>
            <p className="text-lg text-muted-foreground">
              Découvrez nos expertises spécifiques adaptées à votre filière et votre diplôme.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {memoireTypes.map((type, index) => (
              <Link key={index} href={type.path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-50 hover:bg-primary hover:text-white group p-6 rounded-2xl border border-gray-100 hover:border-primary transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 cursor-pointer h-full shadow-sm hover:shadow-md"
                >
                  <FileText className="w-8 h-8 text-secondary group-hover:text-secondary transition-colors" />
                  <span className="font-bold font-display text-sm md:text-base text-primary group-hover:text-white transition-colors">
                    {type.title}
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section Témoignage Vidéo + Avis */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">
              Ce que disent nos étudiants
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Plus de 500 étudiants accompagnés — voici leurs témoignages vérifiés sur Superprof.
            </p>
            {/* Badges de confiance — desktop seulement ici. Sur mobile : affichés après les avis (voir plus bas). */}
            <div className="hidden md:flex flex-row items-center justify-center gap-4 sm:gap-8 mt-4">
              <a
                href="https://share.google/z1XTitWV05ptcNxLu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
                <span className="text-base font-bold text-primary ml-1">4,8 / 5</span>
                <span className="text-muted-foreground text-sm">— 152 avis Google</span>
              </a>
              <a
                href="https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
                <span className="text-base font-bold text-primary ml-1">4,9 / 5</span>
                <span className="text-muted-foreground text-sm">— sur Superprof</span>
              </a>
              <a
                href="https://www.youtube.com/@redacteurmemoire"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-red-600 font-bold text-lg">▶</span>
                <span className="text-base font-bold text-primary">16 000 abonnés</span>
                <span className="text-muted-foreground text-sm">— YouTube</span>
              </a>
            </div>
          </div>

          {(() => {
            const avisLeft = [
              { name: "Céline", date: "Fév 2025", note: 5, text: "Vincent est un rédacteur exceptionnel ! Réactif, à l'écoute et ultra professionnel, il sait structurer les idées avec clarté et fluidité. Grâce à lui, mon mémoire a pris une forme cohérente et de qualité. Je le recommande les yeux fermés !" },
              { name: "James", date: "Oct 2025", note: 5, text: "Vincent est un professeur excellent : Il combine une expertise pointue et une pédagogie claire. Il illustre les notions par des cas concrets, et fait preuve d'une grande disponibilité. Sa capacité à stimuler la réflexion critique a significativement amélioré mon orientation." },
              { name: "Mireille", date: "Août 2024", note: 5, text: "Vincent est un professeur et un coach hors pair ! Ses explications sont structurées, claires et précises. Il a la finesse pour s'adapter à chaque personnalité. Grâce à lui je me suis sentie soutenue à chaque étape de mon mémoire. Extrêmement reconnaissante." },
              { name: "Maïmouna", date: "Déc 2025", note: 5, text: "Parfait ! Très bon prof qui connaît son métier. Je recommande vivement." },
              { name: "Jalila", date: "Avr 2024", note: 5, text: "Rigueur, écoute et professionnalisme. J'ai apprécié sa réactivité et la qualité du travail. Parfait !" },
            ];
            const avisRight = [
              { name: "Emmanuella", date: "Jan 2025", note: 5, text: "Je tiens à exprimer ma profonde gratitude envers Vincent pour son accompagnement exceptionnel tout au long de ma thèse. Sa rigueur, sa disponibilité et son expertise ont été des atouts inestimables. Grâce à son soutien, j'ai pu surmonter les défis les plus complexes avec confiance." },
              { name: "Muscuta", date: "Mars 2024", note: 5, text: "Le professeur Vincent est très bien organisé, fournit un travail dans les temps, correction faite rapidement, explications très claires. Les résultats attendus sont très satisfaisants. Je le recommande vivement pour tous vos travaux. Il est juste TOP." },
              { name: "Fatu", date: "Mars 2024", note: 5, text: "Le rédacteur de mémoire est extrêmement professionnel dans son approche. Son expertise et son engagement se reflètent clairement dans la qualité de son travail. Je le recommande vivement pour tout projet de rédaction académique." },
              { name: "Samjade", date: "Août 2025", note: 5, text: "Un professeur au top ! Toujours clair, pédagogue et passionné. Il sait transmettre ses connaissances avec beaucoup d'enthousiasme et de bienveillance. Merci pour la qualité de votre enseignement !" },
              { name: "Bel", date: "Juin 2025", note: 5, text: "La séance a été très efficace. Vincent a rapidement cerné le sujet de mon mémoire et m'a aidé à formuler une problématique claire ainsi que des hypothèses pertinentes. Son accompagnement a permis de structurer ma réflexion dès le départ." },
              { name: "Kimberly", date: "Nov 2025", note: 4, text: "Excellent ! Vincent est quelqu'un de professionnel et qui m'a aidé pour la méthodologie de mon mémoire infirmier." },
            ];
            const allAvis = [...avisLeft, ...avisRight];
            const AvisCard = ({ avis, accent }: { avis: typeof avisLeft[number]; accent: "primary" | "secondary" }) => (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 h-full">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${accent === "primary" ? "bg-primary text-white" : "bg-secondary text-primary"} flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                      {avis.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-primary">{avis.name}</p>
                      <p className="text-xs text-muted-foreground">{avis.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(avis.note)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">"{avis.text}"</p>
              </div>
            );
            return (
              <>
                {/* ══ MOBILE : vidéo + carrousel horizontal d'avis ══ */}
                <div className="md:hidden">
                  <div className="w-full max-w-xs rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-200 mx-auto mb-8" style={{aspectRatio: "9/16"}}>
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/-q3oZB3VPBE"
                      title="Témoignage client Rédacteur Mémoire"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {/* Liste verticale paginée : 5 avis par clic, jusqu'à épuisement */}
                  <div className="space-y-4">
                    {allAvis.slice(0, avisVisible).map((avis, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: (i % 5) * 0.08, duration: 0.3 }}
                      >
                        <AvisCard avis={avis} accent={i % 2 === 0 ? "primary" : "secondary"} />
                      </motion.div>
                    ))}
                  </div>

                  {avisVisible < allAvis.length && (
                    <button
                      type="button"
                      onClick={() => setAvisVisible((v) => Math.min(v + 5, allAvis.length))}
                      className="mt-5 w-full py-3 rounded-xl border-2 border-primary/30 bg-white text-primary font-semibold text-sm hover:bg-primary/5 transition-colors"
                    >
                      Voir plus
                    </button>
                  )}

                  {/* Lien vérification externe (toujours visible) */}
                  <a
                    href="https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-center text-sm text-primary underline underline-offset-4 hover:text-secondary"
                  >
                    Lire tous les avis vérifiés sur Superprof →
                  </a>

                  {/* Badges (Google · Superprof · YouTube) — empilés verticalement sous les avis */}
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href="https://share.google/z1XTitWV05ptcNxLu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex gap-0.5 flex-shrink-0">
                          {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-secondary text-secondary" />))}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-primary leading-tight">4,8 / 5 — Google My Business</span>
                          <span className="text-muted-foreground text-xs">152 avis vérifiés</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary/60 flex-shrink-0" />
                    </a>
                    <a
                      href="https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex gap-0.5 flex-shrink-0">
                          {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-secondary text-secondary" />))}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-primary leading-tight">4,9 / 5 — Superprof</span>
                          <span className="text-muted-foreground text-xs">Avis vérifiés des étudiants</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary/60 flex-shrink-0" />
                    </a>
                    <a
                      href="https://www.youtube.com/@redacteurmemoire"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-red-600 font-bold text-xl flex-shrink-0">▶</span>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-primary leading-tight">16 000 abonnés — YouTube</span>
                          <span className="text-muted-foreground text-xs">Conseils méthodologiques gratuits</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary/60 flex-shrink-0" />
                    </a>
                  </div>
                </div>

                {/* ══ DESKTOP : vidéo + masonry 2 colonnes auto-équilibré ══ */}
                <div className="hidden md:grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 items-start">
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-full max-w-xs rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-200 mx-auto" style={{aspectRatio: "9/16"}}>
                      <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/-q3oZB3VPBE"
                        title="Témoignage client Rédacteur Mémoire"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                  {/* Masonry : 2 colonnes qui s'équilibrent automatiquement selon la hauteur des avis */}
                  <div className="columns-1 md:columns-2 gap-4 [column-fill:_balance]">
                    {allAvis.map((avis, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (i % 6) * 0.08 }}
                        className="mb-4 break-inside-avoid"
                      >
                        <AvisCard avis={avis} accent={i % 2 === 0 ? "primary" : "secondary"} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* ══ Qui suis-je ? — bloc À propos condensé ══ */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Titre centré */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">À propos</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary leading-tight">
              Qui suis-je&nbsp;?
            </h2>
          </motion.div>

          {/* Portrait juste sous le titre */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-10"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/portrait-fondateur.jpg`}
              alt="Rédacteur Mémoire — Auteur publié, expert en rédaction académique"
              className="w-56 h-56 md:w-64 md:h-64 rounded-full shadow-2xl object-cover border-4 border-white ring-4 ring-secondary/20"
              loading="lazy"
            />
          </motion.div>

          {/* Contenu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-muted-foreground mb-6 leading-relaxed text-center md:text-left">
                Rédacteur académique passionné depuis plus de 8 ans, j'accompagne les étudiants francophones dans la réussite de leurs mémoires, thèses, VAE, TFE et rapports de stage. Auteur de deux ouvrages méthodologiques publiés, je mets mon expertise au service de votre projet.
              </p>

              {/* Parcours en puces */}
              <ul className="space-y-3 mb-7">
                <li className="flex gap-3 text-sm md:text-base">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground"><strong className="text-primary">Classe préparatoire HEC</strong> + <strong className="text-primary">Master 2 PGE</strong> (ESC Clermont-Ferrand)</span>
                </li>
                <li className="flex gap-3 text-sm md:text-base">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground"><strong className="text-primary">Auteur publié</strong> — Éditions universitaires européennes (2 ouvrages)</span>
                </li>
                <li className="flex gap-3 text-sm md:text-base">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground"><strong className="text-primary">500+ étudiants accompagnés</strong> avec succès en France, Belgique, Suisse, Canada et Afrique</span>
                </li>
              </ul>

              {/* 3 stats clés */}
              <div className="grid grid-cols-3 gap-3 mb-7">
                <div className="text-center p-3 rounded-xl bg-primary/5 border border-primary/10">
                  <div className="text-2xl md:text-3xl font-display font-bold text-primary">8+</div>
                  <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-1">Années d'expertise</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-secondary/5 border border-secondary/20">
                  <div className="text-2xl md:text-3xl font-display font-bold text-primary">500+</div>
                  <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-1">Étudiants aidés</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-primary/5 border border-primary/10">
                  <div className="text-2xl md:text-3xl font-display font-bold text-primary">2</div>
                  <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-1">Livres publiés</div>
                </div>
              </div>

              {/* CTA */}
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg"
              >
                <BookOpen className="w-5 h-5" />
                En savoir plus sur mon parcours
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
        </div>
      </section>

      {/* ══ Ce que j'ai écrit — Ouvrages publiés ══ */}
      <section className="py-16 md:py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">Ce que j'ai écrit</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary leading-tight mb-4">
              Mes ouvrages publiés
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Deux ouvrages méthodologiques de référence publiés aux <strong>Éditions universitaires européennes</strong>, disponibles en librairie (Cultura, Decitre, Les Libraires).
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <a
              href="https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-5 rounded-2xl border border-gray-200 hover:border-secondary hover:shadow-md transition-all bg-white"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/livres/guide-memoire-methodologie.jpg`}
                alt="Guide du mémoire : Méthodologie de la recherche — Babacar Ndiaye"
                className="w-24 md:w-28 aspect-[2/3] object-cover rounded-md shadow-md flex-shrink-0"
                loading="lazy"
              />
              <div className="flex flex-col justify-center min-w-0">
                <p className="font-bold text-primary text-base leading-snug mb-1">Guide du mémoire</p>
                <p className="text-sm text-muted-foreground mb-2">Méthodologie de la recherche</p>
                <p className="text-xs text-secondary font-semibold">Disponible sur LesLibraires.ca →</p>
              </div>
            </a>
            <a
              href="https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-5 rounded-2xl border border-gray-200 hover:border-secondary hover:shadow-md transition-all bg-white"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/livres/methodes-recherche-scientifique.jpg`}
                alt="Méthodes de recherche scientifique — Babacar Ndiaye"
                className="w-24 md:w-28 aspect-[2/3] object-cover rounded-md shadow-md flex-shrink-0"
                loading="lazy"
              />
              <div className="flex flex-col justify-center min-w-0">
                <p className="font-bold text-primary text-base leading-snug mb-1">Méthodes de recherche scientifique</p>
                <p className="text-sm text-muted-foreground mb-2">Éditions universitaires européennes</p>
                <p className="text-xs text-secondary font-semibold">Disponible sur Decitre →</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ══ Comment je travaille — Méthode personnelle ══ */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-primary/5 via-white to-[#1a6fb5]/5 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">Ma méthode</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary leading-tight mb-4">
              Comment je travaille avec vous
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Un accompagnement humain, sans engagement au premier contact, avec une feuille de route claire et des corrections illimitées à chaque étape.
            </p>
          </motion.div>

          <div className="space-y-6">
            {/* Étape 1 — L'appel découverte */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-5 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-[#1a6fb5] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    1
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-primary mb-2">
                    L'appel découverte — sans engagement
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Vous m'appelez, et que vous commandiez ou non, je prends le temps de vous écouter. Une heure, parfois deux s'il le faut. Je tiens à cerner précisément votre sujet, votre niveau, votre échéance et vos contraintes.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Très souvent, derrière une demande d'aide à la rédaction se cache une histoire personnelle&nbsp;: surcharge, fatigue, conflits familiaux, période de doute, sentiment d'être dépassé par les études. <strong className="text-primary">Je suis là pour comprendre l'ensemble du contexte</strong>, sans jugement, afin de vous proposer la solution la plus juste pour vous.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Étape 2 — La feuille de route */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-5 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-[#1a6fb5] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    2
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-primary mb-2">
                    Une feuille de route claire, en deux parties
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    Une fois les contours de votre projet bien saisis, je vous propose une méthodologie structurée et un calendrier précis. Le travail est découpé en deux livraisons distinctes, chacune validée avant de passer à la suivante.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#1a6fb5]/20 bg-[#1a6fb5]/5 p-5">
                      <p className="text-xs font-bold text-[#1a6fb5] uppercase tracking-wider mb-2">Partie 1 — Cadrage théorique</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-[#1a6fb5] flex-shrink-0 mt-0.5" />
                          <span>Élaboration du plan détaillé</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-[#1a6fb5] flex-shrink-0 mt-0.5" />
                          <span>Problématique et hypothèses</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-[#1a6fb5] flex-shrink-0 mt-0.5" />
                          <span>Introduction générale</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-[#1a6fb5] flex-shrink-0 mt-0.5" />
                          <span>Revue de littérature</span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-secondary/30 bg-secondary/10 p-5">
                      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Partie 2 — Travail empirique</p>
                      <p className="text-xs text-muted-foreground italic mb-2">Démarrée après validation de la partie 1</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>Méthodologie empirique complète</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>Rédaction des guides d'entretien (option)</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>Analyse des résultats</span>
                        </li>
                        <li className="flex gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>Discussion et conclusion</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Étape 3 — Corrections illimitées */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-5 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-[#1a6fb5] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    3
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-primary mb-2">
                    Corrections illimitées à chaque étape
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    À la livraison de chaque partie, vous me faites vos retours&nbsp;: directeur de mémoire, jury, exigences spécifiques de votre établissement. <strong className="text-primary">Je reprends le texte autant de fois que nécessaire, sans surcoût</strong>, jusqu'à ce que vous (et votre encadrant) soyez pleinement satisfaits. C'est cette garantie qui explique nos 98,5&nbsp;% de satisfaction.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-5">Discutons de votre projet — l'appel est gratuit et sans engagement.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+33661956495"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1a6fb5] text-white font-semibold shadow-md hover:shadow-lg hover:bg-[#155a93] transition-all"
              >
                <Phone className="w-5 h-5" />
                +33 6 61 95 64 95
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ Exemples de travaux réalisés ══ */}
      <section className="py-20 md:py-24 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">Preuves concrètes</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary leading-tight mb-4">
              Exemples de travaux réalisés
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-3">
              Trois extraits de travaux antérieurs (mémoires et TFE), anonymisés, disponibles en téléchargement libre. Vous pouvez juger par vous-même de la qualité rédactionnelle, de la rigueur méthodologique et de la profondeur de l'analyse.
            </p>
            <p className="text-sm text-muted-foreground italic max-w-2xl mx-auto">
              ⓘ Ces travaux ont été rédigés <strong className="not-italic text-primary">avant 2020</strong> — bien avant ChatGPT et les IA génératives. <strong className="not-italic text-primary">100 % rédaction humaine.</strong>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Exemple 1 — Mémoire Supply Chain */}
            <motion.a
              href={`${import.meta.env.BASE_URL}exemples/exemple-memoire-supply-chain-vraquiers.docx`}
              download
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="block bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-secondary transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a6fb5]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-[#1a6fb5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider font-bold text-secondary">Mémoire Master</p>
                  <p className="text-xs text-muted-foreground">Supply Chain · ~50 pages</p>
                </div>
              </div>
              <h3 className="font-display font-bold text-primary text-lg leading-snug mb-2">
                Les enjeux de l'approvisionnement des vraquiers maritimes
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Analyse des prix, délais et documentations (chartes-parties, Incoterms) dans le transport maritime de vrac sec.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a6fb5] group-hover:gap-3 transition-all">
                Télécharger l'extrait (.docx)
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            {/* Exemple 2 — TFE Infirmier */}
            <motion.a
              href={`${import.meta.env.BASE_URL}exemples/exemple-tfe-infirmier.docx`}
              download
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="block bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-secondary transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a6fb5]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-[#1a6fb5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider font-bold text-secondary">TFE Infirmier</p>
                  <p className="text-xs text-muted-foreground">Soins en psychiatrie · ~40 pages</p>
                </div>
              </div>
              <h3 className="font-display font-bold text-primary text-lg leading-snug mb-2">
                Neutralité professionnelle et gestion du ressenti soignant
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Analyse d'une situation de soin difficile : comment dépasser ses émotions pour préserver la qualité du soin et la déontologie infirmière.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a6fb5] group-hover:gap-3 transition-all">
                Télécharger l'extrait (.docx)
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            {/* Exemple 3 — Cadre conceptuel */}
            <motion.a
              href={`${import.meta.env.BASE_URL}exemples/exemple-cadre-conceptuel-soins-palliatifs.docx`}
              download
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="block bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-secondary transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a6fb5]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-[#1a6fb5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider font-bold text-secondary">Cadre conceptuel</p>
                  <p className="text-xs text-muted-foreground">Soins palliatifs · ~25 pages</p>
                </div>
              </div>
              <h3 className="font-display font-bold text-primary text-lg leading-snug mb-2">
                Gestion des émotions et accompagnement du patient en fin de vie
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Cadre théorique adossé à des références scientifiques (Kant, Freud, Sillamy, Le Guay…) sur l'accueil des émotions soignantes.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a6fb5] group-hover:gap-3 transition-all">
                Télécharger l'extrait (.docx)
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>
          </div>

          {/* Note de bas */}
          <p className="text-xs text-center text-muted-foreground mt-8 max-w-2xl mx-auto">
            Tous les éléments identifiants (noms, établissements, dates précises) ont été retirés. La cession totale des droits d'auteur étant systématique, ces travaux ne peuvent être réutilisés par leurs auteurs initiaux.
          </p>
        </div>
      </section>

      {/* Main Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6">
              Nos Domaines d'Intervention
            </h2>
            <p className="text-lg text-muted-foreground">
              De la simple relecture à la rédaction intégrale, nous proposons une gamme complète de services adaptés aux exigences de l'enseignement supérieur francophone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:border-secondary/50 hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="text-primary mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-4 font-display group-hover:text-secondary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <Link href="/services" className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2 group-hover:text-secondary transition-colors">
                  En savoir plus <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all duration-300"
            >
              Voir tous nos services
            </Link>
          </div>
        </div>
      </section>

      {/* YouTube Widget */}
      <YouTubeWidget />

      {/* Lead Magnet — Guide PDF gratuit */}
      <section className="py-20 bg-gradient-to-br from-secondary/10 via-white to-primary/5 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-3">
                <BookOpen className="w-4 h-4" /> Guide gratuit · PDF
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-3 leading-tight">50 erreurs à éviter dans son mémoire</h2>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                Le guide complet écrit par notre fondateur (auteur publié) : problématique mal cadrée, plagiat involontaire, soutenance ratée…
                Recevez le PDF immédiatement dans votre boîte mail.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /> Les pièges méthodologiques les plus fréquents</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /> Comment passer sous 5% de plagiat</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /> Préparer une soutenance qui convainc le jury</li>
              </ul>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100">
              <LeadMagnetForm />
            </div>
          </div>
        </div>
      </section>

      {/* Section Formulaire de Contact */}
      <section id="devis" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 hidden lg:block"
            >
              <div className="h-full rounded-3xl overflow-hidden shadow-xl relative min-h-[450px]">
                <img
                  src={`${import.meta.env.BASE_URL}images/handshake.png`}
                  alt="Collaboration et confiance - Rédacteur Mémoire"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Middle: Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
                {quickSent ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">Message envoyé !</h3>
                    <p className="text-muted-foreground mb-6">Nous vous répondons sous 24h ouvrables.</p>
                    <button onClick={() => setQuickSent(false)} className="text-secondary font-semibold hover:underline text-sm">
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    <h3 className="text-xl font-display font-bold text-primary mb-2">Votre projet en 1 minute</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">Nom complet *</label>
                        <input
                          type="text"
                          required
                          value={quickForm.name}
                          onChange={e => setQuickForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                          placeholder="Jean Dupont"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">E-mail *</label>
                        <input
                          type="email"
                          required
                          value={quickForm.email}
                          onChange={e => setQuickForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                          placeholder="jean@exemple.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">
                          Téléphone <span className="text-red-500">*</span>{" "}
                          <span className="text-[10px] text-gray-500 normal-case font-normal">(indicatif obligatoire)</span>
                        </label>
                        <div ref={countryDropdownRef} className="relative">
                          <div className="flex rounded-xl border border-gray-200 bg-white focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 transition-all overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                              className="flex items-center gap-1.5 px-2.5 py-2.5 bg-gray-100 border-r border-gray-200 hover:bg-gray-200 transition-colors flex-shrink-0 text-sm font-medium"
                              aria-label="Sélectionner l'indicatif téléphonique"
                            >
                              <span className="text-base">{selectedCountry.flag}</span>
                              <span className="text-gray-600">{selectedCountry.dial}</span>
                              <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            <input
                              type="tel"
                              required
                              value={quickForm.phone}
                              onChange={e => setQuickForm(f => ({ ...f, phone: e.target.value }))}
                              className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none min-w-0"
                              placeholder="06 12 34 56 78"
                            />
                          </div>
                          {showCountryDropdown && (
                            <div className="absolute top-full left-0 z-50 mt-1 w-72 sm:w-80 bg-white border border-gray-200 rounded-xl shadow-xl">
                              <div className="p-2 border-b border-gray-100">
                                <input
                                  type="text"
                                  value={countrySearch}
                                  onChange={e => setCountrySearch(e.target.value)}
                                  placeholder="Rechercher un pays..."
                                  className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-secondary"
                                  autoFocus
                                />
                              </div>
                              <div className="max-h-56 overflow-y-auto">
                                {COUNTRIES.filter(c =>
                                  c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                                  c.dial.includes(countrySearch)
                                ).map(c => (
                                  <button
                                    key={c.code}
                                    type="button"
                                    onClick={() => { setSelectedCountry(c); setShowCountryDropdown(false); setCountrySearch(""); }}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left text-sm"
                                  >
                                    <span className="text-lg">{c.flag}</span>
                                    <span className="flex-1 font-medium text-gray-700">{c.name}</span>
                                    <span className="text-gray-400 text-xs font-mono">{c.dial}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">Nombre de pages *</label>
                        <input
                          type="number"
                          required
                          min="1"
                          value={quickForm.pages}
                          onChange={e => setQuickForm(f => ({ ...f, pages: e.target.value }))}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                          placeholder="30"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">Type de prestation *</label>
                      <select
                        required
                        value={quickForm.service}
                        onChange={e => setQuickForm(f => ({ ...f, service: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      >
                        <option value="">Sélectionnez...</option>
                        <option>Rédaction de Mémoire</option>
                        <option>Aide à la Thèse</option>
                        <option>TFE Infirmier</option>
                        <option>VAE (Validation des Acquis)</option>
                        <option>Rapport de Stage</option>
                        <option>Article Scientifique</option>
                        <option>Correction & Relecture</option>
                        <option>PowerPoint de Soutenance</option>
                        <option>Pitch de Soutenance</option>
                        <option>Coaching de Soutenance</option>
                        <option>Autre demande</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">Votre message *</label>
                      <textarea
                        required
                        value={quickForm.message}
                        onChange={e => setQuickForm(f => ({ ...f, message: e.target.value }))}
                        rows={4}
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none"
                        placeholder="Décrivez votre projet, le délai souhaité, le nombre de pages..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1a6fb5] text-white font-bold rounded-xl hover:bg-[#155d99] disabled:opacity-60 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    >
                      <Send className="w-4 h-4" />
                      {isSending ? "Envoi en cours..." : "Envoyer ma demande"}
                    </button>
                    <p className="text-xs text-center text-muted-foreground">
                      En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Right: Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1 flex flex-col justify-center space-y-6"
            >
              <div>
                <h2 className="text-2xl font-display font-bold text-primary mb-3">
                  Demandez votre devis <span className="text-secondary italic">gratuit</span>
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Décrivez votre projet en quelques mots — notre équipe vous répond sous 24h avec une offre personnalisée et sans engagement.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { icon: <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />, text: "Devis gratuit et sans engagement" },
                  { icon: <Shield className="w-4 h-4 text-secondary flex-shrink-0" />, text: "100% confidentiel — vos données sont protégées" },
                  { icon: <Clock className="w-4 h-4 text-secondary flex-shrink-0" />, text: "Réponse garantie sous 24h" },
                  { icon: <GraduationCap className="w-4 h-4 text-secondary flex-shrink-0" />, text: "Rédacteurs experts Master & Doctorat" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    {item.icon}
                    <span className="text-gray-700 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📱</span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-0.5">Préférez WhatsApp ?</p>
                  <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-sm hover:text-secondary transition-colors">
                    +33 6 61 95 64 95
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ Maillage SEO — Pages les plus consultées ══ */}
      <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Explorer le site</p>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary leading-tight mb-3">
              Pages les plus consultées
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Toutes nos pages d'accompagnement par ville, par service, par école et par méthode.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            {/* Villes */}
            <div>
              <h3 className="font-display font-bold text-primary mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-secondary rounded-full" />
                Par ville
              </h3>
              <ul className="space-y-1.5">
                {[
                  { slug: "paris", country: "france" },
                  { slug: "lyon", country: "france" },
                  { slug: "marseille", country: "france" },
                  { slug: "toulouse", country: "france" },
                  { slug: "bordeaux", country: "france" },
                  { slug: "lille", country: "france" },
                  { slug: "nantes", country: "france" },
                  { slug: "strasbourg", country: "france" },
                  { slug: "montpellier", country: "france" },
                  { slug: "nice", country: "france" },
                  { slug: "rennes", country: "france" },
                  { slug: "grenoble", country: "france" },
                  { slug: "bruxelles", country: "belgique" },
                  { slug: "geneve", country: "suisse" },
                  { slug: "montreal", country: "canada" },
                  { slug: "dakar", country: "senegal" },
                ].map((c) => {
                  const country = COUNTRIES_FR.find((co) => co.slug === c.country);
                  const city = country?.cities.find((ci) => ci.slug === c.slug);
                  if (!city) return null;
                  return (
                    <li key={`${c.country}-${c.slug}`}>
                      <Link href={`/services/memoire/${c.country}/${c.slug}`} className="text-muted-foreground hover:text-primary hover:underline text-sm transition-colors">
                        Mémoire {city.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display font-bold text-primary mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-secondary rounded-full" />
                Par service
              </h3>
              <ul className="space-y-1.5">
                {SERVICES_FR.slice(0, 16).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/france`} className="text-muted-foreground hover:text-primary hover:underline text-sm transition-colors">
                      {s.metaNoun}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Grandes écoles */}
            <div>
              <h3 className="font-display font-bold text-primary mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-secondary rounded-full" />
                Par école
              </h3>
              <ul className="space-y-1.5">
                {SCHOOLS_FR
                  .filter((s) => ["hec-paris","essec","escp","edhec","em-lyon","audencia","skema","kedge","neoma","grenoble-em","tbs","sciences-po-paris","iep-aix","iep-bordeaux","ieseg","mbs"].includes(s.slug))
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/memoire/niveau/master/ecole/${s.slug}`} className="text-muted-foreground hover:text-primary hover:underline text-sm transition-colors">
                        {s.shortLabel ?? s.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Méthodologie */}
            <div>
              <h3 className="font-display font-bold text-primary mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-secondary rounded-full" />
                Méthodologie
              </h3>
              <ul className="space-y-1.5">
                {RUBRICS_FR
                  .filter((r) => r.category === "methode" || r.category === "section")
                  .slice(0, 16)
                  .map((r) => (
                    <li key={r.slug}>
                      <Link href={`/rubrique/${r.slug}`} className="text-muted-foreground hover:text-primary hover:underline text-sm transition-colors">
                        {r.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 text-primary font-semibold text-sm hover:border-secondary hover:shadow-md transition-all"
            >
              Voir toutes nos pages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        {/* Abstract decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Prêt à valider votre diplôme ?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Contactez-nous dès aujourd'hui pour évaluer votre projet. Le devis est gratuit et sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/contact"
              className="px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1"
            >
              Obtenir un devis immédiat
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
