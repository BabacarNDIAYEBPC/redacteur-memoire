import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";
import { Link } from "wouter";
import { Check, X, Star, ShieldCheck, Clock, MessageCircle, BookOpen } from "lucide-react";

const ROWS: Array<{ label: string; us: string | true; freelance: string | true | false; agence: string | true | false }> = [
  { label: "Rédacteur unique diplômé (Master/Doctorat)", us: true, freelance: true, agence: false },
  { label: "Auteur publié aux Éditions universitaires européennes", us: true, freelance: false, agence: false },
  { label: "Tarif transparent (30€/page, sans surprise)", us: "30€/page", freelance: "Très variable", agence: "40–80€/page" },
  { label: "Taux de plagiat garanti < 5%", us: true, freelance: false, agence: true },
  { label: "Rapport anti-plagiat fourni (Compilatio/Turnitin)", us: true, freelance: false, agence: true },
  { label: "Révisions illimitées 30 jours", us: true, freelance: false, agence: false },
  { label: "Contact direct WhatsApp avec le rédacteur", us: true, freelance: true, agence: false },
  { label: "Devis sous 24h", us: true, freelance: "Variable", agence: "48–72h" },
  { label: "Confidentialité totale (RGPD + NDA possible)", us: true, freelance: false, agence: true },
  { label: "4,8/5 sur 152 avis Google vérifiés", us: true, freelance: false, agence: false },
  { label: "Disponible en France, Belgique, Suisse, Canada, Afrique", us: true, freelance: "Variable", agence: false },
];

function Cell({ v }: { v: string | true | false }) {
  if (v === true) return <Check className="w-5 h-5 text-green-600 mx-auto" />;
  if (v === false) return <X className="w-5 h-5 text-red-400 mx-auto" />;
  return <span className="text-sm text-muted-foreground">{v}</span>;
}

export function Comparatif() {
  applySEO(
    "Pourquoi choisir Rédacteur Mémoire — Comparatif | Tarif 30€/page",
    "Rédacteur Mémoire vs freelances et grandes agences : tarif unique 30€/page, taux de plagiat < 5%, révisions illimitées, 4,8/5 sur Google. Le choix transparent.",
    "/pourquoi-nous-choisir"
  );

  return (
    <Layout>
      <section className="pt-32 pb-12 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-widest mb-4">
            <Star className="w-4 h-4" /> Pourquoi nous choisir
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Le bon choix, en toute transparence</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Le marché de la rédaction académique manque de clarté. Voici un comparatif honnête entre <strong>Rédacteur Mémoire</strong>, les freelances et les grandes agences.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 font-display font-bold text-primary border-b-2 border-gray-100">Critère</th>
                  <th className="p-4 font-display font-bold text-secondary border-b-2 border-secondary bg-secondary/5">Rédacteur Mémoire</th>
                  <th className="p-4 font-display font-bold text-muted-foreground border-b-2 border-gray-100">Freelance isolé</th>
                  <th className="p-4 font-display font-bold text-muted-foreground border-b-2 border-gray-100">Grande agence</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="p-4 text-sm text-gray-700">{r.label}</td>
                    <td className="p-4 text-center bg-secondary/5"><Cell v={r.us} /></td>
                    <td className="p-4 text-center"><Cell v={r.freelance} /></td>
                    <td className="p-4 text-center"><Cell v={r.agence} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary text-center mb-12">Ce que disent nos clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, label: "Plagiat < 5%", desc: "Rapport Compilatio fourni à chaque livraison" },
              { icon: Clock, label: "Délais respectés", desc: "Livraisons partielles régulières, jamais de surprise" },
              { icon: BookOpen, label: "Expertise réelle", desc: "Auteur publié, +4 ans d'expérience, 500+ travaux" },
            ].map(({ icon: Icon, label, desc }, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-gray-100">
                <Icon className="w-10 h-10 text-secondary mb-3" />
                <h3 className="font-display font-bold text-primary mb-2">{label}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Convaincu ? Demandez votre devis gratuit</h2>
          <p className="text-white/80 mb-8">Réponse sous 24h. Pas d'engagement. Tarif unique 30€/page.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="px-7 py-4 rounded-xl bg-secondary text-primary font-bold hover:bg-secondary/90 transition-colors">Demander un devis gratuit</Link>
            <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#25d366] text-white font-bold hover:bg-[#1ebe5b] transition-colors">
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
