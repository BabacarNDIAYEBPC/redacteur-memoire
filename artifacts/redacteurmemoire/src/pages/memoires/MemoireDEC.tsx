import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireDEC() {
  const intro = (
    <>
      <p>
        Le Diplôme d'Expertise Comptable (DEC) représente le graal de la profession. L'épreuve numéro 3, consacrée à la rédaction et la soutenance du mémoire, est souvent la plus redoutée des experts-comptables stagiaires. Elle demande un investissement personnel considérable et une rigueur intellectuelle absolue.
      </p>
      <p>
        Le mémoire DEC n'est pas un simple rapport de stage ; il s'agit d'une véritable œuvre de réflexion professionnelle visant à apporter une solution novatrice à un problème complexe rencontré en cabinet. Il doit allier technicité comptable, fiscale ou juridique, et vision stratégique.
      </p>
      <p>
        Conscients de la charge de travail que représente l'exercice de la profession en parallèle de cette préparation, nous mettons à votre disposition des rédacteurs hautement qualifiés (titulaires du DEC, docteurs en sciences de gestion) pour vous accompagner à chaque étape. De la demande d'agrément du sujet à la rédaction de l'ouvrage final, nous vous offrons un soutien inestimable.
      </p>
      <p>
        Notre objectif est de vous permettre de présenter un mémoire DEC d'une qualité irréprochable, susceptible de viser les meilleures notes et de marquer favorablement le jury de la profession.
      </p>
    </>
  );

  const services = [
    {
      title: "Demande d'agrément du sujet",
      description: "Conseil sur le choix du sujet, rédaction soignée de la notice (5 à 10 pages) et structuration du plan détaillé soumis au jury national."
    },
    {
      title: "Recherche documentaire pointue",
      description: "Constitution d'une base bibliographique exhaustive et actualisée incluant doctrine, jurisprudence et publications professionnelles."
    },
    {
      title: "Accompagnement à la rédaction",
      description: "Aide à la rédaction des chapitres techniques, relecture critique des parties développées, et assurance de la fluidité du propos."
    },
    {
      title: "Correction experte",
      description: "Révision stylistique, orthographique et syntaxique. Vérification du respect absolu des normes formelles exigées par le jury d'examen."
    },
    {
      title: "Vérification anti-plagiat",
      description: "Analyse complète de votre document avec des logiciels professionnels pour garantir une originalité parfaite de votre travail."
    },
    {
      title: "Coaching pour la soutenance",
      description: "Préparation de l'exposé oral de 10 minutes, élaboration du support de présentation et entraînement aux questions-réponses."
    }
  ];

  const faqs = [
    {
      question: "Le mémoire DEC demande une technicité très élevée, vos rédacteurs en sont-ils capables ?",
      answer: "Nos rédacteurs intervenant sur le DEC sont spécifiquement sélectionnés. Ce sont d'anciens diplômés d'expertise comptable, des commissaires aux comptes ou des enseignants-chercheurs spécialisés, maîtrisant parfaitement la technicité requise."
    },
    {
      question: "Comment gérez-vous les retours du jury suite à la demande d'agrément (agrément conditionnel ou refus) ?",
      answer: "Si le jury demande des modifications (4.2) ou refuse le sujet (4.3), nous vous accompagnons dans la reformulation de la notice et l'ajustement du plan sans frais supplémentaires majeurs, selon les commentaires de l'examinateur."
    },
    {
      question: "Quel est le délai idéal pour vous confier ce type de travail ?",
      answer: "Le mémoire DEC nécessite généralement entre 100 et 120 pages de développement approfondi. Nous recommandons un délai minimum de 3 à 6 mois pour un accompagnement complet, bien que des délais plus courts soient envisageables sur devis."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire DEC - Rédaction Expert-Comptable | Rédacteur Mémoire"
      metaDescription="Accompagnement expert pour la rédaction de votre mémoire d'expertise comptable (DEC). Notice d'agrément, rédaction technique et correction. Devis gratuit."
      h1="Rédaction experte de votre mémoire"
      type="DEC"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
