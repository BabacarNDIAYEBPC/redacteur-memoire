import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { personLd, localBusinessLd } from "@/lib/seo-presets";
import { BRAND, PHONE_DISPLAY } from "@/lib/constants";
import { Award, GraduationCap, Briefcase, MapPin, Heart, Target, Compass } from "lucide-react";

export default function AboutPage() {
  useSeo({
    title: `À propos — Le parcours d'un prof particulier à Perpignan | ${BRAND}`,
    description: `Prépa HEC scientifique à Nîmes, major d'ESC en finance et contrôle de gestion, 10+ ans d'enseignement à Perpignan. Découvrez le parcours. ${PHONE_DISPLAY}.`,
    path: "/a-propos",
    jsonLd: [
      personLd,
      localBusinessLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "À propos", path: "/a-propos" },
      ]),
    ],
  });

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "À propos", path: "/a-propos" }]} />
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full bg-secondary/25 rounded-2xl rotate-2" aria-hidden />
              <img
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="Portrait du fondateur d'Excellence Catalane, professeur particulier à Perpignan"
                width={480}
                height={600}
                className="relative w-full rounded-2xl shadow-xl object-cover aspect-[4/5]"
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              À propos
            </div>
            <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
              Un prof formé par la prépa, l'école, et dix ans de terrain.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Je suis professeur particulier à Perpignan. Mathématiques d'un côté,
              comptabilité-contrôle de gestion-finance de l'autre. Une combinaison rare
              qui s'explique par un parcours classique en apparence — prépa HEC, ESC —
              mais qui m'a appris une chose : il n'y a pas de matière "dure", il n'y a
              que des élèves qu'on n'a pas su accrocher au bon moment.
            </p>
          </div>
        </div>
      </section>

      {/* PARCOURS DETAILLÉ */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Le parcours" title="De Nîmes à Perpignan, en passant par Clermont" />
          <div className="space-y-8">
            <article className="grid sm:grid-cols-[auto_1fr] gap-6">
              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono text-muted-foreground sm:writing-mode-vertical-rl">2008 – 2010</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Prépa HEC voie scientifique — Lycée Emmanuel d'Alzon, Nîmes
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Deux ans de classe préparatoire scientifique aux grandes écoles de commerce.
                  Mathématiques poussées (analyse, algèbre linéaire, probabilités), économie,
                  ESH, langues. C'est là que j'ai compris à quel point la méthode pèse plus
                  que le talent — et que c'est ce que je transmets en priorité aujourd'hui.
                </p>
              </div>
            </article>

            <article className="grid sm:grid-cols-[auto_1fr] gap-6">
              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono text-muted-foreground">2010 – 2013</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  ESC Clermont-Ferrand — Major de promotion en finance et contrôle de gestion
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Diplôme grande école, spécialisations finance d'entreprise et contrôle de gestion.
                  Sorti major dans ces deux spécialités. Stages en cabinet et en direction
                  financière. Cette double expertise me permet aujourd'hui d'enseigner
                  les matières du DCG, du BTS CG et du BUT GEA avec la même aisance.
                </p>
              </div>
            </article>

            <article className="grid sm:grid-cols-[auto_1fr] gap-6">
              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono text-muted-foreground">2014 – aujourd'hui</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  10+ ans d'enseignement et de formation
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Installé à Perpignan, j'enseigne depuis plus de dix ans à des publics très
                  variés :
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• <strong>Élèves de collège et lycée</strong> de tout l'agglo de Perpignan en mathématiques.</li>
                  <li>• <strong>Étudiants BTS CG, DCG, BUT GEA, ESC</strong> en compta, CG, finance.</li>
                  <li>• <strong>Adultes en reconversion</strong> vers les métiers de la gestion et de la comptabilité.</li>
                  <li>• <strong>Formations en entreprise</strong> chez Groupe Lexom, Avenir Ambition Narbonne, BGE Perpignan.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Plus de 300 élèves accompagnés à ce jour, avec un suivi qui s'étend
                  souvent sur plusieurs années — du collège au bac, ou du BTS au DCG.
                </p>
              </div>
            </article>

            <article className="grid sm:grid-cols-[auto_1fr] gap-6">
              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono text-muted-foreground">Ancrage</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  En Roussillon, pour de vrai
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Je vis et travaille à Perpignan. Mes élèves sont dans les lycées Arago,
                  François Arago, Aristide Maillol, Picasso ; les BTS et BUT du tissu
                  perpignanais ; les cabinets et entreprises de l'agglomération. Je
                  connais les profs, les programmes locaux, les habitudes des examinateurs.
                  C'est précieux pour orienter le travail efficacement.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Philosophie pédagogique"
          title="Bienveillance + exigence + méthode"
          subtitle="Trois mots qui font cliché jusqu'au moment où on les applique vraiment. Voilà ce que ça veut dire pour moi."
        />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <Heart className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Bienveillance</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Un élève qui pleure devant son cahier ne va pas progresser parce qu'on lui
              répète qu'il n'a pas travaillé assez. La première séance sert souvent à
              désamorcer une peur, pas à corriger une équation.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <Target className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Exigence</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bienveillance ne veut pas dire complaisance. On vise des objectifs concrets,
              chiffrés, datés. Et on tient les engagements pris à la séance précédente —
              les deux, élève et prof.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <Compass className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Méthode</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Le travail ne paye que s'il est structuré. Je transmets autant un savoir
              qu'une manière d'apprendre : fiches synthétiques, plan d'attaque d'un sujet,
              gestion du stress en examen, organisation du temps de révision.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="On en parle ?"
        subtitle="Le plus simple, c'est un appel de cinq minutes. On voit ensemble si je suis la bonne personne — sinon, je vous oriente."
      />
    </Layout>
  );
}
