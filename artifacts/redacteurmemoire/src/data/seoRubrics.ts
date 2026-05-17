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
}

export const RUBRIC_CITIES_FR: RubricCity[] = [
  // France — 30 villes
  ...["Paris","Lyon","Marseille","Toulouse","Bordeaux","Lille","Nantes","Strasbourg","Montpellier","Nice",
      "Rennes","Grenoble","Rouen","Reims","Dijon","Angers","Le Havre","Tours","Clermont-Ferrand","Brest",
      "Limoges","Amiens","Aix-en-Provence","Besançon","Metz","Caen","Mulhouse","Perpignan","Orléans","Nancy"
     ].map((n) => ({ slug: slugify(n), name: n, countrySlug: "france", countryName: "France" })),
  // Belgique — 5
  ...["Bruxelles","Liège","Charleroi","Namur","Louvain-la-Neuve"].map((n) => ({
    slug: slugify(n), name: n, countrySlug: "belgique", countryName: "Belgique",
  })),
  // Suisse FR — 5
  ...["Genève","Lausanne","Neuchâtel","Fribourg","Sion"].map((n) => ({
    slug: slugify(n), name: n, countrySlug: "suisse", countryName: "Suisse",
  })),
  // Québec — 5
  ...["Montréal","Québec","Sherbrooke","Gatineau","Trois-Rivières"].map((n) => ({
    slug: slugify(n), name: n, countrySlug: "canada", countryName: "Canada",
  })),
  // Luxembourg / Monaco / Andorre — 5
  { slug: "luxembourg-ville", name: "Luxembourg-Ville", countrySlug: "luxembourg", countryName: "Luxembourg" },
  { slug: "esch-sur-alzette", name: "Esch-sur-Alzette", countrySlug: "luxembourg", countryName: "Luxembourg" },
  { slug: "monaco", name: "Monaco", countrySlug: "monaco", countryName: "Monaco" },
  { slug: "monte-carlo", name: "Monte-Carlo", countrySlug: "monaco", countryName: "Monaco" },
  { slug: "andorre-la-vieille", name: "Andorre-la-Vieille", countrySlug: "andorre", countryName: "Andorre" },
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
