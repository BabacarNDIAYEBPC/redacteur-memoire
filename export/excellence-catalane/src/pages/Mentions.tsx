import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { BRAND, EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF, CITY, POSTAL_CODE } from "@/lib/constants";

export default function MentionsPage() {
  useSeo({
    title: `Mentions légales | ${BRAND}`,
    description: "Mentions légales du site Excellence Catalane — cours particuliers à Perpignan.",
    path: "/mentions-legales",
    jsonLd: breadcrumbsLd([
      { name: "Accueil", path: "/" },
      { name: "Mentions légales", path: "/mentions-legales" },
    ]),
  });

  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Mentions légales", path: "/mentions-legales" }]} />
      </section>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 prose prose-slate max-w-none">
        <h1 className="font-serif">Mentions légales</h1>

        <h2>Éditeur du site</h2>
        <p>
          <strong>{BRAND}</strong><br />
          Statut : auto-entrepreneur <em>(à confirmer / compléter)</em><br />
          SIRET : <em>à compléter</em><br />
          Adresse : {CITY} {POSTAL_CODE} — France<br />
          Téléphone : <a href={PHONE_HREF}>{PHONE_DISPLAY}</a><br />
          Email : <a href={EMAIL_HREF}>{EMAIL}</a>
        </p>

        <h2>Directeur de la publication</h2>
        <p>Le fondateur d'Excellence Catalane <em>(nom à compléter)</em>.</p>

        <h2>Hébergement du site</h2>
        <p>
          Le site est hébergé par Replit, Inc. — 767 Bryant St. Suite 203, San Francisco, CA 94107, États-Unis.<br />
          <a href="https://replit.com" target="_blank" rel="noopener noreferrer">replit.com</a>
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus présents sur ce site (textes, photographies, articles de
          blog, identité visuelle) est la propriété exclusive d'Excellence Catalane, sauf
          mention contraire. Toute reproduction, même partielle, est interdite sans
          autorisation écrite préalable.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Le traitement des données personnelles collectées via le formulaire de contact
          est détaillé dans la <a href="/politique-confidentialite">politique de confidentialité</a>.
        </p>

        <h2>Crédits photos</h2>
        <p>Photographies du portrait : usage privé sous licence personnelle. Visuels d'illustration : générés ou sous licence libre.</p>

        <h2>Cookies</h2>
        <p>
          Ce site n'utilise aucun cookie tiers à des fins de tracking publicitaire ni de
          mesure d'audience. Seuls les cookies techniques strictement nécessaires au
          fonctionnement du site peuvent être déposés.
        </p>

        <h2>Contact</h2>
        <p>
          Pour toute question relative aux mentions légales : <a href={EMAIL_HREF}>{EMAIL}</a> ou <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      </article>
    </Layout>
  );
}
