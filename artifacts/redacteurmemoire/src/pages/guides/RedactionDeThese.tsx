import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function RedactionDeThese() {
  return (
    <GuideExpertTemplate
      title="Rédaction de thèse : guide complet de la méthodologie au dépôt"
      metaDescription="Rédiger une thèse de doctorat : choisir le directeur, structurer la thèse, mener la revue de littérature, rédiger chapitre par chapitre et préparer la soutenance."
      category="Thèse"
      categoryHref="/services/these"
      h1="Rédaction de thèse : guide complet de la méthodologie au dépôt"
      lead="Rédiger une thèse de doctorat est un projet de longue haleine qui exige méthode, rigueur et organisation. Ce guide couvre toutes les étapes, du choix du directeur jusqu'à la soutenance et au dépôt."
      updated="Juin 2026"
      readingTime="16 min"
      sections={[
        {
          id: "types-these",
          title: "Les différents types de thèses en France",
          body: (
            <>
              <p>
                En France, le terme « thèse » recouvre plusieurs réalités académiques et professionnelles distinctes. Les confondre est une erreur fréquente qui peut orienter le candidat vers une mauvaise institution ou un mauvais financement.
              </p>
              <h3>La thèse de doctorat universitaire</h3>
              <p>
                C'est la thèse au sens académique strict. Elle sanctionne le grade de docteur (Bac+8) et s'effectue dans une école doctorale rattachée à une université ou à un établissement d'enseignement supérieur. Elle dure en général trois à cinq ans (trois ans pour les thèses financées par contrat doctoral, cinq ans ou plus pour les thèses en CIFRE ou sans financement). Elle produit une contribution originale au savoir dans un domaine disciplinaire.
              </p>
              <h3>La thèse d'exercice</h3>
              <p>
                La thèse d'exercice est propre aux filières médicales, pharmaceutiques, chirurgicales-dentaires et vétérinaires. Elle s'effectue en fin d'études de médecine (Bac+9 à +11), de pharmacie ou d'odontologie. C'est une condition d'obtention du droit d'exercer la profession, pas d'un grade académique de doctorat au sens habituel. Son volume est plus réduit (50 à 150 pages en général) et sa méthodologie est souvent clinique ou bibliographique.
              </p>
              <h3>Le DBA (Doctorate in Business Administration)</h3>
              <p>
                Le DBA est un doctorat professionnel en management et stratégie d'entreprise. Il s'adresse à des professionnels expérimentés (cadres supérieurs, dirigeants) souhaitant acquérir un grade doctoral. Il combine rigueur académique et ancrage professionnel. La thèse DBA est souvent structurée autour d'un problème managérial réel, résolu à l'aide d'une méthodologie de recherche rigoureuse.
              </p>
              <h3>La thèse professionnelle</h3>
              <p>
                Certains Mastères spécialisés (MS) ou MBA délivrent des « thèses professionnelles » ou « thèses d'application ». Ce sont en réalité des travaux de fin de programme : plus courts qu'une thèse de doctorat, ils n'ouvrent pas le droit au titre de docteur mais démontrent la capacité à mener une réflexion approfondie sur un sujet professionnel.
              </p>
            </>
          ),
        },
        {
          id: "choisir-directeur",
          title: "Choisir son directeur de thèse et son laboratoire",
          body: (
            <>
              <p>
                Le choix du directeur de thèse est l'une des décisions les plus importantes de tout le parcours doctoral. Un mauvais alignement entre le doctorant et son directeur est la première cause d'abandon de thèse en France.
              </p>
              <h3>Critères de choix d'un directeur</h3>
              <ul>
                <li><strong>Adéquation thématique :</strong> le directeur doit publier et enseigner dans le champ de votre sujet. Lisez ses publications récentes avant de le contacter.</li>
                <li><strong>Disponibilité :</strong> certains directeurs très sollicités encadrent dix à quinze doctorants simultanément et ne sont disponibles que quelques heures par semestre. Renseignez-vous auprès de leurs doctorants actuels.</li>
                <li><strong>Réseau :</strong> un directeur bien inséré dans les réseaux scientifiques (congrès, revues, accords internationaux) facilitera les publications, les financements et l'accès aux terrains.</li>
                <li><strong>Style d'encadrement :</strong> certains directeurs encadrent de façon très serrée (lectures régulières, réunions fréquentes) ; d'autres laissent le doctorant très autonome. Identifiez votre style de travail et choisissez en conséquence.</li>
              </ul>
              <h3>Le laboratoire de recherche</h3>
              <p>
                En France, toute thèse de doctorat universitaire est ancrée dans un laboratoire de recherche (UMR, EA, UR…). Le laboratoire fournit un environnement intellectuel, des ressources documentaires, des séminaires et souvent un bureau. L'inscription dans un laboratoire dynamique facilite les échanges avec d'autres chercheurs et les collaborations interdisciplinaires. Avant de choisir votre école doctorale, visitez les laboratoires potentiels et assistez à leurs séminaires.
              </p>
              <h3>Le financement</h3>
              <p>
                Une thèse sans financement est difficile à mener à bien : elle implique soit de travailler en parallèle, soit de vivre sur ses économies. Les principales sources de financement sont le contrat doctoral (attribué sur concours par les écoles doctorales), la CIFRE (convention industrielle de formation par la recherche, pour les thèses co-encadrées avec une entreprise), les bourses ANR (Agence Nationale de la Recherche), les bourses régionales ou les financements européens (Marie Skłodowska-Curie). Identifiez le financement disponible avant de vous engager dans une école doctorale spécifique.
              </p>
            </>
          ),
        },
        {
          id: "structure-these",
          title: "Structure d'une thèse de doctorat",
          body: (
            <>
              <p>
                Il n'existe pas de structure universelle, mais certaines conventions disciplinaires sont très largement partagées. Voici les deux architectures les plus courantes.
              </p>
              <h3>Structure IMRAD (sciences et sciences humaines quantitatives)</h3>
              <p>
                La structure IMRAD (Introduction, Méthodes, Résultats, And Discussion) est quasi obligatoire en sciences expérimentales, en médecine et en psychologie quantitative. Elle peut être adaptée à la thèse de doctorat en structurant chaque article ou chapitre selon ce schéma. Elle favorise la lisibilité internationale et facilite la publication des résultats dans des revues à comité de lecture.
              </p>
              <h3>Structure en parties et chapitres (sciences humaines et sociales)</h3>
              <p>
                En histoire, philosophie, droit, sociologie, économie ou gestion, la thèse est organisée en parties (deux à quatre) et chapitres (trois à cinq par partie). La première partie pose le cadre théorique, la deuxième développe la méthodologie et le terrain, et les parties suivantes exposent et discutent les résultats. Cette structure laisse plus de place au développement argumentatif et à la nuance.
              </p>
              <h3>Les éléments indispensables</h3>
              <ul>
                <li><strong>Page de titre :</strong> titre, sous-titre, discipline, école doctorale, université, directeur, date de soutenance.</li>
                <li><strong>Résumé (abstract) :</strong> en français et en anglais (400 mots maximum), présentant le problème, la méthodologie et les principaux résultats.</li>
                <li><strong>Mots-clés :</strong> cinq à dix termes en français et en anglais, pour l'indexation dans les bases de données.</li>
                <li><strong>Remerciements :</strong> brefs, sincères, mentionnant le directeur, les membres du jury, les financeurs et les personnes qui ont participé à la recherche.</li>
                <li><strong>Sommaire et table des matières :</strong> deux documents distincts (le sommaire est court et placé avant l'introduction ; la table des matières est détaillée et placée à la fin).</li>
                <li><strong>Introduction générale :</strong> contexte, problématique, hypothèses, méthode, plan.</li>
                <li><strong>Conclusion générale :</strong> synthèse des résultats, réponse à la problématique, limites, perspectives.</li>
                <li><strong>Bibliographie :</strong> exhaustive, dans le format imposé par la discipline (APA 7, Chicago, Vancouver…).</li>
                <li><strong>Annexes :</strong> guides d'entretien, transcriptions, questionnaires, données brutes, autorisations.</li>
              </ul>
            </>
          ),
        },
        {
          id: "revue-litterature",
          title: "La revue de littérature et le cadre théorique",
          body: (
            <>
              <p>
                La revue de littérature est le chapitre qui justifie l'originalité de votre contribution en montrant ce que la recherche sait déjà et ce qu'elle ne sait pas encore. Elle est souvent la partie la plus difficile à rédiger, car elle exige une lecture exhaustive et une synthèse argumentée.
              </p>
              <h3>Principes d'une revue de littérature efficace</h3>
              <p>
                Une bonne revue de littérature n'est pas une liste annotée d'ouvrages : c'est une mise en dialogue des auteurs autour des questions centrales de votre sujet. Elle présente l'état des connaissances, identifie les débats et les contradictions, et montre comment votre thèse s'y inscrit. Elle mobilise des sources primaires (articles de recherche originaux) plutôt que des sources secondaires (manuels, synthèses) dans la mesure du possible.
              </p>
              <h3>Sources à utiliser</h3>
              <ul>
                <li>Bases de données : Web of Science, Scopus (sciences), PsycINFO (psychologie), JSTOR, Cairn, ScienceDirect, Persée (sciences humaines en français).</li>
                <li>Moteurs spécialisés : Google Scholar, HAL (archives ouvertes françaises), Thèses.fr.</li>
                <li>Revues à comité de lecture de votre discipline : identifiez les revues les mieux classées (FNEGE, HCERES, ABS…) et explorez leurs publications récentes.</li>
              </ul>
              <h3>Le cadre théorique</h3>
              <p>
                Le cadre théorique est la grille de lecture mobilisée pour analyser vos données. Il peut s'agir d'une théorie existante (théorie des parties prenantes, théorie de l'attachement, constructivisme, institutionnalisme…) que vous appliquez à votre terrain, d'une combinaison de théories complémentaires, ou d'un cadre conceptuel construit pour les besoins de votre recherche. Il doit être présenté clairement, justifié et mis en relation directe avec votre problématique et vos hypothèses.
              </p>
            </>
          ),
        },
        {
          id: "methodologie",
          title: "Choisir et justifier sa méthodologie",
          body: (
            <>
              <p>
                Le chapitre méthodologique est souvent sous-estimé par les doctorants. Il est pourtant crucial : il légitime vos résultats en montrant que vos données ont été collectées et analysées de façon rigoureuse et reproductible.
              </p>
              <h3>Paradigme épistémologique</h3>
              <p>
                Avant de choisir une méthode, situez votre posture épistémologique : êtes-vous positiviste (la réalité est objective et mesurable), interprétativiste (la réalité est construite par les acteurs et doit être interprétée) ou constructiviste (la réalité est co-construite par le chercheur et les acteurs) ? Ce positionnement détermine le type de données que vous pouvez collecter et les méthodes d'analyse légitimes.
              </p>
              <h3>Méthodes quantitatives</h3>
              <p>
                En sciences expérimentales, en psychologie ou en économie, la méthode quantitative repose sur des données mesurables : questionnaires, expériences, séries temporelles, bases de données. Les analyses statistiques (régression, ANOVA, SEM…) permettent de tester des hypothèses et de généraliser les résultats à une population.
              </p>
              <h3>Méthodes qualitatives</h3>
              <p>
                En sociologie, en anthropologie, en sciences de l'éducation ou en gestion exploratoire, les méthodes qualitatives (entretiens, observation, analyse documentaire) permettent d'accéder au sens, aux représentations et aux logiques d'acteurs. Les résultats ne sont pas généralisables au sens statistique, mais ils produisent une compréhension fine et contextualisée des phénomènes.
              </p>
              <h3>Méthodes mixtes</h3>
              <p>
                De plus en plus fréquentes en sciences humaines et sociales, les méthodes mixtes combinent données qualitatives et quantitatives selon une logique séquentielle (qualitative d'abord pour explorer, puis quantitative pour tester) ou simultanée (les deux types de données sont collectés et analysés en parallèle). Elles permettent de tirer parti des avantages de chaque approche et de compenser leurs limites respectives.
              </p>
            </>
          ),
        },
        {
          id: "redaction-soutenance",
          title: "Rédiger chapitre par chapitre et préparer la soutenance",
          body: (
            <>
              <p>
                La rédaction d'une thèse de doctorat s'étend sur plusieurs années. Une organisation rigoureuse est indispensable pour éviter l'épuisement et les retards.
              </p>
              <h3>Rédiger au fur et à mesure</h3>
              <p>
                N'attendez pas d'avoir toutes vos données avant de commencer à rédiger. La revue de littérature et le chapitre méthodologique peuvent être rédigés très tôt dans le parcours. Les chapitres de résultats s'écrivent au fur et à mesure de l'analyse. Soumettez régulièrement vos brouillons à votre directeur — l'objectif est d'obtenir un retour rapide sur l'orientation, pas d'attendre d'avoir un chapitre parfait.
              </p>
              <h3>Gérer les révisions</h3>
              <p>
                Un chapitre de thèse subit généralement trois à cinq versions avant d'être accepté par le directeur. Intégrez les révisions sans les subir : chaque retour est une opportunité d'affiner l'argumentation. Utilisez un système de versionnage (Git, numérotation des fichiers) pour retrouver les versions précédentes en cas de besoin.
              </p>
              <h3>La pré-soutenance</h3>
              <p>
                En France, la soutenance de thèse de doctorat est précédée d'une pré-soutenance (ou présoutenance), parfois obligatoire selon les écoles doctorales, au cours de laquelle le doctorant présente son travail devant son directeur et d'autres membres du laboratoire. C'est l'occasion d'identifier les faiblesses avant le jury final.
              </p>
              <h3>La soutenance publique</h3>
              <p>
                La soutenance dure généralement deux à trois heures : une présentation de quarante-cinq minutes à une heure, suivie des questions du jury (trois à cinq membres). Préparez une présentation PowerPoint synthétique (vingt à trente slides) centrée sur la problématique, la méthodologie et les principaux résultats. Anticipez les questions probables sur vos limites méthodologiques, vos choix théoriques et les perspectives de recherche. Pour plus de conseils, consultez notre <Link href="/guide-soutenance">guide de la soutenance</Link>.
              </p>
              <h3>Le dépôt et la publication</h3>
              <p>
                Après la soutenance, le doctorant dispose généralement de trois mois pour déposer la version définitive de sa thèse sur la plateforme nationale TEL (Thèses En Ligne) ou sur la plateforme de son établissement. Si le jury a accordé une mention « confidentielle » (pour les thèses CIFRE ou celles contenant des données sensibles), la thèse n'est pas accessible au public pendant cinq ans. Les meilleures thèses sont parfois publiées sous forme de livre par des presses universitaires, après révision.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Il existe plusieurs types de thèses en France : doctorat universitaire, thèse d'exercice (médecine, pharmacie), DBA et thèse professionnelle.",
        "Le choix du directeur est déterminant : adéquation thématique, disponibilité et style d'encadrement comptent autant que la notoriété.",
        "La revue de littérature n'est pas une liste de résumés : c'est une mise en débat des auteurs autour de votre problématique.",
        "Le chapitre méthodologique justifie votre posture épistémologique, vos méthodes de collecte et d'analyse.",
        "Rédigez au fur et à mesure et soumettez régulièrement vos brouillons au directeur pour éviter les refontes tardives.",
        "La soutenance est une soutenance, pas un exposé : anticipez les questions du jury sur vos limites et vos choix.",
      ]}
      faqs={[
        {
          question: "Combien de temps dure une thèse de doctorat en France ?",
          answer: "La durée légale d'inscription est de six ans maximum (renouvelable sur dérogation). En pratique, les thèses financées par contrat doctoral durent trois ans. Les thèses CIFRE, les thèses en sciences humaines sans financement ou les thèses menées en parallèle d'une activité professionnelle durent souvent de quatre à six ans. La durée moyenne toutes disciplines confondues est d'environ quatre ans.",
        },
        {
          question: "Quelle est la longueur habituelle d'une thèse de doctorat ?",
          answer: "En sciences exactes, une thèse peut ne faire que 100 à 150 pages si elle est structurée autour d'articles publiés (thèse sur articles). En sciences humaines et sociales, la fourchette habituelle est de 300 à 600 pages, hors annexes. En droit ou en histoire, certaines thèses dépassent 800 pages. Votre directeur et votre école doctorale vous indiqueront les attendus de votre discipline.",
        },
        {
          question: "Peut-on rédiger sa thèse en anglais ?",
          answer: "En France, la loi Toubon exige que les thèses de doctorat soient rédigées en français, sauf dérogation accordée par le président de l'université. Les dérogations sont fréquentes dans les disciplines à forte internationalisation (sciences, économie, gestion, informatique). Dans ce cas, un résumé substantiel en français (au moins 4 pages) est obligatoire.",
        },
        {
          question: "Qu'est-ce qu'une thèse CIFRE ?",
          answer: "La CIFRE (Convention Industrielle de Formation par la Recherche) est un dispositif qui permet à une entreprise de recruter un doctorant en CDI ou CDD pour une durée de trois ans. Le doctorant conduit sa recherche dans l'entreprise tout en étant encadré par un laboratoire universitaire. L'ANRT (Association Nationale de la Recherche et de la Technologie) finance une partie du salaire. C'est la principale source de financement pour les thèses en sciences de gestion, en informatique et en ingénierie.",
        },
        {
          question: "Faut-il publier des articles pendant la thèse ?",
          answer: "Ce n'est pas obligatoire dans la plupart des disciplines en France, mais c'est fortement recommandé pour la carrière académique. En sciences exactes et en médecine, publier un ou deux articles dans des revues à comité de lecture avant la soutenance est quasi indispensable. En sciences humaines et sociales, la publication est moins systématique, mais participer à des conférences et soumettre des articles démontre l'inscription dans une communauté scientifique.",
        },
        {
          question: "Peut-on être accompagné pour la rédaction d'une thèse ?",
          answer: "Oui. Un rédacteur académique peut intervenir sur la structuration des chapitres, la révision linguistique, la mise en forme des références bibliographiques et la relecture. L'accompagnement à la rédaction est légal et reconnu dans le monde académique, à condition que le doctorant reste l'auteur intellectuel de son travail. Notre équipe accompagne régulièrement des doctorants en DBA, en thèses d'exercice et en thèses de Master.",
        },
      ]}
      related={[
        { href: "/services/these", label: "Notre service d'aide à la rédaction de thèse" },
        { href: "/guide-these-doctorat", label: "Guide de la thèse de doctorat" },
        { href: "/la-problematique-de-memoire", label: "Formuler sa problématique" },
        { href: "/guide-soutenance", label: "Guide de la soutenance" },
        { href: "/quels-sont-les-differents-types-de-memoires", label: "Les différents types de mémoires" },
        { href: "/blog/cadre-theorique-memoire", label: "Construire son cadre théorique" },
      ]}
    />
  );
}
