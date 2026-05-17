import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";
import { GLOSSAIRE, GLOSSAIRE_CATEGORIES } from "@/data/glossaire";
import { Search, BookOpen } from "lucide-react";

export function Glossaire() {
  applySEO(
    "Glossaire du mémoire — Méthodologie, normes, soutenance | Rédacteur Mémoire",
    "Définitions claires des termes clés du mémoire : problématique, hypothèse, revue de littérature, normes APA, plagiat, soutenance. Le glossaire de référence pour les étudiants.",
    "/glossaire"
  );
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");

  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "Glossaire du mémoire",
      hasDefinedTerm: GLOSSAIRE.map((t) => ({
        "@type": "DefinedTerm",
        name: t.term,
        description: t.short,
        url: `https://www.redacteurmemoire.com/glossaire/${t.slug}`,
      })),
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = "glossaire-schema";
    tag.text = JSON.stringify(schema);
    document.head.appendChild(tag);
    return () => { document.getElementById("glossaire-schema")?.remove(); };
  }, []);

  const filtered = useMemo(() => {
    return GLOSSAIRE.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (q.trim() && !`${t.term} ${t.short}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, cat]);

  return (
    <Layout>
      <section className="pt-32 pb-12 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-widest mb-4">
            <BookOpen className="w-4 h-4" /> Glossaire académique
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Le vocabulaire essentiel du mémoire</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Plus de {GLOSSAIRE.length} définitions claires : méthodologie, normes de citation, soutenance, anti-plagiat. La référence pour les étudiants francophones.
          </p>
          <div className="relative mt-8 max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un terme..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-primary placeholder-gray-400 outline-none focus:ring-4 focus:ring-secondary/30"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            <button
              onClick={() => setCat("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat === "all" ? "bg-primary text-white" : "bg-white text-primary border border-gray-200 hover:border-secondary"}`}
            >Tous</button>
            {GLOSSAIRE_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat === c ? "bg-primary text-white" : "bg-white text-primary border border-gray-200 hover:border-secondary"}`}
              >{c}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((t) => (
              <Link key={t.slug} href={`/glossaire/${t.slug}`}
                className="group block p-5 bg-white rounded-xl border border-gray-100 hover:border-secondary hover:shadow-lg transition-all">
                <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">{t.category}</p>
                <h2 className="font-display font-bold text-lg text-primary mb-2 group-hover:text-secondary transition-colors">{t.term}</h2>
                <p className="text-sm text-muted-foreground line-clamp-2">{t.short}</p>
              </Link>
            ))}
            {filtered.length === 0 && (
              <p className="md:col-span-3 text-center text-muted-foreground py-12">Aucun terme ne correspond à votre recherche.</p>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
