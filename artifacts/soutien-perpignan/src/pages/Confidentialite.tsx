import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { BRAND, EMAIL, EMAIL_HREF } from "@/lib/constants";

export default function ConfidentialitePage() {
  useSeo({
    title: `Politique de confidentialité | ${BRAND}`,
    description: "Politique de confidentialité et RGPD du site Excellence Catalane — cours particuliers à Perpignan.",
    path: "/politique-confidentialite",
    jsonLd: breadcrumbsLd([
      { name: "Accueil", path: "/" },
      { name: "Politique de confidentialité", path: "/politique-confidentialite" },
    ]),
  });

  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Politique de confidentialité", path: "/politique-confidentialite" }]} />
      </section>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 prose prose-slate max-w-none">
        <h1 className="font-serif">Politique de confidentialité</h1>

        <p>
          Excellence Catalane attache la plus grande importance à la confidentialité des
          données personnelles que vous nous confiez. La présente politique décrit la
          manière dont ces données sont collectées, utilisées et conservées.
        </p>

        <h2>Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données est le fondateur d'Excellence Catalane,
          domicilié à Perpignan. Pour toute question : <a href={EMAIL_HREF}>{EMAIL}</a>.
        </p>

        <h2>Données collectées</h2>
        <p>
          Ce site collecte des données personnelles uniquement via le formulaire de contact :
          nom et prénom, numéro de téléphone, adresse email, matière souhaitée, niveau, message libre.
        </p>
        <p>
          Aucun cookie tiers de tracking, aucun outil de mesure d'audience ne sont déployés sur ce site.
        </p>

        <h2>Finalité du traitement</h2>
        <p>
          Les données collectées via le formulaire servent exclusivement à répondre à votre
          demande de renseignements ou de cours particuliers. Elles ne sont jamais cédées,
          vendues ou louées à des tiers.
        </p>

        <h2>Base légale</h2>
        <p>
          Le traitement repose sur votre consentement, recueilli lors de l'envoi volontaire
          du formulaire de contact, et sur l'exécution de mesures précontractuelles à votre demande.
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Les données issues du formulaire de contact sont conservées au maximum 3 ans
          à compter du dernier échange. Pour les élèves accompagnés en cours particulier,
          les données nécessaires à la facturation sont conservées 10 ans conformément aux
          obligations comptables.
        </p>

        <h2>Vos droits</h2>
        <p>Conformément au RGPD, vous disposez à tout moment des droits suivants :</p>
        <ul>
          <li>Droit d'accès à vos données</li>
          <li>Droit de rectification des données inexactes</li>
          <li>Droit à l'effacement (droit à l'oubli)</li>
          <li>Droit à la limitation du traitement</li>
          <li>Droit à la portabilité des données</li>
          <li>Droit d'opposition au traitement</li>
        </ul>
        <p>
          Pour exercer l'un de ces droits, contactez : <a href={EMAIL_HREF}>{EMAIL}</a>.
          Une réponse vous sera apportée sous 30 jours maximum.
        </p>

        <h2>Réclamation</h2>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire
          une réclamation auprès de la CNIL :{" "}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
        </p>

        <h2>Sécurité</h2>
        <p>
          Les données sont stockées sur une infrastructure sécurisée. Les échanges email
          transitent par des services standard du marché. Aucun système n'étant infaillible,
          nous vous invitons à ne pas transmettre par formulaire d'informations particulièrement
          sensibles.
        </p>

        <h2>Modifications</h2>
        <p>
          La présente politique de confidentialité peut être amenée à évoluer. La date de
          dernière mise à jour est indiquée ci-dessous.
        </p>
        <p><em>Dernière mise à jour : mai 2026.</em></p>
      </article>
    </Layout>
  );
}
