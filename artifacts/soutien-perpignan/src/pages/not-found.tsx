import { Link } from "wouter";
import { useSeo } from "@/hooks/useSeo";
import { BRAND } from "@/lib/constants";

export default function NotFound() {
  useSeo({
    title: `Page introuvable | ${BRAND}`,
    description: "Cette page n'existe pas. Retrouvez tous les services d'Excellence Catalane à Perpignan.",
    path: "/404",
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <div className="font-serif text-7xl font-semibold text-primary mb-3">404</div>
        <h1 className="font-serif text-2xl font-semibold text-foreground mb-3">
          Page introuvable
        </h1>
        <p className="text-muted-foreground mb-8">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90 transition-colors"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
