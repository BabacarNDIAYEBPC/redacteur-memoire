/**
 * SEO Programmatic — Rubric axis (Phase 4).
 * 34 rubrics × 50 top francophone cities + 34 base rubric pages = 1734 FR pages.
 * Independent from the Service × Country/City matrix.
 */

export type RubricCategory =
  | "methode"      // Méthodologies (revue litt., problématique, méthodes…)
  | "section"     // Sections du mémoire (intro, conclusion, bibliographie…)
  | "norme"       // Normes (APA, Vancouver, AFNOR)
  | "tfe"         // Spécifique TFE / rapport de stage
  | "vae"         // VAE et blocs de compétences
  | "cadre";      // Cadres (conceptuel, théorique, réglementaire, méthodologique)

export interface RubricDef {
  slug: string;
  /** Display name (Title case) */
  name: string;
  /** Lower-case for sentences ("la revue de littérature") */
  shortLabel: string;
  /** Article ("la" | "le" | "l'" | "les") */
  article: string;
  category: RubricCategory;
  /** One-line definition used in prompts + fallback intro */
  description: string;
  /** Typical volume of the rubric (when applicable) */
  typicalVolume?: string;
}

export const RUBRICS_FR: RubricDef[] = [
  // ─── Méthodologies ────────────────────────────────────────────────────────
  { slug: "revue-litterature", name: "Revue de littérature", shortLabel: "revue de littérature", article: "la", category: "methode",
    description: "Recensement critique et structuré des travaux académiques existants sur le sujet du mémoire.", typicalVolume: "15-25 pages" },
  { slug: "problematique", name: "Problématique", shortLabel: "problématique", article: "la", category: "methode",
    description: "Formulation rigoureuse de la question centrale qui structure la recherche et son angle d'attaque.", typicalVolume: "2-4 pages" },
  { slug: "hypothese-recherche", name: "Hypothèse de recherche", shortLabel: "hypothèse de recherche", article: "l'", category: "methode",
    description: "Énoncé prédictif et testable, issu de la problématique, qui guidera l'analyse empirique.", typicalVolume: "1-3 pages" },
  { slug: "plan-memoire", name: "Plan de mémoire", shortLabel: "plan de mémoire", article: "le", category: "methode",
    description: "Architecture détaillée du mémoire en parties, chapitres et sections, validée par le directeur.", typicalVolume: "2-5 pages" },
  { slug: "methodologie-empirique", name: "Méthodologie empirique", shortLabel: "méthodologie empirique", article: "la", category: "methode",
    description: "Description du dispositif d'enquête : terrain, échantillon, outils de recueil, traitement des données.", typicalVolume: "8-15 pages" },
  { slug: "methode-quantitative", name: "Méthode quantitative", shortLabel: "méthode quantitative", article: "la", category: "methode",
    description: "Approche statistique reposant sur des données chiffrées, questionnaires standardisés et tests d'hypothèses.", typicalVolume: "10-20 pages" },
  { slug: "methode-qualitative", name: "Méthode qualitative", shortLabel: "méthode qualitative", article: "la", category: "methode",
    description: "Approche compréhensive reposant sur entretiens, observations et analyse de contenu en profondeur.", typicalVolume: "10-20 pages" },
  { slug: "etude-de-cas", name: "Étude de cas", shortLabel: "étude de cas", article: "l'", category: "methode",
    description: "Analyse approfondie d'un cas unique ou multiple pour comprendre un phénomène en contexte réel.", typicalVolume: "15-30 pages" },
  { slug: "focus-group", name: "Focus group", shortLabel: "focus group", article: "le", category: "methode",
    description: "Entretien collectif structuré (6-10 participants) pour faire émerger représentations et arguments partagés.", typicalVolume: "8-15 pages" },
  { slug: "observations-in-situ", name: "Observations in situ", shortLabel: "observations in situ", article: "les", category: "methode",
    description: "Recueil de données par observation directe sur le terrain, en contexte naturel d'activité.", typicalVolume: "10-20 pages" },
  { slug: "analyse-entretien", name: "Analyse d'entretien", shortLabel: "analyse d'entretien", article: "l'", category: "methode",
    description: "Traitement des entretiens semi-directifs : retranscription, codage thématique, analyse de contenu.", typicalVolume: "15-30 pages" },
  { slug: "analyse-donnees-quantitatives", name: "Analyse des données quantitatives", shortLabel: "analyse des données quantitatives", article: "l'", category: "methode",
    description: "Traitement statistique (tris à plat, tris croisés, tests de significativité, régressions) sur logiciel adapté.", typicalVolume: "15-30 pages" },
  { slug: "interpretation", name: "Interprétation des résultats", shortLabel: "interprétation des résultats", article: "l'", category: "methode",
    description: "Mise en sens des résultats au regard du cadre théorique et de la problématique.", typicalVolume: "8-15 pages" },
  { slug: "synthese", name: "Synthèse", shortLabel: "synthèse", article: "la", category: "methode",
    description: "Récapitulatif structuré des apports clés du mémoire, transition vers la conclusion.", typicalVolume: "3-6 pages" },

  // ─── Sections du mémoire ──────────────────────────────────────────────────
  { slug: "introduction", name: "Introduction de mémoire", shortLabel: "introduction de mémoire", article: "l'", category: "section",
    description: "Texte d'ouverture qui contextualise, énonce la problématique, annonce le plan et les enjeux.", typicalVolume: "4-8 pages" },
  { slug: "conclusion", name: "Conclusion de mémoire", shortLabel: "conclusion de mémoire", article: "la", category: "section",
    description: "Réponse synthétique à la problématique, limites de l'étude et ouvertures vers de nouvelles recherches.", typicalVolume: "4-8 pages" },
  { slug: "bibliographie", name: "Bibliographie", shortLabel: "bibliographie", article: "la", category: "section",
    description: "Liste exhaustive et normée des sources citées dans le mémoire, classée selon les normes en vigueur.", typicalVolume: "5-15 pages" },
  { slug: "annexes", name: "Annexes de mémoire", shortLabel: "annexes de mémoire", article: "les", category: "section",
    description: "Pièces justificatives (guides d'entretien, questionnaires, retranscriptions, tableaux statistiques).", typicalVolume: "20-50 pages" },
  { slug: "abstract", name: "Abstract", shortLabel: "abstract", article: "l'", category: "section",
    description: "Résumé bilingue (FR/EN) de 200-300 mots présentant problématique, méthode, résultats et conclusion.", typicalVolume: "1 page" },
  { slug: "remerciements", name: "Page de remerciements", shortLabel: "page de remerciements", article: "la", category: "section",
    description: "Page protocolaire adressée au directeur, au jury, à l'entreprise d'accueil et aux proches.", typicalVolume: "1 page" },

  // ─── Normes bibliographiques ──────────────────────────────────────────────
  { slug: "normes-apa", name: "Normes APA", shortLabel: "normes APA", article: "les", category: "norme",
    description: "Référence American Psychological Association (7e édition) pour les citations et la bibliographie." },
  { slug: "normes-vancouver", name: "Normes Vancouver", shortLabel: "normes Vancouver", article: "les", category: "norme",
    description: "Système numérique de référencement utilisé en sciences biomédicales et paramédicales." },
  { slug: "normes-afnor", name: "Normes AFNOR", shortLabel: "normes AFNOR", article: "les", category: "norme",
    description: "Norme française Z44-005 pour la rédaction des références bibliographiques." },

  // ─── TFE et rapport de stage ──────────────────────────────────────────────
  { slug: "tfe", name: "TFE", shortLabel: "travail de fin d'études", article: "le", category: "tfe",
    description: "Travail de fin d'études (infirmier, éducateur, kiné, sage-femme…) à dimension professionnelle et réflexive.", typicalVolume: "40-60 pages" },
  { slug: "rapport-stage", name: "Rapport de stage", shortLabel: "rapport de stage", article: "le", category: "tfe",
    description: "Compte-rendu structuré de l'expérience en entreprise : missions, analyse et bilan personnel.", typicalVolume: "30-60 pages" },
  { slug: "situation-appel", name: "Situation d'appel (TFE)", shortLabel: "situation d'appel", article: "la", category: "tfe",
    description: "Récit d'une situation professionnelle vécue, point de départ du questionnement du TFE infirmier ou éducatif.", typicalVolume: "2-4 pages" },
  { slug: "questionnements", name: "Questionnements (TFE)", shortLabel: "questionnements", article: "les", category: "tfe",
    description: "Étape de problématisation qui transforme la situation d'appel en interrogations professionnelles structurées.", typicalVolume: "3-6 pages" },
  { slug: "question-depart", name: "Question de départ (TFE)", shortLabel: "question de départ", article: "la", category: "tfe",
    description: "Question initiale qui oriente l'ensemble du TFE et appelle l'enquête de terrain.", typicalVolume: "1-3 pages" },

  // ─── VAE ─────────────────────────────────────────────────────────────────
  { slug: "vae", name: "VAE", shortLabel: "validation des acquis de l'expérience", article: "la", category: "vae",
    description: "Dossier de validation des acquis de l'expérience pour l'obtention d'un diplôme par le ministère certificateur.", typicalVolume: "40-80 pages" },
  { slug: "blocs-competences-vae", name: "Blocs de compétences VAE", shortLabel: "blocs de compétences VAE", article: "les", category: "vae",
    description: "Description structurée des blocs de compétences mobilisés dans l'expérience professionnelle, format RNCP.", typicalVolume: "20-40 pages" },

  // ─── Cadres ──────────────────────────────────────────────────────────────
  { slug: "cadre-conceptuel", name: "Cadre conceptuel", shortLabel: "cadre conceptuel", article: "le", category: "cadre",
    description: "Réseau articulé de concepts clés qui structurent la lecture du phénomène étudié.", typicalVolume: "10-20 pages" },
  { slug: "cadre-theorique", name: "Cadre théorique", shortLabel: "cadre théorique", article: "le", category: "cadre",
    description: "Ensemble des théories académiques mobilisées pour analyser le sujet de recherche.", typicalVolume: "15-25 pages" },
  { slug: "cadre-reglementaire", name: "Cadre réglementaire", shortLabel: "cadre réglementaire", article: "le", category: "cadre",
    description: "Recensement des textes législatifs, normes et règlements applicables au sujet.", typicalVolume: "5-15 pages" },
  { slug: "cadre-methodologique", name: "Cadre méthodologique", shortLabel: "cadre méthodologique", article: "le", category: "cadre",
    description: "Justification du choix de la méthode d'enquête et description du protocole de recherche.", typicalVolume: "8-15 pages" },
];

// ─── Top 50 villes francophones ──────────────────────────────────────────────

export interface RubricCity {
  slug: string;
  name: string;
  /** Country slug (FR taxonomy) */
  countrySlug: string;
  /** Country display name */
  countryName: string;
  /** Top universities (real, public names) — used to ground SEO content */
  universities: string[];
  /** Notable specialized schools (business, engineering, IEP, IFSI…) */
  schools?: string[];
  /** Approximate student population (FR-formatted string) */
  studentPop?: string;
  /** Dominant academic specialty or notable disciplines */
  specialty?: string;
}

/**
 * 50 grandes villes francophones, enrichies de données factuelles vérifiables
 * (universités, écoles, spécialités) pour donner à chaque page rubrique × ville
 * un contenu local UNIQUE — condition d'indexation par Google.
 */
export const RUBRIC_CITIES_FR: RubricCity[] = [
  // ─── France — 30 villes ─────────────────────────────────────────────────
  { slug: "paris", name: "Paris", countrySlug: "france", countryName: "France",
    universities: ["Sorbonne Université", "Université Paris Cité", "Université Paris-Panthéon-Assas", "Université Paris Dauphine-PSL", "Université Paris 1 Panthéon-Sorbonne"],
    schools: ["Sciences Po Paris", "HEC Paris", "ESSEC", "ESCP Business School", "Mines Paris-PSL"],
    studentPop: "~700 000", specialty: "droit, sciences humaines, gestion, médecine, ingénierie" },
  { slug: "lyon", name: "Lyon", countrySlug: "france", countryName: "France",
    universities: ["Université Lyon 1 Claude Bernard", "Université Lyon 2 Lumière", "Université Lyon 3 Jean Moulin", "ENS de Lyon"],
    schools: ["EM Lyon Business School", "INSA Lyon", "Sciences Po Lyon", "Centrale Lyon"],
    studentPop: "~170 000", specialty: "santé, sciences sociales, ingénierie, management" },
  { slug: "marseille", name: "Marseille", countrySlug: "france", countryName: "France",
    universities: ["Aix-Marseille Université (AMU)"],
    schools: ["Kedge Business School", "Centrale Marseille", "École d'Architecture de Marseille"],
    studentPop: "~80 000", specialty: "santé, économie, sciences de la mer, droit méditerranéen" },
  { slug: "toulouse", name: "Toulouse", countrySlug: "france", countryName: "France",
    universities: ["Université Toulouse Capitole", "Université Toulouse Jean Jaurès", "Université Toulouse III Paul Sabatier"],
    schools: ["Toulouse Business School (TBS)", "ISAE-SUPAERO", "Sciences Po Toulouse", "INSA Toulouse"],
    studentPop: "~135 000", specialty: "aéronautique, droit, lettres, sciences" },
  { slug: "bordeaux", name: "Bordeaux", countrySlug: "france", countryName: "France",
    universities: ["Université de Bordeaux", "Université Bordeaux Montaigne"],
    schools: ["Kedge Business School Bordeaux", "Sciences Po Bordeaux", "INSEEC Bordeaux"],
    studentPop: "~100 000", specialty: "œnologie, droit, sciences humaines, santé" },
  { slug: "lille", name: "Lille", countrySlug: "france", countryName: "France",
    universities: ["Université de Lille", "Université Catholique de Lille"],
    schools: ["EDHEC Business School", "IÉSEG School of Management", "Sciences Po Lille", "Centrale Lille"],
    studentPop: "~115 000", specialty: "gestion, droit européen, santé, sciences sociales" },
  { slug: "nantes", name: "Nantes", countrySlug: "france", countryName: "France",
    universities: ["Nantes Université"],
    schools: ["Audencia Business School", "Centrale Nantes", "Sciences Po Saint-Germain Nantes"],
    studentPop: "~60 000", specialty: "gestion, génie des procédés, sciences politiques" },
  { slug: "strasbourg", name: "Strasbourg", countrySlug: "france", countryName: "France",
    universities: ["Université de Strasbourg"],
    schools: ["EM Strasbourg Business School", "Sciences Po Strasbourg", "INSA Strasbourg"],
    studentPop: "~55 000", specialty: "droit européen, théologie, sciences politiques, médecine" },
  { slug: "montpellier", name: "Montpellier", countrySlug: "france", countryName: "France",
    universities: ["Université de Montpellier", "Université Paul-Valéry Montpellier 3"],
    schools: ["Montpellier Business School", "SupAgro Montpellier"],
    studentPop: "~75 000", specialty: "médecine (faculté la plus ancienne d'Europe), agronomie, droit" },
  { slug: "nice", name: "Nice", countrySlug: "france", countryName: "France",
    universities: ["Université Côte d'Azur"],
    schools: ["EDHEC Business School Nice", "SKEMA Sophia Antipolis"],
    studentPop: "~35 000", specialty: "droit, économie, intelligence artificielle, tourisme" },
  { slug: "rennes", name: "Rennes", countrySlug: "france", countryName: "France",
    universities: ["Université de Rennes 1", "Université Rennes 2"],
    schools: ["Sciences Po Rennes", "Rennes School of Business", "INSA Rennes"],
    studentPop: "~70 000", specialty: "droit, sciences politiques, numérique, agroalimentaire" },
  { slug: "grenoble", name: "Grenoble", countrySlug: "france", countryName: "France",
    universities: ["Université Grenoble Alpes"],
    schools: ["Grenoble École de Management (GEM)", "Sciences Po Grenoble", "Grenoble INP"],
    studentPop: "~65 000", specialty: "ingénierie, physique, management de l'innovation" },
  { slug: "rouen", name: "Rouen", countrySlug: "france", countryName: "France",
    universities: ["Université de Rouen Normandie"],
    schools: ["NEOMA Business School Rouen", "INSA Rouen"],
    studentPop: "~32 000", specialty: "santé, lettres, chimie fine" },
  { slug: "reims", name: "Reims", countrySlug: "france", countryName: "France",
    universities: ["Université de Reims Champagne-Ardenne (URCA)"],
    schools: ["NEOMA Business School Reims", "Sciences Po Reims (campus euro-américain)"],
    studentPop: "~30 000", specialty: "œnologie, droit, sciences politiques" },
  { slug: "dijon", name: "Dijon", countrySlug: "france", countryName: "France",
    universities: ["Université de Bourgogne"],
    schools: ["Burgundy School of Business (BSB)", "Sciences Po Dijon (campus euro-orient)"],
    studentPop: "~35 000", specialty: "œnologie, sciences du goût, droit" },
  { slug: "angers", name: "Angers", countrySlug: "france", countryName: "France",
    universities: ["Université d'Angers", "Université Catholique de l'Ouest"],
    schools: ["ESSCA School of Management", "ESEO", "ESAIP"],
    studentPop: "~40 000", specialty: "tourisme, végétal, sciences sociales" },
  { slug: "le-havre", name: "Le Havre", countrySlug: "france", countryName: "France",
    universities: ["Université Le Havre Normandie"],
    schools: ["EM Normandie Le Havre", "Sciences Po Le Havre (campus euro-asiatique)"],
    studentPop: "~12 000", specialty: "logistique portuaire, commerce international" },
  { slug: "tours", name: "Tours", countrySlug: "france", countryName: "France",
    universities: ["Université de Tours"],
    schools: ["Polytech Tours", "ESCEM Tours"],
    studentPop: "~30 000", specialty: "lettres modernes, médecine, sciences" },
  { slug: "clermont-ferrand", name: "Clermont-Ferrand", countrySlug: "france", countryName: "France",
    universities: ["Université Clermont Auvergne"],
    schools: ["ESC Clermont Business School", "SIGMA Clermont"],
    studentPop: "~38 000", specialty: "médecine, sciences de la terre, gestion" },
  { slug: "brest", name: "Brest", countrySlug: "france", countryName: "France",
    universities: ["Université de Bretagne Occidentale (UBO)"],
    schools: ["ENSTA Bretagne", "École Navale", "IMT Atlantique"],
    studentPop: "~25 000", specialty: "sciences marines, ingénierie navale, droit maritime" },
  { slug: "limoges", name: "Limoges", countrySlug: "france", countryName: "France",
    universities: ["Université de Limoges"],
    schools: ["ENSIL-ENSCI", "ESC Limoges"],
    studentPop: "~15 000", specialty: "céramique industrielle, droit rural" },
  { slug: "amiens", name: "Amiens", countrySlug: "france", countryName: "France",
    universities: ["Université de Picardie Jules Verne (UPJV)"],
    schools: ["ESIEE Amiens", "ESC Amiens"],
    studentPop: "~30 000", specialty: "santé, sciences humaines, ingénierie" },
  { slug: "aix-en-provence", name: "Aix-en-Provence", countrySlug: "france", countryName: "France",
    universities: ["Aix-Marseille Université — Faculté de Droit"],
    schools: ["Sciences Po Aix", "Kedge Business School Aix", "IAE Aix-Marseille"],
    studentPop: "~45 000", specialty: "droit, sciences politiques, management" },
  { slug: "besancon", name: "Besançon", countrySlug: "france", countryName: "France",
    universities: ["Université de Franche-Comté"],
    schools: ["ENSMM (École Nationale Supérieure de Mécanique et des Microtechniques)"],
    studentPop: "~25 000", specialty: "microtechniques, horlogerie, linguistique" },
  { slug: "metz", name: "Metz", countrySlug: "france", countryName: "France",
    universities: ["Université de Lorraine — campus Metz"],
    schools: ["CentraleSupélec campus Metz", "ENIM (École Nationale d'Ingénieurs de Metz)"],
    studentPop: "~22 000", specialty: "ingénierie, sciences humaines, droit transfrontalier" },
  { slug: "caen", name: "Caen", countrySlug: "france", countryName: "France",
    universities: ["Université de Caen Normandie"],
    schools: ["EM Normandie Caen", "ENSICAEN"],
    studentPop: "~30 000", specialty: "histoire médiévale, médecine, sciences" },
  { slug: "mulhouse", name: "Mulhouse", countrySlug: "france", countryName: "France",
    universities: ["Université de Haute-Alsace (UHA)"],
    schools: ["ENSCMu (chimie)", "ENSISA (ingénieurs Sud-Alsace)"],
    studentPop: "~10 000", specialty: "chimie, textile, ingénierie franco-allemande" },
  { slug: "perpignan", name: "Perpignan", countrySlug: "france", countryName: "France",
    universities: ["Université de Perpignan Via Domitia"],
    schools: ["Sup de Co Perpignan"],
    studentPop: "~10 000", specialty: "tourisme, énergies renouvelables, études catalanes" },
  { slug: "orleans", name: "Orléans", countrySlug: "france", countryName: "France",
    universities: ["Université d'Orléans"],
    schools: ["Polytech Orléans"],
    studentPop: "~20 000", specialty: "droit, économie, sciences fondamentales" },
  { slug: "nancy", name: "Nancy", countrySlug: "france", countryName: "France",
    universities: ["Université de Lorraine — campus Nancy"],
    schools: ["ICN Business School", "École des Mines de Nancy", "ENSAIA", "Sciences Po Nancy (campus euro-allemand)"],
    studentPop: "~45 000", specialty: "ingénierie, sciences agronomiques, droit européen" },

  // ─── Belgique — 5 ───────────────────────────────────────────────────────
  { slug: "bruxelles", name: "Bruxelles", countrySlug: "belgique", countryName: "Belgique",
    universities: ["Université libre de Bruxelles (ULB)", "Vrije Universiteit Brussel (VUB)", "Université Saint-Louis Bruxelles (USL-B)"],
    schools: ["Solvay Brussels School", "ICHEC Brussels Management School"],
    studentPop: "~95 000", specialty: "droit européen, sciences politiques, management international" },
  { slug: "liege", name: "Liège", countrySlug: "belgique", countryName: "Belgique",
    universities: ["Université de Liège (ULiège)"],
    schools: ["HEC Liège", "Helmo"],
    studentPop: "~45 000", specialty: "médecine vétérinaire, ingénierie, sciences sociales" },
  { slug: "charleroi", name: "Charleroi", countrySlug: "belgique", countryName: "Belgique",
    universities: ["UCLouvain Charleroi", "ULB Charleroi"],
    schools: ["HELHA (Haute École Louvain en Hainaut)"],
    studentPop: "~15 000", specialty: "sciences appliquées, gestion industrielle" },
  { slug: "namur", name: "Namur", countrySlug: "belgique", countryName: "Belgique",
    universities: ["Université de Namur (UNamur)"],
    schools: ["Henallux", "Haute École de la Province de Namur"],
    studentPop: "~12 000", specialty: "informatique, économie, sciences naturelles" },
  { slug: "louvain-la-neuve", name: "Louvain-la-Neuve", countrySlug: "belgique", countryName: "Belgique",
    universities: ["UCLouvain (siège central)"],
    schools: ["Louvain School of Management (LSM)"],
    studentPop: "~30 000", specialty: "économie, gestion, philosophie, sciences" },

  // ─── Suisse romande — 5 ─────────────────────────────────────────────────
  { slug: "geneve", name: "Genève", countrySlug: "suisse", countryName: "Suisse",
    universities: ["Université de Genève (UNIGE)", "Institut de hautes études internationales (IHEID)"],
    schools: ["HEC Genève", "Webster University Geneva"],
    studentPop: "~17 000", specialty: "relations internationales, droit international, finance" },
  { slug: "lausanne", name: "Lausanne", countrySlug: "suisse", countryName: "Suisse",
    universities: ["Université de Lausanne (UNIL)", "École Polytechnique Fédérale de Lausanne (EPFL)"],
    schools: ["HEC Lausanne", "IMD Business School", "EHL Hospitality Business School"],
    studentPop: "~35 000", specialty: "ingénierie, hôtellerie, management, sciences criminelles" },
  { slug: "neuchatel", name: "Neuchâtel", countrySlug: "suisse", countryName: "Suisse",
    universities: ["Université de Neuchâtel (UniNE)"],
    schools: ["HEG Arc Neuchâtel"],
    studentPop: "~5 000", specialty: "horlogerie, droit, statistique, linguistique" },
  { slug: "fribourg", name: "Fribourg", countrySlug: "suisse", countryName: "Suisse",
    universities: ["Université de Fribourg (UniFR — bilingue)"],
    schools: ["HEG Fribourg"],
    studentPop: "~10 000", specialty: "théologie, droit, plurilinguisme" },
  { slug: "sion", name: "Sion", countrySlug: "suisse", countryName: "Suisse",
    universities: ["EPFL Valais-Wallis (antenne)"],
    schools: ["HES-SO Valais-Wallis"],
    studentPop: "~3 000", specialty: "énergie, tourisme alpin, sciences de la santé" },

  // ─── Québec / Canada — 5 ────────────────────────────────────────────────
  { slug: "montreal", name: "Montréal", countrySlug: "canada", countryName: "Canada",
    universities: ["Université de Montréal (UdeM)", "McGill University", "Université du Québec à Montréal (UQAM)", "Concordia University"],
    schools: ["HEC Montréal", "Polytechnique Montréal", "École de technologie supérieure (ÉTS)"],
    studentPop: "~200 000", specialty: "intelligence artificielle, neurosciences, gestion, sciences sociales" },
  { slug: "quebec", name: "Québec", countrySlug: "canada", countryName: "Canada",
    universities: ["Université Laval"],
    schools: ["École nationale d'administration publique (ENAP)"],
    studentPop: "~50 000", specialty: "administration publique, sciences forestières, médecine" },
  { slug: "sherbrooke", name: "Sherbrooke", countrySlug: "canada", countryName: "Canada",
    universities: ["Université de Sherbrooke", "Université Bishop's"],
    studentPop: "~40 000", specialty: "médecine, génie, environnement, langues" },
  { slug: "gatineau", name: "Gatineau", countrySlug: "canada", countryName: "Canada",
    universities: ["Université du Québec en Outaouais (UQO)"],
    studentPop: "~7 000", specialty: "informatique, relations industrielles, sciences sociales" },
  { slug: "trois-rivieres", name: "Trois-Rivières", countrySlug: "canada", countryName: "Canada",
    universities: ["Université du Québec à Trois-Rivières (UQTR)"],
    studentPop: "~15 000", specialty: "chiropratique, génie, sciences infirmières" },

  // ─── Luxembourg / Monaco / Andorre — 5 ──────────────────────────────────
  { slug: "luxembourg-ville", name: "Luxembourg-Ville", countrySlug: "luxembourg", countryName: "Luxembourg",
    universities: ["Université du Luxembourg"],
    schools: ["Sacred Heart University Luxembourg"],
    studentPop: "~7 000", specialty: "droit européen, finance internationale, multilinguisme" },
  { slug: "esch-sur-alzette", name: "Esch-sur-Alzette", countrySlug: "luxembourg", countryName: "Luxembourg",
    universities: ["Université du Luxembourg — campus Belval (cœur académique)"],
    studentPop: "~6 000", specialty: "sciences humaines, ingénierie, histoire contemporaine" },
  { slug: "monaco", name: "Monaco", countrySlug: "monaco", countryName: "Monaco",
    universities: ["International University of Monaco (IUM)"],
    studentPop: "~700", specialty: "luxury management, finance, yachting industry" },
  { slug: "monte-carlo", name: "Monte-Carlo", countrySlug: "monaco", countryName: "Monaco",
    universities: ["International University of Monaco (IUM) — campus principal"],
    studentPop: "~700", specialty: "management du luxe, finance, hospitality" },
  { slug: "andorre-la-vieille", name: "Andorre-la-Vieille", countrySlug: "andorre", countryName: "Andorre",
    universities: ["Universitat d'Andorra (UdA)"],
    studentPop: "~1 000", specialty: "administration, tourisme de montagne, sciences de l'éducation" },
];

function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findRubric(slug: string): RubricDef | undefined {
  return RUBRICS_FR.find((r) => r.slug === slug);
}

export function findRubricCity(slug: string): RubricCity | undefined {
  return RUBRIC_CITIES_FR.find((c) => c.slug === slug);
}

/** Enumerate all rubric × city combos (incl. city=undefined base page). */
export function enumerateRubricCombos(): Array<{ rubric: RubricDef; city?: RubricCity }> {
  const out: Array<{ rubric: RubricDef; city?: RubricCity }> = [];
  for (const rubric of RUBRICS_FR) {
    out.push({ rubric });
    for (const city of RUBRIC_CITIES_FR) {
      out.push({ rubric, city });
    }
  }
  return out;
}
