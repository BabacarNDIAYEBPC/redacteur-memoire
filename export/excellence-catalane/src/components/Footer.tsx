import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import {
  BRAND,
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL,
  EMAIL_HREF,
  HOURS_DISPLAY,
  CITY,
  POSTAL_CODE,
  REGION,
  MATIERES,
  COMMUNES,
} from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-block w-2 h-7 bg-primary rounded-sm" aria-hidden />
              <span className="inline-block w-2 h-7 bg-secondary rounded-sm -ml-1" aria-hidden />
              <span className="ml-2 font-serif text-lg font-semibold text-white">
                {BRAND}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Cours particuliers à Perpignan et dans les Pyrénées-Orientales.
              Mathématiques, comptabilité, contrôle de gestion, finance —
              du collège à l'enseignement supérieur.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-sans">
              Matières
            </h3>
            <ul className="space-y-2 text-sm">
              {MATIERES.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/matieres/${m.slug}`}
                    className="text-slate-300 hover:text-secondary transition-colors"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-sans">
              Liens utiles
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/a-propos" className="text-slate-300 hover:text-secondary transition-colors">À propos</Link></li>
              <li><Link href="/tarifs" className="text-slate-300 hover:text-secondary transition-colors">Tarifs</Link></li>
              <li><Link href="/blog" className="text-slate-300 hover:text-secondary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-slate-300 hover:text-secondary transition-colors">Contact</Link></li>
              <li><Link href="/mentions-legales" className="text-slate-300 hover:text-secondary transition-colors">Mentions légales</Link></li>
              <li><Link href="/politique-confidentialite" className="text-slate-300 hover:text-secondary transition-colors">Confidentialité</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-sans">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={PHONE_HREF} className="flex items-start gap-2 text-slate-300 hover:text-secondary transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={EMAIL_HREF} className="flex items-start gap-2 text-slate-300 hover:text-secondary transition-colors break-all">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>{EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>{CITY} {POSTAL_CODE}<br/>{REGION}</span>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>{HOURS_DISPLAY}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800">
          <div className="text-xs text-slate-400 mb-3">
            <span className="font-semibold text-slate-300">Zone d'intervention : </span>
            {COMMUNES.slice(0, 14).join(" · ")}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div>© {new Date().getFullYear()} {BRAND} — Tous droits réservés</div>
            <div>Site réalisé avec soin à Perpignan</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
