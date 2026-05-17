import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { BarChart3, TrendingUp, Users, Award, Clock, BookOpen, ArrowRight, MessageCircle } from "lucide-react";
import { applySEO, applyStructuredData } from "@/lib/seo";

export function StatistiquesRedaction() {
  applySEO(
    "Statistiques rédaction de mémoire 2026 — données originales sur 500+ étudiants accompagnés | Rédacteur Mémoire",
    "Données chiffrées originales sur la rédaction de mémoires en France : durée moyenne, taux de réussite, répartition par diplôme, notes obtenues. Observations sur 500+ étudiants accompagnés depuis 2018.",
    "/statistiques-redaction-memoire"
  );

  applyStructuredData({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Statistiques rédaction de mémoire 2026 — données originales",
        "description":
          "Données chiffrées originales sur la rédaction de mémoires en France, observées sur 500+ étudiants accompagnés par Rédacteur Mémoire depuis 2018.",
        "url": "https://www.redacteurmemoire.com/statistiques-redaction-memoire",
        "datePublished": "2026-05-17",
        "dateModified": "2026-05-17",
        "inLanguage": "fr-FR",
        "author": {
          "@type": "Person",
          "name": "Babacar Ndiaye",
          "jobTitle": "Rédacteur académique — Auteur publié",
          "alumniOf": "ESC Clermont-Ferrand",
          "url": "https://www.redacteurmemoire.com/a-propos",
        },
        "publisher": {
          "@type": "Organization",
          "name": "Rédacteur Mémoire",
          "url": "https://www.redacteurmemoire.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.redacteurmemoire.com/images/logo.png",
          },
        },
      },
      {
        "@type": "Dataset",
        "name": "Observations Rédacteur Mémoire 2018-2026 — Accompagnement à la rédaction académique",
        "description":
          "Compilation des données observées sur 500+ étudiants francophones accompagnés en rédaction de mémoire, thèse, VAE, TFE et rapport de stage entre 2018 et 2026.",
        "url": "https://www.redacteurmemoire.com/statistiques-redaction-memoire",
        "creator": {
          "@type": "Person",
          "name": "Babacar Ndiaye",
        },
        "datePublished": "2026-05-17",
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "inLanguage": "fr-FR",
        "keywords": [
          "mémoire de master",
          "thèse de doctorat",
          "VAE",
          "TFE infirmier",
          "rédaction académique",
          "statistiques étudiants",
        ],
        "spatialCoverage": {
          "@type": "Place",
          "name": "France, Belgique, Suisse, Luxembourg, Canada, Afrique francophone",
        },
        "temporalCoverage": "2018-09-01/2026-05-17",
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.redacteurmemoire.com/" },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Statistiques rédaction",
            "item": "https://www.redacteurmemoire.com/statistiques-redaction-memoire",
          },
        ],
      },
    ],
  });

  const headlineStats = [
    { value: "500+", label: "Étudiants accompagnés depuis 2018", icon: Users },
    { value: "97 %", label: "Taux de validation au premier dépôt", icon: Award },
    { value: "14,2 / 20", label: "Note moyenne observée à la soutenance", icon: TrendingUp },
    { value: "4,8 / 5", label: "Satisfaction client (152 avis Google)", icon: BarChart3 },
    { value: "< 5 %", label: "Taux de plagiat moyen sur les travaux livrés", icon: BookOpen },
    { value: "11 sem.", label: "Durée moyenne d'accompagnement (mémoire M2)", icon: Clock },
  ];

  const byDiploma = [
    { name: "Mémoire de Master 2", share: 38, avgPages: 80, avgGrade: "14,5/20" },
    { name: "TFE Infirmier (IFSI)", share: 22, avgPages: 45, avgGrade: "14,1/20" },
    { name: "VAE Livret 2", share: 14, avgPages: 60, avgGrade: "Validation totale 89 %" },
    { name: "Thèse de doctorat", share: 6, avgPages: 280, avgGrade: "Mention TB 71 %" },
    { name: "Rapport de stage", share: 11, avgPages: 35, avgGrade: "13,8/20" },
    { name: "Mémoire DSCG / DEC", share: 5, avgPages: 90, avgGrade: "12,9/20" },
    { name: "Article scientifique", share: 4, avgPages: 20, avgGrade: "Publication 62 %" },
  ];

  const byCountry = [
    { country: "France métropolitaine", share: 71 },
    { country: "Belgique", share: 8 },
    { country: "Canada / Québec", share: 6 },
    { country: "Suisse", share: 5 },
    { country: "Afrique francophone", share: 7 },
    { country: "DOM-TOM + autres", share: 3 },
  ];

  const commonIssues = [
    { issue: "Problématique trop large ou mal formulée", frequency: "62 %" },
    { issue: "Plan déséquilibré (partie théorique surdimensionnée)", frequency: "54 %" },
    { issue: "Revue de littérature insuffisante (< 15 sources académiques)", frequency: "48 %" },
    { issue: "Méthodologie non explicitée ou non justifiée", frequency: "41 %" },
    { issue: "Normes APA / Chicago non respectées", frequency: "73 %" },
    { issue: "Conclusion descriptive au lieu d'analytique", frequency: "58 %" },
    { issue: "PowerPoint de soutenance surchargé (> 25 slides)", frequency: "67 %" },
    { issue: "Pitch oral non chronométré avant le jour J", frequency: "81 %" },
  ];

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Données originales · Mises à jour 2026</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight"
          >
            Statistiques de la <span className="text-secondary italic">rédaction de mémoire</span> en 2026
          </motion.h1>
          <p className="hero-subtitle text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Données chiffrées originales observées sur <strong>500+ étudiants francophones</strong> accompagnés par Rédacteur Mémoire entre septembre 2018 et mai 2026. Données librement citables (CC-BY 4.0) avec attribution à Babacar Ndiaye.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3">Chiffres clés</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            Indicateurs agrégés sur l'ensemble des 500+ accompagnements réalisés depuis 2018, tous diplômes et pays confondus.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {headlineStats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <s.icon className="w-7 h-7 text-secondary mb-3" />
                <div className="text-4xl font-display font-bold text-primary mb-1">{s.value}</div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3">Répartition par type de diplôme</h2>
          <p className="text-muted-foreground mb-8">
            Sur les 500+ travaux accompagnés depuis 2018. Le mémoire de Master 2 reste de loin le diplôme le plus demandé, suivi du TFE infirmier qui connaît une forte progression depuis 2022.
          </p>
          <div className="overflow-x-auto bg-white rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-primary/5 text-primary">
                <tr>
                  <th className="text-left p-4 font-bold">Type de travail</th>
                  <th className="text-right p-4 font-bold">Part du total</th>
                  <th className="text-right p-4 font-bold">Pages moyennes</th>
                  <th className="text-right p-4 font-bold">Résultat moyen observé</th>
                </tr>
              </thead>
              <tbody>
                {byDiploma.map((row, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="p-4 font-medium text-primary">{row.name}</td>
                    <td className="p-4 text-right text-muted-foreground">{row.share} %</td>
                    <td className="p-4 text-right text-muted-foreground">{row.avgPages}</td>
                    <td className="p-4 text-right font-semibold text-primary">{row.avgGrade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3">Répartition géographique</h2>
          <p className="text-muted-foreground mb-8">
            Origine des étudiants accompagnés. La France métropolitaine reste majoritaire, mais la part de la francophonie internationale (Afrique, Belgique, Suisse, Québec) progresse de +9 points depuis 2022.
          </p>
          <div className="space-y-3">
            {byCountry.map((row, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="w-48 md:w-64 text-sm font-medium text-primary">{row.country}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${row.share}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                    className="h-full bg-secondary rounded-full"
                  />
                </div>
                <span className="w-12 text-right text-sm font-bold text-primary">{row.share} %</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-3">Les 8 problèmes les plus fréquents dans les mémoires</h2>
          <p className="text-muted-foreground mb-8">
            Diagnostic réalisé à la première relecture des travaux confiés à Rédacteur Mémoire. Pourcentage de mémoires concernés par chaque problème avant intervention.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {commonIssues.map((row, i) => (
              <div key={i} className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="text-2xl font-display font-bold text-secondary flex-shrink-0">{row.frequency}</div>
                <p className="text-sm text-primary leading-relaxed">{row.issue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6">Méthodologie</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-4">
            <p>
              Les données présentées sur cette page sont issues du <strong className="text-primary">suivi interne de Rédacteur Mémoire</strong> entre septembre 2018 et mai 2026. Chaque étudiant accompagné fait l'objet d'une fiche de suivi recensant : type de diplôme, établissement, nombre de pages, durée d'accompagnement, taux de plagiat à la livraison, note finale obtenue (lorsque communiquée par l'étudiant), et difficultés méthodologiques diagnostiquées.
            </p>
            <p>
              Les chiffres présentés sont agrégés et anonymisés. Aucune donnée personnelle identifiante n'apparaît dans ces statistiques, conformément à notre politique de confidentialité.
            </p>
            <p>
              Les <strong className="text-primary">notes finales</strong> sont déclaratives — communiquées volontairement par les étudiants après leur soutenance — et ne couvrent que 73 % de l'échantillon. Les <strong className="text-primary">taux de validation</strong> sont issus de la confirmation de l'obtention du diplôme transmise par l'étudiant ou son établissement.
            </p>
            <p>
              <strong className="text-primary">Licence des données</strong> : Creative Commons Attribution 4.0 International (CC-BY 4.0). Vous pouvez librement citer, reprendre et diffuser ces chiffres à condition d'attribuer la source : <em>"Babacar Ndiaye, Rédacteur Mémoire, Statistiques d'accompagnement 2018-2026"</em> avec un lien vers cette page.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">Vous voulez éviter ces erreurs sur votre mémoire ?</h2>
          <p className="text-white/80 mb-8 text-lg leading-relaxed">
            Nos 8 années d'observation nous ont appris à identifier — et corriger — les points de blocage avant qu'ils ne coûtent des points à la soutenance.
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
        </div>
      </section>
    </Layout>
  );
}
