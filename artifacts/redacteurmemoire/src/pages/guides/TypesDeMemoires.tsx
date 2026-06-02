import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function TypesDeMemoires() {
  return (
    <GuideExpertTemplate
      title="Les différents types de mémoires académiques en France"
      metaDescription="Mémoire de Master, thèse de doctorat, TFE infirmier, VAE, rapport de stage : découvrez les différents types de mémoires académiques, leurs exigences et comment choisir le bon."
      category="Guides mémoire"
      categoryHref="/guide-memoire-master"
      h1="Les différents types de mémoires académiques en France"
      lead="Mémoire de Master, thèse, TFE infirmier, dossier de VAE, rapport de stage : chaque travail académique a ses propres règles, sa propre structure et ses propres exigences. Ce guide vous aide à les distinguer et à comprendre ce que votre formation exige."
      updated="Juin 2026"
      readingTime="13 min"
      sections={[
        {
          id: "memoire-master",
          title: "Le mémoire de Master (M1 et M2)",
          body: (
            <>
              <p>
                Le mémoire de Master est le travail de recherche ou de réflexion professionnelle exigé à la fin du premier ou du deuxième cycle universitaire de niveau Master. Il sanctionne la capacité de l'étudiant à mener une démarche intellectuelle autonome, à mobiliser les apports théoriques de sa formation et à les mettre en relation avec un terrain ou un corpus.
              </p>
              <h3>Mémoire de Master 1</h3>
              <p>
                Le mémoire de Master 1 (ou mémoire de licence professionnelle, selon les cursus) est généralement plus court que celui du Master 2 : entre 40 et 70 pages selon les universités. L'exigence d'originalité est moindre : il s'agit surtout de démontrer la maîtrise des outils méthodologiques de la discipline et la capacité à structurer une réflexion autour d'une problématique délimitée. Beaucoup d'étudiants s'appuient sur un stage ou une revue de littérature pour alimenter leur travail.
              </p>
              <h3>Mémoire de Master 2 professionnel</h3>
              <p>
                Dans les Masters professionnels (management, communication, droit des affaires, sciences de l'éducation…), le mémoire articule théorie et pratique professionnelle. Il prend souvent appui sur un stage long (quatre à six mois) ou une alternance, et interroge un problème concret de l'organisation d'accueil à la lumière des apports académiques. Sa longueur varie de 60 à 120 pages. Le jury attend une articulation claire entre terrain et théorie, une problématique ancrée dans la réalité professionnelle et des préconisations opérationnelles.
              </p>
              <h3>Mémoire de Master 2 recherche</h3>
              <p>
                Le mémoire de Master 2 recherche (parfois appelé mémoire de Master recherche ou mémoire de master avec mention recherche) est le travail préparatoire au doctorat. Il vise à produire une contribution originale au savoir dans un domaine disciplinaire. Sa longueur est généralement de 80 à 150 pages. Le jury évalue l'originalité de la problématique, la maîtrise de la littérature scientifique, la rigueur de la méthodologie et la qualité de l'argumentation. Il est souvent encadré par un enseignant-chercheur et s'inscrit dans un laboratoire de recherche.
              </p>
              <p>
                Pour approfondir la rédaction d'un mémoire de Master, consultez notre <Link href="/guide-memoire-master">guide complet du mémoire de Master</Link>.
              </p>
            </>
          ),
        },
        {
          id: "these-doctorat",
          title: "La thèse de doctorat",
          body: (
            <>
              <p>
                La thèse de doctorat est le travail de recherche le plus exigeant du système universitaire français. Elle donne accès au grade de docteur (Bac+8) et constitue la plus haute qualification académique française. Elle exige une contribution originale et significative au savoir dans un domaine disciplinaire, soumise à l'évaluation d'un jury de spécialistes.
              </p>
              <p>
                La thèse est produite dans le cadre d'une école doctorale, rattachée à un laboratoire de recherche, sous la direction d'un ou deux directeurs de thèse. Sa durée est de trois à six ans selon la discipline, le financement et la situation personnelle du doctorant. Elle comprend en général une introduction générale, une revue de littérature, un ou plusieurs chapitres méthodologiques, des chapitres de résultats et une conclusion générale. Sa longueur varie de 150 à 600 pages selon la discipline.
              </p>
              <h3>La thèse d'exercice (médecine, pharmacie, odontologie)</h3>
              <p>
                Distincte de la thèse de doctorat universitaire, la thèse d'exercice est exigée pour obtenir le droit d'exercer une profession médicale ou paramédicale réglementée. Elle est rédigée en fin d'internat (médecine) ou en fin d'études (pharmacie, odontologie, vétérinaire). Son volume est plus modeste (50 à 150 pages), sa méthodologie souvent clinique ou bibliographique. Elle ne donne pas accès au titre de docteur ès sciences, mais au titre de docteur en médecine, en pharmacie ou en chirurgie dentaire.
              </p>
              <p>
                Pour en savoir plus, consultez notre <Link href="/redaction-de-these">guide complet de la rédaction de thèse</Link>.
              </p>
            </>
          ),
        },
        {
          id: "tfe",
          title: "Le TFE : Travail de Fin d'Études",
          body: (
            <>
              <p>
                Le TFE (Travail de Fin d'Études) est exigé dans les filières paramédicales et sociales qui ne délivrent pas un diplôme universitaire au sens strict. Il s'agit notamment des formations en soins infirmiers (IFSI), en aide-soignance, en kinésithérapie, en ergothérapie, en psychomotricité, en orthophonie, en sage-femme, en éducateur spécialisé ou en moniteur-éducateur.
              </p>
              <h3>Le TFE infirmier</h3>
              <p>
                Le TFE infirmier est produit en troisième année de formation à l'IFSI (Institut de Formation en Soins Infirmiers). Il exige une analyse de situation professionnelle, une revue de littérature et une réflexion méthodologique fondée sur la pratique clinique. La problématique doit être ancrée dans la réalité des soins, justifiée par des données probantes et articulée à un cadre conceptuel issu des sciences infirmières ou des disciplines connexes (sociologie, psychologie, éthique). Sa longueur habituelle est de 30 à 60 pages, selon les référentiels en vigueur dans l'établissement de formation.
              </p>
              <p>
                Contrairement au mémoire de Master, le TFE infirmier part toujours d'une situation concrète vécue en stage. La question de recherche émerge de cette situation et justifie la revue de littérature, non l'inverse. Pour approfondir, consultez nos guides dédiés au <Link href="/tfe-infirmier">TFE infirmier</Link> et à la <Link href="/tfe-infirmier-soutenance">soutenance du TFE</Link>.
              </p>
              <h3>Le TFE en travail social</h3>
              <p>
                Dans les formations d'éducateur spécialisé, de moniteur-éducateur ou d'assistant de service social, le TFE prend une forme similaire mais s'ancre dans les problématiques du travail social : accompagnement, inclusion, protection de l'enfance, précarité. Il est évalué par un jury professionnel et académique.
              </p>
            </>
          ),
        },
        {
          id: "vae",
          title: "La VAE : Validation des Acquis de l'Expérience",
          body: (
            <>
              <p>
                La VAE (Validation des Acquis de l'Expérience) est un droit ouvert à toute personne ayant au moins un an d'expérience professionnelle en lien avec la certification visée. Elle permet d'obtenir, en tout ou partie, un diplôme d'État, un titre professionnel ou une certification professionnelle sans passer par un cursus de formation classique.
              </p>
              <h3>Le Livret 1</h3>
              <p>
                Le Livret 1 est la première étape de la VAE : il s'agit d'un dossier de recevabilité qui vérifie que le candidat remplit les conditions d'accès à la certification visée (durée et nature de l'expérience, lien avec le référentiel). Il est généralement court (quelques pages) et administratif.
              </p>
              <h3>Le Livret 2</h3>
              <p>
                Le Livret 2 est le cœur de la démarche VAE. Il s'agit d'un dossier de démonstration de compétences dans lequel le candidat met en récit ses expériences professionnelles, bénévoles ou associatives, et les relie aux compétences du référentiel de la certification. Il est évalué par un jury composé de professionnels et d'enseignants. Sa longueur varie de 50 à 150 pages selon la certification.
              </p>
              <p>
                Le Livret 2 n'est pas un CV développé ni une autobiographie : c'est une démonstration argumentée de compétences. Pour chaque compétence du référentiel, le candidat décrit une situation professionnelle concrète (contexte, actions menées, résultats obtenus) et analyse sa pratique à la lumière des concepts du domaine. La qualité de la mise en récit et la profondeur de l'analyse sont les principaux critères d'évaluation.
              </p>
              <p>
                Pour en savoir plus sur la construction du dossier VAE, consultez notre <Link href="/vae">guide de la VAE</Link> et nos pages dédiées aux VAE par secteur (<Link href="/vae-educateur-specialise">éducateur spécialisé</Link>, <Link href="/vae-aide-soignant">aide-soignant</Link>, <Link href="/vae-petite-enfance">petite enfance</Link>).
              </p>
            </>
          ),
        },
        {
          id: "rapport-de-stage",
          title: "Le rapport de stage",
          body: (
            <>
              <p>
                Le rapport de stage est exigé dans la quasi-totalité des formations comportant un stage obligatoire : BTS, BUT, licence professionnelle, Master, Bac Pro. Son objectif est de démontrer que l'étudiant a su observer, analyser et réfléchir sur son expérience en entreprise ou en organisation.
              </p>
              <h3>Structure d'un rapport de stage</h3>
              <p>
                Le rapport de stage classique comprend : une page de garde, des remerciements, un sommaire, une présentation de la structure d'accueil, une description des missions réalisées, une analyse de ces missions à la lumière des apports de la formation, une conclusion et des annexes. Les niveaux d'analyse attendus varient selon le cursus : très descriptif en BTS, plus analytique et problématisé en Master.
              </p>
              <h3>Rapport de stage et mémoire : quelle différence ?</h3>
              <p>
                La différence principale est d'ordre épistémologique. Le rapport de stage décrit et analyse une expérience professionnelle. Le mémoire construit une réflexion à partir d'une problématique de recherche. En Master, les deux formes sont parfois combinées : l'étudiant produit un mémoire professionnel qui s'appuie sur son stage mais dépasse la simple description pour interroger un phénomène plus large à travers une revue de littérature.
              </p>
              <p>
                Nos guides détaillés pour les rapports de stage par niveau : <Link href="/rapport-de-stage-bts">rapport de stage BTS</Link>, <Link href="/rapport-de-stage-master">rapport de stage Master</Link>, <Link href="/rapport-de-stage-3eme">rapport de stage 3ème</Link>, <Link href="/rapport-de-stage-bac-pro">rapport de stage Bac Pro</Link>.
              </p>
            </>
          ),
        },
        {
          id: "memoires-specifiques",
          title: "Les mémoires spécialisés par filière",
          body: (
            <>
              <p>
                Au-delà des catégories générales, de nombreuses filières ont leurs propres conventions et exigences pour les travaux de fin d'études.
              </p>
              <h3>Mémoire de Master FLE (Français Langue Étrangère)</h3>
              <p>
                Le mémoire de Master FLE interroge l'enseignement-apprentissage du français auprès de publics allophones. Il articule didactique des langues, analyse de terrain et cadre théorique en linguistique ou sciences de l'éducation. Pour en savoir plus, consultez notre <Link href="/memoire-fle">guide dédié au mémoire FLE</Link>.
              </p>
              <h3>Mémoire DSCG, DEC, expertise comptable</h3>
              <p>
                Le mémoire du DSCG (Diplôme Supérieur de Comptabilité et de Gestion) ou du DEC (Diplôme d'Expertise Comptable) est un travail de recherche appliqué en comptabilité, finance ou droit fiscal. Il suit des conventions spécifiques fixées par le CSOEC (Conseil Supérieur de l'Ordre des Experts-Comptables). Consultez nos guides <Link href="/memoire-dscg">mémoire DSCG</Link> et <Link href="/memoire-dec">mémoire DEC</Link>.
              </p>
              <h3>Mémoire de psychologie</h3>
              <p>
                En psychologie clinique, sociale ou du travail, le mémoire de Master est souvent quantitatif (protocoles expérimentaux, questionnaires validés) ou qualitatif (études de cas, entretiens cliniques). Il respecte les normes APA et mobilise des cadres théoriques issus de la psychologie scientifique. Consultez notre <Link href="/memoire-psychologie">guide du mémoire de psychologie</Link>.
              </p>
              <h3>Mémoire de management et sciences de gestion</h3>
              <p>
                En management, marketing, RH ou finance d'entreprise, le mémoire peut prendre une forme recherche (quantitative ou qualitative) ou une forme projet (étude de cas approfondie, business plan académique). Les grandes écoles de commerce (HEC, ESSEC, Sciences Po…) ont souvent leurs propres formats et exigences. Consultez nos guides <Link href="/memoire-management">mémoire de management</Link>, <Link href="/memoire-rh">mémoire RH</Link> et <Link href="/memoire-marketing">mémoire de marketing</Link>.
              </p>
            </>
          ),
        },
        {
          id: "choisir-type",
          title: "Comment choisir le bon type de mémoire pour son parcours",
          body: (
            <>
              <p>
                Le type de mémoire n'est pas un choix libre dans la plupart des cas : il est imposé par la formation. Mais plusieurs questions peuvent aider à orienter la nature du travail au sein d'un cadre imposé.
              </p>
              <h3>Mémoire recherche ou mémoire professionnel ?</h3>
              <p>
                Dans les filières qui proposent les deux options (certains Masters 2 permettent de choisir entre un mémoire recherche et un mémoire professionnel), la décision dépend du projet professionnel. Si vous envisagez de poursuivre en doctorat, le mémoire recherche est indispensable : il constitue votre première démonstration de capacités de chercheur. Si vous visez une carrière en entreprise, le mémoire professionnel est souvent plus adapté et plus valorisable auprès des employeurs.
              </p>
              <h3>Quel niveau d'analyse est attendu ?</h3>
              <p>
                Renseignez-vous précisément sur les attendus de votre jury avant de commencer. En BTS, un rapport descriptif et structuré suffit. En Master 2 recherche, le jury attend une contribution originale, même modeste. En TFE infirmier, le jury valorise la réflexivité clinique plus que l'exhaustivité bibliographique. Lire des mémoires d'années antérieures soutenus dans votre formation est le moyen le plus efficace de calibrer le niveau d'exigence.
              </p>
              <h3>Terrain ou bibliographie ?</h3>
              <p>
                Certains mémoires sont purement théoriques ou bibliographiques (analyse de corpus de textes, revue systématique de littérature). D'autres exigent un terrain (entretiens, questionnaires, observation, expérimentation). Si vous avez accès à un terrain pertinent (via un stage, un emploi, un réseau professionnel), privilégiez une approche mixte ou empirique : elle produit généralement des données plus originales et plus valorisables. Si l'accès au terrain est difficile, une analyse documentaire rigoureuse peut constituer une contribution solide.
              </p>
              <p>
                Quel que soit le type de mémoire choisi, <Link href="/la-problematique-de-memoire">la construction d'une bonne problématique</Link> reste le point de départ indispensable. Notre équipe peut vous accompagner dans cette étape comme dans la rédaction complète de votre travail.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Le mémoire de Master existe en deux versions : professionnel (ancré dans un stage) et recherche (contribution originale au savoir).",
        "La thèse de doctorat dure trois à six ans et exige une contribution originale ; la thèse d'exercice (médecine, pharmacie) suit une logique différente.",
        "Le TFE (infirmier, travail social) part toujours d'une situation clinique ou professionnelle vécue, contrairement au mémoire universitaire.",
        "La VAE permet d'obtenir un diplôme par la validation de l'expérience ; le Livret 2 est une démonstration de compétences, pas une autobiographie.",
        "Le rapport de stage décrit une expérience ; le mémoire construit une réflexion à partir d'une problématique — les deux diffèrent en profondeur d'analyse.",
        "Le type de travail est généralement imposé par la formation ; l'enjeu est de comprendre le niveau d'analyse attendu par le jury.",
      ]}
      faqs={[
        {
          question: "Quelle est la différence entre un mémoire et une thèse ?",
          answer: "Un mémoire est un travail de fin d'études de niveau Master (Bac+5) ou équivalent. Une thèse de doctorat est un travail de recherche original de niveau Bac+8, exigeant une contribution nouvelle au savoir scientifique. En volume, une thèse est généralement deux à cinq fois plus longue qu'un mémoire. En termes d'exigence, la thèse requiert une originalité et une rigueur méthodologique nettement supérieures.",
        },
        {
          question: "Quelle est la différence entre un TFE et un mémoire de Master ?",
          answer: "Le TFE (Travail de Fin d'Études) est produit dans les filières paramédicales et sociales (IFSI pour les infirmiers, formations d'éducateur…). Il part d'une situation clinique ou professionnelle vécue et s'appuie sur des données probantes. Le mémoire de Master universitaire construit une problématique de recherche à partir de la littérature académique. Les deux mobilisent une revue de littérature, mais leur point de départ et leurs conventions diffèrent.",
        },
        {
          question: "La VAE remplace-t-elle un mémoire ?",
          answer: "Non. La VAE (Validation des Acquis de l'Expérience) est une procédure alternative à la formation classique pour obtenir une certification. Elle produit un Livret 2 (dossier de compétences), pas un mémoire au sens académique. Certaines formations VAE peuvent exiger, en complément, un travail écrit ou une soutenance, mais ce n'est pas toujours le cas.",
        },
        {
          question: "Peut-on faire un mémoire sans stage ?",
          answer: "Oui, dans certaines formations. Le mémoire de Master 2 recherche est souvent purement académique, sans stage obligatoire. Certains mémoires professionnels s'appuient sur une expérience professionnelle préalable (emploi, bénévolat, alternance) plutôt que sur un stage. Dans ce cas, précisez votre terrain dans la partie méthodologique et justifiez son lien avec votre problématique.",
        },
        {
          question: "Existe-t-il un mémoire en alternance ?",
          answer: "Oui, de nombreux Masters en alternance exigent un mémoire professionnel qui s'appuie sur l'entreprise d'accueil comme terrain de recherche. Ce mémoire doit articuler les missions réalisées en entreprise avec une problématique de recherche et une revue de littérature. Son jury inclut généralement un représentant de l'entreprise et un enseignant académique.",
        },
        {
          question: "Quelle est la longueur normale d'un mémoire de Master 2 ?",
          answer: "En Master 2, la longueur varie selon les formations et les universités : de 60 à 80 pages pour certains mémoires professionnels, jusqu'à 120 à 150 pages pour les mémoires de recherche. Hors de France (Belgique, Suisse, Québec), les conventions peuvent différer. Le nombre de pages indiqué dans les consignes de votre université prévaut toujours sur toute recommandation générale.",
        },
      ]}
      related={[
        { href: "/guide-memoire-master", label: "Guide complet du mémoire de Master" },
        { href: "/la-problematique-de-memoire", label: "Formuler sa problématique de mémoire" },
        { href: "/redaction-de-these", label: "Rédaction de thèse : guide complet" },
        { href: "/tfe-infirmier", label: "Le TFE infirmier : tout comprendre" },
        { href: "/vae", label: "Guide de la VAE" },
        { href: "/rapport-de-stage", label: "Guide du rapport de stage" },
      ]}
    />
  );
}
