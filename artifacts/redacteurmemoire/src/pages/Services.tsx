import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, PenTool, Search, Languages, FileText, CheckCircle2, Briefcase, Award, Presentation, Mic, UserCheck } from "lucide-react";
import { Link } from "wouter";
import { applySEO } from "@/lib/seo";

const allServices = [
  {
    id: "redaction-memoire",
    title: "Rédaction de Mémoire",
    icon: <BookOpen className="w-10 h-10" />,
    description: "Service complet pour votre mémoire de Master ou Licence. De la recherche bibliographique à la rédaction finale.",
    features: ["Recherche documentaire", "Élaboration du plan", "Rédaction complète", "Mise en page aux normes"],
    link: "/services"
  },
  {
    id: "aide-these",
    title: "Aide à la Thèse",
    icon: <GraduationCap className="w-10 h-10" />,
    description: "Accompagnement sur-mesure pour les doctorants. Soutien méthodologique et rédactionnel de haut niveau.",
    features: ["Cadre théorique", "Analyse de données", "Revue de littérature", "Préparation soutenance"],
    link: "/services"
  },
  {
    id: "vae",
    title: "Dossier VAE",
    icon: <Award className="w-10 h-10" />,
    description: "Accompagnement à la rédaction du livret 1 et livret 2 pour la Validation des Acquis de l'Expérience.",
    features: ["Analyse de l'expérience", "Mise en valeur des compétences", "Rédaction du Livret 2", "Préparation oral"],
    link: "/vae"
  },
  {
    id: "tfe-infirmier",
    title: "TFE Infirmier",
    icon: <BookOpen className="w-10 h-10" />,
    description: "Aide à la rédaction du Travail de Fin d'Études pour les étudiants en soins infirmiers (IFSI).",
    features: ["Analyse de situation d'appel", "Questionnement", "Cadre conceptuel", "Analyse des entretiens"],
    link: "/tfe-infirmier"
  },
  {
    id: "powerpoint-soutenance",
    title: "PowerPoint de Soutenance",
    icon: <Presentation className="w-10 h-10" />,
    description: "Création professionnelle de votre diaporama de soutenance. Design académique, slides percutantes et support visuel impactant.",
    features: ["Design professionnel", "Synthèse du mémoire", "Graphiques et schémas", "Notes du présentateur"],
    link: "/powerpoint-soutenance"
  },
  {
    id: "pitch-soutenance",
    title: "Pitch de Soutenance",
    icon: <Mic className="w-10 h-10" />,
    description: "Rédaction de votre discours de soutenance. Script structuré, transitions fluides et préparation aux questions du jury.",
    features: ["Script minute par minute", "Formulations académiques", "Anticipation questions jury", "Adaptation au temps imparti"],
    link: "/pitch-soutenance"
  },
  {
    id: "coaching-soutenance",
    title: "Coaching de Soutenance",
    icon: <UserCheck className="w-10 h-10" />,
    description: "Préparation personnalisée à l'oral. Simulation devant jury, gestion du stress, posture et expression orale en visioconférence.",
    features: ["Simulation d'oral", "Gestion du stress", "Posture et expression", "Préparation aux questions"],
    link: "/coaching-soutenance"
  },
  {
    id: "rapport-stage",
    title: "Rapport de Stage",
    icon: <Briefcase className="w-10 h-10" />,
    description: "Structuration et rédaction professionnelle de votre rapport de stage ou d'alternance.",
    features: ["Présentation entreprise", "Analyse des missions", "Bilan professionnel", "Mise en forme"],
    link: "/rapport-de-stage"
  },
  {
    id: "article-scientifique",
    title: "Article Scientifique",
    icon: <FileText className="w-10 h-10" />,
    description: "Rédaction, relecture et mise aux normes de publications pour des revues à comité de lecture.",
    features: ["Structure IMRAD", "Normes éditoriales", "Abstract", "Révision par les pairs"],
    link: "/article-scientifique"
  },
  {
    id: "correction",
    title: "Correction & Relecture",
    icon: <PenTool className="w-10 h-10" />,
    description: "Un œil expert pour éliminer toutes les fautes et sublimer votre style d'écriture académique.",
    features: ["Orthographe/Grammaire", "Syntaxe & Style", "Cohérence globale", "Normes APA"],
    link: "/services"
  },
  {
    id: "plagiat",
    title: "Vérification Anti-plagiat",
    icon: <Search className="w-10 h-10" />,
    description: "Analyse approfondie de votre document avec les mêmes logiciels utilisés par les universités.",
    features: ["Rapport détaillé", "Identification des sources", "Conseils de citation", "Garantie d'originalité"],
    link: "/services"
  }
];

export function Services() {
  applySEO("Nos Services - Rédaction Mémoire, Thèse, VAE, TFE | Rédacteur Mémoire", "Découvrez tous nos services d'aide à la rédaction académique : mémoire, thèse, VAE, TFE infirmier, rapport de stage, PowerPoint soutenance, correction, anti-plagiat.", "/services");
  return (
    <Layout>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
          <BookOpen className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Nos <span className="text-secondary italic">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Une expertise sur-mesure pour chaque étape de votre parcours académique.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {allServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col sm:flex-row gap-8 hover:shadow-xl hover:border-secondary/30 transition-all duration-300"
              >
                <div className="text-secondary flex-shrink-0 bg-secondary/10 p-4 rounded-2xl h-min">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold font-display text-primary mb-4">{service.title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-medium text-foreground">
                        <CheckCircle2 size={18} className="text-secondary mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4">
                    <Link 
                      href={service.link !== "/services" ? service.link : `/contact?service=${service.title}`}
                      className="inline-flex px-6 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-colors text-sm w-full sm:w-auto justify-center"
                    >
                      {service.link !== "/services" ? "Voir les détails" : "Demander ce service"}
                    </Link>
                    {service.link !== "/services" && (
                      <Link 
                        href={`/contact?service=${service.title}`}
                        className="inline-flex px-6 py-2.5 rounded-xl bg-primary/5 text-primary font-semibold hover:bg-primary/10 transition-colors text-sm w-full sm:w-auto justify-center"
                      >
                        Devis gratuit
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
