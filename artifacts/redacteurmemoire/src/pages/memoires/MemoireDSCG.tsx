import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireDSCG() {
  const intro = (
    <>
      <p>
        Le Diplôme Supérieur de Comptabilité et de Gestion (DSCG) est une étape cruciale pour devenir expert-comptable. L'UE 7 "Relations professionnelles" requiert la rédaction et la soutenance d'un mémoire professionnel exigeant.
      </p>
      <p>
        Ce mémoire doit démontrer votre capacité à analyser une problématique complexe en lien avec votre expérience professionnelle, en mobilisant des concepts théoriques solides et en proposant des solutions pratiques. La rigueur académique, la clarté de l'argumentation et la pertinence du sujet sont des critères d'évaluation déterminants.
      </p>
      <p>
        Notre service d'aide à la rédaction de mémoire DSCG vous accompagne de la définition de la notice d'agrément jusqu'à la préparation de la soutenance, en passant par la structuration du plan et la rédaction intégrale ou partielle de votre document. Nos rédacteurs experts en comptabilité, finance et gestion maîtrisent parfaitement les attendus du jury du DSCG.
      </p>
      <p>
        Que vous manquiez de temps à cause de vos obligations professionnelles ou que vous souhaitiez sécuriser la validation de votre UE 7, notre accompagnement sur-mesure s'adapte à vos besoins spécifiques pour vous garantir un travail d'excellence.
      </p>
    </>
  );

  const services = [
    {
      title: "Validation de la notice d'agrément",
      description: "Aide à la formulation de la problématique et élaboration de la notice d'agrément (sujet, plan détaillé, bibliographie) pour obtenir l'accord de votre examinateur."
    },
    {
      title: "Recherche bibliographique",
      description: "Constitution d'une bibliographie pertinente et actualisée (ouvrages, articles académiques, textes de loi) spécifique à votre sujet d'expertise comptable."
    },
    {
      title: "Rédaction intégrale ou partielle",
      description: "Rédaction soignée de votre mémoire (introduction, parties théoriques et empiriques, conclusion) dans le strict respect des normes de présentation du DSCG."
    },
    {
      title: "Correction et mise aux normes",
      description: "Relecture approfondie pour éliminer les fautes, améliorer le style académique et vérifier la conformité de la mise en page (normes APA, citations)."
    },
    {
      title: "Analyse de cas pratiques",
      description: "Accompagnement dans la structuration et la présentation de votre partie empirique (cas d'entreprise, enquêtes, analyses chiffrées)."
    },
    {
      title: "Préparation à la soutenance",
      description: "Création du support de présentation (PowerPoint) et simulation de l'oral pour vous préparer aux questions pointues du jury."
    }
  ];

  const faqs = [
    {
      question: "Vos rédacteurs connaissent-ils les exigences spécifiques du mémoire DSCG ?",
      answer: "Absolument. Nos rédacteurs en charge des mémoires DSCG sont des experts-comptables diplômés ou des enseignants en DSCG. Ils connaissent parfaitement les grilles d'évaluation et les attentes du jury de l'UE 7."
    },
    {
      question: "Comment garantissez-vous la confidentialité de mes données d'entreprise ?",
      answer: "Nous signons un accord de confidentialité (NDA) strict. Toutes les informations relatives à votre entreprise d'accueil sont anonymisées ou traitées avec la plus grande discrétion, conformément à vos instructions."
    },
    {
      question: "Puis-je vous confier uniquement la notice d'agrément ?",
      answer: "Oui, nous proposons des services à la carte. Vous pouvez solliciter notre aide uniquement pour la rédaction et la validation de votre notice d'agrément, étape souvent redoutée par les candidats."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire DSCG - Aide Rédaction | Rédacteur Mémoire"
      metaDescription="Aide professionnelle pour la rédaction de votre mémoire DSCG. Experts en comptabilité et gestion. Devis gratuit."
      h1="Aide à la rédaction de votre mémoire"
      type="DSCG"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
