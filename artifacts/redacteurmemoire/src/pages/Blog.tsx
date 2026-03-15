import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, User, ArrowRight } from "lucide-react";
import { applySEO } from "@/lib/seo";

const articles = [
  {
    slug: "comment-structurer-memoire-master",
    title: "Comment structurer parfaitement son mémoire de Master ?",
    excerpt: "La structure est l'épine dorsale de votre travail. Découvrez les éléments indispensables d'un plan académique réussi : introduction, cadre théorique, méthodologie, résultats et conclusion.",
    date: "12 Oct 2025",
    author: "Babacar NDIAYE",
    category: "Méthodologie",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80"
  },
  {
    slug: "normes-apa-guide-complet",
    title: "Les normes APA expliquées simplement : guide complet",
    excerpt: "Citer ses sources est fondamental. Voici un guide pratique pour maîtriser les normes APA 7e édition : citations dans le texte, bibliographie, DOI, livres et articles.",
    date: "28 Sep 2025",
    author: "Babacar NDIAYE",
    category: "Règles Académiques",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80"
  },
  {
    slug: "comment-reussir-soutenance-these",
    title: "Comment réussir sa soutenance de thèse ? Guide complet",
    excerpt: "La présentation orale est l'aboutissement de vos années de recherche. Conseils pour préparer votre PowerPoint, gérer le stress, répondre au jury et maîtriser le timing.",
    date: "5 Sep 2025",
    author: "Babacar NDIAYE",
    category: "Soutenance",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80"
  },
  {
    slug: "eviter-plagiat-memoire",
    title: "Éviter le plagiat dans son mémoire : les bons réflexes",
    excerpt: "Le plagiat, même involontaire, peut vous coûter votre diplôme. Apprenez les 7 réflexes anti-plagiat : paraphrase, citation, logiciels de vérification et seuils de tolérance.",
    date: "15 Août 2025",
    author: "Babacar NDIAYE",
    category: "Conseils",
    imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80"
  }
];

export function Blog() {
  applySEO("Blog - Conseils Rédaction Mémoire et Thèse | Rédacteur Mémoire", "Retrouvez tous nos conseils, astuces et méthodologies pour réussir la rédaction de votre mémoire, thèse ou rapport de stage. Normes APA, structuration, soutenance, anti-plagiat.", "/blog");
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Le <span className="text-secondary italic">Blog</span> Académique
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Conseils, méthodologie et astuces pour réussir vos travaux universitaires.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {articles.map((article, index) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col"
              >
                <Link href={`/blog/${article.slug}`} className="block">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full shadow-md">
                      {article.category}
                    </div>
                  </div>
                </Link>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-2"><Calendar size={16} /> {article.date}</span>
                    <span className="flex items-center gap-2"><User size={16} /> {article.author}</span>
                  </div>
                  
                  <Link href={`/blog/${article.slug}`}>
                    <h2 className="text-2xl font-bold font-display text-primary mb-4 group-hover:text-secondary transition-colors line-clamp-2 cursor-pointer">
                      {article.title}
                    </h2>
                  </Link>
                  
                  <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <Link href={`/blog/${article.slug}`} className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors uppercase tracking-wider text-sm">
                      Lire l'article <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
