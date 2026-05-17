import { Link } from "wouter";
import { PillarTemplate } from "@/components/PillarTemplate";

export function GuideTheseDoctorat() {
  return (
    <PillarTemplate
      slug="/guide-these-doctorat"
      breadcrumbName="Guide thèse de doctorat"
      metaTitle="Guide complet de la thèse de doctorat 2026 — Méthodologie, rédaction, soutenance | Rédacteur Mémoire"
      metaDescription="Tout sur la thèse de doctorat : choix du directeur, problématique, état de l'art, méthodologie, rédaction, valorisation, soutenance. Méthode validée sur 20+ thèses accompagnées."
      heroTitlePrefix="Le guide complet de la"
      heroTitleHighlight="thèse de doctorat"
      heroSubtitle="Du choix du directeur de thèse à la soutenance finale — toute la méthodologie d'un projet doctoral de 3 à 6 ans. Accompagnement personnalisé, plus de 20 thèses soutenues avec succès."
      ctaTitle="Besoin d'aide pour votre thèse ?"
      tocItems={[
        { id: "definition", label: "1. Qu'est-ce qu'un doctorat ?" },
        { id: "directeur", label: "2. Choisir son directeur de thèse" },
        { id: "problematique", label: "3. Problématique & question" },
        { id: "etatArt", label: "4. État de l'art" },
        { id: "methodo", label: "5. Méthodologie doctorale" },
        { id: "redaction", label: "6. Rédaction (200-400 pages)" },
        { id: "publications", label: "7. Publications & valorisation" },
        { id: "soutenance", label: "8. Soutenance & jury" },
      ]}
      sections={[
        {
          id: "definition",
          title: "1. Qu'est-ce qu'un doctorat ?",
          content: (
            <>
              <p>
                Le <strong className="text-primary">doctorat</strong> est le plus haut grade universitaire (bac + 8). Il atteste la capacité à <strong className="text-primary">produire une connaissance scientifique originale</strong> et à la défendre devant la communauté académique.
              </p>
              <p>
                <strong className="text-primary">Durée moyenne :</strong> 3 ans en sciences dures, 4 à 6 ans en SHS. Volume final : <strong className="text-primary">200 à 400 pages</strong> en sciences sociales, 80 à 150 pages (par articles) en sciences expérimentales.
              </p>
              <p>
                <strong className="text-primary">Inscription :</strong> en école doctorale, sous la direction d'un Habilité à Diriger des Recherches (HDR). Financement par contrat doctoral (CDI 36 mois, ≈ 1 800 € net), CIFRE (entreprise), bourse de recherche, ou autofinancement.
              </p>
            </>
          ),
        },
        {
          id: "directeur",
          title: "2. Choisir son directeur de thèse",
          bg: "gray",
          content: (
            <>
              <p>
                Le choix du directeur de thèse est <strong className="text-primary">la décision la plus structurante</strong> de tout le doctorat. Critères à pondérer :
              </p>
              <ul>
                <li><strong>Domaine d'expertise</strong> — il doit publier sur votre sujet (vérifiez sur HAL, Cairn, Google Scholar)</li>
                <li><strong>Disponibilité réelle</strong> — combien de doctorants en cours ? Un directeur avec 10+ doctorants ne pourra pas vous suivre.</li>
                <li><strong>Réseau scientifique</strong> — colloques, comités de revues, codirection internationale</li>
                <li><strong>Compatibilité humaine</strong> — vous allez le voir 1 fois par mois pendant 3 à 6 ans</li>
                <li><strong>Taux de soutenance</strong> — combien de ses doctorants ont effectivement soutenu ?</li>
              </ul>
              <p>
                <strong className="text-primary">Premier contact :</strong> email court (10 lignes) présentant votre parcours, votre projet en 3 lignes, et une question précise. Joindre CV + relevés Master. Toujours plusieurs directeurs contactés en parallèle.
              </p>
            </>
          ),
        },
        {
          id: "problematique",
          title: "3. Problématique & question doctorale",
          content: (
            <>
              <p>
                Une problématique doctorale dépasse de loin celle d'un mémoire de Master. Elle doit <strong className="text-primary">renouveler un champ disciplinaire</strong> et apporter une contribution originale identifiable.
              </p>
              <p><strong className="text-primary">Critères d'une bonne problématique doctorale :</strong></p>
              <ul>
                <li><strong>Originalité scientifique</strong> — un « gap » identifié dans la littérature internationale (pas seulement francophone)</li>
                <li><strong>Faisabilité sur 3-4 ans</strong> — terrain accessible, méthode maîtrisable, données disponibles</li>
                <li><strong>Triple ancrage</strong> — théorique, méthodologique, empirique</li>
                <li><strong>Publiabilité</strong> — peut donner lieu à 2-4 articles dans des revues à comité de lecture</li>
              </ul>
              <p>
                <strong className="text-primary">Format usuel :</strong> 1 question principale + 2 à 4 sous-questions de recherche, chacune correspondant à un chapitre empirique ou à un article publié.
              </p>
            </>
          ),
        },
        {
          id: "etatArt",
          title: "4. État de l'art exhaustif",
          bg: "gray",
          content: (
            <>
              <p>
                L'état de l'art doctoral fait <strong className="text-primary">50 à 80 pages</strong> et mobilise <strong className="text-primary">300 à 800 références</strong>, dont au moins 60 % d'articles internationaux en anglais.
              </p>
              <p><strong className="text-primary">Bases de données indispensables :</strong></p>
              <ul>
                <li>Web of Science, Scopus, JSTOR, ScienceDirect</li>
                <li>Google Scholar (pour le « citation tracking »)</li>
                <li>Persée, Cairn, HAL, theses.fr pour la France</li>
                <li>SSRN (économie, gestion), PubMed (santé), arXiv (sciences dures)</li>
              </ul>
              <p>
                Outils de gestion bibliographique <strong className="text-primary">obligatoires</strong> : Zotero (gratuit) ou EndNote. Indispensable pour gérer 500+ références sur plusieurs années.
              </p>
              <p>
                <strong className="text-primary">Différence avec un Master :</strong> l'état de l'art doctoral n'est pas un résumé, c'est une <strong className="text-primary">construction critique</strong> qui débouche sur l'identification précise du gap que la thèse va combler.
              </p>
            </>
          ),
        },
        {
          id: "methodo",
          title: "5. Méthodologie doctorale",
          content: (
            <>
              <p>
                La méthodologie doctorale est <strong className="text-primary">justifiée philosophiquement</strong> (positionnement épistémologique : positivisme, constructivisme, pragmatisme, critical realism…) avant d'être technique.
              </p>
              <p><strong className="text-primary">Approches courantes en SHS :</strong></p>
              <ul>
                <li><strong>Étude de cas multiples</strong> — 4 à 8 cas comparés (méthode Yin)</li>
                <li><strong>Étude longitudinale</strong> — suivi du même terrain sur 2-4 ans</li>
                <li><strong>Méthodes mixtes</strong> — séquentielles ou concomitantes</li>
                <li><strong>Théorie ancrée (grounded theory)</strong> — émergence inductive de concepts</li>
                <li><strong>Recherche-action</strong> — implication transformative dans le terrain</li>
                <li><strong>Analyse de réseaux sociaux</strong> — pour les phénomènes relationnels</li>
              </ul>
              <p>
                <strong className="text-primary">Comité de suivi de thèse (CSI)</strong> obligatoire annuel depuis 2016 : validation des avancées, autorisation de réinscription, identification précoce des blocages.
              </p>
            </>
          ),
        },
        {
          id: "redaction",
          title: "6. Rédaction de la thèse",
          bg: "gray",
          content: (
            <>
              <p>
                Deux formats principaux :
              </p>
              <ul>
                <li><strong className="text-primary">Thèse monographique</strong> (250-400 pages) — un seul texte structuré en 6-8 chapitres. Standard en SHS françaises.</li>
                <li><strong className="text-primary">Thèse sur articles</strong> (100-150 pages) — introduction générale + 3-4 articles publiés ou soumis + conclusion. Standard en sciences dures, gestion, économie.</li>
              </ul>
              <p>
                <strong className="text-primary">Discipline d'écriture :</strong> rédiger 500 à 1 000 mots par jour, 5 jours sur 7, pendant 18 mois. Toute autre stratégie (« je rédigerai à la fin ») finit en panique à 6 mois de la soutenance.
              </p>
              <p>
                <strong className="text-primary">Outils :</strong> LaTeX (sciences dures et économie) ou Word avec styles (SHS). Numérotation automatique, table des matières, table des figures, index, glossaire — tout doit être généré automatiquement, jamais à la main.
              </p>
            </>
          ),
        },
        {
          id: "publications",
          title: "7. Publications & valorisation",
          content: (
            <>
              <p>
                Un doctorat moderne se valide aussi par les <strong className="text-primary">publications scientifiques</strong>. Objectif réaliste :
              </p>
              <ul>
                <li><strong>2 à 3 articles</strong> soumis ou publiés en revue à comité de lecture (classées HCERES, FNEGE, CNRS)</li>
                <li><strong>3 à 5 communications</strong> en colloques scientifiques (au moins 1 international)</li>
                <li><strong>1 chapitre d'ouvrage collectif</strong> si possible</li>
                <li><strong>Vulgarisation</strong> — articles The Conversation, podcast, presse spécialisée</li>
              </ul>
              <p>
                Ces publications conditionnent <strong className="text-primary">l'employabilité académique</strong> post-thèse. Sans publications, devenir Maître de Conférences est quasi impossible.
              </p>
              <p>
                <Link href="/article-scientifique" className="text-secondary font-semibold underline underline-offset-4">Service d'aide à l'article scientifique</Link>.
              </p>
            </>
          ),
        },
        {
          id: "soutenance",
          title: "8. Soutenance & jury",
          bg: "gray",
          content: (
            <>
              <p>
                La soutenance de thèse dure <strong className="text-primary">3 à 5 heures</strong>. Jury de 5 à 7 personnes : 2 rapporteurs (extérieurs à l'école doctorale), 2 examinateurs, le directeur de thèse, parfois un président de jury.
              </p>
              <p>
                <strong className="text-primary">Déroulement :</strong> exposé du candidat (40-60 min) → questions de chaque membre du jury (15-30 min par membre) → délibération à huis clos (30-60 min) → annonce publique.
              </p>
              <p>
                <strong className="text-primary">Mentions :</strong> les mentions ont été supprimées depuis 2016 dans le décret officiel, mais en pratique « félicitations du jury à l'unanimité » reste utilisé officieusement, et conditionne souvent l'accès aux qualifications CNU.
              </p>
              <p>
                <strong className="text-primary">Après la soutenance :</strong> dépôt du manuscrit corrigé dans theses.fr (obligatoire, libre accès), inscription sur la liste de qualification CNU pour postuler comme Maître de Conférences.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Combien de temps dure un doctorat ?", a: "Officiellement 3 ans (contrat doctoral). En pratique : 3 ans en sciences dures (avec contrat de financement), 4 à 6 ans en SHS, parfois plus en cas d'autofinancement ou de difficultés terrain." },
        { q: "Faut-il un Master pour s'inscrire en thèse ?", a: "Oui, un Master 2 Recherche ou indifférencié avec mention Bien minimum. Les Masters professionnels purs sont acceptés au cas par cas, parfois conditionnés à une année de complément." },
        { q: "Combien coûte une aide à la thèse de doctorat ?", a: "30 € par page chez Rédacteur Mémoire, soit 6 000 à 12 000 € pour une thèse complète. Plus généralement, l'accompagnement se fait par module : aide à l'état de l'art, à un chapitre empirique, ou à la mise en forme finale." },
        { q: "Peut-on faire une thèse en travaillant à temps plein ?", a: "Oui, en doctorat « hors contrat » ou financé par CIFRE (en entreprise) ou COD (collectivité). Compter alors 5 à 8 ans au lieu de 3. Plus rare et plus difficile, mais possible avec une bonne organisation." },
        { q: "Quelle différence entre thèse et HDR ?", a: "La thèse de doctorat (bac+8) est le premier diplôme de recherche. L'Habilitation à Diriger des Recherches (HDR) est obtenue 5 à 15 ans après le doctorat et permet de diriger soi-même des doctorants. La HDR n'est plus exigée pour devenir MCF, mais l'est pour devenir Professeur." },
        { q: "Quel est le taux d'échec en doctorat ?", a: "Environ 20 à 30 % des inscrits ne soutiennent jamais. Causes principales : financement insuffisant, conflit avec le directeur, problème de terrain, épuisement, choix de carrière différent. Le taux de soutenance dépasse 80 % chez les contrats doctoraux." },
        { q: "Après le doctorat, peut-on travailler en entreprise ?", a: "Absolument. Les docteurs sont recherchés en R&D, consulting (Big 4, McKinsey, BCG), industrie pharma, banque, data science. Le crédit d'impôt CIR encourage l'embauche de docteurs en CDI (double exonération de cotisations 2 ans)." },
      ]}
      related={[
        {
          heading: "Services recherche",
          items: [
            { path: "/article-scientifique", label: "Article scientifique" },
            { path: "/coaching-soutenance", label: "Coaching soutenance" },
            { path: "/powerpoint-soutenance", label: "PowerPoint thèse" },
            { path: "/contact", label: "Devis sur mesure" },
          ],
          cols: 4,
        },
        {
          heading: "Autres guides piliers",
          items: [
            { path: "/guide-memoire-master", label: "Guide mémoire Master" },
            { path: "/guide-tfe-infirmier", label: "Guide TFE infirmier" },
            { path: "/guide-vae", label: "Guide VAE" },
            { path: "/guide-soutenance", label: "Guide soutenance" },
          ],
          cols: 4,
        },
      ]}
    />
  );
}
