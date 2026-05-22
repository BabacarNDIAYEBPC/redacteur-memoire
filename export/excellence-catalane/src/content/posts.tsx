import { ReactNode } from "react";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: "Mathématiques" | "Comptabilité" | "Méthodologie" | "Reconversion" | "Finance" | "Prépa";
  readingMinutes: number;
  cover: string;
  intro: string;
  body: ReactNode;
  faq: { q: string; a: string }[];
}

// --- Article body components -------------------------------------------------

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mt-12 mb-4">{children}</h2>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">{children}</h3>
);
const P = ({ children }: { children: ReactNode }) => (
  <p className="text-foreground/90 leading-relaxed mb-4">{children}</p>
);
const UL = ({ children }: { children: ReactNode }) => (
  <ul className="space-y-2 mb-5 list-disc pl-6 text-foreground/90">{children}</ul>
);
const LI = ({ children }: { children: ReactNode }) => <li className="leading-relaxed">{children}</li>;
const Q = ({ children }: { children: ReactNode }) => (
  <blockquote className="border-l-4 border-primary bg-muted/40 pl-5 py-3 my-6 italic text-foreground/90">{children}</blockquote>
);

// --- Posts -------------------------------------------------------------------

export const POSTS: Post[] = [
  {
    slug: "preparer-bac-maths-perpignan",
    title: "Comment bien préparer le bac de maths à Perpignan : la méthode d'un prof local",
    description:
      "Préparer le bac de spé maths à Perpignan : méthode, rétroplanning, grand oral, pièges classiques. Le guide concret d'un prof particulier du 66.",
    date: "2026-03-12",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/hero-photo.jpg",
    intro:
      "Chaque année, les terminales spé maths d'Arago, de François Arago, d'Aristide Maillol ou de Pablo Picasso arrivent en mars avec la même crainte : trop de chapitres, pas assez de temps. Voici la méthode que j'applique avec mes élèves à Perpignan pour transformer ce sprint final en parcours maîtrisé.",
    body: (
      <>
        <P>Le bac de spécialité mathématiques pèse 16 % de la note finale du baccalauréat — un coefficient lourd qui justifie de s'y prendre tôt et bien. À Perpignan, dans les lycées du centre comme dans ceux de l'agglomération (Saint-Estève, Cabestany, Canet, Toulouges), les programmes sont identiques mais la pression peut être très différente d'une classe à l'autre. La bonne nouvelle, c'est qu'il existe une méthode reproductible pour aborder cette épreuve sereinement.</P>

        <H2>1. Comprendre ce qui est vraiment évalué</H2>
        <P>L'épreuve de spécialité mathématiques dure 4 heures. Elle comporte deux à quatre exercices indépendants couvrant les grands chapitres du programme : suites, limites, fonctions (dérivation, intégration, exponentielle, logarithme), géométrie dans l'espace, probabilités (lois discrètes et continues, loi binomiale), et — selon les sujets — une question de raisonnement logique ou un algorithme à compléter.</P>
        <P>Le jury n'évalue pas seulement les résultats : il évalue la <strong>rédaction</strong>. Une démonstration juste mais mal rédigée perd des points. Un raisonnement faux mais cohérent et bien présenté en gagne. Cette dimension est souvent sous-estimée par les élèves qui se concentrent uniquement sur la résolution.</P>

        <H2>2. Faire un diagnostic honnête en début d'année</H2>
        <P>La première séance que je propose à mes élèves de terminale en septembre ou octobre n'est jamais un cours. C'est un diagnostic. On reprend ensemble un sujet de bac récent — pas pour le faire en entier, mais pour repérer ce qui bloque vraiment. Souvent, ce n'est pas le dernier chapitre vu en classe, mais une notion plus ancienne : une dérivée mal maîtrisée, une étude de signe approximative, une difficulté à manipuler les inégalités.</P>
        <P>Cette étape évite l'erreur classique du bachotage en avril : revoir tout, donc rien vraiment. Au lieu de ça, on construit une carte précise des lacunes à combler, par ordre de priorité.</P>

        <H2>3. Un rétroplanning réaliste, pas idéaliste</H2>
        <P>Voici un découpage que j'applique avec mes élèves perpignanais :</P>
        <UL>
          <LI><strong>Septembre à décembre</strong> — Suivi du cours en cours, consolidation des bases (dérivation, suites). Une heure de cours particulier par semaine suffit dans 80 % des cas.</LI>
          <LI><strong>Janvier à mars</strong> — Approfondissement des chapitres plus techniques : intégrales, géométrie dans l'espace, lois de probabilité. Travail en parallèle sur le grand oral.</LI>
          <LI><strong>Avril à mai</strong> — Annales en conditions réelles, une par semaine, corrigées en direct la semaine suivante. C'est là que les progrès sont les plus visibles.</LI>
          <LI><strong>Deux semaines avant l'épreuve</strong> — Plus de chapitre nouveau. On consolide, on relit les fiches, on travaille la gestion du temps et le stress.</LI>
        </UL>

        <H2>4. Les pièges classiques au lycée à Perpignan</H2>
        <P>Quelques erreurs que je vois revenir chaque année chez les terminales du 66 :</P>
        <UL>
          <LI><strong>Négliger les suites</strong> — premier chapitre de l'année, souvent traité vite. Or il pèse souvent un exercice entier au bac.</LI>
          <LI><strong>Confondre dérivée et primitive</strong> — l'inversion mentale doit être automatique en mai. Si elle hésite encore en mars, il est temps de s'y mettre.</LI>
          <LI><strong>Oublier les hypothèses</strong> — un théorème invoqué sans rappel des hypothèses perd des points en commentaire de copie.</LI>
          <LI><strong>Sauter l'introduction des exercices</strong> — une phrase d'introduction qui pose le contexte aide le correcteur et rapporte des points faciles.</LI>
          <LI><strong>Ne pas relire</strong> — le sujet fait 4 heures, et les 20 dernières minutes valent souvent autant que les premières.</LI>
        </UL>

        <H2>5. Le grand oral : ne pas le négliger</H2>
        <P>Le grand oral de spé maths se prépare beaucoup trop tard chez la majorité des élèves. Pourtant, c'est une épreuve où l'on peut faire la différence — à condition de s'y mettre dès février.</P>
        <P>Avec mes élèves, on travaille trois axes : <strong>le choix d'une question</strong> qui soit à la fois personnelle, bien circonscrite et liée au programme ; <strong>la structure de la présentation</strong> de cinq minutes (introduction qui accroche, plan en deux ou trois temps, conclusion ouverte) ; et <strong>la gestion des questions du jury</strong>, qui demande des oraux blancs réguliers.</P>

        <H2>6. Le piège du "j'attends de voir mes notes du bac blanc"</H2>
        <P>Le bac blanc tombe en général en février ou mars à Perpignan. Beaucoup de parents attendent ce résultat pour décider d'un soutien. C'est une erreur : à ce stade, il reste deux mois et demi pour des progrès qui auraient pu prendre cinq mois sereinement. Mieux vaut anticiper en novembre quand les difficultés se signalent par les premières notes en dessous de 10.</P>

        <Q>"En janvier, mon fils était à 7 de moyenne en spé maths. Avec une heure de cours particuliers par semaine et un travail régulier, il a fini l'année à 13. Le déclic n'a pas été magique : il a juste enfin compris ce qu'on lui demandait de faire." — Maman d'un élève au lycée François Arago</Q>

        <H2>Conclusion : prendre les choses en main maintenant</H2>
        <P>Un bac de maths à Perpignan se prépare comme partout ailleurs : avec méthode, régularité et un peu d'humilité face aux difficultés. La différence, quand on a un prof local, c'est qu'on connaît les exigences des professeurs des lycées du coin, les sujets qui tombent souvent, les pièges classiques.</P>
        <P>Si vous souhaitez en discuter, le plus simple reste l'appel téléphonique — la première rencontre de 30 minutes est offerte et permet de poser un diagnostic clair.</P>
      </>
    ),
    faq: [
      { q: "Quand commencer la préparation au bac de spé maths ?", a: "Idéalement en septembre, au plus tard en novembre dès les premières difficultés. Plus on attend, plus la reprise demande de séances." },
      { q: "Combien d'heures par semaine ?", a: "Une heure de cours particulier hebdomadaire suffit dans la grande majorité des cas, à condition d'être accompagnée d'un travail personnel régulier entre les séances." },
      { q: "Faut-il intensifier juste avant l'épreuve ?", a: "Non. Les progrès se font sur la durée. Les deux semaines avant l'épreuve servent à consolider, pas à apprendre de nouvelles notions." },
      { q: "Et si mon enfant prend l'option maths expertes ?", a: "Maths expertes (3h supplémentaires hebdo) demande une organisation plus serrée. Souvent une heure supplémentaire de soutien suffit pour rester à flot." },
    ],
  },

  {
    slug: "reussir-bts-comptabilite-pyrenees-orientales",
    title: "Réussir son BTS Comptabilité Gestion dans les Pyrénées-Orientales : conseils et pièges à éviter",
    description:
      "Préparer le BTS CG à Perpignan : organisation des deux années, épreuves E4-E5-E6, stages en cabinet, méthode de travail. Le guide concret par un prof local.",
    date: "2026-02-26",
    category: "Comptabilité",
    readingMinutes: 9,
    cover: "/images/portrait.jpg",
    intro:
      "Le BTS Comptabilité Gestion est l'un des diplômes les plus demandés dans les Pyrénées-Orientales — et l'un des plus exigeants. Voici comment l'aborder pour réussir dès la première session, sans s'épuiser.",
    body: (
      <>
        <P>Le BTS CG attire chaque année à Perpignan plusieurs centaines de candidats, en formation initiale (lycées publics et privés) comme en alternance (CFA, centres de formation continue). Le diplôme ouvre sur des métiers réels et bien rémunérés dans un territoire qui n'a jamais autant manqué de comptables, notamment en cabinet d'expertise comptable.</P>
        <P>Mais le BTS CG est aussi un diplôme à fort taux d'abandon. Pas parce qu'il est intrinsèquement difficile, mais parce qu'il demande une discipline de travail à laquelle peu d'étudiants sont préparés en sortant du bac.</P>

        <H2>1. Les sept processus, sans angoisse</H2>
        <P>Le programme se structure autour de sept processus : tenue et contrôle des dossiers comptables, contrôle et production de l'information financière, gestion des obligations fiscales, gestion des relations sociales, analyse et prévision de l'activité, analyse de la situation financière, fiabilisation de l'information et système d'information comptable.</P>
        <P>Sur le papier, c'est intimidant. En pratique, ces processus se recouvrent largement et se travaillent simultanément dès la première année. L'erreur à éviter : penser qu'on va "finir" le processus 1 avant d'attaquer le 2. C'est faux. On les travaille en parallèle, en boucle.</P>

        <H2>2. Les épreuves qui comptent vraiment</H2>
        <H3>E4 — Traitement et contrôle des opérations comptables, fiscales et sociales</H3>
        <P>Quatre heures, coefficient lourd. C'est l'épreuve la plus prévisible : une étude de cas portant sur des opérations courantes, des écritures d'inventaire, de la TVA, de la paie, parfois de la fiscalité. Le travail régulier sur annales paye énormément ici.</P>

        <H3>E5 — Situations de contrôle de gestion et d'analyse financière</H3>
        <P>L'épreuve la plus redoutée des candidats — souvent à tort. Coûts complets, coûts partiels, budgets, ratios financiers : autant de sujets qui demandent de la méthode plus que du talent. Avec un entraînement régulier (un cas par semaine sur les six derniers mois), elle se prépare bien.</P>

        <H3>E6 — Parcours de professionnalisation</H3>
        <P>L'épreuve orale qui valorise les stages (ou l'alternance) et les ateliers professionnels menés en formation. C'est l'épreuve que les étudiants brillants à l'écrit négligent le plus — alors qu'elle peut leur faire perdre des points faciles. Préparation à l'oral, choix des situations à présenter, structure du dossier : tout cela se travaille.</P>

        <H2>3. Stages en cabinet : choisir intelligemment</H2>
        <P>Le tissu d'expertise comptable du 66 est dense : grandes structures à Perpignan, cabinets familiaux en périphérie (Cabestany, Saint-Estève, Rivesaltes), enseignes nationales. Tous ne se valent pas en termes de formation.</P>
        <P>Mes conseils, observés sur dix ans d'accompagnement :</P>
        <UL>
          <LI><strong>Préférer un cabinet moyen à une grande structure pour le premier stage.</strong> On y touche à tout : saisie, paie, déclarations fiscales, bilan. Dans une grande structure, on est cantonné à une tâche.</LI>
          <LI><strong>Demander un tuteur dédié.</strong> Sans tuteur identifié, le stage devient vite du remplissage de fichiers.</LI>
          <LI><strong>Choisir un secteur d'activité varié</strong> (commerce, BTP, agricole, professions libérales) pour enrichir le dossier de l'épreuve E6.</LI>
        </UL>

        <H2>4. L'organisation hebdomadaire qui marche</H2>
        <P>Le BTS CG en formation initiale, c'est environ 30 heures de cours par semaine + travail personnel. La règle des "deux heures de perso pour une heure de cours" est utopique — la plupart des étudiants tiennent une heure sur deux. C'est suffisant, à condition que cette heure soit utile.</P>
        <P>Le plan qui fonctionne :</P>
        <UL>
          <LI><strong>Lundi-vendredi</strong> : 30-45 min par jour pour reprendre les cours du jour, refaire les exercices, lister les points flous.</LI>
          <LI><strong>Samedi matin</strong> : 2 à 3 heures de travail en profondeur sur un thème (souvent un cas complet, ou une annale).</LI>
          <LI><strong>Une fois par mois</strong> : un dimanche après-midi consacré à un sujet d'examen blanc en conditions réelles.</LI>
        </UL>

        <H2>5. Quand prendre des cours particuliers ?</H2>
        <P>Pas systématiquement. Beaucoup d'étudiants réussissent leur BTS CG sans soutien extérieur. Les cas où je recommande clairement de prendre un prof particulier :</P>
        <UL>
          <LI>Si la moyenne en E4 ou E5 chute sous 10 dès le premier trimestre de première année.</LI>
          <LI>Si l'étudiant vient d'un bac non-tertiaire (général, STMG sans option compta) et peine sur les bases de la première année.</LI>
          <LI>Si la deuxième année commence avec une "dette" de chapitres non maîtrisés de première année.</LI>
          <LI>Trois à quatre mois avant les épreuves, pour préparer méthodiquement l'écrit et l'oral.</LI>
        </UL>

        <H2>6. Et après le BTS ?</H2>
        <P>Les bons étudiants en BTS CG ont aujourd'hui trois grandes options : la licence professionnelle (notamment à l'IUT de Perpignan), le DCG (les UE 9 et 10 sont en partie validées par le BTS), ou l'entrée directe dans la vie active. Le marché du travail comptable est tellement tendu dans les Pyrénées-Orientales qu'un BTS CG sérieux trouve un poste en quelques semaines.</P>

        <Q>"Mon dossier de stage était brouillon, je passais à côté de mon oral. Trois séances de préparation ciblée m'ont permis de structurer mes présentations, de tomber juste sur les questions classiques et de finir major sur l'E6." — Camille, BTS CG à Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le BTS CG est un beau diplôme, exigeant mais accessible à qui travaille régulièrement. La différence se joue moins sur les capacités initiales que sur la méthode et la régularité. Si vous voulez en discuter — qu'il s'agisse d'une remise à niveau ou d'une préparation finale aux épreuves — n'hésitez pas à appeler.</P>
      </>
    ),
    faq: [
      { q: "Quel bac pour entrer en BTS CG ?", a: "Bac STMG (spécialité gestion-finance idéalement), bac pro AGOrA, bac général avec spé maths ou SES. Possible avec d'autres bacs mais avec un travail de remise à niveau plus important en première année." },
      { q: "BTS CG ou DCG ?", a: "BTS CG si vous visez une insertion rapide ou un cycle court. DCG si vous visez l'expertise comptable. Le BTS reste une excellente première marche vers le DCG (3 UE sont validées d'office)." },
      { q: "Alternance ou formation initiale ?", a: "L'alternance est idéale en termes d'employabilité mais demande une discipline forte. La formation initiale convient mieux aux étudiants qui ont besoin de temps pour construire les bases." },
      { q: "À quel niveau de moyenne s'inquiéter ?", a: "En dessous de 10 sur la durée d'un trimestre, il faut réagir. En dessous de 8, il faut envisager rapidement un soutien ciblé." },
    ],
  },

  {
    slug: "choisir-prof-particulier-perpignan",
    title: "Soutien scolaire à Perpignan : comment choisir le bon professeur particulier ?",
    description:
      "Comment choisir un prof particulier à Perpignan : critères, pièges, fausses promesses, tarifs justes. Le guide honnête pour parents d'élèves et étudiants.",
    date: "2026-02-10",
    category: "Méthodologie",
    readingMinutes: 7,
    cover: "/images/portrait-fondateur.jpg",
    intro:
      "L'offre de soutien scolaire à Perpignan est pléthorique : grandes enseignes nationales, plateformes en ligne, profs indépendants, étudiants. Comment ne pas se tromper ? Quelques critères concrets, par quelqu'un qui exerce ce métier depuis plus de dix ans.",
    body: (
      <>
        <P>"On a essayé deux profs avant vous, ça n'a jamais marché." Cette phrase, je l'entends souvent à Perpignan, généralement après quelques mois d'errance dans une grande enseigne. Avant de signer pour un soutien scolaire, il y a quelques questions simples à se poser — et quelques signaux à reconnaître.</P>

        <H2>1. Un prof particulier ou une enseigne nationale ?</H2>
        <P>Les deux modèles ont leurs forces. Les enseignes nationales offrent de la souplesse (changement de prof facile, fréquence variable) mais facturent généralement 35 à 50 € de l'heure (souvent jusqu'à 60 € quand on additionne les frais d'inscription). Le prof est interchangeable, ce qui peut être un atout au début mais devient un défaut quand la relation pédagogique se construit.</P>
        <P>Le prof indépendant, lui, facture en général entre 25 et 40 € de l'heure à Perpignan, sans frais cachés. La continuité du suivi est totale. Le contrepoint : il faut bien le choisir au départ, parce qu'on n'en change pas tous les mois.</P>

        <H2>2. Les bonnes questions à poser dès le premier appel</H2>
        <UL>
          <LI><strong>"Quel est votre parcours académique ?"</strong> — Pas pour exiger des diplômes prestigieux, mais pour s'assurer d'une vraie maîtrise du programme. Un prof de maths qui n'a fait qu'une L1 maths peine souvent en spé maths terminale.</LI>
          <LI><strong>"Depuis combien de temps donnez-vous des cours particuliers ?"</strong> — La pédagogie ne s'invente pas. Un excellent étudiant n'est pas automatiquement un bon prof.</LI>
          <LI><strong>"Comment se passe la première séance ?"</strong> — Une réponse vague ("on verra ce qu'il sait") est mauvais signe. Un prof sérieux a une méthode de diagnostic.</LI>
          <LI><strong>"Faites-vous un bilan régulier avec les parents ?"</strong> — Pour les collégiens et lycéens, c'est essentiel.</LI>
          <LI><strong>"Quels sont vos tarifs ?"</strong> — Un tarif évasif ou variable selon les niveaux est souvent louche. Un tarif unique et lisible, sans frais cachés, est un bon signe.</LI>
        </UL>

        <H2>3. Les promesses qui doivent vous alerter</H2>
        <P>Trois drapeaux rouges qu'il faut savoir reconnaître :</P>
        <UL>
          <LI><strong>"Garantie de résultats."</strong> Aucun prof sérieux ne peut garantir un résultat scolaire. Les progrès dépendent autant de l'élève, du contexte familial, de la régularité du travail.</LI>
          <LI><strong>"Méthode brevetée / exclusive."</strong> Les méthodes pédagogiques solides ne sont pas brevetées, elles sont éprouvées et largement partagées. Une méthode "exclusive" est souvent un argument marketing creux.</LI>
          <LI><strong>"Pack de 50 heures à acheter d'avance, sinon le tarif est plus cher."</strong> Le verrouillage par lot est un mauvais signe — il indique souvent une confiance limitée dans la qualité du service.</LI>
        </UL>

        <H2>4. Trois profils de prof, trois usages</H2>
        <H3>L'étudiant qui dépanne</H3>
        <P>Tarif bas (15-20 €/h), bonne complicité avec un collégien, peut suffire pour des révisions ponctuelles. Limites : pas de méthode pédagogique consolidée, disponibilité aléatoire (partiels, stages).</P>

        <H3>Le prof certifié reconverti</H3>
        <P>Ancien prof de l'Éducation nationale, souvent excellent sur la pédagogie et la connaissance des programmes officiels. Moins à l'aise sur les matières professionnelles (BTS, DCG) ou sur le supérieur.</P>

        <H3>Le prof spécialisé indépendant</H3>
        <P>Le profil que je représente. Parcours académique solide dans la discipline enseignée, plusieurs années d'expérience en particulier, connaissance fine du tissu local. Tarif moyen mais transparence totale. À privilégier quand le suivi va s'inscrire dans la durée (préparation au bac, BTS, DCG, prépa).</P>

        <H2>5. Le critère qu'on oublie souvent : la fiabilité</H2>
        <P>Un prof qui annule deux fois en six semaines est un mauvais prof, même excellent par ailleurs. La progression dépend de la régularité. Vérifiez les avis (Google notamment) sur la ponctualité et la constance — ce sont les commentaires les plus parlants.</P>

        <H2>6. Combien payer ?</H2>
        <P>À Perpignan, les fourchettes raisonnables en 2026 sont les suivantes :</P>
        <UL>
          <LI>Étudiant pour collégien : 15 à 22 €/h</LI>
          <LI>Prof indépendant expérimenté : 25 à 35 €/h</LI>
          <LI>Grande enseigne avec frais d'inscription : 35 à 55 €/h tout compris</LI>
          <LI>Prof spécialisé supérieur (DCG, prépa) : 30 à 50 €/h</LI>
        </UL>
        <P>Au-dessus de 50 €/h, à part pour des préparations très spécifiques (oraux d'écoles), c'est rarement justifié.</P>

        <H2>Conclusion : prendre 30 minutes pour décider</H2>
        <P>Un bon prof particulier accepte toujours un premier rendez-vous gratuit ou symbolique. Profitez-en pour observer : pose-t-il les bonnes questions ? Écoute-t-il vraiment ? Propose-t-il une démarche cohérente ? La réponse à ces trois questions vaut tous les diplômes affichés sur la page d'accueil.</P>
        <P>De mon côté, la première rencontre de 30 minutes est offerte. Si on doit travailler ensemble, autant que ce soit en confiance. Sinon, je vous oriente vers une autre solution sans regret.</P>
      </>
    ),
    faq: [
      { q: "Faut-il préférer un prof certifié de l'EN à un indépendant ?", a: "Pas systématiquement. Le statut compte moins que l'expérience pédagogique et la maîtrise du programme spécifique (notamment pour le supérieur)." },
      { q: "Combien de temps pour évaluer si un prof convient ?", a: "Quatre à six séances. Au-delà, si les progrès sont nuls, mieux vaut envisager un changement." },
      { q: "Et les plateformes en ligne ?", a: "Pratiques pour de l'aide ponctuelle ou pour des matières non trouvées localement. Moins efficaces pour un suivi long, où la relation humaine compte beaucoup." },
      { q: "Cours à domicile ou en visio ?", a: "Le présentiel reste préférable pour le collège-lycée (concentration, présence). La visio convient bien au supérieur et aux adultes." },
    ],
  },

  {
    slug: "prepa-hec-scientifique-temoignage",
    title: "Prépa HEC option scientifique : ce que j'aurais aimé savoir (témoignage)",
    description:
      "Témoignage d'un ancien élève de prépa HEC scientifique : organisation, gestion du stress, oraux, erreurs à éviter. Pour préparationnaires et candidats.",
    date: "2026-01-22",
    category: "Prépa",
    readingMinutes: 9,
    cover: "/images/hero-photo.jpg",
    intro:
      "Deux ans de prépa HEC voie scientifique. Une expérience formatrice, parfois brutale, qui forge plus qu'elle n'enseigne. Voici, avec le recul de dix ans d'enseignement, ce que j'aurais aimé qu'on me dise à 18 ans.",
    body: (
      <>
        <P>Je suis entré en prépa HEC voie scientifique en 2008, au lycée Emmanuel d'Alzon à Nîmes. Deux ans plus tard, j'intégrais une école de commerce avec une bonne place au concours. Ce texte n'est pas une apologie de la prépa — c'est un retour d'expérience honnête, à destination des candidats du Roussillon et de leurs parents qui hésitent encore.</P>

        <H2>1. La prépa, ce n'est pas la quantité de travail</H2>
        <P>C'est ce qu'on croit avant d'entrer : "il faut bosser 70 heures par semaine". Faux. Ce qui distingue les bons préparationnaires, ce n'est pas le volume horaire — beaucoup de mauvais bossent plus que beaucoup de bons. C'est la <strong>qualité du travail</strong> : ciblé, structuré, espacé dans le temps.</P>
        <P>Mes meilleurs camarades de promo travaillaient peut-être 50 heures par semaine. Mais ils savaient exactement pourquoi ils ouvraient chaque cahier — pour combler quelle lacune, préparer quel devoir, anticiper quel chapitre.</P>

        <H2>2. Les trois pièges classiques de la première année</H2>
        <H3>Vouloir tout faire</H3>
        <P>En prépa, il y a toujours plus à faire qu'on n'en a le temps. Vouloir tout couvrir mène à l'épuisement et au sentiment d'échec permanent. La compétence-clé est de hiérarchiser : qu'est-ce qui rapporte le plus de points si je le maîtrise bien, plutôt que mal-tout ?</P>

        <H3>Comparer en permanence</H3>
        <P>"Untel a fini le sujet en 2h, moi en 4h." Cette comparaison constante mine le moral et n'apporte rien. Chacun progresse à son rythme. La seule comparaison utile, c'est avec soi-même — il y a six mois.</P>

        <H3>Négliger le sommeil</H3>
        <P>Aucune notion de maths ne se grave en mémoire si on dort 5 heures par nuit. Les nuits courtes répétées entraînent une perte d'efficacité énorme — mesurée, étudiée. Les préparationnaires qui finissent bien classés sont presque tous ceux qui dorment 7 à 8 heures par nuit.</P>

        <H2>3. Les maths en prépa scientifique HEC</H2>
        <P>C'est le gros morceau du programme et l'épreuve la plus discriminante au concours. Trois grands axes :</P>
        <UL>
          <LI><strong>Analyse</strong> : suites et séries, limites, fonctions, intégration, équations différentielles.</LI>
          <LI><strong>Algèbre linéaire</strong> : espaces vectoriels, applications linéaires, matrices, diagonalisation.</LI>
          <LI><strong>Probabilités</strong> : espaces probabilisés, variables aléatoires, loi des grands nombres, théorème central limite.</LI>
        </UL>
        <P>L'erreur que j'ai faite en première année : sous-estimer les probabilités, parce que je trouvais ça "plus facile". Au concours, c'est souvent le tiers du sujet, et c'est là que les écarts se creusent.</P>

        <H2>4. Les sciences humaines : ne pas les sacrifier</H2>
        <P>En voie scientifique, on est tenté de tout miser sur les maths. Erreur. L'ESH (économie, sociologie, histoire) compte autant qu'une matière scientifique en coefficient au concours. La culture générale aussi. Sacrifier ces matières en première année revient à se mettre dans l'impossibilité de remonter en deuxième année.</P>

        <H2>5. Les oraux : ne pas les découvrir en juin</H2>
        <P>Tous les préparationnaires préparent les écrits dès la rentrée. Très peu préparent les oraux avant les résultats d'admissibilité — qui tombent en juin. Or les oraux pèsent souvent autant que les écrits dans le classement final.</P>
        <P>Mon conseil aux préparationnaires que j'accompagne aujourd'hui : faire une simulation d'oral de maths par mois dès février. Une seule, mais en conditions réelles. Cinq minutes de préparation, dix minutes de présentation au tableau. Ça change tout en juin.</P>

        <H2>6. Le moral en prépa</H2>
        <P>La prépa peut être dure psychologiquement. Les notes basses, l'impression de stagner, la pression des parents et des professeurs : tout cela peut peser. Quelques principes qui m'ont aidé :</P>
        <UL>
          <LI><strong>Garder un sport régulier.</strong> Une heure trois fois par semaine, ce n'est pas du temps perdu — c'est du temps gagné en concentration.</LI>
          <LI><strong>Préserver des moments off.</strong> Un dimanche midi en famille, une soirée avec des amis non-prépa. Indispensable pour ne pas devenir monomaniaque.</LI>
          <LI><strong>Parler quand ça va mal.</strong> À un prof, à un parent, à un ancien élève. La prépa ne se fait pas en silo.</LI>
        </UL>

        <Q>"On me disait que la prépa était une machine à broyer. Avec un peu de méthode et beaucoup de sommeil, c'est juste deux années intenses mais structurantes. La meilleure chose qui me soit arrivée." — Témoignage d'une ancienne élève accompagnée à Perpignan, intégrée à EM Lyon</Q>

        <H2>7. Et si je n'ai pas la grande école visée ?</H2>
        <P>Une chose à savoir : même classé "moyen" en prépa, on sort avec une école de commerce reconnue. La hiérarchie des écoles compte moins qu'on ne le pense pour la suite professionnelle — bien moins, en tout cas, que l'expertise qu'on développe ensuite. Une prépa "ratée" reste une expérience qui forge.</P>

        <H2>Conclusion</H2>
        <P>La prépa HEC scientifique est une expérience exigeante mais formatrice. Avec une bonne méthode et un suivi régulier, c'est largement abordable pour qui s'engage vraiment. Si vous êtes en prépa à Perpignan ou en région, ou si vous préparez l'entrée en prépa pour la rentrée prochaine, parlons-en — j'ai fait le chemin et je sais où sont les pièges.</P>
      </>
    ),
    faq: [
      { q: "Combien d'heures par semaine pour suivre en prépa HEC scientifique ?", a: "Compter 50 à 60 heures de travail total (cours + travail personnel). Au-delà de 70h soutenu, le rendement s'effondre." },
      { q: "Faut-il prendre un prof particulier en prépa ?", a: "Pas systématiquement, mais une heure par semaine en maths peut faire la différence si on accumule des lacunes en première année." },
      { q: "Quelle école viser ?", a: "Le classement compte moins que la spécialisation visée et la qualité du parcours. Une ESC bien classée vaut mieux qu'une top école suivie en mode survie." },
      { q: "Que faire si je suis perdu en deuxième année ?", a: "Ne pas attendre. Parler aux profs, à un ancien élève, à un soutien extérieur. La spirale du découragement se brise vite si elle est prise tôt." },
    ],
  },

  {
    slug: "controle-de-gestion-but-gea-perpignan",
    title: "Comprendre le contrôle de gestion : guide pour étudiants de BUT GEA à Perpignan",
    description:
      "Le contrôle de gestion en BUT GEA expliqué simplement : coûts, budgets, écarts. Méthodes, exemples chiffrés, pièges classiques par un prof à Perpignan.",
    date: "2026-01-05",
    category: "Comptabilité",
    readingMinutes: 8,
    cover: "/images/portrait.jpg",
    intro:
      "Le contrôle de gestion est l'une des matières-clés du BUT GEA. Souvent perçue comme aride, elle devient lumineuse dès qu'on comprend la question simple qui structure toute la discipline.",
    body: (
      <>
        <P>L'IUT de Perpignan forme chaque année une bonne centaine d'étudiants en BUT GEA — Gestion des Entreprises et des Administrations. Parmi les matières qui font peur, le contrôle de gestion arrive en tête. À tort.</P>
        <P>Le contrôle de gestion répond à une question simple : "<em>Combien ça nous coûte vraiment ?</em>" Toute la discipline découle de cette interrogation. Une fois qu'on l'a comprise, on n'apprend plus une suite de formules — on construit une réponse à une vraie question d'entreprise.</P>

        <H2>1. Pourquoi calculer un coût ?</H2>
        <P>Pour trois raisons, et trois seulement :</P>
        <UL>
          <LI><strong>Pour fixer un prix de vente</strong> qui garantisse une marge.</LI>
          <LI><strong>Pour décider</strong> de produire, sous-traiter, abandonner, lancer.</LI>
          <LI><strong>Pour évaluer la performance</strong> d'une équipe, d'un atelier, d'un produit.</LI>
        </UL>
        <P>Chaque méthode de calcul de coût répond à un type de décision. Avant de poser une formule, demandez-vous toujours : "<em>Quelle décision veut-on éclairer ?</em>"</P>

        <H2>2. Coût complet : la méthode de base</H2>
        <P>Le coût complet ajoute toutes les charges (directes et indirectes) consommées par un produit. C'est la méthode historique, celle des manuels du XXe siècle.</P>
        <P>Le piège classique en BUT GEA : se perdre dans les centres d'analyse et les unités d'œuvre. Un truc simple : pour chaque centre, demandez-vous quelle activité génère vraiment des coûts dans ce centre. C'est cela, votre unité d'œuvre. L'heure de main-d'œuvre dans un atelier de production, le nombre de commandes dans un service approvisionnement, le nombre de factures dans la comptabilité.</P>

        <H3>Exemple chiffré rapide</H3>
        <P>Une entreprise produit 1 000 bouteilles de vin de Rivesaltes. Charges directes : 8 000 € (raisin, bouteilles, étiquettes). Centre "embouteillage" : 3 000 € de charges, unité d'œuvre = 1 000 bouteilles. Coût complet unitaire = (8 000 + 3 000) / 1 000 = 11 €. Si la bouteille se vend 18 €, marge unitaire de 7 €.</P>

        <H2>3. Coût variable et seuil de rentabilité</H2>
        <P>Le coût complet a un défaut majeur : il intègre les charges fixes. Pour une décision à court terme (accepter une commande spéciale, par exemple), ces charges fixes sont déjà engagées — elles ne devraient pas peser dans la décision.</P>
        <P>D'où la méthode des coûts variables : on ne retient que les charges qui varient avec le volume produit. La différence entre prix de vente et coût variable s'appelle la <strong>marge sur coût variable</strong>. Tant qu'elle est positive, produire une unité supplémentaire améliore le résultat.</P>
        <P>Le seuil de rentabilité (point mort) est le chiffre d'affaires à partir duquel l'entreprise couvre toutes ses charges fixes. Formule à retenir : <em>SR = Charges fixes / Taux de marge sur coût variable</em>.</P>

        <H2>4. Méthode ABC (Activity-Based Costing)</H2>
        <P>Méthode plus récente (années 1990), qui résout un défaut du coût complet : la mauvaise affectation des charges indirectes. Au lieu d'utiliser une seule unité d'œuvre par centre, ABC identifie les <strong>activités</strong> qui consomment vraiment les ressources, et facture chaque produit selon les activités qu'il déclenche.</P>
        <P>Plus juste, mais aussi plus lourd à mettre en œuvre. À connaître absolument pour l'examen, mais à manier avec discernement : ce n'est pas toujours la "bonne" méthode.</P>

        <H2>5. Budgets et écarts</H2>
        <P>Deuxième grand pilier du programme : la gestion budgétaire. On élabore un budget (des ventes, de production, des approvisionnements, de trésorerie), on confronte au réel, on analyse les écarts.</P>
        <P>L'analyse d'écart est le moment où tous les étudiants paniquent. Le secret : décomposer méthodiquement.</P>
        <UL>
          <LI><strong>Écart sur chiffre d'affaires</strong> : se décompose en écart de volume et écart de prix.</LI>
          <LI><strong>Écart sur matières</strong> : écart de quantité et écart de coût.</LI>
          <LI><strong>Écart sur main-d'œuvre</strong> : écart de temps et écart de taux.</LI>
        </UL>
        <P>Cinq minutes d'effort sur le schéma, et le mécanisme devient évident.</P>

        <H2>6. Tableaux de bord</H2>
        <P>Dernière brique : la mise en forme de l'information pour décider. Un bon tableau de bord tient sur une page, montre les indicateurs critiques, fait apparaître les écarts par rapport à un objectif.</P>
        <P>Les indicateurs à connaître : indicateurs financiers (CA, marge, BFR), de performance opérationnelle (productivité, taux de rebut, délai de livraison), de satisfaction client (NPS, taux de retour), de RH (turnover, absentéisme).</P>

        <H2>7. Préparer l'examen de contrôle de gestion en BUT GEA</H2>
        <P>Trois conseils issus de dix ans de suivi d'étudiants de l'IUT de Perpignan :</P>
        <UL>
          <LI><strong>Faire au moins un cas complet par semaine.</strong> Le CG ne se révise pas en relisant le cours, il se travaille en faisant des exercices chronométrés.</LI>
          <LI><strong>Ne pas négliger les justifications.</strong> Un bon résultat sans commentaire perd des points. Une phrase d'interprétation rapporte presque autant qu'un calcul.</LI>
          <LI><strong>Maîtriser le vocabulaire.</strong> Confondre marge sur coût variable et taux de marge, ou écart de prix et écart de volume, est éliminatoire.</LI>
        </UL>

        <Q>"Avec trois mois de cours particuliers en CG, j'ai compris ce que sept mois de cours en amphi n'avaient pas réussi à m'expliquer. C'est devenu ma matière préférée." — Étudiante BUT GEA, IUT Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le contrôle de gestion en BUT GEA est une matière exigeante mais d'une logique limpide. Avec un peu de méthode, beaucoup d'exercices et la bonne posture mentale ("pourquoi je calcule ce coût ?"), il devient même agréable. Si vous êtes en difficulté, appelez : je propose des séances ciblées qui débloquent souvent en quelques heures ce qui semblait insurmontable.</P>
      </>
    ),
    faq: [
      { q: "Quel manuel pour réviser le CG en BUT GEA ?", a: "Les manuels Dunod et Foucher restent les références. À compléter par les annales et les sujets donnés en TD à l'IUT." },
      { q: "Combien d'heures pour rattraper un retard ?", a: "Avec 8 à 12 séances ciblées, on peut combler un trimestre de retard avant les partiels." },
      { q: "ABC est-il toujours au programme ?", a: "Oui, c'est une méthode incontournable en BUT GEA et en DCG. À maîtriser même si on ne l'utilise jamais en pratique." },
      { q: "Différence avec la comptabilité analytique ?", a: "C'est la même chose — la 'comptabilité analytique' est l'ancien nom du contrôle de gestion. Les programmes ont évolué mais les outils restent largement les mêmes." },
    ],
  },

  {
    slug: "erreurs-maths-3eme-college",
    title: "Mathématiques au collège : 5 erreurs classiques en 3ème et comment les corriger",
    description:
      "Cinq erreurs récurrentes en maths en 3ème (calcul littéral, équations, fonctions, théorèmes) et comment y remédier avant le brevet. Par un prof à Perpignan.",
    date: "2025-12-14",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/hero-photo.jpg",
    intro:
      "La 3ème est l'année où se cristallisent les difficultés mathématiques accumulées depuis la 5ème. Voici les cinq erreurs que je vois revenir chez la grande majorité des élèves perpignanais — et comment les corriger en quelques semaines.",
    body: (
      <>
        <P>Dans les collèges de Perpignan et alentours (Jean Moulin, Pons, La Garrigole, Joseph Sébastien Pons à Toulouges), la 3ème est l'année de tous les diagnostics. C'est là qu'on s'aperçoit que certaines bases n'ont jamais été solides. La bonne nouvelle : les erreurs typiques sont récurrentes, identifiables, corrigibles.</P>

        <H2>1. Confondre "multiplier par x" et "ajouter x"</H2>
        <P>Premier piège du calcul littéral : <code>3a + 2a = 5a</code> (correct), mais <code>3a × 2a = 6a²</code> (souvent oublié, donnant le faux <code>5a²</code> ou pire <code>6a</code>).</P>
        <P>La cause : l'élève n'a jamais vraiment intériorisé la différence entre une addition de termes semblables (qui regroupe les coefficients) et une multiplication (qui multiplie les coefficients ET ajoute les exposants).</P>
        <P><strong>Remède :</strong> revenir aux fractions et aux puissances en 5ème-4ème. Trois ou quatre séances ciblées suffisent généralement à débloquer durablement.</P>

        <H2>2. Bâcler la résolution d'une équation</H2>
        <P>Beaucoup d'élèves résolvent <code>2x + 3 = 9</code> mentalement (x = 3) et perdent l'habitude de poser les étapes. Quand arrive <code>5(2x − 1) = 3x + 7</code>, l'élève panique parce qu'il n'a plus de méthode pour avancer.</P>
        <P><strong>Remède :</strong> imposer pendant 3 semaines la rédaction stricte de chaque étape, même sur les équations triviales. Les automatismes reviennent en 4 à 5 séances.</P>

        <H2>3. Mélanger Thalès et Pythagore</H2>
        <P>Le théorème de Pythagore concerne les triangles rectangles. Le théorème de Thalès concerne les configurations de droites parallèles. Or, dès qu'un triangle apparaît dans un énoncé, l'élève en panique sort la mauvaise formule par réflexe.</P>
        <P><strong>Remède :</strong> deux ou trois séances dédiées à la <em>reconnaissance des configurations</em>, avant même de réviser les formules. "Quand est-ce que j'utilise Thalès ? Quand est-ce que j'utilise Pythagore ?" Une fois cette question éclaircie, les exercices deviennent simples.</P>

        <H2>4. Lire un graphique sans le comprendre</H2>
        <P>Les exercices "lecture graphique de fonction" sont parmi les plus accessibles… et pourtant ratés par la moitié des élèves au brevet. Pourquoi ? Parce qu'on enseigne à lire des images, sans expliciter ce que représentent les axes, les unités, le sens d'une courbe.</P>
        <P><strong>Remède :</strong> revenir aux bases — toujours commencer par identifier ce qu'il y a en abscisse, ce qu'il y a en ordonnée, l'unité, l'échelle. Vingt minutes par semaine pendant un mois suffisent.</P>

        <H2>5. Sauter les questions de calcul mental</H2>
        <P>Le brevet contient toujours un exercice de calcul mental ou un QCM rapide. Beaucoup d'élèves le négligent à la révision, parce que "ça compte peu". Or c'est souvent là qu'on grappille les points qui font la différence entre une mention et pas de mention.</P>
        <P><strong>Remède :</strong> 10 minutes de calcul mental par jour, pendant les 8 semaines précédant le brevet. Outil : les sites d'entraînement type Calcul@TICE ou Mathenpoche, gratuits, parfaits pour cet exercice.</P>

        <H2>Et le brevet, dans tout ça ?</H2>
        <P>Le brevet de maths se prépare en réalité dès la 5ème. Mais il se rattrape encore très bien en 3ème, à condition de cibler intelligemment ces erreurs classiques plutôt que de "tout reprendre depuis le début". Un soutien de 6 à 8 séances bien menées entre janvier et mars suffit, dans la plupart des cas, à passer d'une moyenne de 9 à une moyenne de 13.</P>

        <Q>"Ma fille était à 8 de moyenne en arrivant en 3ème. Six séances suffisent à reconnecter les bases : elle est sortie du brevet avec 15. Surtout, elle aborde la seconde avec confiance." — Mère d'une élève au collège Jean Moulin, Perpignan</Q>

        <H2>Quand prendre un prof particulier en 3ème ?</H2>
        <P>Dès le premier trimestre si la moyenne tombe sous 10. Plus tôt si l'élève exprime un sentiment d'incompréhension persistant. Le coût d'une intervention courte en 3ème est sans commune mesure avec celui d'un rattrapage en seconde, où les bases du collège sont supposées acquises et où les programmes n'ont plus le temps de les reprendre.</P>
        <P>Si vous vous reconnaissez dans ces situations, n'hésitez pas à appeler — le diagnostic initial est gratuit, et permet souvent en 30 minutes de poser un plan clair pour le reste de l'année.</P>
      </>
    ),
    faq: [
      { q: "À partir de quand s'inquiéter en 3ème ?", a: "Si la moyenne du premier trimestre est sous 10, ou si l'élève exprime régulièrement une incompréhension du cours." },
      { q: "Combien de séances pour préparer le brevet ?", a: "Entre 6 et 12 selon le niveau de départ, étalées sur 3 à 5 mois." },
      { q: "Le brevet de maths est-il vraiment important ?", a: "Pas pour l'orientation, mais comme indicateur du niveau réel avant la seconde. Un brevet raté annonce souvent des difficultés en spé maths." },
      { q: "Comment progresser sans cours particulier ?", a: "Calcul mental quotidien, exercices du manuel refaits, et révision systématique des erreurs des devoirs. C'est efficace mais demande beaucoup d'autonomie." },
    ],
  },

  {
    slug: "reconversion-comptabilite-perpignan",
    title: "Reconversion professionnelle à Perpignan : se former à la comptabilité à l'âge adulte",
    description:
      "Se reconvertir en comptabilité à Perpignan : diplômes (DCG, BTS CG, TP comptable), financements (CPF, France Travail), durée, conseils par un prof local.",
    date: "2025-11-20",
    category: "Reconversion",
    readingMinutes: 9,
    cover: "/images/portrait-fondateur.jpg",
    intro:
      "Les métiers de la comptabilité manquent cruellement de bras dans les Pyrénées-Orientales — les cabinets recrutent, les entreprises peinent à pourvoir leurs postes. Une opportunité réelle pour les adultes en reconversion. Voici comment s'y prendre.",
    body: (
      <>
        <P>Sur les dix dernières années, j'ai accompagné une bonne quarantaine d'adultes en reconversion vers les métiers comptables à Perpignan. Anciens commerciaux, anciens restaurateurs, anciens chefs de chantier, parents revenant après un congé long. Profils très différents, parcours souvent réussis — à condition d'avoir un plan clair dès le départ.</P>

        <H2>1. Pourquoi la compta est une bonne idée de reconversion en 2026</H2>
        <UL>
          <LI><strong>Marché tendu, partout.</strong> Les cabinets d'expertise comptable de Perpignan, Cabestany, Saint-Estève, Rivesaltes recrutent en permanence — y compris des profils peu expérimentés s'ils sont motivés.</LI>
          <LI><strong>Salaires corrects dès l'entrée.</strong> Un collaborateur comptable junior démarre autour de 24-28 k€ bruts annuels dans le 66, avec progression rapide.</LI>
          <LI><strong>Statut salarié possible.</strong> Pas obligation d'être indépendant : 80 % des postes sont en CDI en cabinet ou en entreprise.</LI>
          <LI><strong>Métier intellectuellement gratifiant.</strong> Loin de l'image poussiéreuse, le métier mélange technique, conseil, relation client.</LI>
        </UL>

        <H2>2. Quel diplôme viser ?</H2>
        <H3>Titre professionnel "Comptable assistant" (niveau 4, équivalent bac)</H3>
        <P>Formation courte (6 à 9 mois), accessible sans prérequis. Permet d'occuper des postes de saisie, aide-comptable, ou comptable auxiliaire. Premier pied dans le secteur, mais plafond rapide.</P>

        <H3>BTS Comptabilité Gestion (niveau 5, équivalent bac+2)</H3>
        <P>Deux ans en formation initiale, accessible en formation continue. Diplôme reconnu, permet d'occuper des postes de collaborateur comptable. Bon choix pour qui vise un emploi rapide.</P>

        <H3>DCG — Diplôme de Comptabilité et de Gestion (bac+3)</H3>
        <P>13 UE à valider, à son rythme. Conçu pour la formation continue : les UE se passent indépendamment, on les valide une à une. Diplôme grade Licence. Très valorisé en cabinet d'expertise comptable.</P>

        <H3>BUT GEA</H3>
        <P>Trois ans, en formation initiale uniquement. À privilégier pour les jeunes adultes (moins de 30 ans) qui ont le temps et veulent une formation complète intégrant gestion, RH, marketing en plus de la compta.</P>

        <H2>3. Comment financer sa reconversion ?</H2>
        <H3>Le Compte Personnel de Formation (CPF)</H3>
        <P>Crédité tous les ans en fonction de votre activité passée. Pour une reconversion en compta, on parle généralement de 3 000 à 5 000 € disponibles — qui couvrent une partie significative d'un titre pro ou de plusieurs UE de DCG.</P>

        <H3>Project de Transition Professionnelle (PTP)</H3>
        <P>Successeur du CIF. Permet de financer une reconversion longue tout en conservant son salaire pendant la formation. Dossier à monter avec son employeur et Transition Pro Occitanie.</P>

        <H3>France Travail (ex-Pôle Emploi)</H3>
        <P>Pour les demandeurs d'emploi : AIF (Aide Individuelle à la Formation), POEI (Préparation Opérationnelle à l'Emploi Individuelle, quand un employeur s'engage à recruter à l'issue). Très efficace dans le secteur comptable du fait des tensions de recrutement.</P>

        <H3>Auto-financement</H3>
        <P>Une UE de DCG en candidat libre coûte environ 100 € (frais d'inscription seulement). Avec un soutien particulier ciblé, on peut préparer plusieurs UE par an pour un coût total très raisonnable.</P>

        <H2>4. Le parcours type qui fonctionne</H2>
        <P>Voici un schéma que je vois souvent réussir, à Perpignan, chez les adultes motivés :</P>
        <UL>
          <LI><strong>Mois 1-2</strong> : auto-évaluation (suis-je vraiment fait pour ça ?), prise de contact avec quelques cabinets pour valider l'attractivité du profil, choix d'un diplôme cible.</LI>
          <LI><strong>Mois 3-9</strong> : formation au titre pro ou aux premières UE du DCG (généralement UE 9 Compta intro et UE 1 Fondamentaux du droit).</LI>
          <LI><strong>Mois 9-12</strong> : premier stage en cabinet ou en entreprise — souvent débouche sur une proposition de poste.</LI>
          <LI><strong>Ensuite</strong> : poste en cabinet, validation des UE restantes du DCG en parallèle (généralement 2 par an).</LI>
        </UL>

        <H2>5. Les erreurs à éviter</H2>
        <UL>
          <LI><strong>Vouloir tout valider d'un coup.</strong> Un DCG sur 18 mois en candidat libre, c'est rarement réaliste pour un adulte qui travaille. 3 ans, c'est plus raisonnable.</LI>
          <LI><strong>Choisir une formation à 100 % distance sans rythme.</strong> Le taux d'échec est élevé. Mieux vaut un rythme imposé (présentiel ou e-learning avec dates fixes).</LI>
          <LI><strong>Sous-estimer le temps de travail personnel.</strong> Un adulte en reconversion compta a besoin de 8 à 12 heures par semaine de travail personnel — en plus des heures de cours.</LI>
          <LI><strong>Ne pas chercher de stage tôt.</strong> Le terrain valide ou invalide le choix de reconversion. Un stage de 2 semaines en cabinet, dès le 4e mois, vaut tous les conseils.</LI>
        </UL>

        <H2>6. Mon rôle dans un projet de reconversion</H2>
        <P>Quand un adulte me sollicite pour une reconversion compta, je propose en général :</P>
        <UL>
          <LI>Une séance initiale de 30 minutes (gratuite) pour valider la cohérence du projet.</LI>
          <LI>Un plan de travail sur 6 à 12 mois selon le diplôme visé.</LI>
          <LI>2 heures par semaine de cours particulier en moyenne, avec exercices et corrections entre les séances.</LI>
          <LI>Une présentation aux acteurs du tissu local (anciens élèves passés en cabinet, contacts dans les écoles, etc.) quand c'est utile.</LI>
        </UL>

        <Q>"À 47 ans, après vingt ans dans la restauration, je n'avais aucune base en compta. Aujourd'hui je suis collaborateur dans un cabinet de Cabestany, je passe mes dernières UE de DCG, et je ne reviendrais en arrière pour rien au monde." — Jérôme, accompagné depuis Perpignan</Q>

        <H2>Conclusion</H2>
        <P>La reconversion vers les métiers comptables à Perpignan est l'une des plus solides du moment. Le marché est porteur, les formations accessibles, les financements disponibles. Si l'idée vous tente, n'hésitez pas à appeler — 30 minutes pour faire un point honnête sur la faisabilité, sans engagement.</P>
      </>
    ),
    faq: [
      { q: "Quel âge maximum pour une reconversion en compta ?", a: "Aucune limite. J'ai accompagné des reconversions réussies entre 25 et 55 ans. Au-delà, le marché reste accessible mais la formation longue (DCG) devient plus difficile à justifier économiquement." },
      { q: "Faut-il le bac ?", a: "Pour le DCG, oui. Pour le titre pro comptable assistant, non. Et il existe des passerelles (VAE, dispenses)." },
      { q: "Combien de temps en moyenne pour décrocher un premier poste ?", a: "Avec un titre pro ou un BTS, 6 à 9 mois à partir du début de la formation. Avec un DCG en cours, dès qu'on a validé 3-4 UE." },
      { q: "Quels salaires espérer ?", a: "Junior en cabinet à Perpignan : 23-28 k€ bruts. Collaborateur confirmé après 3-5 ans : 30-38 k€. Chef de mission : 40-50 k€." },
    ],
  },

  {
    slug: "analyse-financiere-ratios-cles",
    title: "Analyse financière d'entreprise : les ratios clés à maîtriser (cours pour étudiants ESC)",
    description:
      "Les ratios financiers indispensables en analyse d'entreprise : structure, liquidité, rentabilité, gestion. Définitions, formules, exemples et seuils d'alerte.",
    date: "2025-11-02",
    category: "Finance",
    readingMinutes: 8,
    cover: "/images/hero-photo.jpg",
    intro:
      "Lire un bilan en cinq minutes, formuler un diagnostic en quinze. Ce n'est pas un don, c'est une compétence qu'on construit avec une poignée de ratios bien maîtrisés. Voici lesquels et comment les interpréter.",
    body: (
      <>
        <P>L'analyse financière intimide. Pour cinq cents lignes de bilan et de compte de résultat, il faudrait apparemment connaître par cœur trente ratios différents. Faux. Dix ratios bien choisis suffisent à formuler un diagnostic solide pour la quasi-totalité des entreprises. Cet article les passe en revue, avec leurs limites et leurs seuils d'alerte.</P>

        <H2>1. Les ratios de structure</H2>
        <H3>Autonomie financière</H3>
        <P><strong>Formule :</strong> Capitaux propres / Capital engagé.</P>
        <P>Mesure la part du financement assurée par les actionnaires. Un ratio supérieur à 50 % indique une bonne indépendance. Sous 30 %, l'entreprise dépend lourdement de ses créanciers — alerte.</P>

        <H3>Endettement net / EBITDA</H3>
        <P><strong>Formule :</strong> (Dettes financières − Trésorerie) / EBITDA.</P>
        <P>Combien d'années faudrait-il pour rembourser la dette avec le résultat opérationnel courant ? Sous 2, l'entreprise est très saine. Entre 2 et 4, sain. Au-dessus de 5, prudence. Au-dessus de 7, alerte rouge (covenant bancaire typique).</P>

        <H2>2. Les ratios de liquidité</H2>
        <H3>Liquidité générale</H3>
        <P><strong>Formule :</strong> Actif circulant / Dettes à court terme.</P>
        <P>Supérieur à 1, l'entreprise peut couvrir ses dettes à court terme avec ses actifs circulants. Sous 1, attention au risque de défaut de paiement à court terme.</P>

        <H3>Liquidité réduite (acid test)</H3>
        <P><strong>Formule :</strong> (Créances + Trésorerie) / Dettes à court terme.</P>
        <P>Exclut les stocks (parfois difficiles à liquider). Plus exigeant que la liquidité générale. Un acid test supérieur à 0,8 est rassurant.</P>

        <H2>3. Les ratios de rentabilité</H2>
        <H3>Marge brute</H3>
        <P><strong>Formule :</strong> Marge brute / Chiffre d'affaires.</P>
        <P>Indicateur sectoriel. Une marge brute de 70 % en SaaS est normale ; en grande distribution alimentaire, on parle de 20 % maximum.</P>

        <H3>EBITDA / CA (taux de marge opérationnelle)</H3>
        <P>Indicateur central de la performance opérationnelle, neutralisé des effets de financement et d'amortissement. Comparer à la moyenne sectorielle, pas dans l'absolu.</P>

        <H3>Rentabilité économique (ROCE / ROACE)</H3>
        <P><strong>Formule :</strong> Résultat d'exploitation après IS / Capitaux engagés.</P>
        <P>Combien rapporte chaque euro investi dans l'outil productif ? Doit être supérieur au CMPC (coût moyen pondéré du capital) sinon l'entreprise détruit de la valeur.</P>

        <H3>Rentabilité financière (ROE)</H3>
        <P><strong>Formule :</strong> Résultat net / Capitaux propres.</P>
        <P>Ce qui revient aux actionnaires. L'effet de levier de l'endettement peut artificiellement le booster — d'où l'intérêt de toujours regarder ROE et ROCE ensemble.</P>

        <H2>4. Les ratios de gestion (rotation)</H2>
        <H3>Délai de rotation des stocks</H3>
        <P><strong>Formule :</strong> (Stock moyen / Achats) × 365 (en jours).</P>
        <P>Combien de jours en moyenne un produit reste-t-il en stock ? Comparer dans le secteur. Une dérive (allongement) est souvent un signal faible avant un problème de demande.</P>

        <H3>Délai client (DSO — Days Sales Outstanding)</H3>
        <P><strong>Formule :</strong> (Créances clients / CA TTC) × 365.</P>
        <P>Combien de jours en moyenne entre la facturation et l'encaissement ? Une dégradation est souvent annonciatrice de tensions de trésorerie ou de problèmes commerciaux (clients qui retardent le paiement comme négociation).</P>

        <H3>Délai fournisseur (DPO)</H3>
        <P><strong>Formule :</strong> (Dettes fournisseurs / Achats TTC) × 365.</P>
        <P>Combien de jours en moyenne entre la réception et le paiement ? Un allongement n'est pas toujours mauvais signe (négociation), mais peut aussi indiquer des tensions de trésorerie graves.</P>

        <H2>5. Le BFR : indicateur synthétique</H2>
        <P>Le Besoin en Fonds de Roulement (BFR) résume les trois ratios précédents : c'est le décalage entre les sorties et les entrées de trésorerie liées à l'activité courante.</P>
        <P><strong>BFR = Stocks + Créances clients − Dettes fournisseurs.</strong></P>
        <P>Un BFR qui dérive plus vite que le CA est presque toujours le signe d'un problème : ralentissement commercial, problème qualité, mauvaise gestion clients ou stocks.</P>

        <H2>6. Comment construire un diagnostic en 15 minutes</H2>
        <P>La méthode que j'enseigne aux étudiants ESC :</P>
        <UL>
          <LI><strong>Étape 1 (3 min)</strong> : lecture du compte de résultat. Le CA progresse-t-il ? Les marges aussi ? Le résultat net est-il positif ?</LI>
          <LI><strong>Étape 2 (3 min)</strong> : structure du bilan. Endettement raisonnable ? Trésorerie suffisante ?</LI>
          <LI><strong>Étape 3 (4 min)</strong> : calcul des 5-6 ratios essentiels (ROCE, autonomie, endettement net / EBITDA, BFR / CA, DSO).</LI>
          <LI><strong>Étape 4 (3 min)</strong> : comparaison aux moyennes sectorielles.</LI>
          <LI><strong>Étape 5 (2 min)</strong> : formulation d'un diagnostic en trois points (forces, faiblesses, points de vigilance).</LI>
        </UL>

        <H2>7. Les pièges à éviter</H2>
        <UL>
          <LI><strong>Comparer dans le vide.</strong> Un ratio ne dit rien sans comparaison sectorielle ou historique.</LI>
          <LI><strong>S'enfermer sur un ratio.</strong> Un ROE flamboyant peut cacher un endettement excessif. Toujours croiser.</LI>
          <LI><strong>Oublier la cyclicité.</strong> Pour une activité saisonnière (tourisme, viticole), les ratios doivent s'analyser sur des moyennes annuelles, pas sur une photo en pleine saison.</LI>
          <LI><strong>Ignorer les retraitements.</strong> Comparer un bilan brut à un bilan retraité (leasing, hors-bilan) fausse complètement le diagnostic.</LI>
        </UL>

        <Q>"L'analyse financière, ce n'est pas faire parler des chiffres. C'est savoir quelles questions leur poser." — Apprentissage répété en cours, qui finit toujours par cliquer.</Q>

        <H2>Conclusion</H2>
        <P>L'analyse financière, c'est avant tout une grille de lecture mentale. Les ratios sont des outils, pas une fin. Avec dix ratios bien maîtrisés et une démarche disciplinée, on couvre 90 % des situations qu'on rencontre en école de commerce, en stage en cabinet ou en direction financière.</P>
        <P>Si vous préparez une épreuve d'analyse financière (DCG UE 6, oraux ESC, master finance) ou si vous voulez comprendre vos propres comptes, parlons-en. Une heure de cours bien ciblée permet souvent de débloquer ce qui semblait flou pendant des semaines.</P>
      </>
    ),
    faq: [
      { q: "Quels manuels pour aller plus loin ?", a: "Vernimmen pour la référence académique (mis à jour chaque année). Lectures complémentaires : 'L'essentiel de l'analyse financière' chez Gualino, plus accessible." },
      { q: "Comment trouver des moyennes sectorielles ?", a: "Banque de France (gratuit), Diane / Astrée (BDD payantes en école), rapports de la FBF, études sectorielles d'Xerfi." },
      { q: "Différence entre EBITDA et EBE ?", a: "EBE est le terme français normé. EBITDA est anglo-saxon, souvent retraité (différent du simple EBE). En France, on parle d'EBE en compta, d'EBITDA en analyse financière." },
      { q: "Quel est le ratio le plus important ?", a: "Aucun en isolation. Mais en cas de course contre la montre, le ratio Endettement net / EBITDA donne souvent l'image la plus parlante de la santé financière." },
    ],
  },
];

export const POST_BY_SLUG: Record<string, Post> = Object.fromEntries(
  POSTS.map((p) => [p.slug, p])
);

export const CATEGORIES = Array.from(new Set(POSTS.map((p) => p.category)));
