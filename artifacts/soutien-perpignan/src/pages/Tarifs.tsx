import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { PrimaryCallButton, CtaBand } from "@/components/CallCTA";
import FaqAccordion from "@/components/FaqAccordion";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import { BRAND, PHONE_DISPLAY, PRICE_HOURLY, TRAVEL_SURCHARGE } from "@/lib/constants";
import { Check, X, AlertCircle } from "lucide-react";

const faq = [
  {
    q: "Y a-t-il des frais d'inscription ou de dossier ?",
    a: "Aucun. Vous payez uniquement les cours suivis, à la séance ou groupés. Pas d'abonnement, pas d'engagement de durée, pas de pénalité en cas d'arrêt.",
  },
  {
    q: "Comment se passe le règlement ?",
    a: "Chèque, espèces ou virement, à la séance ou par lot mensuel selon votre préférence. Une facture est émise sur demande.",
  },
  {
    q: "Puis-je bénéficier du crédit d'impôt de 50 % ?",
    a: "Le crédit d'impôt s'applique aux services à la personne agréés. Si l'agrément SAP est en place pour Excellence Catalane (à confirmer lors du premier contact), une attestation fiscale annuelle vous sera remise, vous donnant droit à un crédit d'impôt de 50 % du montant payé. Sinon, le tarif net reste l'un des plus accessibles du département.",
  },
  {
    q: "Quel est le supplément de déplacement et pour qui s'applique-t-il ?",
    a: `5 € par séance pour les communes éloignées de Perpignan centre (au-delà d'environ 15 km), par exemple Argelès-sur-Mer, Thuir, Elne, Saint-Cyprien. Aucun supplément pour Perpignan, Cabestany, Saint-Estève, Canet-en-Roussillon, Rivesaltes, Pia, Toulouges, Bompas, Saleilles, Le Soler.`,
  },
  {
    q: "Y a-t-il une différence de tarif entre maths et compta, ou collège et prépa ?",
    a: `Non. Le tarif est unique : ${PRICE_HOURLY} € de l'heure, quel que soit le niveau (du collège à la prépa HEC) ou la matière (mathématiques, comptabilité, contrôle de gestion, finance). Simple et lisible.`,
  },
  {
    q: "La première séance est-elle vraiment gratuite ?",
    a: "Oui, je propose une première rencontre de 30 minutes sans frais ni engagement, soit en visio soit à votre domicile (selon la distance). L'objectif : faire connaissance, comprendre les besoins, fixer un plan de travail. Si on décide ensemble que ce n'est pas la bonne option, vous repartez sans avoir rien dépensé.",
  },
  {
    q: "Peut-on faire des cours en visio ?",
    a: "Oui, en complément ou en remplacement des cours à domicile. Particulièrement adapté aux étudiants du supérieur, aux adultes en reconversion, ou pour des séances de révision intensive entre deux examens.",
  },
];

export default function TarifsPage() {
  useSeo({
    title: `Tarifs — Cours particuliers à Perpignan dès 30 €/h | ${BRAND}`,
    description: `Tarif unique 30 €/h pour tous niveaux (collège, lycée, prépa, BTS, DCG). Pas de frais, sans engagement. Première séance offerte. ${PHONE_DISPLAY}.`,
    path: "/tarifs",
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Tarifs", path: "/tarifs" },
      ]),
      faqLd(faq),
    ],
  });

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Tarifs", path: "/tarifs" }]} />
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Tarifs
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
          30 € de l'heure. Toutes matières, tous niveaux.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          Un seul tarif, une lecture immédiate. Pas de pack obligatoire, pas d'inscription,
          pas de frais cachés. Vous payez ce que vous consommez, à la séance ou par lot.
        </p>
      </section>

      {/* Tarif card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border-2 border-primary rounded-2xl p-8 lg:p-10 relative">
            <div className="absolute -top-3 left-8 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
              Tarif standard
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-serif text-6xl font-semibold text-foreground">{PRICE_HOURLY} €</span>
              <span className="text-muted-foreground">/ heure</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Tous niveaux, toutes matières — Perpignan et communes proches
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Cours à domicile ou en visio",
                "Du collège à la prépa HEC, à l'ESC, au DCG",
                "Pas de frais d'inscription",
                "Sans engagement de durée",
                "Première rencontre 30 min offerte",
                "Règlement chèque, espèces ou virement",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <PrimaryCallButton className="w-full" />
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 lg:p-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Communes éloignées
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-serif text-6xl font-semibold text-foreground">+{TRAVEL_SURCHARGE} €</span>
              <span className="text-muted-foreground">/ séance</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Pour Argelès, Thuir, Elne, Saint-Cyprien et au-delà de ~15 km de Perpignan
            </p>
            <div className="bg-muted/60 rounded-lg p-4 mb-4">
              <div className="text-sm font-semibold text-foreground mb-2">
                Pas de supplément pour :
              </div>
              <div className="text-sm text-muted-foreground">
                Perpignan, Cabestany, Saint-Estève, Canet-en-Roussillon, Rivesaltes,
                Pia, Toulouges, Bompas, Saleilles, Le Soler.
              </div>
            </div>
            <div className="bg-secondary/15 border border-secondary/30 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-slate-800">
                <strong>Aucun supplément en visio.</strong> Idéal si vous habitez dans le département
                mais loin de Perpignan, ou si vous préférez la souplesse du distanciel.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusions / exclusions */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ce qui est inclus"
            title="Ce que vous payez (et ce que vous ne payez pas)"
          />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" /> Inclus
              </h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Cours d'une heure (ou plus, selon les besoins)</li>
                <li>• Préparation des séances (sujets, exercices, fiches)</li>
                <li>• Échanges courts entre les séances par SMS / WhatsApp</li>
                <li>• Bilan régulier avec les parents (collège / lycée)</li>
                <li>• Annales et exercices personnalisés transmis par mail</li>
                <li>• Conseils d'orientation et de méthodologie</li>
              </ul>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <X className="w-5 h-5 text-muted-foreground" /> Non facturé
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Inscription, dossier, "premium"</li>
                <li>• Engagement de durée ou de volume</li>
                <li>• Frais d'annulation (si prévenu 24h à l'avance)</li>
                <li>• Premier rendez-vous de 30 min</li>
                <li>• Documents et fiches transmis</li>
                <li>• Échanges téléphoniques courts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading eyebrow="Questions fréquentes" title="Tarifs et règlement" />
        <FaqAccordion items={faq} />
      </section>

      <CtaBand />
    </Layout>
  );
}
