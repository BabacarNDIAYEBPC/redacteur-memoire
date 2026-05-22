import { SITE_URL, BRAND, PHONE_DISPLAY, CITY, POSTAL_CODE, COUNTRY, GEO, OPENING_HOURS_SCHEMA, PHONE_TEL, COMMUNES, EMAIL } from "./constants";

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  "@id": `${SITE_URL}/#business`,
  name: BRAND,
  description:
    "Cours particuliers à Perpignan : mathématiques (collège, lycée, prépa) et comptabilité, contrôle de gestion, finance (BTS, BUT, DCG, ESC, adultes en reconversion). 10+ ans d'expérience.",
  url: SITE_URL,
  telephone: PHONE_TEL,
  email: EMAIL,
  priceRange: "€€",
  image: `${SITE_URL}/og-default.png`,
  logo: `${SITE_URL}/favicon.svg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: CITY,
    postalCode: POSTAL_CODE,
    addressRegion: "Occitanie",
    addressCountry: COUNTRY,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO.lat,
    longitude: GEO.lng,
  },
  areaServed: COMMUNES.map((c) => ({ "@type": "City", name: c })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  sameAs: [],
  serviceType: [
    "Cours particuliers de mathématiques",
    "Cours de comptabilité",
    "Cours de contrôle de gestion",
    "Cours de finance d'entreprise",
    "Soutien scolaire",
  ],
  knowsAbout: [
    "Mathématiques collège",
    "Mathématiques lycée",
    "Spécialité Maths",
    "Prépa HEC",
    "BTS Comptabilité Gestion",
    "DCG",
    "BUT GEA",
    "Analyse financière",
    "Contrôle de gestion",
  ],
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Excellence Catalane",
  jobTitle: "Professeur particulier de mathématiques, comptabilité, contrôle de gestion et finance",
  worksFor: { "@id": `${SITE_URL}/#business` },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Lycée Emmanuel d'Alzon — Nîmes (Prépa HEC voie scientifique)" },
    { "@type": "EducationalOrganization", name: "ESC Clermont-Ferrand (Major finance / contrôle de gestion)" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: CITY,
    postalCode: POSTAL_CODE,
    addressCountry: COUNTRY,
  },
  telephone: PHONE_TEL,
  description:
    "Diplômé d'une prépa HEC scientifique (Emmanuel d'Alzon, Nîmes) puis major de l'ESC Clermont-Ferrand en finance et contrôle de gestion. 10+ ans d'expérience en cours particuliers et formation continue, avec des centaines d'élèves accompagnés au bac, BTS, DCG, prépa et reconversion.",
};

export const defaultBreadcrumb = [{ name: "Accueil", path: "/" }];

export const homeSeo = {
  title: `Cours particuliers à Perpignan — Maths, Compta, Finance | ${BRAND}`,
  description: `Prof particulier à Perpignan (66) : maths collège-lycée-prépa, comptabilité, contrôle de gestion, finance. 30 €/h, 10+ ans d'expérience. ${PHONE_DISPLAY}.`,
  path: "/",
};
