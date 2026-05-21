import { Layout } from "@/components/layout/Layout";
import { Link, useLocation } from "wouter";
import { CheckCircle, GraduationCap, ArrowRight, MessageCircle, Lightbulb, BookOpen } from "lucide-react";
import { applySEO } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { STATIC_META, type RouteMeta } from "@/lib/staticMeta";
import NotFound from "@/pages/not-found";

export function ServiceHubPage() {
  const [location] = useLocation();
  const path = location.replace(/\/+$/, "") || "/";
  const meta: RouteMeta | undefined = STATIC_META[path];

  if (!meta || !meta.h1) return <NotFound />;

  const canonicalPath = path;
  applySEO(meta.title, meta.description, canonicalPath, { lang: "fr", alternate: null });

  const waUrl = buildWhatsAppUrl({ lang: "fr", serviceLabel: meta.h1 });

  return (
    <Layout>
      {/* HERO */}
      <section className="pt-8 md:pt-10 pb-8 md:pb-10 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-[0.07] pointer-events-none hidden md:block">
          <BookOpen className="w-72 h-72 -translate-y-10 translate-x-10" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="!text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-4 leading-tight max-w-4xl">
            {meta.h1}
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-white/75 max-w-2xl mb-5 md:mb-6">
            {meta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="px-5 md:px-6 py-3 rounded-lg bg-secondary text-primary font-semibold text-sm md:text-base text-center hover:bg-white hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Demander un devis gratuit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 md:px-6 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm md:text-base text-center hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      {meta.intro && meta.intro.length > 0 && (
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg text-muted-foreground leading-relaxed max-w-none">
              {meta.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>
      )}

      {/* METHODOLOGY */}
      {meta.methodology && meta.methodology.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              Notre méthodologie
            </h2>
            <div className="space-y-4">
              {meta.methodology.map((step, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TIPS */}
      {meta.tips && meta.tips.length > 0 && (
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              <Lightbulb className="inline-block mr-2 text-secondary" size={32} />
              Conseils d'experts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {meta.tips.map((tip, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-2">
                    <Lightbulb className="text-secondary flex-shrink-0 mt-1" size={20} />
                    {tip.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-7">{tip.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LOCAL CONTEXT (if any) */}
      {meta.localContext && meta.localContext.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              Notre engagement
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meta.localContext.map((info, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                    <CheckCircle size={20} />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{info}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {meta.faqs && meta.faqs.length > 0 && (
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
              Questions fréquentes
            </h2>
            <div className="space-y-4">
              {meta.faqs.map((f, i) => (
                <details key={i} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <summary className="text-lg font-bold text-primary cursor-pointer flex items-start gap-3 list-none">
                    <MessageCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                    <span>{f.q}</span>
                  </summary>
                  <p className="text-muted-foreground mt-3 ml-8 text-sm leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 relative overflow-hidden bg-primary">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-10">
            Demandez votre devis gratuit. Réponse sous 24 h. Tarif 30 €/page.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1 items-center justify-center gap-2"
            >
              Obtenir un devis gratuit
              <ArrowRight size={20} />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default ServiceHubPage;
