/**
 * Per-route SEO metadata resolver.
 *
 * Returns { title, description } for any URL on the site so that:
 *  - The Vite plugin can rewrite the static index.html before serving it.
 *  - Each page gets a UNIQUE canonical, title, description, og:url.
 *
 * Without this, all 5945 pages declare canonical = "/" in their initial HTML
 * and Google rejects them as duplicates of the homepage.
 *
 * Sources of truth (priority order):
 *  1. Hard-coded STATIC_META for SPA pages without JSON (homepage, /services, /tarifs, …)
 *  2. Blog JSON: public/blog/<slug>.json
 *  3. SEO JSON: public/seo/fr/<key>.json (programmatic pages)
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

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
};

// ---------------------------------------------------------------------------
// JSON cache (per-process, populated lazily)
// ---------------------------------------------------------------------------
const jsonCache = new Map<string, RouteMeta | null>();

function readJsonMeta(absPath: string): RouteMeta | null {
  if (jsonCache.has(absPath)) return jsonCache.get(absPath) ?? null;
  let meta: RouteMeta | null = null;
  try {
    if (existsSync(absPath)) {
      const data = JSON.parse(readFileSync(absPath, "utf-8")) as Record<string, unknown>;
      const title = (data.metaTitle as string | undefined) || (data.title as string | undefined);
      const description = (data.metaDescription as string | undefined) || (data.excerpt as string | undefined);
      if (title && description) {
        meta = {
          title,
          description,
          h1: typeof data.h1 === "string" ? data.h1 : undefined,
          intro: Array.isArray(data.intro)
            ? (data.intro as unknown[]).filter((s): s is string => typeof s === "string")
            : undefined,
          localContext: Array.isArray(data.localContext)
            ? (data.localContext as unknown[]).filter((s): s is string => typeof s === "string")
            : undefined,
          methodology: Array.isArray(data.methodology)
            ? (data.methodology as unknown[])
                .filter(
                  (x): x is { title: string; body: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { title?: unknown }).title === "string" &&
                    typeof (x as { body?: unknown }).body === "string",
                )
            : undefined,
          tips: Array.isArray(data.tips)
            ? (data.tips as unknown[])
                .filter(
                  (x): x is { title: string; body: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { title?: unknown }).title === "string" &&
                    typeof (x as { body?: unknown }).body === "string",
                )
            : undefined,
          faqs: Array.isArray(data.faqs)
            ? (data.faqs as unknown[])
                .filter(
                  (x): x is { q: string; a: string } =>
                    !!x &&
                    typeof x === "object" &&
                    typeof (x as { q?: unknown }).q === "string" &&
                    typeof (x as { a?: unknown }).a === "string",
                )
            : undefined,
        };
      }
    }
  } catch {
    /* swallow — fallback to null */
  }
  jsonCache.set(absPath, meta);
  return meta;
}

// ---------------------------------------------------------------------------
// URL → JSON file path resolver
// Uses [^/]+ so encoded/unicode slugs match (decodeURIComponent is applied
// in getRouteMeta before this runs).
// ---------------------------------------------------------------------------
function jsonPathForRoute(publicDir: string, path: string): string | null {
  // Strip trailing slash for matching (except root)
  const p = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;

  // /blog/<slug>
  let m = p.match(/^\/blog\/([^/]+)$/);
  if (m) return resolve(publicDir, "blog", `${m[1]}.json`);

  // /rubrique/<rubric>/<city>
  m = p.match(/^\/rubrique\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `rubrique-${m[1]}__${m[2]}.json`);

  // /rubrique/<rubric>
  m = p.match(/^\/rubrique\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `rubrique-${m[1]}.json`);

  // /services/<service>/niveau/<level>/ecole/<school>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__ecole-${m[3]}.json`);

  // /services/<service>/niveau/<level>/<country>/<city>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__${m[3]}__${m[4]}.json`);

  // /services/<service>/niveau/<level>/<country>
  m = p.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__niveau-${m[2]}__${m[3]}.json`);

  // /services/<service>/ecole/<school>
  m = p.match(/^\/services\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__ecole-${m[2]}.json`);

  // /services/<service>/<country>/<city>
  m = p.match(/^\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}__${m[3]}.json`);

  // /services/<service>/<country>
  m = p.match(/^\/services\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}.json`);

  // /en/services/... → reuse FR JSONs (fallback) for now
  m = p.match(/^\/en\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}__${m[3]}.json`);
  m = p.match(/^\/en\/services\/([^/]+)\/([^/]+)$/);
  if (m) return resolve(publicDir, "seo", "fr", `${m[1]}__${m[2]}.json`);

  return null;
}

// ---------------------------------------------------------------------------
// Deterministic fallback meta — guarantees every programmatic URL gets a
// unique title + description even when the JSON has not been generated yet.
// This is what unblocks Google indexation: no URL ever falls back to the
// homepage title/description.
// ---------------------------------------------------------------------------
const SERVICE_LABELS_FR: Record<string, string> = {
  "memoire": "mémoire",
  "these": "thèse",
  "rapport-de-stage": "rapport de stage",
  "tfe": "TFE",
  "tfe-infirmier": "TFE infirmier",
  "vae": "VAE",
  "article-scientifique": "article scientifique",
  "correction-memoire": "correction de mémoire",
  "relecture-memoire": "relecture de mémoire",
  "mise-en-page-memoire": "mise en page de mémoire",
  "powerpoint-soutenance": "PowerPoint de soutenance",
  "pitch-soutenance": "pitch de soutenance",
  "coaching-soutenance": "coaching de soutenance",
  "rapport-stage": "rapport de stage",
  "memoire-master": "mémoire de Master",
};

const SERVICE_LABELS_EN: Record<string, string> = {
  "dissertation": "dissertation",
  "thesis": "thesis",
  "memoir": "memoir",
  "research-paper": "research paper",
  "internship-report": "internship report",
};

const COUNTRY_LABELS_FR: Record<string, string> = {
  "france": "France",
  "belgique": "Belgique",
  "suisse": "Suisse",
  "canada": "Canada",
  "luxembourg": "Luxembourg",
  "monaco": "Monaco",
  "andorre": "Andorre",
  "cote-ivoire": "Côte d'Ivoire",
  "senegal": "Sénégal",
  "mali": "Mali",
  "guinee": "Guinée",
  "burkina-faso": "Burkina Faso",
  "cameroun": "Cameroun",
  "madagascar": "Madagascar",
  "maroc": "Maroc",
  "tunisie": "Tunisie",
  "algerie": "Algérie",
  "etats-unis": "États-Unis",
  "usa": "USA",
  "haiti": "Haïti",
  "benin": "Bénin",
  "togo": "Togo",
  "niger": "Niger",
  "tchad": "Tchad",
  "gabon": "Gabon",
  "republique-democratique-du-congo": "République démocratique du Congo",
  "republique-du-congo": "République du Congo",
  "rwanda": "Rwanda",
  "burundi": "Burundi",
  "djibouti": "Djibouti",
  "comores": "Comores",
  "mauritanie": "Mauritanie",
  "guadeloupe": "Guadeloupe",
  "martinique": "Martinique",
  "guyane": "Guyane",
  "reunion": "La Réunion",
  "mayotte": "Mayotte",
  "nouvelle-caledonie": "Nouvelle-Calédonie",
  "polynesie-francaise": "Polynésie française",
};

const COUNTRY_LABELS_EN: Record<string, string> = {
  "united-states": "the United States",
  "united-kingdom": "the United Kingdom",
  "france": "France",
  "canada": "Canada",
  "australia": "Australia",
  "germany": "Germany",
};

function titleCaseFr(s: string): string {
  return s.split("-").map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : "").join("-");
}

function humanizeSlug(s: string): string {
  return s.replace(/-/g, " ").trim();
}

function labelService(slug: string, lang: "fr" | "en"): string {
  const table = lang === "en" ? SERVICE_LABELS_EN : SERVICE_LABELS_FR;
  return table[slug] || humanizeSlug(slug);
}

function labelCountry(slug: string, lang: "fr" | "en"): string {
  const table = lang === "en" ? COUNTRY_LABELS_EN : COUNTRY_LABELS_FR;
  return table[slug] || titleCaseFr(slug);
}

function labelCity(slug: string): string {
  return titleCaseFr(slug);
}

function labelSchool(slug: string): string {
  // strip "ecole-" prefix if present, then title-case and uppercase short tokens
  const s = slug.replace(/^ecole-/, "");
  return titleCaseFr(s)
    .replace(/^Em /, "EM ")
    .replace(/Esc /, "ESC ")
    .replace(/Edhec/i, "EDHEC")
    .replace(/Escp/i, "ESCP")
    .replace(/Hec/i, "HEC")
    .replace(/Iae/i, "IAE")
    .replace(/Inseec/i, "INSEEC")
    .replace(/Skema/i, "SKEMA")
    .replace(/Essec/i, "ESSEC")
    .replace(/Audencia/i, "Audencia")
    .replace(/Neoma/i, "NEOMA")
    .replace(/Kedge/i, "KEDGE");
}

function fallbackMeta(path: string): RouteMeta | null {
  // EN routes
  if (path.startsWith("/en/")) {
    let m = path.match(/^\/en\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      const country = labelCountry(m[2], "en");
      const city = labelCity(m[3]);
      return {
        title: `${titleCaseFr(s)} writing in ${city}, ${country} | Rédacteur Mémoire`,
        description: `Academic ${s} writing assistance for students in ${city}, ${country}. Expert writers, €30/page, free quote within 24h.`,
      };
    }
    m = path.match(/^\/en\/services\/([^/]+)\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      const country = labelCountry(m[2], "en");
      return {
        title: `${titleCaseFr(s)} writing in ${country} | Rédacteur Mémoire`,
        description: `Academic ${s} writing service for students in ${country}. Expert academic writers, €30/page, confidential, plagiarism-free.`,
      };
    }
    m = path.match(/^\/en\/services\/([^/]+)$/);
    if (m) {
      const s = labelService(m[1], "en");
      return {
        title: `${titleCaseFr(s)} writing service | Rédacteur Mémoire`,
        description: `Professional academic ${s} writing service for French-speaking students worldwide. Expert writers, €30/page.`,
      };
    }
  }

  // /services/<service>/niveau/<level>/ecole/<school>
  let m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const school = labelSchool(m[3]);
    return {
      title: `Rédaction ${s} niveau ${lvl} — ${school} | 30 €/page`,
      description: `Aide rédaction ${s} niveau ${lvl} pour les étudiants de ${school}. Rédacteurs spécialisés, méthodologie rigoureuse, 30 €/page.`,
    };
  }

  // /services/<service>/niveau/<level>/<country>/<city>
  m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const country = labelCountry(m[3], "fr");
    const city = labelCity(m[4]);
    return {
      title: `Rédaction ${s} niveau ${lvl} à ${city} (${country}) | 30 €/page`,
      description: `Aide à la rédaction de ${s} niveau ${lvl} pour les étudiants à ${city}, ${country}. Rédacteurs experts, 30 €/page, devis gratuit en 24h.`,
    };
  }

  // /services/<service>/niveau/<level>/<country>
  m = path.match(/^\/services\/([^/]+)\/niveau\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const lvl = humanizeSlug(m[2]);
    const country = labelCountry(m[3], "fr");
    return {
      title: `Rédaction ${s} niveau ${lvl} en ${country} | 30 €/page`,
      description: `Aide à la rédaction de ${s} pour les étudiants en niveau ${lvl} en ${country}. Rédacteurs experts, 30 €/page, devis gratuit.`,
    };
  }

  // /services/<service>/ecole/<school>
  m = path.match(/^\/services\/([^/]+)\/ecole\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const school = labelSchool(m[2]);
    return {
      title: `Rédaction ${s} — ${school} | Rédacteur Mémoire`,
      description: `Aide rédaction ${s} spécialisée pour les étudiants de ${school}. Rédacteurs experts, accompagnement personnalisé, 30 €/page.`,
    };
  }

  // /services/<service>/<country>/<city>
  m = path.match(/^\/services\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const country = labelCountry(m[2], "fr");
    const city = labelCity(m[3]);
    return {
      title: `Rédaction ${s} à ${city} (${country}) | 30 €/page`,
      description: `Service de rédaction de ${s} pour les étudiants à ${city}, ${country}. Rédacteurs diplômés Master/Doctorat, 30 €/page, devis gratuit.`,
    };
  }

  // /services/<service>/<country>
  m = path.match(/^\/services\/([^/]+)\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    const country = labelCountry(m[2], "fr");
    return {
      title: `Rédaction ${s} en ${country} | Rédacteur Mémoire 30 €/page`,
      description: `Aide à la rédaction de ${s} pour les étudiants en ${country}. Rédacteurs experts francophones, 30 €/page, devis gratuit en 24h.`,
    };
  }

  // /services/<service> (catch-all)
  m = path.match(/^\/services\/([^/]+)$/);
  if (m) {
    const s = labelService(m[1], "fr");
    return {
      title: `Rédaction ${s} | Rédacteur Mémoire 30 €/page`,
      description: `Service professionnel d'aide à la rédaction de ${s}. Rédacteurs diplômés Master/Doctorat, accompagnement personnalisé, 30 €/page.`,
    };
  }

  // /rubrique/<rubric>/<city>
  m = path.match(/^\/rubrique\/([^/]+)\/([^/]+)$/);
  if (m) {
    const r = humanizeSlug(m[1]);
    const city = labelCity(m[2]);
    return {
      title: `${titleCaseFr(r.replace(/ /g, "-"))} de mémoire à ${city} | Rédacteur Mémoire`,
      description: `Aide spécialisée pour la rédaction de la rubrique « ${r} » d'un mémoire à ${city}. Méthodologie, exemples, 30 €/page.`,
    };
  }

  // /rubrique/<rubric>
  m = path.match(/^\/rubrique\/([^/]+)$/);
  if (m) {
    const r = humanizeSlug(m[1]);
    return {
      title: `${titleCaseFr(r.replace(/ /g, "-"))} de mémoire : méthode & accompagnement`,
      description: `Aide pour la rédaction de la rubrique « ${r} » d'un mémoire. Méthodologie, exemples concrets, accompagnement personnalisé à 30 €/page.`,
    };
  }

  // /blog/<slug>
  m = path.match(/^\/blog\/([^/]+)$/);
  if (m) {
    const t = humanizeSlug(m[1]);
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    return {
      title: `${cap} | Blog Rédacteur Mémoire`,
      description: `Article du blog Rédacteur Mémoire : ${t}. Conseils méthodologie pour mémoire, thèse, TFE et VAE.`,
    };
  }

  // /glossaire/<slug>
  m = path.match(/^\/glossaire\/([^/]+)$/);
  if (m) {
    const t = humanizeSlug(m[1]);
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    return {
      title: `${cap} : définition académique | Glossaire Rédacteur Mémoire`,
      description: `Définition claire et exemples du terme « ${t} » utilisé en rédaction de mémoire, thèse et travaux académiques.`,
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export function getRouteMeta(path: string, publicDir: string): RouteMeta | null {
  // Normalize: strip query, decode, strip trailing slash (except root)
  let p = path;
  const qIdx = p.indexOf("?");
  if (qIdx >= 0) p = p.slice(0, qIdx);
  try { p = decodeURIComponent(p); } catch { /* ignore */ }
  const noSlash = p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;

  // 1. Static lookup (homepage, /services, /tarifs, etc.)
  if (STATIC_META[noSlash]) return STATIC_META[noSlash];
  if (STATIC_META[noSlash + "/"]) return STATIC_META[noSlash + "/"];

  // 2. JSON-backed programmatic route
  const jsonPath = jsonPathForRoute(publicDir, noSlash);
  if (jsonPath) {
    const meta = readJsonMeta(jsonPath);
    if (meta) return meta;
  }

  // 3. Deterministic fallback — ensures every routable URL gets non-home meta
  const fb = fallbackMeta(noSlash);
  if (fb) return fb;

  return null;
}

/**
 * Rewrite the HTML head so this URL has its own canonical, title, description.
 * Returns the rewritten HTML.
 *
 * Always sets canonical/og:url/twitter to the current URL.
 * If meta is provided, also updates title + description.
 * For non-homepage URLs, removes hreflang alternates that point to the homepage
 * (they would mislead Google into thinking every URL is a homepage variant).
 */
const SITE_ORIGIN = "https://www.redacteurmemoire.com";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Build the visible HTML body that Googlebot will see before React mounts.
 * Renders rich content from JSON when available, otherwise falls back to a
 * substantial generic block built from title + description + internal links.
 *
 * IMPORTANT: this HTML is replaced when React calls `createRoot().render()`
 * on the client, so end users never see it — only crawlers do. That's why
 * styling is minimal: only semantics matter (h1, h2, p, ul, nav).
 */
function renderBodyHtml(meta: RouteMeta | null, urlPath: string): string {
  const isHome = urlPath === "/" || urlPath === "";
  const h1 = escapeHtml(meta?.h1 || meta?.title || "Rédacteur Mémoire");
  const lede = meta?.description ? escapeHtml(meta.description) : "";

  // Render rich JSON-backed body when available (services/cities/rubriques).
  let rich = "";
  if (meta?.intro && meta.intro.length > 0) {
    rich += meta.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n");
  }
  if (meta?.localContext && meta.localContext.length > 0) {
    rich += `\n<section><h2>Contexte local</h2><ul>${meta.localContext
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join("")}</ul></section>`;
  }
  if (meta?.methodology && meta.methodology.length > 0) {
    rich += `\n<section><h2>Notre méthodologie</h2>${meta.methodology
      .map(
        (s) =>
          `<article><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.body)}</p></article>`,
      )
      .join("")}</section>`;
  }
  if (meta?.tips && meta.tips.length > 0) {
    rich += `\n<section><h2>Conseils pratiques</h2>${meta.tips
      .map(
        (s) =>
          `<article><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.body)}</p></article>`,
      )
      .join("")}</section>`;
  }
  if (meta?.faqs && meta.faqs.length > 0) {
    rich += `\n<section><h2>Questions fréquentes</h2><dl>${meta.faqs
      .map((f) => `<dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd>`)
      .join("")}</dl></section>`;
  }

  // Fallback for hub pages (STATIC_META) that have only title + description:
  // build a substantial body so Google doesn't classify them as Soft 404.
  if (!rich) {
    rich = `
<p>${lede}</p>
<section>
  <h2>Nos services de rédaction académique</h2>
  <p>Rédacteur Mémoire accompagne les étudiants francophones (France, Belgique, Suisse, Canada, Afrique francophone) dans la rédaction de leurs travaux universitaires depuis plus de 15 ans. Notre équipe de rédacteurs diplômés (Master, Doctorat) intervient sur tous les niveaux et toutes les disciplines.</p>
  <ul>
    <li><a href="/services/memoire">Rédaction de mémoire</a> — Master 1, Master 2, recherche ou professionnel</li>
    <li><a href="/services/these">Rédaction de thèse</a> — Doctorat, DBA, thèse d'exercice</li>
    <li><a href="/services/vae">Dossier VAE</a> — Livret 1 et Livret 2, accompagnement complet</li>
    <li><a href="/services/tfe">TFE infirmier</a> — Travail de fin d'études IFSI</li>
    <li><a href="/services/rapport-de-stage">Rapport de stage</a> — Tous niveaux, toutes filières</li>
    <li><a href="/services/article-scientifique">Article scientifique</a> — Publications, revues, communications</li>
  </ul>
</section>
<section>
  <h2>Tarif unique : 30 € par page</h2>
  <p>Tarification claire et transparente : 30 € par page (250 mots), sans frais cachés. Devis gratuit en moins de 24 heures. Paiement sécurisé par virement, carte ou WhatsApp Pay.</p>
  <ul>
    <li>Zéro plagiat (rapport Compilatio ou Turnitin fourni)</li>
    <li>Respect strict des délais et des consignes</li>
    <li>Confidentialité totale</li>
    <li>Révisions illimitées jusqu'à validation</li>
    <li>Accompagnement jusqu'à la soutenance</li>
  </ul>
</section>
<section>
  <h2>Comment ça marche</h2>
  <ol>
    <li>Vous nous envoyez votre sujet et les consignes par WhatsApp ou e-mail.</li>
    <li>Nous établissons un devis personnalisé sous 24 h.</li>
    <li>Après validation, un rédacteur spécialisé est assigné à votre projet.</li>
    <li>Vous recevez des livraisons par chapitre pour suivre l'avancement.</li>
    <li>Révisions et corrections jusqu'à votre entière satisfaction.</li>
  </ol>
</section>
<section>
  <h2>Couverture géographique</h2>
  <p>Nous intervenons partout dans la francophonie :</p>
  <ul>
    <li><a href="/redaction-memoire-france">France</a> — Paris, Lyon, Marseille, Toulouse, Bordeaux, Lille…</li>
    <li><a href="/redaction-memoire-belgique">Belgique</a> — Bruxelles, Liège, Louvain, Namur, Mons…</li>
    <li><a href="/redaction-memoire-suisse">Suisse</a> — Genève, Lausanne, Zurich, Berne…</li>
    <li><a href="/redaction-memoire-canada">Canada</a> — Montréal, Québec, Ottawa, Toronto…</li>
  </ul>
</section>
<section>
  <h2>Contact</h2>
  <p>Pour un devis gratuit ou toute question, contactez-nous :</p>
  <ul>
    <li>WhatsApp : <a href="https://wa.me/33661956495">+33 6 61 95 64 95</a></li>
    <li>E-mail : <a href="mailto:contact@redacteurmemoire.com">contact@redacteurmemoire.com</a></li>
    <li><a href="/contact">Formulaire de contact</a></li>
  </ul>
</section>`;
  }

  // Common header (site nav) + footer (sitemap-style links) on every page.
  const header = `
<header>
  <nav aria-label="Navigation principale">
    <a href="/">Accueil</a> ·
    <a href="/services">Services</a> ·
    <a href="/tarifs">Tarifs</a> ·
    <a href="/blog">Blog</a> ·
    <a href="/a-propos">À propos</a> ·
    <a href="/contact">Contact</a>
  </nav>
</header>`;

  const footer = `
<footer>
  <nav aria-label="Pied de page">
    <a href="/services/memoire">Mémoire</a> ·
    <a href="/services/these">Thèse</a> ·
    <a href="/services/vae">VAE</a> ·
    <a href="/services/tfe">TFE</a> ·
    <a href="/services/rapport-de-stage">Rapport de stage</a> ·
    <a href="/services/article-scientifique">Article scientifique</a> ·
    <a href="/guide-memoire-master">Guide mémoire</a> ·
    <a href="/guide-these-doctorat">Guide thèse</a> ·
    <a href="/guide-vae">Guide VAE</a> ·
    <a href="/guide-soutenance">Guide soutenance</a> ·
    <a href="/temoignages">Témoignages</a> ·
    <a href="/mentions-legales">Mentions légales</a>
  </nav>
  <p>Rédacteur Mémoire — Aide à la rédaction académique francophone — 30 €/page — WhatsApp +33 6 61 95 64 95</p>
</footer>`;

  // Wrap in a main landmark; skip the H1 on homepage if title is generic.
  const h1Block = isHome ? "" : `<h1>${h1}</h1>`;
  return `${header}\n<main>\n${h1Block}\n${rich}\n</main>\n${footer}`;
}

export function rewriteHtmlMeta(
  html: string,
  urlPath: string,
  meta: RouteMeta | null,
): string {
  // Normalize: strip query, strip trailing slash (except root)
  let cleanPath = (urlPath || "/").split("?")[0];
  if (cleanPath.length > 1 && cleanPath.endsWith("/")) {
    cleanPath = cleanPath.slice(0, -1);
  }
  const isHome = cleanPath === "/" || cleanPath === "";
  const canonical = isHome ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${cleanPath}`;
  const title = meta?.title;
  const description = meta?.description;

  let out = html;

  // 1. Always rewrite canonical and og:url to the current URL
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );

  // 2. If we have page-specific meta, rewrite title + description + og + twitter
  if (title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    out = out.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    );
    out = out.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    );
  }
  if (description) {
    out = out.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    );
    out = out.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    );
    out = out.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    );
  }

  // 3. For non-home URLs, strip the hreflang alternates that all point to "/"
  //    (Google was rejecting our pages because they all declared themselves as
  //     alternates of the homepage.)
  if (!isHome) {
    out = out.replace(
      /\s*<link rel="alternate" hreflang="[^"]+" href="https:\/\/www\.redacteurmemoire\.com\/"\s*\/?>/gi,
      "",
    );
  }

  // 4. Inject visible body HTML into <div id="root"></div> so Googlebot sees
  //    real content even when JS rendering is skipped (Soft 404 protection).
  //    React's createRoot().render() will replace this on client-side mount,
  //    so end users never see this static markup.
  const bodyHtml = renderBodyHtml(meta, cleanPath);
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${bodyHtml}</div>`,
  );

  return out;
}
