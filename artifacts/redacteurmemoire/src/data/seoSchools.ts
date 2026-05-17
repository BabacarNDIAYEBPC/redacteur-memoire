/**
 * Schools axis for the SEO programmatic matrix.
 * Each school is paired with services + levels via its category.
 */

export type SchoolCategory = "commerce" | "ifsi" | "iep" | "paramedicale" | "iut" | "specialisee";

export interface SchoolDef {
  slug: string;
  name: string;
  category: SchoolCategory;
  city: string;
  /** Short label shown in titles, e.g. "HEC Paris" or "IFSI Pitié-Salpêtrière (Paris)" */
  shortLabel: string;
}

/**
 * Rules: which services and which levels apply to a school category.
 * Levels: [] means "no level axis" (the school identity already implies the level).
 */
export const SCHOOL_CATEGORY_RULES: Record<SchoolCategory, { services: string[]; levels: string[]; label: string }> = {
  commerce: {
    label: "École de commerce",
    services: ["memoire", "rapport-de-stage", "article-scientifique", "powerpoint-soutenance", "pitch-soutenance"],
    levels: ["licence", "master"],
  },
  ifsi: {
    label: "IFSI",
    services: ["tfe-infirmier"],
    levels: [],
  },
  iep: {
    label: "IEP / Sciences Po",
    services: ["memoire", "rapport-de-stage", "powerpoint-soutenance", "pitch-soutenance"],
    levels: ["licence", "master"],
  },
  paramedicale: {
    label: "École paramédicale",
    services: ["memoire"],
    levels: [],
  },
  iut: {
    label: "IUT / BUT",
    services: ["rapport-de-stage", "memoire"],
    levels: [],
  },
  specialisee: {
    label: "École spécialisée",
    services: ["memoire", "powerpoint-soutenance", "pitch-soutenance"],
    levels: ["master"],
  },
};

const c = (slug: string, name: string, category: SchoolCategory, city: string, shortLabel?: string): SchoolDef => ({
  slug, name, category, city, shortLabel: shortLabel ?? name,
});

export const SCHOOLS_FR: SchoolDef[] = [
  // ─── Écoles de commerce ───────────────────────────────────────────────
  c("hec-paris", "HEC Paris", "commerce", "Jouy-en-Josas"),
  c("essec", "ESSEC Business School", "commerce", "Cergy-Pontoise", "ESSEC"),
  c("escp", "ESCP Business School", "commerce", "Paris", "ESCP"),
  c("edhec", "EDHEC Business School", "commerce", "Lille / Nice", "EDHEC"),
  c("em-lyon", "EM Lyon Business School", "commerce", "Lyon", "EM Lyon"),
  c("audencia", "Audencia Business School", "commerce", "Nantes", "Audencia"),
  c("skema", "SKEMA Business School", "commerce", "Lille / Paris / Sophia-Antipolis", "SKEMA"),
  c("kedge", "Kedge Business School", "commerce", "Bordeaux / Marseille", "Kedge"),
  c("neoma", "NEOMA Business School", "commerce", "Reims / Rouen", "NEOMA"),
  c("grenoble-em", "Grenoble École de Management", "commerce", "Grenoble", "Grenoble EM"),
  c("tbs", "Toulouse Business School", "commerce", "Toulouse", "TBS Education"),
  c("rennes-sb", "Rennes School of Business", "commerce", "Rennes", "Rennes SB"),
  c("ieseg", "IÉSEG School of Management", "commerce", "Lille / Paris", "IÉSEG"),
  c("emlv", "EMLV - École de Management Léonard de Vinci", "commerce", "Paris La Défense", "EMLV"),
  c("inseec", "INSEEC Grande École", "commerce", "Paris / Bordeaux / Lyon", "INSEEC"),
  c("mbs", "Montpellier Business School", "commerce", "Montpellier", "Montpellier BS"),
  c("em-normandie", "EM Normandie", "commerce", "Caen / Le Havre / Paris", "EM Normandie"),
  c("icn", "ICN Business School", "commerce", "Nancy / Paris", "ICN"),
  c("ipag", "IPAG Business School", "commerce", "Paris / Nice", "IPAG"),
  c("esce", "ESCE International Business School", "commerce", "Paris", "ESCE"),
  c("psb", "Paris School of Business", "commerce", "Paris", "PSB"),
  c("esc-clermont", "ESC Clermont Business School", "commerce", "Clermont-Ferrand", "ESC Clermont"),
  c("excelia", "Excelia Business School", "commerce", "La Rochelle / Tours / Paris", "Excelia"),
  c("esdes", "ESDES Lyon Business School", "commerce", "Lyon", "ESDES"),
  c("eslsca", "ESLSCA Business School", "commerce", "Paris", "ESLSCA"),

  // ─── IFSI ──────────────────────────────────────────────────────────────
  c("ifsi-pitie-salpetriere", "IFSI Pitié-Salpêtrière AP-HP", "ifsi", "Paris", "IFSI Pitié-Salpêtrière (Paris)"),
  c("ifsi-bichat", "IFSI Bichat AP-HP", "ifsi", "Paris", "IFSI Bichat (Paris)"),
  c("ifsi-saint-antoine", "IFSI Saint-Antoine AP-HP", "ifsi", "Paris", "IFSI Saint-Antoine (Paris)"),
  c("ifsi-tenon", "IFSI Tenon AP-HP", "ifsi", "Paris", "IFSI Tenon (Paris)"),
  c("ifsi-robert-debre", "IFSI Robert-Debré AP-HP", "ifsi", "Paris", "IFSI Robert-Debré (Paris)"),
  c("ifsi-saint-louis", "IFSI Saint-Louis AP-HP", "ifsi", "Paris", "IFSI Saint-Louis (Paris)"),
  c("ifsi-henri-mondor", "IFSI Henri-Mondor AP-HP", "ifsi", "Créteil", "IFSI Henri-Mondor (Créteil)"),
  c("ifsi-croix-rouge-paris", "IFSI Croix-Rouge française Paris", "ifsi", "Paris", "IFSI Croix-Rouge (Paris)"),
  c("ifsi-croix-rouge-lyon", "IFSI Croix-Rouge française Lyon", "ifsi", "Lyon", "IFSI Croix-Rouge (Lyon)"),
  c("ifsi-croix-rouge-marseille", "IFSI Croix-Rouge française Marseille", "ifsi", "Marseille", "IFSI Croix-Rouge (Marseille)"),
  c("ifsi-croix-rouge-bordeaux", "IFSI Croix-Rouge française Bordeaux", "ifsi", "Bordeaux", "IFSI Croix-Rouge (Bordeaux)"),
  c("ifsi-croix-rouge-lille", "IFSI Croix-Rouge française Lille", "ifsi", "Lille", "IFSI Croix-Rouge (Lille)"),
  c("ifsi-chu-lyon", "IFSI CHU de Lyon", "ifsi", "Lyon", "IFSI CHU (Lyon)"),
  c("ifsi-aphm-marseille", "IFSI AP-HM Marseille", "ifsi", "Marseille", "IFSI AP-HM (Marseille)"),
  c("ifsi-chu-bordeaux", "IFSI CHU de Bordeaux", "ifsi", "Bordeaux", "IFSI CHU (Bordeaux)"),
  c("ifsi-chu-lille", "IFSI CHRU de Lille", "ifsi", "Lille", "IFSI CHRU (Lille)"),
  c("ifsi-chu-toulouse", "IFSI CHU de Toulouse", "ifsi", "Toulouse", "IFSI CHU (Toulouse)"),
  c("ifsi-chu-nantes", "IFSI CHU de Nantes", "ifsi", "Nantes", "IFSI CHU (Nantes)"),
  c("ifsi-chu-rennes", "IFSI CHU de Rennes", "ifsi", "Rennes", "IFSI CHU (Rennes)"),
  c("ifsi-chu-strasbourg", "IFSI CHU de Strasbourg", "ifsi", "Strasbourg", "IFSI CHU (Strasbourg)"),
  c("ifsi-chu-montpellier", "IFSI CHU de Montpellier", "ifsi", "Montpellier", "IFSI CHU (Montpellier)"),
  c("ifsi-chu-nice", "IFSI CHU de Nice", "ifsi", "Nice", "IFSI CHU (Nice)"),
  c("ifsi-chu-rouen", "IFSI CHU de Rouen", "ifsi", "Rouen", "IFSI CHU (Rouen)"),
  c("ifsi-chu-grenoble", "IFSI CHU de Grenoble", "ifsi", "Grenoble", "IFSI CHU (Grenoble)"),
  c("ifsi-chu-tours", "IFSI CHRU de Tours", "ifsi", "Tours", "IFSI CHRU (Tours)"),
  c("ifsi-chu-reims", "IFSI CHU de Reims", "ifsi", "Reims", "IFSI CHU (Reims)"),
  c("ifsi-chu-brest", "IFSI CHU de Brest", "ifsi", "Brest", "IFSI CHU (Brest)"),
  c("ifsi-chu-caen", "IFSI CHU de Caen", "ifsi", "Caen", "IFSI CHU (Caen)"),
  c("ifsi-chu-clermont", "IFSI CHU de Clermont-Ferrand", "ifsi", "Clermont-Ferrand", "IFSI CHU (Clermont-Ferrand)"),
  c("ifsi-chu-dijon", "IFSI CHU de Dijon", "ifsi", "Dijon", "IFSI CHU (Dijon)"),
  c("ifsi-chu-limoges", "IFSI CHU de Limoges", "ifsi", "Limoges", "IFSI CHU (Limoges)"),
  c("ifsi-chu-amiens", "IFSI CHU d'Amiens", "ifsi", "Amiens", "IFSI CHU (Amiens)"),
  c("ifsi-chu-poitiers", "IFSI CHU de Poitiers", "ifsi", "Poitiers", "IFSI CHU (Poitiers)"),
  c("ifsi-chu-saint-etienne", "IFSI CHU de Saint-Étienne", "ifsi", "Saint-Étienne", "IFSI CHU (Saint-Étienne)"),
  c("ifsi-chu-angers", "IFSI CHU d'Angers", "ifsi", "Angers", "IFSI CHU (Angers)"),
  c("ifsi-chu-nancy", "IFSI CHRU de Nancy", "ifsi", "Nancy", "IFSI CHRU (Nancy)"),
  c("ifsi-chu-besancon", "IFSI CHU de Besançon", "ifsi", "Besançon", "IFSI CHU (Besançon)"),
  c("ifsi-chu-orleans", "IFSI CHR d'Orléans", "ifsi", "Orléans", "IFSI CHR (Orléans)"),
  c("ifsi-chu-metz", "IFSI CHR Metz-Thionville", "ifsi", "Metz", "IFSI CHR (Metz)"),
  c("ifsi-chu-perpignan", "IFSI Centre Hospitalier de Perpignan", "ifsi", "Perpignan", "IFSI Perpignan"),

  // ─── IEP / Sciences Po ────────────────────────────────────────────────
  c("sciences-po-paris", "Sciences Po Paris", "iep", "Paris", "Sciences Po Paris"),
  c("iep-aix", "Sciences Po Aix", "iep", "Aix-en-Provence", "IEP Aix"),
  c("iep-bordeaux", "Sciences Po Bordeaux", "iep", "Bordeaux", "IEP Bordeaux"),
  c("iep-grenoble", "Sciences Po Grenoble", "iep", "Grenoble", "IEP Grenoble"),
  c("iep-lille", "Sciences Po Lille", "iep", "Lille", "IEP Lille"),
  c("iep-lyon", "Sciences Po Lyon", "iep", "Lyon", "IEP Lyon"),
  c("iep-rennes", "Sciences Po Rennes", "iep", "Rennes", "IEP Rennes"),
  c("iep-saint-germain", "Sciences Po Saint-Germain-en-Laye", "iep", "Saint-Germain-en-Laye", "IEP Saint-Germain"),
  c("iep-strasbourg", "Sciences Po Strasbourg", "iep", "Strasbourg", "IEP Strasbourg"),
  c("iep-toulouse", "Sciences Po Toulouse", "iep", "Toulouse", "IEP Toulouse"),

  // ─── Écoles paramédicales ─────────────────────────────────────────────
  c("enkre-paris", "ENKRE - École Nationale de Kinésithérapie et de Rééducation", "paramedicale", "Saint-Maurice", "ENKRE (Paris)"),
  c("ifmk-lyon", "IFMK Lyon", "paramedicale", "Lyon", "IFMK Lyon"),
  c("ifmk-bordeaux", "IFMK Bordeaux", "paramedicale", "Bordeaux", "IFMK Bordeaux"),
  c("ifmk-strasbourg", "IFMK Strasbourg", "paramedicale", "Strasbourg", "IFMK Strasbourg"),
  c("ifmk-toulouse", "IFMK Toulouse", "paramedicale", "Toulouse", "IFMK Toulouse"),
  c("ifmk-marseille", "IFMK Marseille", "paramedicale", "Marseille", "IFMK Marseille"),
  c("ife-paris", "Institut de Formation en Ergothérapie ADERE", "paramedicale", "Paris", "IFE Paris"),
  c("ife-lyon", "Institut de Formation en Ergothérapie de Lyon", "paramedicale", "Lyon", "IFE Lyon"),
  c("ife-bordeaux", "Institut de Formation en Ergothérapie de Bordeaux", "paramedicale", "Bordeaux", "IFE Bordeaux"),
  c("cfuo-paris", "Centre de Formation Universitaire d'Orthophonie Paris", "paramedicale", "Paris", "CFUO (Paris)"),
  c("ifo-tours", "Institut de Formation en Orthophonie de Tours", "paramedicale", "Tours", "IFO Tours"),
  c("esf-baudelocque", "École de Sages-Femmes Baudelocque", "paramedicale", "Paris", "ESF Baudelocque (Paris)"),
  c("esf-lyon", "École de Sages-Femmes de Lyon", "paramedicale", "Lyon", "ESF Lyon"),
  c("esf-marseille", "École de Sages-Femmes de Marseille", "paramedicale", "Marseille", "ESF Marseille"),
  c("ifp-pitie", "Institut de Formation en Psychomotricité Pitié-Salpêtrière", "paramedicale", "Paris", "IFP Pitié (Paris)"),

  // ─── IUT / BUT ────────────────────────────────────────────────────────
  c("iut-paris-descartes", "IUT Paris Descartes", "iut", "Paris", "IUT Paris Descartes"),
  c("iut-sceaux", "IUT de Sceaux (Paris-Saclay)", "iut", "Sceaux", "IUT Sceaux"),
  c("iut-marne-la-vallee", "IUT de Marne-la-Vallée", "iut", "Marne-la-Vallée", "IUT Marne-la-Vallée"),
  c("iut-senart", "IUT de Sénart-Fontainebleau", "iut", "Sénart", "IUT Sénart"),
  c("iut-lyon-1", "IUT Lyon 1", "iut", "Lyon", "IUT Lyon 1"),
  c("iut-lyon-2", "IUT Lumière Lyon 2", "iut", "Lyon", "IUT Lyon 2"),
  c("iut-lyon-3", "IUT Jean-Moulin Lyon 3", "iut", "Lyon", "IUT Lyon 3"),
  c("iut-bordeaux", "IUT Bordeaux Montaigne", "iut", "Bordeaux", "IUT Bordeaux"),
  c("iut-lille", "IUT de Lille", "iut", "Lille", "IUT Lille"),
  c("iut-toulouse-paul-sabatier", "IUT Paul Sabatier", "iut", "Toulouse", "IUT Paul Sabatier (Toulouse)"),
  c("iut-toulouse-capitole", "IUT Toulouse Capitole", "iut", "Toulouse", "IUT Capitole (Toulouse)"),
  c("iut-grenoble", "IUT 2 Grenoble", "iut", "Grenoble", "IUT Grenoble"),
  c("iut-nantes", "IUT de Nantes", "iut", "Nantes", "IUT Nantes"),
  c("iut-strasbourg", "IUT Robert Schuman", "iut", "Strasbourg", "IUT Strasbourg"),
  c("iut-rennes", "IUT de Rennes", "iut", "Rennes", "IUT Rennes"),
  c("iut-montpellier", "IUT de Montpellier", "iut", "Montpellier", "IUT Montpellier"),
  c("iut-nancy", "IUT Nancy-Charlemagne", "iut", "Nancy", "IUT Nancy"),
  c("iut-rouen", "IUT de Rouen", "iut", "Rouen", "IUT Rouen"),
  c("iut-tours", "IUT de Tours", "iut", "Tours", "IUT Tours"),
  c("iut-aix-marseille", "IUT d'Aix-Marseille", "iut", "Aix-en-Provence", "IUT Aix-Marseille"),

  // ─── Écoles spécialisées (communication, design, social, art) ─────────
  c("celsa", "CELSA - École des hautes études en sciences de l'information et de la communication", "specialisee", "Paris", "CELSA (Paris)"),
  c("sciences-po-ej", "École de Journalisme de Sciences Po", "specialisee", "Paris", "École de Journalisme Sciences Po"),
  c("esj-lille", "ESJ Lille - École Supérieure de Journalisme", "specialisee", "Lille", "ESJ Lille"),
  c("cfj-paris", "CFJ - Centre de Formation des Journalistes", "specialisee", "Paris", "CFJ (Paris)"),
  c("penninghen", "Penninghen - École Supérieure de Direction Artistique", "specialisee", "Paris", "Penninghen (Paris)"),
  c("esag", "ESAG Penninghen", "specialisee", "Paris", "ESAG (Paris)"),
  c("strate", "Strate École de Design", "specialisee", "Sèvres", "Strate École de Design"),
  c("boulle", "École Boulle", "specialisee", "Paris", "École Boulle (Paris)"),
  c("camondo", "École Camondo", "specialisee", "Paris", "École Camondo (Paris)"),
  c("eesab-rennes", "École Européenne Supérieure d'Art de Bretagne", "specialisee", "Rennes", "EESAB (Rennes)"),
];

export function findSchool(slug: string): SchoolDef | undefined {
  return SCHOOLS_FR.find((s) => s.slug === slug);
}

/**
 * Return all (service, school, level?) combos that produce a valid page.
 */
export function enumerateSchoolCombos(): Array<{ service: string; school: SchoolDef; level: string | null }> {
  const out: Array<{ service: string; school: SchoolDef; level: string | null }> = [];
  for (const school of SCHOOLS_FR) {
    const rules = SCHOOL_CATEGORY_RULES[school.category];
    for (const service of rules.services) {
      if (rules.levels.length === 0) {
        out.push({ service, school, level: null });
      } else {
        for (const level of rules.levels) {
          out.push({ service, school, level });
        }
      }
    }
  }
  return out;
}
