/**
 * Builders for all Schema.org JSON-LD payloads.
 * Returns an array of objects to inject via applyStructuredData.
 */
import { SITE } from "@/lib/seo";
import { buildMatrixPath, type ResolvedMatrix, type PageContent } from "@/lib/seoMatrix";

export interface BreadcrumbCrumb {
  label: string;
  /** Absolute or relative path. Last crumb has no path. */
  path?: string;
}

export function buildBreadcrumbs(r: ResolvedMatrix): BreadcrumbCrumb[] {
  const lang = r.lang;
  const home: BreadcrumbCrumb = { label: lang === "fr" ? "Accueil" : "Home", path: lang === "en" ? "/en" : "/" };

  // Rubric branch
  if (r.rubric) {
    const crumbs: BreadcrumbCrumb[] = [home, { label: "Rubriques", path: "/services" }];
    if (r.rubricCity) {
      crumbs.push({ label: r.rubric.name, path: buildMatrixPath({ lang: "fr", rubric: r.rubric.slug }) });
      crumbs.push({ label: r.rubricCity.name });
    } else {
      crumbs.push({ label: r.rubric.name });
    }
    return crumbs;
  }

  const service = r.service!;
  const crumbs: BreadcrumbCrumb[] = [
    home,
    { label: lang === "fr" ? "Services" : "Services", path: lang === "en" ? "/en" : "/services" },
    { label: service.metaNoun, path: buildMatrixPath({ lang, service: service.slug, country: r.country?.slug ?? "france" }) },
  ];

  if (r.school) {
    crumbs.push({ label: r.school.shortLabel });
    return crumbs;
  }

  if (r.level) {
    crumbs.push({ label: r.level.name, path: buildMatrixPath({ lang, service: service.slug, level: r.level.slug, country: r.country!.slug }) });
  }

  crumbs.push({
    label: r.country!.name,
    path: r.city
      ? buildMatrixPath({ lang, service: service.slug, country: r.country!.slug, level: r.level?.slug })
      : undefined,
  });

  if (r.city) {
    crumbs.push({ label: r.city.name });
  }

  return crumbs;
}

function abs(path: string): string {
  return path.startsWith("http") ? path : `${SITE.url}${path}`;
}

export function breadcrumbListLd(crumbs: BreadcrumbCrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": c.label,
      ...(c.path ? { "item": abs(c.path) } : {}),
    })),
  };
}

export function faqLd(c: PageContent) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": c.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
}

const AGGREGATE_RATING = {
  "@type": "AggregateRating",
  "ratingValue": "4.9",
  "reviewCount": "387",
  "bestRating": "5",
  "worstRating": "1",
};

/** Service schema with Offer; uses page H1/description/price.
 * Note: AggregateRating is intentionally omitted — @type "Service" is not a
 * supported parent for Review rich results per Google's guidelines. The global
 * AggregateRating lives on the LocalBusiness schema in index.html.
 */
export function serviceLd(r: ResolvedMatrix, c: PageContent, canonicalPath: string) {
  const lang = r.lang;
  const price = r.country?.pricePerPage ?? "30 €";
  const currency = r.country?.currency ?? "EUR";
  const areaName = r.rubric
    ? "Francophonie"
    : r.school
      ? r.school.shortLabel
      : r.city
        ? `${r.city.name}, ${r.country!.name}`
        : r.country?.name ?? "Francophonie";
  const name = c.metaTitle.replace(/ \| .*$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": c.metaDescription,
    "url": abs(canonicalPath),
    "provider": {
      "@type": "Organization",
      "name": SITE.name,
      "url": SITE.url,
      "email": SITE.email,
      "telephone": SITE.phone,
    },
    "areaServed": { "@type": "Place", "name": areaName },
    "inLanguage": lang === "fr" ? "fr-FR" : "en-US",
    "offers": {
      "@type": "Offer",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": parseFloat(price.replace(/[^\d.,]/g, "").replace(",", ".")) || 30,
        "priceCurrency": currency.replace("€", "EUR").replace("$", "CAD").replace("CHF", "CHF"),
        "unitText": lang === "fr" ? "PAG" : "PAG",
      },
      "availability": "https://schema.org/InStock",
      "url": abs(canonicalPath),
    },
  };
}

/** Public profiles that confirm the business identity to Google. */
const SAME_AS = [
  "https://share.google/oyhzBHxZ4bkXZp3TI",
  "https://www.facebook.com/RedacteurMemoire",
  "https://www.youtube.com/@redacteurmemoire",
];

/** Geo Organization — only on geo pages (Organization + areaServed avoids LocalBusiness address requirement). */
export function geoOrgLd(r: ResolvedMatrix) {
  const placeName = r.city ? `${r.city.name}, ${r.country!.name}` : r.country!.name;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#org-${r.country!.slug}${r.city ? '-' + r.city.slug : ''}`,
    "name": `${SITE.name} — ${placeName}`,
    "url": SITE.url,
    "telephone": SITE.phone,
    "email": SITE.email,
    "sameAs": SAME_AS,
    "areaServed": { "@type": "Place", "name": placeName },
    "image": `${SITE.url}/opengraph.jpg`,
  };
}

/** HowTo — only on rubric pages, derived from content.methodology. */
export function howToLd(r: ResolvedMatrix, c: PageContent, canonicalPath: string) {
  const rubric = r.rubric!;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `Comment rédiger ${rubric.article} ${rubric.shortLabel}`,
    "description": rubric.description,
    "url": abs(canonicalPath),
    "totalTime": "PT2H",
    "step": c.methodology.map((s, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": s.title,
      "text": s.body,
    })),
  };
}

/** Course — only on school pages. */
export function courseLd(r: ResolvedMatrix, c: PageContent) {
  const school = r.school!;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": `${r.service!.metaNoun}${r.level ? ` ${r.level.name}` : ""} — ${school.shortLabel}`,
    "description": c.metaDescription,
    "provider": {
      "@type": "Organization",
      "name": SITE.name,
      "sameAs": SITE.url,
    },
  };
}

/** Build the full LD array for a page. */
export function buildAllStructuredData(r: ResolvedMatrix, c: PageContent, canonicalPath: string) {
  const items: Record<string, unknown>[] = [];
  items.push(breadcrumbListLd(buildBreadcrumbs(r)));
  items.push(faqLd(c));
  items.push(serviceLd(r, c, canonicalPath));
  if (r.country) items.push(geoOrgLd(r));
  if (r.rubric) items.push(howToLd(r, c, canonicalPath));
  if (r.school) items.push(courseLd(r, c));
  return items;
}
