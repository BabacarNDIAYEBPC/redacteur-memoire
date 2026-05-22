import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="text-sm text-muted-foreground">
      <ol className="flex items-center flex-wrap gap-1">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5" aria-hidden />}
              {last ? (
                <span className="text-foreground font-medium" aria-current="page">
                  {it.name}
                </span>
              ) : (
                <Link href={it.path} className="hover:text-primary inline-flex items-center gap-1">
                  {i === 0 && <Home className="w-3.5 h-3.5" />}
                  {it.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
