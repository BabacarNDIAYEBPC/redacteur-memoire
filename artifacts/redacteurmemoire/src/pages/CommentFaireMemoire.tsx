import { GuideExpertTemplate } from "./guides/GuideExpertTemplate";
import { Link } from "wouter";

export function CommentFaireMemoire() {
  return (
    <GuideExpertTemplate
      title="Comment faire un mémoire : le guide complet étape par étape en 2026"
      metaDescription="Comment faire un mémoire de Master ou licence ? Du choix du sujet à la soutenance, découvrez la méthodologie complète : plan, problématique, rédaction, mise en page. Guide 2026."
      category="Méthodologie"
      categoryHref="/blog"
      h1="Comment faire un mémoire : le guide complet étape par étape en 2026"
      lead="Comment faire un mémoire ? C'est la question que se posent des milliers d'étudiants chaque année. Ce guide couvre toutes les étapes : choix du sujet, problématique, plan, rédaction, mise en page et soutenance."
      updated="Juin 2026"
      readingTime="12 min"
      sections={[
        {
          id: "choisir-sujet",
          title: "1. Choisir un bon sujet de mémoire",
          body: (
            <>
              <p>
                Le choix du sujet est <strong>l'étape la plus importante</strong> de votre mémoire. Un sujet mal choisi peut rendre la rédaction pénible et aboutir à une note médiocre.
              </p>
              <ul>
                <li><strong>Originalité</strong> : il doit apporter une contribution nouvelle, même modeste</li>
                <li><strong>Faisabilité</strong> : il doit être réalisable dans le temps imparti (3 à 6 mois)</li>
                <li><strong>Intérêt personnel</strong> : vous devez être motivé pour le travailler pendant des mois</li>
                <li><strong>Alignement avec le directeur</strong> : votre encadrant doit être compétent sur ce sujet</li>
                <li><strong>Accès aux données</strong> : vous devez pouvoir collecter les informations nécessaires</li>
              </ul>
              <p>
                <strong>Conseil pratique</strong> : commencez par une liste de 10 sujets, puis affinez en discutant avec votre directeur. Un bon sujet est souvent le résultat d'un compromis entre vos intérêts, les compétences de votre encadrant, et les attentes du jury.
              </p>
            </>
          ),
        },
        {
          id: "problematique",
          title: "2. Formuler une problématique percutante",
          body: (
            <>
              <p>
                La <strong>problématique</strong> est le cœur de votre mémoire. Une bonne problématique doit être précise, argumentative, opérationnelle et originale.
              </p>
              <p>
                <strong>Exemple mal formulé</strong> : "Quels sont les effets du télétravail ?" (trop vague)
              </p>
              <p>
                <strong>Exemple bien formulé</strong> : "Dans quelle mesure le télétravail généralisé post-COVID a-t-il transformé les pratiques de management dans les entreprises françaises du secteur tertiaire ?"
              </p>
              <p>
                Pour approfondir, lisez notre article sur <Link href="/blog/formuler-problematique-memoire" className="text-primary hover:underline font-medium">comment formuler une problématique</Link>.
              </p>
            </>
          ),
        },
        {
          id: "plan",
          title: "3. Construire le plan détaillé",
          body: (
            <>
              <p>
                Un plan de mémoire classique comprend :
              </p>
              <ul>
                <li><strong>Introduction</strong> : contexte, problématique, hypothèses, plan détaillé</li>
                <li><strong>Partie I</strong> : Cadre théorique / revue de littérature</li>
                <li><strong>Partie II</strong> : Méthodologie de recherche</li>
                <li><strong>Partie III</strong> : Analyse des résultats et discussion</li>
                <li><strong>Conclusion</strong> : synthèse, limites, ouvertures</li>
                <li><strong>Bibliographie</strong> et <strong>Annexes</strong></li>
              </ul>
              <p>
                <strong>Attention</strong> : le plan varie selon votre discipline. Les mémoires en sciences humaines privilégient souvent une approche théorique, tandis que les mémoires en sciences dures mettent l'accent sur la méthodologie expérimentale.
              </p>
            </>
          ),
        },
        {
          id: "introduction",
          title: "4. Rédiger l'introduction",
          body: (
            <>
              <p>
                L'introduction est votre <strong>première impression</strong>. Elle doit être percutante :
              </p>
              <ul>
                <li><strong>Accroche</strong> (2-3 phrases) : fait marquant, statistique, anecdote</li>
                <li><strong>Contextualisation</strong> (1-2 pages) : cadre général</li>
                <li><strong>Problématique</strong> (1 paragraphe)</li>
                <li><strong>Hypothèses</strong> (2-3 phrases)</li>
                <li><strong>Plan détaillé</strong> (1 page)</li>
              </ul>
              <p>
                L'introduction représente généralement <strong>10 à 15% du mémoire</strong>.
              </p>
            </>
          ),
        },
        {
          id: "revue-litterature",
          title: "5. Rédiger la revue de littérature",
          body: (
            <>
              <p>
                La revue de littérature démontre que vous connaissez les travaux existants. Elle doit être une <strong>synthèse critique</strong> qui :
              </p>
              <ul>
                <li>Identifie les auteurs clés et les courants de pensée</li>
                <li>Met en évidence les débats et les contradictions</li>
                <li>Montre le "vide" que votre recherche comble</li>
                <li>Justifie votre approche méthodologique</li>
              </ul>
              <p>
                <strong>Erreur classique</strong> : résumer chaque source séparément. Organisez plutôt par thèmes.
              </p>
            </>
          ),
        },
        {
          id: "methodologie",
          title: "6. Décrire la méthodologie",
          body: (
            <>
              <p>
                La méthodologie explique <strong>comment</strong> vous avez répondu à votre problématique :
              </p>
              <ul>
                <li><strong>Approche</strong> : qualitative, quantitative, ou mixte ?</li>
                <li><strong>Population cible</strong> : qui avez-vous étudié ?</li>
                <li><strong>Outils de collecte</strong> : entretiens, questionnaires, observations ?</li>
                <li><strong>Protocole</strong> : comment avez-vous procédé ?</li>
                <li><strong>Limites</strong> : quelles sont les contraintes ?</li>
              </ul>
              <p>
                Pour les entretiens qualitatifs, consultez notre <Link href="/comment-elaborer-le-guide-dentretien" className="text-primary hover:underline font-medium">guide d'entretien</Link>.
              </p>
            </>
          ),
        },
        {
          id: "resultats",
          title: "7. Analyser les résultats",
          body: (
            <>
              <p>
                La partie analyse est le <strong>cœur de votre contribution</strong>. Elle doit :
              </p>
              <ul>
                <li><strong>Présenter</strong> les résultats (tableaux, graphiques)</li>
                <li><strong>Interpréter</strong> : que signifient ces résultats ?</li>
                <li><strong>Discuter</strong> : comparaison avec la littérature</li>
                <li><strong>Valider / infirmer</strong> les hypothèses</li>
              </ul>
              <p>
                <strong>Conseil</strong> : utilisez Excel, SPSS, ou NVivo selon vos données.
              </p>
            </>
          ),
        },
        {
          id: "conclusion",
          title: "8. Rédiger une conclusion percutante",
          body: (
            <>
              <p>
                La conclusion est votre <strong>dernière chance de convaincre</strong> :
              </p>
              <ul>
                <li><strong>Répondre à la problématique</strong> : de manière synthétique</li>
                <li><strong>Résumer les résultats</strong> : en 3-4 points clés</li>
                <li><strong>Reconnaître les limites</strong> : avec honnêteté</li>
                <li><strong>Ouvrir sur des perspectives</strong> : recherche future ou pratique</li>
              </ul>
              <p>
                <strong>Erreur à éviter</strong> : ne répétez pas l'introduction. La conclusion est une synthèse.
              </p>
            </>
          ),
        },
        {
          id: "bibliographie",
          title: "9. Gérer la bibliographie et les citations",
          body: (
            <>
              <p>
                La bibliographie doit respecter une norme de citation :
              </p>
              <ul>
                <li><strong>Normes APA</strong> : sciences humaines et sociales</li>
                <li><strong>Vancouver</strong> : médecine et sciences de la santé</li>
                <li><strong>Norme ISO</strong> : certaines écoles de commerce</li>
              </ul>
              <p>
                Utilisez un <strong>gestionnaire de références</strong> comme Zotero ou Mendeley.
              </p>
            </>
          ),
        },
        {
          id: "mise-en-page",
          title: "10. Mise en page et soutenance",
          body: (
            <>
              <p>
                La mise en page doit être irréprochable :
              </p>
              <ul>
                <li><strong>Police</strong> : Times New Roman 12pt ou Arial 11pt</li>
                <li><strong>Interligne</strong> : 1,5 ou double</li>
                <li><strong>Marges</strong> : 2,5 cm minimum</li>
                <li><strong>Numérotation</strong> : en bas de page, à partir de l'introduction</li>
                <li><strong>Page de garde</strong> : selon le modèle de votre établissement</li>
              </ul>
              <p>
                Pour la <strong>soutenance</strong>, préparez un PowerPoint clair et un discours de 15-20 minutes. Anticipez les questions du jury.
              </p>
            </>
          ),
        },
      ]}
      keyTakeaways={[
        "Un bon sujet est original, faisable et aligné avec votre directeur",
        "La problématique doit être précise, argumentative et vérifiable",
        "Le plan classique : Introduction → Cadre théorique → Méthodologie → Résultats → Conclusion",
        "La revue de littérature est une synthèse critique, pas une liste de résumés",
        "La méthodologie doit être suffisamment détaillée pour être reproductible",
        "Utilisez un gestionnaire de références pour automatiser les citations",
        "La mise en page et la soutenance comptent autant que le contenu",
      ]}
      faqs={[
        {
          question: "Combien de pages fait un mémoire de Master ?",
          answer: "Un mémoire de Master 2 fait généralement 80 à 120 pages (hors annexes). Un mémoire de Master 1 est plus court : 50 à 80 pages.",
        },
        {
          question: "Quel est le délai pour rédiger un mémoire ?",
          answer: "Le délai standard est de 3 à 6 mois. Il faut compter 1 mois pour la collecte, 2 mois pour la rédaction, et 1 mois pour la relecture et la mise en page.",
        },
        {
          question: "Comment éviter le plagiat ?",
          answer: "Utilisez des logiciels anti-plagiat (Compilatio, Turnitin), citez systématiquement vos sources, et maîtrisez la technique de paraphrase. Votre taux de similarité doit être inférieur à 15%.",
        },
        {
          question: "Peut-on utiliser un rédacteur professionnel ?",
          answer: "Oui, à condition qu'il s'agisse d'un accompagnement méthodologique et non d'un remplacement. Le rédacteur peut vous aider à structurer votre pensée et améliorer votre style.",
        },
        {
          question: "Quelle est la différence entre un mémoire et un TFE ?",
          answer: "Le TFE (Travail de Fin d'Études) est spécifique aux formations infirmières (IFSI) avec une méthodologie clinique. Le mémoire de Master est une recherche académique plus théorique.",
        },
        {
          question: "Comment utiliser son mémoire pour trouver un emploi ?",
          answer: "Mentionnez-le sur votre CV, dans votre profil LinkedIn, et lors des entretiens. Il démontre vos compétences en recherche, rédaction et analyse.",
        },
      ]}
      related={[
        { href: "/aide-redaction-memoire", label: "Aide à la rédaction de mémoire : services et tarifs" },
        { href: "/blog/choisir-sujet-memoire", label: "Choisir un sujet de mémoire" },
        { href: "/blog/formuler-problematique-memoire", label: "Formuler une problématique" },
        { href: "/plan-de-memoire", label: "Plan de mémoire : structure et modèles" },
        { href: "/blog/rediger-introduction-memoire", label: "Rédiger l'introduction" },
        { href: "/blog/rediger-conclusion-memoire", label: "Rédiger la conclusion" },
        { href: "/blog/eviter-plagiat-memoire", label: "Éviter le plagiat" },
        { href: "/blog/preparer-soutenance-memoire", label: "Préparer la soutenance" },
        { href: "/services/memoire", label: "Service de rédaction mémoire" },
      ]}
    />
  );
}
