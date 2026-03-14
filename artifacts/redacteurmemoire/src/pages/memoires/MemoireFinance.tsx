import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireFinance() {
  const intro = (
    <>
      <p>
        La rédaction d'un mémoire en finance (Master CCA, Master Finance d'Entreprise, Finance de Marché, MBA) exige une maîtrise parfaite des concepts techniques, une capacité d'analyse quantitative pointue et une compréhension aiguë des enjeux économiques contemporains.
      </p>
      <p>
        Ce travail de recherche doit souvent s'appuyer sur des données financières réelles, des modélisations complexes ou des analyses empiriques rigoureuses. Qu'il s'agisse de finance de marché, de contrôle de gestion, d'audit, de fusions-acquisitions ou de finance d'entreprise, la précision et la méthodologie sont vos meilleurs alliés.
      </p>
      <p>
        Notre équipe d'experts financiers académiques vous propose un accompagnement sur-mesure pour vous aider à surmonter les difficultés liées au traitement des données, à la structuration de votre pensée ou simplement au manque de temps.
      </p>
      <p>
        Nous vous aidons à produire un mémoire de haut niveau, qui allie pertinence théorique et application pratique, afin de valider brillamment votre diplôme et de valoriser votre profil sur le marché du travail.
      </p>
    </>
  );

  const services = [
    {
      title: "Choix du sujet et Problématique",
      description: "Identification d'un sujet novateur et pertinent en lien avec l'actualité financière et élaboration d'une problématique forte."
    },
    {
      title: "Revue de littérature spécialisée",
      description: "Synthèse des articles académiques fondamentaux et des publications professionnelles pertinentes en finance (français et anglais)."
    },
    {
      title: "Aide au traitement de données",
      description: "Soutien méthodologique pour la collecte, le traitement et l'analyse de données financières quantitatives (Excel, VBA, bases de données)."
    },
    {
      title: "Rédaction structurée",
      description: "Écriture claire, précise et argumentée des parties théoriques et pratiques de votre mémoire de finance."
    },
    {
      title: "Mise en forme des annexes",
      description: "Présentation professionnelle des tableaux, graphiques, bilans et autres modélisations financières en annexes."
    },
    {
      title: "Correction et Relecture",
      description: "Révision minutieuse pour assurer une syntaxe irréprochable et un vocabulaire technique parfaitement maîtrisé."
    }
  ];

  const faqs = [
    {
      question: "Pouvez-vous rédiger un mémoire en finance de marché nécessitant des calculs complexes ?",
      answer: "Oui, nos rédacteurs spécialisés en finance possèdent de solides compétences quantitatives. Ils peuvent vous accompagner sur des sujets impliquant des modélisations, des calculs de risques ou des analyses de portefeuilles."
    },
    {
      question: "Rédigez-vous également en anglais ?",
      answer: "Tout à fait. La littérature financière étant majoritairement anglophone, nombre de masters exigent une rédaction en anglais. Nous disposons de rédacteurs bilingues experts dans le domaine académique."
    },
    {
      question: "Garantissez-vous la confidentialité des données si mon mémoire porte sur mon entreprise d'alternance ?",
      answer: "C'est une priorité absolue. Nous mettons en place des accords de non-divulgation (NDA) et pouvons anonymiser l'ensemble des données sensibles (noms, chiffres exacts) selon les recommandations de votre école."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Finance - Aide Rédaction Master Finance | Rédacteur Mémoire"
      metaDescription="Aide professionnelle à la rédaction de mémoire en finance, audit et contrôle de gestion. Experts diplômés, garantie anti-plagiat. Devis gratuit."
      h1="Aide à la rédaction de mémoire"
      type="Finance"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
