/**
 * SEO redirects from legacy WordPress URLs to the new SPA.
 *
 * Goal: eliminate the 401 "Soft 404" bucket in Search Console by:
 *  - Returning 301 redirects for URLs that have a modern equivalent.
 *  - Returning 410 Gone for spam URLs from the historical WP hack.
 *  - Returning 301 to /plan-du-site for empty WP taxonomy pages.
 *
 * Source of truth: Search Console export, May 2026.
 */

// ---------------------------------------------------------------------------
// SPA routes (never redirect these — they belong to the React app).
// Used to prevent prefix patterns like /memoire-* from catching real pages.
// ---------------------------------------------------------------------------
export const SPA_KNOWN_ROUTES: Set<string> = new Set([
  "/memoire-dscg",
  "/memoire-dec",
  "/memoire-finance",
  "/memoire-marketing",
  "/memoire-psychologie",
  "/memoire-management",
  "/memoire-educateur-specialise",
  "/memoire-rh",
  "/memoire-communication",
  "/tfe-infirmier",
  "/rapport-de-stage",
  "/article-scientifique",
  "/vae",
  // Guides expert (pages de fond) — doivent court-circuiter les PREFIX_PATTERNS
  "/vae-educateur-specialise",
  "/vae-moniteur-educateur",
  "/vae-petite-enfance",
  "/vae-aide-soignant",
  "/memoire-fle",
  "/tfe-infirmier-exemple",
  "/tfe-infirmier-sujet",
  "/tfe-infirmier-problematique",
  "/tfe-infirmier-cadre-conceptuel",
  "/tfe-infirmier-soutenance",
  "/rapport-de-stage-3eme",
  "/rapport-de-stage-bts",
  "/rapport-de-stage-master",
  "/rapport-de-stage-bac-pro",
  "/la-problematique-de-memoire",
  "/comment-elaborer-le-guide-dentretien",
  "/redaction-de-these",
  "/quels-sont-les-differents-types-de-memoires",
  "/comment-faire-un-memoire",
  "/plan-de-memoire",
  "/aide-redaction-memoire",
  "/redaction-memoire-tarif",
  "/faire-rediger-son-memoire",
]);

// ---------------------------------------------------------------------------
// Exact-match 301 redirects: legacy WordPress path → modern target.
// ---------------------------------------------------------------------------
export const STATIC_REDIRECTS: Record<string, string> = {
  // --- Anciennes pages d'accueil et génériques ---
  "/home/": "/",
  "/accueil/": "/",
  "/fr/": "/",
  "/en/": "/",
  "/qui-suis-je/": "/a-propos",
  "/avis-client/": "/temoignages",
  "/redacteur-memoire/": "/",
  "/nos-services/": "/services",
  "/memoires/": "/services/memoire",
  "/shop/": "/services",
  "/downloads/": "/blog",
  "/publications/": "/blog",
  "/autres-documents/": "/services",
  "/appel-doffres-2/": "/services",
  "/pourquoi-participer-a-un-appel-doffres/": "/services",
  "/politique-de-confidentialite-de-redacteur-memoire/": "/politique-de-confidentialite",
  "/7373-2/": "/",

  // --- Services mémoire (page service générique) ---
  "/memoire-en-econometrie/": "/services/memoire",
  "/memoire-informatique/": "/services/memoire",
  "/memoire-de-geographie/": "/services/memoire",
  "/memoire-en-sociologie/": "/services/memoire",
  "/memoire-en-litterature-francaise/": "/services/memoire",
  "/memoire-de-cadre-de-sante/": "/services/memoire",
  "/memoire-de-recherche/": "/services/memoire",
  "/memoire-de-droit/": "/services/memoire",
  "/memoire-en-anglais/": "/services/memoire",
  "/memoire-en-economie/": "/services/memoire",
  "/memoire-en-sante-publique/": "/services/memoire",
  "/memoire-en-science-politique/": "/services/memoire",
  "/memoire-en-histoire/": "/services/memoire",
  "/memoire-juridique/": "/services/memoire",
  "/memoire-scientifique/": "/services/memoire",
  "/memoire-meef/": "/services/memoire",
  "/memoire-medecine-generale/": "/services/memoire",
  "/memoire-de-sophrologie/": "/services/memoire",
  "/memoire-de-mathematiques/": "/services/memoire",
  "/memoire-de-physique-et-de-chimie/": "/services/memoire",
  "/memoire-sciences-economiques-et-de-gestion/": "/services/memoire",
  "/memoire-gestion-des-risques/": "/services/memoire",
  "/memoire-de-cas-cliniques-de-contentieux/": "/services/memoire",
  "/memoire-de-bachelor/": "/services/memoire",
  "/memoire-de-licence-professionnelle/": "/services/memoire",
  "/memoire-professionnel/": "/services/memoire",
  "/memoire-selon-le-plan-imrad/": "/services/memoire",
  "/memoire-du-023dec/": "/services/memoire",
  "/le-pplan-dun-memoire-de-licence/": "/services/memoire",
  "/redaction-de-memoire/": "/services/memoire",
  "/redaction-de-memoires/": "/services/memoire",
  "/redaction-de-memoire-exemple/": "/services/memoire",
  "/rediger-un-memoire-de-fin-detudes/": "/services/memoire",
  "/qu-est-ce-qu-un-memoire/": "/services/memoire",
  "/quels-sont-les-differents-types-de-memoires/memoire-de-droit/": "/services/memoire",

  // --- Mémoire urgent (service dédié dans la taxonomy) ---
  "/redaction-de-memoire-en-3-jours/": "/services/memoire-urgent",
  "/la-redaction-rapide-dun-memoire/": "/services/memoire-urgent",
  "/becrire-rapidement-son-memoire/": "/services/memoire-urgent",

  // --- Mémoires spécialisés (pages dédiées du SPA) ---
  "/memoire-master-1-psychologie/": "/memoire-psychologie",
  "/master-2-psychologie/": "/memoire-psychologie",
  "/memoire-master-1/": "/guide-memoire-master",
  "/memoire-master-2/": "/guide-memoire-master",
  "/memoire-en-marketing/": "/memoire-marketing",
  "/memoire-en-ressources-humaines/": "/memoire-rh",
  "/memoire-deass/": "/memoire-educateur-specialise",
  "/memoire-deducateur-specialise/": "/memoire-educateur-specialise",
  "/memoire-decole-de-commerce-hec-esc/": "/services/memoire",
  "/memoire-de-dscg/": "/memoire-dscg",
  "/memoire-dec-memoire-dscg-ecole-de-commerce/": "/memoire-dec",
  "/memoire-ide/": "/tfe-infirmier",
  "/memoire-etudes-dinfirmieres/": "/tfe-infirmier",
  "/memoire-qcp/": "/tfe-infirmier",
  "/la-redaction-du-memoire-cesf/": "/services/memoire",

  // --- Méthodologie mémoire → blog / guide ---
  "/redaction-de-memoire-methodes/": "/guide-memoire-master",
  "/redaction-de-memoire-methode-de-lobservation/": "/blog/methodologie-qualitative-quantitative-mixte",
  "/redaction-de-memoire-enquete-de-terrain/": "/blog/methodologie-qualitative-quantitative-mixte",
  "/redaction-de-memoire-recherche-empirique/": "/blog/methodologie-qualitative-quantitative-mixte",
  "/redaction-de-memoire-entretien-de-recherche/": "/blog/entretien-semi-directif-memoire",
  "/redaction-de-memoire-revue-litteraire/": "/blog/rediger-revue-litterature",
  "/redaction-de-memoire-formuler-problematique/": "/blog/formuler-problematique-memoire",
  "/redaction-memoire-vae/": "/vae",
  "/redaction-de-memoires-finance/": "/memoire-finance",

  // --- Thèses (service /services/these) ---
  "/these/": "/services/these",
  "/these-en-anglais/": "/services/these",
  "/these-en-philosophie/": "/services/these",
  "/these-en-economie/": "/services/these",
  "/these-en-informatique/": "/services/these",
  "/these-en-sociologie/": "/services/these",
  "/these-en-management/": "/memoire-management",
  "/these-en-histoire/": "/services/these",
  "/these-en-odontologie/": "/services/these",
  "/these-en-psychologie/": "/memoire-psychologie",
  "/these-en-psychiatrie/": "/services/these",
  "/these-en-sciences-humaines/": "/services/these",
  "/these-en-pharmacie/": "/services/these",
  "/these-veterinaire/": "/services/these",
  "/these-scientifique/": "/services/these",
  "/these-dexercice/": "/services/these",
  "/these-mastere-specialise/": "/services/these",
  "/these-universitaire/": "/services/these",
  "/these-article/": "/services/these",
  "/these-de-doctorat-tout-savoir-sur-lepreuve/": "/guide-these-doctorat",
  "/redaction-these-doctorale/": "/guide-these-doctorat",
  "/rediger-sa-these-par-une-agence-de-redaction/": "/services/these",
  "/these-vae/": "/vae",

  // --- Rapports de stage ---
  "/rapport-de-stage-12/": "/rapport-de-stage",
  "/rapport-de-stage-en-sciences-sociales/": "/rapport-de-stage",
  "/rapport-de-stage-en-psychologie/": "/rapport-de-stage",
  "/rapport-de-stage-en-agence-immobiliere/": "/rapport-de-stage",
  "/rapport-de-stage-en-commerce/": "/rapport-de-stage",
  "/rapport-de-stage-en-tourisme/": "/rapport-de-stage",
  "/rapport-de-stage-en-pharmacie/": "/rapport-de-stage",
  "/rapport-de-stage-en-marketing/": "/rapport-de-stage",
  "/rapport-de-stage-en-communication/": "/rapport-de-stage",
  "/rapport-de-stage-en-entreprise/": "/rapport-de-stage",
  "/rapport-de-stage-en-anglais/": "/rapport-de-stage",
  "/rapport-de-stage-meef/": "/rapport-de-stage",
  "/rapport-de-stage-de-creche/": "/rapport-de-stage",
  "/rapport-de-stage-de-3eme/": "/rapport-de-stage",
  "/rapport-de-stage-dcg/": "/rapport-de-stage",
  "/rapport-de-stage-logistique/": "/rapport-de-stage",
  "/rapport-de-stage-de-droit/": "/rapport-de-stage",
  "/rapport-de-stage-du-cap-petite-enfance/": "/rapport-de-stage",
  "/rapport-de-stage-infirmier/": "/tfe-infirmier",
  "/rapport-de-stage-bts-quest-ce-que-cest/": "/rapport-de-stage",
  "/a-quoi-sert-un-rapport-de-stage/": "/rapport-de-stage",
  "/quest-ce-quun-rapport-de-stage/": "/rapport-de-stage",
  "/rapport-de-stage-comment-bien-le-rediger/": "/rapport-de-stage",
  "/comment-rediger-un-rapport-de-stage-complet-professionnel-et-valide-du-premier-coup/": "/rapport-de-stage",
  "/correction-de-rapport-de-stage/": "/services/correction-memoire",

  // --- VAE ---
  "/vae-management-des-unites-commerciales-bts/": "/vae",
  "/vae-negociation-et-digitalisation-de-la-relation-client-bts/": "/vae",
  "/vae-gestion-de-la-pme-bts/": "/vae",
  "/vae-assistant-de-manager-bts/": "/vae",
  "/vae-assistant-de-manager-bts-2/": "/vae",
  "/vae-opticien-lunetier-bts/": "/vae",
  "/vae-services-et-prestations-des-secteurs-sanitaires-et-sociaux-bts/": "/vae",
  "/vae-comptabilite-et-gestion-bts/": "/vae",
  "/vae-petite-enfance-cap/": "/vae",
  "/vae-educateur-specialise/": "/services/vae-livret-1",
  "/livret-2-vae-educateur-specialise/": "/services/vae-livret-2",
  "/le-livret-1-vae-educateur-specialise/": "/services/vae-livret-1",
  "/vae-professions-immobilieres-bts/": "/vae",
  "/vae-maintenance-des-systemes-option-a-systemes-de-productionbts/": "/vae",
  "/vae-validation-des-acquis-de-lexperiences-tous-domaines/": "/vae",
  "/vae-logistique-bac-pro/": "/vae",
  "/la-vae-accueil-relation-des-clients-usagers-bac-pro/": "/vae",
  "/comprendre-la-vae-ce-que-le-systeme-attend-reellement-de-vous/": "/guide-vae",

  // --- TFE ---
  "/tfe/": "/tfe-infirmier",
  "/tfe-infirmier-soins-a-domicile/": "/tfe-infirmier",
  "/tfe-infirmier-sante-publique/": "/tfe-infirmier",
  "/tfe-infirmier-soins-hospitaliers/": "/tfe-infirmier",
  "/tfe-infirmier-soins-en-readaptation/": "/tfe-infirmier",
  "/tfe-infirmier-soins-en-communaute/": "/tfe-infirmier",
  "/tfe-infirmier-soins-en-communaute-2/": "/tfe-infirmier",
  "/tfe-infirmier-soins-palliatifs/": "/tfe-infirmier",
  "/tfe-infirmier-geriatrie/": "/tfe-infirmier",
  "/comment-rediger-un-tfe-infirmier/": "/tfe-infirmier",
  "/correction-de-tfe-infirmier/": "/services/correction-memoire",
  "/comment-faire-un-tfe-infirmier-a-succes/": "/tfe-infirmier",
  "/6-etapes-pour-un-bon-tfe/": "/tfe-infirmier",
  "/les-etapes-pour-rediger-un-bon-tfe/": "/tfe-infirmier",
  "/pdf-redaction-de-tfe/": "/tfe-infirmier",
  "/le-syndrome-de-la-page-blanche-terreur-et-desespoir-face-au-tfe-infirmier/": "/blog/blocage-redaction-memoire",

  // --- Soutenance ---
  "/presentation-de-soutenance/": "/guide-soutenance",

  // --- Anciens articles de blog → articles modernes (mapping 1-à-1) ---
  "/plan-detaille-de-memoire/": "/blog/plan-detaille-memoire-master",
  "/comment-conclusion-de-memoire/": "/blog/rediger-conclusion-memoire",
  "/lutilisation-efficace-des-sources-dans-la-redaction-dun-memoire-de-master-2/": "/blog/citer-sources-memoire-correctement",
  "/les-outils-et-logiciels-pour-faciliter-la-redaction-dun-memoire-ou-dune-these/": "/blog/logiciels-redaction-memoire",
  "/les-outils-et-logiciels-pour-faciliter-la-redaction-dun-memoire-ou-dune-thes/": "/blog/logiciels-redaction-memoire",
  "/les-differents-types-de-normes-bibliographiques-dun-memoire-de-fin-detudes/": "/blog/normes-apa-vs-vancouver",
  "/comment-planifier-et-organiser-efficacement-la-redaction-de-sa-these-ou-de-son-memoire/": "/blog/planning-redaction-memoire",
  "/comment-faire-une-recherche-efficace-pour-sa-these-ou-son-memoire/": "/blog/rediger-revue-litterature",
  "/redaction-de-memoire-de-master-2-comment-optimiser-votre-temps-et-votre-productivite/": "/blog/planning-redaction-memoire",
  "/comment-faire-lanalyse-des-entretiens-de-terrains-dans-une-redaction-de-memoire/": "/blog/entretien-semi-directif-memoire",
  "/comment-problematiser-un-sujet-de-memoire/": "/blog/formuler-problematique-memoire",
  "/comment-formuler-la-problematique-de-memoire/": "/blog/formuler-problematique-memoire",
  "/les-erreurs-courantes-a-eviter-lors-de-la-redaction-dun-memoire-ou-dune-these/": "/blog/eviter-plagiat-memoire",
  "/les-differences-entre-la-redaction-dun-memoire-dune-these-et-dun-tfe/": "/blog/memoire-master-vs-these-doctorat",
  "/limportance-de-la-planification-dans-la-redaction-dun-memoire-de-master-2/": "/blog/planning-redaction-memoire",
  "/comment-elaborer-un-questionnaire-de-recherche/": "/blog/questionnaire-memoire-construire",
  "/comment-choisir-un-sujet-de-recherche/": "/blog/choisir-sujet-memoire",
  "/memoire-de-recherche-bien-choisir-le-sujet/": "/blog/choisir-sujet-memoire",
  "/comment-formuler-lenonce-dune-these/": "/blog/formuler-hypotheses-recherche",
  "/etudes-quantitatives-et-qualitatives/": "/blog/methodologie-qualitative-quantitative-mixte",
  "/la-revue-de-litterature-et-le-cadre-conceptuel/": "/blog/rediger-revue-litterature",
  "/revue-de-litterature/": "/blog/rediger-revue-litterature",
  "/revue-de-la-litterature-2/": "/blog/rediger-revue-litterature",
  "/les-hypotheses-de-recherche/": "/blog/formuler-hypotheses-recherche",
  "/interpretation-des-resultats-de-recherche-dun-memoire/": "/blog/analyse-donnees-spss-memoire",
  "/presentation-des-resultats-de-recherche/": "/blog/analyse-donnees-spss-memoire",
  "/les-resultats-de-la-recherche-de-terrain/": "/blog/analyse-donnees-spss-memoire",
  "/methodologie-de-recherche/": "/blog/methodologie-qualitative-quantitative-mixte",
  "/la-page-de-garde-du-memoire/": "/blog/organiser-annexes-memoire",
  "/la-page-de-garde-du-memoire-licence-master-bt/": "/blog/organiser-annexes-memoire",
  "/la-page-de-garde-du-memoire-2/": "/blog/organiser-annexes-memoire",
  "/page-de-garde-memoire/": "/blog/organiser-annexes-memoire",
  "/la-page-de-remerciements-du-memoire/": "/guide-memoire-master",
  "/la-page-de-remerciements-du-memoire-2/": "/guide-memoire-master",
  "/page-de-remerciements/": "/guide-memoire-master",
  "/labstract-du-memoire/": "/blog/rediger-introduction-memoire",
  "/letat-de-lart/": "/blog/rediger-revue-litterature",
  "/etat-de-lart/": "/blog/rediger-revue-litterature",
  "/etat-de-lart-du-memoire/": "/blog/rediger-revue-litterature",
  "/etat-de-lart-du-memoire-2/": "/blog/rediger-revue-litterature",
  "/plan-thematique-memoire/": "/blog/plan-detaille-memoire-master",
  "/introduction-de-memoire/": "/blog/rediger-introduction-memoire",
  "/nnormes-apa/": "/blog/normes-apa-vs-vancouver",
  "/normes-apa/": "/blog/normes-apa-vs-vancouver",
  "/combien-coute-la-redaction-dun-memoire/": "/tarifs",
  "/la-codification-des-donnees/": "/blog/analyse-donnees-spss-memoire",
  "/description-des-participants-dans-une-etude-de-terrain/": "/blog/echantillonnage-memoire",
  "/la-transcription-des-entretiens-de-terrain/": "/blog/entretien-semi-directif-memoire",
  "/la-descente-aux-enfers-dun-etudiant-plagiat-involontaire-et-consequences-implacables/": "/blog/eviter-plagiat-paraphrase",
  "/les-differentes-etapes-pour-ecrire-un-memoire/": "/guide-memoire-master",
  "/la-redaction-de-memoire-comment-reussir-un-memoire-professionnel-grace-a-un-accompagnement-methodologique-complet/": "/guide-memoire-master",
  "/les-elements-cles-pour-reussir-ses-remerciements-dans-un-rapport-de-stage-2/": "/rapport-de-stage",
  "/lapport-du-compte-rendu-dans-le-management/": "/memoire-management",
  "/qui-est-en-charge-de-la-redaction-dun-compte-rendu/": "/services/memoire",

  // --- Anciennes pages manquantes du rapport 404 Google Search Console ---
  // Note: /comment-elaborer-le-guide-dentretien et /la-problematique-de-memoire
  // sont maintenant de vraies pages guides — retirées des redirects.
  "/rapport-de-stage-fle/": "/rapport-de-stage",
  "/conditions-dutilisation/": "/cgv",
  "/memoire-de-philosophie/": "/services/memoire",
  "/redaction-de-these/": "/redaction-de-these",
  "/quels-sont-les-differents-types-de-memoires/": "/quels-sont-les-differents-types-de-memoires",
  "/en/services/capstone-project/united-kingdom/cambridge/": "/en",

  // --- Synthèse, dissertation, étude de cas (pas de service dédié) ---
  "/synthese-de-texte/": "/services/memoire/france",
  "/synthese-de-documents/": "/services/memoire",
  "/synthese-en-histoire/": "/services/memoire",
  "/synthese-de-tpe/": "/services/memoire",
  "/note-de-synthese/": "/services/memoire",
  "/fiche-de-synthese/": "/services/memoire",
  "/methodologie-pour-une-bonne-synthese-de-documents/": "/services/memoire",
  "/ou-se-faire-rediger-une-synthese-de-documents/": "/services/memoire",
  "/la-synthese-de-document/": "/services/memoire",
  "/dissertations/": "/services/memoire",
  "/dissertation-en-anglais/": "/services/memoire",
  "/dissertation-juridique-de-droit/": "/services/memoire",
  "/dissertation-juridique-de-droit-2/": "/services/memoire",
  "/dissertation-en-philosophie/": "/services/memoire",
  "/dissertation-en-sociologie/": "/services/memoire",
  "/dissertation-en-sciences-sociales/": "/services/memoire",
  "/dissertation-histoire/": "/services/memoire",
  "/discours/": "/services/memoire",
  "/essai/": "/services/memoire",
  "/etudes-de-cas/": "/services/memoire",
  "/etudes-de-cas-en-philosophie/": "/services/memoire",
  "/etudes-de-cas-en-philosophie-2/": "/services/memoire",
  "/etudes-de-cas-en-marketing/": "/services/memoire",
  "/etude-de-cas-en-management/": "/memoire-management",
  "/fiche-de-lecture/": "/services/memoire",
  "/compte-rendu/": "/services/memoire",
  "/services-de-retranscription/": "/services/memoire",
  "/correction/": "/services/correction-memoire",
  "/article-scientifique/": "/article-scientifique",
  "/correction-de-these-tarif/": "/services/correction-memoire",
  "/memoire-science-et-technologie/": "/services/memoire",
  "/memoire-en-sciences-sociales/": "/services/memoire",
  "/module-unassigned/voici-10-sujets-de-memoire-pour-les-professionnels-de-sante/": "/blog/choisir-sujet-memoire",
  "/faq/": "/faq",
};

// ---------------------------------------------------------------------------
// Locale-prefix patterns: /fr-XX/PATH → /PATH (then re-resolve)
// WordPress had multilingual prefixes for many countries. We strip them.
// ---------------------------------------------------------------------------
// Note: /en is a VALID SPA prefix (App.tsx routes /en/services/:service/...),
// so it MUST NOT be treated as a legacy locale prefix here.
export const LOCALE_PREFIX_RE = /^\/(fr-(?:ch|be|lu|ca|mq|gp|gf|re|yt|pf|nc|wf|bl|mf|mg|dz|rw|sc)|mn|fr)(\/.*)?$/;

// ---------------------------------------------------------------------------
// Catch-all prefix patterns: /memoire-X/ → /services/memoire, etc.
// Applied AFTER STATIC_REDIRECTS and SPA_KNOWN_ROUTES check.
// ---------------------------------------------------------------------------
export const PREFIX_PATTERNS: Array<{ pattern: RegExp; target: string }> = [
  { pattern: /^\/bts-/, target: "/services/memoire" },
  { pattern: /^\/livret-[12]-vae-/, target: "/vae" },
  { pattern: /^\/le-livret-[12]-vae-/, target: "/vae" },
  { pattern: /^\/vae-/, target: "/vae" },
  { pattern: /^\/tfe-/, target: "/tfe-infirmier" },
  { pattern: /^\/correction-de-tfe-/, target: "/services/correction-memoire" },
  { pattern: /^\/rapport-de-stage-/, target: "/rapport-de-stage" },
  { pattern: /^\/redaction-de-memoire-/, target: "/services/memoire" },
  { pattern: /^\/memoire-/, target: "/services/memoire" },
  { pattern: /^\/these-/, target: "/services/these" },
  { pattern: /^\/dissertation-/, target: "/services/memoire" },
  { pattern: /^\/synthese-/, target: "/services/memoire" },
  { pattern: /^\/etudes-de-cas-/, target: "/services/memoire" },
  { pattern: /^\/etude-de-cas-/, target: "/services/memoire" },
];

// ---------------------------------------------------------------------------
// Spam patterns from the historical WordPress hack → 410 Gone.
// ---------------------------------------------------------------------------
export const SPAM_PATTERNS: RegExp[] = [
  /lidyabet/i,
  /jojobet/i,
  /\bdeneme\b/i,
  /betebet/i,
  /betnano/i,
  /galabet/i,
  /levinltd/i,
  /tallahasseechapter/i,
  /revuepostures/i,
  /bornhealthcare/i,
  /hotelalmarejesolo/i,
  /albayrak-group/i,
  /\/wp-content\/uploads\//,
  /\/wp-admin\//,
  /\/wp-login/,
];

// ---------------------------------------------------------------------------
// WordPress structural endpoints → 410 (no human value).
// ---------------------------------------------------------------------------
export const FEED_PATTERNS: RegExp[] = [
  /\/feed\/?($|\?)/,
  /^\/account\//,
  /\?attachment_id=/,
  /\?_wp_enroll=/,
  /\?course_id\[/,
];

// ---------------------------------------------------------------------------
// Resolver
// ---------------------------------------------------------------------------
export type Decision =
  | { status: 301; target: string }
  | { status: 410 }
  | null;

/**
 * Given a raw URL path (may contain query string and percent-encoding),
 * decide whether to redirect (301), kill (410), or let through (null).
 */
export function resolveRedirect(rawUrl: string): Decision {
  if (!rawUrl) return null;

  let url: string;
  try {
    url = decodeURIComponent(rawUrl);
  } catch {
    // Malformed URL → 410
    return { status: 410 };
  }

  // Strip invisible / formatting characters that sneak in (e.g. U+200E LRM,
  // U+200F RLM, zero-width spaces, NBSP). Some legacy URLs contain these.
  url = url.replace(/[\u200B-\u200F\uFEFF\u00A0]/g, "").trim();

  // Split path and query
  const qIdx = url.indexOf("?");
  const path = (qIdx >= 0 ? url.slice(0, qIdx) : url).replace(/\s+$/, "");
  const fullForSpamCheck = url;

  // 1. Spam → 410
  for (const re of SPAM_PATTERNS) {
    if (re.test(fullForSpamCheck)) return { status: 410 };
  }
  for (const re of FEED_PATTERNS) {
    if (re.test(fullForSpamCheck)) return { status: 410 };
  }

  // 2. SPA route — don't touch
  if (SPA_KNOWN_ROUTES.has(path) || SPA_KNOWN_ROUTES.has(stripTrailingSlash(path))) {
    return null;
  }

  // 3. Locale prefix → strip and recurse one level
  const localeMatch = path.match(LOCALE_PREFIX_RE);
  if (localeMatch) {
    const inner = localeMatch[2] || "/";
    if (inner === "/" || inner === "") return { status: 301, target: "/" };
    // Try inner resolution; if no redirect found, redirect to inner anyway
    const innerDecision = resolveStatic(inner);
    if (innerDecision) return innerDecision;
    return { status: 301, target: inner };
  }

  return resolveStatic(path);
}

function stripTrailingSlash(p: string): string {
  return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
}

function addTrailingSlash(p: string): string {
  return p.endsWith("/") ? p : p + "/";
}

function resolveStatic(path: string): Decision {
  // Try both with and without trailing slash
  const variants = [path, addTrailingSlash(path), stripTrailingSlash(path)];
  for (const v of variants) {
    if (STATIC_REDIRECTS[v]) return { status: 301, target: STATIC_REDIRECTS[v] };
  }

  // Date archives: /2023/02/, /2022/04/, etc.
  if (/^\/20\d{2}\/(0?[1-9]|1[012])\/?$/.test(path)) {
    return { status: 301, target: "/blog" };
  }

  // Old WP blog pagination: /blog/page/14/, /blog/page/3/?amp=1
  if (/^\/blog\/page\/\d+/.test(path)) {
    return { status: 301, target: "/blog" };
  }

  // WP chat URLs
  if (/^\/(fr-[a-z]+|mn)?\/?wa\/chat-/.test(path)) {
    return { status: 301, target: "/contact" };
  }

  // WP embed URLs (/la-problematique-de-memoire/embed/) → 410
  if (/\/embed\/$/.test(path)) {
    return { status: 410 };
  }

  // Tag / category WP taxonomy pages → plan du site
  if (/^\/tag\//.test(path) || /^\/category\//.test(path)) {
    return { status: 301, target: "/plan-du-site" };
  }

  // SPA known route ? don't touch.
  const noSlash = stripTrailingSlash(path);
  if (SPA_KNOWN_ROUTES.has(noSlash)) return null;
  if (noSlash.startsWith("/services/") || noSlash.startsWith("/rubrique/") ||
      noSlash.startsWith("/blog/") || noSlash.startsWith("/en/") ||
      noSlash.startsWith("/guide-") || noSlash.startsWith("/glossaire") ||
      noSlash.startsWith("/redaction-memoire-") || noSlash.startsWith("/admin/")) {
    return null;
  }

  // Catch-all prefix patterns (e.g. /memoire-XXX → /services/memoire)
  for (const { pattern, target } of PREFIX_PATTERNS) {
    if (pattern.test(noSlash)) return { status: 301, target };
  }

  return null;
}
