import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { applySEO, applyStructuredData } from "@/lib/seo";
import { Play, Users, Youtube, ExternalLink, Search } from "lucide-react";
import { motion } from "framer-motion";

type Video = {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  publishedISO: string;
  views: number;
  isShort: boolean;
};

type Payload = {
  channelId: string;
  channelUrl: string;
  channelName: string;
  subscribers: number;
  fetchedAtISO: string;
  videos: Video[];
};

function formatViews(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k vues`;
  return `${n} vues`;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export default function Videos() {
  const [data, setData] = useState<Payload | null>(null);
  const [selected, setSelected] = useState<Video | null>(null);
  const [filter, setFilter] = useState<"all" | "long" | "short">("all");
  const [query, setQuery] = useState("");

  applySEO(
    "Vidéos YouTube — Méthodologie mémoire & thèse | Rédacteur Mémoire",
    "Découvrez nos vidéos YouTube sur la méthodologie de recherche, la revue de littérature, la problématique, le cadre théorique et la rédaction académique. Plus de 16 000 abonnés.",
    "/videos",
  );

  applyStructuredData(
    data
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Vidéos Rédacteur Mémoire",
            itemListElement: data.videos.slice(0, 20).map((v, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: v.url,
              name: v.title,
            })),
          },
        ]
      : [],
  );

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}youtube-videos.json`)
      .then((r) => r.json())
      .then((j: Payload) => {
        setData(j);
        const firstLong = j.videos.find((v) => !v.isShort);
        setSelected(firstLong ?? j.videos[0] ?? null);
      })
      .catch(() => setData({ channelId: "", channelUrl: "https://www.youtube.com/@redacteurmemoire", channelName: "Rédacteur Mémoire", subscribers: 16000, fetchedAtISO: "", videos: [] }));
  }, []);

  const videos = data?.videos ?? [];
  const filtered = videos.filter((v) => {
    if (filter === "long" && v.isShort) return false;
    if (filter === "short" && !v.isShort) return false;
    if (query && !v.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative bg-primary text-white pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[#0a2540] opacity-95" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
                <Youtube size={18} />
                Chaîne YouTube officielle
              </div>
              <h1 className="!text-white text-4xl md:text-5xl font-bold leading-tight mb-5">
                Apprenez la méthodologie en vidéo
              </h1>
              <p className="text-lg text-white/85 mb-6 max-w-xl">
                Plus de <strong className="text-secondary">16 000 abonnés</strong> nous font confiance.
                Toutes nos vidéos pour comprendre la méthodologie de recherche, structurer votre mémoire,
                réussir votre revue de littérature et préparer votre soutenance.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/@redacteurmemoire?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-full transition-colors shadow-lg"
                >
                  <Youtube size={20} />
                  S'abonner à la chaîne
                </a>
                <a
                  href="#liste"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-full transition-colors border border-white/20"
                >
                  Voir toutes les vidéos
                </a>
              </div>
              <div className="flex flex-wrap gap-6 mt-8 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-secondary" />
                  <span><strong className="text-white">16 000+</strong> abonnés</span>
                </div>
                <div className="flex items-center gap-2">
                  <Play size={18} className="text-secondary" />
                  <span>Nouvelles vidéos chaque mois</span>
                </div>
              </div>
            </div>

            {/* Featured video */}
            {selected && (
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 bg-black">
                <div className={selected.isShort ? "aspect-[9/16] max-h-[500px] mx-auto" : "aspect-video"}>
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${selected.id}?rel=0`}
                    title={selected.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="bg-white text-foreground p-4">
                  <p className="font-semibold text-sm md:text-base line-clamp-2">{selected.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(selected.publishedISO)} · {formatViews(selected.views)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section id="liste" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-primary">Toutes nos vidéos</h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une vidéo…"
                  className="pl-9 pr-4 py-2 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary w-64"
                />
              </div>
              <div className="inline-flex bg-white rounded-full border border-gray-200 p-1">
                {(["all", "long", "short"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      filter === f ? "bg-primary text-white" : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    {f === "all" ? "Tout" : f === "long" ? "Vidéos" : "Shorts"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {!data ? (
            <div className="py-20 text-center text-gray-500">Chargement des vidéos…</div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-gray-500">Aucune vidéo ne correspond.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((v, i) => (
                <motion.button
                  key={v.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.03, 0.3) }}
                  onClick={() => {
                    setSelected(v);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className={`relative ${v.isShort ? "aspect-[9/16]" : "aspect-video"} bg-gray-100 overflow-hidden`}>
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                        <Play size={22} fill="white" />
                      </div>
                    </div>
                    {v.isShort && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                        Short
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm md:text-base text-primary line-clamp-2 group-hover:text-secondary transition-colors">
                      {v.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatDate(v.publishedISO)} · {formatViews(v.views)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <a
              href="https://www.youtube.com/@redacteurmemoire"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold"
            >
              Voir la chaîne complète sur YouTube
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Besoin d'aide personnalisée pour votre mémoire ?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Au-delà des vidéos, nous accompagnons chaque étudiant individuellement.
            Rédaction, correction, relecture, coaching — 30€/page, devis en 24h.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/33661956495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold px-6 py-3 rounded-full transition-colors shadow"
            >
              Demander un devis WhatsApp
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full transition-colors shadow"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
