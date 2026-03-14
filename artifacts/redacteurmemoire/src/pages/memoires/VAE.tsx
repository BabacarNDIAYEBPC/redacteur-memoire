import { MemoireTemplate } from "./MemoireTemplate";

export function VAE() {
  const intro = (
    <>
      <p>
        La Validation des Acquis de l'Expérience (VAE) est une démarche exigeante permettant d'obtenir un diplôme certifié (du CAP au Master) grâce à votre expérience professionnelle. La clé du succès repose sur l'élaboration de vos dossiers : le Livret 1 (recevabilité) et surtout le Livret 2 (validation).
      </p>
      <p>
        Le Livret 2 est un document volumineux et complexe. Il ne s'agit pas d'un simple CV, mais d'une démonstration analytique de vos compétences. Vous devez décortiquer vos activités passées, prouver qu'elles correspondent parfaitement au référentiel du diplôme visé, et analyser votre propre pratique professionnelle avec le recul nécessaire.
      </p>
      <p>
        Beaucoup de candidats abandonnent en cours de route face à l'ampleur du travail de rédaction ou à la difficulté de "mettre en mots" des gestes professionnels devenus instinctifs.
      </p>
      <p>
        Notre équipe de spécialistes de la formation continue vous accompagne de A à Z. Nous vous aidons à extraire l'essence de votre expérience, à la théoriser et à rédiger un Livret 2 percutant qui saura convaincre le jury de validation.
      </p>
    </>
  );

  const services = [
    {
      title: "Analyse du référentiel diplôme",
      description: "Étude minutieuse du référentiel de certification pour cibler précisément les expériences de votre parcours à mettre en avant."
    },
    {
      title: "Aide au choix des situations",
      description: "Sélection stratégique des 3 à 5 activités/situations de travail les plus représentatives et pertinentes pour le Livret 2."
    },
    {
      title: "Accompagnement à l'explicitation",
      description: "Interviews avec nos experts pour vous aider à verbaliser vos actions, vos prises de décision et vos méthodes de travail."
    },
    {
      title: "Rédaction complète du Livret 2",
      description: "Prise en charge de la rédaction de vos situations professionnelles, avec un style clair, valorisant et adapté aux exigences du jury."
    },
    {
      title: "Mise en évidence des compétences",
      description: "Liaison explicite entre vos récits d'expérience et les blocs de compétences exigés par le diplôme ciblé."
    },
    {
      title: "Préparation à l'entretien oral",
      description: "Coaching intensif pour la soutenance de VAE : présentation de votre parcours, argumentation et simulation de l'entretien avec le jury."
    }
  ];

  const faqs = [
    {
      question: "Pouvez-vous rédiger mon Livret 2 sans que j'aie besoin d'écrire ?",
      answer: "Oui. Grâce à des entretiens téléphoniques approfondis ou des notes audios que vous nous fournissez, nos rédacteurs se chargent de l'écriture intégrale de votre Livret 2, en respectant fidèlement votre parcours et votre voix."
    },
    {
      question: "Quels types de diplômes VAE prenez-vous en charge ?",
      answer: "Nous accompagnons des candidats sur tous types de diplômes (Éducation Nationale, Titres RNCP, diplômes universitaires, diplômes d'État du secteur sanitaire et social comme le DEES, CAFERUIS, CAFDES...)."
    },
    {
      question: "Le coût de votre accompagnement peut-il être pris en charge par le CPF ?",
      answer: "En tant qu'agence d'aide à la rédaction indépendante, nos prestations ne sont pas directement éligibles au CPF. Cependant, de nombreux candidats nous financent sur fonds propres car notre accompagnement garantit un gain de temps considérable et sécurise l'obtention de leur diplôme."
    }
  ];

  return (
    <MemoireTemplate
      title="VAE - Aide Rédaction Dossier Validation Acquis | Rédacteur Mémoire"
      metaDescription="Accompagnement sur-mesure pour la rédaction de votre Livret 2 de VAE. Rédacteurs experts, valorisation de l'expérience, préparation oral. Devis gratuit."
      h1="Aide à la rédaction de votre dossier"
      type="VAE"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
