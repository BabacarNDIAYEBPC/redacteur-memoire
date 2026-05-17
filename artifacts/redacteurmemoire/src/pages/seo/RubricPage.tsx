import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import {
  CheckCircle, Shield, Clock, GraduationCap, ArrowRight, MessageCircle,
  MapPin, Lightbulb, BookOpen, FileText,
} from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";
import { buildAllStructuredData, buildBreadcrumbs } from "@/lib/seoStructuredData";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  resolveMatrix, buildMatrixPath,
  fallbackContent, loadPreGeneratedContent,
  type PageContent, type ResolvedMatrix,
} from "@/lib/seoMatrix";
import NotFound from "@/pages/not-found";

export function RubricPage() {
  const [matchCity, pCity] = useRoute<{ rubric: string; city: string }>("/rubrique/:rubric/:city");
  const [matchBase, pBase] = useRoute<{ rubric: string }>("/rubrique/:rubric");

  let parts: { rubric?: string; rubricCity?: string } = {};
  if (matchCity) parts = { rubric: pCity.rubric, rubricCity: pCity.city };
  else if (matchBase) parts = { rubric: pBase.rubric };

  const resolved = parts.rubric
    ? resolveMatrix({ lang: "fr", rubric: parts.rubric, rubricCity: parts.rubricCity })
    : null;

  const [content, setContent] = useState<PageContent | null>(null);
  useEffect(() => {
    if (!resolved) return;
    let cancelled = false;
    setContent(null);
    loadPreGeneratedContent({
      lang: "fr",
      rubric: resolved.rubric?.slug,
      rubricCity: resolved.rubricCity?.slug,
    }).then((c) => {
      if (!cancelled) setContent(c ?? fallbackContent(resolved));
    });
    return () => { cancelled = true; };
  }, [resolved?.rubric?.slug, resolved?.rubricCity?.slug]);

  if (!resolved || !content) {
    if (!resolved) return <NotFound />;
    return <Layout><div className="min-h-[60vh]" /></Layout>;
  }
  return <Rendered r={resolved} c={content} />;
}

function Rendered({ r, c }: { r: ResolvedMatrix; c: PageContent }) {
  const rubric = r.rubric!;
  const city = r.rubricCity;
  const canonicalPath = buildMatrixPath({ lang: "fr", rubric: rubric.slug, rubricCity: city?.slug });
  const locLabel = city ? `${city.name}, ${city.countryName}` : "francophonie";

  applySEO(c.metaTitle, c.metaDescription, canonicalPath, { lang: "fr", alternate: null });

  applyStructuredData(buildAllStructuredData(r, c, canonicalPath));
  const crumbs = buildBreadcrumbs(r);

  const waUrl = buildWhatsAppUrl({
    lang: "fr",
    serviceLabel: rubric.name,
    countryName: city?.countryName,
    cityName: city?.name,
  });

  return (
    <Layout>
      <Breadcrumbs crumbs={crumbs} />
      {/* HERO */}
      <section className="pt-12 md:pt-16 pb-12 md:pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <FileText className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-5xl md:text-7xl mb-4">
            📚
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs uppercase tracking-wider mb-4"
          >
            <MapPin size={14} />
            <span>{locLabel}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 leading-tight"
          >
            {c.h1}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-white/80 max-w-2xl mx-auto"
          >
            {rubric.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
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
              href={waUrl}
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

      {/* INTRO */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg text-muted-foreground leading-relaxed max-w-none">
            {c.intro.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* LOCAL CONTEXT */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            <BookOpen className="inline-block mr-2 text-secondary" size={32} />
            Notre accompagnement {city ? `à ${city.name}` : "en francophonie"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.localContext.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <CheckCircle size={20} />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{info}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 text-center">
            Notre méthodologie
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Une démarche structurée pour rédiger {rubric.article} {rubric.shortLabel} avec rigueur académique.
          </p>
          <div className="space-y-4">
            {c.methodology.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-5"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4 text-center">
            <Lightbulb className="inline-block mr-2 text-secondary" size={32} />
            Conseils d'experts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.tips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-2">
                  <Lightbulb className="text-secondary flex-shrink-0 mt-1" size={20} />
                  {tip.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed pl-7">{tip.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center">
            Pourquoi nous choisir pour {rubric.article} {rubric.shortLabel} ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Expertise méthodologique</h3>
              <p className="text-white/70 text-sm">
                Nos rédacteurs Master 2 et Doctorat maîtrisent {rubric.article} {rubric.shortLabel} pour toutes les filières.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Disponibilité 7j/7</h3>
              <p className="text-white/70 text-sm">
                Communication fluide par WhatsApp, email ou téléphone. Réponse sous 24 h.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">0 % de plagiat</h3>
              <p className="text-white/70 text-sm">
                Document original, vérifié par logiciel professionnel. Tarif 30 €/page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {c.faqs.map((f, i) => (
              <details key={i} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <summary className="text-lg font-bold text-primary cursor-pointer flex items-start gap-3 list-none">
                  <MessageCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <span>{f.q}</span>
                </summary>
                <p className="text-muted-foreground mt-3 ml-8 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Prêt à rédiger {rubric.article} {rubric.shortLabel} ?
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-10">
            Demandez votre devis gratuit. Réponse sous 24 h. Tarif 30 €/page.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1 items-center justify-center gap-2"
            >
              Obtenir un devis gratuit
              <ArrowRight size={20} />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Discuter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
      <RelatedLinks resolved={r} />
    </Layout>
  );
}

export default RubricPage;
