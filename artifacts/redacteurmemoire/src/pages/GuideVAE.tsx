import { Link } from "wouter";
import { PillarTemplate } from "@/components/PillarTemplate";

export function GuideVAE() {
  return (
    <PillarTemplate
      slug="/guide-vae"
      breadcrumbName="Guide VAE"
      metaTitle="Guide complet de la VAE 2026 — Livret 1, Livret 2, entretien jury | Rédacteur Mémoire"
      metaDescription="Le guide pilier de la Validation des Acquis de l'Expérience : recevabilité, Livret 2, jury, financement. Méthodologie validée sur 80+ VAE accompagnées (RNCP, CAP au Master)."
      heroTitlePrefix="Le guide complet de la"
      heroTitleHighlight="VAE"
      heroSubtitle="Recevabilité, Livret 2, entretien jury, financements. Toute la méthodologie de la Validation des Acquis de l'Expérience expliquée pas à pas. Plus de 80 VAE accompagnées du CAP au Master 2."
      ctaTitle="Besoin d'aide pour votre VAE ?"
      tocItems={[
        { id: "definition", label: "1. Qu'est-ce que la VAE ?" },
        { id: "eligibilite", label: "2. Éligibilité & diplômes" },
        { id: "livret1", label: "3. Le Livret 1 (recevabilité)" },
        { id: "livret2", label: "4. Le Livret 2 (cœur du dossier)" },
        { id: "redaction", label: "5. Méthode de rédaction" },
        { id: "jury", label: "6. L'entretien jury" },
        { id: "financement", label: "7. Financements & CPF" },
        { id: "apres", label: "8. Après la VAE" },
      ]}
      sections={[
        {
          id: "definition",
          title: "1. Qu'est-ce que la VAE ?",
          content: (
            <>
              <p>
                La <strong className="text-primary">Validation des Acquis de l'Expérience</strong> permet d'obtenir <strong className="text-primary">tout ou partie d'un diplôme</strong> grâce à son expérience professionnelle (salariée, indépendante, bénévole). C'est un droit individuel reconnu par le Code du travail depuis 2002, réformé en avril 2024 (loi du marché du travail).
              </p>
              <p>
                Concrètement, vous démontrez par écrit que vos années d'expérience couvrent les <strong className="text-primary">compétences exigées par le référentiel</strong> du diplôme visé. Le dossier est évalué par un jury composé de professionnels et d'enseignants, qui peut accorder le diplôme en intégralité, partiellement (validation par blocs), ou refuser.
              </p>
              <p>
                <strong className="text-primary">Durée moyenne d'une VAE :</strong> 6 à 12 mois entre la recevabilité et le passage devant le jury. Tous les diplômes <strong className="text-primary">inscrits au RNCP</strong> (Répertoire National des Certifications Professionnelles) sont accessibles : CAP, BTS, Licence, Master, titres pros, diplômes d'État.
              </p>
            </>
          ),
        },
        {
          id: "eligibilite",
          title: "2. Conditions d'éligibilité",
          bg: "gray",
          content: (
            <>
              <p>
                Depuis la réforme de 2024, les conditions sont assouplies. Vous êtes éligible si :
              </p>
              <ul>
                <li>Vous avez exercé une activité <strong className="text-primary">en lien avec le diplôme visé</strong>, sous n'importe quel statut (salarié, indépendant, bénévole, aidant familial, sportif de haut niveau, élu local).</li>
                <li>La durée minimale d'expérience a été <strong className="text-primary">supprimée</strong> en théorie, mais en pratique le jury attend <strong className="text-primary">1 an d'expérience cumulée</strong> minimum.</li>
                <li>Les périodes de stage, d'alternance et de formation initiale sont désormais comptabilisables.</li>
              </ul>
              <p>
                <strong className="text-primary">Diplômes les plus demandés en VAE :</strong> DEAES, DEAS (aide-soignant), DEES (éducateur spécialisé), CAFERUIS, CAFDES, BTS Comptabilité, BTS NDRC, Licence Pro RH, Master Management, Master MEEF, titres professionnels du travail social.
              </p>
            </>
          ),
        },
        {
          id: "livret1",
          title: "3. Le Livret 1 (recevabilité)",
          content: (
            <>
              <p>
                Le <strong className="text-primary">Livret 1</strong> (officiellement « livret de recevabilité ») est un dossier administratif court : état civil, parcours professionnel, justificatifs (bulletins de salaire, contrats, attestations bénévoles). Il atteste que vous remplissez les conditions légales pour candidater.
              </p>
              <p>
                Délai de traitement : <strong className="text-primary">2 mois maximum</strong>. Réponse écrite obligatoire de l'organisme certificateur (université, ministère selon le diplôme). Pas de réponse = recevabilité acquise.
              </p>
              <p>
                Le Livret 1 est <strong className="text-primary">rarement refusé</strong> (taux de recevabilité supérieur à 90 %). Les refus concernent surtout des expériences trop éloignées du diplôme visé, ou des justificatifs manquants.
              </p>
            </>
          ),
        },
        {
          id: "livret2",
          title: "4. Le Livret 2 (cœur du dossier)",
          bg: "gray",
          content: (
            <>
              <p>
                Le <strong className="text-primary">Livret 2</strong> est le document décisif. Il fait <strong className="text-primary">60 à 120 pages</strong> selon le diplôme visé. C'est ici que se joue votre validation.
              </p>
              <p><strong className="text-primary">Structure type d'un Livret 2 :</strong></p>
              <ul>
                <li><strong>Présentation du parcours</strong> — biographie professionnelle, motivations.</li>
                <li><strong>Présentation des structures</strong> — chaque employeur ou contexte d'activité.</li>
                <li><strong>Présentation détaillée de 2 à 4 activités</strong> — au cœur du dossier. Chaque activité décrite avec précision : contexte, missions, méthodes, outils, résultats, difficultés rencontrées.</li>
                <li><strong>Mise en relation avec le référentiel</strong> — pour chaque bloc de compétences du diplôme, vous démontrez par des exemples vécus que vous l'avez acquis.</li>
                <li><strong>Bilan & projet professionnel</strong> — ce que la VAE va vous permettre.</li>
              </ul>
              <p>
                <strong className="text-primary">Annexes obligatoires :</strong> CV détaillé, organigrammes, procédures, productions personnelles anonymisées (rapports, tableaux de bord, outils créés), photos si pertinent.
              </p>
            </>
          ),
        },
        {
          id: "redaction",
          title: "5. Méthode de rédaction efficace",
          content: (
            <>
              <p>
                La VAE n'est pas un CV en prose. C'est une <strong className="text-primary">démonstration argumentée</strong> de compétences. Pour chaque activité décrite, utilisez la grille <strong className="text-primary">S.A.R</strong> :
              </p>
              <ul>
                <li><strong>Situation</strong> — contexte, structure, équipe, public, contraintes.</li>
                <li><strong>Action</strong> — ce que vous avez fait précisément, comment, avec quels outils, en respectant quelles règles.</li>
                <li><strong>Résultat</strong> — impact mesurable, retour des bénéficiaires, limites identifiées, ce que vous avez appris.</li>
              </ul>
              <p>
                Privilégiez le « je » assumé, le passé composé, et les <strong className="text-primary">verbes d'action précis</strong> du référentiel (analyser, concevoir, piloter, évaluer, coordonner). Évitez « nous » qui dilue votre responsabilité.
              </p>
              <p>
                <strong className="text-primary">Pièges classiques :</strong> rester descriptif (raconter sans analyser), copier la fiche de poste, sous-estimer ses compétences, oublier les preuves matérielles, mélanger les activités.
              </p>
            </>
          ),
        },
        {
          id: "jury",
          title: "6. L'entretien avec le jury",
          bg: "gray",
          content: (
            <>
              <p>
                L'entretien dure <strong className="text-primary">30 minutes à 1 heure</strong> selon le diplôme. Le jury (3 à 5 personnes, dont au moins un professionnel) cherche à : vérifier que c'est bien vous qui avez vécu ce que vous décrivez, approfondir des points flous, tester votre capacité de recul et d'analyse.
              </p>
              <p>
                <strong className="text-primary">Questions typiques :</strong> « Racontez-nous une situation difficile et comment vous l'avez gérée », « En quoi votre pratique a-t-elle évolué ces 5 dernières années ? », « Quelles sont les limites de votre intervention ? », « Si vous deviez recommencer, que feriez-vous différemment ? ».
              </p>
              <p>
                <strong className="text-primary">3 décisions possibles :</strong> validation totale (diplôme accordé), validation partielle (blocs de compétences accordés, complément à acquérir sous 5 ans), refus. La validation partielle est le résultat le plus fréquent (≈ 60 % des cas).
              </p>
            </>
          ),
        },
        {
          id: "financement",
          title: "7. Financements & CPF",
          content: (
            <>
              <p>
                <strong className="text-primary">Coût total d'une VAE :</strong> entre 1 500 € et 4 500 € (frais d'inscription + accompagnement). 100 % finançable via le <strong className="text-primary">Compte Personnel de Formation (CPF)</strong> depuis 2018.
              </p>
              <p><strong className="text-primary">Sources de financement :</strong></p>
              <ul>
                <li><strong>CPF</strong> — pour tous les actifs, accès via moncompteformation.gouv.fr</li>
                <li><strong>Plan de développement de l'entreprise</strong> — financement employeur</li>
                <li><strong>France Travail (ex-Pôle emploi)</strong> — pour les demandeurs d'emploi</li>
                <li><strong>OPCO</strong> — selon votre branche professionnelle</li>
                <li><strong>Conseil régional</strong> — aides spécifiques aux jeunes / seniors</li>
                <li><strong>Reste à charge</strong> — déductible des impôts sous conditions</li>
              </ul>
              <p>
                <strong className="text-primary">Congé VAE :</strong> 24 heures de droit (cumulable), à demander à l'employeur 60 jours avant.
              </p>
            </>
          ),
        },
        {
          id: "apres",
          title: "8. Après la VAE",
          bg: "gray",
          content: (
            <>
              <p>
                Une VAE validée totalement vous donne <strong className="text-primary">le même diplôme</strong> qu'un parcours classique, avec mention « VAE » qui ne fait aucune différence sur le marché du travail (et même un atout : prouve maturité et expérience).
              </p>
              <p>
                Une <strong className="text-primary">validation partielle</strong> vous laisse 5 ans pour acquérir les blocs manquants : formation courte, autre VAE, validation par l'expérience continue. Vous gardez les blocs déjà validés à vie.
              </p>
              <p>
                <Link href="/vae" className="text-secondary font-semibold underline underline-offset-4">Découvrir notre service VAE</Link>.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Combien de temps dure une VAE ?", a: "Entre 6 et 12 mois en moyenne. La recevabilité (Livret 1) prend 2 mois. La rédaction du Livret 2 prend 4 à 8 mois selon votre rythme. L'attente du jury après dépôt est de 2 à 3 mois." },
        { q: "Peut-on faire une VAE sans diplôme antérieur ?", a: "Oui, complètement. La VAE est ouverte à toute personne ayant une expérience, indépendamment de son niveau scolaire initial. De nombreux cadres supérieurs valident leur Master par VAE sans avoir le bac." },
        { q: "Quelle est la différence entre VAE et formation continue ?", a: "La formation continue vous fait suivre des cours et passer des examens. La VAE valide votre expérience sans cours : vous démontrez par écrit et à l'oral que vous maîtrisez déjà les compétences du diplôme." },
        { q: "Combien coûte une aide à la VAE chez Rédacteur Mémoire ?", a: "30 € par page rédigée. Un Livret 2 complet de 80 pages coûte environ 2 400 €, finançable à 100 % par le CPF. Aide partielle possible (uniquement structuration, ou relecture finale) à partir de 300 €." },
        { q: "Le jury peut-il refuser ma VAE ?", a: "Oui, dans environ 10 à 15 % des cas. Les refus tiennent principalement à : expérience trop éloignée du diplôme, dossier descriptif sans recul, absence de preuves matérielles, ou prestation orale très en deçà de l'écrit." },
        { q: "Puis-je faire plusieurs VAE en même temps ?", a: "Depuis la réforme 2024, oui. Vous pouvez candidater à plusieurs diplômes en parallèle, dans la limite du budget CPF disponible. Stratégie utile pour les diplômes proches (par exemple DEAS + DEAES)." },
        { q: "La VAE est-elle reconnue à l'étranger ?", a: "Oui pour tous les pays membres du processus de Bologne (UE + Suisse, Canada, Maroc...). Le diplôme obtenu par VAE est un diplôme d'État, donc reconnu partout où le diplôme classique l'est." },
      ]}
      related={[
        {
          heading: "Services VAE",
          items: [
            { path: "/vae", label: "Service VAE complet" },
            { path: "/coaching-soutenance", label: "Coaching jury" },
            { path: "/contact", label: "Devis personnalisé" },
            { path: "/tarifs", label: "Grille tarifaire" },
          ],
          cols: 4,
        },
        {
          heading: "Autres guides piliers",
          items: [
            { path: "/guide-memoire-master", label: "Guide mémoire Master" },
            { path: "/guide-tfe-infirmier", label: "Guide TFE infirmier" },
            { path: "/guide-soutenance", label: "Guide soutenance" },
            { path: "/guide-these-doctorat", label: "Guide thèse doctorat" },
          ],
          cols: 4,
        },
      ]}
    />
  );
}
