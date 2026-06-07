import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import { applySEO } from "@/lib/seo";
import { BLOG_TOPICS, BLOG_CATEGORIES } from "@/data/blogTopics";

const AUTHOR = "Rédacteur Mémoire";

// 4 articles manuels (legacy) + 50 articles programmatiques
type ListItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  imageUrl: string;
};

const MANUAL: ListItem[] = [
  {
    slug: "comment-structurer-memoire-master",
    title: "Comment structurer parfaitement son mémoire de Master ?",
    excerpt: "La structure est l'épine dorsale de votre travail. Découvrez les éléments indispensables d'un plan académique réussi : introduction, cadre théorique, méthodologie, résultats et conclusion.",
    date: "12 octobre 2025",
    author: AUTHOR,
    category: "Méthodologie",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
  },
  {
    slug: "normes-apa-guide-complet",
    title: "Les normes APA expliquées simplement : guide complet",
    excerpt: "Citer ses sources est fondamental. Voici un guide pratique pour maîtriser les normes APA 7e édition : citations dans le texte, bibliographie, DOI, livres et articles.",
    date: "28 septembre 2025",
    author: AUTHOR,
    category: "Règles Académiques",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
  },
  {
    slug: "comment-reussir-soutenance-these",
    title: "Comment réussir sa soutenance de thèse ? Guide complet",
    excerpt: "La présentation orale est l'aboutissement de vos années de recherche. Conseils pour préparer votre PowerPoint, gérer le stress, répondre au jury et maîtriser le timing.",
    date: "5 septembre 2025",
    author: AUTHOR,
    category: "Soutenance",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
  },
  {
    slug: "eviter-plagiat-memoire",
    title: "Éviter le plagiat dans son mémoire : les bons réflexes",
    excerpt: "Le plagiat, même involontaire, peut vous coûter votre diplôme. Apprenez les 7 réflexes anti-plagiat : paraphrase, citation, logiciels de vérification et seuils de tolérance.",
    date: "15 août 2025",
    author: AUTHOR,
    category: "Anti-plagiat",
    imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80",
  },
  {
    slug: "comment-faire-un-memoire",
    title: "Comment faire un mémoire : le guide complet étape par étape en 2026",
    excerpt: "Comment faire un mémoire de Master ou licence ? Du choix du sujet à la soutenance, découvrez la méthodologie complète : plan, problématique, rédaction, mise en page. Guide 2026.",
    date: "7 juin 2026",
    author: AUTHOR,
    category: "Méthodologie",
    imageUrl: "https://www.redacteurmemoire.com/blog/images/comment-faire-un-memoire-cover.png",
  },
];

const PROG: ListItem[] = BLOG_TOPICS.map((t) => ({
  slug: t.slug,
  title: t.title,
  excerpt: `${t.title} — méthodologie complète, exemples concrets, conseils d'experts. Lisez le guide.`,
  date: t.publishDate,
  author: AUTHOR,
  category: t.category,
  imageUrl: t.imageUrl,
}));

const ALL_ARTICLES: ListItem[] = [...MANUAL, ...PROG];

const CATEGORIES = ["Tous", ...Array.from(new Set([...MANUAL.map((a) => a.category), ...BLOG_CATEGORIES])).sort()];

export function Blog() {
  applySEO(
    "Blog - Conseils Rédaction Mémoire et Thèse | Rédacteur Mémoire",
    "Plus de 50 guides experts pour réussir votre mémoire, thèse, TFE, VAE ou rapport de stage. Méthodologie, normes APA, soutenance, anti-plagiat et bien plus.",
    "/blog",
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return ALL_ARTICLES.filter((a) => {
      const matchesCategory = category === "Tous" || a.category === category;
      const matchesQuery = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="!text-white text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Le <span className="text-secondary italic">Blog</span> Académique
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            {ALL_ARTICLES.length} guides experts pour réussir votre mémoire, thèse, TFE, VAE ou rapport de stage.
          </motion.p>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un article…"
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                    category === c
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">{filtered.length} article{filtered.length > 1 ? "s" : ""}</div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-500 py-12">Aucun article ne correspond à votre recherche.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article, index) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.04, 0.4) }}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow border border-gray-100 group flex flex-col"
                >
                  <Link href={`/blog/${article.slug}`} className="block">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-1.5 px-3 rounded-full shadow-md">
                        {article.category}
                      </div>
                    </div>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> {article.date}</span>
                      <span className="flex items-center gap-1.5"><User size={14} /> {article.author}</span>
                    </div>

                    <Link href={`/blog/${article.slug}`}>
                      <h2 className="text-lg md:text-xl font-bold font-display text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2 cursor-pointer leading-snug">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-muted-foreground mb-5 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="mt-auto pt-3 border-t border-gray-100">
                      <Link href={`/blog/${article.slug}`} className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors uppercase tracking-wider text-xs">
                        Lire l'article <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
