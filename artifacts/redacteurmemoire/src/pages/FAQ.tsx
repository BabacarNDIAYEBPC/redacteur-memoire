import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { applySEO, applyStructuredData } from "@/lib/seo";

const faqCategories = [
  {
    category: "Services et Prestations",
    faqs: [
      { question: "Quels types de documents académiques rédigez-vous ?", answer: "Nous rédigeons des mémoires de Master, thèses de doctorat, mémoires DSCG et DEC, TFE infirmiers, mémoires d'éducateur spécialisé, rapports de stage, dossiers VAE, articles scientifiques, dissertations, fiches de lecture, et PowerPoint de soutenance." },
      { question: "Proposez-vous un accompagnement pour la soutenance ?", answer: "Oui, nous proposons trois services de soutenance : création de PowerPoint professionnel, préparation du pitch oral, et coaching personnalisé pour vous préparer aux questions du jury." },
      { question: "Pouvez-vous rédiger seulement une partie du mémoire ?", answer: "Absolument. Vous pouvez nous confier la rédaction d'une partie spécifique : introduction, revue de littérature, méthodologie, analyse des résultats ou conclusion. Nous adaptons notre prestation à vos besoins." },
      { question: "Rédigez-vous en anglais ?", answer: "Oui, nous disposons de rédacteurs bilingues capables de rédiger des mémoires en anglais académique. Nous pouvons également intégrer des sources anglophones dans un mémoire rédigé en français." },
    ]
  },
  {
    category: "Tarifs et Paiement",
    faqs: [
      { question: "Quel est le tarif de rédaction ?", answer: "Le tarif est de 30€ par page. Ce prix inclut la rédaction, la mise en forme, les révisions et la vérification anti-plagiat. Un devis personnalisé est fourni gratuitement avant chaque projet." },
      { question: "Comment se déroule le paiement ?", answer: "Un acompte de 30% est demandé à la commande pour démarrer le projet. Le solde de 70% est payé à la livraison du document final. Le paiement se fait par virement bancaire." },
      { question: "Acceptez-vous les paiements internationaux ?", answer: "Oui, nous acceptons les virements bancaires SEPA (zone euro) et les virements internationaux. Pour l'Afrique, nous acceptons également les transferts par Orange Money et Wave." },
      { question: "Le devis est-il gratuit ?", answer: "Oui, le devis est entièrement gratuit et sans engagement. Envoyez-nous votre cahier des charges par email ou WhatsApp et nous vous répondrons sous 24 heures." },
    ]
  },
  {
    category: "Qualité et Plagiat",
    faqs: [
      { question: "Comment garantissez-vous le zéro plagiat ?", answer: "Chaque document est rédigé de manière 100% originale par nos rédacteurs experts. Avant livraison, nous vérifions systématiquement le texte avec des logiciels anti-plagiat professionnels (Compilatio, Turnitin). Le taux de similarité est garanti inférieur à 5%." },
      { question: "Fournissez-vous un rapport anti-plagiat ?", answer: "Oui, un rapport anti-plagiat détaillé est fourni avec chaque livraison. Ce rapport provient de logiciels professionnels reconnus par les universités." },
      { question: "Qui sont vos rédacteurs ?", answer: "Nos rédacteurs sont des experts diplômés (Master et Doctorat) dans leur domaine de spécialité. Ils ont une expérience significative en rédaction académique et connaissent les normes des universités francophones." },
      { question: "Proposez-vous des révisions ?", answer: "Oui, les révisions sont incluses dans le tarif. Vous pouvez demander des corrections et ajustements pendant 30 jours après la livraison, sans frais supplémentaires." },
    ]
  },
  {
    category: "Processus et Délais",
    faqs: [
      { question: "Comment se déroule une commande ?", answer: "1) Vous nous envoyez votre cahier des charges (sujet, consignes, nombre de pages, délai). 2) Nous vous envoyons un devis gratuit sous 24h. 3) Après validation et paiement de l'acompte (30%), un rédacteur est assigné. 4) Vous recevez des livraisons partielles pour validation. 5) Le document final est livré avec le rapport anti-plagiat." },
      { question: "Quel est le délai de livraison ?", answer: "Le délai dépend du volume et de la complexité. En moyenne : 1 à 2 semaines pour un rapport de stage, 2 à 4 semaines pour un mémoire de Master, 4 à 8 semaines pour une thèse. Un service express est disponible pour les demandes urgentes." },
      { question: "Puis-je suivre l'avancement de mon projet ?", answer: "Oui, vous êtes en contact direct avec votre rédacteur via WhatsApp ou email. Vous recevez des livraisons partielles régulières pour valider la direction du travail avant la livraison finale." },
      { question: "Que se passe-t-il si je ne suis pas satisfait ?", answer: "Nous travaillons jusqu'à votre entière satisfaction. Les révisions sont gratuites pendant 30 jours. Si le document ne correspond pas au cahier des charges initial, nous le retravaillons sans frais supplémentaires." },
    ]
  },
  {
    category: "Confidentialité et Sécurité",
    faqs: [
      { question: "Mes données sont-elles protégées ?", answer: "Oui, nous respectons le RGPD et la loi française sur la protection des données. Vos informations personnelles et académiques ne sont jamais partagées avec des tiers. Consultez notre politique de confidentialité pour plus de détails." },
      { question: "Mon université peut-elle savoir que j'ai fait appel à vos services ?", answer: "Non. La confidentialité est totale. Aucune information sur nos clients n'est divulguée. Nous ne conservons pas les documents livrés après la fin de la prestation." },
      { question: "Pouvez-vous signer un accord de non-divulgation (NDA) ?", answer: "Oui, nous pouvons signer un NDA si votre projet implique des données sensibles, notamment pour les mémoires portant sur des entreprises ou des organisations spécifiques." },
    ]
  },
  {
    category: "Zones Géographiques",
    faqs: [
      { question: "Dans quels pays intervenez-vous ?", answer: "Nous intervenons dans tous les pays francophones : France, Belgique, Suisse, Luxembourg, Canada (Québec), Monaco, Andorre, Guadeloupe, Martinique, Guyane française, Côte d'Ivoire, Sénégal, Mali, Guinée, et tous les pays de l'espace francophone." },
      { question: "Travaillez-vous avec toutes les universités ?", answer: "Oui, nous accompagnons des étudiants de toutes les universités et grandes écoles francophones dans le monde. Nos rédacteurs adaptent chaque document aux normes spécifiques de votre établissement." },
      { question: "Comment communiquer si je suis dans un autre fuseau horaire ?", answer: "La communication se fait principalement par WhatsApp (+33 6 61 95 64 95) et email (redaction@redacteurmemoire.com). Nous garantissons une réponse sous 24 heures quel que soit votre fuseau horaire." },
    ]
  }
];

const allFaqs = faqCategories.flatMap(cat => cat.faqs);

export function FAQ() {
  applySEO(
    "FAQ - Questions Fréquentes | Rédacteur Mémoire",
    "Toutes les réponses à vos questions sur nos services de rédaction de mémoire : tarifs, délais, plagiat, paiement, confidentialité. FAQ complète.",
    "/faq"
  );

  applyStructuredData({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  });

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Questions <span className="text-secondary italic">Fréquentes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Retrouvez toutes les réponses à vos questions sur nos services de rédaction académique.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((cat, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-8 pb-4 border-b-2 border-secondary/30">
                {cat.category}
              </h2>
              <div className="space-y-6">
                {cat.faqs.map((faq, faqIndex) => (
                  <div key={faqIndex} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-3">
                      <MessageCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground ml-8 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 z-0" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Vous n'avez pas trouvé votre réponse ?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Contactez-nous directement par WhatsApp ou email, nous vous répondons sous 24h.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1"
            >
              Nous contacter <ArrowRight size={20} />
            </Link>
            <a
              href="https://wa.me/33661956495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-300"
            >
              <MessageCircle size={20} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
