import { Layout } from "@/components/layout/Layout";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  ChevronRight,
  ListChecks,
  Clock,
  CalendarDays,
  CheckCircle2,
  HelpCircle,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { applySEO, applyStructuredData, SITE } from "@/lib/seo";

export interface GuideSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

export interface GuideExpertTemplateProps {
  title: string;
  metaDescription: string;
  /** Breadcrumb parent label, e.g. "VAE" */
  category: string;
  /** Breadcrumb parent path, e.g. "/vae" */
  categoryHref: string;
  h1: string;
  /** Short, factual lead paragraph (no sales pitch). */
  lead: string;
  /** Human-readable last-updated label, e.g. "Mai 2026". */
  updated?: string;
  /** Reading-time label, e.g. "9 min". */
  readingTime?: string;
  sections: GuideSection[];
  keyTakeaways: string[];
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string }[];
}

export function GuideExpertTemplate({
  title,
  metaDescription,
  category,
  categoryHref,
  h1,
  lead,
  updated,
  readingTime,
  sections,
  keyTakeaways,
  faqs,
  related,
}: GuideExpertTemplateProps) {
  const [location] = useLocation();
  applySEO(title, metaDescription, location);

  const canonical = `${SITE.url}${location}`;
  applyStructuredData([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE.url },
        { "@type": "ListItem", position: 2, name: category, item: `${SITE.url}${categoryHref}` },
        { "@type": "ListItem", position: 3, name: h1, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: h1,
      description: metaDescription,
      inLanguage: "fr-FR",
      mainEntityOfPage: canonical,
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
        logo: { "@type": "ImageObject", url: `${SITE.url}/opengraph.jpg` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ]);

  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  useEffect(() => {
    const ids = [...sections.map((s) => s.id), "faq", "points-cles"];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  const toc = [
    ...sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "points-cles", title: "Points clés à retenir" },
    { id: "faq", title: "Questions fréquentes" },
  ];

  return (
    <Layout>
      {/* En-tête éditorial sobre */}
      <header className="pt-24 md:pt-28 pb-10 border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="flex items-center flex-wrap gap-1.5 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <ChevronRight size={14} className="opacity-60" />
            <Link href={categoryHref} className="hover:text-primary transition-colors">{category}</Link>
            <ChevronRight size={14} className="opacity-60" />
            <span className="text-primary font-medium">{h1}</span>
          </nav>

          <p className="text-secondary font-semibold uppercase tracking-wider text-xs mb-3">{category}</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary leading-tight max-w-4xl">
            {h1}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-3xl">{lead}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {updated && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} className="text-secondary" /> Mis à jour&nbsp;: {updated}
              </span>
            )}
            {readingTime && (
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-secondary" /> {readingTime} de lecture
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Corps : sommaire collant + contenu */}
      <div className="bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12">
          {/* Sommaire */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="flex items-center gap-2 text-sm font-bold text-primary mb-4">
                <ListChecks size={16} className="text-secondary" /> Sommaire
              </p>
              <nav className="space-y-1 border-l border-gray-200">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block pl-4 -ml-px border-l-2 py-1.5 text-sm leading-snug transition-colors ${
                      activeId === item.id
                        ? "border-secondary text-primary font-semibold"
                        : "border-transparent text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Contenu principal */}
          <article className="min-w-0">
            <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-primary prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-0 prose-h3:text-xl prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-strong:text-primary prose-a:text-secondary prose-a:font-medium prose-a:no-underline hover:prose-a:underline">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 mb-12">
                  <h2>{section.title}</h2>
                  {section.body}
                </section>
              ))}
            </div>

            {/* Points clés */}
            <section id="points-cles" className="scroll-mt-28 my-12">
              <div className="rounded-2xl border border-secondary/30 bg-secondary/5 p-6 md:p-8">
                <h2 className="flex items-center gap-2 text-xl md:text-2xl font-display font-bold text-primary mb-5">
                  <CheckCircle2 className="text-secondary" size={22} /> Points clés à retenir
                </h2>
                <ul className="space-y-3">
                  {keyTakeaways.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="text-secondary flex-shrink-0 mt-1" size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-28 my-12">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">Questions fréquentes</h2>
              <div className="divide-y divide-gray-200 border-t border-gray-200">
                {faqs.map((faq, i) => (
                  <details key={i} className="group py-4">
                    <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                      <span className="flex items-start gap-3 font-semibold text-primary">
                        <HelpCircle size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                        {faq.question}
                      </span>
                      <ChevronRight size={18} className="flex-shrink-0 mt-1 text-muted-foreground transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 ml-8 text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Aide discrète (non intrusive) */}
            <aside className="my-12 rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
              <p className="text-primary font-semibold mb-1">Besoin d'un coup de main sur la rédaction&nbsp;?</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Nos rédacteurs accompagnent votre travail page par page (à partir de 30&nbsp;€/page), sans modèle préfabriqué.
                Vous restez maître du fond&nbsp;; nous structurons, rédigeons et corrigeons.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary border border-gray-300 rounded-lg px-4 py-2 hover:border-secondary hover:text-secondary transition-colors"
                >
                  Demander un devis gratuit <ArrowUpRight size={16} />
                </Link>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary border border-gray-300 rounded-lg px-4 py-2 hover:border-secondary hover:text-secondary transition-colors"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </aside>

            {/* Maillage interne — pages liées */}
            {related.length > 0 && (
              <section className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-lg font-display font-bold text-primary mb-4">À lire également</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {related.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 hover:border-secondary transition-colors"
                    >
                      <span className="text-sm font-medium text-primary leading-snug">{r.label}</span>
                      <ArrowUpRight size={16} className="flex-shrink-0 text-muted-foreground group-hover:text-secondary transition-colors" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>
    </Layout>
  );
}
