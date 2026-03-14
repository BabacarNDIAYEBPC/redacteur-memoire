import { MemoireTemplate } from "./MemoireTemplate";

export function MemoirePsychologie() {
  const intro = (
    <>
      <p>
        La rédaction d'un mémoire en psychologie (clinique, du développement, sociale, du travail, ou cognitive) est un exercice académique particulièrement exigeant. Il nécessite une rigueur scientifique absolue, une parfaite maîtrise des concepts psychologiques et le respect strict des normes de publication, notamment les normes APA.
      </p>
      <p>
        L'étudiant doit démontrer sa capacité à mener une recherche clinique ou expérimentale, à formuler des hypothèses, à choisir la bonne méthodologie d'évaluation et à analyser finement les résultats, tout en conservant une posture éthique et déontologique irréprochable.
      </p>
      <p>
        Face à la complexité de l'exercice et à la densité de la littérature scientifique (souvent en anglais), Rédacteur Mémoire met à votre disposition des spécialistes en psychologie, titulaires d'un Master 2 ou d'un Doctorat.
      </p>
      <p>
        Nous vous accompagnons dans la structuration de votre pensée, la rédaction de votre cadre théorique, l'analyse de vos cas cliniques ou de vos données statistiques, afin de vous garantir un mémoire de haute volée.
      </p>
    </>
  );

  const services = [
    {
      title: "Revue de question",
      description: "Recherche et synthèse de la littérature scientifique (articles indexés, recherches récentes) pour bâtir un cadre théorique robuste."
    },
    {
      title: "Méthodologie de recherche",
      description: "Aide au choix et à la description du protocole de recherche : population, échelles d'évaluation, tests psychométriques."
    },
    {
      title: "Traitement statistique",
      description: "Accompagnement dans l'analyse de vos données quantitatives (logiciels type SPSS, Jamovi) ou qualitatives (analyse thématique de discours)."
    },
    {
      title: "Analyse clinique",
      description: "Aide à la structuration et à la rédaction des vignettes cliniques, en veillant à la pertinence des liens théorie-pratique."
    },
    {
      title: "Mise aux normes APA",
      description: "Correction intégrale de la présentation, des citations intra-textuelles et de la bibliographie selon la dernière édition des normes APA."
    },
    {
      title: "Relecture approfondie",
      description: "Vérification orthographique, syntaxique et stylistique pour garantir une expression scientifique précise et nuancée."
    }
  ];

  const faqs = [
    {
      question: "Vos rédacteurs connaissent-ils les spécificités de la psychologie clinique vs psychologie du travail ?",
      answer: "Oui, nous assignons toujours votre projet à un rédacteur dont la spécialité correspond à votre domaine d'études. Un mémoire clinique, centré sur des cas, sera traité par un psychologue clinicien, tandis qu'un mémoire en psychologie sociale sera pris en charge par un expert du domaine."
    },
    {
      question: "Fournissez-vous l'analyse statistique sous SPSS ?",
      answer: "Nous pouvons tout à fait vous aider à réaliser les traitements statistiques (Anova, corrélations, régressions) et surtout, à rédiger l'interprétation de ces résultats de manière claire et académique."
    },
    {
      question: "Garantissez-vous l'anonymat des patients dans le mémoire ?",
      answer: "Absolument. Nous respectons le code de déontologie. Toute donnée ou vignette clinique qui nous est transmise doit être préalablement anonymisée par vos soins, et nous veillons scrupuleusement à ce qu'aucune identification ne soit possible dans la rédaction finale."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Psychologie - Aide Rédaction | Rédacteur Mémoire"
      metaDescription="Aide experte pour la rédaction de mémoire en psychologie clinique, sociale ou cognitive. Analyse de cas, normes APA, statistiques. Devis gratuit."
      h1="Aide à la rédaction de mémoire en"
      type="Psychologie"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
