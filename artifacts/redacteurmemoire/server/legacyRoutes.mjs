/**
 * Legacy URL handling for the old WordPress site.
 *
 * Three categories:
 *   1. GONE_PATTERNS: regex patterns → 410 Gone (tells Google to drop the URL)
 *      - Old WP system URLs (/wp-content/, /category/, /tag/, etc.)
 *      - Old multi-lang prefixes (/fr/, /en/, /fr-ch/, /fr-ca/, /fr-wf/)
 *      - Spam URLs from old WordPress hack (Turkish casinos, foreign domain hijack)
 *
 *   2. REDIRECT_MAP: exact URL → new URL (301 permanent)
 *      - Old content pages that have a clear equivalent on the new site
 *
 *   3. REDIRECT_PREFIX_MAP: starts-with → new URL (301 permanent)
 *      - Family of URLs that all map to the same new page
 */

export const GONE_PATTERNS = [
  // WordPress system
  /^\/wp-(content|admin|includes|json)(\/|$)/i,
  /^\/feed\/?$/i,
  /^\/comments\/feed\/?$/i,
  /\/feed\/?$/i,
  /^\/xmlrpc\.php/i,
  /^\/trackback\/?$/i,

  // WordPress taxonomies
  /^\/category\//i,
  /^\/tag\//i,
  /^\/author\//i,
  /^\/\d{4}\/\d{2}(\/|$)/, // /2023/05/...

  // Old multi-lang country prefixes (WordPress hreflang variants)
  // fr, en + all country-coded variants: ch, ca, wf, be, lu, mu, mg, mq, mf,
  // gp, gf, yt, bl, pf, nc, re, sc, dz, rw, 2 + standalone "mn" (Mongolia)
  /^\/(fr|en|fr-2)(\/|$)/i,
  /^\/(fr|en)-(ch|ca|wf|be|lu|mu|mg|mq|mf|gp|gf|yt|bl|pf|nc|re|sc|dz|rw|us|gb)(\/|$)/i,
  /^\/mn(\/|$)/i,

  // Old WP system pages
  /^\/home\/?$/i,
  /^\/blog\/page\//i,
  /\?amp=1$/i,

  // Old WP query-string URLs (?p=NNNN, ?author=N, ?cat=N)
  /^\/?\?(p|author|cat|page_id|m)=/i,

  // WhatsApp chat plugin (old WordPress) — tracked click URLs
  /^\/(fr|en|mn|fr-[a-z]{2})?\/?wa\/(chat|click|whatsapp)/i,
  /\/wa\/chat-?\d*\/?\?/i,

  // Old WP WooCommerce shop pages (no equivalent on new site)
  /^\/shop\d*\/?$/i,
  /^\/product-tag\//i,
  /^\/account\//i,

  // Hack spam — Turkish casinos & foreign domain hijack
  /(lidyabet|galabet|jojobet|betsmove|betebet|betasus|klasbahis|casibom|betnano|oynakazan|deneme[\s-]?bonusu|bahis|giri[sş]|casino|hiltonbet|lotobet|\bbetcio\b|\bwewe\b|tak[ıi]m\d|hcasino)/i,
  /(albayrak-group|hotelalmarejesolo|bornhealthcare|revuepostures|tallahasseechapter|cigfil|eurofarmfoods|talkativetya|seoosansarr|levinltd|exploringmindandbody|bengalrowingclub|nstlaw|lovello|justin[\s-]?tv|qqq)/i,

  // Random long alphanumeric hash tokens (hack patterns)
  /\/[A-Za-z]{6,}[0-9][A-Za-z0-9]{15,}\/?$/,

  // Hack pattern: URL containing another full domain (e.g. /memoire-ide/lidyabet.pro)
  /\/[a-z0-9-]+\.(pro|com|net|org|it|ru|tr|info|xyz|biz|top)(\/|$)/i,

  // Non-ASCII garbage in URL
  /[\u00C0-\u024F]{2,}/,
];

export const REDIRECT_MAP = {
  // Anciens hubs services
  "/these": "/services/these/france",
  "/tfe": "/tfe-infirmier",
  "/memoires": "/services/memoire/france",
  "/memoire-ide": "/tfe-infirmier",

  // Pages "qui suis-je / avis / appel d'offres"
  "/qui-suis-je": "/a-propos",
  "/avis-client": "/temoignages",
  "/appel-doffres-2": "/contact",
  "/politique-de-confidentialite-de-redacteur-memoire": "/",
  "/nnormes-apa": "/blog/normes-apa-guide-complet",

  // Thèses anciennes spécialités → hub thèse
  "/redaction-these-doctorale": "/services/these/france",
  "/these-en-philosophie": "/services/these/france",
  "/these-en-marketing": "/services/these/france",
  "/these-en-informatique": "/services/these/france",
  "/these-en-economie": "/services/these/france",
  "/these-en-odontologie": "/services/these/france",
  "/these-en-psychiatrie": "/services/these/france",
  "/these-en-rh": "/services/these/france",
  "/these-veterinaire": "/services/these/france",
  "/these-universitaire": "/services/these/france",
  "/these-mastere-specialise": "/services/these/france",
  "/these-dexercice": "/services/these/france",
  "/these-article": "/services/these/france",

  // Mémoires spécialités → pages existantes ou hub
  "/memoire-en-marketing": "/memoire-marketing",
  "/memoire-en-sociologie": "/services/memoire/france",
  "/memoire-en-economie": "/services/memoire/france",
  "/memoire-en-anglais": "/services/memoire/france",
  "/memoire-en-litterature-francaise": "/services/memoire/france",
  "/memoire-en-sante-publique": "/services/memoire/france",
  "/memoire-de-droit": "/services/memoire/france",
  "/memoire-de-geographie": "/services/memoire/france",
  "/memoire-de-recherche": "/services/memoire/france",
  "/memoire-de-bachelor": "/services/memoire/france",
  "/memoire-professionnel": "/services/memoire/france",
  "/memoire-master-2": "/services/memoire/france",
  "/memoire-master-1-psychologie": "/memoire-psychologie",
  "/master-2-psychologie": "/memoire-psychologie",
  "/memoire-deducateur-specialise": "/memoire-educateur-specialise",
  "/memoire-deass": "/services/memoire/france",
  "/memoire-de-cadre-de-sante": "/services/memoire/france",
  "/memoire-qcp": "/services/memoire/france",
  "/memoire-du-023dec": "/memoire-dec",
  "/memoire-de-cas-cliniques-de-contentieux": "/services/memoire/france",
  "/le-memoire-en-statistique": "/services/memoire/france",

  // Rédaction de mémoire
  "/redaction-de-memoire": "/services/memoire/france",
  "/redaction-de-memoire-exemple": "/services/memoire/france",
  "/redaction-de-memoires-finance": "/memoire-finance",
  "/redaction-de-memoire-en-3-jours": "/services/memoire/france",
  "/la-redaction-rapide-dun-memoire": "/blog",
  "/becrire-rapidement-son-memoire": "/blog",

  // TFE
  "/pdf-redaction-de-tfe": "/tfe-infirmier",
  "/comment-rediger-un-tfe-infirmier": "/tfe-infirmier",
  "/tfe-infirmier-soins-a-domicile": "/tfe-infirmier",
  "/tfe-infirmier-sante-publique": "/tfe-infirmier",
  "/correction-de-tfe-infirmier": "/tfe-infirmier",
  "/6-etapes-pour-un-bon-tfe": "/tfe-infirmier",

  // VAE
  "/vae-petite-enfance-cap": "/services/vae",
  "/livret-2-vae-cap-petite-enfance": "/services/vae",
  "/livret-2-vae-educateur-specialise": "/services/vae",
  "/le-livret-1-vae-educateur-specialise": "/services/vae",
  // Note: /vae-educateur-specialise est désormais une page guide (GuideExpertTemplate)
  "/vae-bac-pro-commerce": "/services/vae",
  "/vae-gestion-administration-bac-pro": "/services/vae",
  "/vae-gestion-de-la-pme-bts": "/services/vae",
  "/vae-services-et-prestations-des-secteurs-sanitaires-et-sociaux-bts": "/services/vae",
  "/vae-opticien-lunetier-bts": "/services/vae",
  "/vae-assistant-de-manager-bts-2": "/services/vae",
  "/la-vae-accueil-relation-des-clients-usagers-bac-pro": "/services/vae",
  "/comprendre-la-vae-ce-que-le-systeme-attend-reellement-de-vous": "/guide-vae",
  "/correction-de-vae": "/services/vae",

  // Rapports de stage
  "/rapport-de-stage-12": "/services/memoire/france",
  // Note: /rapport-de-stage-bts est désormais une page guide (GuideExpertTemplate)
  "/rapport-de-stage-bts-quest-ce-que-cest": "/services/memoire/france",
  "/rapport-de-stage-en-sciences-sociales": "/services/memoire/france",
  "/rapport-de-stage-en-psychologie": "/services/memoire/france",
  "/rapport-de-stage-en-agence-immobiliere": "/services/memoire/france",
  "/rapport-de-stage-en-commerce": "/services/memoire/france",
  "/rapport-de-stage-en-tourisme": "/services/memoire/france",
  "/rapport-de-stage-en-pharmacie": "/services/memoire/france",
  "/rapport-de-stage-meef": "/services/memoire/france",
  "/rapport-de-stage-de-creche": "/services/memoire/france",
  "/rapport-de-stage-infirmier": "/tfe-infirmier",
  "/correction-de-rapport-de-stage": "/services/memoire/france",
  "/a-quoi-sert-un-rapport-de-stage": "/blog",

  // Synthèse / fiches
  "/synthese-de-documents": "/services/memoire/france",
  "/synthese-de-texte": "/services/memoire/france",
  "/note-de-synthese": "/services/memoire/france",
  "/fiche-de-synthese": "/services/memoire/france",
  "/fiche-de-lecture": "/services/memoire/france",

  // Méthodologie → blog
  "/page-de-garde-memoire": "/blog",
  "/la-page-de-garde-du-memoire": "/blog",
  "/la-page-de-garde-du-memoire-licence-master-bt": "/blog",
  "/la-page-de-remerciements-du-memoire": "/blog",
  "/page-de-remerciements": "/blog",
  "/etat-de-lart": "/blog",
  "/letat-de-lart": "/blog",
  "/etat-de-lart-du-memoire": "/blog",
  "/etat-de-lart-du-memoire-2": "/blog",
  "/labstract-du-memoire": "/blog",
  "/plan-detaille-de-memoire": "/blog",
  "/plan-thematique-memoire": "/blog",
  "/le-pplan-dun-memoire-de-licence": "/blog",
  "/comment-choisir-un-sujet-de-recherche": "/blog",
  "/comment-problematiser-un-sujet-de-memoire": "/blog",
  "/comment-elaborer-un-questionnaire-de-recherche": "/blog",
  "/comment-faire-lanalyse-des-entretiens-de-terrains-dans-une-redaction-de-memoire": "/blog",
  "/comment-planifier-et-organiser-efficacement-la-redaction-de-sa-these-ou-de-son-memoire": "/blog",
  "/interpretation-des-resultats-de-recherche-dun-memoire": "/blog",
  "/les-erreurs-courantes-a-eviter-lors-de-la-redaction-dun-memoire-ou-dune-these": "/blog",
  "/les-outils-et-logiciels-pour-faciliter-la-redaction-dun-memoire-ou-dune-these": "/blog",
  "/les-differents-types-de-normes-bibliographiques-dun-memoire-de-fin-detudes": "/blog",
  "/les-differences-entre-la-redaction-dun-memoire-dune-these-et-dun-tfe": "/blog",
  "/lutilisation-efficace-des-sources-dans-la-redaction-dun-memoire-de-master-2": "/blog",
  "/description-des-participants-dans-une-etude-de-terrain": "/blog",
  "/etudes-quantitatives-et-qualitatives": "/blog",
  "/etudes-de-cas-en-philosophie-2": "/blog",
  "/redaction-de-memoire-methode-de-lobservation": "/blog",
  "/redaction-de-memoire-recherche-empirique": "/blog",
  "/redaction-de-memoire-enquete-de-terrain": "/blog",
  "/redaction-de-memoire-entretien-de-recherche": "/blog",
  "/redaction-de-memoire-methodes": "/blog",
  "/la-codification-des-donnees": "/blog",
  "/les-hypotheses-de-recherche": "/blog",
  "/la-revue-de-litterature-et-le-cadre-conceptuel": "/blog",
  "/dissertation-en-philosophie": "/services/memoire/france",
  "/dissertation-en-sociologie": "/services/memoire/france",
  "/dissertation-juridique-de-droit-2": "/services/memoire/france",
  "/presentation-de-soutenance": "/guide-soutenance",
  "/combien-coute-la-redaction-dun-memoire": "/tarifs",
  "/autres-documents": "/services",

  // === Récupération anciennes pages qui rankaient (triées depuis GSC 404) ===
  // Guides généraux rédaction mémoire → guide complet existant
  "/comment-rediger-un-memoire": "/guide-memoire-master",
  "/rediger-un-memoire-guide-complet-pour-reussir-votre-travail-academique": "/guide-memoire-master",
  // Méthodologie → article de blog dédié existant
  "/la-revue-de-litterature-un-pilier-fondamental-de-la-recherche-academique":
    "/blog/rediger-revue-litterature",
  "/la-soutenance-de-memoire-cles-pour-une-presentation-reussie": "/guide-soutenance",
  "/sujet-de-these-comment-bien-le-choisir": "/blog/choisir-sujet-memoire",
  // Rapports de stage → hub existant
  "/quest-ce-quun-rapport-de-stage": "/rapport-de-stage",
  "/rapport-de-stage-en-informatique": "/rapport-de-stage",
  "/rapport-de-stage-infirmier-2": "/tfe-infirmier",
  // VAE → hub VAE
  "/vae-brevet-professionnel-coiffure": "/services/vae",
  // Anciens slugs dupliqués WordPress (memoire-2 / memoires-2) → hub mémoire
  "/memoire-2": "/services/memoire/france",
  "/memoires-2": "/services/memoire/france",

  // Pages sans équivalent → nouveaux articles de blog recréés (récupération trafic)
  "/comment-rediger-un-abstract-guide-pratique": "/blog/rediger-abstract-memoire",
  "/comment-rediger-une-fiche-de-lecture-guide-complet": "/blog/rediger-fiche-de-lecture",
  "/la-page-de-garde-dun-memoire-de-fin-detudes-licence-master-2-bts":
    "/blog/page-de-garde-memoire",

  // Anciennes pages WordPress qui rankaient (GSC "explorée non indexée") → articles équivalents
  "/comment-conclusion-de-memoire": "/blog/rediger-conclusion-memoire",
  "/comment-rediger-une-introduction-de-memoire-methode-complete-exemples-concrets":
    "/blog/rediger-introduction-memoire",
  "/revue-de-la-litterature": "/blog/rediger-revue-litterature",
  "/la-page-de-garde-du-memoire-de-licence-master-bts": "/blog/page-de-garde-memoire",
  "/la-problmatique-de-memoire": "/blog/formuler-problematique-memoire",
  "/rediger-un-memoire-de-master": "/blog/redaction-memoire-master-2026-methodologie",
  "/redaction-de-memoire-master": "/blog/redaction-memoire-master-2026-methodologie",
  "/maitriser-le-stress-votre-guide-infaillible-pour-rediger-un-memoire-de-master-2-sans-encombre":
    "/blog/gerer-stress-soutenance",
  "/analyses-quantitatives": "/blog/methodologie-qualitative-quantitative-mixte",
  "/etudes-qualitatives": "/blog/methodologie-qualitative-quantitative-mixte",
  "/rapport-de-stage-de-licence": "/rapport-de-stage",
  "/le-rapport-de-stage-tous-secteurs-dactivite": "/rapport-de-stage",
  "/these-de-droit": "/blog/memoire-droit-methodologie",

  // Mots-clés porteurs (rédaction mémoire / payant / tarif / TFE) → pages services & tarifs
  "/redaction-de-memoire-licence-et-master": "/services/memoire/france",
  "/redaction-de-memoire-payant": "/services/memoire/france",
  "/comment-ca-marche-la-redaction-de-memoire": "/services/memoire/france",
  "/correction-de-these-tarif": "/tarifs",

  // Redirects 301 legacy GSC 404 (2026-06-02)
  "/comment-elaborer-le-guide-dentretien": "/blog/entretien-semi-directif-memoire",
  "/la-problematique-de-memoire": "/blog/formuler-problematique-memoire",
  "/rapport-de-stage-fle": "/rapport-de-stage",
  "/conditions-dutilisation": "/cgv",
  "/memoire-de-philosophie": "/services/memoire",

  // Redirects 301 legacy GSC 404 (2026-06-02) — batch 2
  "/memoire-en-econometrie": "/services/memoire",
  "/memoire-informatique": "/services/memoire",
  "/these-en-anglais": "/services/these",
  "/these-en-pharmacie": "/services/these",
  "/vae-negociation-et-digitalisation-de-la-relation-client-bts": "/vae",
  "/vae-assistant-de-manager-bts": "/services/vae",
  "/dissertation-en-sciences-sociales": "/services/memoire",
  "/discours": "/services/memoire",
  "/etudes-de-cas-en-philosophie": "/services/memoire",
  "/redaction-de-these": "/services/these",
};

/**
 * Returns:
 *   - { type: "gone" } if URL matches a 410 pattern
 *   - { type: "redirect", target: "/new-url" } if URL has an exact 301 mapping
 *   - null otherwise
 */
export function matchLegacy(urlPath) {
  const normalized = urlPath.replace(/\/+$/, "") || "/";

  // 1. Check 410 patterns first (highest priority — spam/hack URLs)
  for (const pattern of GONE_PATTERNS) {
    if (pattern.test(urlPath) || pattern.test(normalized)) {
      return { type: "gone" };
    }
  }

  // 2. Exact redirect map
  if (REDIRECT_MAP[normalized]) {
    return { type: "redirect", target: REDIRECT_MAP[normalized] };
  }

  return null;
}
