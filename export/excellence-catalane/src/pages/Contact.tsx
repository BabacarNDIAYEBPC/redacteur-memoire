import { useState, FormEvent } from "react";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import {
  BRAND, PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF, WHATSAPP_HREF,
  CITY, POSTAL_CODE, REGION, COMMUNES, HOURS_DISPLAY, MATIERES, NIVEAUX,
} from "@/lib/constants";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
  useSeo({
    title: `Contact — Cours particuliers à Perpignan | ${BRAND}`,
    description: `Contactez Excellence Catalane à Perpignan : ${PHONE_DISPLAY}, ${EMAIL}. Cours particuliers maths, compta, finance. Réponse rapide, sans engagement.`,
    path: "/contact",
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  });

  const [form, setForm] = useState({
    name: "", phone: "", email: "", matiere: "", niveau: "", message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      `Bonjour,`,
      ``,
      `Demande de cours particuliers via excellence-catalane.fr.`,
      ``,
      `Nom : ${form.name}`,
      `Téléphone : ${form.phone}`,
      `Email : ${form.email}`,
      `Matière souhaitée : ${form.matiere}`,
      `Niveau : ${form.niveau}`,
      ``,
      `Message :`,
      form.message,
      ``,
      `--`,
      `Envoyé depuis le formulaire de contact du site.`,
    ].join("\n");
    const subject = `Demande de cours — ${form.matiere || "à préciser"} (${form.niveau || "niveau"})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Contact", path: "/contact" }]} />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Contact</div>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-4">
          Parlons de votre projet
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Le plus rapide reste l'appel téléphonique — souvent on cale un premier rendez-vous
          en deux minutes. Sinon, le formulaire ci-dessous ou un email font très bien l'affaire.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* COORDONNÉES */}
          <div className="lg:col-span-2 space-y-4">
            <a href={PHONE_HREF} className="block bg-primary text-primary-foreground rounded-xl p-6 hover:bg-primary/90 transition-colors group">
              <Phone className="w-8 h-8 mb-3 opacity-90" />
              <div className="text-sm uppercase tracking-widest opacity-80">Téléphone</div>
              <div className="font-serif text-3xl font-semibold mt-1">{PHONE_DISPLAY}</div>
              <div className="text-sm opacity-80 mt-2">Le plus rapide — appelez directement</div>
            </a>

            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="block bg-[#25D366] text-white rounded-xl p-6 hover:opacity-90 transition-opacity">
              <MessageCircle className="w-8 h-8 mb-3 opacity-90" />
              <div className="text-sm uppercase tracking-widest opacity-80">WhatsApp</div>
              <div className="font-serif text-2xl font-semibold mt-1">{PHONE_DISPLAY}</div>
              <div className="text-sm opacity-80 mt-2">Écrire un message rapide</div>
            </a>

            <a href={EMAIL_HREF} className="block bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors">
              <Mail className="w-7 h-7 mb-3 text-primary" />
              <div className="text-sm uppercase tracking-widest text-muted-foreground">Email</div>
              <div className="font-serif text-xl font-semibold mt-1 text-foreground break-all">{EMAIL}</div>
            </a>

            <div className="bg-card border border-border rounded-xl p-6">
              <MapPin className="w-7 h-7 mb-3 text-primary" />
              <div className="text-sm uppercase tracking-widest text-muted-foreground">Adresse</div>
              <div className="text-foreground mt-1">{CITY} {POSTAL_CODE}<br />{REGION}, {COUNTRY()}</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <Clock className="w-7 h-7 mb-3 text-primary" />
              <div className="text-sm uppercase tracking-widest text-muted-foreground">Horaires</div>
              <div className="text-foreground mt-1">{HOURS_DISPLAY}</div>
            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="lg:col-span-3 bg-card border border-border rounded-xl p-6 lg:p-10">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
              Demande de cours
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Remplissez ces quelques informations. Le bouton "Envoyer" ouvre votre
              messagerie avec un email pré-rempli. Vous pouvez aussi appeler directement
              au <a href={PHONE_HREF} className="text-primary font-medium underline">{PHONE_DISPLAY}</a>{" "}
              — réponse plus rapide.
            </p>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom et prénom" required>
                  <input type="text" required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Téléphone" required>
                  <input type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} />
                </Field>
              </div>
              <Field label="Email" required>
                <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} />
              </Field>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Matière souhaitée" required>
                  <select required value={form.matiere} onChange={(e) => update("matiere", e.target.value)} className={inputCls}>
                    <option value="">— Choisir —</option>
                    {MATIERES.map((m) => <option key={m.slug} value={m.label}>{m.label}</option>)}
                    <option value="Plusieurs matières">Plusieurs matières</option>
                  </select>
                </Field>
                <Field label="Niveau" required>
                  <select required value={form.niveau} onChange={(e) => update("niveau", e.target.value)} className={inputCls}>
                    <option value="">— Choisir —</option>
                    {NIVEAUX.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Votre message" required>
                <textarea required rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} className={inputCls} placeholder="Quelques mots sur les besoins, le rythme souhaité, les difficultés rencontrées…" />
              </Field>

              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90 transition-colors">
                <Send className="w-4 h-4" /> Envoyer la demande
              </button>

              {sent && (
                <div className="text-sm text-center text-muted-foreground bg-muted/60 rounded-md p-3">
                  Votre messagerie s'ouvre avec l'email pré-rempli. S'il ne se passe rien, écrivez directement à <a href={EMAIL_HREF} className="text-primary underline">{EMAIL}</a>.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Zone */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-4">
            Zone d'intervention dans les Pyrénées-Orientales
          </h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            Cours à domicile à Perpignan et dans toute l'agglomération. Pour les communes les
            plus éloignées de Perpignan centre, un léger supplément déplacement de 5 € s'applique
            — sinon, la visio reste toujours possible sans frais supplémentaires.
          </p>
          <div className="flex flex-wrap gap-2">
            {COMMUNES.map((c) => (
              <span key={c} className="px-3 py-1.5 bg-card border border-border rounded-full text-sm text-foreground">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function COUNTRY() { return "France"; }
const inputCls = "w-full px-4 py-2.5 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}
