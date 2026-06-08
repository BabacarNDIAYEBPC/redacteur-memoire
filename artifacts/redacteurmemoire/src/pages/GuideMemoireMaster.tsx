import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  BookOpen,
  CheckCircle,
  ArrowRight,
  GraduationCap,
  FileText,
  PenTool,
  Search,
  Target,
  Clock,
  Shield,
  Award,
  Users,
  MessageCircle,
} from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";

const tocItems = [
  { id: "definition", label: "1. Qu'est-ce qu'un mémoire de Master ?" },
  { id: "etapes", label: "2. Les 8 étapes clés du mémoire" },
  { id: "problematique", label: "3. Construire la problématique" },
  { id: "plan", label: "4. Le plan parfait (structure type)" },
  { id: "litterature", label: "5. La revue de littérature" },
  { id: "methodologie", label: "6. Choisir sa méthodologie" },
  { id: "redaction", label: "7. Rédaction & normes (APA, MLA…)" },
  { id: "soutenance", label: "8. Préparer la soutenance" },
  { id: "erreurs", label: "9. Les erreurs à éviter absolument" },
  { id: "ressources", label: "10. Toutes nos ressources thématiques" },
];

const etapes = [
  { icon: <Target className="w-6 h-6" />, title: "Choisir un sujet", desc: "Trouver un sujet à la fois pertinent, original et faisable dans le temps imparti." },
  { icon: <Search className="w-6 h-6" />, title: "Définir la problématique", desc: "Formuler une question précise, ancrée dans la littérature existante." },
  { icon: <BookOpen className="w-6 h-6" />, title: "Revue de littérature", desc: "Lire et synthétiser 80 à 120 sources académiques pertinentes." },
  { icon: <PenTool className="w-6 h-6" />, title: "Choisir sa méthode", desc: "Qualitative, quantitative ou mixte — selon la nature du sujet." },
  { icon: <FileText className="w-6 h-6" />, title: "Collecter les données", desc: "Entretiens, questionnaires, observation, analyse documentaire." },
  { icon: <PenTool className="w-6 h-6" />, title: "Rédiger les chapitres", desc: "Introduction, cadre théorique, méthodologie, résultats, discussion, conclusion." },
  { icon: <Shield className="w-6 h-6" />, title: "Vérifier le plagiat", desc: "Passage du document au crible d'un logiciel professionnel (taux < 5 %)." },
  { icon: <Award className="w-6 h-6" />, title: "Préparer la soutenance", desc: "PowerPoint, pitch oral 10-20 min, anticipation des questions du jury." },
];

const memoiresLies = [
  { path: "/memoire-dscg", label: "Mémoire DSCG" },
  { path: "/memoire-dec", label: "Mémoire DEC" },
  { path: "/memoire-finance", label: "Mémoire Finance" },
  { path: "/memoire-marketing", label: "Mémoire Marketing" },
  { path: "/memoire-psychologie", label: "Mémoire Psychologie" },
  { path: "/memoire-management", label: "Mémoire Management" },
  { path: "/memoire-educateur-specialise", label: "Mémoire Éducateur Spécialisé" },
  { path: "/memoire-rh", label: "Mémoire RH" },
  { path: "/memoire-communication", label: "Mémoire Communication" },
  { path: "/tfe-infirmier", label: "TFE Infirmier" },
];

const articlesLies = [
  { path: "/aide-redaction-memoire", label: "Aide à la rédaction de mémoire : services, tarifs et comment choisir" },
  { path: "/faire-rediger-son-memoire", label: "Faire rédiger son mémoire : comment déléguer sereinement" },
  { path: "/redaction-memoire-tarif", label: "Rédaction de mémoire : grille de tarifs 2026" },
  { path: "/plan-de-memoire", label: "Plan de mémoire : structure, modèles et méthode" },
  { path: "/blog/comment-structurer-memoire-master", label: "Comment structurer parfaitement son mémoire de Master" },
  { path: "/blog/normes-apa-guide-complet", label: "Les normes APA expliquées simplement" },
  { path: "/blog/comment-reussir-soutenance-these", label: "Comment réussir sa soutenance de thèse" },
  { path: "/blog/eviter-plagiat-memoire", label: "Éviter le plagiat dans son mémoire" },
];

const faqs = [
  {
    q: "Combien de pages doit faire un mémoire de Master ?",
    a: "Un mémoire de Master 2 fait généralement entre 60 et 100 pages (hors annexes), soit environ 15 000 à 25 000 mots. Le Master 1 est plus court, autour de 40 à 60 pages. La longueur exacte dépend des consignes de votre établissement et de la nature du sujet.",
  },
  {
    q: "Combien de temps pour rédiger un mémoire de Master ?",
    a: "En conditions normales, comptez 4 à 6 mois entre le choix du sujet et la soutenance. La rédaction pure (une fois la revue de littérature et la méthodologie posées) prend 6 à 10 semaines en travaillant régulièrement.",
  },
  {
    q: "Comment choisir un bon sujet de mémoire ?",
    a: "Un bon sujet doit être : (1) en lien avec votre formation et votre projet professionnel, (2) suffisamment précis pour être traité en 80 pages, (3) ancré dans une littérature scientifique existante mais avec un angle original, (4) faisable avec les données auxquelles vous avez accès dans les délais.",
  },
  {
    q: "Quelle est la différence entre problématique et question de recherche ?",
    a: "La problématique est la tension intellectuelle qui motive votre travail (un paradoxe, un manque, un débat). La question de recherche est sa formulation interrogative précise. Exemple : problématique = « la digitalisation transforme la relation client de manière contradictoire » ; question = « comment les chatbots IA modifient-ils la confiance des clients B2B ? ».",
  },
  {
    q: "Que doit contenir une revue de littérature ?",
    a: "Elle doit cartographier le champ de recherche, identifier les auteurs et concepts clés, présenter les débats théoriques, et faire ressortir le « gap » que votre mémoire va combler. Comptez 25 à 30 % du volume total du mémoire.",
  },
  {
    q: "Méthodologie qualitative ou quantitative : laquelle choisir ?",
    a: "Qualitative (entretiens, étude de cas) si vous voulez comprendre en profondeur des phénomènes complexes ou peu étudiés. Quantitative (questionnaires, statistiques) si vous voulez mesurer, comparer, généraliser. Mixte si vous combinez les deux. Le choix dépend de votre question, pas de vos préférences.",
  },
  {
    q: "Qu'est-ce que les normes APA ?",
    a: "Les normes APA (American Psychological Association, 7ᵉ édition) sont les règles internationales de citation et de présentation utilisées dans la plupart des sciences sociales. Elles encadrent les références bibliographiques, les citations dans le texte, la mise en page et la présentation des tableaux/figures.",
  },
  {
    q: "Comment se déroule une soutenance de mémoire ?",
    a: "Généralement : présentation orale de 10 à 20 minutes (PowerPoint), puis questions du jury pendant 20 à 40 minutes. Le jury évalue à la fois la qualité du travail écrit et la capacité du candidat à défendre ses choix. Préparez les questions probables et entraînez-vous à voix haute.",
  },
];

export function GuideMemoireMaster() {
  const [location] = useLocation();

  applySEO(
    "Guide complet du mémoire de Master 2026 | Méthodologie pas à pas — Rédacteur Mémoire",
    "Le guide pilier de référence pour réussir son mémoire de Master : problématique, plan, revue de littérature, méthodologie, rédaction, normes APA, soutenance. 8 ans d'expertise, méthode validée.",
    location
  );

  applyStructuredData({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Guide complet du mémoire de Master — Méthodologie pas à pas",
        "description": "Le guide pilier de référence pour réussir son mémoire de Master.",
        "author": {
          "@type": "Person",
          "name": "Babacar Ndiaye",
          "jobTitle": "Rédacteur académique — Auteur publié",
          "alumniOf": "ESC Clermont-Ferrand",
        },
        "publisher": {
          "@type": "Organization",
          "name": "Rédacteur Mémoire",
          "url": "https://www.redacteurmemoire.com",
        },
        "inLanguage": "fr-FR",
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.redacteurmemoire.com/" },
          { "@type": "ListItem", "position": 2, "name": "Guide du mémoire de Master", "item": "https://www.redacteurmemoire.com/guide-memoire-master" },
        ],
      },
    ],
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <BookOpen className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Guide pilier · Mis à jour 2026</p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
              Le guide complet du <span className="text-secondary italic">mémoire de Master</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Tout ce qu'il faut savoir pour réussir son mémoire — du choix du sujet jusqu'à la soutenance. Méthodologie éprouvée sur plus de 500 mémoires rédigés en 8 ans.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-white transition-colors"
              >
                Devis gratuit sous 24 h <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/33661956495"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> Poser une question WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sommaire (TOC) */}
      <section className="py-10 md:py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4 text-center">Sommaire</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-primary hover:text-secondary text-sm md:text-base font-medium py-2 border-b border-gray-200 hover:border-secondary transition-colors flex items-center gap-2"
              >
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" /> {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Définition */}
      <section id="definition" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            1. Qu'est-ce qu'un mémoire de Master&nbsp;?
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-4">
            <p>
              Le <strong className="text-primary">mémoire de Master</strong> est un travail de recherche académique exigé en fin de cursus universitaire (Master 1 ou Master 2). Il atteste que l'étudiant maîtrise à la fois <strong className="text-primary">une méthodologie de recherche scientifique</strong> et un <strong className="text-primary">domaine de connaissance spécialisé</strong>.
            </p>
            <p>
              Concrètement, c'est un document de 60 à 100 pages dans lequel vous identifiez une question (la problématique), explorez la littérature existante sur le sujet, choisissez une méthode pour y répondre (entretiens, enquête, analyse statistique…), puis présentez vos résultats et leurs limites. Il se termine par une <strong className="text-primary">soutenance orale</strong> devant un jury.
            </p>
            <p>
              Le mémoire de Master est <strong className="text-primary">la note la plus lourde du diplôme</strong> (souvent 20 à 40 % de la mention finale). Il est aussi un atout puissant pour la recherche d'emploi : il prouve à un recruteur que vous savez problématiser, argumenter, analyser et rédiger longuement — des compétences rares.
            </p>
          </div>
        </div>
      </section>

      {/* 8 étapes */}
      <section id="etapes" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3 scroll-mt-24">
            2. Les 8 étapes clés du mémoire
          </h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            Un mémoire réussi suit toujours le même processus en 8 étapes. Sauter ou bâcler une étape se paye en heures de stress plus tard.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {etapes.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative"
              >
                <div className="absolute -top-3 -left-3 w-9 h-9 rounded-full bg-secondary text-primary font-bold text-sm flex items-center justify-center shadow-md">
                  {i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-3">
                  {e.icon}
                </div>
                <h3 className="font-display font-bold text-primary mb-2">{e.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problématique */}
      <section id="problematique" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            3. Construire la problématique
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            La problématique est <strong className="text-primary">le moment le plus difficile</strong> de tout le mémoire. C'est aussi celui qui détermine la qualité du reste : un sujet flou produit un mémoire flou. Une bonne problématique réunit 5 critères :
          </p>
          <ul className="space-y-4 mb-8">
            {[
              { t: "Précise", d: "Une question, pas un thème. Pas « la digitalisation des entreprises » mais « comment les chatbots IA modifient-ils la confiance B2B dans le secteur bancaire français ? »." },
              { t: "Originale", d: "Elle doit combler un manque dans la littérature existante (un « gap »). Si la question a déjà été traitée mille fois, votre mémoire n'apportera rien." },
              { t: "Faisable en 6 mois", d: "Vous devez pouvoir collecter les données dans le temps imparti. Une étude longitudinale sur 5 ans est impossible en Master." },
              { t: "Ancrée théoriquement", d: "Elle doit mobiliser des concepts académiques identifiables (théorie de la confiance, modèle TAM, théorie des coûts de transaction…)." },
              { t: "Utile professionnellement", d: "Idéalement, elle est en lien avec votre projet de carrière — votre mémoire deviendra un atout en entretien." },
            ].map((c, i) => (
              <li key={i} className="flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary text-primary font-bold flex items-center justify-center">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">{c.t}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="p-5 rounded-xl bg-primary/5 border-l-4 border-secondary">
            <p className="text-sm text-primary leading-relaxed">
              <strong>💡 Astuce :</strong> rédigez 3 versions concurrentes de votre problématique, puis présentez-les à votre directeur de mémoire. La discussion fera émerger la bonne.
            </p>
          </div>
        </div>
      </section>

      {/* Plan */}
      <section id="plan" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            4. Le plan parfait (structure type)
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            La structure ci-dessous fonctionne pour <strong className="text-primary">95 % des mémoires</strong> en sciences sociales (gestion, marketing, RH, psycho, communication, sociologie…). Adaptez les proportions à votre cas.
          </p>
          <div className="space-y-3">
            {[
              { p: "Introduction", v: "8 %", d: "Contexte, problématique, hypothèses, plan annoncé." },
              { p: "Chapitre 1 — Revue de littérature", v: "30 %", d: "Cartographie des théories existantes, concepts clés, gap identifié." },
              { p: "Chapitre 2 — Méthodologie", v: "15 %", d: "Choix de la méthode (qualitatif/quantitatif), terrain, échantillon, outils." },
              { p: "Chapitre 3 — Résultats", v: "20 %", d: "Présentation factuelle des données récoltées, tableaux, citations." },
              { p: "Chapitre 4 — Discussion", v: "20 %", d: "Interprétation, mise en perspective avec la littérature, contributions théoriques." },
              { p: "Conclusion", v: "5 %", d: "Synthèse, apports, limites, pistes pour des recherches futures." },
              { p: "Bibliographie + Annexes", v: "—", d: "80 à 120 références, retranscriptions d'entretiens, questionnaires." },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100">
                <div className="flex-shrink-0 w-16 text-right">
                  <div className="text-lg font-display font-bold text-secondary">{row.v}</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-primary">{row.p}</h4>
                  <p className="text-sm text-muted-foreground">{row.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/blog/comment-structurer-memoire-master"
              className="inline-flex items-center gap-2 text-primary font-semibold underline underline-offset-4 hover:text-secondary"
            >
              Lire l'article détaillé sur la structure du mémoire <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Littérature */}
      <section id="litterature" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            5. La revue de littérature
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            La revue de littérature n'est pas un catalogue de résumés d'articles. C'est une <strong className="text-primary">construction argumentée</strong> qui mène le lecteur du champ général vers votre question précise, en faisant ressortir ce qui manque.
          </p>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Comptez environ <strong className="text-primary">80 à 120 sources</strong> pour un mémoire de Master 2 : 60 % d'articles de revues à comité de lecture, 30 % d'ouvrages académiques, 10 % de rapports professionnels et thèses antérieures. Privilégiez les sources des 10 dernières années sauf pour les classiques fondateurs.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-primary">Bases de données à utiliser :</strong> Cairn, ScienceDirect, JSTOR, Google Scholar, theses.fr, HAL, Persée, Érudit (pour le Québec).
          </p>
        </div>
      </section>

      {/* Méthodologie */}
      <section id="methodologie" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            6. Choisir sa méthodologie
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { t: "Qualitative", c: "Entretiens semi-directifs, étude de cas, observation. Pour comprendre en profondeur. Échantillon : 8 à 20 personnes." },
              { t: "Quantitative", c: "Questionnaires, statistiques, expérimentations. Pour mesurer et généraliser. Échantillon : 100+ répondants." },
              { t: "Mixte", c: "Combine les deux : enquête quanti puis entretiens qualitatifs (ou inverse). Plus riche, plus exigeant." },
            ].map((m, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="font-display font-bold text-primary mb-2">{m.t}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rédaction & normes */}
      <section id="redaction" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            7. Rédaction & normes (APA, MLA, Chicago)
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Les <strong className="text-primary">normes APA 7ᵉ édition</strong> sont les plus répandues en sciences sociales francophones. Elles encadrent les citations dans le texte (Auteur, année), la bibliographie finale, les tableaux et figures, ainsi que la mise en page (Times New Roman 12, interligne 1,5, marges 2,5 cm).
          </p>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            En sciences humaines / lettres, les normes <strong className="text-primary">MLA</strong> ou <strong className="text-primary">Chicago</strong> sont parfois imposées. En sciences dures et médecine, les normes <strong className="text-primary">Vancouver</strong> dominent. Vérifiez impérativement les consignes de votre établissement.
          </p>
          <div className="mt-6 text-center">
            <Link
              href="/blog/normes-apa-guide-complet"
              className="inline-flex items-center gap-2 text-primary font-semibold underline underline-offset-4 hover:text-secondary"
            >
              Guide complet des normes APA <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Soutenance */}
      <section id="soutenance" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            8. Préparer la soutenance
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            La soutenance dure entre 30 minutes et 1 heure : 10 à 20 minutes de présentation (avec PowerPoint), puis 20 à 40 minutes de questions du jury. Le jury n'évalue pas seulement le texte écrit — il évalue votre <strong className="text-primary">capacité à défendre vos choix</strong>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/powerpoint-soutenance" className="block p-5 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all">
              <h4 className="font-bold text-primary mb-1">PowerPoint pro</h4>
              <p className="text-xs text-muted-foreground">Design clair, 12 à 15 slides max</p>
            </Link>
            <Link href="/pitch-soutenance" className="block p-5 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all">
              <h4 className="font-bold text-primary mb-1">Pitch rédigé</h4>
              <p className="text-xs text-muted-foreground">Discours oral structuré en 10 min</p>
            </Link>
            <Link href="/coaching-soutenance" className="block p-5 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all">
              <h4 className="font-bold text-primary mb-1">Coaching oral</h4>
              <p className="text-xs text-muted-foreground">Simulation, gestion du stress</p>
            </Link>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/blog/comment-reussir-soutenance-these"
              className="inline-flex items-center gap-2 text-primary font-semibold underline underline-offset-4 hover:text-secondary"
            >
              Article détaillé sur la soutenance <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Erreurs */}
      <section id="erreurs" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6 scroll-mt-24">
            9. Les erreurs à éviter absolument
          </h2>
          <ul className="space-y-3">
            {[
              "Choisir un sujet trop large impossible à traiter en 80 pages.",
              "Reporter la rédaction à la dernière minute — la qualité s'effondre.",
              "Confondre revue de littérature et résumé de chaque article lu.",
              "Choisir une méthode parce qu'elle est « à la mode » plutôt qu'adaptée à la question.",
              "Copier-coller des paragraphes sans les reformuler (plagiat = annulation).",
              "Oublier de relire à voix haute — les fautes et lourdeurs sautent à l'oreille, pas à l'œil.",
              "Sous-estimer la soutenance : un mauvais oral peut faire chuter la note de 4 points.",
              "Ne pas anticiper les questions hostiles du jury sur les limites de la méthode.",
            ].map((err, i) => (
              <li key={i} className="flex gap-3 p-3 bg-red-50/50 border-l-4 border-red-400 rounded">
                <span className="text-red-500 font-bold flex-shrink-0">✗</span>
                <span className="text-sm text-muted-foreground">{err}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <Link
              href="/blog/eviter-plagiat-memoire"
              className="inline-flex items-center gap-2 text-primary font-semibold underline underline-offset-4 hover:text-secondary"
            >
              Article détaillé : éviter le plagiat <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ressources thématiques */}
      <section id="ressources" className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3 scroll-mt-24">
            10. Toutes nos ressources thématiques
          </h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            Consultez nos guides spécialisés selon votre domaine ou votre type de travail :
          </p>

          <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Mémoires par domaine</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {memoiresLies.map((m) => (
              <Link
                key={m.path}
                href={m.path}
                className="block p-4 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all text-center"
              >
                <span className="text-sm font-medium text-primary">{m.label}</span>
              </Link>
            ))}
          </div>

          <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Articles méthodologiques détaillés</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
            {articlesLies.map((a) => (
              <Link
                key={a.path}
                href={a.path}
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all"
              >
                <FileText className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-sm font-medium text-primary">{a.label}</span>
                <ArrowRight className="w-4 h-4 text-primary/40 ml-auto flex-shrink-0" />
              </Link>
            ))}
          </div>

          <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Autres travaux universitaires</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { path: "/vae", label: "VAE Livret 1 & 2" },
              { path: "/rapport-de-stage", label: "Rapport de stage" },
              { path: "/article-scientifique", label: "Article scientifique" },
              { path: "/glossaire", label: "Glossaire académique" },
            ].map((r) => (
              <Link
                key={r.path}
                href={r.path}
                className="block p-4 rounded-xl bg-white border border-gray-100 hover:border-secondary hover:shadow-md transition-all text-center"
              >
                <span className="text-sm font-medium text-primary">{r.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3 text-center">Questions fréquentes</h2>
          <p className="text-center text-muted-foreground mb-10">Les questions que les étudiants nous posent le plus souvent.</p>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                <summary className="cursor-pointer p-5 font-semibold text-primary flex items-center justify-between hover:bg-gray-100 transition-colors">
                  {f.q}
                  <ArrowRight className="w-5 h-5 flex-shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="w-12 h-12 mx-auto mb-5 text-secondary" />
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">Besoin d'aide pour votre mémoire&nbsp;?</h2>
          <p className="text-white/80 mb-8 text-lg leading-relaxed">
            Notre équipe accompagne plus de 500 étudiants chaque année — France, Belgique, Suisse, Canada, Afrique francophone. Devis personnalisé sous 24 h, 30 €/page, garantie plagiat &lt; 5 %.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-primary font-bold hover:bg-white transition-colors"
            >
              Demander mon devis gratuit <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/33661956495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> Discuter sur WhatsApp
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Plagiat &lt; 5 %</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Réponse en 1 h</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4" /> 500+ étudiants</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
