import { Link } from "wouter";
import { Phone, Award, Users, MapPin, Star, BookOpen, Calculator, TrendingUp, Briefcase, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { PrimaryCallButton, SecondaryButton, CtaBand } from "@/components/CallCTA";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { homeSeo, localBusinessLd } from "@/lib/seo-presets";
import { PHONE_DISPLAY, PRICE_HOURLY, COMMUNES, MATIERES } from "@/lib/constants";

const subjectIcons: Record<string, any> = {
  mathematiques: Calculator,
  comptabilite: BookOpen,
  "controle-de-gestion": TrendingUp,
  finance: Briefcase,
};

const subjectIntros: Record<string, string> = {
  mathematiques:
    "Collège, lycée toutes spécialités, prépa HEC. Reprendre les bases, gagner en méthode, viser une mention au bac.",
  comptabilite:
    "BTS CG, DCG, BUT GEA, adultes en reconversion. Comprendre la logique comptable au-delà du par-cœur.",
  "controle-de-gestion":
    "Coûts complets, partiels, ABC, budgets, tableaux de bord. Pour BTS, DCG, BUT GEA, écoles de commerce.",
  finance:
    "Analyse financière, ratios, choix d'investissement, finance d'entreprise. Étudiants ESC, master, pros.",
};

const testimonials = [
  {
    name: "Marie L.",
    role: "Maman d'un lycéen — Saint-Estève",
    text: "Mon fils était perdu en spé maths en première. Trois mois plus tard, il a remonté de 7 à 14 de moyenne et surtout, il a retrouvé confiance. Pédagogue, patient, ponctuel.",
    stars: 5,
  },
  {
    name: "Camille B.",
    role: "Étudiante BTS CG — Perpignan",
    text: "J'ai préparé l'UE comptabilité approfondie avec lui. Les explications sont claires, on travaille sur de vrais sujets d'annales. Major de promo cette année.",
    stars: 5,
  },
  {
    name: "Jérôme R.",
    role: "Reconversion — Cabestany",
    text: "Quarante-cinq ans, zéro bagage compta, et un DCG à valider. Il a su rendre tout ça concret et accessible. Sans lui, j'aurais lâché au bout de deux mois.",
    stars: 5,
  },
  {
    name: "Sophie M.",
    role: "Maman d'un préparationnaire — Canet",
    text: "Notre fils prépare HEC scientifique. Le suivi en maths sup a fait toute la différence — méthode, exigence et bienveillance. Recommandé sans réserve.",
    stars: 5,
  },
];

const proofs = [
  { value: "10+", label: "ans d'expérience" },
  { value: "300+", label: "élèves accompagnés" },
  { value: "30 €", label: "tarif horaire unique" },
  { value: "15+", label: "communes desservies" },
];

const homeFaq = [
  {
    q: "Où donnez-vous vos cours dans les Pyrénées-Orientales ?",
    a: `À Perpignan et dans toutes les communes de l'agglomération : ${COMMUNES.slice(0, 8).join(", ")} et au-delà. Au domicile de l'élève ou dans un lieu calme convenu ensemble. Cours en visio possibles aussi.`,
  },
  {
    q: "Quels sont vos tarifs ?",
    a: `${PRICE_HOURLY} € de l'heure, tarif unique quel que soit le niveau. Un supplément de 5 € est appliqué pour les communes les plus éloignées de Perpignan. Pas de frais d'inscription, pas d'engagement.`,
  },
  {
    q: "À partir de quel niveau intervenez-vous ?",
    a: "Du collège (6e à 3e) à l'enseignement supérieur (BTS, BUT, DCG, prépa HEC, école de commerce, master). J'accompagne aussi les adultes en reconversion vers les métiers de la comptabilité et de la gestion.",
  },
  {
    q: "Comment se passe une première séance ?",
    a: "La première rencontre de 30 minutes est offerte. On fait connaissance, on identifie les blocages, on définit ensemble un plan de travail réaliste. Aucun engagement ensuite.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: "En moyenne 4 à 6 séances pour stabiliser les bases et retrouver de la confiance. Les progrès durables passent toujours par la régularité, pas par la quantité — mieux vaut une heure par semaine pendant trois mois qu'un bachotage de dernière minute.",
  },
];

export default function HomePage() {
  useSeo({
    ...homeSeo,
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([{ name: "Accueil", path: "/" }]),
      faqLd(homeFaq.map((f) => ({ q: f.q, a: typeof f.a === "string" ? f.a : "" }))),
    ],
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/15 border border-secondary/30 rounded-full text-xs font-semibold text-slate-800 mb-6">
                <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full" aria-hidden />
                Perpignan & Pyrénées-Orientales
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-slate-900">
                Cours particuliers à Perpignan,{" "}
                <span className="text-primary">pensés pour faire progresser.</span>
              </h1>
              <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Mathématiques (collège, lycée, prépa) et comptabilité, contrôle de gestion, finance
                (BTS, BUT, DCG, ESC, adultes). Prépa HEC scientifique, major d'ESC en finance,
                10+ ans d'enseignement à Perpignan et dans tout le 66.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <PrimaryCallButton />
                <SecondaryButton href="/matieres/mathematiques" label="Voir les matières" />
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Première séance offerte
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  À domicile ou en visio
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Sans engagement
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full bg-secondary/20 rounded-2xl rotate-2" aria-hidden />
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -rotate-2" aria-hidden />
                <img
                  src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                  alt="Portrait du professeur particulier d'Excellence Catalane à Perpignan"
                  width={520}
                  height={640}
                  className="relative w-full max-w-md mx-auto rounded-2xl shadow-xl object-cover aspect-[4/5]"
                />
                <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3 border border-border">
                  <div className="flex">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                    ))}
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-slate-900">Centaines d'élèves accompagnés</div>
                    <div className="text-muted-foreground">depuis 2014, à Perpignan et autour</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF NUMBERS */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {proofs.map((p) => (
              <div key={p.label} className="text-center lg:text-left">
                <div className="font-serif text-4xl lg:text-5xl font-semibold text-secondary">
                  {p.value}
                </div>
                <div className="text-sm text-slate-400 mt-1 uppercase tracking-wider">
                  {p.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Matières"
          title="Quatre spécialités, une même exigence"
          subtitle="Du collège à l'enseignement supérieur, des matières que je connais à fond pour les avoir étudiées (prépa HEC, ESC) et enseignées (Lexom, Avenir Ambition, BGE) pendant plus de dix ans."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MATIERES.map((m) => {
            const Icon = subjectIcons[m.slug];
            return (
              <Link
                key={m.slug}
                href={`/matieres/${m.slug}`}
                className="group relative bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {m.label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {subjectIntros[m.slug]}
                </p>
                <div className="text-sm font-medium text-primary inline-flex items-center gap-1">
                  Découvrir
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PARCOURS */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Le parcours
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-6 leading-tight">
                Un prof qui a fait la prépa,<br /> l'école, et le terrain.
              </h2>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground">Prépa HEC voie scientifique</div>
                    <div className="text-sm text-muted-foreground">Lycée Emmanuel d'Alzon — Nîmes. Deux ans intenses pour comprendre ce que veut dire "exigence".</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground">ESC Clermont-Ferrand — major de promo</div>
                    <div className="text-sm text-muted-foreground">Spécialisations finance et contrôle de gestion. Pas un MBA en kit, une vraie maîtrise des outils.</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground">10+ ans d'enseignement</div>
                    <div className="text-sm text-muted-foreground">Interventions chez Groupe Lexom, Avenir Ambition Narbonne, BGE Perpignan. Particuliers à domicile depuis Perpignan.</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground">Ancré en Roussillon</div>
                    <div className="text-sm text-muted-foreground">Installé à Perpignan, sur le terrain, dans les vrais cabinets et collèges du 66.</div>
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <SecondaryButton href="/a-propos" label="Lire le parcours complet" />
              </div>
            </div>
            <div className="lg:order-first">
              <div className="relative">
                <img
                  src={`${import.meta.env.BASE_URL}images/portrait-fondateur.jpg`}
                  alt="Le professeur d'Excellence Catalane lors d'une séance de cours à Perpignan"
                  width={560}
                  height={700}
                  loading="lazy"
                  className="w-full rounded-2xl shadow-lg object-cover aspect-[4/5]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZONE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Zone d'intervention"
          title="Perpignan et les Pyrénées-Orientales"
          subtitle="Cours à domicile dans tout le Roussillon. Pour les communes éloignées, un supplément déplacement de 5 € s'applique."
        />
        <div className="flex flex-wrap gap-2">
          {COMMUNES.map((c) => (
            <span
              key={c}
              className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {c}
            </span>
          ))}
          <span className="inline-flex items-center px-4 py-2 bg-secondary/15 border border-secondary/30 rounded-full text-sm font-medium text-slate-800">
            … et toutes les communes du 66 sur demande
          </span>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ils en parlent mieux que moi"
            title="Témoignages d'élèves et de parents"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-card border border-border rounded-xl p-6 flex flex-col">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                  ))}
                </div>
                <blockquote className="text-sm text-foreground leading-relaxed flex-1">
                  « {t.text} »
                </blockquote>
                <figcaption className="mt-4 pt-4 border-t border-border">
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* TARIF FLASH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center bg-card border border-border rounded-2xl p-8 lg:p-12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Tarif unique, lisible
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">
              30 € de l'heure, sans engagement
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Pas de frais d'inscription, pas de pack obligatoire, pas de "premium". Une heure
              de cours = 30 €. Un supplément de 5 € s'applique pour les communes éloignées de
              Perpignan centre.
            </p>
            <SecondaryButton href="/tarifs" label="Détails et modalités" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "30 €", l: "par heure de cours" },
              { v: "0 €", l: "frais d'inscription" },
              { v: "30 min", l: "1re rencontre offerte" },
              { v: "0 €", l: "engagement" },
            ].map((p) => (
              <div key={p.l} className="bg-muted/60 rounded-xl p-5 text-center">
                <div className="font-serif text-3xl font-semibold text-primary">{p.v}</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {p.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Questions fréquentes"
          title="Tout ce qu'on me demande en premier"
        />
        <FaqAccordion items={homeFaq} />
      </section>

      <CtaBand />
    </Layout>
  );
}
