import { Phone, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { PHONE_HREF, PHONE_DISPLAY } from "@/lib/constants";

export function PrimaryCallButton({ label = "Appeler maintenant", className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={PHONE_HREF}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-md font-semibold shadow-sm hover:bg-primary/90 hover:shadow-md transition-all ${className}`}
    >
      <Phone className="w-5 h-5" />
      <span>{label} · {PHONE_DISPLAY}</span>
    </a>
  );
}

export function SecondaryButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-card border border-border text-foreground rounded-md font-semibold hover:bg-accent transition-colors ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </Link>
  );
}

export function CtaBand({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16 my-16 rounded-xl mx-4 sm:mx-6 lg:mx-auto lg:max-w-6xl px-6 sm:px-10">
      <div className="max-w-3xl">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
          {title ?? "Une question ? Un cours à organiser ?"}
        </h2>
        <p className="text-slate-300 mb-8 text-lg">
          {subtitle ?? "Appelez directement — première séance d'évaluation offerte (30 minutes) pour faire connaissance et cerner les besoins."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-md font-semibold shadow-sm hover:bg-primary/90 transition-all"
          >
            <Phone className="w-5 h-5" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 border border-white/20 text-white rounded-md font-semibold hover:bg-white/20 transition-colors"
          >
            Écrire un message
          </Link>
        </div>
      </div>
    </section>
  );
}
