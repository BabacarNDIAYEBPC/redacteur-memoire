import { Link } from "wouter";
import { ArrowRight, MapPin, BookOpen, GraduationCap, FileText } from "lucide-react";
import { type ResolvedMatrix, buildMatrixPath } from "@/lib/seoMatrix";
import { SERVICES_FR, COUNTRIES_FR, LEVELS_FR, SERVICE_LEVELS_FR } from "@/data/seoTaxonomy";
import { RUBRICS_FR, RUBRIC_CITIES_FR } from "@/data/seoRubrics";
import { SCHOOLS_FR, SCHOOL_CATEGORY_RULES } from "@/data/seoSchools";

interface LinkItem { label: string; path: string }

interface Cluster {
  title: string;
  icon: React.ReactNode;
  links: LinkItem[];
}

function take<T>(arr: T[], n: number): T[] {
  return arr.slice(0, n);
}

function buildClusters(r: ResolvedMatrix): Cluster[] {
  const clusters: Cluster[] = [];

  // ───── RUBRIC BRANCH ─────────────────────────────────────────────────────
  if (r.rubric) {
    const rubric = r.rubric;
    const otherCities = RUBRIC_CITIES_FR
      .filter((c) => c.slug !== r.rubricCity?.slug)
      .slice(0, 8);
    clusters.push({
      title: r.rubricCity ? `${rubric.name} dans d'autres villes` : `${rubric.name} par ville`,
      icon: <MapPin size={18} />,
      links: otherCities.map((c) => ({
        label: c.name,
        path: buildMatrixPath({ lang: "fr", rubric: rubric.slug, rubricCity: c.slug }),
      })),
    });
    const sameCat = RUBRICS_FR.filter((x) => x.category === rubric.category && x.slug !== rubric.slug);
    clusters.push({
      title: "Autres rubriques associées",
      icon: <BookOpen size={18} />,
      links: take(sameCat.concat(RUBRICS_FR.filter((x) => x.category !== rubric.category)), 8)
        .map((rr) => ({
          label: rr.name,
          path: buildMatrixPath({ lang: "fr", rubric: rr.slug, rubricCity: r.rubricCity?.slug }),
        })),
    });
    clusters.push({
      title: "Nos services associés",
      icon: <FileText size={18} />,
      links: take(SERVICES_FR, 6).map((s) => ({
        label: s.metaNoun,
        path: buildMatrixPath({
          lang: "fr",
          service: s.slug,
          country: r.rubricCity ? cityToCountrySlug(r.rubricCity.slug) ?? "france" : "france",
          city: r.rubricCity ? findCityInCountry(r.rubricCity.slug) : undefined,
        }),
      })),
    });
    return clusters;
  }

  // ───── SCHOOL BRANCH ─────────────────────────────────────────────────────
  if (r.school) {
    const school = r.school;
    const allowedServices = SCHOOL_CATEGORY_RULES[school.category]?.services ?? [];
    const otherServices = SERVICES_FR
      .filter((s) => allowedServices.includes(s.slug) && s.slug !== r.service!.slug);
    clusters.push({
      title: `Autres services pour ${school.shortLabel}`,
      icon: <GraduationCap size={18} />,
      links: take(otherServices, 6).map((s) => ({
        label: s.metaNoun,
        path: buildMatrixPath({ lang: "fr", service: s.slug, school: school.slug, level: r.level?.slug }),
      })),
    });
    const otherSchools = SCHOOLS_FR.filter((sc) => sc.category === school.category && sc.slug !== school.slug);
    clusters.push({
      title: "Autres écoles similaires",
      icon: <GraduationCap size={18} />,
      links: take(otherSchools, 6).map((sc) => ({
        label: sc.shortLabel,
        path: buildMatrixPath({ lang: "fr", service: r.service!.slug, school: sc.slug, level: r.level?.slug }),
      })),
    });
    clusters.push({
      title: "Méthodologies utiles",
      icon: <BookOpen size={18} />,
      links: take(RUBRICS_FR.filter((x) => x.category === "methode" || x.category === "section"), 8)
        .map((rr) => ({ label: rr.name, path: buildMatrixPath({ lang: "fr", rubric: rr.slug }) })),
    });
    return clusters;
  }

  // ───── COUNTRY / CITY BRANCH ─────────────────────────────────────────────
  const service = r.service!;
  const country = r.country!;

  // Other services in same location
  const otherServices = SERVICES_FR.filter((s) => s.slug !== service.slug);
  const locLabel = r.city ? r.city.name : country.name;
  clusters.push({
    title: `Autres services à ${locLabel}`,
    icon: <FileText size={18} />,
    links: take(otherServices, 6).map((s) => ({
      label: s.metaNoun,
      path: buildMatrixPath({ lang: r.lang, service: s.slug, country: country.slug, city: r.city?.slug, level: r.level?.slug }),
    })),
  });

  // Same service in other cities
  const otherCities = country.cities.filter((c) => c.slug !== r.city?.slug);
  if (otherCities.length > 0) {
    clusters.push({
      title: `${service.metaNoun} dans d'autres villes ${country.prep}`,
      icon: <MapPin size={18} />,
      links: take(otherCities, 8).map((c) => ({
        label: c.name,
        path: buildMatrixPath({ lang: r.lang, service: service.slug, country: country.slug, city: c.slug, level: r.level?.slug }),
      })),
    });
  } else {
    // At country level: show service in other countries
    const otherCountries = COUNTRIES_FR.filter((cc) => cc.slug !== country.slug);
    clusters.push({
      title: `${service.metaNoun} dans d'autres pays`,
      icon: <MapPin size={18} />,
      links: take(otherCountries, 8).map((cc) => ({
        label: cc.name,
        path: buildMatrixPath({ lang: r.lang, service: service.slug, country: cc.slug }),
      })),
    });
  }

  // Available levels for this service
  const levelSlugs = SERVICE_LEVELS_FR[service.slug];
  if (levelSlugs && levelSlugs.length > 0) {
    const levels = LEVELS_FR.filter((l) => levelSlugs.includes(l.slug) && l.slug !== r.level?.slug);
    if (levels.length > 0) {
      clusters.push({
        title: `Par niveau d'études`,
        icon: <GraduationCap size={18} />,
        links: levels.map((l) => ({
          label: `${service.metaNoun} ${l.name}`,
          path: buildMatrixPath({ lang: r.lang, service: service.slug, level: l.slug, country: country.slug, city: r.city?.slug }),
        })),
      });
    }
  }

  // Partner schools for this service (fixes orphan school pages)
  const schools = SCHOOLS_FR.filter((s) => {
    const allowed = SCHOOL_CATEGORY_RULES[s.category]?.services ?? [];
    return allowed.includes(service.slug);
  });
  if (schools.length > 0) {
    clusters.push({
      title: `Écoles partenaires`,
      icon: <GraduationCap size={18} />,
      links: take(schools, 8).map((s) => ({
        label: s.shortLabel,
        path: buildMatrixPath({ lang: r.lang, service: service.slug, school: s.slug, level: r.level?.slug }),
      })),
    });
  }

  // Methodology rubrics (FR only)
  if (r.lang === "fr") {
    clusters.push({
      title: "Rubriques méthodologiques",
      icon: <BookOpen size={18} />,
      links: take(RUBRICS_FR.filter((x) => x.category === "methode"), 8).map((rr) => ({
        label: rr.name,
        path: buildMatrixPath({ lang: "fr", rubric: rr.slug, rubricCity: r.city?.slug }),
      })),
    });
  }

  return clusters;
}

function cityToCountrySlug(citySlug: string): string | undefined {
  const c = RUBRIC_CITIES_FR.find((x) => x.slug === citySlug);
  return c?.countrySlug;
}

function findCityInCountry(citySlug: string): string | undefined {
  // Map RubricCity slug back to taxonomy city slug if it exists in COUNTRIES_FR
  const c = RUBRIC_CITIES_FR.find((x) => x.slug === citySlug);
  if (!c) return undefined;
  const country = COUNTRIES_FR.find((x) => x.slug === c.countrySlug);
  return country?.cities.find((x) => x.slug === citySlug)?.slug;
}

export function RelatedLinks({ resolved }: { resolved: ResolvedMatrix }) {
  const clusters = buildClusters(resolved);
  if (clusters.length === 0) return null;
  return (
    <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3 text-center">
          {resolved.lang === "en" ? "Explore further" : "Continuez votre exploration"}
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-sm">
          {resolved.lang === "en"
            ? "Discover related services and locations."
            : "Découvrez nos pages associées : services, villes et méthodologies."}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clusters.map((cl, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-base font-bold text-primary mb-4 flex items-center gap-2">
                <span className="text-secondary">{cl.icon}</span>
                {cl.title}
              </h3>
              <ul className="space-y-2.5">
                {cl.links.map((l) => (
                  <li key={l.path}>
                    <Link
                      href={l.path}
                      className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ArrowRight size={12} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      <span>{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
