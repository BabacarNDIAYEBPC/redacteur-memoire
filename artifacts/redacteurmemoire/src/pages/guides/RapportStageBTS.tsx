import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function RapportStageBTS() {
  return (
    <GuideExpertTemplate
      title="Rapport de stage BTS : méthodologie et attendus | Rédacteur Mémoire"
      metaDescription="Rapport de stage BTS : structure attendue, analyse des missions, lien avec le référentiel, préparation de l'épreuve orale et erreurs à éviter. Méthode complète et exemples."
      category="Rapport de stage"
      categoryHref="/rapport-de-stage"
      h1="Rapport de stage BTS : méthodologie et attendus"
      lead="Le rapport de stage de BTS est une épreuve à part entière, évaluée à l'écrit et à l'oral. Ce guide détaille la méthodologie attendue, l'analyse des missions, le lien avec le référentiel et la préparation de la soutenance."
      updated="Mai 2026"
      readingTime="12 min"
      sections={[
        {
          id: "specificites",
          title: "Les spécificités du rapport de stage en BTS",
          body: (
            <>
              <p>
                Le BTS (Brevet de Technicien Supérieur) est un diplôme professionnalisant de niveau bac+2. Le stage en entreprise, dont la durée varie de quatre à seize semaines selon la spécialité, occupe une place centrale dans la formation. Contrairement au stage d'observation du collège, le stagiaire de BTS occupe un véritable poste, réalise des missions concrètes et est évalué sur sa capacité à mobiliser des compétences professionnelles.
              </p>
              <p>
                Le rapport de stage de BTS n'est pas un simple compte rendu : c'est un document professionnel qui sert de support à une épreuve certificative. Selon les spécialités (NDRC, MCO, GPME, SAM, CG, SIO, Tourisme, etc.), il peut prendre des formes différentes — rapport d'activités, dossier professionnel, portfolio de situations — mais il répond toujours à la même logique : décrire un contexte, présenter des missions et les analyser au regard des compétences attendues.
              </p>
              <p>
                L'enjeu majeur du BTS est le passage du <strong>descriptif</strong> à l'<strong>analytique</strong>. Le jury ne veut pas seulement savoir ce que le stagiaire a fait, mais comment il l'a fait, pourquoi, avec quels résultats et quelles compétences il a mobilisées. C'est cette dimension réflexive qui distingue un bon rapport d'un simple journal de bord.
              </p>
              <h3>Le rôle du référentiel</h3>
              <p>
                Chaque BTS dispose d'un <strong>référentiel de certification</strong> qui liste les blocs de compétences et les activités professionnelles attendues. Le rapport doit être pensé en lien direct avec ce référentiel : chaque mission décrite gagne à être rattachée à une ou plusieurs compétences du référentiel. C'est le premier réflexe méthodologique à adopter avant même de commencer à rédiger.
              </p>
              <p>
                Il faut également distinguer deux modalités d'évaluation selon les spécialités et les établissements : le contrôle en cours de formation (CCF) et l'épreuve ponctuelle terminale. Dans le premier cas, le dossier et la prestation orale sont évalués progressivement par les formateurs ; dans le second, l'évaluation a lieu lors d'une session d'examen face à un jury extérieur. Connaître à l'avance la modalité applicable permet d'adapter le calendrier de travail et le niveau d'exigence attendu, car les critères et le poids de chaque épreuve peuvent varier.
              </p>
              <p>
                Enfin, le rapport de BTS doit refléter une véritable posture professionnelle. Le stagiaire n'est plus un simple observateur : il s'intègre à une équipe, prend des responsabilités, communique avec des clients ou des partenaires et contribue à l'activité de l'entreprise. Cette implication doit transparaître dans le ton du document, qui adopte un registre professionnel, précis et argumenté, loin du compte rendu scolaire.
              </p>
            </>
          ),
        },
        {
          id: "structure-plan",
          title: "La structure attendue",
          body: (
            <>
              <p>
                La structure d'un rapport de stage de BTS est plus exigeante que celle du collège ou du lycée. Le document compte généralement entre trente et cinquante pages, hors annexes. Voici une trame type, à adapter selon les consignes de votre établissement et de votre spécialité :
              </p>
              <ul>
                <li><strong>Page de garde</strong> : identité du candidat, spécialité du BTS, établissement, entreprise, période, session d'examen.</li>
                <li><strong>Remerciements</strong> : envers le tuteur, l'équipe et l'établissement de formation.</li>
                <li><strong>Sommaire paginé</strong>.</li>
                <li><strong>Introduction</strong> : contexte de la formation, présentation de la démarche, annonce du plan.</li>
                <li><strong>Première partie — Présentation de l'entreprise</strong> : secteur, marché, organisation, position concurrentielle.</li>
                <li><strong>Deuxième partie — Présentation des missions</strong> : description détaillée des activités réalisées.</li>
                <li><strong>Troisième partie — Analyse des missions</strong> : méthode, résultats, compétences mobilisées, lien avec le référentiel.</li>
                <li><strong>Conclusion</strong> : bilan des apports, autoévaluation, projet professionnel.</li>
                <li><strong>Bibliographie / sitographie</strong> si des sources ont été utilisées.</li>
                <li><strong>Annexes</strong> : documents professionnels, captures d'écran, tableaux, supports utilisés.</li>
              </ul>
              <p>
                La troisième partie, consacrée à l'analyse, est la plus importante et doit représenter le cœur du volume rédigé. C'est elle qui démontre le niveau bac+2 et la capacité de prise de recul. Pour la mise en forme générale, le guide <Link href="/blog/page-de-garde-memoire">page de garde</Link> et les principes de pagination d'un mémoire restent des repères utiles.
              </p>
              <p>
                La cohérence d'ensemble du document est primordiale. Chaque partie doit s'enchaîner logiquement avec la précédente, grâce à des transitions explicites qui guident le lecteur. L'introduction annonce clairement le plan ; la conclusion répond aux questions posées au début. Des titres et sous-titres numérotés, une pagination, une table des illustrations lorsque le rapport comporte de nombreux schémas, ainsi qu'un sommaire automatique généré par le traitement de texte renforcent le professionnalisme du dossier et facilitent la navigation du jury. Sur le plan typographique, on privilégie une police classique en taille 11 ou 12, un interligne de 1,5 et des marges régulières, gages d'un document propre et lisible.
              </p>
            </>
          ),
        },
        {
          id: "presentation-entreprise",
          title: "Présenter l'entreprise et son environnement",
          body: (
            <>
              <p>
                La présentation de l'entreprise en BTS dépasse la simple fiche d'identité. Elle doit replacer la structure dans son environnement économique et concurrentiel, en mobilisant des outils d'analyse vus en cours. C'est l'occasion de montrer que l'on maîtrise des notions de gestion, de marketing ou d'économie selon sa spécialité.
              </p>
              <p>Les éléments attendus sont notamment :</p>
              <ul>
                <li><strong>L'identité juridique et économique</strong> : statut, capital, chiffre d'affaires, effectif, date de création.</li>
                <li><strong>Le secteur et le marché</strong> : clientèle, fournisseurs, concurrents, tendances du marché.</li>
                <li><strong>L'organisation interne</strong> : organigramme, services, place du stagiaire dans la structure.</li>
                <li><strong>Le diagnostic stratégique</strong> : matrice SWOT (forces, faiblesses, opportunités, menaces) ou analyse PESTEL selon la pertinence.</li>
              </ul>
              <p>
                L'analyse SWOT est particulièrement appréciée car elle synthétise en un tableau la situation de l'entreprise et amorce une réflexion stratégique. Attention toutefois à ne pas la plaquer artificiellement : chaque élément doit être justifié et relié à des observations concrètes faites pendant le stage.
              </p>
              <h3>Adapter le niveau de détail</h3>
              <p>
                Cette partie ne doit pas devenir un dossier d'économie déconnecté du stage. Elle sert de contexte aux missions : on présente l'entreprise dans la mesure où cela éclaire les activités réalisées. Un déséquilibre fréquent consiste à consacrer vingt pages à l'entreprise et cinq à l'analyse des missions ; c'est l'inverse qu'il faut viser.
              </p>
            </>
          ),
        },
        {
          id: "missions",
          title: "Décrire et analyser les missions",
          body: (
            <>
              <p>
                La présentation des missions est le moment où le stagiaire montre ce qu'il a concrètement accompli. Il ne s'agit pas de tout lister, mais de sélectionner les missions les plus significatives, celles qui mobilisent le mieux les compétences du référentiel et qui permettent une véritable analyse.
              </p>
              <p>Pour chaque mission, une présentation rigoureuse répond aux questions suivantes :</p>
              <ul>
                <li><strong>Le contexte</strong> : pourquoi cette mission ? Quel besoin de l'entreprise ?</li>
                <li><strong>Les objectifs</strong> : qu'attendait-on du stagiaire ?</li>
                <li><strong>La démarche</strong> : quelles étapes, quels outils, quelles méthodes ont été employés ?</li>
                <li><strong>Les résultats</strong> : qu'a produit la mission ? Avec quels indicateurs (chiffres, taux, gains de temps) ?</li>
                <li><strong>Les difficultés rencontrées</strong> et la façon dont elles ont été surmontées.</li>
              </ul>
              <p>
                L'analyse réflexive constitue la valeur ajoutée du rapport. Après avoir décrit une mission, le stagiaire prend du recul : qu'a-t-il appris ? Quelles compétences a-t-il développées ? Que ferait-il différemment ? Cette autoévaluation honnête est exactement ce que le jury recherche au niveau bac+2.
              </p>
              <h3>Le lien avec le référentiel</h3>
              <p>
                Un tableau de synthèse reliant chaque mission aux blocs de compétences du référentiel est un excellent outil. Il montre au jury, d'un coup d'œil, que le stagiaire a couvert les activités attendues et qu'il comprend la logique de la certification. Ce tableau peut figurer en fin de partie ou en annexe, avec un renvoi dans le texte.
              </p>
              <p>
                Pour donner du poids à l'analyse, il est recommandé de s'appuyer sur des indicateurs chiffrés chaque fois que possible : nombre de dossiers traités, taux de satisfaction client, délai moyen de réponse, montant des ventes réalisées, gain de temps obtenu grâce à une procédure améliorée. Ces données concrètes ancrent le rapport dans le réel de l'entreprise et démontrent que le stagiaire mesure l'impact de son travail. Lorsque les chiffres sont confidentiels, on peut les présenter sous forme de pourcentages ou d'ordres de grandeur.
              </p>
              <p>
                L'analyse réflexive gagne aussi à intégrer une dimension prospective : qu'est-ce que le stagiaire ferait différemment avec le recul ? Quelles compétences souhaiterait-il approfondir ? Cette projection montre une capacité d'autoévaluation et une volonté de progresser, qualités très appréciées au niveau bac+2 et utiles pour la suite du parcours, qu'il s'agisse d'une insertion professionnelle ou d'une poursuite d'études en licence professionnelle ou en bachelor.
              </p>
            </>
          ),
        },
        {
          id: "oral",
          title: "Préparer l'épreuve orale",
          body: (
            <>
              <p>
                Dans la plupart des BTS, le rapport de stage est suivi d'une <strong>soutenance orale</strong> devant un jury composé d'un enseignant et souvent d'un professionnel. Cette épreuve dure généralement de vingt à quarante minutes : un exposé du candidat suivi d'un entretien avec le jury. L'oral compte fortement dans la note finale et ne s'improvise pas.
              </p>
              <p>La préparation s'organise autour de trois axes :</p>
              <ul>
                <li><strong>L'exposé</strong> : une présentation synthétique et structurée, appuyée sur un diaporama clair (une dizaine de diapositives, peu de texte, des visuels). On ne lit pas son rapport, on le met en valeur.</li>
                <li><strong>La gestion du temps</strong> : respecter scrupuleusement la durée impartie, ni trop court ni trop long, en s'entraînant chronomètre en main.</li>
                <li><strong>L'entretien</strong> : anticiper les questions du jury sur les missions, les choix méthodologiques, les difficultés et le projet professionnel.</li>
              </ul>
              <p>
                Le jury cherche à vérifier que le candidat maîtrise réellement son sujet et qu'il est l'auteur de son travail. Il pose des questions précises sur les missions et attend des réponses argumentées. Une bonne préparation consiste à relire son rapport, à lister les questions probables et à préparer des réponses. Les principes développés dans le guide <Link href="/blog/questions-jury-soutenance-mémoire">questions du jury</Link> s'appliquent largement à la soutenance de BTS.
              </p>
              <h3>La posture le jour J</h3>
              <p>
                La tenue, le langage et l'attitude comptent : on adopte une posture professionnelle, on regarde le jury, on parle clairement. Le stress se gère par la répétition : plus on s'est entraîné à l'oral, plus on aborde l'épreuve sereinement. Le guide <Link href="/blog/preparer-soutenance-memoire">préparer sa soutenance</Link> propose des techniques transposables.
              </p>
            </>
          ),
        },
        {
          id: "erreurs",
          title: "Les erreurs fréquentes",
          body: (
            <>
              <p>
                Plusieurs écueils récurrents pénalisent les rapports de BTS. Les identifier permet de sécuriser sa note.
              </p>
              <ul>
                <li><strong>Le rapport purement descriptif</strong> : énumérer les tâches sans jamais les analyser. C'est l'erreur la plus sanctionnée au niveau bac+2.</li>
                <li><strong>L'absence de lien avec le référentiel</strong> : un rapport qui ne rattache jamais les missions aux compétences attendues passe à côté de l'objectif de certification.</li>
                <li><strong>Le déséquilibre des parties</strong> : trop d'entreprise, pas assez d'analyse des missions.</li>
                <li><strong>Les sources non citées</strong> : reprendre des données ou des analyses sans indiquer leur origine expose à un soupçon de plagiat. Le guide <Link href="/blog/eviter-plagiat-memoire">éviter le plagiat</Link> rappelle les bonnes pratiques.</li>
                <li><strong>Les fautes et un style relâché</strong> : un rapport professionnel exige une langue correcte et un vocabulaire technique maîtrisé.</li>
                <li><strong>Des annexes non exploitées</strong> : des documents joints mais jamais évoqués dans le texte n'apportent rien. Chaque annexe doit être appelée et commentée.</li>
              </ul>
              <p>
                Un conseil de méthode : tenir un journal de bord pendant tout le stage. Noter au quotidien les missions, les outils utilisés, les chiffres et les difficultés fournit une matière précieuse et évite de reconstituer l'expérience de mémoire au moment de la rédaction.
              </p>
            </>
          ),
        },
        {
          id: "exemple",
          title: "Exemple de trame et conseils finaux",
          body: (
            <>
              <p>
                Voici une trame détaillée, transposable à la plupart des spécialités tertiaires, qui articule description et analyse :
              </p>
              <ul>
                <li><strong>Introduction</strong> : présentation du BTS, de l'entreprise et de la démarche.</li>
                <li><strong>Partie 1 — L'entreprise et son environnement</strong> : identité, marché, organisation, diagnostic SWOT.</li>
                <li><strong>Partie 2 — Les missions réalisées</strong> : mission A (contexte, objectifs, démarche, résultats), mission B, mission C.</li>
                <li><strong>Partie 3 — Analyse et compétences</strong> : analyse réflexive de chaque mission, tableau de correspondance avec le référentiel, autoévaluation.</li>
                <li><strong>Conclusion</strong> : bilan des apports, compétences acquises, projet de poursuite d'études ou d'insertion professionnelle.</li>
                <li><strong>Annexes</strong> : documents, tableaux, captures, supports professionnels.</li>
              </ul>
              <p>
                Pour comparer les attentes selon les niveaux, on peut consulter le <Link href="/rapport-de-stage-master">rapport de stage Master</Link>, qui pousse plus loin l'analyse réflexive, et le <Link href="/rapport-de-stage-bac-pro">rapport de stage Bac Pro</Link>, centré sur les activités du référentiel. L'article <Link href="/blog/rapport-de-stage-rediger-parfait">rédiger un rapport parfait</Link> complète utilement cette méthode.
              </p>
              <p>
                En résumé, la réussite d'un rapport de stage de BTS tient à trois facteurs : une structure rigoureuse, une analyse réflexive solide reliée au référentiel, et une préparation sérieuse de l'oral. Un document qui combine ces trois dimensions, rédigé dans une langue professionnelle et appuyé sur des résultats concrets, valide pleinement le niveau bac+2 attendu.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Le rapport de BTS est une épreuve certificative évaluée à l'écrit et à l'oral.",
        "Chaque mission décrite doit être reliée aux blocs de compétences du référentiel.",
        "L'analyse réflexive, et non la simple description, démontre le niveau bac+2.",
        "La présentation de l'entreprise mobilise des outils comme le diagnostic SWOT.",
        "Un tableau de correspondance missions / référentiel clarifie la couverture des compétences.",
        "La soutenance se prépare : exposé synthétique, diaporama clair, anticipation des questions.",
        "Tenir un journal de bord pendant le stage facilite une rédaction précise et chiffrée.",
      ]}
      faqs={[
        {
          question: "Combien de pages doit faire un rapport de stage de BTS ?",
          answer: "En général entre trente et cinquante pages hors annexes, mais le volume varie selon la spécialité et les consignes de l'établissement. La partie analyse des missions doit constituer le cœur du document.",
        },
        {
          question: "Pourquoi relier les missions au référentiel ?",
          answer: "Le BTS est un diplôme certifié sur la base de blocs de compétences. Rattacher chaque mission au référentiel prouve au jury que les activités attendues ont été couvertes et que le candidat comprend la logique de certification.",
        },
        {
          question: "Quelle est la différence entre décrire et analyser une mission ?",
          answer: "Décrire, c'est raconter ce qui a été fait. Analyser, c'est expliquer pourquoi, comment, avec quels résultats et quelles compétences mobilisées, puis prendre du recul. C'est l'analyse qui fait la valeur du rapport de BTS.",
        },
        {
          question: "Comment se déroule l'épreuve orale ?",
          answer: "Le candidat présente un exposé synthétique appuyé sur un diaporama, puis répond aux questions d'un jury composé d'un enseignant et souvent d'un professionnel. La durée et le format varient selon la spécialité, généralement de vingt à quarante minutes.",
        },
        {
          question: "Faut-il citer ses sources dans un rapport de BTS ?",
          answer: "Oui. Toute donnée chiffrée, analyse de marché ou information reprise d'une source externe doit être référencée. L'absence de citation expose à un soupçon de plagiat, lourdement sanctionné.",
        },
      ]}
      related={[
        { href: "/rapport-de-stage", label: "Aide à la rédaction de rapport de stage" },
        { href: "/rapport-de-stage-master", label: "Rapport de stage Master : analyse réflexive" },
        { href: "/rapport-de-stage-bac-pro", label: "Rapport de stage Bac Pro : PFMP" },
        { href: "/blog/rapport-de-stage-rediger-parfait", label: "Rédiger un rapport de stage parfait" },
        { href: "/blog/questions-jury-soutenance-mémoire", label: "Les questions du jury" },
        { href: "/blog/eviter-plagiat-memoire", label: "Éviter le plagiat" },
      ]}
    />
  );
}
