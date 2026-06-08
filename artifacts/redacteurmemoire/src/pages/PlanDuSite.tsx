import { useMemo } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";
import {
  SERVICES_FR,
  SERVICES_EN,
  COUNTRIES_FR,
  COUNTRIES_EN,
  LEVELS_FR,
  SERVICE_LEVELS_FR,
} from "@/data/seoTaxonomy";
import {
  SCHOOLS_FR,
  SCHOOL_CATEGORY_RULES,
  enumerateSchoolCombos,
  type SchoolCategory,
} from "@/data/seoSchools";
import { RUBRICS_FR, enumerateRubricCombos } from "@/data/seoRubrics";
import { BLOG_TOPICS } from "@/data/blogTopics";

const CATEGORY_LABELS: Record<SchoolCategory, string> = {
  commerce: "Écoles de commerce",
  ifsi: "IFSI",
  iep: "IEP / Sciences Po",
  paramedicale: "Écoles paramédicales",
  iut: "IUT / BUT",
  specialisee: "Écoles spécialisées",
};

interface LinkEntry {
  href: string;
  label: string;
}

function Section({
  title,
  count,
  defaultOpen = false,
  children,
}: {
  title: string;
  count: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-gray-100 py-4">
      <summary className="flex items-center justify-between cursor-pointer list-none">
        <h2 className="text-lg md:text-xl font-display font-bold text-primary group-hover:text-secondary transition-colors">
          {title}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            ({count.toLocaleString("fr-FR")})
          </span>
        </h2>
        <span className="text-secondary text-xl transform group-open:rotate-45 transition-transform">
          +
        </span>
      </summary>
      <div className="mt-4 pl-1">{children}</div>
    </details>
  );
}

function LinkGrid({ links, columns = 4 }: { links: LinkEntry[]; columns?: number }) {
  const cols: Record<number, string> = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
  };
  return (
    <ul className={`grid ${cols[columns]} gap-x-4 gap-y-1.5 text-xs`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className="text-muted-foreground hover:text-primary hover:underline transition-colors"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PlanDuSite() {
  applySEO(
    "Plan du site complet — Rédacteur Mémoire",
    "Plan complet du site Rédacteur Mémoire : accès direct aux 5 979 pages d'accompagnement académique par service, ville, niveau, école et méthodologie.",
    "/plan-du-site",
  );

  // ─── Construction exhaustive des listes (mêmes URLs que le sitemap.xml) ───

  const staticLinks: LinkEntry[] = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Nos services" },
    { href: "/tarifs", label: "Tarifs" },
    { href: "/a-propos", label: "À propos" },
    { href: "/temoignages", label: "Témoignages" },
    { href: "/pourquoi-nous-choisir", label: "Pourquoi nous choisir" },
    { href: "/glossaire", label: "Glossaire académique" },
    { href: "/blog", label: "Blog" },
    { href: "/videos", label: "Vidéos" },
    { href: "/contact", label: "Contact" },
    { href: "/statistiques-redaction-memoire", label: "Statistiques 2026" },
  ];

  const guideLinks: LinkEntry[] = [
    { href: "/guide-memoire-master", label: "Guide mémoire de Master" },
    { href: "/guide-tfe-infirmier", label: "Guide TFE infirmier" },
    { href: "/guide-vae", label: "Guide VAE" },
    { href: "/guide-soutenance", label: "Guide soutenance" },
    { href: "/guide-these-doctorat", label: "Guide thèse doctorat" },
  ];

  // Phase 1 FR — Service × Pays × Ville (1 665 URLs attendues)
  const phase1Fr: LinkEntry[] = useMemo(() => {
    const out: LinkEntry[] = [];
    for (const s of SERVICES_FR) {
      for (const c of COUNTRIES_FR) {
        out.push({
          href: `/services/${s.slug}/${c.slug}`,
          label: `${s.metaNoun} — ${c.name}`,
        });
        for (const city of c.cities) {
          out.push({
            href: `/services/${s.slug}/${c.slug}/${city.slug}`,
            label: `${s.metaNoun} — ${city.name}`,
          });
        }
      }
    }
    return out;
  }, []);

  // Phase 1 EN — (679 URLs attendues)
  const phase1En: LinkEntry[] = useMemo(() => {
    const out: LinkEntry[] = [];
    for (const s of SERVICES_EN) {
      for (const c of COUNTRIES_EN) {
        out.push({
          href: `/en/services/${s.slug}/${c.slug}`,
          label: `${s.metaNoun} — ${c.name}`,
        });
        for (const city of c.cities) {
          out.push({
            href: `/en/services/${s.slug}/${c.slug}/${city.slug}`,
            label: `${s.metaNoun} — ${city.name}`,
          });
        }
      }
    }
    return out;
  }, []);

  // Phase 2 — Service × Niveau × Géo (1 332 URLs attendues)
  const phase2: LinkEntry[] = useMemo(() => {
    const out: LinkEntry[] = [];
    for (const s of SERVICES_FR) {
      const lvls = SERVICE_LEVELS_FR[s.slug];
      if (!lvls) continue;
      for (const level of lvls) {
        const lvlDef = LEVELS_FR.find((l) => l.slug === level);
        const lvlName = lvlDef?.name ?? level;
        for (const c of COUNTRIES_FR) {
          out.push({
            href: `/services/${s.slug}/niveau/${level}/${c.slug}`,
            label: `${s.metaNoun} ${lvlName} — ${c.name}`,
          });
          for (const city of c.cities) {
            out.push({
              href: `/services/${s.slug}/niveau/${level}/${c.slug}/${city.slug}`,
              label: `${s.metaNoun} ${lvlName} — ${city.name}`,
            });
          }
        }
      }
    }
    return out;
  }, []);

  // Phase 3 — Écoles (455 URLs attendues)
  const phase3: LinkEntry[] = useMemo(() => {
    return enumerateSchoolCombos().map((co) => {
      const service = SERVICES_FR.find((s) => s.slug === co.service);
      const serviceNoun = service?.metaNoun ?? co.service;
      const lvlName = co.level
        ? LEVELS_FR.find((l) => l.slug === co.level)?.name ?? co.level
        : null;
      const schoolName = co.school.shortLabel ?? co.school.name;
      return {
        href: co.level
          ? `/services/${co.service}/niveau/${co.level}/ecole/${co.school.slug}`
          : `/services/${co.service}/ecole/${co.school.slug}`,
        label: lvlName
          ? `${serviceNoun} ${lvlName} — ${schoolName}`
          : `${serviceNoun} — ${schoolName}`,
      };
    });
  }, []);

  // Phase 3 par catégorie pour affichage segmenté
  const phase3ByCategory = useMemo(() => {
    const combos = enumerateSchoolCombos();
    const groups: Record<SchoolCategory, LinkEntry[]> = {
      commerce: [], ifsi: [], iep: [], paramedicale: [], iut: [], specialisee: [],
    };
    for (const co of combos) {
      const service = SERVICES_FR.find((s) => s.slug === co.service);
      const serviceNoun = service?.metaNoun ?? co.service;
      const lvlName = co.level
        ? LEVELS_FR.find((l) => l.slug === co.level)?.name ?? co.level
        : null;
      const schoolName = co.school.shortLabel ?? co.school.name;
      groups[co.school.category].push({
        href: co.level
          ? `/services/${co.service}/niveau/${co.level}/ecole/${co.school.slug}`
          : `/services/${co.service}/ecole/${co.school.slug}`,
        label: lvlName
          ? `${serviceNoun} ${lvlName} — ${schoolName}`
          : `${serviceNoun} — ${schoolName}`,
      });
    }
    return groups;
  }, []);

  // Phase 4 — Rubriques (1 734 URLs attendues)
  const phase4: LinkEntry[] = useMemo(() => {
    return enumerateRubricCombos().map((co) => ({
      href: co.city
        ? `/rubrique/${co.rubric.slug}/${co.city.slug}`
        : `/rubrique/${co.rubric.slug}`,
      label: co.city
        ? `${co.rubric.name} — ${co.city.name}`
        : co.rubric.name,
    }));
  }, []);

  // Phase 5 — Blog (54 URLs)
  const phase5Blog: LinkEntry[] = useMemo(() => {
    const manual = [
      { href: "/blog/comment-structurer-memoire-master", label: "Comment structurer un mémoire de Master" },
      { href: "/blog/normes-apa-guide-complet", label: "Normes APA : guide complet" },
      { href: "/blog/comment-reussir-soutenance-these", label: "Comment réussir sa soutenance de thèse" },
      { href: "/blog/eviter-plagiat-memoire", label: "Éviter le plagiat dans un mémoire" },
      { href: "/comment-faire-un-memoire", label: "Comment faire un mémoire : guide complet" },
      { href: "/plan-de-memoire", label: "Plan de mémoire : structure et modèles" },
      { href: "/aide-redaction-memoire", label: "Aide à la rédaction de mémoire : services et tarifs" },
      { href: "/redaction-memoire-tarif", label: "Rédaction de mémoire : tarifs et grille de prix 2026" },
      { href: "/faire-rediger-son-memoire", label: "Faire rédiger son mémoire : guide complet" },
    ];
    const programmatic = BLOG_TOPICS.map((t) => ({
      href: `/blog/${t.slug}`,
      label: t.title,
    }));
    return [...manual, ...programmatic];
  }, []);

  const total =
    staticLinks.length +
    guideLinks.length +
    phase1Fr.length +
    phase1En.length +
    phase2.length +
    phase3.length +
    phase4.length +
    phase5Blog.length;

  return (
    <Layout>
      {/* Hero */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3">
            Navigation complète
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-primary leading-tight mb-4">
            Plan du site
          </h1>
          <p className="text-base text-muted-foreground max-w-3xl mx-auto">
            Accès direct à l'intégralité de nos{" "}
            <strong className="text-primary">{total.toLocaleString("fr-FR")} pages</strong> :
            services par ville, par niveau, par école et rubriques méthodologiques.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            Cliquez sur une section pour la déplier.
          </p>
        </div>
      </section>

      <main className="py-8 md:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <Section title="Pages principales" count={staticLinks.length} defaultOpen>
            <LinkGrid links={staticLinks} columns={4} />
          </Section>

          <Section title="Guides méthodologiques" count={guideLinks.length}>
            <LinkGrid links={guideLinks} columns={3} />
          </Section>

          <Section title="Services par pays et ville (FR)" count={phase1Fr.length}>
            <LinkGrid links={phase1Fr} columns={5} />
          </Section>

          <Section title="Services par pays et ville (EN)" count={phase1En.length}>
            <LinkGrid links={phase1En} columns={5} />
          </Section>

          <Section title="Services par niveau d'études et géographie" count={phase2.length}>
            <LinkGrid links={phase2} columns={5} />
          </Section>

          <Section title="Écoles et établissements" count={phase3.length}>
            <div className="space-y-6">
              {(Object.keys(CATEGORY_LABELS) as SchoolCategory[]).map((cat) => {
                const links = phase3ByCategory[cat];
                if (links.length === 0) return null;
                return (
                  <div key={cat}>
                    <h3 className="font-display font-bold text-primary text-sm mb-2">
                      {CATEGORY_LABELS[cat]}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        ({links.length})
                      </span>
                    </h3>
                    <LinkGrid links={links} columns={4} />
                  </div>
                );
              })}
            </div>
          </Section>

          <Section title="Rubriques méthodologiques" count={phase4.length}>
            <LinkGrid links={phase4} columns={4} />
          </Section>

          <Section title="Articles de blog" count={phase5Blog.length}>
            <LinkGrid links={phase5Blog} columns={3} />
          </Section>

          {/* Pages légales (toujours visibles, séparées du total) */}
          <div className="mt-12 pt-6 border-t border-gray-200">
            <h2 className="text-base font-display font-bold text-primary mb-3">Pages légales</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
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
          </div>
        </div>
      </main>
    </Layout>
  );
}
