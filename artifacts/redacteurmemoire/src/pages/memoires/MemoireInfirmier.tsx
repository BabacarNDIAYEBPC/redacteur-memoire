import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle, ArrowRight, Shield, Clock, Star, Phone,
  BookOpen, FileText, Users, AlertCircle, MessageCircle, GraduationCap
} from "lucide-react";

const etapesTFE = [
  {
    num: "01",
    title: "Situation d'appel",
    desc: "Écriture de la scène clinique vécue en stage, identification des étonnements professionnels et formulation de la question de départ selon la méthodologie IFSI."
  },
  {
    num: "02",
    title: "Cadre conceptuel",
    desc: "Recherche bibliographique ciblée et rédaction des concepts infirmiers (ex : bientraitance, distance professionnelle, empowerment, alliance thérapeutique, prendre soin…)."
  },
  {
    num: "03",
    title: "Méthodologie d'enquête",
    desc: "Élaboration de la grille d'entretien semi-directif à destination des IDE terrain, justification du choix de l'outil et de la population cible."
  },
  {
    num: "04",
    title: "Analyse des entretiens",
    desc: "Traitement des retranscriptions, croisement avec le cadre conceptuel, émergence de nouvelles hypothèses et rédaction de l'analyse clinique."
  },
  {
    num: "05",
    title: "Discussion & conclusion",
    desc: "Réponse à la question de départ, ouverture vers une perspective professionnelle et rédaction de la conclusion selon les attentes du jury."
  },
];

const services = [
  {
    icon: <FileText size={22} />,
    title: "Rédaction intégrale du TFE",
    desc: "De la situation d'appel à la conclusion, votre TFE rédigé de A à Z par un cadre de santé ou IDE avec Master. Respect de la charte de présentation de votre IFSI."
  },
  {
    icon: <BookOpen size={22} />,
    title: "Cadre conceptuel uniquement",
    desc: "Recherche et rédaction des concepts théoriques (infirmiers, sociologiques, psychologiques, législatifs). Service le plus demandé — livré en 5 à 7 jours."
  },
  {
    icon: <CheckCircle size={22} />,
    title: "Grille d'entretien + analyse",
    desc: "Création de vos questions semi-directives et analyse complète de vos retranscriptions terrain. Croisement cadre conceptuel / données de terrain inclus."
  },
  {
    icon: <Users size={22} />,
    title: "Situation d'appel & question de départ",
    desc: "Aide à la mise en forme de la scène clinique, repérage des étonnements et formulation d'une question de départ pertinente et recevable par le jury."
  },
  {
    icon: <GraduationCap size={22} />,
    title: "Correction & mise en forme",
    desc: "Relecture approfondie, correction orthographique et grammaticale, vérification des normes bibliographiques APA/Vancouver et mise en page selon votre IFSI."
  },
  {
    icon: <Clock size={22} />,
    title: "Urgences IFSI",
    desc: "Délais express disponibles (72h – 5 jours). Idéal pour les étudiants en fin de cursus avec des stages simultanés. Tarifs adaptés selon le délai."
  },
];

const faqs = [
  {
    q: "Vos rédacteurs connaissent-ils vraiment la méthodologie IFSI ?",
    a: "Oui. Tous nos rédacteurs TFE sont des professionnels paramédicaux : cadres de santé, IDE avec Master Sciences Infirmières, ou formateurs IFSI. Ils maîtrisent la compétence 7 (initiation à la recherche), la démarche inductive, et les spécificités de chaque IFSI français (présentation, nombre de pages, exigences du jury)."
  },
  {
    q: "Puis-je vous confier seulement le cadre conceptuel ?",
    a: "Absolument. C'est notre prestation la plus commandée pour les TFE. Donnez-nous votre situation d'appel et votre question de départ, et nous rédigeons la partie théorique (concepts, auteurs, lois en lien). Délai habituel : 5 à 7 jours."
  },
  {
    q: "Faites-vous les entretiens à ma place ?",
    a: "Non. L'enquête terrain (interviewer les IDE) doit rester votre démarche personnelle. En revanche, nous créons votre grille de questions et nous chargeons d'analyser cliniquement vos retranscriptions, ce qui représente souvent 60% du travail d'analyse."
  },
  {
    q: "Comment fonctionnez-vous concrètement ?",
    a: "1. Vous nous contactez par WhatsApp ou le formulaire. 2. Nous étudions votre situation et vous envoyons un devis personnalisé sous 24h. 3. Vous validez et versez l'acompte de 30%. 4. Notre expert commence à rédiger. 5. Vous recevez votre document, avec des révisions incluses."
  },
  {
    q: "Est-ce confidentiel ? Mon IFSI peut-il le savoir ?",
    a: "Votre confidentialité est totale. Nous n'utilisons aucune base de données partagée, aucune IA détectable. Chaque document est rédigé manuellement et livré exclusivement à vous. Cession totale des droits d'auteur signée à la livraison."
  },
  {
    q: "Quel est le tarif pour un TFE infirmier complet ?",
    a: "Le tarif dépend du nombre de pages, du délai et des parties à rédiger. Un TFE complet démarre à 30€/page. Le cadre conceptuel seul est accessible dès 350€. Contactez-nous pour un devis gratuit et personnalisé sous 24h."
  },
];

const stats = [
  { value: "+200", label: "TFE infirmiers rédigés" },
  { value: "4.9/5", label: "Note moyenne Superprof" },
  { value: "< 5%", label: "Taux de plagiat garanti" },
  { value: "72h", label: "Délai express possible" },
];

const temoignages = [
  {
    name: "Maïmouna T.",
    ifsi: "IFSI Paris 13",
    stars: 5,
    text: "J'avais un stage en réanimation et mon TFE à rendre en même temps. Babacar a rédigé mon cadre conceptuel sur la distance professionnelle en 6 jours. Mon jury a été bluffé. Note : 14/20."
  },
  {
    name: "Jalila M.",
    ifsi: "IFSI Lyon",
    stars: 5,
    text: "Je bloquais sur ma question de départ depuis 3 semaines. Après un échange WhatsApp de 20 minutes, tout était clair. Le TFE final était bien au-delà de mes attentes."
  },
  {
    name: "Emmanuella K.",
    ifsi: "IFSI Bordeaux",
    stars: 5,
    text: "Travail sérieux, discret et rendu dans les délais. Mon analyse d'entretiens était vraiment clinique et montrait une vraie réflexivité professionnelle. Je recommande sans hésitation."
  },
];

export function MemoireInfirmier() {
  useEffect(() => {
    document.title = "TFE Infirmier - Aide Rédaction & Accompagnement DEI | Rédacteur Mémoire";
    let m = document.querySelector('meta[name="description"]');
    const content = "Aide experte pour votre TFE Infirmier (DEI). Cadre conceptuel, analyse des entretiens, situation d'appel. Rédacteurs soignants diplômés. Devis gratuit 24h.";
    if (m) m.setAttribute("content", content);
    else {
      const el = document.createElement("meta");
      el.name = "description";
      el.content = content;
      document.head.appendChild(el);
    }
  }, []);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-20 w-60 h-60 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary text-sm font-semibold mb-5">
            <AlertCircle size={15} />
            Service spécialisé IFSI — Experts paramédicaux
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mb-5 leading-tight"
          >
            Aide à la rédaction de votre{" "}
            <span className="text-secondary italic">TFE Infirmier</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-base md:text-xl text-white/80 max-w-2xl mx-auto mb-4"
          >
            Les stages en IFSI ne vous laissent pas le temps de tout faire. Nos experts paramédicaux rédigent votre TFE — cadre conceptuel, analyse, conclusion — avec la rigueur qu'attendent vos jurys.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-3 mt-8"
          >
            <Link
              href="/contact?service=TFE Infirmier"
              className="px-6 py-4 rounded-xl bg-secondary text-primary font-bold text-base text-center hover:bg-white transition-all flex items-center justify-center gap-2 group"
            >
              Devis gratuit en 24h
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/33661956495?text=Bonjour%2C%20j%27ai%20besoin%20d%27aide%20pour%20mon%20TFE%20infirmier"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-[#25D366] text-white font-bold text-base text-center hover:bg-[#1ebe5d] transition-all flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              WhatsApp direct
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-secondary/10 py-8 md:py-10 border-y border-secondary/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-2xl md:text-3xl font-display font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO — Pourquoi le TFE est difficile ── */}
      <section className="py-14 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6 text-center">
            Pourquoi le TFE infirmier est <span className="text-secondary">si difficile à rédiger</span> ?
          </h2>
          <div className="prose prose-lg text-muted-foreground leading-relaxed space-y-4 text-sm md:text-base">
            <p>
              Le Travail de Fin d'Études infirmier est l'épreuve finale avant l'obtention du{" "}
              <strong className="text-primary">Diplôme d'État Infirmier (DEI)</strong>. Sur le papier, c'est une "initiation à la démarche de recherche" — en pratique, c'est bien plus complexe que les mémoires classiques.
            </p>
            <p>
              La structure imposée par l'IFSI est très spécifique : partir d'une <strong className="text-primary">situation d'appel vécue en stage</strong>, formuler une question de départ, construire un cadre conceptuel avec des auteurs reconnus (Collière, Hesbeen, Watson, Nightingale…), enquêter auprès d'IDE terrain, puis analyser les résultats en les croisant avec la théorie.
            </p>
            <p>
              Le problème ? Vous devez rédiger ce travail de 40 à 80 pages <strong className="text-primary">en plein milieu de vos stages cliniques</strong>. Le manque de temps, la fatigue des gardes et la pression des jurys rendent cet exercice épuisant pour des milliers d'étudiants en IFSI chaque année.
            </p>
            <p>
              C'est exactement là que nous intervenons. Nos rédacteurs ne sont pas des généralistes — ce sont des <strong className="text-primary">professionnels soignants</strong> (cadres de santé, IDE avec Master Sciences Infirmières) qui connaissent la méthodologie imposée par vos formateurs.
            </p>
          </div>
        </div>
      </section>

      {/* ── LES 5 ÉTAPES DU TFE ── */}
      <section className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3 text-center">
            Nous rédigeons les 5 parties de votre TFE
          </h2>
          <p className="text-center text-muted-foreground mb-10 md:mb-14 text-sm md:text-base">
            Chaque partie peut être commandée séparément ou en package complet.
          </p>
          <div className="space-y-4 md:space-y-5">
            {etapesTFE.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 md:gap-6 bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary text-white flex items-center justify-center font-display font-bold text-lg">
                  {e.num}
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base md:text-lg mb-1">{e.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOS SERVICES ── */}
      <section className="py-14 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3 text-center">
            Nos prestations pour votre TFE Infirmier
          </h2>
          <p className="text-center text-muted-foreground mb-10 md:mb-14 text-sm md:text-base">
            Choisissez la partie que vous souhaitez nous confier — ou le TFE complet.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-secondary/30 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                  {s.icon}
                </div>
                <h3 className="font-bold text-primary mb-2 text-base">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ÉTUDIANTS INFIRMIERS ── */}
      <section className="py-14 md:py-20 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-3 text-center">
            Ce que disent nos étudiantes infirmières
          </h2>
          <p className="text-center text-white/70 mb-10 md:mb-14 text-sm md:text-base">
            Tous issus d'IFSI français, tous diplômés.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7">
            {temoignages.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 md:p-6 border border-white/20"
              >
                <div className="flex mb-3">
                  {Array(t.stars).fill(0).map((_, j) => (
                    <Star key={j} size={16} className="text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-white/85 text-sm leading-relaxed italic mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-white/60 text-xs">{t.ifsi}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESSUS ── */}
      <section className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3 text-center">
            Comment ça se passe ?
          </h2>
          <p className="text-center text-muted-foreground mb-10 text-sm md:text-base">Simple, rapide et 100% confidentiel.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {[
              { step: "1", label: "Contactez-nous", detail: "WhatsApp ou formulaire — réponse sous 24h" },
              { step: "2", label: "Devis gratuit", detail: "Devis personnalisé selon vos parties et délais" },
              { step: "3", label: "Rédaction", detail: "Votre expert soignant commence immédiatement" },
              { step: "4", label: "Livraison", detail: "Document livré avec révisions incluses" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 rounded-full bg-secondary text-primary font-display font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-secondary/30">
                  {s.step}
                </div>
                <h3 className="font-bold text-primary mb-1 text-sm md:text-base">{s.label}</h3>
                <p className="text-muted-foreground text-xs md:text-sm">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-14 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-10 text-center">
            Questions fréquentes — TFE Infirmier
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <h3 className="font-bold text-primary mb-2 flex items-start gap-3 text-sm md:text-base">
                  <MessageCircle size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                  {f.q}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed ml-7">{f.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-16 md:py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="max-w-3xl mx-auto px-4 relative z-10 text-center">
          <Shield size={40} className="text-secondary mx-auto mb-6 opacity-80" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Votre TFE entre de bonnes mains
          </h2>
          <p className="text-base md:text-lg text-white/80 mb-8">
            Devis gratuit et confidentiel sous 24h. Acompte 30% à la commande, solde à la livraison.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact?service=TFE Infirmier"
              className="px-7 py-4 rounded-xl bg-secondary text-primary font-bold text-base inline-flex items-center justify-center gap-2 hover:bg-white transition-all group"
            >
              Obtenir mon devis gratuit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/33661956495?text=Bonjour%2C%20j%27ai%20besoin%20d%27aide%20pour%20mon%20TFE%20infirmier"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-[#25D366] text-white font-bold text-base inline-flex items-center justify-center gap-2 hover:bg-[#1ebe5d] transition-all"
            >
              <Phone size={18} />
              WhatsApp — Réponse rapide
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
