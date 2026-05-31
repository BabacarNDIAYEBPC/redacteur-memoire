import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function TfeInfirmierCadreConceptuel() {
  return (
    <GuideExpertTemplate
      title="Cadre conceptuel TFE infirmier : concepts et théories | Rédacteur Mémoire"
      metaDescription="Construire le cadre conceptuel d'un TFE infirmier : concepts (caring, relation d'aide, douleur), théoriciens (Watson, Hesbeen) et articulation concepts/terrain."
      category="TFE Infirmier"
      categoryHref="/tfe-infirmier"
      h1="Cadre conceptuel d'un TFE infirmier : concepts et théories de soins"
      lead="Le cadre conceptuel est le socle théorique du TFE. Cette page explique comment sélectionner ses concepts, mobiliser les grands théoriciens des sciences infirmières et articuler la théorie avec la situation de terrain."
      updated="Mai 2026"
      readingTime="13 min"
      sections={[
        {
          id: "definition-role",
          title: "Définition et rôle du cadre conceptuel",
          body: (
            <>
              <p>
                Le cadre conceptuel — parfois nommé « cadre théorique » ou « cadre de référence » — est la
                partie du TFE infirmier où vous explorez, à l'aide de la littérature scientifique, les
                notions clés soulevées par votre question de départ. C'est généralement la section la plus
                longue du travail (8 à 15 pages) et celle qui démontre votre capacité à mobiliser des
                savoirs pour éclairer une situation de soins.
              </p>
              <p>
                Son rôle est triple. D'abord, il <strong>définit</strong> précisément les concepts que vous
                employez, pour éviter les malentendus et asseoir votre rigueur. Ensuite, il{" "}
                <strong>approfondit</strong> ces concepts grâce aux auteurs de référence, en montrant leurs
                différentes facettes. Enfin, il <strong>relie</strong> sans cesse la théorie à votre
                situation d'appel, préparant ainsi l'analyse des données.
              </p>
              <p>
                Une confusion fréquente consiste à voir le cadre conceptuel comme un simple « cours » sur
                des notions. Ce n'est pas le cas : ce n'est pas une encyclopédie, mais une{" "}
                <strong>construction orientée</strong> par votre question. Chaque concept est choisi parce
                qu'il aide à comprendre votre problème, et chaque développement doit faire avancer votre
                raisonnement vers une hypothèse ou une question de recherche affinée. Pour situer cette
                partie dans l'ensemble du travail, consultez notre{" "}
                <Link href="/tfe-infirmier-exemple">exemple de TFE commenté</Link>.
              </p>
            </>
          ),
        },
        {
          id: "choisir-concepts",
          title: "Choisir et délimiter ses concepts",
          body: (
            <>
              <p>
                Le choix des concepts découle directement de la question de départ. C'est pourquoi une{" "}
                <Link href="/tfe-infirmier-problematique">problématique</Link> bien construite simplifie
                énormément cette étape : les concepts clés y sont déjà annoncés. En règle générale, on
                retient deux à quatre concepts. En dessous, le cadre manque de profondeur ; au-delà, il
                part dans tous les sens.
              </p>
              <h3>Identifier les mots-clés de la question</h3>
              <p>
                Reprenez votre question de départ et soulignez les notions importantes. Par exemple, dans
                « En quoi la prise en compte du refus de soin influence-t-elle la posture relationnelle de
                l'infirmier ? », trois concepts émergent : le <strong>refus de soin</strong>, la{" "}
                <strong>posture relationnelle</strong> (ou relation d'aide) et, en arrière-plan,
                l'<strong>autonomie</strong> du patient.
              </p>
              <h3>Délimiter chaque concept</h3>
              <p>
                Un concept comme « la communication » est trop vaste pour être traité entièrement.
                Délimitez-le : communication verbale et non verbale dans le soin ? communication en
                situation de crise ? La délimitation évite le hors-sujet et garantit la profondeur. Posez
                pour chaque concept les questions : qu'est-ce que j'en retiens pour mon sujet ? qu'est-ce
                que j'écarte volontairement ?
              </p>
              <h3>Hiérarchiser les concepts</h3>
              <p>
                Tous les concepts n'ont pas le même poids. Identifiez le concept central (celui qui répond
                le plus directement à la question) et les concepts secondaires qui l'éclairent. Cette
                hiérarchie structurera votre plan. Pour choisir le bon angle dès le départ, notre page{" "}
                <Link href="/tfe-infirmier-sujet">sujet de TFE infirmier</Link> aide à cadrer le thème.
              </p>
              <h3>Distinguer concept, notion et thème</h3>
              <p>
                Une rigueur de vocabulaire facilite la construction du cadre. Un <strong>thème</strong> est
                un domaine large (la fin de vie, la relation). Une <strong>notion</strong> est une idée
                générale, parfois floue (le respect, la confiance). Un <strong>concept</strong>, lui, est
                une idée définie, stabilisée par la littérature scientifique et munie de critères (le
                caring, la relation d'aide, l'autonomie). Le cadre conceptuel se construit sur des
                concepts, pas sur des thèmes ni des notions vagues. Si vous ne trouvez pas de définition de
                référence pour une idée que vous voulez explorer, c'est probablement qu'elle n'est pas un
                concept mais une notion à reformuler.
              </p>
              <p>
                Posez-vous systématiquement la question : « ce mot a-t-il une définition scientifique
                reconnue, portée par des auteurs ? » Si oui, c'est un bon candidat pour votre cadre. Si
                non, cherchez le concept sous-jacent. Par exemple, derrière la notion floue de « bonne
                distance » se cache le concept de juste distance professionnelle, bien documenté en
                sciences infirmières.
              </p>
            </>
          ),
        },
        {
          id: "grands-theoriciens",
          title: "Les grands théoriciens des sciences infirmières",
          body: (
            <>
              <p>
                Un cadre conceptuel solide s'appuie sur des auteurs reconnus. Les sciences infirmières
                disposent de leurs propres théoriciens, qu'il est précieux de connaître. Voici les
                références les plus mobilisées en TFE, avec leur apport principal.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Auteur</th>
                    <th>Concept clé</th>
                    <th>Apport pour le TFE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jean Watson</td>
                    <td>Le caring</td>
                    <td>Le soin comme relation humaine et transpersonnelle.</td>
                  </tr>
                  <tr>
                    <td>Walter Hesbeen</td>
                    <td>Prendre soin</td>
                    <td>Distinction entre faire des soins et prendre soin de la personne.</td>
                  </tr>
                  <tr>
                    <td>Virginia Henderson</td>
                    <td>Les 14 besoins fondamentaux</td>
                    <td>Cadre d'analyse des besoins du patient.</td>
                  </tr>
                  <tr>
                    <td>Carl Rogers</td>
                    <td>La relation d'aide</td>
                    <td>Empathie, écoute active, considération positive inconditionnelle.</td>
                  </tr>
                  <tr>
                    <td>Marie-Françoise Collière</td>
                    <td>Soigner / le soin</td>
                    <td>Histoire et sens du soin infirmier.</td>
                  </tr>
                </tbody>
              </table>
              <p>
                Au-delà de ces figures, mobilisez aussi des auteurs spécifiques à votre concept : pour la
                douleur, les travaux sur l'évaluation et les échelles ; pour l'éthique, des références en
                philosophie du soin ; pour la psychologie, des auteurs comme Maslow ou Lazarus selon le
                sujet. L'essentiel est de citer des sources <strong>fiables et récentes</strong>, en
                respectant les normes (voir notre article sur la{" "}
                <Link href="/blog/rediger-bibliographie-memoire">bibliographie</Link>).
              </p>
              <h3>Où trouver des sources fiables</h3>
              <p>
                La qualité du cadre conceptuel dépend directement de la qualité des sources. Privilégiez les
                bases de données professionnelles et scientifiques : Cairn pour les revues francophones en
                sciences humaines, la Banque de Données en Santé Publique (BDSP), les revues
                professionnelles infirmières (Soins, La Revue de l'infirmière, Recherche en soins
                infirmiers), ainsi que les ouvrages de référence en sciences infirmières. Évitez les sites
                grand public, les blogs non sourcés et les contenus générés sans auteur identifiable, qui
                n'ont aucune valeur académique.
              </p>
              <p>
                Pour chaque source, vérifiez trois éléments : l'<strong>auteur</strong> (est-il reconnu
                dans son domaine ?), la <strong>date</strong> (la donnée est-elle encore d'actualité ?) et
                la <strong>nature</strong> du document (article scientifique, ouvrage, mémoire, texte
                réglementaire). Conservez au fur et à mesure toutes les références complètes : vous gagnerez
                un temps précieux au moment de rédiger la bibliographie et d'insérer les citations selon les
                normes APA ou Vancouver exigées par votre IFSI.
              </p>
            </>
          ),
        },
        {
          id: "concepts-frequents",
          title: "Les concepts infirmiers les plus fréquents",
          body: (
            <>
              <p>
                Certains concepts reviennent très souvent en TFE. Les connaître permet de gagner du temps
                et de savoir vers quels auteurs se tourner. En voici une sélection commentée.
              </p>
              <h3>Le caring et le prendre soin</h3>
              <p>
                Au cœur de l'identité infirmière, ces concepts opposent la dimension technique du soin
                (cure) à sa dimension relationnelle et humaine (care). Mobilisés avec Watson et Hesbeen,
                ils éclairent toutes les questions touchant à la relation soignant-soigné.
              </p>
              <h3>La relation d'aide</h3>
              <p>
                Issue de Carl Rogers, elle repose sur trois attitudes : l'empathie, la congruence
                (authenticité) et le regard positif inconditionnel. Centrale pour les sujets sur l'écoute,
                l'accompagnement, l'anxiété ou l'annonce.
              </p>
              <h3>La douleur et la souffrance</h3>
              <p>
                On distingue la douleur (dimension physique, évaluable par des échelles comme l'EVA) de la
                souffrance (dimension globale, psychique et existentielle). Concepts essentiels en soins
                palliatifs et en gériatrie.
              </p>
              <h3>L'autonomie et le consentement</h3>
              <p>
                Ancrés dans l'éthique et le droit (loi du 4 mars 2002), ils interrogent la capacité du
                patient à décider pour lui-même et les limites du rôle soignant. Incontournables pour les
                sujets sur le refus de soin.
              </p>
              <h3>Les représentations sociales</h3>
              <p>
                Empruntées à la psychologie sociale, elles désignent les images mentales que les soignants
                ou les patients se font d'une situation (la vieillesse, la maladie mentale, l'addiction).
                Utiles pour analyser les attitudes et les préjugés. Pour relier ces concepts à votre
                question, revoyez notre page{" "}
                <Link href="/tfe-infirmier-problematique">problématique</Link>.
              </p>
            </>
          ),
        },
        {
          id: "structurer-cadre",
          title: "Structurer et rédiger le cadre conceptuel",
          body: (
            <>
              <p>
                Un cadre conceptuel bien structuré se lit comme une démonstration progressive, pas comme
                une juxtaposition de définitions. Voici comment l'organiser et le rédiger.
              </p>
              <h3>Le plan : un concept, une partie</h3>
              <p>
                Le plan le plus courant consacre une sous-partie à chaque concept, dans un ordre logique
                qui suit votre raisonnement. Pour chaque concept : une définition, un approfondissement
                avec les auteurs, puis un lien explicite avec votre situation d'appel. On termine souvent
                par une synthèse qui fait dialoguer les concepts entre eux.
              </p>
              <h3>Définir, approfondir, relier</h3>
              <p>
                Pour chaque concept, suivez cette progression en trois temps :
              </p>
              <ul>
                <li><strong>Définir</strong> : poser une définition de référence, citée et sourcée.</li>
                <li><strong>Approfondir</strong> : nuancer, présenter les différentes approches, les débats.</li>
                <li><strong>Relier</strong> : montrer en quoi ce concept éclaire votre situation de stage.</li>
              </ul>
              <h3>Soigner les transitions et les citations</h3>
              <p>
                Les transitions entre concepts montrent la cohérence de votre pensée : « Si le caring
                définit l'idéal du soin, encore faut-il interroger les conditions de sa mise en œuvre… ».
                Quant aux citations, intégrez-les dans votre propre raisonnement plutôt que de les
                accumuler. Respectez scrupuleusement les normes de votre IFSI (APA ou Vancouver) et évitez
                le copier-coller, sanctionné par les logiciels anti-plagiat.
              </p>
              <p>
                Enfin, le cadre conceptuel débouche naturellement sur la question de recherche, parfois
                une hypothèse, puis sur la méthodologie d'enquête. C'est le pont vers la partie empirique
                du TFE, où vous confronterez ces concepts au terrain via des entretiens.
              </p>
            </>
          ),
        },
        {
          id: "articuler-terrain",
          title: "Articuler concepts et terrain",
          body: (
            <>
              <p>
                Le cadre conceptuel n'est pas une fin en soi : il prépare l'analyse des données de
                terrain. L'articulation entre théorie et pratique est ce qui distingue un bon TFE d'une
                simple compilation de cours.
              </p>
              <h3>Préparer la grille d'entretien à partir des concepts</h3>
              <p>
                Chaque concept de votre cadre doit générer des questions d'entretien. Si vous avez exploré
                la relation d'aide, vos questions porteront sur la manière dont les infirmiers la mettent
                en œuvre. Cette continuité garantit que votre enquête « teste » bien votre cadre théorique
                et non des thèmes étrangers. Pour construire cet outil, lisez notre article sur
                l'<Link href="/blog/entretien-semi-directif-memoire">entretien semi-directif</Link>.
              </p>
              <h3>Le va-et-vient théorie-terrain dans l'analyse</h3>
              <p>
                Lors de l'analyse, vous croiserez systématiquement les propos recueillis avec vos concepts :
                tel verbatim confirme-t-il l'idéal du caring ? tel autre révèle-t-il un écart entre théorie
                et réalité du service ? Ce mouvement d'allers-retours fait toute la valeur réflexive du
                travail.
              </p>
              <h3>Anticiper la cohérence d'ensemble</h3>
              <p>
                Avant de valider votre cadre conceptuel, vérifiez sa cohérence avec l'ensemble : les
                concepts répondent-ils bien à la question de départ ? préparent-ils l'enquête ? annoncent-ils
                l'analyse ? Cette cohérence sera scrutée lors de la{" "}
                <Link href="/tfe-infirmier-soutenance">soutenance</Link>. Si vous souhaitez sécuriser cette
                partie délicate, notre{" "}
                <Link href="/tfe-infirmier">accompagnement TFE infirmier</Link> propose un appui sur la
                recherche documentaire et la structuration du cadre, sans se substituer à votre réflexion.
              </p>
            </>
          ),
        },
        {
          id: "exemple-plan",
          title: "Exemple de plan de cadre conceptuel commenté",
          body: (
            <>
              <p>
                Pour rendre la méthode concrète, voici un exemple de plan détaillé construit à partir
                d'une question de recherche fréquente : « En quoi la reconnaissance du refus de soin comme
                acte d'autonomie modifie-t-elle la relation d'aide construite par l'infirmier ? » Ce plan
                mobilise trois concepts hiérarchisés et illustre la progression définir, approfondir,
                relier, sous-partie après sous-partie.
              </p>
              <h3>Le squelette du plan</h3>
              <ul>
                <li>
                  <strong>1. L'autonomie du patient</strong> — 1.1 Définition juridique et éthique (loi du
                  4 mars 2002, principe d'autonomie de Beauchamp et Childress) ; 1.2 L'autonomie comme
                  capacité à décider ; 1.3 Le refus de soin comme expression de l'autonomie, lien avec la
                  situation d'appel.
                </li>
                <li>
                  <strong>2. La relation d'aide</strong> — 2.1 Définition à partir de Carl Rogers ; 2.2 Les
                  trois attitudes (empathie, congruence, regard positif inconditionnel) ; 2.3 La relation
                  d'aide à l'épreuve du refus, retour sur la scène de stage.
                </li>
                <li>
                  <strong>3. La juste distance professionnelle</strong> — 3.1 Définition et enjeux ; 3.2
                  Entre proximité et neutralité (apports de Hesbeen et du prendre soin) ; 3.3 Synthèse :
                  comment les trois concepts dialoguent pour éclairer la question.
                </li>
              </ul>
              <h3>Pourquoi cet ordre</h3>
              <p>
                L'ordre n'est jamais neutre. Ici, on part du concept le plus large et fondateur
                (l'autonomie, qui pose le cadre éthique), on passe au concept central (la relation d'aide,
                qui est au cœur de la question), puis on termine par le concept qui fait la jonction (la
                juste distance, qui articule autonomie et relation). Cette progression construit une
                démonstration : chaque partie prépare la suivante et la synthèse finale fait converger
                l'ensemble vers la question de recherche.
              </p>
              <h3>Le volume indicatif par partie</h3>
              <table>
                <thead>
                  <tr>
                    <th>Partie</th>
                    <th>Volume indicatif</th>
                    <th>Fonction</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Introduction du cadre</td>
                    <td>1/2 à 1 page</td>
                    <td>Annoncer les concepts et leur ordre</td>
                  </tr>
                  <tr>
                    <td>Concept fondateur</td>
                    <td>2 à 3 pages</td>
                    <td>Poser le cadre éthique et juridique</td>
                  </tr>
                  <tr>
                    <td>Concept central</td>
                    <td>3 à 4 pages</td>
                    <td>Approfondir le cœur de la question</td>
                  </tr>
                  <tr>
                    <td>Concept de jonction</td>
                    <td>2 à 3 pages</td>
                    <td>Articuler et nuancer</td>
                  </tr>
                  <tr>
                    <td>Synthèse et transition</td>
                    <td>1 page</td>
                    <td>Faire dialoguer les concepts, annoncer l'enquête</td>
                  </tr>
                </tbody>
              </table>
              <p>
                Ces volumes sont indicatifs et s'ajustent au calibrage de votre IFSI. L'essentiel est
                l'équilibre : un concept central qui occuperait une demi-page trahirait un cadre
                déséquilibré. Pour replacer ce plan dans la logique d'ensemble, revoyez la{" "}
                <Link href="/tfe-infirmier-problematique">problématique</Link> qui annonce ces concepts, et
                l'article{" "}
                <Link href="/blog/cadre-theorique-memoire">construire un cadre théorique</Link> pour les
                principes transversaux.
              </p>
            </>
          ),
        },
        {
          id: "erreurs-frequentes",
          title: "Erreurs fréquentes et critères d'évaluation",
          body: (
            <>
              <p>
                Le cadre conceptuel concentre des erreurs récurrentes que les jurys repèrent
                immédiatement. Les identifier permet de les corriger avant le dépôt et d'anticiper les
                questions de l'oral. Voici les pièges les plus courants, suivis des critères sur lesquels
                la partie théorique est réellement évaluée.
              </p>
              <h3>Les erreurs à éviter</h3>
              <ul>
                <li>
                  <strong>Le catalogue de définitions</strong> : empiler des définitions sans les relier à
                  la situation ni les faire dialoguer. Le cadre ressemble alors à un cours, pas à une
                  démonstration.
                </li>
                <li>
                  <strong>Le concept orphelin</strong> : développer un concept qui n'apparaît plus jamais
                  ni dans la question, ni dans la grille d'entretien, ni dans l'analyse.
                </li>
                <li>
                  <strong>Les sources faibles</strong> : s'appuyer sur des sites grand public, des fiches
                  de révision ou des contenus sans auteur identifiable, au lieu d'ouvrages et d'articles
                  scientifiques.
                </li>
                <li>
                  <strong>Le copier-coller paraphrasé</strong> : reformuler superficiellement des
                  paragraphes entiers, ce que détectent les logiciels anti-plagiat. Voir l'article{" "}
                  <Link href="/blog/eviter-plagiat-memoire">éviter le plagiat</Link>.
                </li>
                <li>
                  <strong>Le déséquilibre</strong> : consacrer dix pages à un concept secondaire et une
                  demi-page au concept central.
                </li>
                <li>
                  <strong>L'absence de transition</strong> : juxtaposer les concepts sans montrer comment
                  ils s'enchaînent et se répondent.
                </li>
              </ul>
              <h3>Les critères d'évaluation du jury</h3>
              <p>
                Au-delà de ces erreurs, la partie théorique est notée selon des critères assez constants
                d'un IFSI à l'autre. Les connaître aide à relire son travail avec le bon regard.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Critère</th>
                    <th>Question que se pose le jury</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pertinence des concepts</td>
                    <td>Les concepts découlent-ils bien de la question de départ ?</td>
                  </tr>
                  <tr>
                    <td>Qualité des sources</td>
                    <td>Les références sont-elles fiables, récentes et correctement citées ?</td>
                  </tr>
                  <tr>
                    <td>Profondeur d'analyse</td>
                    <td>Les concepts sont-ils nuancés, ou seulement définis ?</td>
                  </tr>
                  <tr>
                    <td>Articulation théorie-terrain</td>
                    <td>Le cadre prépare-t-il réellement l'enquête et l'analyse ?</td>
                  </tr>
                  <tr>
                    <td>Rigueur formelle</td>
                    <td>Les normes (APA ou Vancouver) sont-elles respectées ?</td>
                  </tr>
                </tbody>
              </table>
              <h3>Une relecture ciblée avant le dépôt</h3>
              <p>
                Avant de rendre votre cadre conceptuel, effectuez une relecture orientée critères : pour
                chaque concept, vérifiez qu'il est défini par une source de référence, approfondi par au
                moins deux auteurs, et relié explicitement à votre situation d'appel. Contrôlez que chaque
                concept réapparaîtra dans votre grille d'entretien. Cette vérification finale, croisée avec
                les attentes de la{" "}
                <Link href="/tfe-infirmier-soutenance">soutenance</Link> et les repères de l'article{" "}
                <Link href="/blog/rediger-bibliographie-memoire">rédiger sa bibliographie</Link>, sécurise
                la partie la plus exigeante du TFE.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Le cadre conceptuel définit, approfondit et relie les concepts à la situation de soins.",
        "On retient en général deux à quatre concepts issus de la question de départ.",
        "Les théoriciens clés : Watson (caring), Hesbeen (prendre soin), Rogers (relation d'aide), Henderson.",
        "Chaque concept suit la progression définir, approfondir, relier.",
        "Le plan consacre généralement une sous-partie à chaque concept.",
        "Le cadre prépare la grille d'entretien : chaque concept génère des questions.",
        "La cohérence question / concepts / enquête est un critère central d'évaluation.",
      ]}
      faqs={[
        {
          question: "Quelle différence entre cadre conceptuel et cadre théorique ?",
          answer:
            "Les termes sont souvent employés comme synonymes en TFE infirmier. Le cadre conceptuel insiste sur la définition des concepts mobilisés, le cadre théorique sur les théories qui les sous-tendent. Dans la pratique, la plupart des IFSI les confondent.",
        },
        {
          question: "Combien de concepts faut-il dans un TFE infirmier ?",
          answer:
            "Deux à quatre concepts est l'idéal. Moins, le cadre manque de profondeur ; plus, il se disperse. Le nombre dépend de votre question de départ : retenez les concepts qui y répondent directement.",
        },
        {
          question: "Quels auteurs citer dans un cadre conceptuel infirmier ?",
          answer:
            "Les théoriciens des sciences infirmières (Watson, Hesbeen, Henderson, Collière) et des auteurs spécifiques à vos concepts (Rogers pour la relation d'aide, des références en éthique ou en psychologie). Privilégiez des sources fiables et récentes, correctement citées.",
        },
        {
          question: "Comment éviter que le cadre conceptuel ressemble à un cours ?",
          answer:
            "En reliant systématiquement chaque concept à votre situation d'appel et en orientant tout le développement vers votre question. Évitez d'empiler les définitions : construisez un raisonnement qui mène à l'enquête.",
        },
        {
          question: "Le cadre conceptuel doit-il aboutir à une hypothèse ?",
          answer:
            "Il aboutit toujours à une question de recherche affinée, et parfois à une hypothèse selon les attentes de votre IFSI. Dans tous les cas, il doit faire le pont vers la méthodologie d'enquête.",
        },
      ]}
      related={[
        { href: "/tfe-infirmier-exemple", label: "Exemple de TFE infirmier commenté" },
        { href: "/tfe-infirmier-sujet", label: "Sujet de TFE infirmier : idées et thèmes" },
        { href: "/tfe-infirmier-problematique", label: "Problématique de TFE infirmier" },
        { href: "/tfe-infirmier-soutenance", label: "Soutenance de TFE infirmier" },
        { href: "/blog/cadre-theorique-memoire", label: "Construire un cadre théorique" },
        { href: "/blog/rediger-bibliographie-memoire", label: "Rédiger sa bibliographie" },
      ]}
    />
  );
}
