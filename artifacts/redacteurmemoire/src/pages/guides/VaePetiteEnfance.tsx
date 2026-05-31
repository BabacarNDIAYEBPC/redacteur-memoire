import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function VaePetiteEnfance() {
  return (
    <GuideExpertTemplate
      title="VAE Petite Enfance : CAP AEPE, EJE et auxiliaire | Rédacteur Mémoire"
      metaDescription="VAE petite enfance : CAP AEPE, diplôme d'EJE et auxiliaire de puériculture. Recevabilité, preuves d'expérience, rédaction du livret 2 et préparation de l'entretien."
      category="VAE"
      categoryHref="/vae"
      h1="VAE Petite Enfance : CAP AEPE, EJE et auxiliaire de puériculture"
      lead="Plusieurs diplômes de la petite enfance sont accessibles par la VAE. Ce guide compare le CAP AEPE, le DEEJE et le diplôme d'auxiliaire de puériculture, et détaille la rédaction du livret 2."
      updated="Mai 2026"
      readingTime="12 min"
      sections={[
        {
          id: "panorama-diplomes",
          title: "Panorama des diplômes accessibles par la VAE",
          body: (
            <>
              <p>
                Le secteur de la petite enfance offre plusieurs diplômes accessibles par la Validation des Acquis de l'Expérience. Choisir le bon diplôme est la première décision stratégique, car les attendus, le niveau et les débouchés diffèrent sensiblement.
              </p>
              <ul>
                <li><strong>Le CAP Accompagnant Éducatif Petite Enfance (AEPE)</strong> : diplôme de niveau 3, c'est le socle pour travailler en crèche, en école maternelle (ATSEM via concours) ou à domicile. Il est le plus demandé en VAE.</li>
                <li><strong>Le Diplôme d'État d'Éducateur de Jeunes Enfants (DEEJE)</strong> : diplôme de niveau 6 (équivalent licence), il prépare à des fonctions d'encadrement et de conception de projets éducatifs auprès des 0-7 ans.</li>
                <li><strong>Le Diplôme d'État d'Auxiliaire de Puériculture (DEAP)</strong> : diplôme de niveau 4 du secteur sanitaire, centré sur les soins et l'accompagnement du jeune enfant, désormais structuré par blocs de compétences.</li>
              </ul>
              <p>
                Le point commun à ces diplômes est l'exigence d'au moins un an d'expérience (1607 heures) en lien direct avec le référentiel. Le choix dépend de votre expérience réelle : un poste d'assistante maternelle ou d'agent de crèche oriente vers le CAP AEPE, tandis qu'une fonction d'encadrement de projet justifie le DEEJE. Pour une vue d'ensemble de la démarche, consultez notre <Link href="/guide-vae">guide VAE</Link>.
              </p>
            </>
          ),
        },
        {
          id: "cap-aepe",
          title: "La VAE du CAP AEPE en détail",
          body: (
            <>
              <p>
                Le CAP AEPE est le diplôme phare de la petite enfance par la VAE. Il atteste de la capacité à accompagner le développement du jeune enfant, à assurer les soins du quotidien et à contribuer à son éveil dans le respect de ses besoins.
              </p>
              <p>
                Le référentiel s'organise autour de blocs de compétences professionnels : accompagner le développement du jeune enfant, exercer son activité en accueil collectif, et exercer son activité en accueil individuel. Le livret 2 doit démontrer la maîtrise de ces blocs à travers des situations concrètes : préparation de repas adaptés, mise en place d'activités d'éveil, soins d'hygiène, gestion de la séparation avec les parents, observation du développement.
              </p>
              <ul>
                <li>Décrivez des situations couvrant les soins, l'éveil, la sécurité et la relation aux familles.</li>
                <li>Montrez votre connaissance des besoins fondamentaux et du rythme de l'enfant.</li>
                <li>Valorisez votre rôle dans la communication avec les parents et l'équipe.</li>
              </ul>
              <p>
                Attention : la VAE valide la partie professionnelle du CAP, mais les unités d'enseignement général (français, mathématiques) peuvent être exigées selon votre situation, sauf dispense au titre d'un diplôme déjà obtenu. Vérifiez ce point dès le départ.
              </p>
            </>
          ),
        },
        {
          id: "eje-auxiliaire",
          title: "Spécificités du DEEJE et du DEAP",
          body: (
            <>
              <p>
                Le DEEJE vise un niveau supérieur. La VAE y est exigeante car le diplôme couvre la conception et la conduite de projets éducatifs, l'action éducative auprès du jeune enfant, le travail en équipe et la dynamique institutionnelle et partenariale. Le livret 2 doit démontrer une capacité d'analyse et de pilotage, pas seulement d'exécution. Les situations choisies doivent montrer que vous concevez, mettez en œuvre et évaluez des projets.
              </p>
              <p>
                Le DEAP relève du secteur sanitaire. Depuis sa réforme, il est structuré par blocs de compétences orientés vers les soins : accompagner l'enfant dans les activités de la vie quotidienne, identifier ses besoins, collaborer au projet de soins, assurer l'hygiène et la sécurité. La VAE de l'auxiliaire de puériculture exige donc de mettre en avant la dimension soignante et la posture professionnelle face à des situations parfois délicates.
              </p>
              <ul>
                <li>DEEJE : insistez sur la conception de projet, l'analyse et la coordination.</li>
                <li>DEAP : valorisez les soins, l'observation clinique et la collaboration pluriprofessionnelle.</li>
                <li>Dans les deux cas, articulez vos actions avec des repères théoriques sur le développement de l'enfant.</li>
              </ul>
              <p>
                Pour les diplômes du secteur du soin, la logique rejoint celle d'autres VAE sanitaires comme la <Link href="/vae-aide-soignant">VAE Aide-Soignant</Link>, structurée elle aussi par blocs de compétences.
              </p>
            </>
          ),
        },
        {
          id: "recevabilite",
          title: "Le livret 1 et les preuves d'expérience",
          body: (
            <>
              <p>
                Le livret 1 établit la recevabilité de votre demande. Vous y déclarez vos expériences, leur durée et les pièces justificatives. Dans la petite enfance, l'expérience prend des formes variées : emploi en crèche, fonction d'ATSEM, garde d'enfants à domicile, assistante maternelle agréée, bénévolat encadré.
              </p>
              <p>
                Les preuves d'expérience doivent être tangibles : contrats de travail, bulletins de salaire, agrément d'assistante maternelle, attestations d'employeur ou de familles. Pour la garde à domicile, conservez les attestations d'emploi (CESU, par exemple) qui prouvent la réalité et la durée de l'activité.
              </p>
              <ul>
                <li>Rassemblez tôt vos justificatifs, certains étant longs à obtenir.</li>
                <li>Décrivez précisément vos fonctions auprès des enfants et des familles.</li>
                <li>Vérifiez le seuil horaire et la nature de l'expérience attendue par le diplôme visé.</li>
                <li>Conservez une copie du dossier : elle servira de base au livret 2.</li>
              </ul>
              <p>
                Une fois la recevabilité notifiée, le délai de dépôt du livret 2 est généralement de trois ans. Ne sous-estimez pas le temps de rédaction, souvent plus long que prévu.
              </p>
            </>
          ),
        },
        {
          id: "redaction-livret-2",
          title: "Rédiger le livret 2 dans la petite enfance",
          body: (
            <>
              <p>
                Le livret 2 repose sur des situations professionnelles significatives. Sélectionnez des situations qui permettent de couvrir l'ensemble des blocs ou domaines de compétences du diplôme visé. Préférez des situations où vous avez eu un rôle actif et une responsabilité réelle auprès de l'enfant ou du groupe.
              </p>
              <h3>Une trame régulière</h3>
              <ul>
                <li>Contexte de l'accueil et présentation de l'enfant ou du groupe (anonymisé).</li>
                <li>Besoin identifié ou problématique éducative.</li>
                <li>Objectifs et actions mises en œuvre (soins, éveil, sécurité, relation aux familles).</li>
                <li>Travail en équipe et communication avec les parents.</li>
                <li>Évaluation des effets et analyse de votre intervention.</li>
              </ul>
              <p>
                La faiblesse récurrente des dossiers est le caractère descriptif. Le jury attend une analyse : pourquoi avez-vous agi ainsi, sur quels repères de développement vous êtes-vous appuyé, quels ajustements avez-vous opérés ? Articulez vos actions avec des connaissances sur les besoins fondamentaux, le rythme et l'autonomie de l'enfant, sans plaquer de citations.
              </p>
              <p>
                Écrivez à la première personne, soignez l'orthographe et anonymisez systématiquement enfants, familles et établissements. La gestion du temps est souvent le vrai obstacle : planifiez des plages d'écriture régulières. Si la mise en mots vous bloque, un accompagnement à la rédaction comme celui de notre page <Link href="/vae">VAE</Link> peut vous aider, dans le respect strict de votre expérience.
              </p>
            </>
          ),
        },
        {
          id: "erreurs-frequentes",
          title: "Erreurs fréquentes à éviter",
          body: (
            <>
              <p>
                Certaines erreurs reviennent régulièrement et fragilisent les dossiers de VAE petite enfance. Les connaître permet de les anticiper.
              </p>
              <ul>
                <li><strong>Choisir le mauvais diplôme</strong> : viser le DEEJE alors que l'expérience relève surtout de l'exécution, ou inversement sous-estimer ses responsabilités.</li>
                <li><strong>Rester descriptif</strong> : énumérer des tâches sans analyser ni justifier ses choix professionnels.</li>
                <li><strong>Négliger la dimension familiale</strong> : la relation avec les parents est centrale dans la petite enfance et souvent sous-documentée.</li>
                <li><strong>Oublier l'enseignement général du CAP</strong> : ne pas vérifier les éventuelles épreuves générales ou dispenses.</li>
                <li><strong>Sous-estimer le temps de rédaction</strong> : repousser l'écriture jusqu'à l'épuisement du délai.</li>
              </ul>
              <p>
                Évitez aussi la sur-généralisation : un livret 2 convaincant repose sur des situations précises, datées et incarnées, pas sur des généralités sur l'enfance. La singularité de vos exemples fait la force de votre démonstration.
              </p>
            </>
          ),
        },
        {
          id: "developpement-enfant",
          title: "S'appuyer sur les repères du développement de l'enfant",
          body: (
            <>
              <p>
                Un livret 2 convaincant dans la petite enfance montre que vous comprenez les besoins et le développement du jeune enfant, et que vous adaptez votre pratique en conséquence. Le jury attend que vos actions ne soient pas seulement des gestes appris, mais des réponses réfléchies à des besoins identifiés. C'est cette compréhension qui distingue un professionnel d'un simple exécutant.
              </p>
              <p>
                Mobilisez des repères sur le développement moteur, cognitif, langagier et affectif de l'enfant selon son âge. Montrez par exemple comment vous adaptez une activité d'éveil à un enfant de dix-huit mois plutôt qu'à un enfant de trois ans, ou comment vous accompagnez l'acquisition de l'autonomie dans le respect du rythme de chacun. La notion de besoins fondamentaux (sécurité affective, exploration, sommeil, alimentation) constitue un fil conducteur précieux.
              </p>
              <ul>
                <li>Reliez vos observations à des repères de développement clairs et adaptés à l'âge.</li>
                <li>Montrez comment vous individualisez l'accompagnement selon le rythme de l'enfant.</li>
                <li>Illustrez la place de la sécurité affective et du lien d'attachement dans l'accueil.</li>
                <li>Décrivez votre rôle dans le soutien au langage et à la socialisation.</li>
              </ul>
              <p>
                Attention toutefois à ne pas transformer le livret 2 en exposé théorique. Les repères doivent toujours servir à éclairer une situation concrète. Une phrase comme « j'ai observé que l'enfant cherchait le regard de l'adulte avant d'explorer un nouveau jeu, j'ai donc adapté ma présence » vaut mieux qu'un paragraphe abstrait sur l'attachement. La théorie incarnée dans l'action est ce qui convainc.
              </p>
            </>
          ),
        },
        {
          id: "financement-debouches",
          title: "Financement, organisation et débouchés",
          body: (
            <>
              <p>
                Réussir une VAE petite enfance suppose aussi d'en organiser le financement et le calendrier. Plusieurs dispositifs existent : le Compte Personnel de Formation (CPF), un financement par l'employeur, ou des aides selon votre statut (salarié, demandeur d'emploi, assistante maternelle). Les démarches étant longues, mieux vaut s'y prendre en amont du dépôt du livret 1.
              </p>
              <p>
                L'accompagnement VAE proposé par les organismes habilités vous aide à analyser votre expérience d'un point de vue méthodologique. Il se distingue du soutien rédactionnel, centré sur la mise en mots. Ces appuis sont utiles à condition que votre réflexion demeure la vôtre, le jury vérifiant en entretien que vous êtes l'auteur du dossier.
              </p>
              <h3>Anticiper les débouchés</h3>
              <p>
                Le diplôme visé ouvre des perspectives différentes. Le CAP AEPE permet d'exercer en crèche, en accueil collectif ou individuel, et de se présenter au concours d'ATSEM. Le DEEJE ouvre vers des fonctions d'encadrement et de direction de structures. Le DEAP conduit à des postes soignants en maternité, en néonatologie ou en pédiatrie. Clarifier votre objectif professionnel aide à choisir le bon diplôme et à donner du sens à votre démarche.
              </p>
              <ul>
                <li>Prévoyez plusieurs semaines pour réunir les justificatifs du livret 1.</li>
                <li>Comptez plusieurs mois pour rédiger le livret 2 en parallèle de votre activité.</li>
                <li>Réservez du temps pour la relecture et la préparation de l'oral.</li>
                <li>Travaillez par sessions régulières pour éviter l'épuisement avant l'échéance.</li>
              </ul>
              <p>
                Pour situer ces étapes dans l'ensemble de la démarche, reportez-vous à notre <Link href="/guide-vae">guide VAE complet</Link>, qui détaille chaque phase du parcours.
              </p>
            </>
          ),
        },
        {
          id: "entretien-jury",
          title: "Préparer l'entretien avec le jury",
          body: (
            <>
              <p>
                L'entretien final permet au jury de vérifier que vous êtes l'auteur de votre livret 2 et d'approfondir certains points. Il dure généralement de trente minutes à une heure. Le jury peut vous demander de préciser une situation, de justifier un choix éducatif ou d'élargir votre réflexion à des cas non traités.
              </p>
              <p>
                Préparez-vous en relisant intégralement votre dossier et en anticipant les questions sur les compétences les moins développées à l'écrit. Entraînez-vous à présenter votre parcours en quelques minutes et à parler de votre pratique avec naturel. La capacité à reconnaître ses limites et à se remettre en question est valorisée.
              </p>
              <ul>
                <li>Préparez une présentation synthétique de votre parcours.</li>
                <li>Prévoyez des exemples complémentaires non détaillés dans le livret.</li>
                <li>Adoptez une posture professionnelle d'écoute et de réflexion.</li>
              </ul>
              <p>
                Le jury peut accorder une validation totale, partielle ou la refuser. En cas de validation partielle, vous conservez les compétences acquises et pouvez compléter dans un délai donné. La logique de préparation rejoint celle d'une <Link href="/blog/preparer-soutenance-memoire">soutenance</Link>.
              </p>
            </>
          ),
        },
        {
          id: "criteres-evaluation",
          title: "Les critères d'évaluation du jury, bloc par bloc",
          body: (
            <>
              <p>
                Le jury de VAE ne note pas votre expérience en elle-même, mais la preuve que vous apportez de la maîtrise des compétences inscrites au référentiel. Comprendre la grille d'évaluation permet de calibrer chaque situation décrite dans le livret 2. Pour le CAP AEPE, l'évaluation se répartit sur trois blocs professionnels et le jury cherche, dans chaque bloc, des indicateurs concrets de compétence plutôt que des affirmations générales.
              </p>
              <p>
                Le tableau ci-dessous résume, pour le CAP AEPE, ce que le jury attend dans chaque bloc et les indicateurs qui font la différence. Utilisez-le comme une grille de relecture : pour chaque ligne, vérifiez qu'au moins une de vos situations apporte une preuve tangible.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Bloc de compétences</th>
                    <th>Attendu du jury</th>
                    <th>Indicateurs qui font la différence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Accompagner le développement du jeune enfant</td>
                    <td>Soins du quotidien, éveil, observation</td>
                    <td>Adaptation au rythme, repères de développement mobilisés, individualisation</td>
                  </tr>
                  <tr>
                    <td>Exercer en accueil collectif</td>
                    <td>Travail en équipe, sécurité, projet d'établissement</td>
                    <td>Coordination avec les collègues, application des protocoles, gestion de groupe</td>
                  </tr>
                  <tr>
                    <td>Exercer en accueil individuel</td>
                    <td>Organisation, relation aux familles, autonomie</td>
                    <td>Contractualisation avec les parents, aménagement de l'espace, gestion des imprévus</td>
                  </tr>
                </tbody>
              </table>
              <h3>Le poids de l'analyse réflexive</h3>
              <p>
                Au-delà des blocs, le jury évalue de façon transversale votre capacité réflexive : savez-vous justifier vos choix, repérer ce qui a fonctionné ou non, et envisager des ajustements ? Cette dimension, souvent décisive, distingue un dossier validé totalement d'une validation partielle. Une situation bien analysée vaut mieux que cinq situations seulement décrites. Pensez à conclure chaque récit par un court paragraphe d'auto-évaluation, en notant ce que la situation vous a appris.
              </p>
              <ul>
                <li>Reliez chaque situation à un ou plusieurs blocs identifiés explicitement.</li>
                <li>Apportez une preuve concrète par indicateur, datée et incarnée.</li>
                <li>Terminez par une analyse de vos choix et des ajustements possibles.</li>
                <li>Évitez de répéter les mêmes compétences au détriment d'autres blocs.</li>
              </ul>
              <p>
                Cette logique de preuve par compétences se retrouve dans toutes les VAE du secteur social et médico-social, notamment la <Link href="/vae-educateur-specialise">VAE Éducateur Spécialisé</Link> et la <Link href="/vae-moniteur-educateur">VAE Moniteur-Éducateur</Link>, qui partagent la même exigence d'articulation entre action et analyse.
              </p>
            </>
          ),
        },
        {
          id: "cas-pratique",
          title: "Exemple de situation rédigée pour le livret 2",
          body: (
            <>
              <p>
                Pour rendre concrète la trame attendue, voici un exemple de situation rédigée pour une VAE de CAP AEPE, dans une crèche multi-accueil. Il illustre la progression du contexte vers l'analyse, sans tomber dans la simple description. Les éléments d'identification sont fictifs et anonymisés, comme l'exige la déontologie du dossier.
              </p>
              <h3>1. Contexte et besoin identifié</h3>
              <p>
                « Dans la section des moyens, un enfant de vingt mois, que j'appellerai L., refusait systématiquement le moment du repas et pleurait dès l'installation à table. J'ai observé sur plusieurs jours que ces pleurs survenaient surtout lorsque le groupe était nombreux et bruyant. J'ai formulé l'hypothèse d'un besoin de sécurité affective et d'un environnement trop stimulant à ce moment précis. »
              </p>
              <h3>2. Objectifs et actions</h3>
              <p>
                « Mon objectif était de permettre à L. de retrouver un repas apaisé et de restaurer une relation de confiance autour de l'alimentation. En accord avec l'équipe, j'ai proposé de l'installer en petit comité à une table plus calme, en m'asseyant à sa hauteur. J'ai verbalisé chaque étape du repas et respecté son rythme sans le forcer à finir son assiette. J'ai informé les parents de cette adaptation lors des transmissions du soir. »
              </p>
              <h3>3. Évaluation et analyse</h3>
              <p>
                « Au bout d'une dizaine de jours, L. s'installait sans pleurer et acceptait de goûter de nouveaux aliments. Cette expérience m'a montré l'importance de l'observation préalable avant toute intervention, et la place de la sécurité affective dans un acte aussi quotidien que le repas. Avec le recul, j'aurais pu formaliser plus tôt mes observations par écrit pour les partager à l'équipe. »
              </p>
              <p>
                Cet exemple n'a pas valeur de modèle à recopier : il montre la mécanique attendue, où chaque action découle d'une observation et débouche sur une analyse. Le jury valorise précisément cette boucle observation - action - évaluation. Les formulations à la première personne, l'usage du conditionnel pour l'auto-critique et la mention du travail en équipe sont autant de marqueurs de professionnalité.
              </p>
              <ul>
                <li><strong>Datez et situez</strong> chaque situation pour ancrer la réalité de l'expérience.</li>
                <li><strong>Explicitez l'hypothèse</strong> qui motive votre intervention, pas seulement le geste.</li>
                <li><strong>Montrez la coopération</strong> avec l'équipe et la communication avec les familles.</li>
                <li><strong>Assumez une auto-critique</strong> mesurée : elle prouve votre capacité d'évolution.</li>
              </ul>
              <p>
                Pour multiplier ce type de récits, repérez dans votre quotidien professionnel trois à cinq situations marquantes par bloc de compétences, puis déroulez la même trame pour chacune. Cette préparation nourrit aussi l'entretien : un cas que vous maîtrisez à l'écrit se défend avec aisance à l'oral. La démarche d'ensemble est détaillée dans notre <Link href="/guide-vae">guide VAE</Link>.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Plusieurs diplômes de la petite enfance sont accessibles par la VAE : CAP AEPE, DEEJE, DEAP.",
        "Le choix du diplôme dépend de votre expérience réelle et du niveau de responsabilité exercé.",
        "La recevabilité exige au moins un an d'expérience (1607 heures) auprès du jeune enfant.",
        "Le livret 2 doit couvrir tous les blocs ou domaines de compétences à travers des situations concrètes.",
        "La relation avec les familles et l'analyse des besoins de l'enfant sont des attendus majeurs.",
        "Anticipez le temps de rédaction et préparez l'entretien en relisant tout le dossier.",
      ]}
      faqs={[
        {
          question: "Quel diplôme petite enfance choisir en VAE ?",
          answer: "Le CAP AEPE convient aux fonctions d'accueil et de soin du quotidien, le DEEJE aux fonctions d'encadrement et de conception de projet, et le DEAP aux missions soignantes auprès du jeune enfant. Le choix dépend de votre expérience réelle.",
        },
        {
          question: "L'expérience de garde à domicile compte-t-elle pour la VAE ?",
          answer: "Oui, la garde d'enfants à domicile ou l'activité d'assistante maternelle agréée peut être prise en compte, à condition de fournir des justificatifs (attestations d'emploi, agrément, bulletins).",
        },
        {
          question: "Faut-il passer les épreuves générales du CAP AEPE ?",
          answer: "La VAE valide la partie professionnelle. Les unités d'enseignement général peuvent être exigées selon votre situation, sauf dispense au titre d'un diplôme déjà obtenu. Vérifiez ce point dès le départ.",
        },
        {
          question: "Combien de temps prend une VAE petite enfance ?",
          answer: "Comptez en moyenne douze à dix-huit mois entre la recevabilité et le jury, dont plusieurs mois pour rédiger le livret 2 en parallèle d'une activité professionnelle.",
        },
        {
          question: "Peut-on se faire aider pour le livret 2 ?",
          answer: "Oui, un accompagnement aide à structurer et formuler votre expérience. Il doit rester fidèle à votre vécu, car le jury vérifie en entretien que vous êtes l'auteur du dossier.",
        },
      ]}
      related={[
        { href: "/vae", label: "Accompagnement VAE : livret 2 et préparation" },
        { href: "/guide-vae", label: "Guide complet de la VAE" },
        { href: "/vae-aide-soignant", label: "VAE Aide-Soignant (DEAS)" },
        { href: "/vae-educateur-specialise", label: "VAE Éducateur Spécialisé (DEES)" },
        { href: "/blog/preparer-soutenance-memoire", label: "Préparer une soutenance" },
        { href: "/contact", label: "Demander un devis gratuit" },
      ]}
    />
  );
}
