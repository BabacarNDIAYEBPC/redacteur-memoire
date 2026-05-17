import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  BookOpen,
  ArrowRight,
  GraduationCap,
  FileText,
  Clock,
  Shield,
  Users,
  MessageCircle,
} from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";

export interface PillarFAQ {
  q: string;
  a: string;
}

export interface PillarSection {
  id: string;
  title: string;
  content: React.ReactNode;
  bg?: "white" | "gray";
}

export interface PillarRelated {
  heading: string;
  items: { path: string; label: string }[];
  cols?: 2 | 3 | 4 | 5;
}

export interface PillarHowToStep {
  name: string;
  text: string;
}

interface PillarTemplateProps {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow?: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix?: string;
  heroSubtitle: string;
  tocItems: { id: string; label: string }[];
  sections: PillarSection[];
  faqs: PillarFAQ[];
  related: PillarRelated[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  breadcrumbName: string;
  howToName?: string;
  howToSteps?: PillarHowToStep[];
}

export function PillarTemplate(props: PillarTemplateProps) {
  const {
    slug,
    metaTitle,
    metaDescription,
    heroEyebrow = "Guide pilier · Mis à jour 2026",
    heroTitlePrefix,
    heroTitleHighlight,
    heroTitleSuffix,
    heroSubtitle,
    tocItems,
    sections,
    faqs,
    related,
    ctaTitle = "Besoin d'aide pour votre projet ?",
    ctaSubtitle = "Notre équipe accompagne plus de 500 étudiants chaque année. Devis personnalisé sous 24 h, 30 €/page, garantie plagiat < 5 %.",
    breadcrumbName,
    howToName,
    howToSteps,
  } = props;

  const [location] = useLocation();
  applySEO(metaTitle, metaDescription, location);

  const graph: Record<string, unknown>[] = [
      {
        "@type": "Article",
        "headline": metaTitle,
        "description": metaDescription,
        "mainEntityOfPage": `https://www.redacteurmemoire.com${slug}`,
        "url": `https://www.redacteurmemoire.com${slug}`,
        "datePublished": "2026-05-17",
        "dateModified": "2026-05-17",
        "inLanguage": "fr-FR",
        "author": {
          "@type": "Person",
          "name": "Babacar Ndiaye",
          "jobTitle": "Rédacteur académique — Auteur publié",
          "alumniOf": "ESC Clermont-Ferrand",
          "url": "https://www.redacteurmemoire.com/a-propos",
        },
        "publisher": {
          "@type": "Organization",
          "name": "Rédacteur Mémoire",
          "url": "https://www.redacteurmemoire.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.redacteurmemoire.com/images/logo.png",
          },
        },
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.redacteurmemoire.com/" },
          { "@type": "ListItem", "position": 2, "name": breadcrumbName, "item": `https://www.redacteurmemoire.com${slug}` },
        ],
      },
      {
        "@type": "WebPage",
        "url": `https://www.redacteurmemoire.com${slug}`,
        "inLanguage": "fr-FR",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "h2", ".hero-subtitle"],
        },
      },
  ];

  // When howToSteps is not provided, derive from sections (with anchor URL).
  // When it IS provided, omit url (custom steps may not map 1:1 to sections).
  const usingSectionsFallback = !(howToSteps && howToSteps.length > 0);
  const effectiveSteps: PillarHowToStep[] = usingSectionsFallback
    ? sections.map((s) => ({
        name: s.title.replace(/^\d+\.\s*/, ""),
        text: s.title.replace(/^\d+\.\s*/, ""),
      }))
    : howToSteps!;

  if (effectiveSteps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "name": howToName ?? metaTitle,
      "description": metaDescription,
      "inLanguage": "fr-FR",
      "totalTime": "PT2H",
      "step": effectiveSteps.map((s, i) => {
        const step: Record<string, unknown> = {
          "@type": "HowToStep",
          "position": i + 1,
          "name": s.name,
          "text": s.text,
        };
        if (usingSectionsFallback && sections[i]?.id) {
          step.url = `https://www.redacteurmemoire.com${slug}#${sections[i].id}`;
        }
        return step;
      }),
    });
  }

  applyStructuredData({
    "@context": "https://schema.org",
    "@graph": graph,
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <BookOpen className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">{heroEyebrow}</p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              {heroTitlePrefix} <span className="text-secondary italic">{heroTitleHighlight}</span>
              {heroTitleSuffix ? ` ${heroTitleSuffix}` : ""}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">{heroSubtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-white transition-colors"
              >
                Devis gratuit sous 24 h <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/33661956495"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> Poser une question WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TOC */}
      <section className="py-10 md:py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4 text-center">Sommaire</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-primary hover:text-secondary text-sm md:text-base font-medium py-2 border-b border-gray-200 hover:border-secondary transition-colors flex items-center gap-2"
              >
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" /> {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sections */}
      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className={`py-16 md:py-20 ${s.bg === "gray" ? "bg-gray-50" : "bg-white"}`}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">{s.title}</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-4">
              {s.content}
            </div>
          </div>
        </section>
      ))}

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-8">Ressources liées</h2>
            {related.map((block, bi) => {
              const colsClass = {
                2: "grid-cols-1 md:grid-cols-2",
                3: "grid-cols-2 md:grid-cols-3",
                4: "grid-cols-2 md:grid-cols-4",
                5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
              }[block.cols ?? 4];
              return (
                <div key={bi} className="mb-10 last:mb-0">
                  <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">{block.heading}</h3>
                  <div className={`grid ${colsClass} gap-3`}>
                    {block.items.map((it) => (
                      <Link
                        key={it.path}
                        href={it.path}
                        className="flex items-center gap-2 p-4 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all"
                      >
                        <FileText className="w-4 h-4 text-secondary flex-shrink-0" />
                        <span className="text-sm font-medium text-primary">{it.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-primary/40 ml-auto flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3 text-center">Questions fréquentes</h2>
          <p className="text-center text-muted-foreground mb-10">Les questions que les étudiants nous posent le plus souvent.</p>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                <summary className="cursor-pointer p-5 font-semibold text-primary flex items-center justify-between hover:bg-gray-100 transition-colors">
                  {f.q}
                  <ArrowRight className="w-5 h-5 flex-shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="w-12 h-12 mx-auto mb-5 text-secondary" />
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">{ctaTitle}</h2>
          <p className="text-white/80 mb-8 text-lg leading-relaxed">{ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-white transition-colors"
            >
              Demander mon devis gratuit <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/33661956495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> Discuter sur WhatsApp
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Plagiat &lt; 5 %</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Réponse en 1 h</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4" /> 500+ étudiants</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
