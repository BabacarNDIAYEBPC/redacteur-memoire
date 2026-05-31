import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function TfeInfirmierExemple() {
  return (
    <GuideExpertTemplate
      title="Exemple de TFE infirmier : structure commentée | Rédacteur Mémoire"
      metaDescription="Exemple de TFE infirmier expliqué partie par partie : situation d'appel, question de départ, cadre conceptuel, méthode et analyse. Trame commentée et bonnes pratiques."
      category="TFE Infirmier"
      categoryHref="/tfe-infirmier"
      h1="Exemple de TFE infirmier : structure commentée et bonnes pratiques"
      lead="Plutôt que de recopier un travail existant, mieux vaut comprendre la logique d'un TFE réussi. Cette trame commentée détaille chaque partie attendue par les IFSI, avec des extraits-types à adapter à votre propre situation de soins."
      updated="Mai 2026"
      readingTime="12 min"
      sections={[
        {
          id: "a-quoi-sert-un-exemple",
          title: "À quoi sert (vraiment) un exemple de TFE",
          body: (
            <>
              <p>
                Le Travail de Fin d'Études infirmier constitue l'ultime épreuve écrite avant le
                Diplôme d'État infirmier (DEI). Chaque année, des milliers d'étudiants cherchent un
                « exemple de TFE infirmier » pour se rassurer sur la forme attendue. C'est une démarche
                légitime : voir comment s'enchaînent la situation d'appel, la question de départ et le
                cadre conceptuel aide à se représenter le travail. Mais un exemple ne doit jamais servir
                de matrice à recopier.
              </p>
              <p>
                Un TFE est évalué sur la <strong>cohérence du cheminement</strong> entre une situation
                vécue en stage, un questionnement personnel et une exploration théorique. Or ce
                cheminement est par nature singulier : il dépend de votre étonnement, de votre terrain et
                des concepts que vous mobilisez. Copier un exemple revient donc à briser le fil
                conducteur que le jury cherche précisément à évaluer, sans parler du risque de plagiat
                détecté par les logiciels anti-plagiat utilisés par les IFSI.
              </p>
              <p>
                L'objectif de cette page est différent : vous montrer la <strong>structure type</strong>{" "}
                d'un TFE conforme à la méthodologie des instituts de formation, partie par partie, avec
                des extraits illustratifs anonymisés et reformulés. Vous pourrez ainsi calibrer la
                longueur, le ton et le niveau d'analyse attendus, tout en construisant un travail
                authentiquement vôtre.
              </p>
              <h3>Ce qu'un bon exemple permet de comprendre</h3>
              <ul>
                <li>La progression « en entonnoir » : du particulier (une scène clinique) au général (un questionnement professionnel).</li>
                <li>Le poids relatif de chaque partie : la situation d'appel reste brève, l'analyse occupe une place centrale.</li>
                <li>Le registre d'écriture : descriptif puis analytique, jamais affectif ou militant.</li>
                <li>L'articulation entre concepts théoriques et données de terrain, qui fait la valeur ajoutée du travail.</li>
              </ul>
              <h3>Inspiration n'est pas imitation</h3>
              <p>
                Il existe une différence majeure entre s'inspirer d'un modèle et le reproduire. S'inspirer,
                c'est observer comment un auteur a posé sa situation d'appel pour mieux poser la vôtre,
                comprendre comment il a relié un concept à son terrain, repérer le niveau de détail attendu
                dans l'analyse. Imiter, c'est reprendre ses formulations, sa problématique ou son plan
                d'entretien : une démarche stérile, car votre travail n'aura plus de cohérence interne.
              </p>
              <p>
                Gardez à l'esprit que le jury connaît les TFE qui circulent en ligne. Un travail qui sonne
                « déjà lu », dont la situation d'appel paraît artificielle ou dont les concepts ne
                correspondent pas vraiment à la scène décrite, éveille immédiatement la méfiance. La
                meilleure protection contre ce risque reste de partir de votre vécu réel : il est, par
                définition, unique et impossible à plagier.
              </p>
            </>
          ),
        },
        {
          id: "structure-globale",
          title: "La structure globale d'un TFE infirmier",
          body: (
            <>
              <p>
                Même si chaque IFSI publie sa propre charte de présentation, la structure de fond est
                très stable d'un institut à l'autre. Elle suit la logique de la démarche de recherche
                imposée par la compétence 8 du référentiel (« rechercher et traiter des données
                professionnelles et scientifiques »). Voici la trame que l'on retrouve dans la grande
                majorité des travaux validés.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Partie</th>
                    <th>Contenu attendu</th>
                    <th>Volume indicatif</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Introduction</td>
                    <td>Présentation du sujet, annonce du cheminement</td>
                    <td>1 à 2 pages</td>
                  </tr>
                  <tr>
                    <td>Situation d'appel</td>
                    <td>Récit clinique vécu en stage</td>
                    <td>1 à 2 pages</td>
                  </tr>
                  <tr>
                    <td>Questionnement</td>
                    <td>Étonnements, questions de départ provisoires</td>
                    <td>2 à 3 pages</td>
                  </tr>
                  <tr>
                    <td>Cadre conceptuel</td>
                    <td>Concepts et théories de soins mobilisés</td>
                    <td>8 à 15 pages</td>
                  </tr>
                  <tr>
                    <td>Méthodologie</td>
                    <td>Outil d'enquête, population, modalités</td>
                    <td>3 à 5 pages</td>
                  </tr>
                  <tr>
                    <td>Analyse</td>
                    <td>Croisement données / théorie</td>
                    <td>8 à 12 pages</td>
                  </tr>
                  <tr>
                    <td>Conclusion</td>
                    <td>Réponse, limites, perspective professionnelle</td>
                    <td>1 à 2 pages</td>
                  </tr>
                </tbody>
              </table>
              <p>
                Au total, un TFE infirmier oscille le plus souvent entre 40 et 80 pages, annexes
                comprises. Ce n'est pas le volume qui compte mais la densité du raisonnement. Un travail
                de 45 pages parfaitement articulé est mieux noté qu'un document de 80 pages dilué. Pour
                approfondir la méthode complète, consultez notre{" "}
                <Link href="/guide-tfe-infirmier">guide du TFE infirmier</Link>.
              </p>
              <h3>L'introduction et la conclusion : des charnières</h3>
              <p>
                Deux parties courtes méritent une attention particulière car elles encadrent le travail.
                L'introduction présente le sujet, explique pourquoi il vous a interpellé et annonce le plan
                du mémoire ; elle se rédige souvent en dernier, une fois le travail abouti, pour refléter
                fidèlement son contenu. La conclusion, elle, répond à la question de recherche, reconnaît
                les limites du travail et ouvre sur une perspective professionnelle. Ces deux charnières
                sont les premières lues par le jury : elles doivent être impeccables, sans coquille, et
                donner d'emblée une impression de rigueur.
              </p>
              <p>
                Entre ces deux bornes, le corps du TFE doit présenter une <strong>continuité parfaite</strong> :
                la situation d'appel annonce le questionnement, qui débouche sur la question de départ,
                laquelle commande le choix des concepts, lesquels orientent la grille d'entretien, dont
                l'analyse répond enfin à la question de recherche. Si l'on peut résumer ce fil en une seule
                phrase fluide, la structure tient. Si le résumé bute quelque part, c'est qu'une partie ne
                joue pas son rôle de relais.
              </p>
            </>
          ),
        },
        {
          id: "situation-appel",
          title: "Exemple de situation d'appel commentée",
          body: (
            <>
              <p>
                La situation d'appel — parfois appelée « situation d'amorce » ou « situation
                interpellante » — ouvre le travail. Elle relate une scène clinique réellement vécue en
                stage qui a suscité un étonnement, un inconfort ou un questionnement. Elle doit être
                concrète, datée, située, mais anonymisée (ni nom de patient, ni nom d'établissement).
              </p>
              <h3>Extrait illustratif (reformulé)</h3>
              <p>
                <em>
                  « Lors de mon stage de deuxième année en service de médecine gériatrique, j'ai pris en
                  charge Madame V., 84 ans, hospitalisée pour une décompensation cardiaque. Au moment des
                  soins du matin, elle refusait systématiquement la toilette, repoussant ma main et
                  détournant le regard. L'équipe me conseillait de "passer outre" pour respecter le
                  planning. Je me suis sentie partagée entre l'organisation du service et le respect du
                  refus de la patiente. »
                </em>
              </p>
              <p>
                Cet extrait fonctionne parce qu'il est <strong>descriptif et factuel</strong> : il pose
                un décor (lieu, contexte, personne), une action (le refus de soin) et une tension (le
                conflit entre planning et respect de la volonté). Il ne juge pas l'équipe, ne dramatise
                pas, et ne contient pas encore d'analyse. L'analyse viendra plus tard.
              </p>
              <h3>Erreurs fréquentes à éviter</h3>
              <ul>
                <li>Raconter une situation trop banale, sans réelle tension professionnelle.</li>
                <li>Mélanger récit et interprétation dès la situation d'appel.</li>
                <li>Choisir une scène trop large (« le manque de personnel »), impossible à problématiser.</li>
                <li>Oublier l'anonymisation, ce qui constitue une faute déontologique.</li>
              </ul>
              <p>
                Pour vous aider à formaliser cette étape, l'article{" "}
                <Link href="/blog/rediger-tfe-infirmier">comment rédiger son TFE infirmier</Link> détaille
                les critères d'une bonne situation d'appel.
              </p>
            </>
          ),
        },
        {
          id: "questionnement",
          title: "Du questionnement à la question de départ",
          body: (
            <>
              <p>
                Après la situation d'appel vient le temps du questionnement. Il s'agit de transformer un
                ressenti en interrogations professionnelles précises. C'est l'étape la plus délicate, car
                elle conditionne tout le reste du travail. Le jury vérifie ici votre capacité à prendre
                du recul.
              </p>
              <h3>Du général au précis : la liste des étonnements</h3>
              <p>
                On commence par lister les questions brutes que soulève la situation, sans filtre :
              </p>
              <ul>
                <li>Pourquoi une patiente refuse-t-elle un soin pourtant nécessaire ?</li>
                <li>Comment concilier respect de l'autonomie et obligation de soin ?</li>
                <li>Quelle place pour le consentement chez la personne âgée hospitalisée ?</li>
                <li>Comment l'organisation du service influence-t-elle la relation soignant-soigné ?</li>
              </ul>
              <p>
                On regroupe ensuite ces questions par thèmes (refus de soin, autonomie, organisation) pour
                faire émerger un axe dominant. C'est cet axe qui deviendra la{" "}
                <strong>question de départ</strong>.
              </p>
              <h3>Exemple de question de départ aboutie</h3>
              <p>
                <em>
                  « En quoi la prise en compte du refus de soin chez la personne âgée influence-t-elle la
                  posture relationnelle de l'infirmier ? »
                </em>
              </p>
              <p>
                Cette question est ouverte (elle commence par « en quoi »), centrée sur le rôle infirmier,
                et suffisamment circonscrite pour être explorée en quelques dizaines de pages. Pour
                approfondir cette transformation, consultez notre page dédiée à la{" "}
                <Link href="/tfe-infirmier-problematique">problématique de TFE infirmier</Link>.
              </p>
            </>
          ),
        },
        {
          id: "cadre-conceptuel",
          title: "Exemple de cadre conceptuel",
          body: (
            <>
              <p>
                Le cadre conceptuel est le cœur théorique du TFE. À partir de la question de départ, vous
                identifiez deux à quatre concepts clés, que vous définissez et explorez à l'aide d'auteurs
                reconnus et de sources scientifiques. Reprenons notre exemple sur le refus de soin.
              </p>
              <h3>Les concepts retenus</h3>
              <ul>
                <li>
                  <strong>Le refus de soin</strong> : définition juridique (loi du 4 mars 2002,
                  consentement), définition clinique, distinction entre refus ponctuel et opposition
                  durable.
                </li>
                <li>
                  <strong>L'autonomie et le consentement</strong> : approche éthique, principe de respect
                  de la personne, notion de capacité de discernement chez la personne âgée.
                </li>
                <li>
                  <strong>La relation soignant-soigné</strong> : mobilisation de Walter Hesbeen (« prendre
                  soin ») et de la relation d'aide selon Carl Rogers.
                </li>
              </ul>
              <h3>Extrait illustratif (reformulé)</h3>
              <p>
                <em>
                  « Selon Walter Hesbeen (1997), prendre soin ne se réduit pas à la réalisation d'actes
                  techniques mais consiste à porter une attention particulière à la personne dans sa
                  singularité. Cette conception éclaire la situation de Madame V. : son refus n'est pas un
                  obstacle à contourner, mais un message à comprendre. »
                </em>
              </p>
              <p>
                Un bon cadre conceptuel ne se contente pas d'empiler des définitions : il{" "}
                <strong>tisse des liens</strong> entre les concepts et la situation initiale. Chaque
                paragraphe doit faire avancer la réflexion vers une hypothèse. Pour construire cette partie
                en profondeur, consultez notre page{" "}
                <Link href="/tfe-infirmier-cadre-conceptuel">cadre conceptuel d'un TFE infirmier</Link>.
              </p>
            </>
          ),
        },
        {
          id: "methode-analyse",
          title: "Exemple de méthode et d'analyse",
          body: (
            <>
              <p>
                La phase d'enquête vise à confronter votre cadre théorique au terrain. En TFE infirmier,
                l'outil le plus courant est l'<strong>entretien semi-directif</strong> mené auprès de
                quelques professionnels (souvent deux à quatre IDE). Le questionnaire est plus rare car il
                se prête mal à l'exploration des représentations.
              </p>
              <h3>Présentation de la méthode</h3>
              <p>
                Dans cette partie, vous justifiez le choix de l'outil, décrivez la population interrogée
                (sans la nommer), expliquez la construction de la grille d'entretien et précisez les
                conditions de recueil (lieu, durée, anonymat, consentement). Vous mentionnez aussi les
                limites méthodologiques : faible échantillon, biais de désirabilité, subjectivité de
                l'analyse.
              </p>
              <h3>Extrait d'analyse (reformulé)</h3>
              <p>
                <em>
                  « Les trois infirmières interrogées évoquent toutes le manque de temps comme premier
                  frein à la prise en compte du refus. L'IDE 2 explique : "On n'a pas le temps de
                  négocier, alors on revient plus tard." Cette donnée rejoint le concept d'organisation du
                  travail développé dans le cadre conceptuel, et nuance l'idéal du prendre soin de Hesbeen
                  face aux contraintes du réel. »
                </em>
              </p>
              <p>
                L'analyse ne consiste pas à résumer les entretiens, mais à les{" "}
                <strong>croiser avec la théorie</strong> et à faire émerger des convergences, des écarts
                et de nouvelles questions. C'est ce mouvement de va-et-vient qui démontre votre capacité
                réflexive, l'objectif central du TFE.
              </p>
              <h3>Organiser l'analyse par thèmes</h3>
              <p>
                Une analyse lisible ne suit pas l'ordre des questions posées, mais s'organise par grands
                thèmes émergents. Concrètement, on relit toutes les retranscriptions, on repère les idées
                récurrentes (le manque de temps, le poids de l'équipe, le rapport au refus) et on regroupe
                les verbatims sous chaque thème. Pour chaque thème, on présente les propos recueillis, on
                les met en regard du cadre conceptuel, puis on dégage une interprétation. Cette
                organisation thématique est attendue par la plupart des IFSI car elle démontre un véritable
                travail de traitement des données, et non une simple paraphrase des entretiens.
              </p>
              <h3>Ce que le jury valorise dans l'analyse</h3>
              <p>
                Le jury cherche trois qualités : la capacité à <strong>distinguer le dire et le faire</strong>{" "}
                (ce que les soignants affirment versus ce qu'ils décrivent réellement), l'aptitude à{" "}
                <strong>nuancer</strong> (ne pas tirer de conclusions générales d'un petit échantillon) et
                l'honnêteté qui consiste à reconnaître quand les données <strong>contredisent</strong>{" "}
                l'hypothèse de départ. Un écart entre théorie et terrain n'est jamais un échec : c'est
                souvent le résultat le plus intéressant à analyser, car il révèle la complexité du réel.
              </p>
            </>
          ),
        },
        {
          id: "conclusion-bonnes-pratiques",
          title: "Conclusion et bonnes pratiques de rédaction",
          body: (
            <>
              <p>
                La conclusion répond à la question de départ à la lumière de l'analyse, reconnaît
                honnêtement les limites du travail et ouvre sur une perspective professionnelle (un projet,
                une piste d'amélioration, un questionnement nouveau). Elle ne doit introduire aucun élément
                nouveau.
              </p>
              <h3>Check-list finale avant dépôt</h3>
              <ul>
                <li>Le fil conducteur situation → question → concepts → analyse est lisible de bout en bout.</li>
                <li>Toutes les sources sont citées selon les normes (APA ou Vancouver selon votre IFSI).</li>
                <li>Les patients et établissements sont anonymisés.</li>
                <li>La pagination, le sommaire et la page de garde respectent la charte de l'institut.</li>
                <li>Le taux de similitude anti-plagiat est inférieur au seuil exigé (souvent 10 à 15 %).</li>
                <li>L'orthographe et la syntaxe ont été relues, idéalement par une tierce personne.</li>
              </ul>
              <p>
                Pour soigner la présentation formelle, les articles{" "}
                <Link href="/blog/page-de-garde-memoire">page de garde</Link> et{" "}
                <Link href="/blog/rediger-bibliographie-memoire">bibliographie</Link> proposent des
                modèles directement transposables. Et si vous bloquez sur une partie précise, notre{" "}
                <Link href="/tfe-infirmier">accompagnement TFE infirmier</Link> peut vous aider à
                structurer votre cheminement sans jamais rédiger à votre place ce qui relève de votre
                vécu.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Un exemple de TFE sert à comprendre la structure, jamais à être recopié.",
        "La trame type : situation d'appel, questionnement, cadre conceptuel, méthode, analyse, conclusion.",
        "La situation d'appel reste descriptive ; l'analyse vient plus tard.",
        "La question de départ doit être ouverte, centrée sur le rôle infirmier et circonscrite.",
        "Le cadre conceptuel tisse des liens entre concepts et terrain, il ne se contente pas de définir.",
        "L'analyse croise données d'entretien et théorie : c'est là que se joue la note.",
        "Anonymisation, normes de citation et taux anti-plagiat sont des critères éliminatoires.",
      ]}
      faqs={[
        {
          question: "Puis-je télécharger un exemple de TFE infirmier complet et gratuit ?",
          answer:
            "Des TFE complets circulent en ligne, mais les utiliser est risqué : les IFSI passent les travaux dans des logiciels anti-plagiat qui détectent les copies. Mieux vaut s'inspirer de la structure et rédiger un travail original à partir de votre propre situation de stage.",
        },
        {
          question: "Combien de pages doit faire un TFE infirmier ?",
          answer:
            "La fourchette habituelle se situe entre 40 et 80 pages, annexes incluses. Chaque IFSI fixe ses propres bornes dans sa charte de présentation. La densité du raisonnement compte davantage que le nombre de pages.",
        },
        {
          question: "Quelle est la partie la plus importante d'un TFE ?",
          answer:
            "L'analyse des données est généralement la plus valorisée car elle démontre votre capacité réflexive. Elle doit croiser les propos recueillis avec le cadre conceptuel, et non se contenter de résumer les entretiens.",
        },
        {
          question: "Quelle différence entre situation d'appel et problématique ?",
          answer:
            "La situation d'appel est le récit factuel d'une scène vécue en stage. La problématique est le raisonnement qui transforme cette scène en question de recherche, en passant par les étonnements et la question de départ.",
        },
        {
          question: "Dois-je interroger des patients pour mon enquête ?",
          answer:
            "Non, l'enquête de TFE se mène presque toujours auprès de professionnels (infirmiers, cadres), pas de patients, pour des raisons éthiques et réglementaires. L'entretien semi-directif auprès de quelques IDE est l'outil le plus fréquent.",
        },
      ]}
      related={[
        { href: "/tfe-infirmier-sujet", label: "Sujet de TFE infirmier : idées et thèmes" },
        { href: "/tfe-infirmier-problematique", label: "Problématique de TFE infirmier" },
        { href: "/tfe-infirmier-cadre-conceptuel", label: "Cadre conceptuel d'un TFE infirmier" },
        { href: "/tfe-infirmier-soutenance", label: "Soutenance de TFE infirmier" },
        { href: "/guide-tfe-infirmier", label: "Guide complet du TFE infirmier" },
        { href: "/blog/rediger-tfe-infirmier", label: "Comment rédiger son TFE infirmier" },
      ]}
    />
  );
}
