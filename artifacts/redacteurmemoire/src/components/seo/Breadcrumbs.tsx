import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";
import type { BreadcrumbCrumb } from "@/lib/seoStructuredData";

export function Breadcrumbs({ crumbs }: { crumbs: BreadcrumbCrumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="bg-gray-50 border-b border-gray-100 pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm flex-wrap text-muted-foreground">
          {crumbs.map((c, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={`${i}-${c.label}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} className="opacity-40 flex-shrink-0" />}
                {c.path && !isLast ? (
                  <Link
                    href={c.path}
                    className="hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {i === 0 && <Home size={12} />}
                    {c.label}
                  </Link>
                ) : (
                  <span
                    className={isLast ? "text-primary font-semibold inline-flex items-center gap-1" : "inline-flex items-center gap-1"}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {i === 0 && <Home size={12} />}
                    {c.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
