import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { FileText, BookOpen, Pen, Clock, Award, Shield, ArrowRight, Send, Check } from "lucide-react";

export function Services() {
  useEffect(() => {
    document.title = "Nos Services — Rédacteur Rapport de Stage";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Découvrez tous nos services de rédaction pour rapports de stage : rédaction complète, correction, structuration, accompagnement méthodologique.");
  }, []);

  const services = [
    {
      icon: FileText,
      title: "Rédaction complète de rapport de stage",
      description: "Nous rédigeons l'intégralité de votre rapport de stage, de la page de garde à la conclusion. Le document est structuré selon les normes académiques de votre établissement et intègre une analyse approfondie de votre expérience en entreprise.",
      features: ["Plan sur mesure", "Introduction & conclusion", "Analyse des missions", "Bilan critique", "Bibliographie normée"],
      price: "À partir de 450€",
      delay: "7-10 jours"
    },
    {
      icon: BookOpen,
      title: "Structuration & plan méthodologique",
      description: "Si vous avez déjà rédigé votre rapport mais doutez de sa structure, nous reprenons l'architecture de votre document pour le rendre plus logique, plus fluide et plus convaincant.",
      features: ["Analyse du plan existant", "Recommandations de réorganisation", "Amélioration des transitions", "Équilibrage des parties"],
      price: "À partir de 200€",
      delay: "3-5 jours"
    },
    {
      icon: Pen,
      title: "Correction, relecture & anti-plagiat",
      description: "Service de correction complète : orthographe, syntaxe, style, cohérence. Vérification anti-plagiat avec rapport. Idéal pour donner une finition professionnelle à votre document.",
      features: ["Correction orthographique", "Amélioration stylistique", "Vérification anti-plagiat", "Rapport de corrections"],
      price: "À partir de 180€",
      delay: "3-5 jours"
    },
    {
      icon: Clock,
      title: "Révision urgente (Express)",
      description: "Deadline dans 3 jours ? Pas de panique. Notre service express révise, corrige et finalise votre rapport de stage en un temps record sans sacrifier la qualité.",
      features: ["Délais 48-72h", "Priorité absolue", "Corrections incluses", "Disponible 7j/7"],
      price: "À partir de 350€",
      delay: "2-3 jours"
    },
    {
      icon: Award,
      title: "Accompagnement méthodologique",
      description: "Vous rédigez vous-même mais avez besoin d'un coup de pouce ? Nous vous accompagnons par visioconférence ou téléphone pour structurer votre réflexion, affiner votre problématique et analyser vos données.",
      features: ["Sessions de coaching", "Aide à la problématique", "Méthodologie de recherche", "Analyse de données"],
      price: "À partir de 120€/h",
      delay: "Sur rendez-vous"
    },
    {
      icon: Shield,
      title: "Confidentialité & sécurité",
      description: "Tous nos contrats incluent une clause de confidentialité (NDA). Vos données sont anonymisées, vos échanges chiffrés, et votre rapport ne sera jamais revendu ni réutilisé.",
      features: ["NDA signé", "Données anonymisées", "Serveur sécurisé", "Paiement crypté"],
      price: "Inclus dans tous les forfaits",
      delay: "—"
    }
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Nos services</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Un accompagnement sur mesure pour chaque étape de votre rapport de stage</p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-2xl p-8 lg:p-10 border border-gray-100 hover:border-secondary/30 hover:shadow-lg transition-all"
            >
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <h2 className="font-display font-bold text-2xl text-primary">{service.title}</h2>
                  </div>
                  <p className="text-text-muted mb-6 leading-relaxed">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f, j) => (
                      <span key={j} className="inline-flex items-center gap-1 px-3 py-1 bg-primary/5 text-primary text-xs font-medium rounded-full">
                        <Check className="w-3 h-3" /> {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-1 flex flex-col justify-center gap-4 lg:border-l lg:border-gray-100 lg:pl-8">
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide">Tarif</p>
                    <p className="font-display font-bold text-xl text-primary">{service.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide">Délai</p>
                    <p className="font-semibold text-text">{service.delay}</p>
                  </div>
                  <Link href="/devis">
                    <a className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors text-sm">
                      <Send className="w-4 h-4" />
                      Demander un devis
                    </a>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-6">Vous ne trouvez pas ce que vous cherchez ?</h2>
          <p className="text-white/80 mb-8">Contactez-nous directement. Nous personnalisons chaque prestation selon vos besoins spécifiques.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/devis">
              <a className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors">
                <Send className="w-5 h-5" />
                Devis personnalisé
              </a>
            </Link>
            <Link href="/contact">
              <a className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                <ArrowRight className="w-5 h-5" />
                Nous contacter
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
