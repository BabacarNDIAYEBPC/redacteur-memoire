import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, PenTool, Search, Languages, FileText, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

const allServices = [
  {
    id: "redaction-memoire",
    title: "Rédaction de Mémoire",
    icon: <BookOpen className="w-10 h-10" />,
    description: "Service complet pour votre mémoire de Master ou Licence. De la recherche bibliographique à la rédaction finale.",
    features: ["Recherche documentaire", "Élaboration du plan", "Rédaction complète", "Mise en page aux normes"]
  },
  {
    id: "aide-these",
    title: "Aide à la Thèse",
    icon: <GraduationCap className="w-10 h-10" />,
    description: "Accompagnement sur-mesure pour les doctorants. Soutien méthodologique et rédactionnel de haut niveau.",
    features: ["Cadre théorique", "Analyse de données", "Revue de littérature", "Préparation soutenance"]
  },
  {
    id: "correction",
    title: "Correction & Relecture",
    icon: <PenTool className="w-10 h-10" />,
    description: "Un œil expert pour éliminer toutes les fautes et sublimer votre style d'écriture académique.",
    features: ["Orthographe/Grammaire", "Syntaxe & Style", "Cohérence globale", "Normes APA"]
  },
  {
    id: "plagiat",
    title: "Vérification Anti-plagiat",
    icon: <Search className="w-10 h-10" />,
    description: "Analyse approfondie de votre document avec les mêmes logiciels utilisés par les universités.",
    features: ["Rapport détaillé", "Identification des sources", "Conseils de citation", "Garantie d'originalité"]
  },
  {
    id: "reformulation",
    title: "Reformulation / Paraphrase",
    icon: <FileText className="w-10 h-10" />,
    description: "Réécriture de passages pour éviter le plagiat tout en conservant le sens et la rigueur académique.",
    features: ["Baisse du taux de similarité", "Enrichissement du vocabulaire", "Fluidité", "Respect du fond"]
  },
  {
    id: "traduction",
    title: "Traduction Académique",
    icon: <Languages className="w-10 h-10" />,
    description: "Traduction de vos travaux (Français/Anglais) par des traducteurs spécialisés dans le domaine académique.",
    features: ["Abstracts", "Articles scientifiques", "Bibliographie", "Vocabulaire technique"]
  }
];

export function Services() {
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
                  <Link 
                    href={`/contact?service=${service.title}`}
                    className="inline-flex px-6 py-2.5 rounded-xl bg-primary/5 text-primary font-semibold hover:bg-primary hover:text-white transition-colors text-sm w-full sm:w-auto justify-center"
                  >
                    Demander ce service
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
