import { useEffect, useState, type ReactNode } from "react";
import { useRoute, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Clock, ChevronRight, MessageCircle } from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";
import NotFound from "@/pages/not-found";
import { BLOG_TOPICS } from "@/data/blogTopics";

type Section = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
};
type FAQ = { q: string; a: string };

type BlogData = {
  slug: string;
  title: string;
  category: string;
  keywords: string[];
  imageUrl: string;
  imageAlt: string;
  publishDate: string;
  publishDateISO: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  readTime: string;
  intro: string;
  sections: Section[];
  conclusion: string;
  faqs: FAQ[];
};

const AUTHOR = "Rédacteur Mémoire";
const WHATSAPP = "33661956495";

// Rend le markdown inline : liens [texte](url) (internes via <Link>, externes via <a>)
// et gras **texte**. Le reste est du texte brut. Sert au maillage interne SEO.
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) nodes.push(text.slice(lastIndex, m.index));
    if (m[1] !== undefined && m[2] !== undefined) {
      const label = m[1];
      const url = m[2];
      const linkClass =
        "text-primary font-semibold underline underline-offset-2 decoration-secondary hover:text-secondary transition-colors";
      // Lien interne : chemin absolu unique (pas de "//" protocol-relative)
      if (url.startsWith("/") && !url.startsWith("//")) {
        nodes.push(
          <Link key={key++} href={url} className={linkClass}>
            {label}
          </Link>,
        );
      } else if (/^(https?:|mailto:|tel:)/i.test(url)) {
        // Lien externe : protocoles sûrs uniquement (bloque javascript:, data:, etc.)
        nodes.push(
          <a key={key++} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
          </a>,
        );
      } else {
        // URL non autorisée → on n'émet que le texte du libellé, sans lien.
        nodes.push(label);
      }
    } else if (m[3] !== undefined) {
      nodes.push(<strong key={key++}>{m[3]}</strong>);
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function BlogArticleDynamic() {
  const [, params] = useRoute<{ slug: string }>("/blog/:slug");
  const slug = params?.slug;
  const [data, setData] = useState<BlogData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setData(null);
    setError(false);
    const url = `${import.meta.env.BASE_URL}blog/${slug}.json`;
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((j) => setData(j))
      .catch(() => setError(true));
  }, [slug]);

  // SEO must be applied unconditionally each render (applySEO/applyStructuredData
  // are themselves hooks, so they can't be called inside another useEffect).
  const topic = slug ? BLOG_TOPICS.find((t) => t.slug === slug) : undefined;
  const seoTitle = data?.metaTitle ?? topic?.title ?? "Blog — Rédacteur Mémoire";
  const seoDesc =
    data?.metaDescription ??
    "Conseils et guides experts pour réussir votre mémoire, thèse, TFE ou VAE.";
  const seoPath = `/blog/${slug ?? ""}`;
  applySEO(seoTitle, seoDesc, seoPath);
  applyStructuredData(
    data
      ? [{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: data.title,
          description: data.metaDescription,
          image: data.imageUrl,
          datePublished: data.publishDateISO,
          dateModified: data.publishDateISO,
          author: { "@type": "Organization", name: AUTHOR },
          publisher: {
            "@type": "Organization",
            name: AUTHOR,
            logo: {
              "@type": "ImageObject",
              url: "https://www.redacteurmemoire.com/images/logo.png",
            },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://www.redacteurmemoire.com/blog/${data.slug}`,
          },
          keywords: data.keywords.join(", "),
        }]
      : [],
  );

  if (error) return <NotFound />;
  if (!data) {
    return (
      <Layout>
        <div className="pt-32 pb-16 text-center text-gray-500">Chargement…</div>
      </Layout>
    );
  }

  // Related articles : 3 sujets aléatoires de la même catégorie
  const related = BLOG_TOPICS
    .filter((t) => t.slug !== data.slug && t.category === data.category)
    .slice(0, 3);

  return (
    <Layout>
      <article>
        <section className="pt-24 md:pt-32 pb-8 md:pb-12 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6 text-sm">
              <ArrowLeft size={16} /> Retour au blog
            </Link>
            <div className="inline-block bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full mb-4">
              {data.category}
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="!text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight"
            >
              {data.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-white/70">
              <span className="flex items-center gap-2"><Calendar size={16} /> {data.publishDate}</span>
              <span className="flex items-center gap-2"><User size={16} /> {AUTHOR}</span>
              <span className="flex items-center gap-2"><Clock size={16} /> {data.readTime}</span>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 md:-mt-8 relative z-10 mb-8">
          <img
            src={data.imageUrl}
            alt={data.imageAlt}
            className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-2xl shadow-xl"
          />
        </div>

        <section className="pb-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-headings:font-display prose-headings:text-primary prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-strong:text-primary prose-ul:my-4 prose-li:my-1 prose-li:text-gray-700">
            <p className="lead text-xl text-gray-800 font-medium leading-relaxed">{renderInline(data.intro)}</p>

            {data.sections.map((s, i) => (
              <section key={i}>
                <h2>{s.h2}</h2>
                {s.paragraphs?.map((p, j) => (
                  <p key={j}>{renderInline(p)}</p>
                ))}
                {s.bullets && s.bullets.length > 0 && (
                  <ul>
                    {s.bullets.map((b, j) => <li key={j}>{renderInline(b)}</li>)}
                  </ul>
                )}
              </section>
            ))}

            <h2>Conclusion</h2>
            <p>{renderInline(data.conclusion)}</p>

            {/* CTA WhatsApp */}
            <div className="not-prose my-10 bg-gradient-to-r from-primary to-primary/80 text-white p-8 rounded-3xl shadow-xl text-center">
              <h3 className="!text-white font-display text-2xl md:text-3xl font-bold mb-3">Besoin d'aide pour votre mémoire ?</h3>
              <p className="text-white/90 mb-6 max-w-xl mx-auto">Confiez votre projet à Rédacteur Mémoire — tarif unique de 30 € la page, livraison rapide, confidentialité totale.</p>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Bonjour, j'ai lu votre article et j'aimerais un devis pour mon mémoire.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary text-primary font-bold py-3 px-8 rounded-full hover:bg-secondary/90 transition-colors"
              >
                <MessageCircle size={20} /> Demander un devis WhatsApp
              </a>
            </div>

            {data.faqs && data.faqs.length > 0 && (
              <>
                <h2>Questions fréquentes</h2>
                {data.faqs.map((f, i) => (
                  <div key={i} className="not-prose mb-4 bg-gray-50 p-5 rounded-xl">
                    <h3 className="font-display font-bold text-primary text-lg mb-2">{f.q}</h3>
                    <p className="text-gray-700 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="bg-gray-50 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl font-bold text-primary mb-8 text-center">Articles liés</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`}>
                    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer h-full flex flex-col">
                      <img src={r.imageUrl} alt={r.imageAlt} className="w-full h-40 object-cover" />
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="text-xs uppercase tracking-wider text-secondary font-bold mb-2">{r.category}</div>
                        <h3 className="font-display font-bold text-primary text-lg mb-3 line-clamp-2">{r.title}</h3>
                        <div className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-primary">Lire <ChevronRight size={16} /></div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </Layout>
  );
}
