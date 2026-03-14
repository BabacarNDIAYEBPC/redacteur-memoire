import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireInfirmier() {
  const intro = (
    <>
      <p>
        Le Travail de Fin d'Études (TFE) infirmier est l'ultime étape avant l'obtention du Diplôme d'État d'Infirmier (DEI). C'est un exercice complexe qui exige de faire le lien entre une situation d'appel vécue en stage, un questionnement professionnel pointu et des concepts théoriques issus des sciences infirmières et humaines.
      </p>
      <p>
        La démarche d'initiation à la recherche infirmière (cadre conceptuel, enquête de terrain, analyse) demande une rigueur méthodologique que beaucoup d'étudiants en IFSI trouvent difficile à concilier avec le rythme intense des stages et de la formation clinique.
      </p>
      <p>
        Notre équipe d'experts comprend des cadres de santé et des infirmiers de pratique avancée (IPA) formés à la recherche. Nous vous accompagnons à chaque étape de votre TFE : de la validation de votre question de départ à la rédaction finale de votre analyse.
      </p>
      <p>
        Bénéficiez d'un soutien personnalisé pour rédiger un TFE infirmier pertinent, qui valorise votre posture professionnelle et valide brillamment votre Diplôme d'État.
      </p>
    </>
  );

  const services = [
    {
      title: "Situation d'appel et questionnement",
      description: "Aide à l'écriture de la situation de départ, au repérage des étonnements et à la formulation de la question de recherche infirmière."
    },
    {
      title: "Élaboration du cadre conceptuel",
      description: "Recherche bibliographique ciblée et rédaction de la théorie (concepts infirmiers, sociologiques, psychologiques, législatifs)."
    },
    {
      title: "Outils d'enquête (grille d'entretien)",
      description: "Accompagnement dans la création de votre grille d'entretien semi-directif à destination des professionnels de santé."
    },
    {
      title: "Analyse des entretiens",
      description: "Aide au traitement des données recueillies sur le terrain, croisement avec le cadre conceptuel pour dégager de nouvelles hypothèses."
    },
    {
      title: "Rédaction intégrale ou partielle",
      description: "Soutien rédactionnel adapté à vos besoins, en respectant la charte de présentation de votre IFSI."
    },
    {
      title: "Correction et normes bibliographiques",
      description: "Relecture approfondie et vérification stricte de la présentation des références bibliographiques (normes APA/Vancouver)."
    }
  ];

  const faqs = [
    {
      question: "Vos rédacteurs connaissent-ils les exigences spécifiques des IFSI ?",
      answer: "Oui, nos rédacteurs en charge des TFE sont des professionnels paramédicaux (cadres de santé, IDE avec Master) qui maîtrisent la méthodologie imposée par les IFSI français et la compétence 7 (initiation à la recherche)."
    },
    {
      question: "Puis-je vous confier uniquement la partie 'Cadre Conceptuel' ?",
      answer: "Tout à fait. La recherche de concepts (ex: la distance professionnelle, l'alliance thérapeutique, le prendre soin) est souvent fastidieuse. Nous pouvons rédiger cette partie théorique pour vous faire gagner un temps précieux."
    },
    {
      question: "Faites-vous les entretiens à ma place ?",
      answer: "Non, l'enquête de terrain (interviewer les infirmiers) doit être réalisée par vos soins, car c'est votre propre démarche exploratoire. En revanche, nous pouvons créer la grille de questions et nous nous chargeons de l'analyse clinique de vos retranscriptions."
    }
  ];

  return (
    <MemoireTemplate
      title="TFE Infirmier - Aide Rédaction Travail de Fin d'Études | Rédacteur Mémoire"
      metaDescription="Aide experte pour la rédaction de votre TFE Infirmier (DEI). Situation d'appel, cadre conceptuel, analyse des entretiens. Rédacteurs soignants diplômés."
      h1="Aide à la rédaction de votre"
      type="TFE Infirmier"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
