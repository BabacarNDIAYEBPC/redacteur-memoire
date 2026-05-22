import { useRoute } from "wouter";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import { PrimaryCallButton, SecondaryButton, CtaBand } from "@/components/CallCTA";
import NotFound from "@/pages/not-found";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import { MATIERES_CONTENT } from "@/content/matieres";
import { MATIERES, PHONE_DISPLAY, PRICE_HOURLY, CITY } from "@/lib/constants";
import { Check, GraduationCap, BookOpen, Target, Users } from "lucide-react";
import { Link } from "wouter";

export default function MatierePage() {
  const [, params] = useRoute("/matieres/:slug");
  const slug = params?.slug ?? "";
  const content = MATIERES_CONTENT[slug];

  if (!content) return <NotFound />;

  return <MatiereView content={content} />;
}

function MatiereView({ content }: { content: typeof MATIERES_CONTENT[string] }) {
  useSeo({
    title: content.seoTitle,
    description: content.seoDescription,
    path: `/matieres/${content.slug}`,
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Matières", path: "/" },
        { name: content.label, path: `/matieres/${content.slug}` },
      ]),
      faqLd(content.faq),
    ],
  });

  const otherMatieres = MATIERES.filter((m) => m.slug !== content.slug);

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: content.label, path: `/matieres/${content.slug}` },
          ]}
        />
      </section>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Matière — {content.shortLabel}
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-[1.05] mb-6">
          {content.h1}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
          {content.intro}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <PrimaryCallButton />
          <SecondaryButton href="/contact" label="Demande par formulaire" />
        </div>
      </section>

      {/* NIVEAUX */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Niveaux enseignés"
            title={`${content.label} — du débutant au plus avancé`}
          />
          <div className="grid md:grid-cols-2 gap-5">
            {content.niveaux.map((n) => (
              <article key={n.titre} className="bg-card border border-border rounded-xl p-6">
                <GraduationCap className="w-7 h-7 text-primary mb-3" />
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {n.titre}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMME + METHODE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <SectionHeading
            eyebrow="Programme couvert"
            title="Ce qu'on travaille ensemble"
          />
          <ul className="space-y-3">
            {content.programme.map((p) => (
              <li key={p} className="flex gap-3 text-foreground">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading
            eyebrow="Méthode pédagogique"
            title="Comment je travaille"
          />
          <div className="space-y-5">
            {content.methode.map((m) => (
              <div key={m.titre} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">{m.titre}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC CIBLE */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Public concerné"
            title="Pour qui sont ces cours"
          />
          <div className="grid sm:grid-cols-2 gap-3">
            {content.publicCible.map((p) => (
              <div key={p} className="flex gap-3 bg-card border border-border rounded-lg p-4">
                <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARIF FLASH */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-card border-2 border-primary rounded-2xl p-8 text-center">
          <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
          <div className="font-serif text-4xl lg:text-5xl font-semibold text-foreground mb-2">
            {PRICE_HOURLY} € / heure
          </div>
          <p className="text-muted-foreground mb-6">
            Tarif unique pour tous les niveaux de {content.label.toLowerCase()}. Sans engagement.
            Première rencontre offerte. Cours à {CITY} et alentours, ou en visio.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <PrimaryCallButton />
            <SecondaryButton href="/tarifs" label="Détails des tarifs" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow="Questions fréquentes"
          title={`Tout savoir sur les cours de ${content.label.toLowerCase()}`}
        />
        <FaqAccordion items={content.faq} />
      </section>

      {/* AUTRES MATIÈRES */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
          Autres matières enseignées
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {otherMatieres.map((m) => (
            <Link
              key={m.slug}
              href={`/matieres/${m.slug}`}
              className="bg-card border border-border rounded-lg p-5 hover:border-primary hover:shadow-sm transition-all"
            >
              <div className="text-xs text-primary font-semibold uppercase tracking-widest mb-1">Découvrir</div>
              <div className="font-serif text-lg font-semibold text-foreground">{m.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title={`Prêt à reprendre ${content.label.toLowerCase()} en main ?`}
        subtitle={`Un appel de 5 minutes au ${PHONE_DISPLAY} suffit pour caler une première séance. Le diagnostic initial est offert.`}
      />
    </Layout>
  );
}
