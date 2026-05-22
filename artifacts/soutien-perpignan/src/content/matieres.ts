import { ReactNode } from "react";

export interface MatiereContent {
  slug: string;
  label: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  niveaux: { titre: string; description: string }[];
  programme: string[];
  methode: { titre: string; description: string }[];
  publicCible: string[];
  faq: { q: string; a: string }[];
  motsCles: string[];
}

export const MATIERES_CONTENT: Record<string, MatiereContent> = {
  mathematiques: {
    slug: "mathematiques",
    label: "Mathématiques",
    shortLabel: "Maths",
    seoTitle: "Cours particuliers de mathématiques à Perpignan — Collège, lycée, prépa",
    seoDescription:
      "Prof particulier de maths à Perpignan (66) : collège, lycée toutes spécialités, prépa HEC. 30 €/h, méthode et régularité, 10+ ans d'expérience. 06 61 95 64 95.",
    h1: "Cours particuliers de mathématiques à Perpignan",
    intro:
      "Le programme de maths au collège, au lycée et en classe prépa demande à la fois de la rigueur et de la méthode. À Perpignan, j'accompagne depuis plus de dix ans des élèves de tout l'agglo — Cabestany, Saint-Estève, Canet, Rivesaltes, Pia, Toulouges — pour reprendre les bases, gagner en confiance et viser une mention au bac ou un concours.",
    niveaux: [
      {
        titre: "Collège (6e → 3e)",
        description:
          "Calcul littéral, équations, théorèmes de Thalès et de Pythagore, fonctions affines, statistiques, brevet. On reprend ce qui bloque sans dramatiser, on construit des automatismes qui tiennent.",
      },
      {
        titre: "Seconde générale",
        description:
          "Année charnière. Fonctions, vecteurs, probabilités, géométrie repérée. Le moment idéal pour solidifier les bases avant le choix de spécialité maths.",
      },
      {
        titre: "Première — Spécialité Mathématiques",
        description:
          "Dérivation, suites, second degré, probabilités conditionnelles, produit scalaire. Une année dense qui demande à être suivie sans décrocher, sous peine de payer cher en terminale.",
      },
      {
        titre: "Terminale — Spé Maths (+ option maths expertes ou maths complémentaires)",
        description:
          "Limites, intégrales, fonctions exponentielle et logarithme, géométrie dans l'espace, équations différentielles, lois de probabilité. Préparation au grand oral et au bac.",
      },
      {
        titre: "Prépa HEC voie scientifique & ECG",
        description:
          "Maths sup et maths spé : analyse, algèbre linéaire, probabilités, optimisation. J'ai fait cette prépa (Emmanuel d'Alzon, Nîmes), je sais où sont les pièges et comment tenir la distance.",
      },
    ],
    programme: [
      "Reprise des bases manquantes (parfois jusqu'à plusieurs années en arrière)",
      "Cours du jour décortiqué, exemples du manuel refaits ensemble",
      "Exercices d'application gradués, du basique au type bac",
      "Annales et sujets zéro pour les classes d'examen (brevet, bac, concours)",
      "Préparation au grand oral pour les terminales spé maths",
      "Méthodologie de rédaction : présenter une démonstration, justifier chaque étape",
      "Gestion du stress en devoir surveillé et en examen",
    ],
    methode: [
      {
        titre: "Diagnostic réel à la première séance",
        description:
          "On regarde ensemble un devoir récent, on identifie ce qui bloque vraiment (souvent ce n'est pas le chapitre du jour mais une notion plus ancienne).",
      },
      {
        titre: "Fiches synthétiques personnalisées",
        description:
          "Une fiche par chapitre, faite ensemble, qui ne contient que ce dont l'élève a besoin. Pas du copier-coller de manuel.",
      },
      {
        titre: "Régularité plutôt qu'intensité",
        description:
          "Mieux vaut une heure par semaine pendant trois mois qu'un bachotage de dernière minute. La maths se construit, elle ne se révise pas.",
      },
      {
        titre: "Lien avec le prof du lycée",
        description:
          "Le travail à la maison s'aligne sur ce qui est attendu en classe. On ne crée pas un programme parallèle, on accompagne celui de l'élève.",
      },
    ],
    publicCible: [
      "Collégiens en difficulté ou en quête d'avance",
      "Lycéens de seconde qui hésitent sur le choix de spé maths",
      "Lycéens de première et terminale en spé maths (et maths expertes)",
      "Préparationnaires en prépa HEC voie scientifique ou ECG",
      "Élèves de lycées de Perpignan : Arago, François Arago, Aristide Maillol, Picasso, Pablo Picasso, Notre-Dame de Bon-Secours",
    ],
    faq: [
      {
        q: "À partir de quel niveau peut-on commencer les cours particuliers en maths ?",
        a: "Dès la 6e si le besoin se fait sentir. Plus on attend, plus les lacunes s'accumulent et plus la reprise est longue. Une intervention courte en 5e ou 4e évite souvent un effondrement en seconde.",
      },
      {
        q: "Mon enfant n'aime pas les maths. Est-ce que ça peut marcher quand même ?",
        a: "Oui — c'est même souvent ces élèves-là qui progressent le plus vite. L'antipathie pour les maths est presque toujours le résultat d'un blocage précis qui s'est installé. Le résoudre suffit à tout débloquer.",
      },
      {
        q: "Combien d'heures par semaine recommandez-vous ?",
        a: "En général une heure par semaine en suivi régulier, deux heures en période d'examen ou de remise à niveau intensive. La régularité prime sur le volume.",
      },
      {
        q: "Préparez-vous à la prépa HEC ?",
        a: "Oui, c'est même une de mes spécialités. J'ai fait la prépa HEC voie scientifique à Emmanuel d'Alzon (Nîmes). J'accompagne les étudiants des prépas privées et publiques de la région : maths sup, maths spé, méthodologie de concours, oraux blancs.",
      },
      {
        q: "Faites-vous du grand oral terminale spé maths ?",
        a: "Oui : choix du sujet, structuration de la présentation de 10 minutes, préparation des questions du jury, gestion du stress. C'est souvent négligé jusqu'au mois d'avril, alors qu'un mois de préparation sereine change tout.",
      },
      {
        q: "Cours en visio possibles ?",
        a: "Oui, particulièrement pratique pour les lycéens en prépa HEC, pour les révisions intensives juste avant un DS, ou pour les élèves dans les communes les plus éloignées de Perpignan.",
      },
      {
        q: "Quels sont vos tarifs ?",
        a: "30 € de l'heure, tarif unique du collège à la prépa. Premier rendez-vous de 30 minutes offert. Sans engagement.",
      },
    ],
    motsCles: [
      "prof particulier maths Perpignan",
      "cours de maths Perpignan",
      "soutien maths lycée Perpignan",
      "prépa maths Pyrénées-Orientales",
    ],
  },

  comptabilite: {
    slug: "comptabilite",
    label: "Comptabilité",
    shortLabel: "Compta",
    seoTitle: "Cours de comptabilité à Perpignan — BTS CG, DCG, BUT GEA, adultes",
    seoDescription:
      "Prof particulier de comptabilité à Perpignan : BTS CG, DCG (UE 9, UE 10), BUT GEA, adultes en reconversion. 30 €/h, prof major d'ESC. 06 61 95 64 95.",
    h1: "Cours de comptabilité à Perpignan — BTS, DCG, BUT, adultes",
    intro:
      "La comptabilité a mauvaise réputation : trop d'écritures, trop de règles, pas assez de logique. C'est faux. Une fois qu'on a compris ce qu'on cherche à raconter avec une écriture, tout devient lisible. À Perpignan, j'accompagne étudiants de BTS CG, DCG, BUT GEA, et adultes en reconversion — souvent en partant de zéro.",
    niveaux: [
      {
        titre: "BTS Comptabilité Gestion",
        description:
          "Processus 1 à 7 : tenue de la compta, gestion des relations professionnelles, situations de gestion, paie, contrôle interne, fiscalité. Annales BTS et entraînement aux épreuves E4, E5, E6.",
      },
      {
        titre: "DCG — UE 9 et UE 10",
        description:
          "UE 9 Introduction à la comptabilité : principes, opérations courantes, opérations d'inventaire, états financiers. UE 10 Comptabilité approfondie : capitaux, immobilisations, consolidation, normes IFRS introduites.",
      },
      {
        titre: "BUT GEA — parcours CGP & GC2F",
        description:
          "Comptabilité financière, opérations spécifiques (provisions, amortissements, événements postérieurs à la clôture), introduction à la consolidation, fiscalité d'entreprise.",
      },
      {
        titre: "Adultes en reconversion",
        description:
          "Que vous visiez un titre professionnel comptable, le diplôme de comptabilité gestion, un poste en cabinet ou en entreprise, on construit le parcours en partant de votre point de départ — même si c'est zéro.",
      },
    ],
    programme: [
      "Principes comptables : prudence, indépendance des exercices, image fidèle",
      "Le plan comptable général : structure, logique des comptes, lecture",
      "Opérations d'achat-vente, gestion de la TVA",
      "Salaires et charges sociales",
      "Immobilisations, amortissements, dépréciations",
      "Provisions, événements postérieurs à la clôture",
      "Opérations d'inventaire et états financiers (bilan, compte de résultat, annexe)",
      "Particularités sectorielles (associations, SCI, exploitations agricoles)",
      "Préparation des épreuves d'examen (annales et sujets zéro)",
    ],
    methode: [
      {
        titre: "Partir du sens, pas des écritures",
        description:
          "Avant d'apprendre qu'on débite 411 et qu'on crédite 707, on comprend ce qu'une vente raconte sur l'entreprise. Les écritures deviennent alors évidentes au lieu d'être apprises par cœur.",
      },
      {
        titre: "Cas concrets et entreprises réelles",
        description:
          "Pas de cas d'école abstrait — des opérations qu'on rencontre vraiment en stage, en cabinet, en entreprise.",
      },
      {
        titre: "Préparation systématique aux examens",
        description:
          "Pour les étudiants en examen (BTS, DCG), travail régulier sur annales avec correction commentée. On simule les conditions de l'épreuve, on chronomètre, on débriefe.",
      },
      {
        titre: "Pédagogie adaptée aux adultes",
        description:
          "Pour les reconversions, rythme et vocabulaire ajustés. On ne traite pas un adulte en reconversion comme un étudiant de 20 ans — il a moins de temps, plus de questions concrètes et plus de discipline.",
      },
    ],
    publicCible: [
      "Étudiants BTS CG des lycées de Perpignan et des établissements privés du 66",
      "Étudiants DCG (en formation initiale ou continue)",
      "Étudiants BUT GEA de l'IUT de Perpignan",
      "Salariés en formation continue souhaitant valider un diplôme comptable",
      "Adultes en reconversion vers les métiers de la comptabilité ou de la gestion",
      "Auto-entrepreneurs et dirigeants de TPE qui veulent comprendre leurs propres comptes",
    ],
    faq: [
      {
        q: "Je n'ai jamais fait de compta, est-ce que je peux commencer ?",
        a: "Oui — c'est même un cas fréquent. Beaucoup de mes élèves arrivent sans aucune base, avec juste l'envie ou le besoin de se reconvertir. On part de zéro, méthodiquement.",
      },
      {
        q: "Préparez-vous spécifiquement aux examens du DCG ?",
        a: "Oui, principalement UE 9 (introduction) et UE 10 (compta approfondie). Travail systématique sur les annales des dernières sessions, avec correction commentée et stratégie de copie.",
      },
      {
        q: "Et le BTS CG ?",
        a: "Oui, processus 1 à 7. Particulièrement les E4 et E5. Je connais bien les attentes des jurys de l'académie de Montpellier.",
      },
      {
        q: "Quel rythme me conseillez-vous pour une reconversion ?",
        a: "Pour un adulte motivé qui part de zéro et vise un diplôme dans l'année, je recommande 2 heures par semaine en suivi régulier, avec un travail personnel équivalent entre les séances. Sur 6 à 9 mois selon le diplôme visé.",
      },
      {
        q: "Cours individuels ou en petit groupe ?",
        a: "Individuels exclusivement. Le rythme de chacun est trop spécifique, surtout en reconversion, pour qu'un cours collectif fonctionne vraiment.",
      },
      {
        q: "Travaillez-vous avec des étudiants de l'IUT de Perpignan ?",
        a: "Oui régulièrement, notamment pour les BUT GEA. Le suivi peut commencer dès le début du semestre ou se concentrer sur les périodes de partiels.",
      },
    ],
    motsCles: [
      "cours comptabilité Perpignan",
      "prof particulier comptabilité Perpignan",
      "soutien BTS CG Perpignan",
      "cours DCG Perpignan",
    ],
  },

  "controle-de-gestion": {
    slug: "controle-de-gestion",
    label: "Contrôle de gestion",
    shortLabel: "CG",
    seoTitle: "Cours de contrôle de gestion à Perpignan — BTS, DCG, BUT GEA, ESC",
    seoDescription:
      "Prof particulier de contrôle de gestion à Perpignan (66) : DCG UE 11, BTS, BUT GEA, écoles de commerce. 30 €/h, prof major d'ESC. 06 61 95 64 95.",
    h1: "Cours de contrôle de gestion à Perpignan",
    intro:
      "Le contrôle de gestion est mal aimé — alors que c'est l'une des matières les plus utiles en entreprise. Comprendre les coûts, construire un budget, lire un tableau de bord : ce sont des compétences qui suivent un cadre toute sa carrière. Major de promotion en contrôle de gestion à l'ESC Clermont-Ferrand, je donne des cours particuliers à Perpignan depuis dix ans dans cette matière.",
    niveaux: [
      {
        titre: "DCG — UE 11 Contrôle de gestion",
        description:
          "Coûts complets, coûts partiels (variables, directs, spécifiques), méthode ABC, imputation rationnelle, gestion budgétaire, écarts, tableaux de bord. C'est l'une des UE les plus techniques du DCG, et je la connais à fond.",
      },
      {
        titre: "BTS CG — Processus 5 (contrôle de gestion et gestion budgétaire)",
        description:
          "Coûts et marges, budgets de trésorerie, indicateurs de performance, suivi des écarts.",
      },
      {
        titre: "BUT GEA — parcours CG2P et GC2F",
        description:
          "Comptabilité de gestion, calcul des coûts, prévisions, contrôle budgétaire, pilotage de la performance.",
      },
      {
        titre: "Écoles de commerce (ESC, M1, M2)",
        description:
          "Contrôle de gestion avancé : ABC, balanced scorecard, target costing, contrôle stratégique. Préparation aux études de cas et aux projets de fin d'année.",
      },
    ],
    programme: [
      "Calcul des coûts complets : centres d'analyse, unités d'œuvre, prestations réciproques",
      "Coûts partiels : variabilité, point mort, seuil de rentabilité, marge sur coût variable",
      "Coûts directs, coûts spécifiques, coûts marginaux",
      "Méthode ABC (Activity-Based Costing) et ses limites",
      "Gestion budgétaire : budget des ventes, de production, des approvisionnements, des investissements, de trésorerie",
      "Calcul et analyse des écarts (sur chiffre d'affaires, sur coûts directs, sur coûts indirects)",
      "Tableaux de bord et balanced scorecard",
      "Pilotage de la performance et contrôle stratégique",
    ],
    methode: [
      {
        titre: "Bâtir l'intuition économique d'abord",
        description:
          "Pourquoi calculer un coût ? Pour qui ? Avec quelle décision derrière ? Une fois ces questions claires, le calcul devient évident — sinon, c'est de l'arithmétique aveugle.",
      },
      {
        titre: "Travail systématique sur cas chiffrés",
        description:
          "Le CG ne s'apprend pas dans les livres, il s'apprend en faisant. Beaucoup d'exercices, beaucoup de cas concrets, beaucoup d'annales corrigées en direct.",
      },
      {
        titre: "Lien permanent avec la réalité de l'entreprise",
        description:
          "J'utilise des exemples vrais — souvent issus du tissu économique du Roussillon (vignerons de Rivesaltes, conserveries, hôtels du littoral) — pour ancrer chaque notion.",
      },
      {
        titre: "Préparation aux écrits longs (DCG UE 11)",
        description:
          "L'UE 11 du DCG est une épreuve longue et calculatoire. Je travaille la stratégie de copie : par où commencer, où ramasser les points faciles, où ne pas s'enliser.",
      },
    ],
    publicCible: [
      "Étudiants DCG préparant l'UE 11",
      "Étudiants BTS CG (processus 5)",
      "Étudiants BUT GEA (parcours CG2P, GC2F)",
      "Étudiants en école de commerce (L3, M1, M2) en spécialité contrôle de gestion ou audit",
      "Salariés et cadres en formation continue",
    ],
    faq: [
      {
        q: "Le contrôle de gestion, c'est plus dur que la compta ?",
        a: "Différent. La compta demande de la rigueur dans les écritures. Le CG demande de la rigueur dans le raisonnement. Quand on a bien compris le sens des chiffres, l'UE 11 du DCG devient bien plus accessible qu'elle n'en a l'air.",
      },
      {
        q: "Préparez-vous spécifiquement à l'UE 11 du DCG ?",
        a: "Oui, c'est l'un de mes axes principaux. J'ai été major de promo en CG à l'ESC, et j'ai accompagné de nombreux candidats au DCG depuis. Travail sur annales et stratégie d'épreuve incluse.",
      },
      {
        q: "Travaillez-vous la méthode ABC ?",
        a: "Oui, à la fois sur le plan calculatoire (comment on construit les inducteurs, comment on alloue) et sur le plan critique (quand ABC est pertinent, quand ce n'est qu'un gadget académique).",
      },
      {
        q: "Et le budget de trésorerie ?",
        a: "Oui — c'est souvent un point bloquant pour les étudiants. On le travaille à partir d'un cas réel, en partant du budget des ventes pour finir sur le plan de financement.",
      },
      {
        q: "Donnez-vous aussi des cours aux pros en activité ?",
        a: "Oui. Plusieurs cadres et chefs d'entreprise du Roussillon m'ont sollicité pour comprendre leurs propres tableaux de bord ou structurer une démarche budgétaire dans leur PME.",
      },
      {
        q: "Cours en visio possibles ?",
        a: "Oui, particulièrement pour les étudiants ESC en M1/M2 ou pour les pros qui ont des plages disponibles tard le soir.",
      },
    ],
    motsCles: [
      "cours contrôle de gestion Perpignan",
      "soutien DCG Perpignan",
      "cours CG Pyrénées-Orientales",
    ],
  },

  finance: {
    slug: "finance",
    label: "Finance",
    shortLabel: "Finance",
    seoTitle: "Cours de finance d'entreprise à Perpignan — ESC, master, BUT, DCG",
    seoDescription:
      "Prof particulier de finance à Perpignan : analyse financière, finance d'entreprise, ratios clés, choix d'investissement. Étudiants ESC, master, pros. 06 61 95 64 95.",
    h1: "Cours de finance d'entreprise à Perpignan",
    intro:
      "La finance est partout : dans le pilotage d'une PME, dans l'évaluation d'un projet d'investissement, dans les concours d'entrée et les examens du supérieur. Major de promotion en finance à l'ESC Clermont-Ferrand, je donne à Perpignan des cours particuliers de finance d'entreprise — du DCG aux étudiants ESC et master, en passant par les adultes pros.",
    niveaux: [
      {
        titre: "DCG — UE 6 Finance d'entreprise",
        description:
          "Analyse de l'activité (SIG, CAF), de la structure financière (FRNG, BFR, trésorerie), de la rentabilité, choix d'investissement (VAN, TRI, délai de récupération), financement.",
      },
      {
        titre: "BUT GEA & BTS",
        description:
          "Diagnostic financier, ratios clés, plan de financement, étude de cas sur entreprises réelles.",
      },
      {
        titre: "Étudiants ESC, master finance",
        description:
          "Évaluation d'entreprise (DCF, multiples, actifs nets réévalués), structure financière optimale, politique de dividende, fusions-acquisitions, introduction à la finance de marché.",
      },
      {
        titre: "Pros et dirigeants",
        description:
          "Lecture critique de ses propres comptes, décisions d'investissement éclairées, dialogue avec son banquier ou son expert-comptable.",
      },
    ],
    programme: [
      "Lecture du bilan et du compte de résultat avec un œil financier",
      "Soldes intermédiaires de gestion (SIG) et capacité d'autofinancement (CAF)",
      "Fonds de roulement, besoin en fonds de roulement, trésorerie nette",
      "Ratios de structure, de rentabilité, de liquidité, de gestion",
      "Choix d'investissement : VAN, TRI, indice de profitabilité, délai de récupération actualisé",
      "Modes de financement (autofinancement, dette, capital) et coût du capital (CMPC)",
      "Évaluation d'entreprise : méthodes patrimoniales, DCF, comparables boursiers et transactionnels",
      "Politique de dividende et signal au marché",
      "Introduction à la finance de marché : risque, rendement, MEDAF, gestion de portefeuille",
    ],
    methode: [
      {
        titre: "Toujours partir d'un cas réel",
        description:
          "Bilans d'entreprises réelles (cotées ou PME locales), états financiers vraiment lisibles. La finance théorique ne vaut rien sans les chiffres devant les yeux.",
      },
      {
        titre: "Construire des automatismes de lecture",
        description:
          "Lire un bilan en cinq minutes, repérer les signaux faibles (BFR qui dérive, marges qui s'effritent), formuler un diagnostic synthétique. Ces réflexes-là valent un semestre de cours magistral.",
      },
      {
        titre: "Préparer aux études de cas",
        description:
          "En ESC, en master, la finance s'évalue surtout en études de cas. Je prépare la structure du raisonnement, la hiérarchie des constats, la formulation des recommandations.",
      },
      {
        titre: "Calculs sans piège",
        description:
          "VAN, TRI, CMPC : des calculs qu'il faut savoir poser proprement sans rame. Beaucoup d'exercices pour que ces formules deviennent évidentes en examen.",
      },
    ],
    publicCible: [
      "Étudiants DCG (UE 6 Finance d'entreprise)",
      "Étudiants BUT GEA et BTS CG (épreuves de finance)",
      "Étudiants ESC (L3, M1, M2) en finance d'entreprise ou finance de marché",
      "Étudiants master CCA, MAE, MSG en finance",
      "Cadres et dirigeants en formation continue",
      "Adultes en reconversion vers le contrôle financier ou l'analyse financière",
    ],
    faq: [
      {
        q: "Je suis nul en compta. Est-ce que je peux quand même progresser en finance ?",
        a: "Oui, à condition d'accepter qu'on remette d'abord à plat les bases comptables. La finance lit la compta — on ne peut pas faire l'un sans l'autre. La bonne nouvelle : ces bases peuvent se reprendre en 3 ou 4 séances.",
      },
      {
        q: "Préparez-vous l'UE 6 du DCG ?",
        a: "Oui, c'est une demande très fréquente. Travail systématique sur annales, méthodologie de copie, focus sur les pièges classiques (notamment sur le tableau de financement).",
      },
      {
        q: "Et l'évaluation d'entreprise pour les étudiants ESC ?",
        a: "Oui — DCF, multiples, ANR. C'est l'une de mes spécialités initiales, héritée de la majorité de promo en finance à l'ESC Clermont.",
      },
      {
        q: "Donnez-vous des cours à des dirigeants de PME ?",
        a: "Oui, c'est même une demande croissante dans le Roussillon. Comprendre ses propres ratios, savoir argumenter face à son banquier, évaluer un projet d'investissement : ce sont des séances très concrètes.",
      },
      {
        q: "Finance de marché ?",
        a: "Plutôt finance d'entreprise, mais je peux couvrir les bases de finance de marché (MEDAF, gestion de portefeuille, options européennes en introduction). Pour de la finance quantitative avancée, mieux vaut viser un spécialiste.",
      },
      {
        q: "Cours en visio possibles ?",
        a: "Oui, particulièrement pertinent pour la finance — partage d'écran sur Excel ou sur un état financier, beaucoup plus efficace qu'un tableau.",
      },
    ],
    motsCles: [
      "cours finance Perpignan",
      "soutien finance d'entreprise Perpignan",
      "cours UE 6 DCG Perpignan",
    ],
  },
};
