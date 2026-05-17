import { useEffect, useState } from "react";
import { Play, Youtube } from "lucide-react";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  views?: number;
}

interface Data {
  channelUrl?: string;
  channelName?: string;
  subscribers?: number;
  videos: Video[];
}

export function YouTubeWidget() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const base = (import.meta as any).env?.BASE_URL ?? "/";
    fetch(`${base}youtube-videos.json`).then((r) => r.json()).then(setData).catch(() => setData(null));
  }, []);

  if (!data || !data.videos?.length) return null;
  const videos = data.videos.slice(0, 6);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto md:px-4 sm:px-6 lg:px-8 px-0">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 px-4 md:px-0">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-2">
              <Youtube className="w-4 h-4" /> YouTube · {(data.subscribers ?? 0).toLocaleString("fr-FR")} abonnés
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Nos méthodes en vidéo</h2>
            <p className="text-muted-foreground mt-2">Conseils méthodologiques gratuits — revue de littérature, soutenance, rédaction.</p>
          </div>
          <a
            href={data.channelUrl ?? "https://www.youtube.com/@redacteurmemoire"}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors"
          >
            <Youtube className="w-5 h-5" /> S'abonner
          </a>
        </div>
        {/* Mobile : carrousel horizontal · Desktop : grille */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Vidéos YouTube — faites glisser pour parcourir"
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-4 md:px-0 pb-4 md:pb-0 no-scrollbar focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          {videos.map((v) => (
            <a
              key={v.id}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden bg-gray-50 hover:shadow-xl border border-gray-100 transition-all snap-start shrink-0 w-[80%] sm:w-[60%] md:w-auto md:shrink"
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={v.thumbnail} alt={v.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-primary line-clamp-2 leading-snug group-hover:text-secondary transition-colors">{v.title}</h3>
                {typeof v.views === "number" && (
                  <p className="text-xs text-muted-foreground mt-2">{v.views.toLocaleString("fr-FR")} vues</p>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
