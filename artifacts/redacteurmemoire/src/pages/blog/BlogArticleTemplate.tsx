import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, User, ArrowLeft, Clock, Tag } from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";

interface BlogArticleProps {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  dateISO: string;
  author: string;
  category: string;
  readTime: string;
  keywords: string[];
  imageUrl: string;
  imageAlt: string;
  children: React.ReactNode;
}

export function BlogArticleTemplate({
  slug,
  title,
  metaTitle,
  metaDescription,
  date,
  dateISO,
  author,
  category,
  readTime,
  keywords,
  imageUrl,
  imageAlt,
  children,
}: BlogArticleProps) {
  applySEO(metaTitle, metaDescription, `/blog/${slug}`);

  applyStructuredData({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": metaDescription,
    "image": imageUrl,
    "datePublished": dateISO,
    "dateModified": dateISO,
    "author": {
      "@type": "Person",
      "name": author,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Rédacteur Mémoire",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.redacteurmemoire.com/images/logo.png",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.redacteurmemoire.com/blog/${slug}`,
    },
    "keywords": keywords.join(", "),
  });

  return (
    <Layout>
      <article>
        <section className="pt-24 md:pt-32 pb-8 md:pb-12 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6 text-sm">
              <ArrowLeft size={16} /> Retour au blog
            </Link>
            <div className="inline-block bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full mb-4">
              {category}
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight"
            >
              {title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-white/70">
              <span className="flex items-center gap-2"><Calendar size={16} /> {date}</span>
              <span className="flex items-center gap-2"><User size={16} /> {author}</span>
              <span className="flex items-center gap-2"><Clock size={16} /> {readTime}</span>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 md:-mt-8 relative z-10 mb-8">
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-2xl shadow-xl"
          />
        </div>

        <section className="pb-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-primary prose-headings:font-display prose-a:text-secondary prose-strong:text-primary">
              {children}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                <Tag size={16} /> <span className="font-semibold text-primary">Mots-clés :</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {keywords.map((kw) => (
                  <span key={kw} className="px-3 py-1 rounded-full bg-primary/5 text-primary text-sm border border-primary/10">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-primary text-white text-center">
              <h3 className="text-2xl font-display font-bold mb-3">Besoin d'aide pour votre mémoire ?</h3>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Nos rédacteurs experts vous accompagnent de A à Z. Devis gratuit sous 24h, zéro plagiat garanti.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-secondary/90 transition-colors"
              >
                Demander un devis gratuit
              </Link>
            </div>
          </div>
        </section>
      </article>
    </Layout>
  );
}
