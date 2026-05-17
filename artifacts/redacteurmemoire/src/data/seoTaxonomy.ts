/**
 * SEO Programmatic Taxonomy — Source of truth.
 * Used by:
 *  - Dynamic page rendering (ServiceLocationPage)
 *  - Sitemap generator
 *  - Content generation script (OpenAI)
 */

export type Lang = "fr" | "en";

export interface ServiceDef {
  slug: string;
  lang: Lang;
  /** Singular noun describing the service ("rédaction de mémoire", "dissertation writing") */
  noun: string;
  /** Action verb infinitive form used in CTAs ("rédiger votre mémoire", "write your dissertation") */
  verb: string;
  /** Short tagline shown under H1 */
  tagline: string;
  /** Used in meta titles */
  metaNoun: string;
  /** Generic methodology steps adapted by level/country */
  methodology: { title: string; body: string }[];
  /** Concrete tips that apply universally to this service */
  tips: { title: string; body: string }[];
  /** Average page count or volume for pricing reference */
  averageVolume: string;
}

export interface CountryDef {
  slug: string;
  lang: Lang;
  /** Display name in the language */
  name: string;
  /** ISO country code */
  iso: string;
  flag: string;
  /** Used in sentences "in France" / "en France" / "au Luxembourg" */
  prep: string;
  /** Currency symbol */
  currency: string;
  /** Per-page price displayed (in local currency) */
  pricePerPage: string;
  /** Phone format hint */
  phoneFormat: string;
  /** Key universities/schools to mention */
  universities: string[];
  /** Cities for city-level pages */
  cities: { slug: string; name: string }[];
  /** Local academic notes (norms, plagiarism tools, etc.) */
  academicNotes: string;
}

export interface LevelDef {
  slug: string;
  lang: Lang;
  /** Display name */
  name: string;
  /** Typical volume */
  typicalVolume: string;
  /** Description */
  desc: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES — FR
// ─────────────────────────────────────────────────────────────────────────────

export const SERVICES_FR: ServiceDef[] = [
  {
    slug: "memoire",
    lang: "fr",
    noun: "rédaction de mémoire",
    verb: "rédiger votre mémoire",
    tagline: "Mémoire de Master, Licence, BTS, DCG, DSCG, DEC",
    metaNoun: "Rédaction de Mémoire",
    averageVolume: "80 à 120 pages",
    methodology: [
      { title: "Choix du sujet et problématique", body: "Définition d'un sujet pertinent, original et faisable, avec une problématique claire qui guide toute la recherche. Validation préalable avec votre directeur de mémoire." },
      { title: "Plan détaillé et revue de littérature", body: "Construction d'un plan rigoureux (introduction, cadre théorique, méthodologie, résultats, discussion, conclusion). Recensement et synthèse de la littérature académique récente." },
      { title: "Cadre théorique et conceptuel", body: "Mobilisation des théories et concepts clés du domaine. Construction d'un cadre d'analyse cohérent et justifié, ancré dans les références académiques majeures." },
      { title: "Méthodologie de recherche", body: "Choix justifié de la méthodologie (qualitative, quantitative, mixte). Construction des outils (guides d'entretien, questionnaires, grilles d'observation) et présentation de l'échantillon." },
      { title: "Analyse et discussion des résultats", body: "Présentation rigoureuse des données collectées, analyse fine, mise en perspective avec le cadre théorique. Discussion des apports, limites et pistes futures." },
      { title: "Mise en page et anti-plagiat", body: "Respect strict des normes APA, Vancouver ou Harvard. Vérification par Compilatio ou Turnitin (taux inférieur à 5%). Bibliographie complète et formatée." },
    ],
    tips: [
      { title: "Verrouillez votre problématique tôt", body: "Une problématique floue ruine 80% des mémoires. Formulez-la en une question, testez-la auprès de votre directeur, et n'en changez plus sans raison majeure." },
      { title: "Construisez un plan en pyramide inversée", body: "Du général (cadre théorique) au spécifique (votre étude). Chaque partie doit répondre à une sous-question de la problématique, sans redondance." },
      { title: "Citez au minimum 40 sources académiques", body: "Articles de revues à comité de lecture, ouvrages de référence, thèses. Évitez les sources non académiques (Wikipedia, blogs) sauf usage critique." },
      { title: "Anonymisez vos données d'enquête", body: "Conformité RGPD obligatoire. Pseudonymisation des répondants, consentement écrit, mention dans la méthodologie." },
      { title: "Soutenance : préparez 3 questions pièges", body: "Le jury cherche les failles. Anticipez les questions sur les biais méthodologiques, la généralisabilité et les limites." },
    ],
  },
  {
    slug: "these",
    lang: "fr",
    noun: "aide à la thèse de doctorat",
    verb: "rédiger votre thèse",
    tagline: "Thèse de doctorat, PhD, accompagnement méthodologique avancé",
    metaNoun: "Aide à la Thèse",
    averageVolume: "200 à 400 pages",
    methodology: [
      { title: "Cadrage doctoral et état de l'art", body: "Définition d'une question de recherche originale apportant une contribution scientifique. Recensement exhaustif de la littérature internationale (Web of Science, Scopus, HAL)." },
      { title: "Construction du cadre théorique", body: "Mobilisation et confrontation des paradigmes du domaine. Positionnement épistémologique clair (positivisme, constructivisme, interprétativisme)." },
      { title: "Design méthodologique robuste", body: "Justification rigoureuse des choix méthodologiques. Triangulation des données, validité interne et externe. Comité de suivi de thèse." },
      { title: "Production des chapitres", body: "Rédaction itérative avec votre directeur. Articulation logique entre chapitres, fil rouge argumentatif sur 300+ pages." },
      { title: "Publication d'articles intermédiaires", body: "Stratégie de publication dans des revues à comité de lecture (CNRS, FNEGE, HCERES). Communications en colloques internationaux." },
      { title: "Soutenance et rapport de pré-soutenance", body: "Préparation des rapporteurs, préparation orale, gestion des questions du jury international. Support visuel professionnel." },
    ],
    tips: [
      { title: "Publiez tôt, publiez souvent", body: "Visez 2-3 articles publiés avant la soutenance. C'est le critère décisif pour décrocher un poste académique." },
      { title: "Tenez un journal de thèse hebdomadaire", body: "Notez décisions, doutes, lectures, réunions. Indispensable pour la rétrospective méthodologique et pour ne pas perdre le fil sur 4 ans." },
      { title: "Construisez votre réseau dès la 1ère année", body: "Colloques, écoles doctorales, journées des doctorants. Votre directeur ne peut pas tout vous offrir." },
      { title: "Anticipez la rédaction du manuscrit", body: "Commencez à rédiger en année 2, pas en année 4. Chaque chapitre validé par votre directeur évite des refontes massives." },
      { title: "Préparez votre projet de soutenance 6 mois avant", body: "Rapports, autorisation, composition du jury, logistique. La paperasse administrative est sous-estimée et peut faire reporter la soutenance." },
    ],
  },
  {
    slug: "vae-livret-1",
    lang: "fr",
    noun: "rédaction du livret 1 de VAE",
    verb: "rédiger votre livret 1 de VAE",
    tagline: "Validation des Acquis de l'Expérience — Livret 1 de recevabilité",
    metaNoun: "Livret 1 VAE",
    averageVolume: "15 à 25 pages",
    methodology: [
      { title: "Cadrage du parcours et choix du diplôme", body: "Analyse de votre parcours professionnel, choix du diplôme adapté (RNCP), vérification des critères de recevabilité (1 an d'expérience minimum dans le métier)." },
      { title: "Inventaire des expériences professionnelles", body: "Recensement exhaustif des emplois, missions, formations, bénévolat. Reconstitution précise des dates, employeurs et fonctions." },
      { title: "Justificatifs et preuves", body: "Récolte des attestations employeur, fiches de paie, contrats. Constitution du dossier de preuves complet pour le certificateur." },
      { title: "Rédaction et présentation", body: "Rédaction claire, sobre, factuelle. Mise en forme conforme aux attentes du certificateur. Relecture finale." },
      { title: "Dépôt et suivi", body: "Dépôt auprès du certificateur, suivi de la recevabilité (réponse sous 2 mois), préparation de la suite (livret 2)." },
    ],
    tips: [
      { title: "Ne sous-estimez pas le livret 1", body: "Le livret 1 conditionne tout : 30% des candidats sont rejetés à cette étape. Documentez chaque expérience précisément." },
      { title: "Rassemblez tous vos justificatifs en amont", body: "Attestations employeur, certificats de travail, bulletins de paie. Sans preuves, pas de recevabilité." },
      { title: "Choisissez le bon diplôme RNCP", body: "Le diplôme doit correspondre à vos missions actuelles ou passées, pas à vos projets. Vérifiez le référentiel d'activités." },
      { title: "Anticipez les délais", body: "Réponse en 2 mois pour le livret 1, puis 6-12 mois pour le livret 2 et la soutenance. Projet à planifier sur 1-2 ans." },
    ],
  },
  {
    slug: "vae-livret-2",
    lang: "fr",
    noun: "rédaction du livret 2 de VAE",
    verb: "rédiger votre livret 2 de VAE",
    tagline: "Validation des Acquis de l'Expérience — Livret 2 de présentation",
    metaNoun: "Livret 2 VAE",
    averageVolume: "60 à 100 pages",
    methodology: [
      { title: "Analyse du référentiel diplôme", body: "Décryptage du référentiel d'activités professionnelles (RAP) et du référentiel de certification. Identification des compétences à démontrer." },
      { title: "Sélection des activités significatives", body: "Choix de 2 à 4 activités professionnelles représentatives couvrant l'ensemble des compétences du diplôme." },
      { title: "Description détaillée des activités", body: "Pour chaque activité : contexte, missions, méthodes, résultats, difficultés, apprentissages. Niveau de détail attendu par le jury." },
      { title: "Démonstration des compétences", body: "Mise en correspondance explicite entre vos activités et les compétences du référentiel. Argumentation rigoureuse." },
      { title: "Préparation de la soutenance orale", body: "Coaching pour la soutenance de 30 à 60 minutes devant le jury. Questions probables, posture, gestion du stress." },
    ],
    tips: [
      { title: "Choisissez 3 activités, pas plus", body: "Le jury préfère 3 activités décrites en profondeur à 10 survolées. Profondeur = preuve de compétence." },
      { title: "Soyez factuel, pas commercial", body: "Le livret 2 n'est pas un CV. Décrivez vos missions précisément, avec des chiffres, des dates, des résultats mesurables." },
      { title: "Anticipez la soutenance dès la rédaction", body: "Chaque phrase peut être questionnée par le jury. N'écrivez rien que vous ne puissiez défendre oralement." },
      { title: "Faites relire par un pair de votre métier", body: "Un regard externe métier détecte les approximations qu'un correcteur académique ne verra pas." },
    ],
  },
  {
    slug: "tfe",
    lang: "fr",
    noun: "rédaction de TFE",
    verb: "rédiger votre TFE",
    tagline: "Travail de Fin d'Études — Bachelier, BTS, école professionnelle",
    metaNoun: "Rédaction de TFE",
    averageVolume: "50 à 80 pages",
    methodology: [
      { title: "Choix de la thématique professionnelle", body: "Sujet ancré dans votre stage ou votre futur métier. Problématique opérationnelle qui apporte une vraie valeur au terrain." },
      { title: "Cadre théorique adapté", body: "Mobilisation des concepts pertinents pour votre profession. Sources professionnelles et académiques équilibrées." },
      { title: "Étude de terrain ou analyse de cas", body: "Recueil de données concrètes : entretiens, questionnaires, observations en stage, analyse documentaire." },
      { title: "Rédaction et plan", body: "Structure rigoureuse : introduction, cadre théorique, méthodologie, analyse, discussion, conclusion, recommandations professionnelles." },
      { title: "Soutenance et défense", body: "Préparation du support visuel, des questions du jury, de la posture professionnelle attendue." },
    ],
    tips: [
      { title: "Ancrez le TFE dans le terrain", body: "Le jury évalue votre capacité à transposer vos savoirs en pratique. Sans terrain, pas de TFE." },
      { title: "Conservez la mémoire de votre stage", body: "Tenez un journal de stage dès le début. Vous y puiserez situations concrètes et anecdotes pour la rédaction." },
      { title: "Formulez des recommandations actionnables", body: "Le TFE doit déboucher sur des propositions concrètes pour le terrain, pas sur une réflexion abstraite." },
    ],
  },
  {
    slug: "pfe",
    lang: "fr",
    noun: "rédaction de PFE",
    verb: "rédiger votre PFE",
    tagline: "Projet de Fin d'Études — École d'ingénieur, école de commerce",
    metaNoun: "Rédaction de PFE",
    averageVolume: "60 à 100 pages",
    methodology: [
      { title: "Définition du projet et du cahier des charges", body: "Cadrage avec votre entreprise d'accueil et votre école. Définition des livrables, du périmètre et des contraintes techniques ou managériales." },
      { title: "État de l'art technique", body: "Revue des solutions existantes, des technologies utilisées, des méthodes éprouvées. Positionnement de votre projet." },
      { title: "Conception et développement", body: "Description rigoureuse des choix techniques, des architectures, des outils. Justification de chaque décision." },
      { title: "Tests, validation, résultats", body: "Présentation des protocoles de test, des résultats obtenus, des écarts avec les objectifs initiaux. Analyse critique." },
      { title: "Soutenance technique", body: "Démonstration du projet, présentation des résultats, défense des choix techniques face à un jury d'ingénieurs ou de managers." },
    ],
    tips: [
      { title: "Documentez au fil de l'eau", body: "Tenez un cahier de bord technique. Reconstituer 6 mois de projet à la fin est un cauchemar." },
      { title: "Validez vos choix avec votre tuteur école", body: "Vos choix techniques doivent être justifiables académiquement, pas seulement opérationnellement." },
      { title: "Prévoyez les démos techniques", body: "Un PFE technique sans démo de soutenance perd beaucoup de points. Anticipez le matériel et les scénarios." },
    ],
  },
  {
    slug: "tfe-infirmier",
    lang: "fr",
    noun: "rédaction de TFE infirmier",
    verb: "rédiger votre TFE infirmier",
    tagline: "Travail de Fin d'Études IFSI — Diplôme d'État Infirmier",
    metaNoun: "TFE Infirmier",
    averageVolume: "40 à 60 pages",
    methodology: [
      { title: "Situation d'appel et questionnement", body: "Description d'une situation clinique vécue en stage. Émergence d'un questionnement professionnel infirmier authentique." },
      { title: "Question de départ et phase exploratoire", body: "Formulation d'une question de départ précise. Entretiens exploratoires avec professionnels infirmiers et lectures préliminaires." },
      { title: "Cadre conceptuel et théorique", body: "Mobilisation des concepts infirmiers (Virginia Henderson, Watson, soins relationnels, posture soignante). Définitions rigoureuses." },
      { title: "Enquête de terrain", body: "Construction et conduite d'entretiens semi-directifs avec 3-5 infirmiers diplômés. Retranscription intégrale." },
      { title: "Analyse et discussion", body: "Analyse thématique des entretiens. Mise en perspective avec le cadre conceptuel. Limites et perspectives professionnelles." },
    ],
    tips: [
      { title: "La situation d'appel doit être vécue", body: "Le jury déteste les situations inventées. Choisissez un moment fort de stage qui vous a réellement questionné." },
      { title: "Anonymisez impérativement les patients", body: "Secret professionnel obligatoire. Pseudonymes, modification de l'âge, du sexe si nécessaire pour brouiller l'identification." },
      { title: "Citez des auteurs en soins infirmiers", body: "Walter Hesbeen, Marie-Françoise Collière, Virginia Henderson. Le jury attend des références spécifiquement infirmières." },
      { title: "Préparez la soutenance dès la rédaction", body: "20 minutes de présentation, 20 minutes de questions. Le jury cherchera surtout votre posture réflexive professionnelle." },
    ],
  },
  {
    slug: "rapport-de-stage",
    lang: "fr",
    noun: "rédaction de rapport de stage",
    verb: "rédiger votre rapport de stage",
    tagline: "Rapport de stage BTS, DUT, Licence, Master",
    metaNoun: "Rapport de Stage",
    averageVolume: "30 à 60 pages",
    methodology: [
      { title: "Présentation de l'entreprise d'accueil", body: "Histoire, secteur, marché, organigramme, positionnement concurrentiel. Analyse stratégique synthétique." },
      { title: "Description des missions confiées", body: "Cadrage précis des tâches, des responsabilités, des projets pilotés. Niveau de détail attendu par le tuteur." },
      { title: "Analyse d'une problématique du stage", body: "Identification d'un enjeu opérationnel ou stratégique observé en stage. Diagnostic et analyse critique." },
      { title: "Recommandations professionnelles", body: "Propositions concrètes et chiffrées pour l'entreprise. Lien avec vos apprentissages académiques." },
      { title: "Bilan personnel et professionnel", body: "Compétences acquises, difficultés rencontrées, projet professionnel. Hauteur de réflexion attendue selon le niveau du diplôme." },
    ],
    tips: [
      { title: "Demandez les chiffres à l'entreprise", body: "CA, effectif, parts de marché, KPIs de votre service. Sans données, le rapport reste descriptif et superficiel." },
      { title: "Ne tombez pas dans le panégyrique", body: "Le rapport n'est pas une plaquette. Analysez avec recul : forces ET faiblesses observées." },
      { title: "Soignez les annexes", body: "Documents internes, organigrammes, brochures, captures d'écran. Une annexe riche compense un développement court." },
    ],
  },
  {
    slug: "article-scientifique",
    lang: "fr",
    noun: "rédaction d'article scientifique",
    verb: "rédiger votre article scientifique",
    tagline: "Article pour revue à comité de lecture, communication, working paper",
    metaNoun: "Article Scientifique",
    averageVolume: "15 à 30 pages (8 000 à 12 000 mots)",
    methodology: [
      { title: "Choix de la revue cible", body: "Identification de la revue adaptée (classement CNRS, FNEGE, HCERES, Scimago Q1-Q4). Étude du format imposé et des thématiques publiées." },
      { title: "Construction du papier (IMRaD)", body: "Structure standard : Introduction, Méthodologie, Résultats, Discussion. Articulation claire entre la contribution annoncée et démontrée." },
      { title: "Revue de littérature ciblée", body: "Recensement des articles récents (5 dernières années) sur le sujet. Identification du gap scientifique comblé par l'article." },
      { title: "Méthodologie reproductible", body: "Description précise permettant à un autre chercheur de répliquer l'étude. Protocole, échantillon, traitement des données." },
      { title: "Soumission et réponses aux reviewers", body: "Lettre au rédacteur en chef, formatage strict de la revue, réponses point par point aux reviewers (rebutal letter) en cas de revisions majeures." },
    ],
    tips: [
      { title: "Lisez 3 articles publiés dans la revue cible", body: "Style, longueur, structure, ton : chaque revue a ses codes. Calquez-vous dessus." },
      { title: "Le titre se rédige en dernier", body: "Un bon titre tient en 15 mots, contient le résultat principal et les mots-clés. À retravailler 10 fois." },
      { title: "Préparez 3 versions du résumé", body: "Résumé long pour la revue, court pour les conférences, vulgarisé pour LinkedIn. Chacune sert un public différent." },
      { title: "Anticipez le rejet", body: "60% des soumissions sont rejetées en première instance. Préparez 2 revues de repli avant même la première soumission." },
    ],
  },
  {
    slug: "powerpoint-soutenance",
    lang: "fr",
    noun: "création de PowerPoint de soutenance",
    verb: "créer votre PowerPoint de soutenance",
    tagline: "Support visuel professionnel pour soutenance académique",
    metaNoun: "PowerPoint Soutenance",
    averageVolume: "15 à 25 diapositives",
    methodology: [
      { title: "Décryptage du timing imposé", body: "20 minutes ? 30 minutes ? Le timing conditionne le nombre de diapositives (règle : 1 slide par minute environ)." },
      { title: "Trame narrative", body: "Storytelling académique : problématique, méthodologie, résultats, contributions, limites. Fil rouge visible du début à la fin." },
      { title: "Design visuel sobre et professionnel", body: "Palette sobre (2-3 couleurs max), typographie lisible, schémas plutôt que blocs de texte, hiérarchie visuelle claire." },
      { title: "Schémas et graphiques", body: "Visualisation des concepts clés (cadre théorique, méthodologie) et des résultats quantitatifs. Schémas vectoriels propres." },
      { title: "Préparation des transitions", body: "Notes de présentation pour chaque diapositive. Transitions verbales soignées entre parties." },
    ],
    tips: [
      { title: "10 mots maximum par diapo", body: "Le jury vous écoute, ne vous lit pas. Une diapo surchargée détourne l'attention." },
      { title: "Une idée = une diapo", body: "Si vous voulez dire deux choses, faites deux diapos. La clarté l'emporte sur l'économie." },
      { title: "Préparez une slide « questions »", body: "Slide finale avec récap visuel pour relancer le jury en phase questions. Garde la main sur le sujet." },
      { title: "Imprimez votre support en backup", body: "Une clé USB qui plante 5 minutes avant la soutenance, ça arrive. Toujours une version papier et une PDF en mail." },
    ],
  },
  {
    slug: "pitch-soutenance",
    lang: "fr",
    noun: "coaching pitch de soutenance",
    verb: "préparer votre pitch de soutenance",
    tagline: "Coaching oral pour soutenance — Posture, argumentation, gestion du stress",
    metaNoun: "Pitch Soutenance",
    averageVolume: "1 à 3 séances de coaching (1h chacune)",
    methodology: [
      { title: "Décryptage du jury et des attentes", body: "Profil des membres du jury (président, rapporteurs, examinateurs). Anticipation de leurs sujets de prédilection et zones d'attaque." },
      { title: "Construction du pitch", body: "Présentation orale structurée : 20 à 30 minutes avec accroche, problématique, méthodologie, contributions, limites. Phrasé naturel et fluide." },
      { title: "Travail de la posture", body: "Voix, regard, gestuelle, occupation de l'espace. Travail de la respiration et de la gestion du stress." },
      { title: "Simulation de questions du jury", body: "Banque de 30 questions types par discipline. Entraînement à la réponse argumentée en 60 secondes." },
      { title: "Répétitions filmées", body: "Enregistrement des répétitions, analyse à froid, ajustements progressifs. 3 répétitions minimum recommandées." },
    ],
    tips: [
      { title: "Les 60 premières secondes sont décisives", body: "Le jury se forge une opinion d'emblée. Préparez votre intro mot pour mot, jamais improvisée." },
      { title: "Reformulez chaque question avant de répondre", body: "Gagne du temps, montre l'écoute, et vous évite de répondre à côté. « Si je vous comprends bien, vous me demandez si... »" },
      { title: "Acceptez de ne pas savoir", body: "« Je ne sais pas, c'est une piste future intéressante » vaut mille fois mieux qu'une réponse fumeuse. Le jury repère immédiatement le bluff." },
      { title: "Dormez la nuit avant", body: "Stimulants, révisions tardives = catastrophe. Le pitch se joue au calme, pas à l'épuisement." },
    ],
  },
  {
    slug: "correction-memoire",
    lang: "fr",
    noun: "correction de mémoire",
    verb: "corriger votre mémoire",
    tagline: "Correction orthographique, syntaxique et académique — Mémoire de Master, Licence, BTS, DCG, DSCG",
    metaNoun: "Correction de Mémoire",
    averageVolume: "60 à 120 pages corrigées en 5 à 10 jours",
    methodology: [
      { title: "Lecture intégrale et diagnostic", body: "Première lecture complète du mémoire pour identifier les problèmes globaux : structure, cohérence du plan, respect de la problématique, niveau de langue. Diagnostic envoyé avant correction." },
      { title: "Correction orthographique et grammaticale", body: "Reprise systématique de l'orthographe, de la grammaire, de la conjugaison, de la ponctuation et de la typographie. Suivi des modifications activé pour transparence totale." },
      { title: "Correction syntaxique et stylistique", body: "Reformulation des phrases lourdes, suppression des répétitions, harmonisation des temps, fluidification du style académique sans dénaturer votre voix." },
      { title: "Vérification des références et normes", body: "Contrôle des citations, de la bibliographie et du respect des normes APA, Vancouver, Harvard ou AFNOR selon votre université." },
      { title: "Relecture finale et livraison", body: "Seconde passe par un correcteur différent pour traquer les erreurs résiduelles. Livraison avec rapport de correction détaillé et version propre." },
    ],
    tips: [
      { title: "Faites corriger après votre propre relecture", body: "Relisez-vous d'abord : vous repérerez les fautes évidentes. Le correcteur professionnel détectera les erreurs invisibles à vos yeux fatigués." },
      { title: "Prévoyez 7 à 10 jours avant le dépôt", body: "Une correction sérieuse demande du temps. Évitez la précipitation : un mémoire corrigé en 24h reste perfectible." },
      { title: "Fournissez les consignes officielles", body: "Modèle de page de garde, charte graphique de l'université, normes bibliographiques exigées. Tout détail compte pour la conformité." },
      { title: "Acceptez les remarques de fond", body: "Un bon correcteur signale aussi les incohérences argumentatives. Considérez ces retours comme une chance d'améliorer votre note." },
    ],
  },
  {
    slug: "relecture-memoire",
    lang: "fr",
    noun: "relecture de mémoire",
    verb: "relire votre mémoire",
    tagline: "Relecture professionnelle, polissage final — Mémoire prêt à soutenir",
    metaNoun: "Relecture de Mémoire",
    averageVolume: "60 à 120 pages relues en 3 à 7 jours",
    methodology: [
      { title: "Lecture critique du fond", body: "Vérification de la cohérence générale : la problématique est-elle traitée ? Les parties s'enchaînent-elles logiquement ? Les transitions sont-elles fluides ?" },
      { title: "Polissage de la forme", body: "Correction des coquilles résiduelles, harmonisation des temps verbaux, suppression des tics de langage, allègement des passages denses." },
      { title: "Vérification de la mise en page", body: "Numérotation des titres, table des matières automatique, légendes des figures et tableaux, pagination, sommaire des annexes." },
      { title: "Contrôle bibliographique", body: "Chaque citation présente dans le texte doit figurer en bibliographie, et inversement. Format de référence harmonisé." },
      { title: "Note de synthèse pour l'auteur", body: "Document récapitulatif des modifications effectuées + suggestions d'amélioration pour l'oral de soutenance." },
    ],
    tips: [
      { title: "Distinguez relecture et correction", body: "Relecture = polissage final d'un texte déjà propre. Correction = reprise en profondeur. Si vous doutez de votre niveau, optez pour la correction." },
      { title: "Imprimez avant la relecture finale", body: "Vos yeux détectent mieux les erreurs sur papier qu'à l'écran. Un dernier passage stylo en main avant impression définitive." },
      { title: "Lisez votre intro et conclusion à voix haute", body: "Ce sont les parties que le jury lit en premier. Toute lourdeur s'entend à l'oral et doit être lissée." },
      { title: "Vérifiez le respect du nombre de pages", body: "Beaucoup d'universités imposent des seuils stricts (ex : 80 pages hors annexes). Une page de trop = renvoi sans soutenance." },
    ],
  },
  {
    slug: "memoire-urgent",
    lang: "fr",
    noun: "rédaction de mémoire urgent",
    verb: "rédiger votre mémoire en urgence",
    tagline: "Mémoire express en 1 à 2 semaines — Équipe dédiée, livraisons partielles",
    metaNoun: "Mémoire Urgent",
    averageVolume: "60 à 120 pages livrées en 7 à 14 jours",
    methodology: [
      { title: "Diagnostic express du projet", body: "Brief en 30 minutes par téléphone ou WhatsApp : sujet, problématique, plan déjà existant, sources disponibles, deadline ferme. Engagement écrit sur le délai." },
      { title: "Équipe dédiée et planning serré", body: "Mobilisation d'un binôme rédacteur + relecteur affecté à plein temps à votre projet. Planning par jour avec jalons de livraison partielle." },
      { title: "Livraisons partielles tous les 2-3 jours", body: "Vous recevez les parties au fur et à mesure (introduction, cadre théorique, méthodologie, analyse, conclusion) pour valider et corriger en parallèle." },
      { title: "Recherche documentaire accélérée", body: "Accès direct aux bases académiques (Cairn, JSTOR, Google Scholar). Bibliographie ciblée sur 30 à 40 références majeures." },
      { title: "Anti-plagiat et livraison finale", body: "Passage Compilatio/Turnitin systématique (< 5%). Version finale propre + version Word avec suivi des modifications + bibliographie formatée." },
    ],
    tips: [
      { title: "Soyez transparent dès le brief", body: "Cachez votre directeur, votre niveau, votre plan existant et le résultat sera médiocre. Plus le brief est complet, plus vite on avance." },
      { title: "Bloquez vos soirées pour la relecture", body: "Même en express, vous devez relire chaque partie sous 24h pour validation. Sans votre disponibilité, le délai explose." },
      { title: "Ne demandez pas l'impossible", body: "Un mémoire de qualité en 48h n'existe pas. 7 jours minimum pour 60 pages, 10-14 jours pour 100+ pages. Au-delà, c'est du bricolage." },
      { title: "Anti-plagiat obligatoire avant dépôt", body: "Un mémoire urgent doit ABSOLUMENT passer Compilatio avant remise. Aucune université ne pardonne le plagiat, même sous pression de délai." },
    ],
  },
  {
    slug: "detection-ia-memoire",
    lang: "fr",
    noun: "détection IA et humanisation de mémoire",
    verb: "rendre votre mémoire indétectable par les détecteurs IA",
    tagline: "Réécriture humaine de mémoires rédigés avec ChatGPT, Claude ou Gemini — Compatible Compilatio AI, Turnitin AI, GPTZero",
    metaNoun: "Détection IA Mémoire",
    averageVolume: "60 à 120 pages humanisées en 3 à 7 jours",
    methodology: [
      { title: "Diagnostic des passages détectés", body: "Passage de votre texte dans Compilatio Magister+, Turnitin AI et GPTZero. Identification des paragraphes flaggés (généralement 40 à 90% pour du ChatGPT brut)." },
      { title: "Réécriture humaine paragraphe par paragraphe", body: "Reformulation manuelle par un rédacteur académique : variation syntaxique, ajout de transitions naturelles, intégration de marqueurs personnels et de nuances argumentatives." },
      { title: "Ajout de profondeur académique", body: "Enrichissement des analyses, ajout de références bibliographiques précises (page, année, auteur), intégration de votre voix critique et de positionnements argumentés." },
      { title: "Tests multi-détecteurs", body: "Vérification finale sur 4 détecteurs (Compilatio AI, Turnitin AI, GPTZero, ZeroGPT). Objectif : score IA inférieur à 10% sur chaque outil." },
      { title: "Rapport et certificat", body: "Livraison avec captures d'écran des détecteurs avant/après + version Word propre + conseils pour préserver le style humain lors de vos prochaines parties." },
    ],
    tips: [
      { title: "Les universités ont tous les détecteurs maintenant", body: "Depuis 2024, Compilatio, Turnitin et Urkund intègrent la détection IA. Un mémoire 100% ChatGPT est repéré en 5 secondes. La sanction = exclusion pour fraude." },
      { title: "ChatGPT brut est inutilisable tel quel", body: "Tournures répétitives, phrases parfaitement équilibrées, absence d'erreurs, vocabulaire générique. Ces signaux sont des feux rouges pour les détecteurs." },
      { title: "L'IA reste utile en brouillon, pas en final", body: "Utilisez-la pour structurer, brainstormer, résumer. Mais la rédaction finale doit passer par une plume humaine pour éviter la détection." },
      { title: "Anonymat total garanti", body: "Vos fichiers ne sont jamais réutilisés, jamais publiés, jamais stockés au-delà du projet. NDA signé sur demande." },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES — EN
// ─────────────────────────────────────────────────────────────────────────────

export const SERVICES_EN: ServiceDef[] = [
  {
    slug: "dissertation",
    lang: "en",
    noun: "dissertation writing",
    verb: "write your dissertation",
    tagline: "Master's dissertation, undergraduate dissertation, capstone dissertation",
    metaNoun: "Dissertation Writing",
    averageVolume: "80 to 120 pages",
    methodology: [
      { title: "Topic selection and research question", body: "Definition of an original, feasible topic with a clear research question that drives the entire study. Approval from your supervisor." },
      { title: "Literature review and outline", body: "Comprehensive review of recent academic literature (peer-reviewed journals, key monographs). Detailed outline with introduction, theoretical framework, methodology, findings, discussion, conclusion." },
      { title: "Theoretical framework", body: "Mobilization of the field's key theories and concepts. Coherent analytical framework grounded in major academic references." },
      { title: "Research methodology", body: "Justified choice of methodology (qualitative, quantitative, mixed). Construction of instruments (interview guides, surveys) and sample description." },
      { title: "Findings and discussion", body: "Rigorous presentation of collected data, fine-grained analysis, comparison with the theoretical framework. Discussion of contributions, limitations, future research." },
      { title: "Formatting and plagiarism check", body: "Strict compliance with APA, Harvard, or Chicago style. Verification via Turnitin (similarity score below 5%). Complete and formatted bibliography." },
    ],
    tips: [
      { title: "Lock your research question early", body: "A vague research question ruins 80% of dissertations. Phrase it as a question, test it with your supervisor, and don't change it without strong reason." },
      { title: "Cite at least 40 academic sources", body: "Peer-reviewed journal articles, reference books, dissertations. Avoid non-academic sources (Wikipedia, blogs) except for critical commentary." },
      { title: "Anonymize survey data", body: "GDPR / institutional ethics compliance. Pseudonymize respondents, obtain written consent, document in your methodology section." },
      { title: "Prepare for tough viva questions", body: "Examiners look for weaknesses. Anticipate questions on methodological bias, generalizability, and limitations." },
    ],
  },
  {
    slug: "thesis",
    lang: "en",
    noun: "PhD thesis writing",
    verb: "write your PhD thesis",
    tagline: "Doctoral thesis, PhD dissertation, advanced research support",
    metaNoun: "PhD Thesis Writing",
    averageVolume: "200 to 400 pages",
    methodology: [
      { title: "Doctoral framing and state of the art", body: "Definition of an original research question contributing to the scientific field. Exhaustive review of international literature (Web of Science, Scopus)." },
      { title: "Theoretical framework", body: "Mobilization and confrontation of the field's paradigms. Clear epistemological positioning (positivist, constructivist, interpretivist)." },
      { title: "Robust methodological design", body: "Rigorous justification of methodological choices. Triangulation of data, internal and external validity. Doctoral committee follow-up." },
      { title: "Chapter production", body: "Iterative writing with your supervisor. Logical articulation between chapters, argumentative thread across 300+ pages." },
      { title: "Intermediate paper publications", body: "Publication strategy in peer-reviewed journals. Conference papers at international venues." },
      { title: "Viva voce defense", body: "Examiner preparation, oral preparation, handling of international jury questions. Professional visual support." },
    ],
    tips: [
      { title: "Publish early, publish often", body: "Aim for 2–3 published papers before defense. This is the decisive criterion for landing an academic position." },
      { title: "Keep a weekly thesis journal", body: "Record decisions, doubts, readings, meetings. Essential for methodological retrospection and for staying on track over 4 years." },
      { title: "Build your network from year 1", body: "Conferences, doctoral schools, PhD days. Your supervisor cannot give you everything." },
      { title: "Start writing the manuscript early", body: "Begin writing in year 2, not year 4. Each chapter validated by your supervisor avoids massive rewrites." },
    ],
  },
  {
    slug: "capstone-project",
    lang: "en",
    noun: "capstone project writing",
    verb: "write your capstone project",
    tagline: "Final-year capstone project — Bachelor, Master, MBA",
    metaNoun: "Capstone Project",
    averageVolume: "50 to 80 pages",
    methodology: [
      { title: "Project scope and stakeholder alignment", body: "Cadrage with your host organization and faculty. Definition of deliverables, scope, technical and managerial constraints." },
      { title: "State of the art / industry review", body: "Review of existing solutions, technologies, and best practices. Positioning of your project." },
      { title: "Design and execution", body: "Rigorous description of technical or strategic choices, architectures, tools. Justification of each decision." },
      { title: "Testing and validation", body: "Test protocols, results, gaps with initial objectives. Critical analysis." },
      { title: "Capstone defense", body: "Project demonstration, results presentation, defense of design choices before a faculty and industry panel." },
    ],
    tips: [
      { title: "Document as you go", body: "Keep a technical or project logbook. Reconstructing 6 months of work at the end is a nightmare." },
      { title: "Validate choices with your faculty supervisor", body: "Your decisions must be defensible academically, not only operationally." },
      { title: "Plan a working demo for the defense", body: "A capstone without a demo loses major points. Prepare equipment and demo scenarios." },
    ],
  },
  {
    slug: "internship-report",
    lang: "en",
    noun: "internship report writing",
    verb: "write your internship report",
    tagline: "Internship report — undergraduate and graduate programs",
    metaNoun: "Internship Report",
    averageVolume: "30 to 60 pages",
    methodology: [
      { title: "Host company presentation", body: "History, sector, market, organization chart, competitive positioning. Synthetic strategic analysis." },
      { title: "Description of assigned missions", body: "Precise scope of tasks, responsibilities, projects led. Level of detail expected by your supervisor." },
      { title: "Analysis of an operational issue", body: "Identification of an operational or strategic issue observed. Diagnosis and critical analysis." },
      { title: "Professional recommendations", body: "Concrete and quantified proposals for the company. Link with your academic learning." },
      { title: "Personal and professional review", body: "Skills acquired, difficulties encountered, career plan." },
    ],
    tips: [
      { title: "Ask the company for numbers", body: "Revenue, headcount, market share, KPIs. Without data, the report stays descriptive and superficial." },
      { title: "Avoid pure praise", body: "The report is not a brochure. Analyze with distance: strengths AND weaknesses observed." },
      { title: "Care for appendices", body: "Internal documents, org charts, brochures, screenshots. A rich appendix compensates for short development." },
    ],
  },
  {
    slug: "research-paper",
    lang: "en",
    noun: "research paper writing",
    verb: "write your research paper",
    tagline: "Peer-reviewed journal article, conference paper, working paper",
    metaNoun: "Research Paper",
    averageVolume: "15 to 30 pages (8,000 to 12,000 words)",
    methodology: [
      { title: "Target journal selection", body: "Identification of the journal (Scimago Q1–Q4, ABS ranking). Study of imposed format and published themes." },
      { title: "IMRaD structure", body: "Standard structure: Introduction, Methods, Results, Discussion. Clear articulation between announced and demonstrated contribution." },
      { title: "Targeted literature review", body: "Review of recent articles (past 5 years). Identification of the scientific gap filled by the paper." },
      { title: "Reproducible methodology", body: "Precise description allowing another researcher to replicate the study. Protocol, sample, data treatment." },
      { title: "Submission and reviewer responses", body: "Cover letter to the editor, strict formatting, point-by-point responses to reviewers (rebuttal letter)." },
    ],
    tips: [
      { title: "Read 3 articles from the target journal", body: "Style, length, structure, tone: each journal has its codes. Match them." },
      { title: "Write the title last", body: "A good title fits in 15 words, contains the main result and keywords. Iterate 10 times." },
      { title: "Anticipate rejection", body: "60% of submissions are rejected on first round. Prepare 2 backup journals before even the first submission." },
    ],
  },
  {
    slug: "defense-presentation",
    lang: "en",
    noun: "defense presentation design",
    verb: "build your defense presentation",
    tagline: "Professional slide deck for academic defense",
    metaNoun: "Defense Presentation",
    averageVolume: "15 to 25 slides",
    methodology: [
      { title: "Timing decoding", body: "20 minutes? 30 minutes? Timing drives slide count (rule of thumb: 1 slide per minute)." },
      { title: "Narrative arc", body: "Academic storytelling: research question, methodology, findings, contributions, limitations." },
      { title: "Clean, professional design", body: "Sober palette (2–3 colors max), readable typography, diagrams over text walls, clear visual hierarchy." },
      { title: "Diagrams and charts", body: "Visualization of key concepts (framework, methodology) and quantitative findings. Clean vector graphics." },
      { title: "Transition preparation", body: "Speaker notes per slide. Polished verbal transitions between sections." },
    ],
    tips: [
      { title: "10 words maximum per slide", body: "The jury listens to you, doesn't read. An overloaded slide steals attention." },
      { title: "One idea = one slide", body: "If you want to say two things, make two slides. Clarity beats economy." },
      { title: "Print a backup", body: "A USB stick crashing 5 minutes before defense happens. Always a paper version and a PDF in your inbox." },
    ],
  },
  {
    slug: "defense-pitch",
    lang: "en",
    noun: "defense pitch coaching",
    verb: "prepare your defense pitch",
    tagline: "Oral coaching for academic defense — posture, argument, stress management",
    metaNoun: "Defense Pitch Coaching",
    averageVolume: "1 to 3 coaching sessions (1h each)",
    methodology: [
      { title: "Jury decoding", body: "Profile of jury members (chair, examiners). Anticipation of their pet topics and attack zones." },
      { title: "Pitch construction", body: "Structured oral: 20 to 30 minutes with hook, research question, methodology, contributions, limitations." },
      { title: "Posture work", body: "Voice, eye contact, gestures, space occupation. Breathing and stress management." },
      { title: "Mock jury questions", body: "Bank of 30 typical questions per discipline. Training on 60-second argued answers." },
      { title: "Filmed rehearsals", body: "Recording of rehearsals, cold-blooded analysis, progressive adjustments. Minimum 3 rehearsals recommended." },
    ],
    tips: [
      { title: "The first 60 seconds decide everything", body: "The jury forms an opinion right away. Prepare your intro word for word, never improvised." },
      { title: "Reformulate each question before answering", body: "Buys time, shows listening, prevents off-topic answers." },
      { title: "Accept not knowing", body: "« I don't know, that's an interesting future direction » beats a vague answer. The jury spots bluffing instantly." },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COUNTRIES — FR
// ─────────────────────────────────────────────────────────────────────────────

const cityList = (...names: string[]) =>
  names.map((n) => ({
    slug: n
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    name: n,
  }));

export const COUNTRIES_FR: CountryDef[] = [
  {
    slug: "france",
    lang: "fr",
    name: "France",
    iso: "FR",
    flag: "🇫🇷",
    prep: "en France",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+33",
    universities: ["Sorbonne Université", "Paris-Dauphine", "Sciences Po Paris", "HEC Paris", "ESSEC", "EM Lyon", "ESC Clermont", "Université de Strasbourg", "Université de Bordeaux", "Université de Lille", "Université Toulouse", "Aix-Marseille Université"],
    cities: cityList("Paris", "Lyon", "Marseille", "Toulouse", "Bordeaux", "Lille", "Nantes", "Strasbourg", "Montpellier", "Nice", "Rennes", "Grenoble", "Rouen", "Reims", "Dijon", "Angers", "Le Havre", "Tours", "Clermont-Ferrand", "Brest", "Limoges", "Amiens", "Aix-en-Provence", "Besançon", "Metz", "Caen", "Mulhouse", "Perpignan", "Orléans", "Nancy"),
    academicNotes: "Normes APA, Vancouver ou Harvard. Anti-plagiat Compilatio (taux exigé inférieur à 5%). Soutenance orale obligatoire. Système LMD : Licence (Bac+3), Master (Bac+5), Doctorat (Bac+8).",
  },
  {
    slug: "belgique",
    lang: "fr",
    name: "Belgique",
    iso: "BE",
    flag: "🇧🇪",
    prep: "en Belgique",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+32",
    universities: ["UCLouvain", "ULB (Université libre de Bruxelles)", "Université de Liège", "UMons", "UNamur", "Solvay Brussels School", "ICHEC Brussels Management School", "HEC Liège", "Haute École Léonard de Vinci"],
    cities: cityList("Bruxelles", "Liège", "Charleroi", "Namur", "Mons", "Louvain-la-Neuve", "Tournai", "Verviers", "La Louvière", "Mouscron", "Wavre", "Nivelles", "Arlon", "Marche-en-Famenne"),
    academicNotes: "Système LMD harmonisé européen (3+2+3). TFE en haute école, mémoire en master universitaire. Anti-plagiat Compilatio ou Ouriginal. Mention obligatoire pour la suite (master, doctorat).",
  },
  {
    slug: "suisse",
    lang: "fr",
    name: "Suisse",
    iso: "CH",
    flag: "🇨🇭",
    prep: "en Suisse",
    currency: "CHF",
    pricePerPage: "35 CHF",
    phoneFormat: "+41",
    universities: ["Université de Genève", "Université de Lausanne", "EPFL", "ETH Zürich", "HEC Lausanne", "IMD Business School", "Université de Neuchâtel", "Université de Fribourg"],
    cities: cityList("Genève", "Lausanne", "Zurich", "Berne", "Bâle", "Neuchâtel", "Fribourg", "Sion", "Lugano", "Bienne", "La Chaux-de-Fonds", "Yverdon"),
    academicNotes: "Système universitaire trilingue (français, allemand, italien) — partie francophone : Genève, Lausanne, Neuchâtel, Fribourg, Sion. Standards académiques élevés (CSE, swissuniversities). Bibliographie exhaustive attendue.",
  },
  {
    slug: "luxembourg",
    lang: "fr",
    name: "Luxembourg",
    iso: "LU",
    flag: "🇱🇺",
    prep: "au Luxembourg",
    currency: "EUR",
    pricePerPage: "35 €",
    phoneFormat: "+352",
    universities: ["Université du Luxembourg", "Luxembourg School of Business", "Sacred Heart University Luxembourg"],
    cities: cityList("Luxembourg-Ville", "Esch-sur-Alzette", "Differdange", "Dudelange", "Belvaux"),
    academicNotes: "Université trilingue (français, allemand, anglais). Normes académiques européennes. Master in Finance, Management, European Law particulièrement reconnus.",
  },
  {
    slug: "monaco",
    lang: "fr",
    name: "Monaco",
    iso: "MC",
    flag: "🇲🇨",
    prep: "à Monaco",
    currency: "EUR",
    pricePerPage: "35 €",
    phoneFormat: "+377",
    universities: ["International University of Monaco (IUM)"],
    cities: cityList("Monaco", "Monte-Carlo", "La Condamine"),
    academicNotes: "Université privée IUM, accréditée DEAC. Cursus en anglais et français. Spécialisation finance, luxe, management international.",
  },
  {
    slug: "andorre",
    lang: "fr",
    name: "Andorre",
    iso: "AD",
    flag: "🇦🇩",
    prep: "en Andorre",
    currency: "EUR",
    pricePerPage: "35 €",
    phoneFormat: "+376",
    universities: ["Universitat d'Andorra"],
    cities: cityList("Andorre-la-Vieille", "Escaldes-Engordany", "Encamp", "Sant Julià de Lòria"),
    academicNotes: "Universitat d'Andorra : seul établissement, cursus en catalan, français, espagnol. Standards LMD européens.",
  },
  {
    slug: "martinique",
    lang: "fr",
    name: "Martinique",
    iso: "MQ",
    flag: "🇲🇶",
    prep: "en Martinique",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+596",
    universities: ["Université des Antilles (campus Schoelcher)", "IUT de la Martinique"],
    cities: cityList("Fort-de-France", "Le Lamentin", "Schoelcher", "Sainte-Marie", "Le Robert"),
    academicNotes: "Université des Antilles — pôle Martinique à Schoelcher. Normes universitaires françaises (LMD). Thématiques liées aux Caraïbes valorisées.",
  },
  {
    slug: "guadeloupe",
    lang: "fr",
    name: "Guadeloupe",
    iso: "GP",
    flag: "🇬🇵",
    prep: "en Guadeloupe",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+590",
    universities: ["Université des Antilles (campus Fouillole)", "IUT de la Guadeloupe"],
    cities: cityList("Pointe-à-Pitre", "Basse-Terre", "Les Abymes", "Le Gosier", "Baie-Mahault"),
    academicNotes: "Université des Antilles — pôle Guadeloupe à Fouillole. Normes universitaires françaises (LMD). Thématiques tropicales, environnement, santé valorisées.",
  },
  {
    slug: "guyane",
    lang: "fr",
    name: "Guyane",
    iso: "GF",
    flag: "🇬🇫",
    prep: "en Guyane",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+594",
    universities: ["Université de Guyane"],
    cities: cityList("Cayenne", "Saint-Laurent-du-Maroni", "Kourou", "Matoury", "Rémire-Montjoly"),
    academicNotes: "Université de Guyane — autonome depuis 2014. Normes universitaires françaises (LMD). Thématiques amazoniennes, biodiversité, santé tropicale valorisées.",
  },
  {
    slug: "la-reunion",
    lang: "fr",
    name: "La Réunion",
    iso: "RE",
    flag: "🇷🇪",
    prep: "à La Réunion",
    currency: "EUR",
    pricePerPage: "30 €",
    phoneFormat: "+262",
    universities: ["Université de La Réunion", "IAE Réunion", "ESIROI"],
    cities: cityList("Saint-Denis", "Saint-Pierre", "Saint-Paul", "Le Tampon", "Saint-André", "Saint-Louis", "Saint-Benoît"),
    academicNotes: "Université de La Réunion — campus du Moufia (Saint-Denis) et Tampon. Normes universitaires françaises. Thématiques océan Indien, tourisme, environnement valorisées.",
  },
  {
    slug: "canada",
    lang: "fr",
    name: "Canada francophone",
    iso: "CA",
    flag: "🇨🇦",
    prep: "au Canada francophone",
    currency: "CAD",
    pricePerPage: "40 CAD",
    phoneFormat: "+1",
    universities: ["Université de Montréal", "Université Laval", "UQAM", "Université de Sherbrooke", "HEC Montréal", "Polytechnique Montréal", "Université d'Ottawa", "Université de Moncton"],
    cities: cityList("Montréal", "Québec", "Sherbrooke", "Gatineau", "Trois-Rivières", "Saguenay", "Lévis", "Drummondville", "Saint-Jérôme", "Moncton"),
    academicNotes: "Système canadien : Baccalauréat (Bac+3), Maîtrise (Bac+5), Doctorat. Normes APA majoritaires. Anti-plagiat Compilatio ou URKUND. Forte exigence rédactionnelle et originalité.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COUNTRIES — EN
// ─────────────────────────────────────────────────────────────────────────────

export const COUNTRIES_EN: CountryDef[] = [
  {
    slug: "united-states",
    lang: "en",
    name: "United States",
    iso: "US",
    flag: "🇺🇸",
    prep: "in the United States",
    currency: "USD",
    pricePerPage: "$35",
    phoneFormat: "+1",
    universities: ["Harvard University", "MIT", "Stanford University", "Yale University", "Princeton University", "Columbia University", "University of Chicago", "UC Berkeley", "NYU Stern", "Wharton School"],
    cities: cityList("New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose", "Austin", "Jacksonville", "Fort Worth", "Columbus", "Charlotte", "San Francisco", "Indianapolis", "Seattle", "Denver", "Washington", "Boston", "Nashville", "Baltimore", "Atlanta", "Miami", "Portland", "Las Vegas", "Detroit", "Memphis"),
    academicNotes: "APA, MLA, Chicago, or Harvard formatting depending on field. Turnitin similarity check (below 15% typically accepted). Strong emphasis on original contribution and critical thinking.",
  },
  {
    slug: "canada",
    lang: "en",
    name: "Canada",
    iso: "CA",
    flag: "🇨🇦",
    prep: "in Canada",
    currency: "CAD",
    pricePerPage: "CAD 40",
    phoneFormat: "+1",
    universities: ["University of Toronto", "McGill University", "University of British Columbia", "University of Alberta", "McMaster University", "Queen's University", "Western University", "University of Waterloo"],
    cities: cityList("Toronto", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Hamilton", "Kitchener", "London", "Victoria", "Halifax", "Saskatoon"),
    academicNotes: "APA or Chicago formatting predominant. Turnitin similarity check. Strong research culture, emphasis on critical analysis.",
  },
  {
    slug: "united-kingdom",
    lang: "en",
    name: "United Kingdom",
    iso: "GB",
    flag: "🇬🇧",
    prep: "in the United Kingdom",
    currency: "GBP",
    pricePerPage: "£28",
    phoneFormat: "+44",
    universities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL", "LSE", "King's College London", "University of Edinburgh", "University of Manchester", "University of Warwick", "Durham University"],
    cities: cityList("London", "Manchester", "Birmingham", "Glasgow", "Liverpool", "Bristol", "Edinburgh", "Leeds", "Sheffield", "Cardiff", "Belfast", "Nottingham", "Newcastle", "Brighton", "Cambridge", "Oxford", "Coventry", "Reading", "Aberdeen", "Plymouth"),
    academicNotes: "Harvard, OSCOLA, or APA depending on field. Turnitin checks. Emphasis on critical engagement with literature, original argument, and viva voce defense at PhD level.",
  },
  {
    slug: "australia",
    lang: "en",
    name: "Australia",
    iso: "AU",
    flag: "🇦🇺",
    prep: "in Australia",
    currency: "AUD",
    pricePerPage: "AUD 45",
    phoneFormat: "+61",
    universities: ["University of Melbourne", "Australian National University", "University of Sydney", "University of Queensland", "Monash University", "UNSW Sydney", "University of Western Australia", "University of Adelaide"],
    cities: cityList("Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Newcastle", "Canberra", "Wollongong", "Hobart", "Geelong", "Townsville"),
    academicNotes: "APA or Harvard formatting common. Turnitin checks. Group of Eight universities set high standards for original research and methodological rigor.",
  },
  {
    slug: "sweden",
    lang: "en",
    name: "Sweden",
    iso: "SE",
    flag: "🇸🇪",
    prep: "in Sweden",
    currency: "SEK",
    pricePerPage: "350 SEK",
    phoneFormat: "+46",
    universities: ["Stockholm University", "Lund University", "Uppsala University", "KTH Royal Institute of Technology", "Karolinska Institutet", "Stockholm School of Economics", "Chalmers University of Technology"],
    cities: cityList("Stockholm", "Gothenburg", "Malmö", "Uppsala", "Lund", "Linköping", "Umeå"),
    academicNotes: "Harvard or APA formatting. English the standard for master's and PhD theses. Strong emphasis on theoretical grounding and methodological transparency.",
  },
  {
    slug: "denmark",
    lang: "en",
    name: "Denmark",
    iso: "DK",
    flag: "🇩🇰",
    prep: "in Denmark",
    currency: "DKK",
    pricePerPage: "240 DKK",
    phoneFormat: "+45",
    universities: ["University of Copenhagen", "Aarhus University", "Copenhagen Business School", "Technical University of Denmark", "Aalborg University"],
    cities: cityList("Copenhagen", "Aarhus", "Odense", "Aalborg", "Esbjerg"),
    academicNotes: "Harvard or APA standard. English used for most master's and PhD work. Problem-based learning approach common (especially Aalborg).",
  },
  {
    slug: "norway",
    lang: "en",
    name: "Norway",
    iso: "NO",
    flag: "🇳🇴",
    prep: "in Norway",
    currency: "NOK",
    pricePerPage: "370 NOK",
    phoneFormat: "+47",
    universities: ["University of Oslo", "Norwegian University of Science and Technology (NTNU)", "University of Bergen", "BI Norwegian Business School", "Norwegian School of Economics (NHH)"],
    cities: cityList("Oslo", "Bergen", "Trondheim", "Stavanger", "Tromsø"),
    academicNotes: "Harvard or APA formatting. English the standard for master's and PhD. Emphasis on critical thinking, theoretical depth, and societal relevance.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// LEVELS
// ─────────────────────────────────────────────────────────────────────────────

export const LEVELS_FR: LevelDef[] = [
  { slug: "licence", lang: "fr", name: "Licence", typicalVolume: "40 à 60 pages", desc: "Mémoire de Licence (Bac+3) — synthèse rigoureuse d'un sujet, premier exercice de recherche académique." },
  { slug: "master", lang: "fr", name: "Master", typicalVolume: "80 à 120 pages", desc: "Mémoire de Master (Bac+4 / Bac+5) — recherche approfondie avec terrain et contribution originale." },
];

/**
 * Service × Level matrix: which services support which levels.
 * Services NOT in this map are not paired with levels (URLs without /niveau/...).
 */
export const SERVICE_LEVELS_FR: Record<string, string[]> = {
  "memoire": ["licence", "master"],
  "rapport-de-stage": ["licence", "master"],
  "article-scientifique": ["licence", "master"],
  "pfe": ["licence", "master"],
  "powerpoint-soutenance": ["licence", "master"],
  "pitch-soutenance": ["licence", "master"],
};

export const LEVELS_EN: LevelDef[] = [
  { slug: "bachelor", lang: "en", name: "Bachelor", typicalVolume: "40 to 60 pages", desc: "Undergraduate dissertation — rigorous synthesis of a topic, first research exercise." },
  { slug: "master", lang: "en", name: "Master", typicalVolume: "80 to 120 pages", desc: "Master's dissertation — in-depth research with original contribution." },
  { slug: "phd", lang: "en", name: "PhD", typicalVolume: "200 to 400 pages", desc: "Doctoral thesis — original scientific contribution to the academic field." },
  { slug: "mba", lang: "en", name: "MBA", typicalVolume: "60 to 100 pages", desc: "MBA capstone — strategic project bridging theory and corporate practice." },
  { slug: "undergraduate", lang: "en", name: "Undergraduate", typicalVolume: "30 to 50 pages", desc: "Undergraduate capstone or internship report — entry-level academic and professional writing." },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

export function getServices(lang: Lang): ServiceDef[] {
  return lang === "fr" ? SERVICES_FR : SERVICES_EN;
}
export function getCountries(lang: Lang): CountryDef[] {
  return lang === "fr" ? COUNTRIES_FR : COUNTRIES_EN;
}
export function getLevels(lang: Lang): LevelDef[] {
  return lang === "fr" ? LEVELS_FR : LEVELS_EN;
}

export function findService(lang: Lang, slug: string): ServiceDef | undefined {
  return getServices(lang).find((s) => s.slug === slug);
}
export function findCountry(lang: Lang, slug: string): CountryDef | undefined {
  return getCountries(lang).find((c) => c.slug === slug);
}
export function findCity(country: CountryDef, slug: string) {
  return country.cities.find((c) => c.slug === slug);
}
export function findLevel(lang: Lang, slug: string): LevelDef | undefined {
  return getLevels(lang).find((l) => l.slug === slug);
}

/**
 * Equivalent service mapping FR ↔ EN, used for hreflang pairs.
 * If no equivalent exists (e.g., VAE has no EN equivalent), returns null.
 */
// One-to-one mapping ONLY. When two FR services map to the same EN concept
// (tfe + pfe → capstone-project), pick a single canonical pair and leave the other as null
// so hreflang clusters stay bijective.
export const SERVICE_FR_TO_EN: Record<string, string | null> = {
  "memoire": "dissertation",
  "these": "thesis",
  "vae-livret-1": null,
  "vae-livret-2": null,
  "tfe": "capstone-project",
  "pfe": null,
  "tfe-infirmier": null,
  "rapport-de-stage": "internship-report",
  "article-scientifique": "research-paper",
  "powerpoint-soutenance": "defense-presentation",
  "pitch-soutenance": "defense-pitch",
  "correction-memoire": null,
  "relecture-memoire": null,
  "memoire-urgent": null,
  "detection-ia-memoire": null,
};
export const SERVICE_EN_TO_FR: Record<string, string | null> = {
  "dissertation": "memoire",
  "thesis": "these",
  "capstone-project": "tfe",
  "internship-report": "rapport-de-stage",
  "research-paper": "article-scientifique",
  "defense-presentation": "powerpoint-soutenance",
  "defense-pitch": "pitch-soutenance",
};

export const COUNTRY_FR_TO_EN: Record<string, string | null> = {
  "france": null,
  "belgique": null,
  "suisse": null,
  "luxembourg": null,
  "monaco": null,
  "andorre": null,
  "martinique": null,
  "guadeloupe": null,
  "guyane": null,
  "la-reunion": null,
  "canada": "canada",
};
export const COUNTRY_EN_TO_FR: Record<string, string | null> = {
  "united-states": null,
  "canada": "canada",
  "united-kingdom": null,
  "australia": null,
  "sweden": null,
  "denmark": null,
  "norway": null,
};
