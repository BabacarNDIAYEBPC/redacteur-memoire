import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireRH() {
  const intro = (
    <>
      <p>
        La rédaction d'un mémoire en Ressources Humaines (Master RH, École de commerce, IAE) exige une compréhension approfondie des enjeux humains, juridiques et stratégiques de l'entreprise. Ce travail doit souvent concilier une approche académique rigoureuse avec une forte dimension opérationnelle.
      </p>
      <p>
        Les thématiques RH évoluent rapidement : qualité de vie au travail (QVT), marque employeur, digitalisation des RH, gestion des talents, ou encore télétravail. Votre mémoire doit refléter votre capacité à appréhender ces mutations et à proposer des solutions innovantes à des problématiques concrètes.
      </p>
      <p>
        Que vous bloquiez sur la revue de littérature (droit du travail, sociologie des organisations, management), sur l'analyse de vos entretiens qualitatifs, ou sur la formulation de vos préconisations RH, nos experts sont là pour vous soutenir.
      </p>
      <p>
        Confiez votre projet à des rédacteurs spécialisés en management des ressources humaines pour garantir un mémoire structuré, pertinent et prêt à convaincre votre jury.
      </p>
    </>
  );

  const services = [
    {
      title: "Choix du sujet et problématique RH",
      description: "Identification d'un sujet d'actualité, pertinent pour votre entreprise d'accueil et validation académique de la problématique."
    },
    {
      title: "Revue de littérature pluridisciplinaire",
      description: "Synthèse des concepts clés en sociologie, droit, psychologie du travail et management des RH."
    },
    {
      title: "Méthodologie qualitative / quantitative",
      description: "Aide à la conception de guides d'entretien avec les collaborateurs/managers ou élaboration de questionnaires de climat social."
    },
    {
      title: "Analyse des données terrain",
      description: "Traitement des données récoltées, analyse thématique des discours et mise en perspective avec la théorie."
    },
    {
      title: "Préconisations RH et plan d'action",
      description: "Formulation de recommandations opérationnelles, chiffrées et réalistes, apportant une réelle valeur ajoutée à l'entreprise."
    },
    {
      title: "Mise en page et relecture",
      description: "Correction de style, vérification orthographique et mise aux normes académiques de la bibliographie."
    }
  ];

  const faqs = [
    {
      question: "Mon mémoire a une forte composante en Droit Social, vos rédacteurs ont-ils ces compétences ?",
      answer: "Oui, nous sélectionnons le profil du rédacteur en fonction des dominantes de votre sujet. Si votre mémoire porte sur les relations sociales ou le droit du travail, un expert avec un bagage juridique sera affecté à votre projet."
    },
    {
      question: "Comment gérer la confidentialité vis-à-vis de mon entreprise d'alternance ?",
      answer: "C'est une question courante en RH. Nous pouvons rédiger l'intégralité du mémoire en anonymisant l'entreprise (nom, secteur précis, données financières), et vous signer un accord de non-divulgation (NDA)."
    },
    {
      question: "Pouvez-vous reprendre un mémoire que j'ai déjà commencé ?",
      answer: "Absolument. C'est notre service de 'Rédaction partielle' ou de 'Coaching'. Nous pouvons auditer ce que vous avez fait, corriger la trajectoire et rédiger les parties manquantes (souvent la partie empirique et les recommandations)."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire RH - Aide Rédaction Master Ressources Humaines | Rédacteur Mémoire"
      metaDescription="Aide experte à la rédaction de mémoire en Ressources Humaines (Master, IAE). Stratégie RH, QVT, droit social. Qualité garantie et zéro plagiat."
      h1="Aide à la rédaction de mémoire en"
      type="Ressources Humaines"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
