const exactRedirects: Record<string, string> = {
  "/accueil/": "/",
  "/fr/": "/",
  "/home-redesign/": "/",

  "/nos-services/": "/services",
  "/autres-documents/": "/services",
  "/publications/": "/services",

  "/combien-coute-la-redaction-dun-memoire/": "/tarifs",
  "/payer-pour-la-redaction-de-son-memoire/": "/tarifs",
  "/correction/": "/tarifs",
  "/correction-de-these-tarif/": "/tarifs",

  "/qui-suis-je/": "/a-propos",
  "/notre-equipe/": "/a-propos",
  "/notre-mission-2/": "/a-propos",
  "/author/babacar/": "/a-propos",
  "/redacteur-memoire/": "/a-propos",

  "/contact/": "/contact",
  "/avis-client/": "/a-propos",

  "/blog/": "/blog",

  "/faq/": "/services",
  "/conditions-dutilisation/": "/cgv",
  "/mentions-legales/": "/mentions-legales",
  "/politique-de-confidentialite-de-redacteur-memoire/": "/politique-de-confidentialite",

  "/memoire-de-dscg/": "/memoire-dscg",
  "/memoire-du-023dec/": "/memoire-dec",
  "/memoire-memoire-dexpertise-comptable/": "/memoire-dec",
  "/memoire-dec-memoire-dscg-ecole-de-commerce/": "/memoire-dscg",
  "/memoire-decole-de-commerce-hec-esc/": "/memoire-dscg",

  "/memoire-en-finance/": "/memoire-finance",
  "/redaction-de-memoires-finance/": "/memoire-finance",
  "/memoire-en-econometrie/": "/memoire-finance",
  "/memoire-en-economie/": "/memoire-finance",
  "/memoire-sciences-economiques-et-de-gestion/": "/memoire-finance",
  "/memoire-gestion-des-risques/": "/memoire-finance",

  "/memoire-en-marketing/": "/memoire-marketing",
  "/etudes-de-cas-en-marketing/": "/memoire-marketing",

  "/master-2-psychologie/": "/memoire-psychologie",
  "/memoire-master-1-psychologie/": "/memoire-psychologie",
  "/memoire-de-sophrologie/": "/memoire-psychologie",

  "/etude-de-cas-en-management/": "/memoire-management",
  "/memoire-professionnel/": "/memoire-management",
  "/memoire-de-bachelor/": "/memoire-management",
  "/memoire-de-licence-professionnelle/": "/memoire-management",
  "/memoire-master-1/": "/memoire-management",
  "/memoire-master-2/": "/memoire-management",

  "/memoire-deducateur-specialise/": "/memoire-educateur-specialise",
  "/educateur-specialise-diplome-detat/": "/memoire-educateur-specialise",
  "/memoire-deass/": "/memoire-educateur-specialise",
  "/la-redaction-du-memoire-cesf/": "/memoire-educateur-specialise",

  "/memoire-en-ressources-humaines/": "/memoire-rh",
  "/memoire-sur-le-recrutement/": "/memoire-rh",

  "/memoire-etudes-dinfirmieres/": "/tfe-infirmier",
  "/memoire-ide/": "/tfe-infirmier",
  "/6-etapes-pour-un-bon-tfe/": "/tfe-infirmier",
  "/comment-faire-un-tfe-a-succes/": "/tfe-infirmier",
  "/comment-faire-un-tfe-infirmier-a-succes/": "/tfe-infirmier",
  "/comment-valoriser-son-tfe/": "/tfe-infirmier",
  "/les-etapes-pour-rediger-un-bon-tfe/": "/tfe-infirmier",
  "/correction-de-tfe-infirmier/": "/tfe-infirmier",
  "/le-syndrome-de-la-page-blanche-terreur-et-desespoir-face-au-tfe-infirmier/": "/tfe-infirmier",
  "/pdf-redaction-de-tfe/": "/tfe-infirmier",
  "/memoire-de-cadre-de-sante/": "/tfe-infirmier",
  "/memoire-medecine-generale/": "/tfe-infirmier",
  "/memoire-en-sante-publique/": "/tfe-infirmier",

  "/memoire-fle/": "/memoire-communication",
  "/memoire-en-litterature-francaise/": "/memoire-communication",
  "/memoire-en-anglais/": "/memoire-communication",

  "/rapport-de-stage/": "/rapport-de-stage",
  "/a-quoi-sert-un-rapport-de-stage/": "/rapport-de-stage",
  "/comment-rediger-un-rapport-de-stage/": "/rapport-de-stage",
  "/rapport-de-stage-comment-bien-le-rediger/": "/rapport-de-stage",
  "/rapport-de-stage-12/": "/rapport-de-stage",
  "/rapport-de-stage-bts-quest-ce-que-cest/": "/rapport-de-stage",
  "/rapport-de-stage-bts/": "/rapport-de-stage",
  "/rapport-de-stage-dcg/": "/rapport-de-stage",
  "/rapport-de-stage-de-3eme/": "/rapport-de-stage",
  "/rapport-de-stage-de-creche/": "/rapport-de-stage",
  "/rapport-de-stage-de-droit/": "/rapport-de-stage",
  "/rapport-de-stage-de-licence/": "/rapport-de-stage",
  "/rapport-de-stage-decole-maternelle/": "/rapport-de-stage",
  "/rapport-de-stage-du-cap-petite-enfance/": "/rapport-de-stage",
  "/rapport-de-stage-en-agence-immobiliere/": "/rapport-de-stage",
  "/rapport-de-stage-en-anglais/": "/rapport-de-stage",
  "/rapport-de-stage-en-architecture/": "/rapport-de-stage",
  "/rapport-de-stage-en-commerce/": "/rapport-de-stage",
  "/rapport-de-stage-en-communication/": "/rapport-de-stage",
  "/rapport-de-stage-en-entreprise/": "/rapport-de-stage",
  "/rapport-de-stage-en-informatique/": "/rapport-de-stage",
  "/rapport-de-stage-en-marketing/": "/rapport-de-stage",
  "/rapport-de-stage-en-pharmacie/": "/rapport-de-stage",
  "/rapport-de-stage-en-psychologie/": "/rapport-de-stage",
  "/rapport-de-stage-en-sciences-sociales/": "/rapport-de-stage",
  "/rapport-de-stage-en-tourisme/": "/rapport-de-stage",
  "/rapport-de-stage-fle/": "/rapport-de-stage",
  "/rapport-de-stage-infirmier/": "/rapport-de-stage",
  "/rapport-de-stage-logistique/": "/rapport-de-stage",
  "/rapport-de-stage-meef/": "/rapport-de-stage",
  "/rapport-de-stage-rh/": "/rapport-de-stage",
  "/rapport-de-stagefle-mef-dscg-esc/": "/rapport-de-stage",
  "/rapport-dalternance/": "/rapport-de-stage",
  "/le-rapport-de-stage-bts-cap-licence-master/": "/rapport-de-stage",
  "/correction-de-rapport-de-stage/": "/rapport-de-stage",
  "/les-elements-cles-pour-reussir-ses-remerciements-dans-un-rapport-de-stage/": "/rapport-de-stage",
  "/les-elements-cles-pour-reussir-ses-remerciements-dans-un-rapport-de-stage-2/": "/rapport-de-stage",
  "/lettre-de-remerciement-stage-comment-lecrire-et-pourquoi-cest-important/": "/rapport-de-stage",

  "/article-scientifique/": "/article-scientifique",

  "/redaction-memoire-vae/": "/vae",
  "/correction-de-vae/": "/vae",
  "/comprendre-la-vae-ce-que-le-systeme-attend-reellement-de-vous/": "/vae",
  "/dossier-vae-la-methode-qui-permet-dobtenir-votre-validation-sans-stress/": "/vae",
  "/la-vae-accueil-relation-des-clients-usagers-bac-pro/": "/vae",
  "/livret-2-vae/": "/vae",
  "/livret-2-vae-cap-petite-enfance/": "/vae",
  "/livret-2-vae-educateur-specialise/": "/vae",
  "/le-livret-1-vae-educateur-specialise/": "/vae",
  "/livret-2-bts-management-des-unites-commerciales/": "/vae",
  "/vae-educateur-specialise/": "/vae",
  "/vae-livret-2-aide-soignante/": "/vae",

  "/presentation-de-soutenance/": "/powerpoint-soutenance",
  "/soutenance-de-memoire/": "/powerpoint-soutenance",
  "/soutenance-de-these/": "/powerpoint-soutenance",

  "/comment-construire-le-plan-dun-memoire/": "/blog/comment-structurer-memoire-master",
  "/preparer-un-plan-de-memoire-licence-master-bts/": "/blog/comment-structurer-memoire-master",
  "/plan-detaille-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/plan-detaille-de-memoire/plan-detaille-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/le-pplan-dun-memoire-de-licence/": "/blog/comment-structurer-memoire-master",
  "/plan-thematique-memoire/": "/blog/comment-structurer-memoire-master",
  "/les-differentes-etapes-pour-ecrire-un-memoire/": "/blog/comment-structurer-memoire-master",
  "/rediger-un-memoire-de-fin-detudes/": "/blog/comment-structurer-memoire-master",
  "/rediger-un-memoire-de-licence-master-bts/": "/blog/comment-structurer-memoire-master",
  "/comment-conclusion-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/introduction-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/labstract-du-memoire/": "/blog/comment-structurer-memoire-master",
  "/le-sommaire/": "/blog/comment-structurer-memoire-master",
  "/le-sommaire-2/": "/blog/comment-structurer-memoire-master",
  "/la-page-de-garde-du-memoire/": "/blog/comment-structurer-memoire-master",
  "/la-page-de-garde-du-memoire-2/": "/blog/comment-structurer-memoire-master",
  "/la-page-de-garde-du-memoire-licence-master-bt/": "/blog/comment-structurer-memoire-master",
  "/page-de-garde-memoire/": "/blog/comment-structurer-memoire-master",
  "/la-page-de-remerciements-du-memoire/": "/blog/comment-structurer-memoire-master",
  "/la-page-de-remerciements-du-memoire-2/": "/blog/comment-structurer-memoire-master",
  "/page-de-remerciements/": "/blog/comment-structurer-memoire-master",
  "/memoire-selon-le-plan-imrad/": "/blog/comment-structurer-memoire-master",
  "/qu-est-ce-qu-un-memoire/": "/blog/comment-structurer-memoire-master",

  "/nnormes-apa/": "/blog/normes-apa-guide-complet",
  "/les-differents-types-de-normes-bibliographiques-dun-memoire-de-fin-detudes/": "/blog/normes-apa-guide-complet",
  "/memoire-de-bibliographie/": "/blog/normes-apa-guide-complet",
  "/revue-de-la-litterature/": "/blog/normes-apa-guide-complet",
  "/revue-de-la-litterature-2/": "/blog/normes-apa-guide-complet",
  "/lutilisation-efficace-des-sources-dans-la-redaction-dun-memoire-de-master-2/": "/blog/normes-apa-guide-complet",

  "/la-descente-aux-enfers-dun-etudiant-plagiat-involontaire-et-consequences-implacables/": "/blog/eviter-plagiat-memoire",
  "/le-memoire-maudit-quand-plagiat-et-echec-universitaire-hantent-vos-nuits/": "/blog/eviter-plagiat-memoire",
  "/les-erreurs-courantes-a-eviter-lors-de-la-redaction-dun-memoire-ou-dune-these/": "/blog/eviter-plagiat-memoire",

  "/comment-ca-marche-la-redaction-de-memoire/": "/services",
  "/redaction-de-memoire/": "/services",
  "/redaction-de-memoires/": "/services",
  "/redaction-de-memoire-licence-et-master/": "/services",
  "/redaction-de-memoire-payant/": "/services",
  "/redaction-de-memoire-en-3-jours/": "/services",
  "/redaction-de-memoire-exemple/": "/services",
  "/redaction-de-these/": "/services",
  "/redaction-these-doctorale/": "/services",
  "/rediger-sa-these-par-une-agence-de-redaction/": "/services",
  "/memoires/": "/services",
  "/services-de-retranscription/": "/services",

  "/redaction-de-memoire-methodes/": "/blog/comment-structurer-memoire-master",
  "/redaction-de-memoire-revue-litteraire/": "/blog/normes-apa-guide-complet",
  "/redaction-de-memoire-recherche-empirique/": "/services",
  "/redaction-de-memoire-enquete-de-terrain/": "/services",
  "/redaction-de-memoire-entretien-de-recherche/": "/services",
  "/redaction-de-memoire-focus-groupe/": "/services",
  "/redaction-de-memoire-methode-de-lobservation/": "/services",
  "/redaction-de-memoire-formuler-problematique/": "/blog/comment-structurer-memoire-master",

  "/comment-formuler-la-problematique-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/comment-problematiser-un-sujet-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/la-problematique-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/definir-un-sujet-precis-de-memoire/": "/blog/comment-structurer-memoire-master",
  "/comment-choisir-un-sujet-de-recherche/": "/blog/comment-structurer-memoire-master",
  "/memoire-de-recherche-bien-choisir-le-sujet/": "/blog/comment-structurer-memoire-master",
  "/memoire-de-recherche/": "/services",

  "/comment-elaborer-le-guide-dentretien/": "/services",
  "/comment-elaborer-un-questionnaire-de-recherche/": "/services",
  "/comment-faire-lanalyse-des-entretiens-de-terrains-dans-une-redaction-de-memoire/": "/services",
  "/la-transcription-des-entretiens-de-terrain/": "/services",
  "/description-des-participants-dans-une-etude-de-terrain/": "/services",
  "/la-codification-des-donnees/": "/services",
  "/les-resultats-de-la-recherche-de-terrain/": "/services",
  "/interpretation-des-resultats-de-recherche-dun-memoire/": "/services",
  "/presentation-des-resultats-de-recherche/": "/services",
  "/les-hypotheses-de-recherche/": "/services",
  "/etudes-qualitatives/": "/services",
  "/etudes-quantitatives-et-qualitatives/": "/services",
  "/analyse-des-themes/": "/services",

  "/etat-de-lart-du-memoire/": "/blog/normes-apa-guide-complet",
  "/etat-de-lart-du-memoire-2/": "/blog/normes-apa-guide-complet",
  "/letat-de-lart/": "/blog/normes-apa-guide-complet",

  "/comment-planifier-et-organiser-efficacement-la-redaction-de-sa-these-ou-de-son-memoire/": "/blog/comment-structurer-memoire-master",
  "/limportance-de-la-planification-dans-la-redaction-dun-memoire-de-master-2/": "/blog/comment-structurer-memoire-master",
  "/la-redaction-rapide-dun-memoire/": "/blog/comment-structurer-memoire-master",
  "/becrire-rapidement-son-memoire/": "/blog/comment-structurer-memoire-master",
  "/comment-faire-une-recherche-efficace-pour-sa-these-ou-son-memoire/": "/blog/comment-structurer-memoire-master",
  "/les-outils-et-logiciels-pour-faciliter-la-redaction-dun-memoire-ou-dune-these/": "/blog/comment-structurer-memoire-master",
  "/les-outils-et-logiciels-pour-faciliter-la-redaction-dun-memoire-ou-dune-thes/": "/blog/comment-structurer-memoire-master",
  "/aide-a-la-redaction-de-memoire-de-master-2-comment-trouver-un-mentor-academique/": "/services",
  "/redaction-de-memoire-de-master-2-comment-optimiser-votre-temps-et-votre-productivite/": "/services",
  "/les-differences-entre-la-redaction-dun-memoire-dune-these-et-dun-tfe/": "/services",
  "/quels-sont-les-differents-types-de-memoires/": "/services",
  "/quels-sont-les-differents-types-de-memoires/memoire-de-droit/": "/services",

  "/memoire-de-droit/": "/services",
  "/memoire-en-droit-des-affaires/": "/services",
  "/memoire-juridique/": "/services",
  "/memoire-de-cas-cliniques-de-contentieux/": "/services",
  "/dissertation-juridique-de-droit/": "/services",
  "/dissertation-juridique-de-droit-2/": "/services",
  "/memoire-informatique/": "/services",
  "/memoire-en-histoire/": "/services",
  "/memoire-histoire/": "/services",
  "/memoire-en-sociologie/": "/services",
  "/memoire-en-sciences-sociales/": "/services",
  "/memoire-en-science-politique/": "/services",
  "/memoire-de-geographie/": "/services",
  "/memoire-de-philosophie/": "/services",
  "/memoire-de-physique-et-de-chimie/": "/services",
  "/memoire-de-mathematiques/": "/services",
  "/memoire-scientifique/": "/services",
  "/memoire-science-et-technologie/": "/services",
  "/memoire-qcp/": "/services",
  "/memoire-meef/": "/services",
  "/memoire-le-memoire-en-statistique/": "/services",
  "/le-memoire-en-statistique/": "/services",

  "/dissertations/": "/services",
  "/dissertation-en-anglais/": "/services",
  "/dissertation-en-philosophie/": "/services",
  "/dissertation-en-sciences-sociales/": "/services",
  "/dissertation-en-sociologie/": "/services",
  "/dissertation-histoire/": "/services",

  "/analyse-de-document/": "/services",
  "/analyse-de-marche/": "/services",
  "/analyse-de-these/": "/services",
  "/etudes-de-cas/": "/services",
  "/etudes-de-cas-en-philosophie/": "/services",
  "/etudes-de-cas-en-philosophie-2/": "/services",
  "/essai/": "/services",
  "/discours/": "/services",
  "/compte-rendu/": "/services",
  "/lapport-du-compte-rendu-dans-le-management/": "/services",
  "/fiche-de-lecture/": "/services",
  "/fiche-de-synthese/": "/services",
  "/note-de-synthese/": "/services",
  "/la-synthese-de-document/": "/services",
  "/synthese-de-documents/": "/services",
  "/synthese-de-texte/": "/services",
  "/synthese-de-tpe/": "/services",
  "/synthese-en-histoire/": "/services",
  "/methodologie-pour-une-bonne-synthese-de-documents/": "/services",
  "/quest-ce-que-la-synthese-de-documents/": "/services",
  "/ou-se-faire-rediger-une-synthese-de-documents/": "/services",
  "/qui-est-en-charge-de-la-redaction-dun-compte-rendu/": "/services",

  "/appel-doffres/": "/services",
  "/appel-doffres-2/": "/services",
  "/comment-se-redige-un-appel-doffres/": "/services",
  "/quest-ce-quun-appel-doffres/": "/services",
  "/pourquoi-participer-a-un-appel-doffres/": "/services",
  "/les-cles-pour-rediger-un-appel-doffres-efficace/": "/services",

  "/bts-dietetique/": "/services",
  "/shop/": "/tarifs",

  "/tarifs-de-redaction/": "/tarifs",
  "/nos-tarifs/": "/tarifs",
  "/tarifs/": "/tarifs",
};

const prefixRedirects: Array<[string, string]> = [
  ["/category/memoire-de-master/tfe", "/tfe-infirmier"],
  ["/category/memoire-de-master/these", "/services"],
  ["/category/memoire-de-master/bibliographie", "/blog/normes-apa-guide-complet"],
  ["/category/memoire-de-master/etat-de-lart", "/blog/normes-apa-guide-complet"],
  ["/category/memoire-de-master/introduction", "/blog/comment-structurer-memoire-master"],
  ["/category/memoire-de-master/methodologie", "/services"],
  ["/category/memoire-de-master/redaction", "/services"],
  ["/category/memoire-de-master", "/services"],
  ["/category/these", "/services"],
  ["/category/ecrire-rapidement-son-memoire", "/blog/comment-structurer-memoire-master"],
  ["/category/etat-de-lart", "/blog/normes-apa-guide-complet"],
  ["/category/abstract-du-memoire", "/blog/comment-structurer-memoire-master"],
  ["/category/le-sommaire", "/blog/comment-structurer-memoire-master"],
  ["/category/page-de-remerciements", "/blog/comment-structurer-memoire-master"],
  ["/category/remerciement-rapport-de-stage", "/rapport-de-stage"],
  ["/category/transcription-dentretien", "/services"],
  ["/category/", "/blog"],
  ["/tag/", "/blog"],
  ["/course/", "/services"],
  ["/module-unassigned/", "/services"],
  ["/wp-content/", "/"],
  ["/wp-json/", "/"],
  ["/wp-admin/", "/"],
  ["/feed", "/"],
  ["/page/", "/blog"],
];

export function getRedirectUrl(path: string): string | null {
  let normalizedPath = path;
  if (!normalizedPath.endsWith("/")) {
    normalizedPath += "/";
  }

  if (exactRedirects[normalizedPath]) {
    return exactRedirects[normalizedPath];
  }

  for (const [prefix, target] of prefixRedirects) {
    if (normalizedPath.startsWith(prefix)) {
      return target;
    }
  }

  if (normalizedPath.startsWith("/?p=")) {
    return "/";
  }

  if (
    normalizedPath.includes("memoire") ||
    normalizedPath.includes("these") ||
    normalizedPath.includes("redaction")
  ) {
    return "/services";
  }

  if (
    normalizedPath.includes("rapport-de-stage") ||
    normalizedPath.includes("stage")
  ) {
    return "/rapport-de-stage";
  }

  if (normalizedPath.includes("vae") || normalizedPath.includes("livret")) {
    return "/vae";
  }

  if (normalizedPath.includes("tfe") || normalizedPath.includes("infirmier")) {
    return "/tfe-infirmier";
  }

  if (normalizedPath.includes("soutenance")) {
    return "/powerpoint-soutenance";
  }

  if (normalizedPath.includes("dissertation")) {
    return "/services";
  }

  return null;
}
