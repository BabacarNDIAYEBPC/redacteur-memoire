import { useEffect } from "react";
import { Link, useRoute } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";
import { GLOSSAIRE } from "@/data/glossaire";
import { ArrowLeft, BookOpen, MessageCircle } from "lucide-react";
import NotFound from "@/pages/not-found";

export function GlossaireTerme() {
  const [, params] = useRoute("/glossaire/:slug");
  const slug = params?.slug ?? "";
  const term = GLOSSAIRE.find((t) => t.slug === slug);

  applySEO(
    term ? `${term.term} — Définition | Glossaire du mémoire` : "Terme — Glossaire",
    term ? `${term.short} Définition complète, exemples et conseils pratiques pour réussir votre mémoire.` : "Glossaire du mémoire",
    `/glossaire/${slug}`
  );

  useEffect(() => {
    if (!term) return;
    const schema = {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: term.term,
      description: term.long,
      inDefinedTermSet: "https://www.redacteurmemoire.com/glossaire",
      url: `https://www.redacteurmemoire.com/glossaire/${term.slug}`,
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = `term-schema-${term.slug}`;
    tag.text = JSON.stringify(schema);
    document.head.appendChild(tag);
    return () => { document.getElementById(`term-schema-${term.slug}`)?.remove(); };
  }, [term]);

  if (!term) return <NotFound />;

  const related = (term.related ?? []).map((s) => GLOSSAIRE.find((t) => t.slug === s)).filter(Boolean) as typeof GLOSSAIRE;

  return (
    <Layout>
      <article className="pt-36 pb-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/glossaire" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Retour au glossaire
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">{term.category}</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">{term.term}</h1>
          <p className="text-xl text-muted-foreground mb-8 italic">{term.short}</p>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
            <p>{term.long}</p>
          </div>

          {related.length > 0 && (
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 mb-10">
              <h3 className="font-display font-bold text-primary mb-3 flex items-center gap-2"><BookOpen className="w-5 h-5 text-secondary" /> Termes liés</h3>
              <div className="flex flex-wrap gap-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/glossaire/${r.slug}`}
                    className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-sm text-primary font-medium hover:border-secondary hover:text-secondary transition-colors">
                    {r.term}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="p-6 md:p-8 rounded-2xl bg-primary text-white text-center">
            <h3 className="text-2xl font-display font-bold mb-2">Besoin d'aide concrète sur votre mémoire ?</h3>
            <p className="text-white/80 mb-5 max-w-lg mx-auto">Devis gratuit sous 24h. Tarif unique : 30€/page. Zéro plagiat garanti.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-secondary/90 transition-colors">Demander un devis gratuit</Link>
              <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25d366] text-white font-bold hover:bg-[#1ebe5b] transition-colors">
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
