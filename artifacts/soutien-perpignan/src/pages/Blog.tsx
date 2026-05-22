import { useState } from "react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import { POSTS, CATEGORIES } from "@/content/posts";
import { BRAND, PHONE_DISPLAY } from "@/lib/constants";
import { CtaBand } from "@/components/CallCTA";
import { Clock } from "lucide-react";

export default function BlogPage() {
  useSeo({
    title: `Blog — Méthodes, conseils, témoignages | ${BRAND} Perpignan`,
    description: `Le blog d'Excellence Catalane à Perpignan : préparation du bac, BTS CG, prépa HEC, contrôle de gestion, reconversion comptable. Conseils concrets par un prof local. ${PHONE_DISPLAY}.`,
    path: "/blog",
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }]),
    ],
  });

  const [filter, setFilter] = useState<string | null>(null);
  const filtered = filter ? POSTS.filter((p) => p.category === filter) : POSTS;
  const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Layout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }]} />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Blog</div>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
          Méthodes, conseils, témoignages
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Articles concrets, écrits depuis Perpignan, pour parents d'élèves, étudiants
          et adultes en reconversion. Pas de remplissage SEO — du retour d'expérience.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter(null)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === null
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-foreground hover:border-primary"
            }`}
          >
            Tout
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[16/9] bg-muted overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}${p.cover.replace(/^\//, "")}`}
                  alt={p.title}
                  width={640}
                  height={360}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3 text-xs">
                  <span className="px-2 py-0.5 bg-secondary/20 text-slate-800 rounded-full font-medium">
                    {p.category}
                  </span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {p.readingMinutes} min
                  </span>
                </div>
                <h2 className="font-serif text-lg font-semibold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                  {p.title}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                  {p.description}
                </p>
                <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                  {new Date(p.date).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Un sujet à creuser ?"
        subtitle="N'hésitez pas à m'appeler directement — souvent un appel de cinq minutes vaut mieux qu'un article complet."
      />
    </Layout>
  );
}
