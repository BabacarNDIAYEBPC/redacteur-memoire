import { MemoireTemplate } from "./MemoireTemplate";

export function ArticleScientifique() {
  const intro = (
    <>
      <p>
        La publication d'un article scientifique dans une revue à comité de lecture (peer-reviewed journal) est un accomplissement majeur pour un chercheur, un doctorant ou un praticien hospitalier. C'est l'étape indispensable pour valoriser vos travaux de recherche, diffuser vos résultats à la communauté académique et accélérer votre carrière.
      </p>
      <p>
        Cependant, le processus de publication est semé d'embûches. Les revues imposent des standards extrêmement stricts (structure IMRAD, concision, méthodologie transparente) et des normes éditoriales spécifiques (APA, Vancouver, Harvard). Le taux de rejet (desk reject) est souvent élevé en raison de défauts de forme ou de présentation.
      </p>
      <p>
        Rédacteur Mémoire met à votre disposition des docteurs (Ph.D) et des chercheurs expérimentés, habitués aux processus de publication, pour vous accompagner dans la rédaction, l'édition ou la traduction (anglais académique) de votre article.
      </p>
      <p>
        Maximisez vos chances d'acceptation en soumettant un manuscrit irréprochable, qui mettra en lumière la qualité et la pertinence scientifique de vos découvertes.
      </p>
    </>
  );

  const services = [
    {
      title: "Rédaction selon la structure IMRAD",
      description: "Organisation rigoureuse de votre article : Introduction, Matériel & Méthodes, Résultats et Discussion."
    },
    {
      title: "Écriture de l'Abstract",
      description: "Rédaction d'un résumé percutant (en français et en anglais) qui captera l'attention des éditeurs et des futurs lecteurs."
    },
    {
      title: "Mise aux normes de la revue",
      description: "Adaptation stricte de la bibliographie, des figures et du formatage selon les « Guidelines for Authors » de la revue ciblée."
    },
    {
      title: "Traduction et Editing en anglais",
      description: "Traduction scientifique ou relecture approfondie (proofreading) par des chercheurs bilingues pour un anglais idiomatique irréprochable."
    },
    {
      title: "Aide à la réponse aux Reviewers",
      description: "Accompagnement dans la rédaction de la lettre de réponse aux pairs (rebuttal letter) suite à des demandes de révisions (Major/Minor revisions)."
    },
    {
      title: "Transformation de thèse en article",
      description: "Synthèse d'un chapitre de votre thèse de doctorat pour en faire un article scientifique autonome et publiable."
    }
  ];

  const faqs = [
    {
      question: "Garantissez-vous la publication de mon article dans la revue de mon choix ?",
      answer: "Nous garantissons que la qualité rédactionnelle, la structure et la mise en forme de votre article seront irréprochables. Cependant, l'acceptation finale dépend de la valeur scientifique intrinsèque de votre recherche et de la décision souveraine du comité de lecture."
    },
    {
      question: "Pouvez-vous rédiger un article médical (case report, étude de cohorte) ?",
      answer: "Oui, nous collaborons avec des docteurs en sciences de la vie et de la santé capables de vous accompagner sur des publications médicales, dans le strict respect des normes de présentation (Consort, Strobe, Prisma)."
    },
    {
      question: "Mes données de recherche sont-elles protégées ?",
      answer: "La confidentialité est notre priorité absolue, particulièrement pour les résultats de recherche non publiés. Un accord de confidentialité strict (NDA) et de cession de droits est signé systématiquement avant toute intervention."
    }
  ];

  return (
    <MemoireTemplate
      title="Article Scientifique - Rédaction et Correction | Rédacteur Mémoire"
      metaDescription="Assistance à la rédaction et publication d'articles scientifiques (revues à comité de lecture, IMRAD, traduction anglaise). Experts de niveau Doctorat."
      h1="Rédaction experte de votre"
      type="Article Scientifique"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
