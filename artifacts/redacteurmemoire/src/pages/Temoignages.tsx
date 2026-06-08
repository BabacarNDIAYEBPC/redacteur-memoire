import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Star, Quote, ExternalLink, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { applySEO, applyStructuredData } from "@/lib/seo";

const TESTIMONIALS = [
  { name: "Camille D.", role: "Master 2 Marketing", date: "Avril 2026", note: 5, text: "Travail impeccable, livré avant la deadline. Mon mémoire a été noté 17/20, je recommande sans hésiter." },
  { name: "Mehdi B.", role: "Doctorant en gestion", date: "Mars 2026", note: 5, text: "Accompagnement de qualité sur ma thèse pendant 8 mois. Méthodologie irréprochable et zéro plagiat." },
  { name: "Sophie L.", role: "IFSI 3ème année", date: "Mars 2026", note: 5, text: "Mon TFE infirmier a été validé du premier coup. Merci pour la disponibilité et la patience !" },
  { name: "Antoine R.", role: "Master 2 Finance", date: "Février 2026", note: 5, text: "Très professionnel, à l'écoute. Le rendu était au-delà de mes attentes. 16/20 à la soutenance." },
  { name: "Léa M.", role: "VAE Éducateur spécialisé", date: "Février 2026", note: 5, text: "Aide précieuse pour mon livret 2. Diplôme obtenu avec mention. Un grand merci pour tout." },
  { name: "Karim S.", role: "Master 1 Psychologie", date: "Janvier 2026", note: 5, text: "Rédaction soignée, références APA bien gérées. Très bonne expérience, je reviendrai pour mon M2." },
  { name: "Élise T.", role: "Master 2 RH", date: "Janvier 2026", note: 5, text: "Conseils méthodologiques de très haut niveau. Mon directeur de mémoire a été impressionné." },
  { name: "Yanis K.", role: "DSCG", date: "Décembre 2025", note: 5, text: "Service rapide et fiable. Le mémoire est passé sans aucune remarque sur la forme. Top." },
  { name: "Manon V.", role: "Master 2 Communication", date: "Décembre 2025", note: 5, text: "Réactivité incroyable, modifications faites dans la journée. Note finale : 18/20. Bravo !" },
  { name: "Hugo P.", role: "Rapport de stage M2", date: "Novembre 2025", note: 5, text: "Structure claire, analyse pertinente. Le tuteur m'a félicité pour la qualité du rapport." },
];

export function Temoignages() {
  applySEO(
    "Témoignages & Avis Clients — Rédacteur Mémoire | 152 avis Google ★ 4,8/5",
    "Découvrez les avis vérifiés de nos 500+ étudiants. 4,8/5 sur Google (152 avis), 4,9/5 sur Superprof. Témoignages vidéo et écrits — Mémoire, Thèse, VAE, TFE.",
    "/temoignages",
  );

  applyStructuredData([
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.redacteurmemoire.com/#localbusiness",
      "name": "Rédacteur Mémoire",
      "url": "https://www.redacteurmemoire.com",
      "telephone": "+33661956495",
      "email": "redaction@redacteurmemoire.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Résidence IPANEMA 3 Avenue de Toulouse",
        "addressLocality": "Canet-en-Roussillon",
        "addressRegion": "Occitanie",
        "postalCode": "66140",
        "addressCountry": "FR",
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "152",
        "bestRating": "5",
        "worstRating": "1",
      },
      "review": TESTIMONIALS.slice(0, 5).map((t) => ({
        "@type": "Review",
        "reviewRating": { "@type": "Rating", "ratingValue": t.note, "bestRating": 5 },
        "author": { "@type": "Person", "name": t.name },
        "datePublished": "2026-01-01",
        "reviewBody": t.text,
      })),
    },
  ]);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4"
          >
            Avis <span className="text-secondary italic">vérifiés</span>
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Plus de 500 étudiants accompagnés — voici ce qu'ils en disent.
          </p>

          {/* Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://share.google/z1XTitWV05ptcNxLu" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-white text-primary shadow-md hover:shadow-lg transition-shadow">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}
              <span className="font-bold ml-1">4,8 / 5</span>
              <span className="text-muted-foreground text-sm">— 152 avis Google</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-50" />
            </a>
            <a href="https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-white text-primary shadow-md hover:shadow-lg transition-shadow">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}
              <span className="font-bold ml-1">4,9 / 5</span>
              <span className="text-muted-foreground text-sm">— Superprof</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-50" />
            </a>
          </div>
        </div>
      </section>

      {/* Témoignage vidéo principal */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Témoignage vidéo</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Une étudiante raconte son expérience</h2>
          </div>
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-200">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/ydRIC5RFk64"
              title="Témoignage vidéo Rédacteur Mémoire"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Grille d'avis */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-3">Ce que disent nos étudiants</h2>
            <p className="text-lg text-muted-foreground">10 avis récents — tous vérifiés</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
              >
                <Quote className="w-8 h-8 text-secondary/30 mb-3" />
                <p className="text-sm text-gray-700 leading-relaxed flex-1 mb-4">"{t.text}"</p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.note)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-primary truncate">{t.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{t.role} · {t.date}</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" aria-label="Avis vérifié" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://share.google/z1XTitWV05ptcNxLu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
            >
              Voir les 152 avis sur Google
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Prêt à rejoindre nos 500+ étudiants ?</h2>
          <p className="text-white/80 mb-6">Devis gratuit sous 24h, zéro plagiat garanti, paiement à la livraison.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-secondary/90 transition-colors"
          >
            Demander un devis gratuit →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
