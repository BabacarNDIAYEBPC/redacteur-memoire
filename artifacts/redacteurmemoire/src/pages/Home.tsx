import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle, GraduationCap, Clock, Shield, PenTool, ArrowRight, Star, FileText } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";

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
  { title: "Article Scientifique", path: "/article-scientifique" },
  { title: "Dossier VAE", path: "/vae" },
];

const features = [
  {
    icon: <Shield className="w-8 h-8 text-secondary" />,
    title: "100% Confidentiel",
    description: "Vos données et votre identité sont strictement protégées. Cession totale des droits d'auteur."
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-secondary" />,
    title: "Zéro Plagiat Garanti",
    description: "Chaque document est original, rédigé sur mesure et vérifié avec des logiciels anti-plagiat professionnels."
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary" />,
    title: "Respect des Délais",
    description: "Nous livrons votre travail à temps, même pour des demandes urgentes. Votre sérénité est notre priorité."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-secondary" />,
    title: "Qualité Académique",
    description: "Rédacteurs diplômés (Master et Doctorat) maîtrisant les normes universitaires françaises."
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
  applySEO("Rédacteur Mémoire - Aide Rédaction Mémoire, Thèse, VAE | Expert Académique France", "Service professionnel d'aide à la rédaction de mémoires, thèses et travaux académiques en France. Zéro plagiat, confidentialité garantie.");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="flex min-h-screen pt-16 overflow-hidden">
        {/* Left: Full Photo */}
        <div className="hidden lg:block lg:w-3/5 relative">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-photo.jpg`}
            alt="Rédacteur Mémoire - Service d'aide à la rédaction académique"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle right fade to blend with text panel */}
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-primary to-transparent" />
        </div>

        {/* Right: Text Content */}
        <div className="w-full lg:w-2/5 bg-primary flex items-center relative">
          {/* Mobile: photo as background */}
          <div className="absolute inset-0 lg:hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-photo.jpg`}
              alt="Rédacteur Mémoire"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-primary/88" />
          </div>

          <div className="relative z-10 px-8 md:px-12 py-20">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Service d'excellence académique
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
                Rédaction de mémoire{" "}
                <span className="text-secondary">SANS PLAGIAT</span>
              </h1>

              <p className="text-xl text-secondary font-semibold italic">
                Taux de plagiat garanti &lt; 5%
              </p>

              <p className="text-base text-white/80 leading-relaxed">
                Vous cherchez une aide à la rédaction de mémoire en France ? Avec une équipe fiable de rédacteurs experts — mémoires, thèses, TFE, VAE —{" "}
                <strong className="text-white">+500 travaux rédigés</strong>{" "}
                avec validation et confidentialité garanties. Délais express disponibles.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/contact"
                  className="px-7 py-4 rounded-xl bg-secondary text-primary font-bold text-base text-center hover:bg-white hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Demander un devis gratuit
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="px-7 py-4 rounded-xl border border-white/30 text-white font-medium text-base text-center hover:bg-white/10 transition-all duration-300"
                >
                  Découvrir nos services
                </Link>
              </div>

              {/* Quick trust badges */}
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <CheckCircle size={15} className="text-secondary flex-shrink-0" />
                  <span>100% confidentiel</span>
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <CheckCircle size={15} className="text-secondary flex-shrink-0" />
                  <span>Livraison garantie</span>
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <CheckCircle size={15} className="text-secondary flex-shrink-0" />
                  <span>Devis gratuit 24h</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Features Section */}
      <section className="py-20 bg-background relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 font-display">{feature.title}</h3>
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

      {/* Section Témoignage Vidéo */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-12">
            Témoignage Client
          </h2>
          {/* TODO: ajouter lien YouTube réel */}
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-200">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
              title="Témoignage client Rédacteur Mémoire"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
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
              De la simple relecture à la rédaction intégrale, nous proposons une gamme complète de services adaptés aux exigences de l'enseignement supérieur français.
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
