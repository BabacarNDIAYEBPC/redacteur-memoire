import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireMarketing() {
  const intro = (
    <>
      <p>
        Le mémoire de Master en Marketing, Communication ou Marketing Digital demande une approche équilibrée entre théories académiques et applications opérationnelles. Il s'agit de démontrer votre capacité à analyser un marché, comprendre les comportements des consommateurs et proposer des recommandations stratégiques viables.
      </p>
      <p>
        La principale difficulté réside souvent dans la réalisation de l'étude empirique (étude qualitative par entretiens ou quantitative via un questionnaire) et dans l'analyse de ces résultats pour valider ou infirmer vos hypothèses de recherche.
      </p>
      <p>
        Que votre sujet porte sur le marketing d'influence, le comportement du consommateur, la stratégie de marque ou l'e-commerce, nos experts vous accompagnent pour structurer une réflexion innovante et pertinente.
      </p>
      <p>
        Grâce à notre service de rédaction, vous obtiendrez un document final professionnel, méthodologiquement irréprochable et prêt à être soutenu devant votre jury académique.
      </p>
    </>
  );

  const services = [
    {
      title: "Élaboration du cadre théorique",
      description: "Construction d'une revue de littérature solide s'appuyant sur les auteurs de référence et les concepts fondamentaux du marketing."
    },
    {
      title: "Création des outils d'enquête",
      description: "Aide à la rédaction des guides d'entretien qualitatifs ou des questionnaires quantitatifs pertinents pour votre étude."
    },
    {
      title: "Analyse des résultats",
      description: "Traitement des données récoltées, analyse des tris croisés et interprétation des résultats pour répondre à votre problématique."
    },
    {
      title: "Recommandations stratégiques",
      description: "Formulation de préconisations managériales concrètes, logiques et applicables, déduites de votre recherche."
    },
    {
      title: "Rédaction complète",
      description: "Prise en charge de la rédaction de tout ou partie de votre mémoire de marketing, avec un style clair et académique."
    },
    {
      title: "Mise en page visuelle",
      description: "En marketing, la forme compte. Nous soignons la mise en page de votre mémoire pour qu'il soit attractif et professionnel."
    }
  ];

  const faqs = [
    {
      question: "Réalisez-vous vous-même les entretiens ou la passation des questionnaires ?",
      answer: "Non, la récolte des données brutes (faire passer les questionnaires, réaliser les interviews) reste à votre charge. En revanche, nous créons les outils d'enquête et nous nous chargeons de l'analyse et du traitement des données que vous nous fournissez."
    },
    {
      question: "Pouvez-vous m'aider uniquement sur la partie empirique ?",
      answer: "Oui, si vous avez déjà rédigé votre revue de littérature, nous pouvons nous concentrer uniquement sur la partie méthodologique, l'analyse des résultats et la conclusion de votre mémoire."
    },
    {
      question: "Quels types de sujets marketing traitez-vous ?",
      answer: "Nous couvrons tous les domaines : marketing digital, marketing stratégique, comportement du consommateur, marketing du luxe, B2B, marketing sensoriel, communication d'entreprise, etc."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Marketing - Aide Rédaction Master Marketing | Rédacteur Mémoire"
      metaDescription="Aide experte pour la rédaction de votre mémoire en Marketing et Communication. Revue de littérature, étude empirique et recommandations. Devis gratuit."
      h1="Aide à la rédaction de mémoire en"
      type="Marketing"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
