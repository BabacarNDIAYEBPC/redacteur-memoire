import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireEducateurSpecialise() {
  const intro = (
    <>
      <p>
        Le mémoire pour le Diplôme d'État d'Éducateur Spécialisé (DEES) ou d'Assistant de Service Social (DEASS) est un travail de réflexion clinique et professionnelle essentiel. Il marque la fin de votre formation et le début de votre identité professionnelle.
      </p>
      <p>
        Ce mémoire (Domaine de Compétence 1 et 2) vous demande de partir d'une situation de terrain (votre stage), d'en analyser les enjeux éducatifs et sociaux, et de mobiliser des concepts théoriques (sociologie, psychologie, sciences de l'éducation) pour donner du sens à votre pratique. L'implication personnelle (le "je" professionnel) y tient une place centrale.
      </p>
      <p>
        Rédiger ce type de document nécessite une grande prise de recul, souvent difficile à obtenir lorsqu'on est immergé dans l'action éducative au quotidien. Nos rédacteurs, familiers du travail social, vous accompagnent pour structurer votre pensée et mettre en mots votre posture professionnelle.
      </p>
      <p>
        Nous vous aidons à valoriser votre expérience de stage et à construire un argumentaire solide pour convaincre le jury du DEES de votre maturité professionnelle.
      </p>
    </>
  );

  const services = [
    {
      title: "Analyse des situations éducatives",
      description: "Aide à la sélection et à la narration (clinique) des situations vécues en stage qui serviront de base à votre réflexion."
    },
    {
      title: "Construction du questionnement",
      description: "Accompagnement pour passer du constat de terrain à la formulation d'une question centrale et d'une problématique de mémoire."
    },
    {
      title: "Apports théoriques ciblés",
      description: "Recherche et synthèse de concepts en sociologie, psychologie et pédagogie pour éclairer votre pratique éducative."
    },
    {
      title: "Rédaction et mise en récit",
      description: "Aide à la rédaction, en veillant au bon équilibre entre la description clinique, l'analyse théorique et le positionnement professionnel."
    },
    {
      title: "Correction bienveillante",
      description: "Relecture approfondie pour assurer une écriture fluide, sans jugement de valeur, respectant l'éthique du travail social."
    },
    {
      title: "Préparation de l'oral",
      description: "Coaching pour la soutenance orale : comment présenter votre parcours, défendre vos choix et répondre aux questions du jury."
    }
  ];

  const faqs = [
    {
      question: "Pouvez-vous rédiger mon mémoire DEES de A à Z ?",
      answer: "Le mémoire DEES étant très personnel (implication clinique), nous travaillons en étroite collaboration avec vous. Vous devez nous fournir la matière première (le récit de vos situations éducatives), et nous nous chargeons de la structurer, de l'analyser théoriquement et de la rédiger de manière académique."
    },
    {
      question: "Connaissez-vous les exigences de la réforme du diplôme ?",
      answer: "Oui, nos intervenants dans le champ du travail social se tiennent constamment informés des évolutions des référentiels de certification des diplômes d'État (DEES, DEASS, DEEJE)."
    },
    {
      question: "Le respect de l'anonymat des usagers est-il garanti ?",
      answer: "C'est une règle déontologique absolue. Nous exigeons que vous modifiiez les prénoms et lieux avant de nous transmettre vos écrits de stage, et nous veillons à ce que le secret professionnel soit strictement respecté dans le mémoire final."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Éducateur Spécialisé DEES - Aide Rédaction | Rédacteur Mémoire"
      metaDescription="Aide spécialisée pour la rédaction de mémoire DEES / DEASS. Analyse de pratique, cadre théorique et positionnement professionnel. Devis gratuit."
      h1="Aide à la rédaction de mémoire"
      type="Éducateur Spécialisé (DEES)"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
