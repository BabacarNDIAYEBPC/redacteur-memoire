import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireCommunication() {
  const intro = (
    <>
      <p>
        Le mémoire en Communication (Master en école de communication, CELSA, EFAP, universités) nécessite une compréhension fine des nouveaux enjeux médiatiques, digitaux et sociétaux. Il doit démontrer votre capacité à analyser une stratégie de communication globale et à en décrypter les impacts.
      </p>
      <p>
        Que votre sujet aborde la communication de crise, l'influence sur les réseaux sociaux, la communication RSE, la marque employeur ou l'événementiel, le défi principal réside dans l'alliance d'une pensée critique théorique (sémiologie, sociologie des médias) avec des recommandations professionnelles directement applicables (audit, stratégie, KPIs).
      </p>
      <p>
        Nos experts en sciences de l'information et de la communication vous accompagnent pour structurer votre propos. Ils vous aident à bâtir un cadre analytique pertinent et à proposer une méthodologie solide (analyse sémiologique d'images, audit d'e-réputation, enquêtes de réception).
      </p>
      <p>
        Faites la différence devant votre jury avec un mémoire au style rédactionnel impeccable, parfaitement documenté et visuellement professionnel.
      </p>
    </>
  );

  const services = [
    {
      title: "Cadrage du sujet et Problématique",
      description: "Validation d'un angle de recherche novateur et pertinent vis-à-vis des tendances actuelles de la communication."
    },
    {
      title: "Revue de littérature SIC",
      description: "Synthèse des auteurs de référence en Sciences de l'Information et de la Communication (SIC) et des concepts sociologiques."
    },
    {
      title: "Méthodologie d'analyse",
      description: "Accompagnement pour l'analyse sémiologique (corpus d'images, discours de marque) ou l'étude de réception (entretiens, questionnaires)."
    },
    {
      title: "Audit et recommandations stratégiques",
      description: "Aide à la formulation d'un plan de communication concret, innovant et budgétisé, découlant de vos recherches."
    },
    {
      title: "Rédaction soignée",
      description: "Une rédaction au style fluide, percutant et académique, reflétant les qualités rédactionnelles attendues d'un futur communicant."
    },
    {
      title: "Mise en page créative",
      description: "Pour un mémoire en communication, la forme est aussi importante que le fond. Nous assurons une mise en page esthétique et professionnelle."
    }
  ];

  const faqs = [
    {
      question: "Mon mémoire porte sur l'analyse de publications Instagram. Pouvez-vous m'aider ?",
      answer: "Oui, nous maîtrisons les méthodologies d'analyse des réseaux sociaux (analyse de contenu, netnographie, étude de l'engagement) qui sont très demandées dans les mémoires de communication digitale."
    },
    {
      question: "Fournissez-vous également le support PowerPoint pour la soutenance ?",
      answer: "En communication, la présentation orale (le 'pitch') est cruciale. Nous pouvons concevoir un support de présentation (PPT ou Canva) esthétique, synthétique et percutant pour votre soutenance."
    },
    {
      question: "Pouvez-vous réaliser une revue de littérature si j'ai déjà défini ma problématique ?",
      answer: "Tout à fait. Nous proposons des services à la carte. Si vous manquez de temps pour lire des dizaines d'ouvrages, nous rédigeons votre cadre théorique (Partie 1) en nous basant sur votre problématique."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Communication - Aide Rédaction Master | Rédacteur Mémoire"
      metaDescription="Aide spécialisée pour la rédaction de votre mémoire en communication, marketing digital et médias. Expertise académique et professionnelle. Devis gratuit."
      h1="Aide à la rédaction de mémoire en"
      type="Communication"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
