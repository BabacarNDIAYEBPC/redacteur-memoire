/**
 * Browser-safe static SEO metadata.
 * Extracted from seoMeta.ts so that React components (which run in the browser)
 * can import STATIC_META and RouteMeta without pulling node:fs.
 */
export interface RouteMeta {
  title: string;
  description: string;
  // Optional rich content used to pre-render visible body HTML so Googlebot
  // sees real content even before React hydrates. Populated from the SEO
  // JSONs in public/seo/fr/*.json (and public/blog/*.json) when available.
  h1?: string;
  intro?: string[];
  localContext?: string[];
  methodology?: Array<{ title: string; body: string }>;
  tips?: Array<{ title: string; body: string }>;
  faqs?: Array<{ q: string; a: string }>;
}

// ---------------------------------------------------------------------------
// Hard-coded metadata for static SPA routes (no JSON backing).
// Keep titles ≤ 60 chars and descriptions ≤ 160 chars for Google.
// ---------------------------------------------------------------------------
export const STATIC_META: Record<string, RouteMeta> = {
  "/": {
    title: "Rédacteur Mémoire — Aide rédaction mémoire, thèse, VAE à 30 €/page",
    description:
      "Service professionnel d'aide à la rédaction de mémoires, thèses et VAE. Francophone (France, Belgique, Suisse, Canada, Afrique). Zéro plagiat, 30 €/page.",
  },
  "/services": {
    title: "Nos services de rédaction académique | Rédacteur Mémoire",
    description:
      "Rédaction de mémoire, thèse, rapport de stage, VAE, article scientifique. Tous services académiques à 30 €/page avec accompagnement personnalisé.",
    h1: "Tous nos services de rédaction académique",
    intro: [
      "Rédacteur Mémoire accompagne depuis plus de quinze ans les étudiants francophones dans la rédaction de leurs travaux universitaires : mémoires de Master, thèses de doctorat, rapports de stage, dossiers de VAE, travaux de fin d'études infirmiers et articles scientifiques. Notre équipe se compose exclusivement de rédacteurs diplômés Master ou Doctorat, spécialisés dans une discipline précise (sciences humaines, sciences de gestion, droit, sciences infirmières, sciences de l'éducation, ingénierie, sciences sociales).",
      "Chaque projet est confié à un rédacteur dont le profil universitaire correspond à votre filière. Nous intervenons en France, Belgique, Suisse, Luxembourg, Canada, Andorre, Monaco ainsi que dans toute l'Afrique francophone (Sénégal, Côte d'Ivoire, Cameroun, Maroc, Tunisie, Algérie, etc.). Tous nos travaux respectent les normes APA 7, Vancouver, Harvard ou Chicago selon les exigences de votre établissement.",
      "Notre tarif unique de 30 € par page (250 mots Times New Roman 12, interligne 1,5) inclut les recherches bibliographiques, la rédaction, deux séries de révisions et un rapport anti-plagiat Compilatio ou Turnitin. Le devis est gratuit, sans engagement, et nous vous répondons en moins de vingt-quatre heures par WhatsApp au +33 6 61 95 64 95 ou par e-mail.",
    ],
    methodology: [
      { title: "Étude du sujet et cadrage", body: "Nous analysons votre sujet, vos consignes, votre directeur de recherche, votre filière et votre niveau pour vous proposer un plan détaillé et une problématique solide." },
      { title: "Recherche documentaire approfondie", body: "Notre équipe consulte les bases académiques (Cairn, JSTOR, ScienceDirect, Persée, Érudit, Google Scholar) pour bâtir une revue de littérature complète et à jour." },
      { title: "Rédaction par chapitres livrés progressivement", body: "Vous recevez votre travail par parties (introduction, partie théorique, méthodologie, résultats, discussion, conclusion) au fur et à mesure de l'avancement." },
      { title: "Contrôle anti-plagiat systématique", body: "Avant chaque livraison, un test Compilatio ou Turnitin est effectué. Nous garantissons un taux de similitude inférieur à 5 %, rapport fourni sur demande." },
      { title: "Révisions illimitées jusqu'à validation", body: "Tant que votre directeur de recherche n'a pas validé chaque section, nous procédons aux corrections nécessaires sans facturation supplémentaire." },
    ],
    tips: [
      { title: "Anticipez les délais", body: "Comptez en moyenne 4 à 6 semaines pour un mémoire de Master, 6 à 12 mois pour une thèse. Contactez-nous le plus tôt possible." },
      { title: "Préparez vos documents", body: "Le guide pédagogique, les consignes du directeur de recherche et la grille d'évaluation sont indispensables pour un travail conforme." },
      { title: "Validez chapitre par chapitre", body: "Soumettez chaque partie à votre directeur de recherche avant de passer à la suivante : cela évite les refontes en fin de parcours." },
      { title: "Pensez à la soutenance dès le départ", body: "Nous préparons votre support PowerPoint et simulons l'oral si vous le souhaitez (prestation incluse au-delà de 60 pages)." },
    ],
    faqs: [
      { q: "Quels services proposez-vous exactement ?", a: "Mémoire de Master (M1, M2, recherche, professionnel), thèse de doctorat, rapport de stage, dossier de VAE (Livret 1 et Livret 2), TFE infirmier, article scientifique destiné à publication, mémoire de DBA, mémoire d'expertise comptable." },
      { q: "Le tarif de 30 €/page est-il fixe ?", a: "Oui, 30 € par page de 250 mots, sans frais cachés. Une remise dégressive s'applique au-delà de 80 pages. Le devis détaillé vous est envoyé en moins de 24 heures." },
      { q: "Comment garantissez-vous la confidentialité ?", a: "Aucun élément personnel n'est partagé. Les fichiers transitent uniquement par WhatsApp chiffré ou par votre adresse e-mail. Un NDA peut être signé à votre demande." },
      { q: "Que se passe-t-il si je ne suis pas satisfait ?", a: "Les révisions sont illimitées jusqu'à validation par votre directeur. En cas de problème majeur, nous remboursons les pages concernées." },
      { q: "Travaillez-vous avec les étudiants hors France ?", a: "Oui, nous accompagnons des étudiants de Belgique, Suisse, Luxembourg, Canada, Andorre, Monaco, Sénégal, Côte d'Ivoire, Cameroun, Maroc, Tunisie, Algérie, et de toute la francophonie." },
    ],
  },
  "/services/memoire": {
    title: "Rédaction mémoire Master M1 M2 | Rédacteur Mémoire 30 €/page",
    description:
      "Aide à la rédaction de mémoire de Master (M1, M2, recherche, professionnel). Problématique, plan, méthodologie, soutenance. 30 €/page, zéro plagiat.",
    h1: "Rédaction de mémoire de Master : accompagnement complet",
    intro: [
      "Le mémoire de Master est l'aboutissement de plusieurs années d'études supérieures. Il sanctionne votre capacité à mener une recherche autonome, à formuler une problématique pertinente, à mobiliser un cadre théorique cohérent et à produire des résultats originaux. Rédacteur Mémoire accompagne chaque année plus de 800 étudiants francophones dans la rédaction de leur mémoire de Master 1, de Master 2 recherche ou de Master 2 professionnel.",
      "Nos rédacteurs sont tous diplômés Master ou Doctorat dans la discipline qu'ils prennent en charge : sciences de gestion, droit, sciences humaines, sciences politiques, économie, marketing, ressources humaines, finance, sciences de l'éducation, psychologie, sociologie, communication, ingénierie, informatique, sciences infirmières. Cette spécialisation garantit la maîtrise du vocabulaire, des concepts et des méthodes propres à votre filière.",
      "Le tarif de 30 € par page (250 mots, interligne 1,5) couvre l'intégralité de la prestation : choix de la problématique, recherches bibliographiques (Cairn, JSTOR, Persée, Érudit), rédaction, mise en forme aux normes APA, Vancouver ou Harvard, deux séries de révisions et un rapport Compilatio ou Turnitin avec un taux de similitude inférieur à 5 %. La livraison se fait par chapitres pour vous permettre de soumettre chaque partie à votre directeur de recherche.",
    ],
    methodology: [
      { title: "Définition du sujet et de la problématique", body: "Nous étudions votre cahier des charges, vos consignes universitaires et vos lectures préalables pour formuler avec vous une problématique scientifique solide, ni trop large ni trop restrictive, et un plan en deux ou trois parties équilibrées." },
      { title: "Revue de littérature exhaustive", body: "Nous consultons les bases académiques francophones et anglophones (Cairn, JSTOR, ScienceDirect, Persée, Érudit, Google Scholar, HAL) pour bâtir un état de l'art complet et à jour, organisé par thèmes ou par auteurs selon votre discipline." },
      { title: "Construction du cadre théorique", body: "Nous mobilisons les théories, concepts et modèles pertinents à votre sujet : théorie des organisations, théorie de l'agence, théorie des parties prenantes, sociologie des organisations, théorie de l'engagement, etc." },
      { title: "Méthodologie empirique", body: "Selon votre approche (qualitative, quantitative, mixte), nous concevons et rédigeons le protocole : entretiens semi-directifs, étude de cas, questionnaire, analyse statistique sous SPSS, R ou Python, analyse de contenu sous NVivo." },
      { title: "Analyse, discussion et rédaction finale", body: "Nous interprétons les résultats à la lumière du cadre théorique, formulons les apports théoriques et managériaux, identifions les limites et perspectives de recherche, puis rédigeons l'introduction et la conclusion générales." },
    ],
    tips: [
      { title: "Choisissez un sujet original et faisable", body: "Un bon sujet de mémoire doit être suffisamment circonscrit pour être traité en 80 à 120 pages tout en apportant une réelle valeur ajoutée par rapport à la littérature existante." },
      { title: "Travaillez votre problématique en priorité", body: "C'est la clé de voûte du mémoire. Une problématique floue conduit à un mémoire décousu. Nous vous aidons à la formuler en une question scientifique précise." },
      { title: "Soignez la revue de littérature", body: "Elle représente 20 à 30 % du volume final et démontre votre maîtrise du champ. Comptez 30 à 50 références académiques de qualité." },
      { title: "Préparez votre soutenance dès la fin de rédaction", body: "Le jury évalue autant la soutenance que le mémoire. Nous préparons votre support PowerPoint et anticipons les questions probables." },
    ],
    faqs: [
      { q: "Combien coûte la rédaction d'un mémoire de Master ?", a: "Le tarif est de 30 € par page (250 mots). Un mémoire de 80 pages revient à 2 400 €, un mémoire de 100 pages à 3 000 €. Devis détaillé gratuit en 24 heures." },
      { q: "Quel est le délai de rédaction ?", a: "Comptez en moyenne 4 à 6 semaines pour un mémoire de 80 à 120 pages. Des délais plus courts sont possibles (urgence) moyennant supplément. Nous livrons chapitre par chapitre." },
      { q: "Mon mémoire passera-t-il les contrôles anti-plagiat ?", a: "Oui. Nous garantissons un taux de similitude inférieur à 5 % via Compilatio ou Turnitin. Le rapport vous est remis avec la livraison finale." },
      { q: "Travaillez-vous tous les niveaux de Master ?", a: "Oui : Master 1, Master 2 recherche, Master 2 professionnel, mémoire de stage M2, Master MEEF, DESS, DEA, mémoires d'expertise comptable, mémoires de fin d'études d'écoles de commerce ou d'ingénieurs." },
      { q: "Quelles disciplines couvrez-vous ?", a: "Sciences de gestion, marketing, ressources humaines, finance, droit, économie, sociologie, psychologie, sciences politiques, communication, sciences de l'éducation, sciences infirmières, ingénierie, informatique." },
      { q: "Comment vous contacter pour un devis ?", a: "Par WhatsApp au +33 6 61 95 64 95 (réponse en moins de 2 heures en journée), par e-mail à contact@redacteurmemoire.com, ou via notre formulaire de contact." },
    ],
  },
  "/services/these": {
    title: "Rédaction thèse de doctorat | Rédacteur Mémoire 30 €/page",
    description:
      "Aide à la rédaction de thèse de doctorat : état de l'art, méthodologie, articles, soutenance. Accompagnement par docteurs experts. 30 €/page.",
    h1: "Rédaction de thèse de doctorat : accompagnement doctoral",
    intro: [
      "La thèse de doctorat représente un travail de recherche de trois à six ans aboutissant à un manuscrit de 250 à 500 pages soutenu devant un jury international. Rédacteur Mémoire accompagne les doctorants francophones à chaque étape : formulation du projet de thèse, rédaction de l'état de l'art, conception méthodologique, rédaction des articles intermédiaires, rédaction du manuscrit final, préparation de la soutenance.",
      "Notre équipe inclut des docteurs (PhD) en sciences humaines, sciences de gestion, droit, sciences sociales, sciences politiques, sciences de l'éducation, sciences infirmières et sciences de l'ingénieur. Chaque doctorant est accompagné par un rédacteur dont le profil correspond précisément à sa discipline et à son école doctorale.",
      "Le tarif reste de 30 € par page (250 mots, interligne 1,5). Pour un manuscrit complet de 300 pages, l'investissement total se situe autour de 9 000 €, modulable en plusieurs versements selon votre calendrier de rédaction. Nous travaillons en confidentialité totale : aucun élément ne quitte notre équipe restreinte.",
    ],
    methodology: [
      { title: "Affinement du projet doctoral", body: "Nous reprenons avec vous le projet initial pour clarifier la problématique, l'angle théorique et la stratégie de publication (thèse monographique ou thèse par articles)." },
      { title: "État de l'art exhaustif", body: "Nous bâtissons un état de l'art international couvrant les vingt dernières années de votre champ, structuré par courants théoriques et critiqué de manière argumentée." },
      { title: "Conception méthodologique rigoureuse", body: "Selon votre épistémologie (positiviste, interprétativiste, constructiviste), nous concevons le design : étude longitudinale, étude de cas multiples, analyse économétrique, modélisation, expérimentation." },
      { title: "Rédaction du manuscrit chapitre par chapitre", body: "Vous recevez chaque chapitre pour validation par votre directeur de thèse avant passage au suivant : introduction générale, partie théorique, méthodologie, résultats, discussion, conclusion générale." },
      { title: "Préparation de la soutenance", body: "Nous rédigeons votre support de soutenance (40 à 60 diapositives), anticipons les questions probables du jury et préparons vos réponses argumentées." },
    ],
    tips: [
      { title: "Visez la publication d'articles intermédiaires", body: "Une thèse par articles (2 à 4 articles publiés dans des revues classées CNRS ou FNEGE) facilite considérablement la soutenance et l'insertion post-doctorale." },
      { title: "Tenez un journal de bord", body: "Notez chaque lecture, idée, hypothèse, contact : cela évite les pertes d'information sur trois à six ans de travail." },
      { title: "Échangez régulièrement avec votre directeur", body: "Un rendez-vous mensuel minimum permet d'éviter les dérives méthodologiques ou théoriques." },
      { title: "Anticipez les délais administratifs", body: "Dépôt du manuscrit, rapports des rapporteurs, autorisation de soutenance : comptez 3 à 4 mois entre la fin de rédaction et la soutenance effective." },
    ],
    faqs: [
      { q: "Quels niveaux de thèse acceptez-vous ?", a: "Thèse de doctorat (PhD), thèse d'exercice (médecine, pharmacie, dentaire, vétérinaire), thèse de DBA (Doctorate of Business Administration), thèse d'État." },
      { q: "Travaillez-vous avec les doctorants à l'étranger ?", a: "Oui. Nous accompagnons des doctorants inscrits en France, Belgique, Suisse, Luxembourg, Canada, Sénégal, Côte d'Ivoire, Maroc, Tunisie, Algérie." },
      { q: "Pouvez-vous publier des articles dans des revues scientifiques ?", a: "Oui. Nous rédigeons des articles scientifiques (papers) destinés à des revues classées CNRS, FNEGE, ABS, ABDC ou indexées Scopus, WoS, PubMed." },
      { q: "Quel délai pour un manuscrit complet ?", a: "12 à 24 mois selon le volume et la complexité. Une thèse par articles est généralement plus rapide qu'une thèse monographique." },
      { q: "Comment se passe la confidentialité ?", a: "Aucun extrait n'est partagé hors de l'équipe restreinte assignée. Un accord de non-divulgation (NDA) peut être signé à votre demande." },
    ],
  },
  "/services/vae": {
    title: "Rédaction dossier VAE Livret 1 et Livret 2 | 30 €/page",
    description:
      "Aide à la rédaction de votre VAE : Livret 1 (recevabilité), Livret 2 (expérience), préparation au jury. Accompagnement complet 30 €/page.",
    h1: "Rédaction du dossier VAE : Livret 1, Livret 2 et préparation au jury",
    intro: [
      "La Validation des Acquis de l'Expérience (VAE) permet d'obtenir un diplôme (CAP, BTS, Licence, Master, titre RNCP) en valorisant son expérience professionnelle d'au moins un an. Le parcours comporte trois étapes clés : la recevabilité (Livret 1), la rédaction du dossier d'expérience (Livret 2) et la soutenance devant un jury. Rédacteur Mémoire accompagne chaque année plus de 300 candidats à la VAE dans toute la francophonie.",
      "Le Livret 2 est l'étape la plus exigeante : il faut décrire de manière structurée les activités professionnelles, les compétences acquises et les démarches réflexives qui justifient l'obtention du diplôme visé. Notre équipe vous aide à choisir les situations professionnelles pertinentes, à les analyser sous l'angle des compétences attendues par le référentiel du diplôme, et à rédiger un dossier de 60 à 120 pages cohérent et convaincant.",
      "Le tarif est de 30 € par page (250 mots). Un Livret 2 de 80 pages revient à 2 400 €, payable en plusieurs fois. Nous accompagnons les VAE dans plus de 200 diplômes : Master MEEF, Master RH, Master Management, DEES, DEAS, DEAES, BTS, Licence professionnelle, titres RNCP de niveau 5 à 7.",
    ],
    methodology: [
      { title: "Étude de votre projet et du référentiel", body: "Nous analysons le diplôme visé, son référentiel d'activités et de compétences, et nous croisons avec votre parcours pour identifier les situations professionnelles à valoriser." },
      { title: "Aide à la constitution du Livret 1", body: "Nous vous accompagnons dans la rédaction de la demande de recevabilité : description du parcours, justificatifs, motivations, choix du diplôme." },
      { title: "Cartographie des compétences", body: "Pour chaque domaine du référentiel, nous identifions les expériences les plus représentatives et les preuves associées (livrables, témoignages, indicateurs)." },
      { title: "Rédaction du Livret 2", body: "Nous rédigeons chaque chapitre : présentation du parcours, descriptifs détaillés des situations professionnelles, analyse réflexive, bilan des compétences, projet professionnel." },
      { title: "Préparation à l'oral devant le jury", body: "Nous préparons votre support de soutenance, anticipons les questions du jury (jury de validation, jury de certification), et organisons un oral blanc." },
    ],
    tips: [
      { title: "Choisissez le bon diplôme", body: "Le diplôme visé doit correspondre à votre expérience réelle, pas à votre projet futur. Sinon, le jury refusera la validation." },
      { title: "Documentez vos preuves", body: "Conservez tous les livrables, comptes-rendus, indicateurs, témoignages : ils sont essentiels pour étayer le Livret 2." },
      { title: "Privilégiez l'analyse à la description", body: "Le jury attend une démarche réflexive : pourquoi avez-vous agi ainsi, qu'avez-vous appris, qu'auriez-vous fait différemment." },
      { title: "Préparez l'oral aussi sérieusement que l'écrit", body: "L'oral représente 50 % de la décision finale. Maîtrisez votre dossier sur le bout des doigts." },
    ],
    faqs: [
      { q: "Quels diplômes par VAE prenez-vous en charge ?", a: "Master MEEF, Master RH, Master Management, Master Marketing, DEES, DEAS, DEAES, DCG, DSCG, BTS, Licence professionnelle, titres RNCP niveau 5 à 7, et plus de 200 autres diplômes." },
      { q: "Quel est le coût total d'un accompagnement VAE ?", a: "Comptez 2 400 € à 3 600 € pour un Livret 2 de 80 à 120 pages, payable en plusieurs fois. Le Livret 1 (recevabilité) est facturé séparément à partir de 300 €." },
      { q: "Combien de temps prend la rédaction ?", a: "6 à 10 semaines pour un Livret 2 complet. Nous nous adaptons au calendrier de votre certificateur (sessions de jury)." },
      { q: "Faut-il être en activité pour candidater ?", a: "Non, mais il faut justifier d'au moins un an d'expérience (rémunérée, bénévole ou syndicale) en lien direct avec le diplôme visé." },
      { q: "La VAE est-elle finançable ?", a: "Oui, via le CPF (Compte Personnel de Formation), l'OPCO, France Travail (ex-Pôle Emploi) ou votre employeur. Nous fournissons les devis officiels." },
    ],
  },
  "/services/tfe": {
    title: "Rédaction TFE infirmier IFSI | Rédacteur Mémoire 30 €/page",
    description:
      "Aide à la rédaction de votre Travail de Fin d'Études infirmier (TFE) : cadre conceptuel, méthodologie, analyse réflexive. 30 €/page.",
    h1: "Rédaction du TFE infirmier : Travail de Fin d'Études IFSI",
    intro: [
      "Le Travail de Fin d'Études (TFE) infirmier est l'unité d'enseignement UE 5.6 S6 qui valide le Diplôme d'État Infirmier (DEI). Il consiste à élaborer une démarche de recherche autour d'une situation de soin emblématique, à mobiliser un cadre conceptuel infirmier rigoureux, et à proposer une analyse réflexive critique de votre pratique professionnelle. Rédacteur Mémoire accompagne chaque année plus de 200 étudiants infirmiers (ESI) en troisième année dans toute la francophonie.",
      "Le TFE compte généralement entre 25 et 40 pages. Il s'organise autour de la situation d'appel, du questionnement, de la question de recherche, du cadre conceptuel (mobilisant les théories infirmières de référence : Henderson, Orem, Watson, Peplau, Roy), de la méthodologie d'enquête (entretiens semi-directifs auprès d'IDE, observation, analyse documentaire) et de l'analyse des résultats.",
      "Notre équipe inclut des infirmiers diplômés et des cadres de santé qui maîtrisent les attendus pédagogiques des IFSI et le référentiel de compétences infirmier. Le tarif de 30 €/page place un TFE de 35 pages à environ 1 050 €, devis détaillé en 24 heures.",
    ],
    methodology: [
      { title: "Choix et formulation de la situation d'appel", body: "Nous reprenons avec vous une situation de soin marquante de vos stages, la décrivons précisément, et formulons un questionnement professionnel pertinent." },
      { title: "Formulation de la question de recherche", body: "Nous transformons votre questionnement en une question de recherche claire, opérante et alignée sur les attendus de votre IFSI." },
      { title: "Construction du cadre conceptuel infirmier", body: "Nous mobilisons les concepts infirmiers pertinents (relation soignant-soigné, prendre soin, autonomie, douleur, alliance thérapeutique, éducation thérapeutique) et les théories de référence (Watson, Henderson, Peplau)." },
      { title: "Méthodologie d'enquête", body: "Nous concevons l'outil d'enquête (guide d'entretien semi-directif, grille d'observation) et préparons l'analyse de contenu thématique des verbatims recueillis auprès d'IDE expérimentés." },
      { title: "Analyse réflexive et discussion", body: "Nous croisons les résultats avec le cadre conceptuel pour produire une analyse critique, identifier les leviers d'amélioration de la pratique et formuler des perspectives professionnelles." },
    ],
    tips: [
      { title: "Choisissez une situation vraiment vécue", body: "Le TFE doit s'ancrer dans votre expérience de stage : une situation inventée se repère immédiatement par le jury." },
      { title: "Soignez le cadre conceptuel", body: "Il représente 40 % de la note. Mobilisez 3 à 5 concepts infirmiers solidement étayés par des références récentes." },
      { title: "Limitez le nombre d'entretiens", body: "3 à 5 entretiens semi-directifs d'IDE de 30 à 45 minutes suffisent et permettent une analyse de contenu approfondie." },
      { title: "Préparez l'oral devant le jury", body: "Le jury est composé d'un cadre de santé, d'un IDE et d'un universitaire. Anticipez les questions sur votre posture réflexive." },
    ],
    faqs: [
      { q: "Quel est le tarif pour un TFE infirmier complet ?", a: "30 € par page (250 mots). Un TFE de 35 pages revient à 1 050 €, un TFE de 40 pages à 1 200 €. Devis détaillé gratuit en 24 heures." },
      { q: "Quel est le délai de rédaction ?", a: "4 à 6 semaines pour un TFE complet. Nous livrons chapitre par chapitre pour permettre les retours de votre formateur référent." },
      { q: "Couvrez-vous les TFE de spécialité (IBODE, IADE, puéricultrice) ?", a: "Oui. Nous accompagnons également les TFE des spécialisations infirmières : IBODE (bloc opératoire), IADE (anesthésie), IPDE (puériculture)." },
      { q: "Peut-on choisir le thème librement ?", a: "Oui, dans la mesure où votre IFSI l'accepte. Nous vous aidons à choisir un sujet faisable, suffisamment circonscrit et porteur sur le plan professionnel." },
      { q: "Comment se passe la confidentialité ?", a: "Aucune donnée nominative ne quitte notre équipe. Les patients et soignants évoqués dans la situation d'appel sont systématiquement anonymisés." },
    ],
  },
  "/services/rapport-de-stage": {
    title: "Rédaction rapport de stage | Rédacteur Mémoire 30 €/page",
    description:
      "Aide à la rédaction de votre rapport de stage : présentation de l'entreprise, missions, analyse, bilan de compétences. Tous niveaux, 30 €/page.",
    h1: "Rédaction de rapport de stage : du BTS au Master 2",
    intro: [
      "Le rapport de stage est l'exercice incontournable du parcours universitaire : il sanctionne votre capacité à observer une organisation, à décrire vos missions, à mobiliser vos savoirs académiques pour analyser une problématique professionnelle, et à formuler un bilan réflexif sur vos compétences. Rédacteur Mémoire accompagne tous les niveaux : BTS, BUT, Licence, Licence professionnelle, Bachelor, Master 1, Master 2, école de commerce ou d'ingénieurs.",
      "Le format varie selon votre niveau : 15 à 25 pages pour un BTS ou un BUT, 30 à 50 pages pour une Licence, 60 à 100 pages pour un Master ou une école de commerce. La structure classique inclut une présentation de l'entreprise (secteur, organigramme, positionnement), une description des missions, une analyse théorique d'une problématique rencontrée et un bilan personnel.",
      "Tarif unique de 30 €/page (250 mots), incluant recherches, rédaction, mise en forme aux normes de votre établissement et rapport anti-plagiat. Pour un rapport de stage Master de 80 pages, comptez 2 400 €. Devis personnalisé en 24 heures par WhatsApp ou e-mail.",
    ],
    methodology: [
      { title: "Cadrage du stage et de la problématique", body: "Nous reprenons votre cahier des charges et identifions la problématique transversale qui structurera l'analyse théorique du rapport." },
      { title: "Présentation de l'entreprise", body: "Nous rédigeons la partie descriptive : secteur, historique, organisation, positionnement stratégique, chiffres clés, équipe d'accueil." },
      { title: "Description des missions", body: "Nous structurons la description de vos activités par projet ou par compétence, en mobilisant le vocabulaire métier approprié." },
      { title: "Analyse théorique de la problématique", body: "Nous bâtissons un cadre conceptuel et analysons une question de fond observée pendant le stage (qualité de service, transformation digitale, marque employeur, conduite du changement, etc.)." },
      { title: "Bilan de compétences et perspectives", body: "Nous rédigeons votre auto-évaluation, l'analyse réflexive sur les compétences acquises et le projet professionnel post-stage." },
    ],
    tips: [
      { title: "Notez tout pendant le stage", body: "Un journal de bord quotidien (situations vécues, personnes rencontrées, livrables produits) facilite énormément la rédaction ensuite." },
      { title: "Faites valider le plan par votre tuteur école", body: "Avant de rédiger, soumettez un plan détaillé : cela évite des refontes coûteuses en fin de rapport." },
      { title: "Trouvez une problématique transversale", body: "Le rapport n'est pas qu'une description : il doit comporter une analyse théorique d'une question observée en entreprise." },
      { title: "Soignez l'orthographe et la mise en forme", body: "Une mise en page professionnelle (page de garde, sommaire automatique, pagination, notes de bas de page) compte dans la note finale." },
    ],
    faqs: [
      { q: "Quels niveaux acceptez-vous ?", a: "BTS, BUT, Licence, Licence professionnelle, Bachelor, Master 1, Master 2, école de commerce, école d'ingénieurs, MBA, Mastère spécialisé." },
      { q: "Combien coûte un rapport de stage ?", a: "30 €/page (250 mots). BTS 25 pages : 750 €. Master 80 pages : 2 400 €. Devis précis selon votre cahier des charges." },
      { q: "Quel est le délai de rédaction ?", a: "2 à 4 semaines selon le volume. Nous livrons partie par partie pour vous permettre de soumettre à votre tuteur école." },
      { q: "Travaillez-vous tous les secteurs ?", a: "Oui : finance, marketing, RH, audit, conseil, communication, industrie, ingénierie, santé, social, éducation, hôtellerie-restauration, etc." },
      { q: "Comment se passe la confidentialité de l'entreprise ?", a: "Les noms d'entreprise et de collaborateurs peuvent être anonymisés. Un NDA peut être signé entre vous et nous à votre demande." },
    ],
  },
  "/services/article-scientifique": {
    title: "Rédaction article scientifique publication revue | 30 €/page",
    description:
      "Aide à la rédaction d'article scientifique destiné à publication : revue classée CNRS, FNEGE, Scopus, PubMed. Format IMRaD, normes Vancouver/APA.",
    h1: "Rédaction d'article scientifique pour publication en revue",
    intro: [
      "L'article scientifique est le format de référence pour diffuser une recherche originale dans une revue à comité de lecture. Il obéit à des règles strictes : format IMRaD (Introduction, Methods, Results, And Discussion), nombre de mots limité (généralement 6 000 à 10 000 mots), structure des références (APA 7, Vancouver, Harvard, Chicago selon la revue), respect des consignes éditoriales (cover letter, highlights, graphical abstract).",
      "Rédacteur Mémoire accompagne les doctorants, post-doctorants, enseignants-chercheurs et professionnels qui souhaitent publier dans des revues francophones (Cairn, Persée, Érudit) ou internationales indexées Scopus, Web of Science, PubMed, ABS, ABDC, ou classées CNRS, FNEGE, HCERES. Nos rédacteurs sont docteurs (PhD) dans la discipline visée et maîtrisent les codes des principales revues.",
      "Tarif de 30 € par page (250 mots). Un article complet de 25 à 35 pages représente 750 € à 1 050 €. Nous prenons également en charge la relecture par un docteur, la traduction français-anglais par un locuteur natif, et la mise aux normes éditoriales d'une revue cible. Devis sous 24 heures.",
    ],
    methodology: [
      { title: "Choix de la revue cible et lecture des consignes", body: "Avant la rédaction, nous identifions ensemble la revue la plus pertinente (positionnement, audience, facteur d'impact, taux d'acceptation) et nous étudions les instructions aux auteurs." },
      { title: "Structuration IMRaD", body: "Nous bâtissons la structure : Introduction (gap dans la littérature et contribution), Méthodologie (design et collecte), Résultats (tableaux et figures), Discussion (apports et limites)." },
      { title: "Revue de littérature ciblée", body: "Contrairement au mémoire, la revue de littérature d'un article doit être stratégique : 30 à 50 références ciblées sur la conversation académique précise dans laquelle s'insère l'article." },
      { title: "Rédaction et révision linguistique", body: "Nous rédigeons en respectant les standards de la revue : ton académique, voix passive si requise, abréviations contrôlées, références au format demandé." },
      { title: "Réponse aux reviewers", body: "Si l'article reçoit une décision de révision majeure ou mineure, nous vous aidons à formuler une lettre de réponse argumentée et à intégrer les modifications demandées." },
    ],
    tips: [
      { title: "Ciblez la bonne revue dès le départ", body: "Une soumission mal ciblée mène à un rejet immédiat. Étudiez le scope, le facteur d'impact et le ton éditorial avant de rédiger." },
      { title: "Soignez l'abstract", body: "L'abstract de 150 à 250 mots est lu par 100 % des reviewers et 90 % des lecteurs. C'est votre première chance de convaincre." },
      { title: "Respectez la limite de mots", body: "Dépasser de 10 % la limite éditoriale est rédhibitoire. Coupez sans pitié les phrases redondantes." },
      { title: "Préparez-vous à plusieurs cycles de révision", body: "Compter 6 à 18 mois entre soumission et publication, avec souvent 2 à 3 cycles de révision avant acceptation." },
    ],
    faqs: [
      { q: "Quelles revues couvrez-vous ?", a: "Revues francophones (Revue Française de Gestion, M@n@gement, Recherche en Soins Infirmiers, etc.) et internationales (Journal of Business Ethics, Strategic Management Journal, Academy of Management Journal, etc.)." },
      { q: "Pouvez-vous écrire directement en anglais ?", a: "Oui. Nous disposons de rédacteurs bilingues PhD et de relecteurs natifs anglophones pour les soumissions internationales." },
      { q: "Combien coûte un article scientifique complet ?", a: "30 € par page. Un article de 30 pages revient à 900 €. La traduction et la relecture par natif sont facturées séparément." },
      { q: "Combien de temps pour rédiger un article ?", a: "3 à 6 semaines pour la première version, selon le degré de finalisation de vos données et de votre cadre théorique." },
      { q: "Garantissez-vous l'acceptation par la revue ?", a: "Non, aucune entreprise sérieuse ne peut le garantir : la décision appartient au comité éditorial. Nous maximisons vos chances par la rigueur du travail." },
    ],
  },
  "/tarifs": {
    title: "Tarifs : 30 €/page pour la rédaction de votre mémoire",
    description:
      "Tarification claire : 30 € par page pour rédaction de mémoire, thèse, VAE. Devis gratuit en moins de 24h. Paiement sécurisé, satisfaction garantie.",
  },
  "/a-propos": {
    title: "À propos — Babacar Ndiaye, expert rédaction académique",
    description:
      "Babacar Ndiaye fonde Rédacteur Mémoire avec une équipe de rédacteurs diplômés Master/Doctorat. Plus de 15 ans d'accompagnement d'étudiants francophones.",
  },
  "/guide-memoire-master": {
    title: "Guide complet : rédiger un mémoire de Master en 2026",
    description:
      "Méthodologie pas à pas : choisir le sujet, problématique, plan, revue de littérature, méthodologie, soutenance. Guide gratuit Rédacteur Mémoire.",
  },
  "/guide-tfe-infirmier": {
    title: "Guide TFE infirmier 2026 : méthodologie complète",
    description:
      "Travail de fin d'études infirmier : choisir le thème, cadre conceptuel, démarche de soin, analyse réflexive, soutenance. Guide pratique 100 % gratuit.",
  },
  "/guide-vae": {
    title: "Guide VAE 2026 : Livret 1, Livret 2, jury — tout savoir",
    description:
      "Comment réussir sa Validation des Acquis de l'Expérience : recevabilité, dossier expérience, soutenance. Conseils d'experts pour décrocher votre diplôme.",
  },
  "/guide-soutenance": {
    title: "Guide soutenance de mémoire : préparation, questions, jury",
    description:
      "Préparer sa soutenance orale : structure de la présentation, questions jury fréquentes, gestion du stress. Méthode complète Rédacteur Mémoire.",
  },
  "/guide-these-doctorat": {
    title: "Guide thèse de doctorat : tout savoir sur l'épreuve",
    description:
      "Rédiger une thèse de doctorat : problématique, état de l'art, méthodologie, soutenance. Conseils pour tenir le marathon doctoral.",
  },
  "/temoignages": {
    title: "Témoignages d'étudiants accompagnés par Rédacteur Mémoire",
    description:
      "Lisez les retours d'étudiants en Master, Doctorat, VAE qui ont obtenu leur diplôme grâce à notre accompagnement. Notes 16-18/20 récurrentes.",
  },
  "/pourquoi-nous-choisir": {
    title: "Pourquoi choisir Rédacteur Mémoire ? Comparatif détaillé",
    description:
      "Comparez Rédacteur Mémoire à la concurrence : tarif 30 €/page, rédacteurs diplômés, zéro plagiat (Compilatio+Turnitin), confidentialité totale.",
  },
  "/glossaire": {
    title: "Glossaire mémoire & thèse : termes académiques expliqués",
    description:
      "Définitions claires des termes utilisés en rédaction académique : abstract, problématique, hypothèse, état de l'art, paradigme épistémologique…",
  },
  "/blog": {
    title: "Blog Rédacteur Mémoire — Conseils méthodologie & rédaction",
    description:
      "Articles d'experts pour rédiger mémoire, thèse, TFE, VAE : méthodologie, plan, problématique, sources, soutenance. Mis à jour 2026.",
  },
  "/contact": {
    title: "Contact — Devis gratuit pour votre mémoire en 24h",
    description:
      "Contactez Rédacteur Mémoire par WhatsApp (+33 6 61 95 64 95) ou email pour un devis gratuit. Réponse sous 24h, accompagnement immédiat.",
  },
  "/videos": {
    title: "Vidéos méthodologie mémoire & thèse | Rédacteur Mémoire",
    description:
      "Bibliothèque de vidéos pédagogiques sur la rédaction de mémoire, thèse, TFE et VAE. Méthodologie, conseils pratiques, exemples concrets.",
  },
  "/plan-du-site": {
    title: "Plan du site Rédacteur Mémoire",
    description:
      "Toutes les pages du site Rédacteur Mémoire : services, guides, articles de blog, pages par ville et par école. Navigation facilitée.",
  },
  "/faq": {
    title: "FAQ — Questions fréquentes sur la rédaction de mémoire",
    description:
      "Réponses aux questions : tarif, délais, confidentialité, garantie anti-plagiat, modalités de paiement. Tout sur Rédacteur Mémoire.",
  },
  "/statistiques-redaction-memoire": {
    title: "Statistiques rédaction de mémoire en France & francophonie",
    description:
      "Chiffres clés : nombre d'étudiants en Master, taux de soutenance, durée moyenne de rédaction, salaire post-diplôme. Données 2026.",
  },

  // Pages mémoire spécialisées (composants React dédiés)
  "/memoire-dscg": {
    title: "Rédaction Mémoire DSCG : aide expert 30 €/page",
    description:
      "Aide rédaction Mémoire DSCG (UE 7) : démarche professionnelle, problématique, analyse. Rédacteurs experts comptables. 30 €/page.",
  },
  "/memoire-dec": {
    title: "Rédaction Mémoire DEC : aide expert pour expertise comptable",
    description:
      "Accompagnement Mémoire DEC (Diplôme d'Expertise Comptable) : sujet, mission, démarche méthodologique. Rédacteurs spécialisés. 30 €/page.",
  },
  "/memoire-finance": {
    title: "Mémoire Finance : rédaction par experts financiers",
    description:
      "Rédaction de mémoire en finance : finance d'entreprise, marchés, banque, fintech. Rédacteurs Master Finance / CFA. 30 €/page.",
  },
  "/memoire-marketing": {
    title: "Mémoire Marketing : rédaction par experts marketing digital",
    description:
      "Aide rédaction mémoire marketing : digital, social media, B2B, neuromarketing. Rédacteurs Master Marketing. 30 €/page.",
  },
  "/memoire-psychologie": {
    title: "Mémoire Psychologie : rédaction Master 1 & Master 2",
    description:
      "Accompagnement mémoire de psychologie (clinique, cognitive, sociale, travail). Rédacteurs Master Psychologie. 30 €/page.",
  },
  "/memoire-management": {
    title: "Mémoire Management : rédaction Master & MBA",
    description:
      "Aide rédaction mémoire de management : stratégie, RH, organisation, leadership. Rédacteurs Master Management. 30 €/page.",
  },
  "/memoire-educateur-specialise": {
    title: "Mémoire Éducateur Spécialisé (DEES) : accompagnement",
    description:
      "Rédaction mémoire DEES (Diplôme d'État d'Éducateur Spécialisé) : pratique professionnelle, public, projet éducatif. 30 €/page.",
  },
  "/memoire-rh": {
    title: "Mémoire Ressources Humaines : rédaction Master RH",
    description:
      "Rédaction mémoire RH : recrutement, GPEC, QVT, formation, talent management. Rédacteurs Master RH. 30 €/page.",
  },
  "/tfe-infirmier": {
    title: "TFE Infirmier : aide rédaction travail de fin d'études",
    description:
      "Accompagnement TFE infirmier (IFSI) : démarche de soin, cadre conceptuel, analyse réflexive. Rédacteurs ex-cadres de santé. 30 €/page.",
  },
  "/memoire-communication": {
    title: "Mémoire Communication : rédaction Master Com",
    description:
      "Aide rédaction mémoire en communication : corporate, digitale, événementielle, RP. Rédacteurs Master Com. 30 €/page.",
  },
  "/rapport-de-stage": {
    title: "Rédaction Rapport de Stage : Licence, Master, BTS",
    description:
      "Aide rédaction rapport de stage (Licence, Master, BTS, DUT) : présentation, missions, analyse, conclusion. 30 €/page.",
  },
  "/article-scientifique": {
    title: "Rédaction Article Scientifique : publication revue à comité",
    description:
      "Accompagnement rédaction article scientifique (IMRaD) pour publication revue à comité de lecture. Mise au format APA, Vancouver. 30 €/page.",
  },
  "/vae": {
    title: "VAE — Validation des Acquis de l'Expérience : rédaction Livret 1 & 2",
    description:
      "Aide rédaction Livret 1 et Livret 2 VAE pour tous diplômes : DEAES, DEES, Master, BTS. Préparation jury VAE. 30 €/page.",
  },
  "/powerpoint-soutenance": {
    title: "PowerPoint Soutenance Mémoire : création par experts",
    description:
      "Création PowerPoint pour votre soutenance de mémoire : design pro, structure claire, animations. Forfait dès 90 €.",
  },
  "/pitch-soutenance": {
    title: "Pitch Soutenance : rédaction du discours oral",
    description:
      "Rédaction du pitch de soutenance (10-20 min) : accroche, problématique, méthode, résultats, conclusion. Forfait dès 90 €.",
  },
  "/coaching-soutenance": {
    title: "Coaching Soutenance Mémoire : préparation orale individuelle",
    description:
      "Coaching individuel pour soutenance : simulation jury, gestion stress, questions pièges, posture. Séance dès 60 €.",
  },
  "/mentions-legales": {
    title: "Mentions légales | Rédacteur Mémoire",
    description: "Mentions légales du site Rédacteur Mémoire — éditeur, hébergeur, RGPD.",
  },
  "/cgv": {
    title: "Conditions Générales de Vente | Rédacteur Mémoire",
    description: "CGV : tarifs, modalités de paiement, délais, droit de rétractation, confidentialité.",
  },
  "/politique-de-confidentialite": {
    title: "Politique de confidentialité | Rédacteur Mémoire",
    description: "Traitement de vos données personnelles selon le RGPD. Aucune donnée revendue, confidentialité totale garantie.",
  },

  // Pages pays dédiées
  "/redaction-memoire-france": {
    title: "Rédaction de Mémoire en France — 30 €/page",
    description: "Aide rédaction mémoire pour les étudiants en France : Paris, Lyon, Marseille, Toulouse, Bordeaux. Toutes universités. 30 €/page.",
  },
  "/redaction-memoire-belgique": {
    title: "Rédaction de Mémoire en Belgique — UCLouvain, ULB, Liège",
    description: "Aide mémoire en Belgique pour étudiants UCLouvain, ULB, Université de Liège, UNamur. Normes belges respectées. 30 €/page.",
  },
  "/redaction-memoire-suisse": {
    title: "Rédaction de Mémoire en Suisse — UNIGE, UNIL, UNIFR",
    description: "Aide rédaction mémoire en Suisse : Genève, Lausanne, Fribourg, Neuchâtel. Universités UNIGE, UNIL, UNIFR. 30 €/page.",
  },
  "/redaction-memoire-canada": {
    title: "Rédaction de Mémoire au Canada (Québec) — UQAM, UdeM, Laval",
    description: "Aide mémoire pour étudiants au Québec : UQAM, Université de Montréal, Laval, Sherbrooke. Normes APA. 30 €/page.",
  },
  "/redaction-memoire-luxembourg": {
    title: "Rédaction de Mémoire au Luxembourg — Université du Luxembourg",
    description: "Aide mémoire au Luxembourg pour les étudiants de l'Université du Luxembourg (Esch-Belval). 30 €/page.",
  },
  "/redaction-memoire-cote-ivoire": {
    title: "Rédaction de Mémoire en Côte d'Ivoire — UFHB, UAO",
    description: "Aide mémoire pour étudiants ivoiriens : UFHB Abidjan, UAO Bouaké, INPHB. 30 €/page.",
  },
  "/redaction-memoire-senegal": {
    title: "Rédaction de Mémoire au Sénégal — UCAD, Gaston Berger",
    description: "Aide mémoire pour étudiants sénégalais : UCAD Dakar, Université Gaston Berger Saint-Louis. 30 €/page.",
  },
  "/redaction-memoire-guinee": {
    title: "Rédaction de Mémoire en Guinée — UGANC, UGLC-SC",
    description: "Aide mémoire pour étudiants guinéens : Université Gamal Abdel Nasser Conakry, UGLC-SC. 30 €/page.",
  },
  "/redaction-memoire-mali": {
    title: "Rédaction de Mémoire au Mali — USTTB, USJPB",
    description: "Aide mémoire pour étudiants maliens : USTTB Bamako, USJPB. 30 €/page.",
  },
  "/redaction-memoire-usa": {
    title: "Rédaction de Mémoire aux USA (étudiants francophones)",
    description: "Aide rédaction mémoire en français pour les étudiants francophones aux États-Unis. Normes APA. 30 €/page.",
  },
  "/redaction-memoire-monaco": {
    title: "Rédaction de Mémoire à Monaco — IUM, étudiants monégasques",
    description: "Aide mémoire à Monaco pour les étudiants de l'International University of Monaco et programmes francophones. 30 €/page.",
  },

  // Articles de blog statiques (composants React dédiés — pas de JSON)
  "/blog/comment-structurer-memoire-master": {
    title: "Comment structurer parfaitement son mémoire de Master",
    description: "Plan type d'un mémoire de Master : introduction, revue de littérature, méthodologie, résultats, discussion, conclusion. Exemples concrets.",
  },
  "/blog/normes-apa-guide-complet": {
    title: "Normes APA : guide complet pour citer vos sources",
    description: "Maîtrisez les normes APA 7e édition : citations dans le texte, bibliographie, références électroniques. Exemples pratiques.",
  },
  "/blog/comment-reussir-soutenance-these": {
    title: "Comment réussir sa soutenance de thèse : guide étape par étape",
    description: "Préparer sa soutenance de thèse : structure, présentation, questions jury, gestion du stress. Méthodologie complète.",
  },
  "/blog/eviter-plagiat-memoire": {
    title: "Éviter le plagiat dans votre mémoire : guide pratique",
    description: "Comment éviter le plagiat involontaire : paraphrase, citation, gestion des sources. Tests Compilatio et Turnitin expliqués.",
  },

  "/vae-educateur-specialise": {
      title: "VAE Éducateur Spécialisé (DEES) : livret 2, méthode et exemples | Rédacteur Mémoire",
      description: "La VAE du Diplôme d'État d'Éducateur Spécialisé permet de valider trois années d'expérience auprès de publics fragilisés. Ce guide détaille la recevabilité, la rédaction du livret 2 et l'entretien avec le jury.",
      h1: "VAE Éducateur Spécialisé (DEES) : livret 2, méthode et exemples",
      intro: [
        "La VAE du Diplôme d'État d'Éducateur Spécialisé permet de valider trois années d'expérience auprès de publics fragilisés. Ce guide détaille la recevabilité, la rédaction du livret 2 et l'entretien avec le jury.",
      ],
      faqs: [
        { q: "Combien de temps faut-il pour faire une VAE d'éducateur spécialisé ?", a: "En moyenne, comptez entre douze et dix-huit mois entre la recevabilité et le passage devant le jury, dont six mois à un an pour rédiger le livret 2 en parallèle d'une activité professionnelle." },
      { q: "Quelle expérience est exigée pour la recevabilité ?", a: "Il faut justifier d'au moins un an d'expérience (1607 heures), salariée, non salariée ou bénévole, en rapport direct avec les activités d'un éducateur spécialisé." },
      { q: "Combien de situations professionnelles décrire dans le livret 2 ?", a: "Il n'existe pas de nombre figé, mais on retient généralement quelques situations significatives (souvent trois à cinq) permettant de couvrir l'ensemble des domaines de compétences." },
      { q: "Que se passe-t-il en cas de validation partielle ?", a: "Vous conservez le bénéfice des domaines de compétences validés et disposez d'un délai pour compléter les domaines manquants, par une nouvelle expérience ou un complément de formation." },
      { q: "Peut-on se faire aider pour rédiger le livret 2 ?", a: "Oui, l'accompagnement est même recommandé. Un accompagnateur ou un rédacteur vous aide à structurer et formuler votre expérience, à condition de respecter fidèlement votre vécu professionnel." }
      ],
    },

  "/vae-moniteur-educateur": {
      title: "VAE Moniteur Éducateur (DEME) : réussir son livret 2 | Rédacteur Mémoire",
      description: "La VAE du Diplôme d'État de Moniteur Éducateur valorise une expérience d'accompagnement au quotidien. Ce guide explique les fonctions du ME, la rédaction du livret 2 et l'entretien.",
      h1: "VAE Moniteur Éducateur (DEME) : réussir son livret 2",
      intro: [
        "La VAE du Diplôme d'État de Moniteur Éducateur valorise une expérience d'accompagnement au quotidien. Ce guide explique les fonctions du ME, la rédaction du livret 2 et l'entretien.",
      ],
      faqs: [
        { q: "Quelle est la différence entre la VAE de ME et celle d'éducateur spécialisé ?", a: "Le DEME (niveau 4) est centré sur l'accompagnement au quotidien et la participation au projet, tandis que le DEES (niveau 6) met l'accent sur la conception et la conduite de projets éducatifs." },
      { q: "Combien d'heures d'expérience faut-il pour être recevable ?", a: "Il faut justifier d'au moins un an d'expérience, soit 1607 heures, en rapport direct avec les fonctions de moniteur éducateur, salariées, non salariées ou bénévoles." },
      { q: "Combien de situations décrire dans le livret 2 du DEME ?", a: "Il n'y a pas de nombre figé, mais quelques situations significatives (souvent trois à cinq) suffisent si elles permettent de couvrir l'ensemble des domaines de compétences." },
      { q: "Que faire en cas de validation partielle ?", a: "Vous conservez les domaines de compétences validés et disposez d'un délai pour compléter ceux qui manquent, par une nouvelle expérience ou un complément de formation." },
      { q: "Peut-on être accompagné pour rédiger le livret 2 ?", a: "Oui. Un accompagnement aide à structurer et formuler votre expérience. Il doit toujours rester fidèle à votre vécu réel, car le jury vérifie que vous êtes bien l'auteur du dossier." }
      ],
    },

  "/vae-petite-enfance": {
      title: "VAE Petite Enfance : CAP AEPE, EJE et auxiliaire de puériculture | Rédacteur Mémoire",
      description: "Plusieurs diplômes de la petite enfance sont accessibles par la VAE. Ce guide compare le CAP AEPE, le DEEJE et le diplôme d'auxiliaire de puériculture, et détaille la rédaction du livret 2.",
      h1: "VAE Petite Enfance : CAP AEPE, EJE et auxiliaire de puériculture",
      intro: [
        "Plusieurs diplômes de la petite enfance sont accessibles par la VAE. Ce guide compare le CAP AEPE, le DEEJE et le diplôme d'auxiliaire de puériculture, et détaille la rédaction du livret 2.",
      ],
      faqs: [
        { q: "Quel diplôme petite enfance choisir en VAE ?", a: "Le CAP AEPE convient aux fonctions d'accueil et de soin du quotidien, le DEEJE aux fonctions d'encadrement et de conception de projet, et le DEAP aux missions soignantes auprès du jeune enfant. Le choix dépend de votre expérience réelle." },
      { q: "L'expérience de garde à domicile compte-t-elle pour la VAE ?", a: "Oui, la garde d'enfants à domicile ou l'activité d'assistante maternelle agréée peut être prise en compte, à condition de fournir des justificatifs (attestations d'emploi, agrément, bulletins)." },
      { q: "Faut-il passer les épreuves générales du CAP AEPE ?", a: "La VAE valide la partie professionnelle. Les unités d'enseignement général peuvent être exigées selon votre situation, sauf dispense au titre d'un diplôme déjà obtenu. Vérifiez ce point dès le départ." },
      { q: "Combien de temps prend une VAE petite enfance ?", a: "Comptez en moyenne douze à dix-huit mois entre la recevabilité et le jury, dont plusieurs mois pour rédiger le livret 2 en parallèle d'une activité professionnelle." },
      { q: "Peut-on se faire aider pour le livret 2 ?", a: "Oui, un accompagnement aide à structurer et formuler votre expérience. Il doit rester fidèle à votre vécu, car le jury vérifie en entretien que vous êtes l'auteur du dossier." }
      ],
    },

  "/vae-aide-soignant": {
      title: "VAE Aide-Soignant (DEAS) : livret 2 et blocs de compétences | Rédacteur Mémoire",
      description: "La VAE du Diplôme d'État d'Aide-Soignant permet de valider une expérience de soins. Ce guide détaille la réforme par blocs, les situations à décrire et la rédaction du livret 2.",
      h1: "VAE Aide-Soignant (DEAS) : livret 2 et blocs de compétences",
      intro: [
        "La VAE du Diplôme d'État d'Aide-Soignant permet de valider une expérience de soins. Ce guide détaille la réforme par blocs, les situations à décrire et la rédaction du livret 2.",
      ],
      faqs: [
        { q: "Qui peut prétendre à la VAE aide-soignant ?", a: "Toute personne justifiant d'au moins un an d'expérience (1607 heures) comportant une réelle dimension de soin et d'accompagnement : agents en EHPAD, auxiliaires de vie, agents hospitaliers exerçant des soins, intervenants à domicile." },
      { q: "Qu'est-ce que la validation par blocs change ?", a: "Le diplôme rénové est découpé en blocs de compétences. Le jury peut valider tout ou partie des blocs ; vous conservez les blocs acquis et complétez les autres ultérieurement." },
      { q: "Un poste d'agent de service compte-t-il pour la recevabilité ?", a: "Cela dépend du contenu réel du poste. Une activité centrée uniquement sur le ménage peut être jugée insuffisante ; il faut démontrer un accompagnement direct et des soins à la personne." },
      { q: "Combien de situations décrire dans le livret 2 ?", a: "Il n'y a pas de nombre figé, mais quelques situations variées suffisent si elles permettent de couvrir l'ensemble des blocs de compétences du diplôme." },
      { q: "Peut-on être accompagné pour rédiger le livret 2 ?", a: "Oui, l'accompagnement aide à structurer et formuler votre expérience de soin. Il doit rester fidèle à votre vécu, car le jury vérifie en entretien que vous êtes l'auteur du dossier." }
      ],
    },

  "/memoire-fle": {
      title: "Mémoire FLE : méthodologie, problématique et exemples | Rédacteur Mémoire",
      description: "Le mémoire de Master FLE articule didactique des langues et travail de terrain. Ce guide détaille la problématique, le cadre théorique, le recueil de données et l'analyse.",
      h1: "Mémoire FLE : méthodologie, problématique et exemples",
      intro: [
        "Le mémoire de Master FLE articule didactique des langues et travail de terrain. Ce guide détaille la problématique, le cadre théorique, le recueil de données et l'analyse.",
      ],
      faqs: [
        { q: "Quelle est la longueur d'un mémoire de Master FLE ?", a: "Elle varie selon les universités, généralement entre 60 et 100 pages hors annexes. Vérifiez toujours les consignes précises de votre formation et de votre directeur de mémoire." },
      { q: "Peut-on faire un mémoire FLE à partir de son stage ?", a: "Oui, le stage est un terrain fréquent et pratique. Il faut toutefois adopter une posture de chercheur, distincte de celle de praticien, pour analyser le terrain avec recul plutôt que de le décrire." },
      { q: "Faut-il une démarche qualitative ou quantitative ?", a: "La plupart des mémoires FLE sont qualitatifs ou mixtes, car ils cherchent à comprendre des phénomènes d'enseignement-apprentissage. Le choix dépend de votre problématique et de votre terrain." },
      { q: "Quels auteurs mobiliser dans le cadre théorique ?", a: "Cela dépend du sujet, mais on s'appuie souvent sur le CECRL et l'approche actionnelle, les travaux sur l'acquisition des langues, la perspective interculturelle et la sociolinguistique du plurilinguisme." },
      { q: "Comment gérer l'éthique du recueil de données ?", a: "Informez les participants, recueillez leur consentement, anonymisez les données et protégez-les. Pour les mineurs, l'autorisation des responsables légaux est requise. Précisez ces précautions dans la méthodologie." }
      ],
    },

  "/tfe-infirmier-exemple": {
      title: "Exemple de TFE infirmier : structure commentée et bonnes pratiques | Rédacteur Mémoire",
      description: "Plutôt que de recopier un travail existant, mieux vaut comprendre la logique d'un TFE réussi. Cette trame commentée détaille chaque partie attendue par les IFSI, avec des extraits-types à adapter à votre propre situation de soins.",
      h1: "Exemple de TFE infirmier : structure commentée et bonnes pratiques",
      intro: [
        "Plutôt que de recopier un travail existant, mieux vaut comprendre la logique d'un TFE réussi. Cette trame commentée détaille chaque partie attendue par les IFSI, avec des extraits-types à adapter à votre propre situation de soins.",
      ],
      faqs: [
        { q: "Puis-je télécharger un exemple de TFE infirmier complet et gratuit ?", a: "Des TFE complets circulent en ligne, mais les utiliser est risqué : les IFSI passent les travaux dans des logiciels anti-plagiat qui détectent les copies. Mieux vaut s'inspirer de la structure et rédiger un travail original à partir de votre propre situation de stage." },
      { q: "Combien de pages doit faire un TFE infirmier ?", a: "La fourchette habituelle se situe entre 40 et 80 pages, annexes incluses. Chaque IFSI fixe ses propres bornes dans sa charte de présentation. La densité du raisonnement compte davantage que le nombre de pages." },
      { q: "Quelle est la partie la plus importante d'un TFE ?", a: "L'analyse des données est généralement la plus valorisée car elle démontre votre capacité réflexive. Elle doit croiser les propos recueillis avec le cadre conceptuel, et non se contenter de résumer les entretiens." },
      { q: "Quelle différence entre situation d'appel et problématique ?", a: "La situation d'appel est le récit factuel d'une scène vécue en stage. La problématique est le raisonnement qui transforme cette scène en question de recherche, en passant par les étonnements et la question de départ." },
      { q: "Dois-je interroger des patients pour mon enquête ?", a: "Non, l'enquête de TFE se mène presque toujours auprès de professionnels (infirmiers, cadres), pas de patients, pour des raisons éthiques et réglementaires. L'entretien semi-directif auprès de quelques IDE est l'outil le plus fréquent." }
      ],
    },

  "/tfe-infirmier-sujet": {
      title: "Sujet de TFE infirmier : idées, thèmes et comment choisir | Rédacteur Mémoire",
      description: "Le choix du sujet conditionne la réussite de tout le TFE. Cette page présente les grandes familles de thèmes infirmiers, les critères pour évaluer un sujet et une méthode pratique pour passer d'une idée vague à une question travaillable.",
      h1: "Sujet de TFE infirmier : idées, thèmes et comment choisir",
      intro: [
        "Le choix du sujet conditionne la réussite de tout le TFE. Cette page présente les grandes familles de thèmes infirmiers, les critères pour évaluer un sujet et une méthode pratique pour passer d'une idée vague à une question travaillable.",
      ],
      faqs: [
        { q: "Quels sont les sujets de TFE infirmier les plus faciles ?", a: "Aucun sujet n'est « facile » dans l'absolu, mais les sujets ancrés dans une situation vécue, bien documentés et explorables auprès de professionnels sont les plus accessibles. Les thèmes liés à la relation soignant-soigné offrent souvent un bon équilibre." },
      { q: "Puis-je changer de sujet en cours de TFE ?", a: "Oui, tant que vous n'avez pas trop avancé. Mieux vaut changer tôt si vous constatez que votre sujet est inexploitable plutôt que de vous obstiner. Au-delà du cadre conceptuel rédigé, un changement devient coûteux en temps." },
      { q: "Le sujet doit-il être original ?", a: "L'originalité n'est pas un critère du TFE. Ce qui compte, c'est la singularité de votre cheminement à partir de votre situation. Un thème classique comme le refus de soin peut donner un excellent travail s'il est bien problématisé." },
      { q: "Combien de concepts mon sujet doit-il mobiliser ?", a: "En général deux à quatre concepts clés. En dessous, le cadre conceptuel manque de matière ; au-delà, vous risquez la dispersion. Le sujet doit permettre d'identifier clairement ces concepts dès le départ." },
      { q: "Mon sujet peut-il porter sur un soin technique ?", a: "Un soin technique peut être un point de départ, mais le sujet doit s'orienter vers une dimension réflexive : la relation, la posture, l'éthique ou les représentations. Un TFE purement technique ne répond pas aux attentes des sciences infirmières." }
      ],
    },

  "/tfe-infirmier-problematique": {
      title: "Problématique de TFE infirmier : de la situation d'appel à la question de recherche | Rédacteur Mémoire",
      description: "La problématique est le pivot du TFE : elle relie une scène clinique vécue à une véritable question de recherche. Cette page détaille la méthode de l'entonnoir, la distinction entre question de départ et question de recherche, et la formulation de l'hypothèse.",
      h1: "Problématique de TFE infirmier : de la situation d'appel à la question de recherche",
      intro: [
        "La problématique est le pivot du TFE : elle relie une scène clinique vécue à une véritable question de recherche. Cette page détaille la méthode de l'entonnoir, la distinction entre question de départ et question de recherche, et la formulation de l'hypothèse.",
      ],
      faqs: [
        { q: "Quelle différence entre question de départ et question de recherche ?", a: "La question de départ est provisoire et oriente le cadre conceptuel. La question de recherche est sa version affinée, enrichie par les concepts explorés. Elle est plus précise et théoriquement outillée." },
      { q: "Mon TFE doit-il obligatoirement comporter une hypothèse ?", a: "Pas toujours. Les démarches qualitatives exploratoires se limitent souvent à une question de recherche. Certaines IFSI demandent néanmoins une hypothèse. Vérifiez la charte de votre institut et les attentes de votre guidant." },
      { q: "Comment savoir si ma problématique est trop large ?", a: "Si vous identifiez plus de quatre concepts ou si votre question pourrait s'appliquer à n'importe quel service, elle est trop large. Resserrez en précisant le contexte, la population ou la dimension étudiée." },
      { q: "Peut-on formuler la question de recherche avant le cadre conceptuel ?", a: "On formule d'abord une question de départ, puis on construit le cadre conceptuel, et c'est seulement après que la question de recherche se précise. L'ordre inverse mène souvent à une question déconnectée de la théorie." },
      { q: "Combien de temps consacrer à la problématique ?", a: "C'est l'investissement le plus rentable du TFE. Comptez plusieurs semaines d'allers-retours. Une problématique solide accélère ensuite la rédaction du cadre conceptuel, de la méthode et de l'analyse." }
      ],
    },

  "/tfe-infirmier-cadre-conceptuel": {
      title: "Cadre conceptuel d'un TFE infirmier : concepts et théories de soins | Rédacteur Mémoire",
      description: "Le cadre conceptuel est le socle théorique du TFE. Cette page explique comment sélectionner ses concepts, mobiliser les grands théoriciens des sciences infirmières et articuler la théorie avec la situation de terrain.",
      h1: "Cadre conceptuel d'un TFE infirmier : concepts et théories de soins",
      intro: [
        "Le cadre conceptuel est le socle théorique du TFE. Cette page explique comment sélectionner ses concepts, mobiliser les grands théoriciens des sciences infirmières et articuler la théorie avec la situation de terrain.",
      ],
      faqs: [
        { q: "Quelle différence entre cadre conceptuel et cadre théorique ?", a: "Les termes sont souvent employés comme synonymes en TFE infirmier. Le cadre conceptuel insiste sur la définition des concepts mobilisés, le cadre théorique sur les théories qui les sous-tendent. Dans la pratique, la plupart des IFSI les confondent." },
      { q: "Combien de concepts faut-il dans un TFE infirmier ?", a: "Deux à quatre concepts est l'idéal. Moins, le cadre manque de profondeur ; plus, il se disperse. Le nombre dépend de votre question de départ : retenez les concepts qui y répondent directement." },
      { q: "Quels auteurs citer dans un cadre conceptuel infirmier ?", a: "Les théoriciens des sciences infirmières (Watson, Hesbeen, Henderson, Collière) et des auteurs spécifiques à vos concepts (Rogers pour la relation d'aide, des références en éthique ou en psychologie). Privilégiez des sources fiables et récentes, correctement citées." },
      { q: "Comment éviter que le cadre conceptuel ressemble à un cours ?", a: "En reliant systématiquement chaque concept à votre situation d'appel et en orientant tout le développement vers votre question. Évitez d'empiler les définitions : construisez un raisonnement qui mène à l'enquête." },
      { q: "Le cadre conceptuel doit-il aboutir à une hypothèse ?", a: "Il aboutit toujours à une question de recherche affinée, et parfois à une hypothèse selon les attentes de votre IFSI. Dans tous les cas, il doit faire le pont vers la méthodologie d'enquête." }
      ],
    },

  "/tfe-infirmier-soutenance": {
      title: "Soutenance de TFE infirmier : préparation, oral et questions du jury | Rédacteur Mémoire",
      description: "La soutenance valide votre Travail de Fin d'Études et conditionne une partie de la note finale. Cette page détaille le déroulé de l'oral, la construction du support, la posture attendue, les questions types du jury et les critères d'évaluation.",
      h1: "Soutenance de TFE infirmier : préparation, oral et questions du jury",
      intro: [
        "La soutenance valide votre Travail de Fin d'Études et conditionne une partie de la note finale. Cette page détaille le déroulé de l'oral, la construction du support, la posture attendue, les questions types du jury et les critères d'évaluation.",
      ],
      faqs: [
        { q: "Combien de temps dure une soutenance de TFE infirmier ?", a: "Environ 30 minutes au total : 10 à 15 minutes d'exposé puis 15 à 20 minutes d'échange avec le jury. Les durées exactes varient selon les IFSI, vérifiez la charte de votre institut." },
      { q: "Faut-il un diaporama pour la soutenance ?", a: "La plupart des IFSI l'autorisent et le recommandent, mais ce n'est pas toujours obligatoire. S'il est utilisé, il doit rester sobre (une dizaine de diapositives) et soutenir votre propos sans être lu mot à mot." },
      { q: "Que faire si je ne sais pas répondre à une question du jury ?", a: "Restez honnête : reconnaissez que vous n'avez pas exploré ce point, proposez une piste de réflexion ou reformulez la question. Le jury préfère une honnêteté argumentée à un bluff. Avouer une limite est valorisé." },
      { q: "Le jury peut-il poser des questions sur des points non traités ?", a: "Oui, le jury peut élargir le questionnement pour tester votre culture professionnelle et votre capacité de réflexion. Préparez-vous à discuter des prolongements possibles de votre travail et de ses limites." },
      { q: "Comment gérer le stress le jour de la soutenance ?", a: "Préparez une introduction quasi apprise par cœur, entraînez-vous à blanc plusieurs fois, respirez profondément et acceptez les silences pour réfléchir. Un entraînement chronométré devant un proche réduit fortement l'appréhension." }
      ],
    },

  "/rapport-de-stage-3eme": {
      title: "Rapport de stage 3ème : structure, exemple et conseils | Rédacteur Mémoire",
      description: "Le stage d'observation de 3ème est le premier contact des collégiens avec le monde professionnel. Ce guide détaille la structure attendue du rapport, les rubriques à renseigner et la méthode pour rédiger un document clair et personnel.",
      h1: "Rapport de stage 3ème : structure, exemple et conseils",
      intro: [
        "Le stage d'observation de 3ème est le premier contact des collégiens avec le monde professionnel. Ce guide détaille la structure attendue du rapport, les rubriques à renseigner et la méthode pour rédiger un document clair et personnel.",
      ],
      faqs: [
        { q: "Combien de pages doit faire un rapport de stage de 3ème ?", a: "En général entre dix et vingt pages, annexes comprises. La qualité du contenu prime sur la quantité : mieux vaut un rapport de douze pages bien structuré qu'un document gonflé de copier-collés." },
      { q: "Faut-il une page de garde et des remerciements ?", a: "Oui, ce sont des rubriques attendues. La page de garde identifie l'élève et l'entreprise ; les remerciements, en quelques lignes, témoignent de la politesse envers l'équipe d'accueil." },
      { q: "Comment présenter l'entreprise sans copier son site Internet ?", a: "On recueille les informations factuelles (secteur, taille, histoire) puis on les reformule avec ses propres mots. Ajouter un organigramme et quelques observations personnelles évite tout soupçon de copier-coller." },
      { q: "Que mettre dans la conclusion du rapport ?", a: "Un bilan personnel : ce que l'on a appris, ce qui a plu ou déplu, et l'effet du stage sur le projet d'orientation. L'honnêteté, même quand le métier ne correspond pas, est valorisée par le jury." },
      { q: "Y a-t-il un oral à la fin du stage de 3ème ?", a: "Très souvent, oui. Une soutenance de cinq à dix minutes devant des professeurs accompagne le rapport. Il faut préparer quelques idées fortes et s'entraîner à parler sans lire son texte." }
      ],
    },

  "/rapport-de-stage-bts": {
      title: "Rapport de stage BTS : méthodologie et attendus | Rédacteur Mémoire",
      description: "Le rapport de stage de BTS est une épreuve à part entière, évaluée à l'écrit et à l'oral. Ce guide détaille la méthodologie attendue, l'analyse des missions, le lien avec le référentiel et la préparation de la soutenance.",
      h1: "Rapport de stage BTS : méthodologie et attendus",
      intro: [
        "Le rapport de stage de BTS est une épreuve à part entière, évaluée à l'écrit et à l'oral. Ce guide détaille la méthodologie attendue, l'analyse des missions, le lien avec le référentiel et la préparation de la soutenance.",
      ],
      faqs: [
        { q: "Combien de pages doit faire un rapport de stage de BTS ?", a: "En général entre trente et cinquante pages hors annexes, mais le volume varie selon la spécialité et les consignes de l'établissement. La partie analyse des missions doit constituer le cœur du document." },
      { q: "Pourquoi relier les missions au référentiel ?", a: "Le BTS est un diplôme certifié sur la base de blocs de compétences. Rattacher chaque mission au référentiel prouve au jury que les activités attendues ont été couvertes et que le candidat comprend la logique de certification." },
      { q: "Quelle est la différence entre décrire et analyser une mission ?", a: "Décrire, c'est raconter ce qui a été fait. Analyser, c'est expliquer pourquoi, comment, avec quels résultats et quelles compétences mobilisées, puis prendre du recul. C'est l'analyse qui fait la valeur du rapport de BTS." },
      { q: "Comment se déroule l'épreuve orale ?", a: "Le candidat présente un exposé synthétique appuyé sur un diaporama, puis répond aux questions d'un jury composé d'un enseignant et souvent d'un professionnel. La durée et le format varient selon la spécialité, généralement de vingt à quarante minutes." },
      { q: "Faut-il citer ses sources dans un rapport de BTS ?", a: "Oui. Toute donnée chiffrée, analyse de marché ou information reprise d'une source externe doit être référencée. L'absence de citation expose à un soupçon de plagiat, lourdement sanctionné." }
      ],
    },

  "/rapport-de-stage-master": {
      title: "Rapport de stage Master : du descriptif à l'analyse réflexive | Rédacteur Mémoire",
      description: "En Master, le rapport de stage devient un travail d'analyse à part entière, souvent articulé autour d'une problématique professionnelle. Ce guide explique comment dépasser la description pour produire une réflexion argumentée, du M1 au M2.",
      h1: "Rapport de stage Master : du descriptif à l'analyse réflexive",
      intro: [
        "En Master, le rapport de stage devient un travail d'analyse à part entière, souvent articulé autour d'une problématique professionnelle. Ce guide explique comment dépasser la description pour produire une réflexion argumentée, du M1 au M2.",
      ],
      faqs: [
        { q: "Quelle différence entre un rapport de stage de BTS et de Master ?", a: "Le rapport de BTS analyse des missions au regard d'un référentiel de compétences. Le rapport de Master construit une problématique professionnelle, mobilise un cadre théorique et propose une analyse réflexive plus poussée, proche d'un mémoire." },
      { q: "Faut-il une problématique dans un rapport de stage de Master ?", a: "Le plus souvent, oui, surtout en M2. La problématique transforme le compte rendu en travail analytique. Elle doit émerger d'une situation observée pendant le stage et présenter un intérêt à la fois professionnel et théorique." },
      { q: "Comment articuler théorie et pratique ?", a: "En utilisant les concepts académiques comme grille de lecture des situations observées, puis en confrontant la pratique de l'entreprise aux modèles théoriques. Il s'agit de faire dialoguer les deux, pas de les juxtaposer." },
      { q: "Quelle est la longueur d'un rapport de stage de Master ?", a: "Généralement entre cinquante et quatre-vingts pages selon les exigences de la formation et le format (rapport analytique ou mémoire professionnel). La qualité de l'analyse prime toujours sur le volume." },
      { q: "Les préconisations sont-elles obligatoires ?", a: "Elles sont fortement attendues, surtout en M2. Elles montrent que l'étudiant sait dépasser l'analyse pour proposer des solutions opérationnelles, réalistes et justifiées par rapport au contexte de l'organisation." }
      ],
    },

  "/la-problematique-de-memoire": {
    title: "La problématique de mémoire : définition, méthode et exemples",
    description: "Comment formuler une problématique de mémoire solide ? Définition, étapes, exemples par discipline et erreurs à éviter pour un mémoire de Master ou une thèse.",
    h1: "La problématique de mémoire : définition, méthode et exemples",
    intro: [
      "La problématique est la colonne vertébrale de tout mémoire académique. Elle se distingue du simple sujet par sa nature interrogative, délimitée et justifiée. Ce guide détaille sa définition exacte, les étapes pour la construire pas à pas, des exemples concrets par discipline et les erreurs les plus fréquentes à éviter.",
    ],
    faqs: [
      { q: "Quelle est la différence entre une problématique et un sujet de mémoire ?", a: "Le sujet est un domaine ou un thème général. La problématique est une question de recherche précise construite sur ce sujet, formulée de façon interrogative, délimitée et justifiée par un enjeu théorique ou pratique." },
      { q: "Combien de temps faut-il pour construire une bonne problématique ?", a: "En général deux à quatre semaines de travail régulier : une à deux semaines de lecture de la littérature, puis une à deux semaines pour tester et affiner la formulation avec votre directeur de recherche." },
      { q: "La problématique doit-elle être formulée en une seule phrase ?", a: "Idéalement oui pour la lisibilité. L'essentiel est qu'elle soit explicite, repérable et mémorisable à la fin de l'introduction du mémoire." },
    ],
  },

  "/comment-elaborer-le-guide-dentretien": {
    title: "Comment élaborer un guide d'entretien pour un mémoire",
    description: "Construire un guide d'entretien solide pour un mémoire qualitatif : types d'entretiens, structure en 5 parties, formulation des questions et analyse des données.",
    h1: "Comment élaborer un guide d'entretien pour un mémoire de recherche",
    intro: [
      "Le guide d'entretien est l'outil central de la recherche qualitative. Ce guide explique comment le structurer en cinq parties, formuler des questions ouvertes efficaces, conduire les entretiens et exploiter les données recueillies dans un mémoire de Master.",
    ],
    faqs: [
      { q: "Combien de questions doit contenir un guide d'entretien ?", a: "Pour un entretien d'une heure, prévoyez cinq à huit thèmes principaux avec deux à trois questions ouvertes et autant de relances possibles par thème." },
      { q: "Faut-il enregistrer les entretiens ?", a: "Oui, l'enregistrement audio est fortement conseillé avec l'accord explicite de l'interlocuteur. Il permet une transcription fidèle et décharge le chercheur de la prise de notes exhaustive." },
      { q: "Le guide d'entretien doit-il être joint en annexe du mémoire ?", a: "Oui, c'est une exigence méthodologique quasi universelle dans les mémoires qualitatifs. Il est placé en annexe avec le formulaire de consentement et des extraits de transcription anonymisés." },
    ],
  },

  "/redaction-de-these": {
    title: "Rédaction de thèse : guide complet de la méthodologie au dépôt",
    description: "Rédiger une thèse de doctorat : choisir le directeur, structurer la thèse, mener la revue de littérature, rédiger chapitre par chapitre et préparer la soutenance.",
    h1: "Rédaction de thèse : guide complet de la méthodologie au dépôt",
    intro: [
      "Rédiger une thèse de doctorat est un projet de longue haleine qui exige méthode, rigueur et organisation. Ce guide couvre toutes les étapes : du choix du directeur de thèse et du laboratoire jusqu'à la soutenance publique et le dépôt de la version définitive.",
    ],
    faqs: [
      { q: "Combien de temps dure une thèse de doctorat en France ?", a: "Les thèses financées par contrat doctoral durent trois ans. Les thèses CIFRE ou menées en parallèle d'une activité professionnelle durent souvent quatre à six ans. La durée moyenne toutes disciplines confondues est d'environ quatre ans." },
      { q: "Quelle est la longueur habituelle d'une thèse de doctorat ?", a: "En sciences exactes, 100 à 150 pages pour une thèse sur articles. En sciences humaines et sociales, 300 à 600 pages hors annexes. En droit ou en histoire, certaines thèses dépassent 800 pages." },
      { q: "Peut-on être accompagné pour la rédaction d'une thèse ?", a: "Oui, un rédacteur académique peut intervenir sur la structuration des chapitres, la révision linguistique et la mise en forme bibliographique, à condition que le doctorant reste l'auteur intellectuel de son travail." },
    ],
  },

  "/quels-sont-les-differents-types-de-memoires": {
    title: "Les différents types de mémoires académiques en France",
    description: "Mémoire de Master, thèse de doctorat, TFE infirmier, VAE, rapport de stage : découvrez les différents types de mémoires académiques et leurs exigences spécifiques.",
    h1: "Les différents types de mémoires académiques en France",
    intro: [
      "Mémoire de Master, thèse de doctorat, TFE infirmier, dossier de VAE, rapport de stage : chaque travail académique a ses propres règles, sa propre structure et ses propres exigences. Ce guide vous aide à les distinguer et à comprendre ce que votre formation exige.",
    ],
    faqs: [
      { q: "Quelle est la différence entre un mémoire et une thèse ?", a: "Un mémoire est un travail de fin d'études de niveau Master (Bac+5). Une thèse de doctorat est un travail de recherche original de niveau Bac+8 exigeant une contribution nouvelle au savoir. En volume, une thèse est deux à cinq fois plus longue qu'un mémoire." },
      { q: "Quelle est la différence entre un TFE et un mémoire de Master ?", a: "Le TFE part d'une situation clinique ou professionnelle vécue en stage. Le mémoire de Master universitaire construit une problématique de recherche à partir de la littérature académique. Leurs points de départ et conventions diffèrent." },
      { q: "Quelle est la longueur normale d'un mémoire de Master 2 ?", a: "De 60 à 80 pages pour les mémoires professionnels, jusqu'à 120 à 150 pages pour les mémoires de recherche. Les consignes de votre université prévalent toujours sur toute recommandation générale." },
    ],
  },

  "/redaction-memoire-tarif": {
    title: "Rédaction de mémoire tarif 2026 : combien ça coûte vraiment ?",
    description: "Combien coûte la rédaction d'un mémoire de Master en 2026 ? Grille tarifaire complète par prestation (correction à rédaction complète), ce qui justifie les prix, comment comparer les offres et financer.",
    h1: "Rédaction de mémoire : tarifs 2026, grille de prix et comparatif",
    intro: [
      "Avant de faire appel à un service professionnel, vous voulez savoir ce que vous allez payer — et pourquoi. Ce guide présente les tarifs réels pratiqués sur le marché francophone en 2026, explique ce qui les détermine, détaille ce qui est inclus (ou pas) dans chaque formule, et vous aide à comparer les offres sans vous faire avoir.",
    ],
    faqs: [
      { q: "Combien coûte la rédaction d'un mémoire de Master en 2026 ?", a: "La rédaction complète d'un mémoire de Master de 80 pages coûte entre 2 000 et 4 000 € chez un prestataire sérieux. Chez Rédacteur Mémoire, le tarif est de 30 €/page tout inclus, soit 2 400 € pour 80 pages." },
      { q: "Un tarif de 5 ou 10 € la page pour un mémoire, c'est fiable ?", a: "Non. À moins de 10 €/page, le rédacteur gagne moins de 7 €/h pour un travail qualifié — soit sous le SMIC. Cela signifie travail bâclé, contenu recyclé ou sous-traitance non supervisée. Le rendu sera inutilisable." },
      { q: "Y a-t-il des suppléments urgence ?", a: "Oui. Pour des délais inférieurs à 3 semaines : +20 % pour 2–3 semaines, +35 % pour 10–14 jours, +50 % pour moins de 10 jours. Anticipez si votre soutenance est en juin ou septembre." },
    ],
  },

  "/faire-rediger-son-memoire": {
    title: "Faire rédiger son mémoire : comment ça marche de A à Z en 2026",
    description: "Faire rédiger son mémoire par un professionnel : comment choisir un service, ce que vous devez fournir, les 6 étapes du processus, comment réussir votre soutenance. Guide complet 2026.",
    h1: "Faire rédiger son mémoire : le guide complet pour déléguer sereinement",
    intro: [
      "Faire rédiger son mémoire par un professionnel est une décision qui mérite d'être prise en connaissance de cause. Ce guide vous explique concrètement comment fonctionne un service de rédaction de mémoire, ce que vous devez fournir pour obtenir un travail de qualité, comment se déroule la collaboration, et comment réussir votre soutenance.",
    ],
    faqs: [
      { q: "Que se passe-t-il si le mémoire livré ne me convient pas ?", a: "Deux séries de révisions complètes sont incluses, sans limite de pages. Si le rendu ne correspond pas au brief initial, nous le retravaillons jusqu'à satisfaction. En cas de non-livraison conforme aux engagements contractuels, notre politique de remboursement partiel s'applique." },
      { q: "Dois-je avoir déjà commencé mon mémoire pour faire appel à vous ?", a: "Non. Nous pouvons intervenir à n'importe quelle étape : dès le sujet, sur un chapitre bloqué, ou pour une relecture finale. La majorité des missions démarrent quand l'étudiant a un sujet mais pas encore de plan ni de rédaction." },
      { q: "Comment le rédacteur peut-il rédiger mon mémoire s'il ne connaît pas mon terrain ?", a: "C'est pour cette raison que le briefing est fondamental. Vous transmettez vos données, entretiens, rapports internes et consignes de l'établissement. Le rédacteur apporte la structure académique et le style — vous apportez la substance." },
      { q: "Mes informations et mon mémoire seront-ils confidentiels ?", a: "Oui. Chaque mission est couverte par un accord de confidentialité. Nous ne partageons ni ne publions jamais votre mémoire. Le document livré vous appartient intégralement." },
    ],
  },

  "/aide-redaction-memoire": {
    title: "Aide à la rédaction de mémoire : services, tarifs et comment choisir 2026",
    description: "Tout savoir sur l'aide à la rédaction de mémoire : types de services, tarifs (30 €/page), éthique et légalité, comment choisir un prestataire fiable. Devis gratuit en 24h.",
    h1: "Aide à la rédaction de mémoire : services, tarifs et comment choisir",
    intro: [
      "Faire appel à une aide professionnelle pour son mémoire est une décision que prennent chaque année des milliers d'étudiants francophones. Ce guide explique ce que recouvre réellement un service d'aide à la rédaction, quels types de prestations existent, comment les tarifs sont construits, et comment distinguer un prestataire sérieux d'une plateforme peu fiable.",
    ],
    faqs: [
      { q: "Est-il légal de faire appel à un service de rédaction de mémoire en France ?", a: "La loi du 28 décembre 2018 interdit la vente de travaux académiques destinés à être soumis comme travail personnel de l'étudiant. Elle cible les vendeurs, pas les acheteurs. Chaque établissement définit en parallèle sa propre politique dans son règlement intérieur." },
      { q: "Combien coûte la rédaction complète d'un mémoire de Master ?", a: "Sur le marché francophone en 2026, la rédaction complète d'un mémoire de 80 pages coûte entre 2 000 et 4 000 € chez un prestataire sérieux. Chez Rédacteur Mémoire, le tarif est de 30 €/page tout inclus (recherches, rédaction, bibliographie, deux révisions, rapport anti-plagiat)." },
      { q: "Comment savoir si un service de rédaction de mémoire est fiable ?", a: "Vérifiez que les rédacteurs sont diplômés et identifiables, que l'agence propose un devis gratuit détaillé, un contrat écrit, des révisions incluses et un rapport anti-plagiat. Méfiez-vous des tarifs inférieurs à 10 €/page, des garanties de note et des paiements 100 % à l'avance sans contrat." },
      { q: "Combien de temps faut-il pour rédiger un mémoire de Master ?", a: "Un mémoire de 60 à 80 pages prend généralement 3 à 6 semaines selon la discipline et la complexité du sujet. Pour des délais contraints (moins de 3 semaines), un supplément urgence est appliqué." },
    ],
  },

  "/plan-de-memoire": {
    title: "Plan de mémoire : structure, modèles et méthode complète 2026",
    description: "Comment faire le plan de son mémoire de Master ? Structure en 3 parties, plan dialectique, plan thématique, IMReD, exemples par discipline et erreurs à éviter. Guide complet 2026.",
    h1: "Plan de mémoire : structure, modèles et méthode complète",
    intro: [
      "Le plan est l'architecture de votre mémoire. Ce guide détaille les différents types de plans (dialectique, thématique, IMReD, problème-causes-solutions), comment en choisir un selon votre discipline et votre problématique, les modèles par niveau d'études, et les 8 erreurs structurelles les plus fréquentes.",
    ],
    faqs: [
      { q: "Combien de parties doit avoir un plan de mémoire ?", a: "En France, la grande majorité des mémoires de Master suit une structure en trois parties. Le droit impose deux parties (plan 2-2-2). Une structure en quatre parties ou plus est rare et généralement déconseillée car elle dilue le raisonnement." },
      { q: "À quel moment construire son plan de mémoire ?", a: "Après avoir formulé la problématique et après une première revue de littérature. Construire le plan trop tôt produit un plan artificiel. La bonne fenêtre est après la première lecture de la littérature et avant la collecte de données." },
      { q: "Quelle est la différence entre un plan et un sommaire ?", a: "Le plan est la structure logique du développement — c'est le raisonnement. Le sommaire est la mise en page de ce plan, avec titres et numéros de page, placé au début du mémoire. La table des matières, placée en fin de document, détaille tous les niveaux." },
      { q: "Comment formuler les titres de parties d'un mémoire ?", a: "Les titres doivent être nominaux (pas verbaux), parallèles dans leur structure grammaticale, précis sans être trop longs. Évitez les titres génériques comme 'Le contexte' ou 'L'analyse' qui ne disent rien du contenu réel." },
      { q: "Mon directeur peut-il imposer un plan ?", a: "Dans les formations très normées (IFSI pour le TFE, certains MBA), le plan est imposé par l'institution. Dans les masters universitaires, le directeur guide et valide, mais n'impose pas. Sa validation est indispensable avant de commencer la rédaction." },
    ],
  },

  "/comment-faire-un-memoire": {
    title: "Comment faire un mémoire : le guide complet étape par étape",
    description: "Comment faire un mémoire de Master ou de licence ? Du choix du sujet à la soutenance, découvrez toutes les étapes : problématique, plan, rédaction, mise en page, bibliographie. Guide complet 2026.",
    h1: "Comment faire un mémoire : le guide complet étape par étape",
    intro: [
      "Faire un mémoire est l'une des étapes les plus importantes — et les plus redoutées — du parcours universitaire. Que vous soyez en Master 1, Master 2, licence professionnelle ou en école de commerce, ce guide vous accompagne de A à Z : choix du sujet, formulation de la problématique, construction du plan, rédaction chapitre par chapitre, mise en page, bibliographie et préparation à la soutenance.",
    ],
    faqs: [
      { q: "Par où commencer un mémoire ?", a: "Commencez par choisir un sujet qui vous intéresse réellement et qui est faisable dans votre délai. Ensuite, effectuez une première revue de la littérature pour identifier les enjeux, puis formulez une problématique claire avant de construire votre plan." },
      { q: "Quelle est la longueur normale d'un mémoire de Master ?", a: "Un mémoire de Master 1 fait généralement entre 40 et 60 pages, un mémoire de Master 2 entre 60 et 100 pages. Certains mémoires de recherche peuvent dépasser 120 pages. Les consignes de votre université prévalent sur toute recommandation générale." },
      { q: "Comment formuler une bonne problématique de mémoire ?", a: "Une bonne problématique est formulée sous forme de question ouverte, précise et débattable. Elle délimite clairement le sujet, pointe une tension ou un paradoxe dans la littérature, et annonce la démarche que vous allez adopter pour y répondre." },
      { q: "Quelle est la structure d'un mémoire ?", a: "Un mémoire comprend généralement : une page de titre, les remerciements, le résumé (abstract), le sommaire, l'introduction, les chapitres (cadre théorique, méthodologie, résultats, discussion), la conclusion, la bibliographie et les annexes." },
      { q: "Comment éviter le plagiat dans un mémoire ?", a: "Citez toutes vos sources correctement selon les normes APA, MLA ou Chicago exigées par votre université. Paraphrasez en mentionnant la source, utilisez les guillemets pour les citations directes, et vérifiez votre travail avec un logiciel anti-plagiat avant le dépôt." },
    ],
  },

  "/rapport-de-stage-bac-pro": {
      title: "Rapport de stage Bac Pro : PFMP, structure et exemple | Rédacteur Mémoire",
      description: "En Bac Pro, le rapport de stage s'appuie sur les périodes de formation en milieu professionnel (PFMP) et sur le référentiel d'activités. Ce guide détaille la structure attendue, l'analyse des activités et la préparation de l'oral.",
      h1: "Rapport de stage Bac Pro : PFMP, structure et exemple",
      intro: [
        "En Bac Pro, le rapport de stage s'appuie sur les périodes de formation en milieu professionnel (PFMP) et sur le référentiel d'activités. Ce guide détaille la structure attendue, l'analyse des activités et la préparation de l'oral.",
      ],
      faqs: [
        { q: "Qu'est-ce que la PFMP en Bac Pro ?", a: "La Période de Formation en Milieu Professionnel est l'équivalent du stage en Bac Pro. Répartie sur les trois années du cursus, elle totalise environ vingt-deux semaines et est obligatoire pour obtenir le diplôme." },
      { q: "Combien de pages doit faire le rapport de stage de Bac Pro ?", a: "En général entre quinze et trente pages, annexes comprises. Le volume varie selon la spécialité et les consignes de l'établissement ; la précision des activités décrites prime sur la longueur." },
      { q: "Que sont les fiches d'activités ?", a: "Ce sont des fiches standardisées qui décrivent une situation professionnelle : contexte, tâches réalisées, outils, résultats et compétences mobilisées. Elles structurent le dossier et facilitent l'évaluation par le jury." },
      { q: "Comment relier les activités au référentiel ?", a: "En identifiant, pour chaque activité, les compétences du référentiel d'activités professionnelles qu'elle mobilise. Un tableau de correspondance montre au jury que les compétences attendues ont bien été couvertes pendant la PFMP." },
      { q: "Y a-t-il un oral pour le rapport de Bac Pro ?", a: "Le plus souvent, oui. Une présentation orale d'une dizaine de minutes suivie de questions accompagne le dossier. Il faut sélectionner deux ou trois activités phares, préparer un support visuel et s'entraîner à parler sans lire." }
      ],
    },
};
