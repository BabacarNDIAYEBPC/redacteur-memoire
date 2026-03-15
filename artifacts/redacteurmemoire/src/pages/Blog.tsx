import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, User, ArrowRight } from "lucide-react";
import { applySEO } from "@/lib/seo";

// Placeholder blog articles
const articles = [
  {
    id: 1,
    title: "Comment structurer parfaitement son mémoire de Master ?",
    excerpt: "La structure est l'épine dorsale de votre travail. Découvrez les éléments indispensables d'un plan académique réussi.",
    date: "12 Oct 2023",
    author: "Équipe RM",
    category: "Méthodologie",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80" // study books desk
  },
  {
    id: 2,
    title: "Les normes APA expliquées simplement",
    excerpt: "Citer ses sources est fondamental. Voici un guide pratique pour maîtriser les normes APA sans s'arracher les cheveux.",
    date: "28 Sep 2023",
    author: "Expert Rédaction",
    category: "Règles Académiques",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80" // coding typing typing
  },
  {
    id: 3,
    title: "Comment réussir sa soutenance de thèse ?",
    excerpt: "La présentation orale est l'aboutissement de vos années de recherche. Conseils pour gérer son stress et convaincre le jury.",
    date: "05 Sep 2023",
    author: "Dr. Lemoine",
    category: "Soutenance",
    imageUrl: "https://images.unsplash.com/photo-1475721025504-3f5e02c4812a?w=800&q=80" // lecture hall presentation
  },
  {
    id: 4,
    title: "Éviter le plagiat : les bons réflexes",
    excerpt: "Le plagiat, même involontaire, peut vous coûter votre diplôme. Apprenez à l'éviter grâce à la paraphrase.",
    date: "15 Aou 2023",
    author: "Équipe RM",
    category: "Conseils",
    imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80" // book reading close up
  }
];

export function Blog() {
  applySEO("Blog - Conseils Rédaction Mémoire et Thèse | Rédacteur Mémoire", "Retrouvez tous nos conseils, astuces et méthodologies pour réussir la rédaction de votre mémoire, thèse ou rapport de stage.", "/blog");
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
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col"
              >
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
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-2"><Calendar size={16} /> {article.date}</span>
                    <span className="flex items-center gap-2"><User size={16} /> {article.author}</span>
                  </div>
                  
                  <h2 className="text-2xl font-bold font-display text-primary mb-4 group-hover:text-secondary transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <Link href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors uppercase tracking-wider text-sm">
                      Lire l'article <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all duration-300">
              Charger plus d'articles
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
