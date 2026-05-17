import { Link } from "wouter";
import { PillarTemplate } from "@/components/PillarTemplate";

export function GuideSoutenance() {
  return (
    <PillarTemplate
      slug="/guide-soutenance"
      breadcrumbName="Guide soutenance"
      metaTitle="Guide complet de la soutenance 2026 — PowerPoint, pitch oral, gestion du stress | Rédacteur Mémoire"
      metaDescription="Tout sur la soutenance de mémoire, TFE, thèse, VAE : PowerPoint, pitch, gestion du stress, questions du jury. Méthode validée sur 500+ soutenances accompagnées."
      heroTitlePrefix="Le guide complet de la"
      heroTitleHighlight="soutenance"
      heroSubtitle="PowerPoint, discours oral, gestion du stress, anticipation des questions du jury. Toute la méthodologie pour transformer 30 minutes face au jury en moment décisif réussi."
      ctaTitle="Besoin d'aide pour votre soutenance ?"
      tocItems={[
        { id: "enjeux", label: "1. Enjeux & déroulement" },
        { id: "powerpoint", label: "2. Concevoir le PowerPoint" },
        { id: "pitch", label: "3. Rédiger le pitch oral" },
        { id: "stress", label: "4. Gérer le stress" },
        { id: "questions", label: "5. Anticiper les questions" },
        { id: "jourJ", label: "6. Le jour J" },
        { id: "erreurs", label: "7. Les erreurs fatales" },
        { id: "specifique", label: "8. Spécificités par diplôme" },
      ]}
      sections={[
        {
          id: "enjeux",
          title: "1. Enjeux & déroulement",
          content: (
            <>
              <p>
                La soutenance pèse <strong className="text-primary">30 à 50 % de la note finale</strong> du mémoire. Un excellent travail écrit peut être plombé par une soutenance ratée — et un travail correct peut être sauvé par une excellente prestation orale.
              </p>
              <p><strong className="text-primary">Format type d'une soutenance académique :</strong></p>
              <ul>
                <li><strong>Présentation orale</strong> — 10 à 20 minutes selon le diplôme (10 min pour TFE, 15 min pour Master, 30-45 min pour thèse)</li>
                <li><strong>Questions du jury</strong> — 20 à 40 minutes</li>
                <li><strong>Délibération à huis clos</strong> — 10 à 20 minutes (vous sortez)</li>
                <li><strong>Annonce de la note</strong> — orale puis écrite</li>
              </ul>
              <p>
                Le jury évalue <strong className="text-primary">3 dimensions</strong> : la qualité du travail écrit, la qualité de l'exposé oral (structure, clarté, posture), et la capacité à <strong className="text-primary">défendre ses choix</strong> lors des questions.
              </p>
            </>
          ),
        },
        {
          id: "powerpoint",
          title: "2. Concevoir le PowerPoint parfait",
          bg: "gray",
          content: (
            <>
              <p>
                <strong className="text-primary">Règle d'or :</strong> 1 slide par minute de présentation. Pour 15 minutes d'exposé → 12 à 15 slides maximum.
              </p>
              <p><strong className="text-primary">Structure éprouvée :</strong></p>
              <ul>
                <li>Slide 1 — Page de titre (nom, sujet, école, jury, date)</li>
                <li>Slide 2 — Sommaire visuel</li>
                <li>Slide 3 — Contexte & problématique</li>
                <li>Slide 4-5 — Cadre théorique (concepts clés en visuel)</li>
                <li>Slide 6 — Méthodologie (schéma)</li>
                <li>Slides 7-9 — Résultats principaux (graphiques, tableaux, verbatims)</li>
                <li>Slides 10-11 — Discussion & limites</li>
                <li>Slide 12 — Apports & ouverture</li>
                <li>Slide 13 — Remerciements</li>
              </ul>
              <p>
                <strong className="text-primary">Règles visuelles :</strong> moins de 30 mots par slide, polices ≥ 24 pt, contrastes forts, une seule idée par slide, schémas et graphiques privilégiés sur texte. Évitez les animations gadget — sobriété académique.
              </p>
              <p>
                <Link href="/powerpoint-soutenance" className="text-secondary font-semibold underline underline-offset-4">Découvrir notre service de création de PowerPoint</Link>.
              </p>
            </>
          ),
        },
        {
          id: "pitch",
          title: "3. Rédiger le pitch oral",
          content: (
            <>
              <p>
                Le pitch n'est <strong className="text-primary">pas la lecture du mémoire</strong>. C'est un discours structuré qui répond à 5 questions : pourquoi ce sujet, quelle problématique, quelle méthode, quels résultats, quels apports ?
              </p>
              <p>
                <strong className="text-primary">Volume :</strong> environ 130 à 150 mots par minute parlée. Pour 15 minutes → texte de 2 000 à 2 200 mots. Rédigé entièrement à l'écrit, puis appris suffisamment pour ne plus lire — juste consulter du bout des yeux.
              </p>
              <p>
                <strong className="text-primary">Accroches efficaces :</strong> une statistique frappante, une situation vécue en stage, une question ouverte au jury, une anecdote courte. Évitez les phrases creuses (« je vais vous présenter mon mémoire »).
              </p>
              <p>
                <Link href="/pitch-soutenance" className="text-secondary font-semibold underline underline-offset-4">Service de rédaction de pitch oral</Link>.
              </p>
            </>
          ),
        },
        {
          id: "stress",
          title: "4. Gérer le stress avant et pendant",
          bg: "gray",
          content: (
            <>
              <p>
                Le stress est <strong className="text-primary">utile</strong> à dose modérée (concentration, énergie). Devient nuisible quand il bloque la respiration, fait trembler la voix, fige le regard.
              </p>
              <p><strong className="text-primary">Techniques validées :</strong></p>
              <ul>
                <li><strong>Cohérence cardiaque</strong> — 5 minutes avant l'épreuve : 6 respirations / minute pendant 5 minutes (inspiration 5 s, expiration 5 s).</li>
                <li><strong>Visualisation positive</strong> — la veille au soir, imaginer la scène en détail (entrée, exposé, questions, sortie applaudie).</li>
                <li><strong>Ancrage corporel</strong> — pieds bien à plat, mains posées (pas croisées), respiration ventrale.</li>
                <li><strong>Eau tiède</strong> sur les poignets juste avant d'entrer.</li>
                <li><strong>3 répétitions complètes</strong> à voix haute, debout, chronométrées, dans les 3 jours avant.</li>
              </ul>
              <p>
                <strong className="text-primary">Si trou noir pendant l'exposé :</strong> respirer profondément, regarder votre plan papier, dire « pour reprendre… » et repartir sur la phrase suivante. Le jury est habitué, ne pénalise pas un blanc géré dignement.
              </p>
            </>
          ),
        },
        {
          id: "questions",
          title: "5. Anticiper les questions du jury",
          content: (
            <>
              <p>
                Listez à l'avance les <strong className="text-primary">10 questions probables</strong> et préparez 60 secondes de réponse pour chacune. Le jury revient toujours sur :
              </p>
              <ul>
                <li>Le choix du sujet (« pourquoi ce sujet plutôt qu'un autre ? »)</li>
                <li>La revue de littérature (« pourquoi cet auteur et pas X ? »)</li>
                <li>Les choix méthodologiques (« pourquoi qualitatif et pas quantitatif ? »)</li>
                <li>Les limites (« quel est le principal biais de votre étude ? »)</li>
                <li>L'ouverture (« quelles pistes pour une recherche future ? »)</li>
                <li>L'utilité pratique (« en quoi cela peut-il être utile à la profession ? »)</li>
                <li>Une affirmation surprise (« n'est-ce pas trop optimiste ? »)</li>
              </ul>
              <p>
                <strong className="text-primary">Réponse type idéale :</strong> reformuler la question (« si je comprends bien, vous demandez si… ») → assumer le choix (« j'ai choisi cette approche parce que… ») → reconnaître la limite si elle existe (« vous avez raison, j'aurais pu… ») → ouvrir (« pour aller plus loin, on pourrait… »).
              </p>
            </>
          ),
        },
        {
          id: "jourJ",
          title: "6. Le jour J : check-list complète",
          bg: "gray",
          content: (
            <>
              <p><strong className="text-primary">La veille :</strong></p>
              <ul>
                <li>Imprimer 4 exemplaires du mémoire + 4 du PowerPoint (en mode poly papier)</li>
                <li>Tester la clé USB sur un autre ordinateur</li>
                <li>Préparer 2 versions du PowerPoint (PPTX + PDF, sur clé + dans le cloud)</li>
                <li>Coucher tôt, pas d'alcool, pas de café excessif</li>
              </ul>
              <p><strong className="text-primary">Le matin :</strong></p>
              <ul>
                <li>Tenue sobre adaptée au domaine (costume ou tailleur en gestion ; tenue propre en santé)</li>
                <li>Arriver 30 minutes en avance pour repérer la salle et l'équipement</li>
                <li>Eau (au moins 50 cl), mouchoirs, stylo, plan papier en taille 14</li>
              </ul>
              <p><strong className="text-primary">Pendant l'exposé :</strong> regarder le jury (pas l'écran), parler lentement (130 mots/min), faire des pauses, ne pas lire. À la fin : « Je vous remercie de votre attention et reste à votre disposition pour les questions. »</p>
            </>
          ),
        },
        {
          id: "erreurs",
          title: "7. Les erreurs fatales à éviter",
          content: (
            <>
              <ul>
                <li><strong className="text-primary">Lire son texte</strong> en gardant le nez dans ses notes — disqualifiant.</li>
                <li><strong className="text-primary">Dépasser le temps imparti</strong> — le jury vous coupera et notera mal.</li>
                <li><strong className="text-primary">Contredire son écrit</strong> par oral — perte totale de crédibilité.</li>
                <li><strong className="text-primary">Être agressif</strong> face à une question critique — restez factuel et humble.</li>
                <li><strong className="text-primary">Dire « je ne sais pas »</strong> seul, sans tenter de réflexion — proposez au moins une hypothèse.</li>
                <li><strong className="text-primary">Habillement négligé</strong> ou trop décontracté — la forme compte.</li>
                <li><strong className="text-primary">Téléphone allumé</strong> dans la poche — sonnerie = catastrophe.</li>
                <li><strong className="text-primary">Excuser son travail</strong> (« je n'ai pas eu le temps de… ») — ne jamais dévaloriser.</li>
              </ul>
            </>
          ),
        },
        {
          id: "specifique",
          title: "8. Spécificités selon le diplôme",
          bg: "gray",
          content: (
            <>
              <ul>
                <li><strong className="text-primary">TFE infirmier</strong> — 10 min d'exposé, 35 min de questions, jury IFSI + IDE de terrain. Focus sur les propositions d'amélioration des pratiques.</li>
                <li><strong className="text-primary">Mémoire de Master</strong> — 15-20 min d'exposé, 20-30 min de questions, jury de 2 à 3 enseignants. Focus sur le cadre théorique et la rigueur méthodologique.</li>
                <li><strong className="text-primary">Mémoire DSCG</strong> — 1 h totale incluant questions techniques comptables. Préparer les chiffres par cœur.</li>
                <li><strong className="text-primary">Soutenance VAE</strong> — 30-60 min, jury professionnels. Focus sur les preuves d'expérience, l'analyse réflexive, l'éthique.</li>
                <li><strong className="text-primary">Thèse de doctorat</strong> — 3 à 5 h totales. Exposé 45 min, questions 2-3 h. Mention « avec les félicitations du jury » réservée à environ 10 % des cas.</li>
              </ul>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Combien de slides PowerPoint pour une soutenance de 15 minutes ?", a: "Entre 12 et 15 slides maximum. Règle pratique : une slide par minute, plus quelques slides de support (titre, sommaire, remerciements). Au-delà, vous courez après le temps." },
        { q: "Faut-il écrire son discours en entier ou en mots-clés ?", a: "Écrivez-le en entier au début pour caler le timing et le vocabulaire, puis répétez jusqu'à pouvoir le dire en regardant juste des mots-clés. Le jour J, gardez les deux versions sous la main." },
        { q: "Comment gérer une question piège du jury ?", a: "Reformulez la question avant de répondre (gagne du temps + montre que vous écoutez). Assumez votre choix initial, reconnaissez la limite s'il y en a une, et ouvrez sur ce qu'on pourrait améliorer. Ne contredisez jamais votre mémoire écrit." },
        { q: "Combien de temps pour préparer sa soutenance ?", a: "Minimum 2 semaines : 1 semaine pour le PowerPoint et le pitch, 1 semaine pour répéter. Idéal : 3 à 4 semaines incluant 3 répétitions complètes à voix haute et chronométrées." },
        { q: "Quelle tenue porter pour la soutenance ?", a: "Tenue professionnelle adaptée au domaine. En gestion / commerce : costume ou tailleur. En santé : tenue propre, sobre, type chemise + pantalon. Pas de tongs, baskets visibles, vêtement froissé, ni parfum trop marqué." },
        { q: "Mon écrit est faible, la soutenance peut-elle me sauver ?", a: "Partiellement, oui. La soutenance peut faire gagner 2 à 4 points sur l'écrit. Mais elle ne peut pas transformer un 8 en 16. À l'inverse, un excellent écrit peut être plombé de 4 points par une mauvaise soutenance." },
        { q: "Que faire si je perds mes notes pendant l'exposé ?", a: "Respirez. Buvez une gorgée d'eau. Dites simplement « pour reprendre... » et repartez sur la phrase suivante. Le jury est habitué, il n'en tiendra pas rigueur si vous restez digne. La panique visible serait plus pénalisante." },
      ]}
      related={[
        {
          heading: "Services soutenance",
          items: [
            { path: "/powerpoint-soutenance", label: "PowerPoint pro" },
            { path: "/pitch-soutenance", label: "Pitch rédigé" },
            { path: "/coaching-soutenance", label: "Coaching oral" },
            { path: "/contact", label: "Devis sur mesure" },
          ],
          cols: 4,
        },
        {
          heading: "Articles méthodologiques",
          items: [
            { path: "/blog/comment-reussir-soutenance-these", label: "Article : réussir sa soutenance" },
            { path: "/blog/comment-structurer-memoire-master", label: "Article : structure du mémoire" },
            { path: "/blog/normes-apa-guide-complet", label: "Article : normes APA" },
            { path: "/blog/eviter-plagiat-memoire", label: "Article : éviter le plagiat" },
          ],
          cols: 4,
        },
        {
          heading: "Autres guides piliers",
          items: [
            { path: "/guide-memoire-master", label: "Guide mémoire Master" },
            { path: "/guide-tfe-infirmier", label: "Guide TFE infirmier" },
            { path: "/guide-vae", label: "Guide VAE" },
            { path: "/guide-these-doctorat", label: "Guide thèse doctorat" },
          ],
          cols: 4,
        },
      ]}
    />
  );
}
