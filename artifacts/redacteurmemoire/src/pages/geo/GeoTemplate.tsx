import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, CheckCircle, Shield, Clock, GraduationCap, ArrowRight, MessageCircle, Globe } from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";

interface GeoTemplateProps {
  slug: string;
  country: string;
  countryCode: string;
  flag: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  introduction: React.ReactNode;
  localInfo: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  universities?: string[];
  currency?: string;
}

function locationText(country: string): string {
  const lc = country.toLowerCase();
  if (lc.startsWith("en ") || lc.startsWith("au ") || lc.startsWith("aux ") || lc.startsWith("à ")) {
    return country;
  }
  return `en ${country}`;
}

export function GeoTemplate({ slug, country, countryCode, flag, metaTitle, metaDescription, h1, introduction, localInfo, faqs, universities, currency }: GeoTemplateProps) {
  applySEO(metaTitle, metaDescription, `/${slug}`);

  applyStructuredData({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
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
      <section className="pt-24 md:pt-32 pb-12 md:pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <Globe className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl mb-6"
          >
            {flag}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 leading-tight"
          >
            {h1}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-white/80 max-w-2xl mx-auto"
          >
            Service de rédaction académique adapté aux exigences universitaires {locationText(country).toLowerCase()}.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 md:mt-8 flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              href="/contact"
              className="px-6 md:px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-base md:text-lg text-center hover:bg-white hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Demander un devis gratuit
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/33661956495"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-base md:text-lg text-center hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-muted-foreground leading-relaxed">
          {introduction}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            <MapPin className="inline-block mr-2 text-secondary" size={32} />
            Notre accompagnement {locationText(country)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {localInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{info.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {universities && universities.length > 0 && (
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              Universités partenaires et ciblées
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {universities.map((uni, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center"
                >
                  <GraduationCap className="mx-auto text-secondary mb-2" size={20} />
                  <p className="text-sm font-medium text-primary">{uni}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-16 text-center">
            Pourquoi nous choisir {locationText(country)} ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Expertise Locale</h3>
              <p className="text-white/70">Nos rédacteurs connaissent les normes académiques et les exigences spécifiques des universités {locationText(country).toLowerCase()}.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Disponibilité Adaptée</h3>
              <p className="text-white/70">Communication fluide adaptée à votre fuseau horaire. Réponse rapide par WhatsApp, email ou téléphone.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Zéro Plagiat Garanti</h3>
              <p className="text-white/70">Chaque document est original et vérifié par des logiciels anti-plagiat professionnels{currency ? `. Tarif : 30€/page (${currency})` : ". Tarif : 30€/page"}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            Questions Fréquentes
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-3">
                  <MessageCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                  {faq.question}
                </h3>
                <p className="text-muted-foreground ml-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 z-0" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Besoin d'aide {locationText(country)} ?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Demandez votre devis gratuit et recevez une proposition personnalisée sous 24h.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1"
          >
            Obtenir un devis gratuit
          </Link>
        </div>
      </section>
    </Layout>
  );
}
