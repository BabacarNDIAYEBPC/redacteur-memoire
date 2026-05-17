import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { CheckCircle, Shield, Clock, GraduationCap, ArrowRight, MessageCircle, MapPin, Lightbulb, BookOpen, Globe2 } from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";
import { buildAllStructuredData, buildBreadcrumbs } from "@/lib/seoStructuredData";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  resolveMatrix, buildMatrixPath, buildAlternateLangPath,
  fallbackContent, loadPreGeneratedContent, type PageContent, type ResolvedMatrix,
} from "@/lib/seoMatrix";
import NotFound from "@/pages/not-found";

interface Props {
  lang: "fr" | "en";
}

export function ServiceLocationPage({ lang }: Props) {
  const enPrefix = lang === "en" ? "/en" : "";
  // Order matters: most specific (literal segments) first
  const [matchLvlSchool, pLvlSchool] = useRoute<{ service: string; level: string; school: string }>(`${enPrefix}/services/:service/niveau/:level/ecole/:school`);
  const [matchLvlCity, pLvlCity] = useRoute<{ service: string; level: string; country: string; city: string }>(`${enPrefix}/services/:service/niveau/:level/:country/:city`);
  const [matchLvlCountry, pLvlCountry] = useRoute<{ service: string; level: string; country: string }>(`${enPrefix}/services/:service/niveau/:level/:country`);
  const [matchSchool, pSchool] = useRoute<{ service: string; school: string }>(`${enPrefix}/services/:service/ecole/:school`);
  const [matchCity, paramsCity] = useRoute<{ service: string; country: string; city: string }>(`${enPrefix}/services/:service/:country/:city`);
  const [matchCountry, paramsCountry] = useRoute<{ service: string; country: string }>(`${enPrefix}/services/:service/:country`);

  let parts: { service?: string; country?: string; city?: string; level?: string; school?: string } | null = null;
  if (matchLvlSchool) parts = { service: pLvlSchool.service, level: pLvlSchool.level, school: pLvlSchool.school };
  else if (matchLvlCity) parts = { service: pLvlCity.service, level: pLvlCity.level, country: pLvlCity.country, city: pLvlCity.city };
  else if (matchLvlCountry) parts = { service: pLvlCountry.service, level: pLvlCountry.level, country: pLvlCountry.country };
  else if (matchSchool) parts = { service: pSchool.service, school: pSchool.school };
  else if (matchCity) parts = { service: paramsCity.service, country: paramsCity.country, city: paramsCity.city };
  else if (matchCountry) parts = { service: paramsCountry.service, country: paramsCountry.country };

  const resolved = parts && parts.service
    ? resolveMatrix({ lang, service: parts.service, country: parts.country, city: parts.city, level: parts.level, school: parts.school })
    : null;

  const [content, setContent] = useState<PageContent | null>(null);
  useEffect(() => {
    if (!resolved) return;
    let cancelled = false;
    setContent(null);
    loadPreGeneratedContent({
      lang: resolved.lang,
      service: resolved.service.slug,
      country: resolved.country?.slug,
      city: resolved.city?.slug,
      level: resolved.level?.slug,
      school: resolved.school?.slug,
    }).then((c) => {
      if (!cancelled) setContent(c ?? fallbackContent(resolved));
    });
    return () => { cancelled = true; };
  }, [resolved?.service.slug, resolved?.country?.slug, resolved?.city?.slug, resolved?.level?.slug, resolved?.school?.slug, resolved?.lang]);

  if (!resolved || !content) {
    if (!resolved) return <NotFound />;
    return <Layout><div className="min-h-[60vh]" /></Layout>;
  }
  return <Rendered r={resolved} c={content} />;
}

function Rendered({ r, c }: { r: ResolvedMatrix; c: PageContent }) {
  const { lang, service, country, city, level, school } = r;
  const canonicalPath = buildMatrixPath({ lang, service: service.slug, country: country?.slug, city: city?.slug, level: level?.slug, school: school?.slug });
  const altPath = buildAlternateLangPath({ lang, service: service.slug, country: country?.slug, city: city?.slug });
  const tr = (frText: string, enText: string) => (lang === "fr" ? frText : enText);

  applySEO(c.metaTitle, c.metaDescription, canonicalPath, {
    lang,
    alternate: altPath ? { lang: lang === "fr" ? "en" : "fr", path: altPath } : null,
  });

  applyStructuredData(buildAllStructuredData(r, c, canonicalPath));
  const crumbs = buildBreadcrumbs(r);

  const waUrl = buildWhatsAppUrl({
    lang,
    serviceLabel: service.noun,
    countryName: country?.name ?? school?.shortLabel,
    cityName: city?.name ?? (school ? school.city : undefined),
  });

  const contactPath = lang === "en" ? "/contact" : "/contact";
  const locLabel = school
    ? `${school.shortLabel} — ${school.city}`
    : city ? `${city.name}, ${country!.name}` : country!.name;
  const prepLoc = school ? `pour ${school.shortLabel}` : (country!.prep);
  const pricePerPage = country?.pricePerPage ?? "30 €";
  const flag = country?.flag ?? "🎓";
  const universities = country?.universities ?? [];

  return (
    <Layout>
      <Breadcrumbs crumbs={crumbs} />
      {/* HERO */}
      <section className="pt-12 md:pt-16 pb-12 md:pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <BookOpen className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-5xl md:text-7xl mb-4">
            {flag}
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
            {service.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="mt-6 md:mt-8 flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              href={contactPath}
              className="px-6 md:px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-base md:text-lg text-center hover:bg-white hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {tr("Demander un devis gratuit", "Request a free quote")}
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

      {/* LOCAL CONTEXT GRID */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            <MapPin className="inline-block mr-2 text-secondary" size={32} />
            {tr(`Notre accompagnement ${prepLoc}`, `Our support ${prepLoc}`)}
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
            {tr("Notre méthodologie", "Our methodology")}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {tr(
              `Une méthodologie éprouvée, étape par étape, pour ${service.verb} avec rigueur académique.`,
              `A proven, step-by-step methodology to ${service.verb} with academic rigor.`
            )}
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
            {tr("Conseils d'experts", "Expert tips")}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {tr(
              "Les écueils à éviter et les bons réflexes pour réussir votre projet.",
              "Pitfalls to avoid and best practices to succeed in your project."
            )}
          </p>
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

      {/* UNIVERSITIES */}
      {universities.length > 0 && (
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              {tr(`Universités et écoles ciblées ${prepLoc}`, `Universities and schools ${prepLoc}`)}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {universities.map((uni, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                  className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 text-center"
                >
                  <GraduationCap className="mx-auto text-secondary mb-1" size={18} />
                  <p className="text-xs font-medium text-primary">{uni}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY US */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center">
            {tr(`Pourquoi nous choisir ${prepLoc} ?`, `Why choose us ${prepLoc}?`)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{tr("Expertise locale", "Local expertise")}</h3>
              <p className="text-white/70 text-sm">
                {tr(
                  `Nos rédacteurs maîtrisent les normes académiques ${prepLoc}.`,
                  `Our writers master the academic norms ${prepLoc}.`
                )}
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{tr("Disponibilité 7j/7", "Available 7/7")}</h3>
              <p className="text-white/70 text-sm">
                {tr(
                  "Communication fluide par WhatsApp, email ou téléphone. Réponse sous 24h.",
                  "Smooth communication via WhatsApp, email, or phone. Response within 24h."
                )}
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{tr("0 % de plagiat", "0% plagiarism")}</h3>
              <p className="text-white/70 text-sm">
                {tr(
                  `Document original, vérifié par logiciel professionnel. Tarif ${pricePerPage}/page.`,
                  `Original document, verified by professional software. Rate ${pricePerPage}/page.`
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            {tr("Questions fréquentes", "Frequently asked questions")}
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
            {tr(`Prêt à ${service.verb} ?`, `Ready to ${service.verb}?`)}
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-10">
            {tr(
              `Demandez votre devis gratuit. Réponse sous 24 h. Tarif ${pricePerPage}/page.`,
              `Request your free quote. Response within 24 h. Rate ${pricePerPage}/page.`
            )}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href={contactPath}
              className="inline-flex px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1 items-center justify-center gap-2"
            >
              {tr("Obtenir un devis gratuit", "Get a free quote")}
              <ArrowRight size={20} />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
          {altPath && (
            <Link href={altPath} className="inline-flex mt-8 text-white/60 hover:text-white text-sm items-center gap-2">
              <Globe2 size={16} />
              {lang === "fr" ? "Switch to English" : "Voir en français"}
            </Link>
          )}
        </div>
      </section>
      <RelatedLinks resolved={r} />
    </Layout>
  );
}
