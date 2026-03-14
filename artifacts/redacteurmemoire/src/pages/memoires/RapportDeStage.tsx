import { MemoireTemplate } from "./MemoireTemplate";

export function RapportDeStage() {
  const intro = (
    <>
      <p>
        Le rapport de stage est souvent le premier exercice d'écriture professionnelle auquel sont confrontés les étudiants (Licence, BTS, BUT, ou première année de Master). Bien qu'il soit moins orienté vers la recherche théorique qu'un mémoire, il exige néanmoins une grande rigueur dans la présentation de l'entreprise, l'analyse des missions confiées et le bilan critique de l'expérience.
      </p>
      <p>
        Un bon rapport de stage ne se contente pas de lister des tâches (le fameux \"rapport journal de bord\"). Il doit mettre en perspective vos missions avec votre formation, analyser le fonctionnement de l'organisation et démontrer votre prise de recul professionnelle.
      </p>
      <p>
        Que vous manquiez de temps pour rédiger, que vous ayez des difficultés à structurer vos idées ou à formuler un bilan personnel pertinent, Rédacteur Mémoire vous accompagne pour valoriser au mieux votre expérience en entreprise.
      </p>
      <p>
        Nous transformons vos notes de stage en un document professionnel, fluide et structuré, garantissant une excellente note et laissant une impression positive à votre jury ainsi qu'à votre tuteur en entreprise.
      </p>
    </>
  );

  const services = [
    {
      title: "Structuration du plan",
      description: "Élaboration d'un plan logique et équilibré : présentation du secteur, de l'entreprise, analyse des missions et bilan critique."
    },
    {
      title: "Présentation de l'environnement",
      description: "Rédaction d'une analyse macro/microéconomique de l'entreprise (SWOT, PESTEL, organigramme) claire et synthétique."
    },
    {
      title: "Valorisation des missions",
      description: "Mise en valeur de vos réalisations, des compétences acquises et des difficultés surmontées de manière analytique et professionnelle."
    },
    {
      title: "Bilan critique et personnel",
      description: "Aide à la rédaction de la conclusion et du bilan personnel, démontrant votre maturité et votre projet professionnel futur."
    },
    {
      title: "Correction et Relecture",
      description: "Éradication des fautes d'orthographe, amélioration de la syntaxe et du vocabulaire professionnel."
    },
    {
      title: "Mise en page soignée",
      description: "Création de la page de garde, sommaire automatique, intégration des annexes et présentation visuelle professionnelle."
    }
  ];

  const faqs = [
    {
      question: "Quelle est la différence entre un rapport de stage et un mémoire ?",
      answer: "Le rapport de stage est descriptif et analytique par rapport à une expérience vécue (l'entreprise, vos tâches, votre bilan). Le mémoire, en revanche, part d'une problématique générale pour développer une véritable recherche théorique et empirique."
    },
    {
      question: "Pouvez-vous rédiger mon rapport de stage si j'ai très peu de notes ?",
      answer: "Nous avons besoin d'un minimum d'informations sur vos missions réelles (ce que vous avez fait concrètement). Un entretien téléphonique d'une heure nous permet souvent de récolter la matière nécessaire pour rédiger l'intégralité du document."
    },
    {
      question: "Les délais de livraison sont-ils rapides pour un rapport de stage ?",
      answer: "Oui. Contrairement à un mémoire ou une thèse, un rapport de stage (généralement 20 à 40 pages) peut être rédigé dans des délais courts (1 à 2 semaines). Nous proposons également des options d'urgence en cas de besoin."
    }
  ];

  return (
    <MemoireTemplate
      title="Rapport de Stage - Aide Rédaction Professionnelle | Rédacteur Mémoire"
      metaDescription="Confiez la rédaction ou la correction de votre rapport de stage (Licence, BTS, Master) à nos experts. Valorisez votre expérience professionnelle. Devis gratuit."
      h1="Aide à la rédaction de votre"
      type="Rapport de Stage"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
