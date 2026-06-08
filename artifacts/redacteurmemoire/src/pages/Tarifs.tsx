import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { Link } from "wouter";
import { applySEO } from "@/lib/seo";

const pricingTiers = [
  {
    name: "Correction Simple",
    price: "À partir de 4€",
    unit: "/ page",
    description: "Idéal pour un document déjà finalisé nécessitant une révision formelle.",
    features: [
      "Correction orthographique",
      "Correction grammaticale",
      "Vérification de la syntaxe",
      "Délai standard (7 jours)"
    ],
    highlight: false
  },
  {
    name: "Rédaction Mémoire",
    price: "Sur Devis",
    unit: "",
    description: "Prise en charge complète de votre mémoire de Licence ou Master.",
    features: [
      "Recherche documentaire",
      "Élaboration du plan",
      "Rédaction originale",
      "Mise en page (Normes APA)",
      "Rapport anti-plagiat inclus",
      "Retouches illimitées"
    ],
    highlight: true
  },
  {
    name: "Aide à la Thèse",
    price: "Sur Devis",
    unit: "",
    description: "Accompagnement expert par des docteurs dans votre domaine.",
    features: [
      "Expertise doctorale",
      "Accompagnement méthodologique",
      "Analyse de données (SPSS, etc.)",
      "Préparation à la soutenance",
      "Confidentialité absolue"
    ],
    highlight: false
  }
];

export function Tarifs() {
  applySEO("Tarifs - Prix Rédaction Mémoire à 30€/page | Rédacteur Mémoire", "Tarifs transparents pour la rédaction de mémoire, thèse et VAE. À partir de 30€ la page. Acompte 30%, paiement sécurisé. Devis gratuit sous 24h.", "/tarifs");
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Nos <span className="text-secondary italic">Tarifs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Une tarification transparente, adaptée à la complexité et à l'urgence de votre projet.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Disclaimer */}
          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mb-16 flex items-start gap-4 max-w-4xl mx-auto">
            <Info className="text-blue-500 mt-1 flex-shrink-0" />
            <p className="text-sm text-blue-900 leading-relaxed">
              <strong>Note importante :</strong> Chaque travail académique est unique. Les tarifs varient selon le niveau d'études (Licence, Master, Doctorat), le domaine disciplinaire, le nombre de pages et le délai accordé. Le moyen le plus sûr de connaître le prix exact est de demander un devis gratuit.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 flex flex-col ${
                  tier.highlight 
                    ? "bg-primary text-white shadow-2xl scale-105 z-10 border-2 border-secondary" 
                    : "bg-white text-foreground shadow-lg border border-gray-100"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full">
                    Le plus demandé
                  </div>
                )}
                
                <h3 className={`text-2xl font-display font-bold mb-2 ${tier.highlight ? 'text-white' : 'text-primary'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-6 h-10 ${tier.highlight ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {tier.description}
                </p>
                
                <div className="mb-8">
                  <span className={`text-4xl font-bold font-display ${tier.highlight ? 'text-secondary' : 'text-primary'}`}>
                    {tier.price}
                  </span>
                  <span className={`text-sm ml-2 ${tier.highlight ? 'text-white/70' : 'text-muted-foreground'}`}>
                    {tier.unit}
                  </span>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check size={20} className={tier.highlight ? 'text-secondary' : 'text-primary'} />
                      <span className={`text-sm ${tier.highlight ? 'text-white/90' : 'text-foreground'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=${tier.name}`}
                  className={`w-full py-4 rounded-xl font-bold text-center transition-all duration-300 ${
                    tier.highlight
                      ? "bg-secondary text-primary hover:bg-white"
                      : "bg-primary/5 text-primary hover:bg-primary hover:text-white"
                  }`}
                >
                  Demander un devis
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Pour aller plus loin */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-primary mb-5">Pour aller plus loin</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/redaction-memoire-tarif" className="block p-4 rounded-xl bg-white border border-gray-100 hover:border-primary hover:shadow-sm transition-all">
              <p className="text-sm font-semibold text-primary">Grille de tarifs détaillée 2026</p>
              <p className="text-xs text-muted-foreground mt-1">Tous les prix par type de prestation, de la correction à la rédaction complète.</p>
            </Link>
            <Link href="/faire-rediger-son-memoire" className="block p-4 rounded-xl bg-white border border-gray-100 hover:border-primary hover:shadow-sm transition-all">
              <p className="text-sm font-semibold text-primary">Faire rédiger son mémoire</p>
              <p className="text-xs text-muted-foreground mt-1">Comment ça marche, ce que vous devez fournir, comment réussir la soutenance.</p>
            </Link>
            <Link href="/aide-redaction-memoire" className="block p-4 rounded-xl bg-white border border-gray-100 hover:border-primary hover:shadow-sm transition-all">
              <p className="text-sm font-semibold text-primary">Guide de l'aide à la rédaction</p>
              <p className="text-xs text-muted-foreground mt-1">Types de services, éthique, légalité et comment choisir un prestataire fiable.</p>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
