import { GuideExpertTemplate } from "./GuideExpertTemplate";
import { Link } from "wouter";

export function VaeAideSoignant() {
  return (
    <GuideExpertTemplate
      title="VAE Aide-Soignant (DEAS) : livret 2 et blocs | Rédacteur Mémoire"
      metaDescription="VAE Aide-Soignant (DEAS) : réforme par blocs de compétences, recevabilité, situations de soins, posture professionnelle, rédaction du livret 2 et entretien avec le jury."
      category="VAE"
      categoryHref="/vae"
      h1="VAE Aide-Soignant (DEAS) : livret 2 et blocs de compétences"
      lead="La VAE du Diplôme d'État d'Aide-Soignant permet de valider une expérience de soins. Ce guide détaille la réforme par blocs, les situations à décrire et la rédaction du livret 2."
      updated="Mai 2026"
      readingTime="12 min"
      sections={[
        {
          id: "deas-et-vae",
          title: "Le DEAS et la voie de la VAE",
          body: (
            <>
              <p>
                Le Diplôme d'État d'Aide-Soignant (DEAS) est un diplôme de niveau 4 du secteur sanitaire. L'aide-soignant exerce sous la responsabilité de l'infirmier et participe aux soins de la personne, à sa surveillance, à son confort et à son accompagnement dans les actes de la vie quotidienne. La Validation des Acquis de l'Expérience permet aux professionnels exerçant déjà des fonctions de soin, sans le diplôme, de faire reconnaître officiellement leurs compétences.
              </p>
              <p>
                Cette voie concerne notamment les agents de service hospitalier, les accompagnants en EHPAD, les auxiliaires de vie ou les agents intervenant à domicile, dès lors que leur activité comporte une réelle dimension de soin et d'accompagnement de la personne. La recevabilité suppose au moins un an d'expérience (1607 heures) en lien direct avec le référentiel.
              </p>
              <p>
                La VAE du DEAS a été profondément remaniée pour s'aligner sur le référentiel de formation rénové. Le diplôme est désormais structuré par blocs de compétences, ce qui change la manière de construire le livret 2 : chaque bloc doit être démontré, et la validation peut être partielle, bloc par bloc.
              </p>
            </>
          ),
        },
        {
          id: "reforme-blocs",
          title: "La réforme : un diplôme structuré par blocs",
          body: (
            <>
              <p>
                Le référentiel rénové de l'aide-soignant définit des blocs de compétences correspondant aux grandes activités du métier. Comprendre cette architecture est essentiel, car le livret 2 et l'évaluation s'organisent autour d'elle. Chaque situation décrite doit pouvoir être rattachée à un ou plusieurs blocs.
              </p>
              <ul>
                <li><strong>Accompagnement et soins de la personne dans les activités de la vie quotidienne</strong> : hygiène, mobilité, confort, autonomie, dans le respect de la dignité.</li>
                <li><strong>Évaluation de l'état clinique et mise en œuvre de soins adaptés</strong> : observation, mesure des paramètres, repérage des signes de détresse, transmission.</li>
                <li><strong>Information et accompagnement des personnes et de leur entourage</strong> : communication, soutien, relation d'aide, posture éthique.</li>
                <li><strong>Travail en équipe pluriprofessionnelle, qualité et gestion des risques</strong> : transmissions, traçabilité, hygiène, prévention des infections.</li>
              </ul>
              <p>
                L'avantage de la logique par blocs est qu'une validation partielle vous laisse acquérir les blocs manquants ultérieurement. L'inconvénient est qu'aucun bloc ne peut être « contourné » : votre dossier doit couvrir explicitement chacun d'eux. Un tableau de correspondance entre vos situations et les blocs est un outil précieux pour repérer les angles morts. Pour la démarche générale, voyez notre <Link href="/guide-vae">guide VAE</Link>.
              </p>
            </>
          ),
        },
        {
          id: "recevabilite",
          title: "Établir la recevabilité (livret 1)",
          body: (
            <>
              <p>
                Le livret 1 atteste que votre expérience correspond aux exigences du diplôme. Vous y déclarez vos emplois, leur durée et les justificatifs : contrats de travail, bulletins de salaire, attestations d'employeur. L'expérience doit être en lien direct avec les activités de soin et d'accompagnement.
              </p>
              <p>
                Un point de vigilance propre au secteur sanitaire : la description des fonctions doit montrer une véritable dimension de soin, et pas uniquement des tâches logistiques ou hôtelières. Un poste d'agent de service centré sur le ménage peut être jugé insuffisant s'il ne comporte pas d'accompagnement direct de la personne.
              </p>
              <ul>
                <li>Réunissez tôt vos justificatifs d'emploi et attestations.</li>
                <li>Décrivez vos missions de soin avec précision (toilette, aide à la mobilité, surveillance).</li>
                <li>Vérifiez le seuil horaire et la continuité d'expérience exigés.</li>
                <li>Conservez une copie complète : elle nourrira le livret 2.</li>
              </ul>
              <p>
                Après notification de la recevabilité, vous disposez d'un délai (généralement trois ans) pour déposer le livret 2 et passer le jury. Anticipez : la rédaction est exigeante.
              </p>
            </>
          ),
        },
        {
          id: "situations-soins",
          title: "Choisir et décrire des situations de soins",
          body: (
            <>
              <p>
                Le cœur du livret 2 repose sur des situations de soins concrètes. Sélectionnez des situations riches qui permettent de couvrir l'ensemble des blocs et de révéler votre posture professionnelle. Privilégiez des situations où vous avez observé, décidé, agi et transmis.
              </p>
              <h3>Une trame régulière pour chaque situation</h3>
              <ul>
                <li>Contexte de soin et présentation de la personne (anonymisée) : pathologie, degré d'autonomie, contexte de vie.</li>
                <li>Besoin identifié ou problématique de soin.</li>
                <li>Soins et accompagnement mis en œuvre, dans le respect des protocoles.</li>
                <li>Observation clinique, paramètres surveillés et signes repérés.</li>
                <li>Transmissions à l'équipe et collaboration pluriprofessionnelle.</li>
                <li>Évaluation des effets et analyse rétrospective de votre intervention.</li>
              </ul>
              <p>
                Variez les situations pour couvrir les différents blocs : une situation centrée sur l'hygiène et le confort, une autre sur l'observation clinique et l'alerte, une troisième sur la relation d'aide et l'accompagnement de l'entourage. Cette diversité est la clé d'une validation totale.
              </p>
            </>
          ),
        },
        {
          id: "posture-professionnelle",
          title: "Mettre en avant la posture professionnelle",
          body: (
            <>
              <p>
                Au-delà des gestes techniques, le jury évalue votre posture professionnelle : respect de la dignité, bientraitance, discrétion, gestion de la juste distance, capacité à travailler en équipe et à respecter le cadre légal. La VAE de l'aide-soignant insiste sur ces dimensions éthiques et relationnelles, parfois plus difficiles à verbaliser que les soins eux-mêmes.
              </p>
              <p>
                Pour chaque situation, ne vous contentez pas de décrire le geste : expliquez comment vous avez préservé l'intimité de la personne, comment vous avez recueilli son consentement, comment vous avez adapté votre communication à ses capacités. Ces éléments démontrent une compréhension fine du métier et distinguent un professionnel d'un simple exécutant.
              </p>
              <ul>
                <li>Montrez le respect de la dignité et de l'autonomie de la personne.</li>
                <li>Illustrez la prévention des risques (chutes, infections, escarres).</li>
                <li>Mettez en avant la traçabilité et la fiabilité des transmissions.</li>
                <li>Décrivez votre gestion des situations difficiles (douleur, fin de vie, refus de soin).</li>
              </ul>
              <p>
                Articulez vos actions avec des repères (besoins fondamentaux, règles d'hygiène, démarche de soin) sans plaquer de citations. La théorie doit éclairer votre pratique réelle. Cette logique d'analyse rejoint celle des écrits du <Link href="/tfe-infirmier">TFE infirmier</Link>.
              </p>
            </>
          ),
        },
        {
          id: "redaction-livret-2",
          title: "Rédiger un livret 2 clair et cohérent",
          body: (
            <>
              <p>
                Le livret 2 du DEAS est un document conséquent. Sa cohérence d'ensemble compte autant que la qualité de chaque situation. Présentez d'abord votre parcours et vos motivations, déroulez ensuite vos situations en les rattachant aux blocs, puis proposez une synthèse de votre identité professionnelle d'aide-soignant.
              </p>
              <ul>
                <li>Respectez la structure imposée par le formulaire officiel.</li>
                <li>Écrivez à la première personne et restez factuel.</li>
                <li>Soignez l'orthographe et la précision du vocabulaire de soin.</li>
                <li>Anonymisez systématiquement les patients et les établissements.</li>
                <li>Faites relire votre dossier par un tiers ou un accompagnateur VAE.</li>
              </ul>
              <p>
                La gestion du temps est souvent le vrai défi : beaucoup abandonnent par épuisement, surtout lorsqu'ils travaillent en horaires décalés. Planifiez des plages d'écriture régulières et fixez-vous des objectifs par bloc. Si la mise en mots vous bloque, un accompagnement à la rédaction comme celui présenté sur notre page <Link href="/vae">VAE</Link> peut vous aider, dans le respect strict de votre expérience.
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
                Dans la VAE aide-soignant, certaines erreurs reviennent souvent et fragilisent des dossiers pourtant solides sur le plan de l'expérience. Les repérer permet de construire un livret 2 plus convaincant et d'augmenter ses chances de validation totale.
              </p>
              <ul>
                <li><strong>Rester descriptif</strong> : décrire un soin sans expliquer l'observation préalable, la décision prise et l'effet obtenu. Le jury attend une démarche de soin réfléchie, pas une liste de gestes.</li>
                <li><strong>Oublier un bloc de compétences</strong> : concentrer ses situations sur l'hygiène et le confort en négligeant l'observation clinique, la relation d'aide ou la qualité et la gestion des risques.</li>
                <li><strong>Sous-estimer la dimension éthique</strong> : ne pas évoquer le consentement, la dignité ou le respect de l'intimité, pourtant centraux dans l'évaluation.</li>
                <li><strong>Confondre logistique et soin</strong> : mettre en avant des tâches hôtelières au lieu de l'accompagnement direct de la personne.</li>
                <li><strong>Négliger la forme</strong> : imprécision du vocabulaire de soin, fautes, défaut d'anonymisation des patients et des établissements.</li>
              </ul>
              <p>
                Une autre erreur classique est la généralisation. Affirmer que l'on « sait gérer une personne agitée » ne prouve rien ; décrire une situation précise, vos observations, votre intervention et son résultat démontre la compétence. La précision clinique des exemples fait la force du dossier.
              </p>
              <p>
                Enfin, gardez à l'esprit que le livret 2 sert à démontrer des compétences, pas à raconter une carrière. Avant d'inclure un passage, demandez-vous quel bloc il permet de valider. Si la réponse n'est pas claire, recentrez ou supprimez le passage pour garder un dossier dense, précis et lisible.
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
                La réussite d'une VAE dépend aussi de son organisation. Plusieurs dispositifs peuvent financer un accompagnement officiel : le Compte Personnel de Formation (CPF), un financement par l'employeur dans le cadre du plan de développement des compétences, ou des aides selon votre statut. Les démarches étant longues, anticipez-les dès le dépôt du livret 1.
              </p>
              <p>
                L'accompagnement VAE assuré par les organismes habilités vous guide méthodologiquement dans l'analyse de votre expérience de soin. Il se distingue du soutien rédactionnel, qui porte sur la mise en mots. Ces appuis sont complémentaires et n'ont de valeur que si votre réflexion reste la vôtre : le jury vérifie en entretien que vous êtes l'auteur du dossier.
              </p>
              <h3>Un calendrier réaliste malgré les horaires décalés</h3>
              <ul>
                <li>Plusieurs semaines pour réunir les justificatifs du livret 1.</li>
                <li>Plusieurs mois pour rédiger le livret 2 en parallèle d'un travail souvent en horaires décalés.</li>
                <li>Du temps réservé à la relecture et à la préparation de l'oral.</li>
                <li>Des objectifs par bloc de compétences pour avancer régulièrement.</li>
              </ul>
              <p>
                Obtenir le DEAS ouvre des perspectives concrètes : reconnaissance statutaire, évolution salariale, accès à des postes de soin en établissement ou à domicile, et possibilité de poursuivre vers d'autres formations du secteur sanitaire. Donner du sens à cet objectif aide à tenir sur la durée. Pour replacer ces étapes dans l'ensemble de la démarche, voyez notre <Link href="/guide-vae">guide VAE complet</Link>.
              </p>
            </>
          ),
        },
        {
          id: "entretien-jury",
          title: "Réussir l'entretien avec le jury",
          body: (
            <>
              <p>
                L'entretien permet au jury de vérifier que vous êtes l'auteur de votre livret 2 et d'approfondir certains points. Il dure généralement de trente minutes à une heure. Le jury, composé de professionnels du soin et de formateurs, peut vous interroger sur une situation, un geste technique, une règle d'hygiène ou votre posture face à une difficulté.
              </p>
              <p>
                Préparez-vous en relisant tout votre dossier et en anticipant les questions sur les blocs les moins développés à l'écrit. Entraînez-vous à présenter votre parcours et à parler de votre pratique avec naturel. Le jury apprécie l'honnêteté sur vos limites et votre capacité à vous remettre en question.
              </p>
              <ul>
                <li>Préparez une présentation synthétique de votre parcours de soignant.</li>
                <li>Anticipez les questions sur l'hygiène, la sécurité et l'éthique.</li>
                <li>Prévoyez des exemples complémentaires non détaillés dans le livret.</li>
              </ul>
              <p>
                Le jury peut accorder une validation totale, partielle (bloc par bloc) ou la refuser. En cas de validation partielle, vous conservez les blocs acquis et préparez un complément ciblé. La logique de préparation rejoint celle d'une <Link href="/blog/questions-jury-soutenance-mémoire">soutenance orale</Link>.
              </p>
            </>
          ),
        },
        {
          id: "exemple-situation-soin",
          title: "Exemple de situation de soin rédigée",
          body: (
            <>
              <p>
                Pour rendre concrète la trame attendue dans le livret 2, voici un exemple de situation de soin volontairement résumé, présenté étape par étape. Il ne s'agit pas d'un modèle à recopier, mais d'une illustration de la logique « observer, décider, agir, transmettre, analyser » que le jury recherche. Chaque phrase d'un livret 2 réussi répond implicitement à la question : qu'est-ce que cela démontre comme compétence ?
              </p>
              <h3>Une trame illustrée, étape par étape</h3>
              <table>
                <thead>
                  <tr>
                    <th>Étape</th>
                    <th>Exemple de formulation</th>
                    <th>Bloc concerné</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Contexte</td>
                    <td>« Madame D., 84 ans, hospitalisée en SSR après une chute, présente une perte d'autonomie partielle et une appréhension à la mobilisation. »</td>
                    <td>Accompagnement / vie quotidienne</td>
                  </tr>
                  <tr>
                    <td>Observation</td>
                    <td>« Lors de la toilette, je remarque une rougeur persistante au niveau du sacrum et une grimace à la mobilisation. »</td>
                    <td>Évaluation de l'état clinique</td>
                  </tr>
                  <tr>
                    <td>Action</td>
                    <td>« J'adapte l'installation, j'effectue un effleurage, je sollicite la participation de la personne pour préserver son autonomie. »</td>
                    <td>Soins adaptés / prévention</td>
                  </tr>
                  <tr>
                    <td>Transmission</td>
                    <td>« Je signale la rougeur à l'infirmière et trace l'observation dans le dossier de soin. »</td>
                    <td>Travail en équipe / traçabilité</td>
                  </tr>
                  <tr>
                    <td>Analyse</td>
                    <td>« Avec le recul, ce repérage précoce a permis d'éviter une aggravation ; il illustre l'importance de l'observation pendant les soins de confort. »</td>
                    <td>Posture réflexive</td>
                  </tr>
                </tbody>
              </table>
              <p>
                Remarquez que la formulation reste à la première personne, factuelle et précise. Le vocabulaire de soin est employé sans excès (escarre, effleurage, mobilisation, traçabilité) et chaque action est reliée à une intention. C'est cette mise en lien entre le geste, l'observation et la décision qui transforme un récit d'expérience en démonstration de compétence. Évitez à l'inverse les formules vagues du type « j'ai bien pris soin de la patiente », qui ne prouvent rien.
              </p>
              <p>
                Une même situation peut nourrir plusieurs blocs : l'exemple ci-dessus mobilise simultanément l'accompagnement dans la vie quotidienne, l'évaluation clinique, la prévention des risques et le travail en équipe. Construire deux ou trois situations aussi denses permet souvent de couvrir l'essentiel du référentiel, à condition de varier les contextes (personne âgée, fin de vie, retour à domicile, refus de soin). Cette logique de démonstration prolonge celle des écrits du <Link href="/tfe-infirmier">TFE infirmier</Link>, où l'analyse prime sur la description.
              </p>
            </>
          ),
        },
        {
          id: "criteres-evaluation",
          title: "Les critères d'évaluation du jury VAE",
          body: (
            <>
              <p>
                Le jury de VAE aide-soignant ne juge pas votre carrière, mais la preuve que vous maîtrisez les compétences du référentiel rénové. Comprendre sa grille de lecture aide à orienter la rédaction du livret 2 vers ce qui pèse réellement dans la décision. La validation peut être totale, partielle (bloc par bloc) ou refusée ; dans tous les cas, elle repose sur la qualité de la démonstration, pas sur le nombre d'années d'exercice.
              </p>
              <h3>Ce que le jury recherche en priorité</h3>
              <ul>
                <li><strong>La couverture des blocs</strong> : chaque bloc de compétences doit être explicitement démontré par au moins une situation détaillée.</li>
                <li><strong>La démarche de soin réfléchie</strong> : observation, décision, action et évaluation des effets, plutôt qu'une simple énumération de gestes.</li>
                <li><strong>La posture professionnelle</strong> : respect de la dignité, consentement, bientraitance, juste distance, sécurité de la personne.</li>
                <li><strong>La traçabilité et le travail en équipe</strong> : fiabilité des transmissions, collaboration avec l'infirmier et les autres professionnels.</li>
                <li><strong>La cohérence et la forme</strong> : précision du vocabulaire de soin, anonymisation systématique, écriture factuelle à la première personne.</li>
              </ul>
              <p>
                En entretien, le jury vérifie surtout que vous êtes bien l'auteur du dossier. Il peut vous demander de détailler une situation, d'expliquer un protocole d'hygiène, ou de justifier une décision prise face à une difficulté. L'honnêteté sur vos limites est valorisée : reconnaître ce que vous ne maîtrisez pas encore, et décrire comment vous le compenseriez, témoigne d'une posture professionnelle mature. La préparation de cet oral suit une logique proche de celle d'une <Link href="/blog/preparer-soutenance-memoire">soutenance</Link>.
              </p>
              <p>
                En cas de validation partielle, le jury notifie les blocs acquis et ceux qui restent à démontrer. Vous conservez le bénéfice des blocs validés et préparez un complément ciblé : nouvelles situations, précisions, parfois une période d'expérience supplémentaire sur l'activité concernée. Cette possibilité de progression par étapes est l'un des intérêts majeurs de la logique par blocs ; elle évite de tout recommencer et permet de viser le diplôme complet de manière réaliste. Pour replacer ces critères dans l'ensemble du parcours, voyez notre <Link href="/guide-vae">guide VAE complet</Link> et la page d'accompagnement <Link href="/vae-aide-soignant">VAE aide-soignant</Link>.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Le DEAS est un diplôme de niveau 4 du secteur sanitaire, accessible par la VAE.",
        "Le diplôme rénové est structuré par blocs de compétences, validables séparément.",
        "La recevabilité exige au moins un an d'expérience (1607 heures) en lien avec le soin.",
        "Le livret 2 doit couvrir explicitement chaque bloc à travers des situations de soins variées.",
        "La posture professionnelle (dignité, bientraitance, sécurité) est un attendu central.",
        "L'entretien vérifie votre authorship et approfondit votre pratique et votre éthique.",
      ]}
      faqs={[
        {
          question: "Qui peut prétendre à la VAE aide-soignant ?",
          answer: "Toute personne justifiant d'au moins un an d'expérience (1607 heures) comportant une réelle dimension de soin et d'accompagnement : agents en EHPAD, auxiliaires de vie, agents hospitaliers exerçant des soins, intervenants à domicile.",
        },
        {
          question: "Qu'est-ce que la validation par blocs change ?",
          answer: "Le diplôme rénové est découpé en blocs de compétences. Le jury peut valider tout ou partie des blocs ; vous conservez les blocs acquis et complétez les autres ultérieurement.",
        },
        {
          question: "Un poste d'agent de service compte-t-il pour la recevabilité ?",
          answer: "Cela dépend du contenu réel du poste. Une activité centrée uniquement sur le ménage peut être jugée insuffisante ; il faut démontrer un accompagnement direct et des soins à la personne.",
        },
        {
          question: "Combien de situations décrire dans le livret 2 ?",
          answer: "Il n'y a pas de nombre figé, mais quelques situations variées suffisent si elles permettent de couvrir l'ensemble des blocs de compétences du diplôme.",
        },
        {
          question: "Peut-on être accompagné pour rédiger le livret 2 ?",
          answer: "Oui, l'accompagnement aide à structurer et formuler votre expérience de soin. Il doit rester fidèle à votre vécu, car le jury vérifie en entretien que vous êtes l'auteur du dossier.",
        },
      ]}
      related={[
        { href: "/vae", label: "Accompagnement VAE : livret 2 et préparation" },
        { href: "/guide-vae", label: "Guide complet de la VAE" },
        { href: "/vae-petite-enfance", label: "VAE Petite Enfance (CAP AEPE, EJE)" },
        { href: "/tfe-infirmier", label: "TFE infirmier : méthodologie" },
        { href: "/blog/questions-jury-soutenance-mémoire", label: "Questions du jury en soutenance" },
        { href: "/contact", label: "Demander un devis gratuit" },
      ]}
    />
  );
}
