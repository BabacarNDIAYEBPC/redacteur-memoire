import { Link } from "wouter";
import { PillarTemplate } from "@/components/PillarTemplate";

export function GuideTFEInfirmier() {
  return (
    <PillarTemplate
      slug="/guide-tfe-infirmier"
      breadcrumbName="Guide du TFE infirmier"
      metaTitle="Guide complet du TFE infirmier 2026 — Méthodologie UE 5.6 | Rédacteur Mémoire"
      metaDescription="Tout sur le Travail de Fin d'Études IFSI : choix du thème, question de départ, cadre conceptuel, méthodologie, soutenance. Conforme UE 5.6, méthode validée sur 100+ TFE."
      heroTitlePrefix="Le guide complet du"
      heroTitleHighlight="TFE infirmier"
      heroSubtitle="De la question de départ à la soutenance — toute la méthodologie de l'UE 5.6 expliquée pas à pas. Plus de 100 TFE accompagnés en 8 ans, taux de réussite > 95 %."
      ctaTitle="Besoin d'aide pour votre TFE ?"
      tocItems={[
        { id: "definition", label: "1. Qu'est-ce que le TFE infirmier ?" },
        { id: "theme", label: "2. Choisir un thème pertinent" },
        { id: "question", label: "3. Formuler la question de départ" },
        { id: "cadre", label: "4. Cadre conceptuel & théorique" },
        { id: "methodo", label: "5. Méthodologie de l'enquête" },
        { id: "analyse", label: "6. Analyse des entretiens" },
        { id: "discussion", label: "7. Discussion & limites" },
        { id: "soutenance", label: "8. Soutenance UE 5.6" },
      ]}
      sections={[
        {
          id: "definition",
          title: "1. Qu'est-ce que le TFE infirmier ?",
          content: (
            <>
              <p>
                Le <strong className="text-primary">Travail de Fin d'Études</strong> (TFE) est l'exigence de la dernière année d'IFSI, encadrée par l'unité d'enseignement <strong className="text-primary">UE 5.6 « Analyse de la qualité et traitement des données scientifiques »</strong>. Il valide la compétence n°8 du référentiel : « Rechercher et traiter des données professionnelles et scientifiques ».
              </p>
              <p>
                Concrètement, il s'agit d'un mémoire de <strong className="text-primary">25 à 40 pages</strong> partant d'une <strong className="text-primary">situation de soin réellement vécue en stage</strong>, dans lequel vous menez une mini-recherche : question de départ, cadre théorique, entretiens avec des soignants, analyse, et propositions d'amélioration des pratiques.
              </p>
              <p>
                Le TFE est noté sur 20, coefficient élevé dans la moyenne du Diplôme d'État Infirmier. Il se conclut par une <strong className="text-primary">soutenance orale de 45 minutes</strong> devant un jury (un formateur IFSI + un infirmier de terrain).
              </p>
            </>
          ),
        },
        {
          id: "theme",
          title: "2. Choisir un thème pertinent",
          bg: "gray",
          content: (
            <>
              <p>
                Un bon thème de TFE répond à 4 critères : il part d'une <strong className="text-primary">situation de soin réelle</strong> qui vous a questionné en stage, il aborde un <strong className="text-primary">enjeu identifié dans la profession infirmière</strong>, il est <strong className="text-primary">traitable en 6 entretiens</strong>, et il s'ancre dans le <strong className="text-primary">référentiel de compétences</strong>.
              </p>
              <p>Les thèmes les plus traités avec succès :</p>
              <ul>
                <li>La gestion de la douleur chez la personne non communicante</li>
                <li>La relation soignant-soigné face à un patient en fin de vie</li>
                <li>La place de la famille en réanimation / pédiatrie</li>
                <li>Le refus de soin et l'autonomie du patient</li>
                <li>L'épuisement professionnel et la transmission entre équipes</li>
                <li>L'éducation thérapeutique du patient diabétique / cardiaque</li>
                <li>L'accueil aux urgences et la priorisation IAO</li>
                <li>La contention en psychiatrie et le cadre éthique</li>
              </ul>
              <p>
                <strong className="text-primary">À éviter :</strong> les thèmes trop techniques (protocoles médicaux pointus), trop larges (« le rôle infirmier »), ou trop personnels (votre vécu sans questionnement professionnel).
              </p>
            </>
          ),
        },
        {
          id: "question",
          title: "3. Formuler la question de départ",
          content: (
            <>
              <p>
                La <strong className="text-primary">question de départ</strong> est le pivot du TFE. Elle doit être : précise, ouverte, infirmière (pas médicale), et explorable par entretiens.
              </p>
              <p>
                <strong className="text-primary">Formule type :</strong> « En quoi [concept infirmier] influence-t-il [phénomène observé] dans [contexte de soin précis] ? »
              </p>
              <p><strong className="text-primary">Exemples validés :</strong></p>
              <ul>
                <li>« En quoi la communication non-verbale du soignant influence-t-elle l'apaisement du patient en soins palliatifs ? »</li>
                <li>« Comment l'infirmier accompagne-t-il la famille d'un patient en fin de vie en service de réanimation ? »</li>
                <li>« En quoi le toucher relationnel intervient-il dans la prise en charge de la douleur chez la personne âgée non communicante ? »</li>
              </ul>
              <p>
                <strong className="text-primary">Erreur fréquente :</strong> formuler une question médicale (« quel est l'impact de la morphine sur… »). Recentrez toujours sur le rôle propre infirmier.
              </p>
            </>
          ),
        },
        {
          id: "cadre",
          title: "4. Cadre conceptuel & théorique",
          bg: "gray",
          content: (
            <>
              <p>
                Le cadre théorique mobilise 2 à 4 concepts infirmiers en lien avec votre question. Chaque concept est défini par <strong className="text-primary">2 à 3 auteurs de référence</strong>.
              </p>
              <p><strong className="text-primary">Auteurs infirmiers incontournables :</strong></p>
              <ul>
                <li><strong>Virginia Henderson</strong> — les 14 besoins fondamentaux</li>
                <li><strong>Hildegard Peplau</strong> — la relation soignant-soigné</li>
                <li><strong>Walter Hesbeen</strong> — le prendre-soin (caring)</li>
                <li><strong>Catherine Mercadier</strong> — le travail émotionnel infirmier</li>
                <li><strong>Jean Watson</strong> — la théorie du human caring</li>
                <li><strong>Marie-Françoise Collière</strong> — soigner / promouvoir la vie</li>
              </ul>
              <p>
                <strong className="text-primary">Sources à utiliser :</strong> Cairn, EM-Premium, base de données ANFIIDE, revues professionnelles (L'Infirmière magazine, Soins, Revue de l'infirmière, Objectif Soins). Évitez Wikipédia et les blogs.
              </p>
            </>
          ),
        },
        {
          id: "methodo",
          title: "5. Méthodologie de l'enquête",
          content: (
            <>
              <p>
                Le TFE est presque toujours <strong className="text-primary">qualitatif</strong> : entretiens semi-directifs auprès de 4 à 8 infirmiers en exercice (parfois aussi aides-soignants, cadres, ou patients selon le sujet).
              </p>
              <p><strong className="text-primary">Construire son guide d'entretien :</strong> 8 à 12 questions ouvertes, regroupées en 3 ou 4 thèmes correspondant aux concepts du cadre théorique. Toujours commencer par une question simple (« pouvez-vous me décrire une situation où… ») et finir par une question d'ouverture.</p>
              <p>
                <strong className="text-primary">Population enquêtée :</strong> critères d'inclusion clairs (ex : IDE diplômés depuis 2+ ans, exerçant en service X). Anonymat absolu, consentement éclairé, autorisation du cadre de service.
              </p>
              <p>
                <strong className="text-primary">Retranscription :</strong> intégrale et fidèle, en annexe du TFE. Compter 1 h de retranscription pour 15 min d'entretien.
              </p>
            </>
          ),
        },
        {
          id: "analyse",
          title: "6. Analyse des entretiens",
          bg: "gray",
          content: (
            <>
              <p>
                L'analyse se fait par <strong className="text-primary">analyse de contenu thématique</strong> : repérer dans chaque entretien les passages illustrant les concepts de votre cadre, puis les regrouper en sous-thèmes émergents.
              </p>
              <p>Outils pratiques : tableau Excel à 4 colonnes (concept / sous-thème / verbatim / interprétation). Pour chaque sous-thème, citer 2 ou 3 verbatims représentatifs entre guillemets, attribués (« IDE 1 », « IDE 2 »…).</p>
              <p>
                L'analyse <strong className="text-primary">n'est pas un résumé</strong> des entretiens. C'est une mise en relation entre ce que disent les infirmiers et ce que disent les auteurs de votre cadre théorique. Les convergences ET les divergences sont intéressantes.
              </p>
            </>
          ),
        },
        {
          id: "discussion",
          title: "7. Discussion, limites & propositions",
          content: (
            <>
              <p>
                La discussion met en perspective vos résultats avec la littérature : qu'apportent les entretiens ? Confirment-ils ou nuancent-ils les théories mobilisées ?
              </p>
              <p>
                Les <strong className="text-primary">limites de l'enquête</strong> sont obligatoires : taille de l'échantillon, biais possibles (vos propres représentations, lieux d'enquête, durée), questions non explorées. Le jury attend que vous soyez lucide sur ce qui n'a pas marché.
              </p>
              <p>
                <strong className="text-primary">Propositions d'amélioration des pratiques</strong> (compétence n°8) : 2 à 4 pistes concrètes inspirées de vos résultats (formation, outils, protocoles, transmission). Réalistes, ancrées dans le terrain, pas utopiques.
              </p>
            </>
          ),
        },
        {
          id: "soutenance",
          title: "8. Soutenance UE 5.6",
          bg: "gray",
          content: (
            <>
              <p>
                La soutenance dure <strong className="text-primary">45 minutes</strong> : 10 minutes de présentation orale (avec PowerPoint), puis 35 minutes de questions du jury (un formateur IFSI + un infirmier de terrain).
              </p>
              <p>
                <strong className="text-primary">Plan de présentation type :</strong> situation d'appel (1 min) → question de départ (1 min) → cadre théorique (2 min) → méthode (1 min) → résultats principaux (3 min) → propositions et ouverture (2 min).
              </p>
              <p>
                <strong className="text-primary">Questions fréquentes du jury :</strong> « Pourquoi avoir choisi cet auteur plutôt qu'un autre ? », « Comment avez-vous géré le biais de votre propre vécu ? », « Que feriez-vous différemment si vous recommenciez ? », « En quoi ce travail va-t-il changer votre pratique demain ? ».
              </p>
              <p>
                <Link href="/coaching-soutenance" className="text-secondary font-semibold underline underline-offset-4">Découvrir le coaching de soutenance</Link>.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Combien de pages pour un TFE infirmier ?", a: "Entre 25 et 40 pages hors annexes, selon les consignes de votre IFSI. La moyenne est de 30 à 35 pages. Les annexes (guide d'entretien, retranscriptions, autorisations) ne sont pas comptées dans la pagination." },
        { q: "Combien d'entretiens faire pour un TFE ?", a: "Entre 4 et 8 entretiens d'infirmiers diplômés d'État, selon la profondeur des échanges. 6 entretiens est la médiane. La saturation théorique (quand les nouveaux entretiens n'apportent plus rien) doit être visible." },
        { q: "Peut-on faire un TFE quantitatif (questionnaire) ?", a: "Théoriquement oui, mais c'est très peu courant et déconseillé pour 2 raisons : le TFE doit valider la compétence d'analyse qualitative (UE 5.6), et la taille d'échantillon nécessaire (100+) est rarement atteignable en 6 mois." },
        { q: "Quand commencer son TFE ?", a: "Idéalement dès la fin du semestre 5 (janvier de l'année du diplôme). La question de départ doit être validée par le formateur référent avant les entretiens. Plus tôt vous commencez, plus la soutenance est sereine." },
        { q: "Que faire si mes entretiens sont décevants ?", a: "Tous les entretiens sont exploitables. Un entretien court ou peu loquace peut être commenté comme tel — c'est un résultat en soi. Ne refaites pas tout : analysez ce que vous avez, soyez transparent sur les limites." },
        { q: "Le TFE peut-il faire échouer le diplôme ?", a: "Oui, le TFE conditionne la validation du diplôme d'État. Une note < 10 nécessite un rattrapage. Mais en pratique, avec une méthodologie correcte et un suivi régulier de votre formateur référent, le taux de réussite est > 95 %." },
        { q: "Combien coûte une aide pour le TFE chez Rédacteur Mémoire ?", a: "30 € par page, soit environ 900 à 1 200 € pour un TFE complet. Aide partielle possible (méthodologie seule, analyse d'entretiens, ou relecture finale) à partir de 200 €." },
      ]}
      related={[
        {
          heading: "Articles méthodologiques liés",
          items: [
            { path: "/blog/comment-structurer-memoire-master", label: "Structure d'un mémoire" },
            { path: "/blog/normes-apa-guide-complet", label: "Normes APA" },
            { path: "/blog/comment-reussir-soutenance-these", label: "Réussir sa soutenance" },
            { path: "/blog/eviter-plagiat-memoire", label: "Éviter le plagiat" },
          ],
          cols: 4,
        },
        {
          heading: "Services connexes",
          items: [
            { path: "/tfe-infirmier", label: "Service TFE Infirmier" },
            { path: "/coaching-soutenance", label: "Coaching soutenance" },
            { path: "/powerpoint-soutenance", label: "PowerPoint soutenance" },
            { path: "/pitch-soutenance", label: "Pitch oral" },
          ],
          cols: 4,
        },
        {
          heading: "Autres guides piliers",
          items: [
            { path: "/guide-memoire-master", label: "Guide mémoire de Master" },
            { path: "/guide-vae", label: "Guide VAE" },
            { path: "/guide-soutenance", label: "Guide soutenance" },
            { path: "/guide-these-doctorat", label: "Guide thèse de doctorat" },
          ],
          cols: 4,
        },
      ]}
    />
  );
}
