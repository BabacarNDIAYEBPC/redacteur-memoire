import { useEffect } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";
import { SERVICES_FR, COUNTRIES_FR, LEVELS_FR, SERVICE_LEVELS_FR } from "@/data/seoTaxonomy";
import { SCHOOLS_FR, SCHOOL_CATEGORY_RULES, type SchoolCategory } from "@/data/seoSchools";
import { RUBRICS_FR, RUBRIC_CITIES_FR } from "@/data/seoRubrics";
import { MapPin, GraduationCap, BookOpen, FileText, Layers, Globe } from "lucide-react";

const CATEGORY_LABELS: Record<SchoolCategory, string> = {
  commerce: "Écoles de commerce",
  ifsi: "IFSI (Instituts de Formation en Soins Infirmiers)",
  iep: "IEP / Sciences Po",
  paramedicale: "Écoles paramédicales",
  iut: "IUT / BUT",
  specialisee: "Écoles spécialisées",
};

export function PlanDuSite() {
  useEffect(() => {
    applySEO({
      title: "Plan du site — Rédacteur Mémoire",
      description:
        "Plan complet du site Rédacteur Mémoire : tous nos services par ville, niveau, école et méthodologie. Accès direct à l'ensemble de nos pages d'accompagnement académique.",
      canonical: "https://www.redacteurmemoire.com/plan-du-site",
    });
  }, []);

  const totalCities = COUNTRIES_FR.reduce((acc, c) => acc + c.cities.length, 0);
  const schoolsByCategory = (Object.keys(CATEGORY_LABELS) as SchoolCategory[]).map(
    (cat) => ({
      category: cat,
      label: CATEGORY_LABELS[cat],
      schools: SCHOOLS_FR.filter((s) => s.category === cat),
      rules: SCHOOL_CATEGORY_RULES[cat],
    }),
  );

  return (
    <Layout>
      {/* Hero compact */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 to-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3">
            Navigation complète
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary leading-tight mb-4">
            Plan du site
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Accédez à l'intégralité de nos pages d'accompagnement académique : {SERVICES_FR.length} services
            ×{" "}
            {totalCities} villes × {SCHOOLS_FR.length} écoles × {RUBRICS_FR.length} rubriques méthodologiques.
          </p>
        </div>
      </section>

      <main className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* ══ Pages principales ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <FileText className="w-6 h-6 text-secondary" />
              Pages principales
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2 text-sm">
              {[
                { name: "Accueil", path: "/" },
                { name: "Nos services", path: "/services" },
                { name: "Tarifs", path: "/tarifs" },
                { name: "À propos", path: "/a-propos" },
                { name: "Témoignages", path: "/temoignages" },
                { name: "Pourquoi nous choisir", path: "/pourquoi-nous-choisir" },
                { name: "Glossaire académique", path: "/glossaire" },
                { name: "Blog", path: "/blog" },
                { name: "Vidéos", path: "/videos" },
                { name: "Contact", path: "/contact" },
                { name: "Statistiques 2026", path: "/statistiques-redaction-memoire" },
                { name: "Devis gratuit", path: "/contact" },
              ].map((p) => (
                <li key={p.path}>
                  <Link href={p.path} className="text-muted-foreground hover:text-primary hover:underline transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ══ Guides ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <BookOpen className="w-6 h-6 text-secondary" />
              Guides méthodologiques
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
              {[
                { name: "Guide mémoire de Master", path: "/guide-memoire-master" },
                { name: "Guide TFE infirmier", path: "/guide-tfe-infirmier" },
                { name: "Guide VAE", path: "/guide-vae" },
                { name: "Guide soutenance", path: "/guide-soutenance" },
                { name: "Guide thèse doctorat", path: "/guide-these-doctorat" },
              ].map((p) => (
                <li key={p.path}>
                  <Link href={p.path} className="text-muted-foreground hover:text-primary hover:underline transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ══ Services — pages catégories ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <Layers className="w-6 h-6 text-secondary" />
              Types de services ({SERVICES_FR.length})
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
              {SERVICES_FR.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/france`} className="text-muted-foreground hover:text-primary hover:underline transition-colors">
                    {s.metaNoun}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ══ Pays + Villes (énumération complète) ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <Globe className="w-6 h-6 text-secondary" />
              Pays et villes ({totalCities} villes)
            </h2>
            <div className="space-y-8">
              {COUNTRIES_FR.map((country) => (
                <div key={country.slug}>
                  <h3 className="font-display font-bold text-primary text-base mb-3 flex items-center gap-2">
                    <span>{country.flag}</span>
                    <Link href={`/services/memoire/${country.slug}`} className="hover:text-secondary hover:underline">
                      {country.name}
                    </Link>
                    <span className="text-xs font-normal text-muted-foreground">
                      ({country.cities.length} villes)
                    </span>
                  </h3>
                  <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-1.5 text-xs pl-7">
                    {country.cities.map((city) => (
                      <li key={city.slug}>
                        <Link
                          href={`/services/memoire/${country.slug}/${city.slug}`}
                          className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                        >
                          Mémoire {city.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ══ Niveaux × Services ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <GraduationCap className="w-6 h-6 text-secondary" />
              Par niveau d'études
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEVELS_FR.map((level) => (
                <div key={level.slug}>
                  <h3 className="font-display font-bold text-primary text-base mb-3">
                    Niveau {level.name}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      ({level.typicalVolume})
                    </span>
                  </h3>
                  <ul className="space-y-1.5 pl-4 text-sm">
                    {Object.entries(SERVICE_LEVELS_FR)
                      .filter(([, levels]) => levels.includes(level.slug))
                      .map(([serviceSlug]) => {
                        const service = SERVICES_FR.find((s) => s.slug === serviceSlug);
                        if (!service) return null;
                        return (
                          <li key={serviceSlug}>
                            <Link
                              href={`/services/${service.slug}/niveau/${level.slug}/france`}
                              className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                            >
                              {service.metaNoun} — {level.name}
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ══ Écoles (énumération complète) ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <GraduationCap className="w-6 h-6 text-secondary" />
              Écoles et établissements ({SCHOOLS_FR.length})
            </h2>
            <div className="space-y-8">
              {schoolsByCategory.map(({ category, label, schools, rules }) => {
                if (schools.length === 0) return null;
                // Pour construire un lien valide, on utilise le 1er service de la catégorie + un niveau si requis
                const firstService = rules.services[0] ?? "memoire";
                const firstLevel = rules.levels[rules.levels.length - 1] ?? null; // master si dispo
                const buildPath = (slug: string) => {
                  if (firstLevel) {
                    return `/services/${firstService}/niveau/${firstLevel}/ecole/${slug}`;
                  }
                  return `/services/${firstService}/ecole/${slug}`;
                };
                return (
                  <div key={category}>
                    <h3 className="font-display font-bold text-primary text-base mb-3">
                      {label}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        ({schools.length})
                      </span>
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 text-xs pl-4">
                      {schools.map((school) => (
                        <li key={school.slug}>
                          <Link
                            href={buildPath(school.slug)}
                            className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                          >
                            {school.shortLabel ?? school.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ══ Rubriques méthodologiques ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <BookOpen className="w-6 h-6 text-secondary" />
              Rubriques méthodologiques ({RUBRICS_FR.length})
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 text-sm">
              {RUBRICS_FR.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/rubrique/${r.slug}`}
                    className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                  >
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ══ Rubriques × Villes (combinaisons SEO) ══ */}
          {RUBRIC_CITIES_FR.length > 0 && (
            <section>
              <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
                <MapPin className="w-6 h-6 text-secondary" />
                Rubriques par ville ({RUBRIC_CITIES_FR.length} villes)
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Chaque rubrique méthodologique est aussi disponible pour chacune de ces villes.
              </p>
              <ul className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-1.5 text-xs">
                {RUBRIC_CITIES_FR.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/rubrique/${RUBRICS_FR[0]?.slug}/${city.slug}`}
                      className="text-muted-foreground hover:text-primary hover:underline transition-colors"
                    >
                      {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ══ Pages légales ══ */}
          <section>
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-primary mb-6">
              <FileText className="w-6 h-6 text-secondary" />
              Pages légales
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2 text-sm">
              <li>
                <Link href="/mentions-legales" className="text-muted-foreground hover:text-primary hover:underline">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/cgv" className="text-muted-foreground hover:text-primary hover:underline">
                  Conditions générales de vente
                </Link>
              </li>
              <li>
                <Link href="/politique-de-confidentialite" className="text-muted-foreground hover:text-primary hover:underline">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </section>

        </div>
      </main>
    </Layout>
  );
}
