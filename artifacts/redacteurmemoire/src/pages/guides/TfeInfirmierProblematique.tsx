import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function TfeInfirmierProblematique() {
  return (
    <GuideExpertTemplate
      title="Problématique TFE infirmier : méthode complète | Rédacteur Mémoire"
      metaDescription="Construire la problématique d'un TFE infirmier : de la situation d'appel à la question de recherche, méthode de l'entonnoir, question de départ et hypothèse."
      category="TFE Infirmier"
      categoryHref="/tfe-infirmier"
      h1="Problématique de TFE infirmier : de la situation d'appel à la question de recherche"
      lead="La problématique est le pivot du TFE : elle relie une scène clinique vécue à une véritable question de recherche. Cette page détaille la méthode de l'entonnoir, la distinction entre question de départ et question de recherche, et la formulation de l'hypothèse."
      updated="Mai 2026"
      readingTime="12 min"
      sections={[
        {
          id: "definition",
          title: "Qu'est-ce qu'une problématique en TFE infirmier",
          body: (
            <>
              <p>
                Le mot « problématique » intimide souvent, parce qu'il recouvre en réalité plusieurs
                réalités. Dans un TFE infirmier, la problématique n'est pas une simple question : c'est{" "}
                <strong>tout le cheminement intellectuel</strong> qui conduit d'une situation vécue en
                stage à une question de recherche précise et explorable. Elle démontre votre capacité à
                problématiser, c'est-à-dire à transformer un trouble, un étonnement ou une difficulté en
                objet de réflexion structuré.
              </p>
              <p>
                Concrètement, la problématique articule plusieurs éléments dans un ordre logique : la
                situation d'appel, les étonnements et le questionnement, la question de départ, l'apport
                du cadre conceptuel, puis la question de recherche et, parfois, l'hypothèse. Ce n'est donc
                pas un paragraphe isolé, mais un mouvement qui traverse toute la première partie du TFE.
              </p>
              <p>
                C'est l'étape la plus discriminante du travail. Un cadre conceptuel solide bâti sur une
                problématique floue ne convaincra jamais le jury. À l'inverse, une problématique limpide
                guide naturellement tout le reste : les concepts à explorer, la population à interroger,
                les questions de l'entretien. Investir du temps ici fait gagner du temps partout
                ailleurs.
              </p>
            </>
          ),
        },
        {
          id: "methode-entonnoir",
          title: "La méthode de l'entonnoir",
          body: (
            <>
              <p>
                La problématisation suit une logique d'entonnoir : on part du <strong>large</strong> (une
                situation concrète et foisonnante) pour aboutir au <strong>précis</strong> (une question
                unique et travaillable). Cette progression évite deux écueils symétriques : la question
                trop vaste, impossible à traiter, et la question trop étroite, sans intérêt réflexif.
              </p>
              <h3>Les niveaux de l'entonnoir</h3>
              <ul>
                <li><strong>Niveau 1 — La situation d'appel</strong> : le récit factuel d'une scène de stage.</li>
                <li><strong>Niveau 2 — Les étonnements</strong> : ce qui vous a surpris, dérangé, interrogé.</li>
                <li><strong>Niveau 3 — Le questionnement</strong> : la liste des questions que soulève la scène.</li>
                <li><strong>Niveau 4 — La question de départ</strong> : la question dominante, provisoire.</li>
                <li><strong>Niveau 5 — La question de recherche</strong> : la question affinée après le cadre conceptuel.</li>
              </ul>
              <p>
                À chaque niveau, on resserre. On élimine les pistes secondaires pour ne garder que l'axe
                porteur. Ce travail de tri est essentiel : une situation de stage soulève facilement dix
                questions, mais un TFE n'en explore qu'une. Pour identifier la scène initiale, appuyez-vous
                sur notre <Link href="/tfe-infirmier-exemple">exemple de TFE commenté</Link>, qui détaille
                une situation d'appel.
              </p>
              <h3>Garder une trace écrite à chaque étape</h3>
              <p>
                Notez chaque niveau par écrit, même les pistes que vous abandonnez. Cette traçabilité vous
                servira lors de la soutenance, où le jury vous demandera souvent pourquoi vous avez retenu
                tel axe plutôt qu'un autre. Pouvoir justifier vos choix démontre la rigueur de votre
                démarche.
              </p>
            </>
          ),
        },
        {
          id: "etonnements",
          title: "Des étonnements aux questions",
          body: (
            <>
              <p>
                La transition entre la situation d'appel et la question de départ passe par un travail sur
                les étonnements. Un étonnement, c'est un écart entre ce que vous attendiez et ce que vous
                avez observé. C'est précisément ce qui rend une situation « interpellante ».
              </p>
              <h3>Comment faire émerger les étonnements</h3>
              <p>
                Relisez votre situation d'appel et posez-vous systématiquement les questions suivantes :
              </p>
              <ul>
                <li>Qu'est-ce qui m'a surpris dans cette scène ?</li>
                <li>Qu'aurais-je fait à la place du soignant et pourquoi ?</li>
                <li>Quelle valeur professionnelle a été mise à l'épreuve ?</li>
                <li>Qu'est-ce qui crée la tension : l'organisation, la relation, l'éthique ?</li>
              </ul>
              <p>
                À partir de ces réponses, transformez chaque étonnement en question. Par exemple,
                l'étonnement « j'ai été surprise que l'équipe ignore le refus de la patiente » devient la
                question « comment l'équipe soignante prend-elle en compte le refus de soin dans
                l'organisation du travail ? ».
              </p>
              <h3>L'étonnement n'est pas le jugement</h3>
              <p>
                Une confusion fréquente consiste à transformer l'étonnement en critique de l'équipe ou de
                l'institution. « L'équipe maltraite les patients » n'est pas un étonnement, c'est un
                jugement de valeur qui ferme la réflexion. L'étonnement, lui, ouvre : « je ne comprends pas
                pourquoi des soignants compétents et bienveillants en arrivent à passer outre un refus ».
                Cette nuance est capitale : le jury attend une posture compréhensive, qui cherche à
                expliquer plutôt qu'à condamner. C'est précisément cette tension entre des valeurs
                soignantes et la réalité du terrain qui fait la richesse d'un sujet.
              </p>
              <p>
                Pour vous aider à formuler des étonnements féconds, posez-vous la question du « pourquoi »
                à plusieurs reprises : pourquoi cette situation me dérange-t-elle ? pourquoi les soignants
                agissent-ils ainsi ? pourquoi cela n'est-il pas évident pour moi ? Chaque « pourquoi »
                creuse un peu plus et fait remonter les véritables enjeux professionnels, souvent
                relationnels, éthiques ou organisationnels.
              </p>
              <h3>Regrouper et hiérarchiser</h3>
              <p>
                Vous obtenez ainsi une liste de questions. Regroupez-les par thème (autonomie,
                organisation, relation) et identifiez le thème dominant — celui qui vous touche le plus et
                qui revient le plus souvent. Ce thème portera votre question de départ. Pour trouver le
                bon angle thématique, notre page{" "}
                <Link href="/tfe-infirmier-sujet">sujet de TFE infirmier</Link> présente les grandes
                familles de thèmes.
              </p>
            </>
          ),
        },
        {
          id: "question-depart",
          title: "Formuler la question de départ",
          body: (
            <>
              <p>
                La question de départ est l'aboutissement provisoire du questionnement. Elle oriente la
                recherche documentaire et le cadre conceptuel. Elle est dite « provisoire » car elle
                pourra être reformulée après l'exploration théorique, devenant alors la question de
                recherche.
              </p>
              <h3>Les critères d'une bonne question de départ</h3>
              <table>
                <thead>
                  <tr>
                    <th>Critère</th>
                    <th>Explication</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ouverte</td>
                    <td>Elle commence par « en quoi », « comment », « dans quelle mesure ».</td>
                  </tr>
                  <tr>
                    <td>Centrée sur l'infirmier</td>
                    <td>Elle interroge le rôle, la posture ou la pratique soignante.</td>
                  </tr>
                  <tr>
                    <td>Univoque</td>
                    <td>Elle ne pose qu'une seule question à la fois.</td>
                  </tr>
                  <tr>
                    <td>Explorable</td>
                    <td>Elle peut être traitée via concepts et entretiens.</td>
                  </tr>
                  <tr>
                    <td>Neutre</td>
                    <td>Elle ne présuppose pas la réponse.</td>
                  </tr>
                </tbody>
              </table>
              <h3>Exemples et contre-exemples</h3>
              <p>
                Question trop fermée (à éviter) : « Faut-il respecter le refus de soin ? » — elle appelle
                un oui/non. Question trop large (à éviter) : « Comment améliorer la prise en charge des
                personnes âgées ? » — impossible à circonscrire. Question équilibrée : « En quoi la prise
                en compte du refus de soin influence-t-elle la posture relationnelle de l'infirmier en
                gériatrie ? »
              </p>
              <p>
                Cette dernière question est ouverte, centrée sur l'infirmier, univoque et explorable. Elle
                annonce déjà les concepts à mobiliser : refus de soin, posture relationnelle. Vous pourrez
                les développer dans votre{" "}
                <Link href="/tfe-infirmier-cadre-conceptuel">cadre conceptuel</Link>.
              </p>
            </>
          ),
        },
        {
          id: "question-recherche-hypothese",
          title: "Question de recherche et hypothèse",
          body: (
            <>
              <p>
                Une fois le cadre conceptuel rédigé, la question de départ se précise et devient la{" "}
                <strong>question de recherche</strong>. C'est le moment où la réflexion théorique a
                enrichi votre compréhension du sujet et vous permet de poser une question plus fine, mieux
                outillée conceptuellement.
              </p>
              <h3>De la question de départ à la question de recherche</h3>
              <p>
                La question de recherche reprend la question de départ mais l'enrichit des concepts
                explorés. Par exemple, après avoir étudié la relation d'aide et l'éthique du soin, la
                question peut devenir : « En quoi la reconnaissance du refus de soin comme acte
                d'autonomie modifie-t-elle la relation d'aide construite par l'infirmier ? » La nuance est
                subtile mais décisive : la question est désormais ancrée dans un cadre théorique.
              </p>
              <h3>L'hypothèse : facultative mais valorisée</h3>
              <p>
                Certaines IFSI demandent de formuler une <strong>hypothèse</strong>, c'est-à-dire une
                réponse provisoire à la question de recherche, qui sera confrontée au terrain. Par
                exemple : « La reconnaissance du refus comme acte d'autonomie favoriserait une relation
                d'aide fondée sur la négociation plutôt que sur l'injonction. » L'hypothèse n'est pas une
                certitude : elle peut être confirmée, infirmée ou nuancée par l'analyse des entretiens.
              </p>
              <p>
                Toutes les démarches n'exigent pas d'hypothèse. Les approches qualitatives exploratoires se
                contentent souvent d'une question de recherche, l'analyse faisant émerger les réponses.
                Vérifiez les attentes de votre IFSI. Pour aller plus loin sur ce point, l'article{" "}
                <Link href="/blog/formuler-problematique-memoire">formuler une problématique</Link> détaille
                le rôle des hypothèses.
              </p>
              <h3>L'hypothèse oriente l'enquête</h3>
              <p>
                Lorsqu'elle est demandée, l'hypothèse a une fonction très concrète : elle structure la
                grille d'entretien. Chaque dimension de l'hypothèse doit pouvoir être interrogée auprès des
                professionnels. Dans notre exemple, l'hypothèse sur la « négociation plutôt que
                l'injonction » conduira à interroger les infirmiers sur la manière dont ils réagissent
                concrètement à un refus, sur les stratégies qu'ils déploient, sur ce qui facilite ou
                empêche le dialogue. L'hypothèse n'est donc pas un ornement : elle est l'outil qui relie la
                partie théorique à la partie empirique du TFE.
              </p>
              <p>
                Gardez toujours à l'esprit que l'objectif n'est pas de « prouver » votre hypothèse. Un TFE
                n'a pas la prétention statistique d'une thèse : avec deux à quatre entretiens, vous ne
                pouvez pas généraliser. Vous explorez, vous éclairez, vous nuancez. Une hypothèse infirmée
                par le terrain est un résultat aussi valable qu'une hypothèse confirmée, à condition de
                l'analyser avec honnêteté et de comprendre pourquoi la réalité diffère du modèle théorique.
              </p>
            </>
          ),
        },
        {
          id: "erreurs",
          title: "Les erreurs fréquentes de problématisation",
          body: (
            <>
              <p>
                La problématique concentre la majorité des difficultés rencontrées par les étudiants.
                Voici les erreurs les plus courantes et comment les corriger.
              </p>
              <ul>
                <li>
                  <strong>Sauter des étapes</strong> : passer directement de la situation à une question
                  sans expliciter les étonnements. Le jury perd alors le fil de votre raisonnement.
                </li>
                <li>
                  <strong>La fausse question</strong> : poser une question dont on connaît déjà la réponse,
                  ce qui rend l'enquête inutile.
                </li>
                <li>
                  <strong>La question double</strong> : interroger deux choses à la fois (« comment… et
                  pourquoi… »), ce qui disperse l'analyse.
                </li>
                <li>
                  <strong>La question hors champ infirmier</strong> : glisser vers une question médicale,
                  sociologique ou managériale qui ne relève pas du rôle propre.
                </li>
                <li>
                  <strong>L'incohérence finale</strong> : une question de recherche qui n'a plus de lien
                  avec la situation d'appel initiale.
                </li>
              </ul>
              <p>
                Le meilleur test consiste à relire à voix haute l'enchaînement situation → étonnements →
                question. Si le fil se rompt quelque part, c'est là qu'il faut retravailler. Si vous
                souhaitez un regard extérieur sur votre cheminement, notre{" "}
                <Link href="/tfe-infirmier">accompagnement TFE infirmier</Link> peut vous aider à
                consolider votre problématique avant de lancer l'enquête, et notre{" "}
                <Link href="/tfe-infirmier-soutenance">page soutenance</Link> vous prépare à la défendre
                à l'oral.
              </p>
            </>
          ),
        },
        {
          id: "cas-pratique",
          title: "Cas pratique : dérouler l'entonnoir de bout en bout",
          body: (
            <>
              <p>
                Rien ne vaut un exemple complet pour comprendre comment l'entonnoir fonctionne dans la
                réalité. Reprenons une situation d'appel typique et déroulons chaque niveau, du récit brut
                jusqu'à la question de recherche, en montrant à chaque palier ce qui est conservé et ce qui
                est écarté. Ce déroulé illustre la logique attendue par le jury : un cheminement traçable,
                où chaque étape justifie la suivante.
              </p>
              <h3>Niveau 1 — La situation d'appel</h3>
              <p>
                « Lors de mon stage de deuxième année en service de médecine gériatrique, j'accompagne une
                aide-soignante pour la toilette de Mme L., 84 ans, hospitalisée pour une décompensation
                cardiaque. Mme L. refuse fermement la toilette ce matin-là. L'aide-soignante insiste, puis
                réalise tout de même les soins en expliquant que c'est nécessaire. Mme L. se laisse faire
                en pleurant. En sortant de la chambre, l'aide-soignante me dit : il faut bien le faire,
                sinon elle reste dans son lit toute la journée. » Le récit reste factuel, sans jugement,
                et plante le décor relationnel et éthique.
              </p>
              <h3>Niveau 2 — Les étonnements</h3>
              <p>
                Plusieurs écarts apparaissent entre ce que l'on attendrait et ce qui s'est produit : un
                soin réalisé malgré un refus explicite, des larmes ignorées au nom du bien de la personne,
                une justification fondée sur l'organisation plutôt que sur l'écoute. L'étonnement central
                se formule ainsi : « je ne comprends pas comment une soignante attentive peut passer outre
                un refus aussi clair, et au nom de quoi. » On reste dans la compréhension, pas dans la
                condamnation.
              </p>
              <h3>Niveau 3 et 4 — Du questionnement à la question de départ</h3>
              <p>
                Le questionnement fait émerger plusieurs pistes : la place du consentement dans les soins
                d'hygiène, la tension entre bienfaisance et autonomie, le poids des contraintes de service,
                la notion de négligence ou de maltraitance ordinaire. On hiérarchise et on retient l'axe
                relationnel et éthique. La question de départ devient : « En quoi le refus de soin
                d'hygiène d'une personne âgée interroge-t-il la posture relationnelle de l'infirmier ? »
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Niveau</th>
                    <th>Formulation retenue</th>
                    <th>Ce qui est écarté</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Situation</td>
                    <td>Toilette imposée malgré le refus de Mme L.</td>
                    <td>Détails médicaux de la pathologie cardiaque</td>
                  </tr>
                  <tr>
                    <td>Étonnement</td>
                    <td>Passer outre un refus au nom du bien de la personne</td>
                    <td>Jugement sur la compétence de l'équipe</td>
                  </tr>
                  <tr>
                    <td>Question de départ</td>
                    <td>Refus de soin et posture relationnelle infirmière</td>
                    <td>Approche purement juridique ou managériale</td>
                  </tr>
                  <tr>
                    <td>Question de recherche</td>
                    <td>Refus comme acte d'autonomie et relation d'aide</td>
                    <td>Mesure quantitative de la fréquence des refus</td>
                  </tr>
                </tbody>
              </table>
              <h3>Niveau 5 — La question de recherche affinée</h3>
              <p>
                Après l'exploration du cadre conceptuel (autonomie, relation d'aide, juste distance,
                bientraitance), la question se précise : « En quoi la reconnaissance du refus de soin
                comme expression de l'autonomie de la personne âgée transforme-t-elle la relation d'aide
                construite par l'infirmier ? » On voit que la situation initiale reste parfaitement
                identifiable dans la question finale : c'est la marque d'un fil conducteur intact. Pour
                prolonger ce travail vers la théorie, appuyez-vous sur notre{" "}
                <Link href="/tfe-infirmier-cadre-conceptuel">cadre conceptuel</Link>, et pour varier les
                angles, consultez les thèmes de notre page{" "}
                <Link href="/tfe-infirmier-sujet">sujet de TFE infirmier</Link>.
              </p>
            </>
          ),
        },
        {
          id: "criteres-jury",
          title: "Ce que le jury évalue dans une problématique",
          body: (
            <>
              <p>
                Comprendre la grille de lecture du jury permet de retravailler sa problématique avec les
                bons critères en tête. Les attentes varient d'un IFSI à l'autre, mais quelques exigences
                reviennent systématiquement dans les référentiels d'évaluation du diplôme d'État infirmier.
                Les connaître, c'est anticiper les questions de soutenance et corriger les faiblesses avant
                qu'elles ne soient relevées.
              </p>
              <h3>Les critères récurrents</h3>
              <ul>
                <li>
                  <strong>L'ancrage clinique</strong> : la situation d'appel est-elle réelle, précise,
                  située dans le rôle propre infirmier ? Une scène vague ou empruntée fragilise tout le
                  reste.
                </li>
                <li>
                  <strong>La logique de l'entonnoir</strong> : le passage de la situation à la question
                  est-il progressif et justifié ? Le jury repère immédiatement les sauts d'étapes.
                </li>
                <li>
                  <strong>La pertinence professionnelle</strong> : la question relève-t-elle bien du
                  champ infirmier, et non de la médecine, du droit ou du management ?
                </li>
                <li>
                  <strong>La clarté de la formulation</strong> : la question est-elle ouverte, univoque,
                  neutre et explorable avec les moyens d'un TFE ?
                </li>
                <li>
                  <strong>La cohérence d'ensemble</strong> : la question de recherche reste-t-elle reliée
                  à la situation initiale et annonce-t-elle les concepts du cadre conceptuel ?
                </li>
              </ul>
              <h3>Les formulations qui rassurent le jury</h3>
              <p>
                Certaines tournures signalent une démarche maîtrisée. Pour présenter la situation : « Cette
                situation m'a interpellé(e) parce que… ». Pour introduire le questionnement : « Plusieurs
                questions ont alors émergé… ». Pour justifier le choix d'axe : « Parmi ces questions, j'ai
                retenu celle qui… car elle interroge directement le rôle propre infirmier ». Pour articuler
                avec la théorie : « L'exploration du concept de… m'a conduit(e) à reformuler ma question
                ainsi… ». Ces transitions explicites rendent le raisonnement visible et démontrent votre
                réflexivité.
              </p>
              <h3>Anticiper les questions de soutenance</h3>
              <p>
                Le jury teste presque toujours la solidité de la problématique par quelques questions
                types : « Pourquoi avoir choisi cet axe plutôt qu'un autre ? », « En quoi votre question
                relève-t-elle du rôle infirmier ? », « Qu'auriez-vous fait différemment à la place du
                soignant ? ». Préparer des réponses argumentées à ces questions, en s'appuyant sur la trace
                écrite de chaque niveau de l'entonnoir, change tout le jour de l'oral. Pour vous entraîner,
                notre page{" "}
                <Link href="/tfe-infirmier-soutenance">soutenance de TFE infirmier</Link> recense les
                questions les plus fréquentes, et l'article{" "}
                <Link href="/blog/formuler-problematique-memoire">formuler une problématique</Link> apporte
                des repères méthodologiques complémentaires.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "La problématique est tout le cheminement de la situation vécue à la question de recherche.",
        "La méthode de l'entonnoir resserre du large (situation) au précis (question).",
        "Les étonnements transforment une scène en questions professionnelles.",
        "La question de départ est ouverte, centrée sur l'infirmier, univoque et explorable.",
        "La question de recherche affine la question de départ après le cadre conceptuel.",
        "L'hypothèse est une réponse provisoire, facultative selon les IFSI.",
        "Relire l'enchaînement à voix haute permet de repérer les ruptures du fil conducteur.",
      ]}
      faqs={[
        {
          question: "Quelle différence entre question de départ et question de recherche ?",
          answer:
            "La question de départ est provisoire et oriente le cadre conceptuel. La question de recherche est sa version affinée, enrichie par les concepts explorés. Elle est plus précise et théoriquement outillée.",
        },
        {
          question: "Mon TFE doit-il obligatoirement comporter une hypothèse ?",
          answer:
            "Pas toujours. Les démarches qualitatives exploratoires se limitent souvent à une question de recherche. Certaines IFSI demandent néanmoins une hypothèse. Vérifiez la charte de votre institut et les attentes de votre guidant.",
        },
        {
          question: "Comment savoir si ma problématique est trop large ?",
          answer:
            "Si vous identifiez plus de quatre concepts ou si votre question pourrait s'appliquer à n'importe quel service, elle est trop large. Resserrez en précisant le contexte, la population ou la dimension étudiée.",
        },
        {
          question: "Peut-on formuler la question de recherche avant le cadre conceptuel ?",
          answer:
            "On formule d'abord une question de départ, puis on construit le cadre conceptuel, et c'est seulement après que la question de recherche se précise. L'ordre inverse mène souvent à une question déconnectée de la théorie.",
        },
        {
          question: "Combien de temps consacrer à la problématique ?",
          answer:
            "C'est l'investissement le plus rentable du TFE. Comptez plusieurs semaines d'allers-retours. Une problématique solide accélère ensuite la rédaction du cadre conceptuel, de la méthode et de l'analyse.",
        },
      ]}
      related={[
        { href: "/tfe-infirmier-exemple", label: "Exemple de TFE infirmier commenté" },
        { href: "/tfe-infirmier-sujet", label: "Sujet de TFE infirmier : idées et thèmes" },
        { href: "/tfe-infirmier-cadre-conceptuel", label: "Cadre conceptuel d'un TFE infirmier" },
        { href: "/tfe-infirmier-soutenance", label: "Soutenance de TFE infirmier" },
        { href: "/blog/formuler-problematique-memoire", label: "Formuler une problématique de mémoire" },
        { href: "/blog/entretien-semi-directif-memoire", label: "L'entretien semi-directif" },
      ]}
    />
  );
}
