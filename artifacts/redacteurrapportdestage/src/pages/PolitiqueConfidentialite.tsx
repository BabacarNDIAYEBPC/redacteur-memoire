import { useEffect } from "react";

export function PolitiqueConfidentialite() {
  useEffect(() => {
    document.title = "Politique de Confidentialité — Rédacteur Rapport de Stage";
  }, []);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-primary mb-8">Politique de Confidentialité</h1>

        <div className="space-y-8 text-text-muted">
          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">1. Introduction</h2>
            <p>La présente politique de confidentialité décrit comment Rédacteur Rapport de Stage (division de Rédacteur Mémoire) collecte, utilise, protège et partage vos données personnelles. Nous accordons une importance primordiale à la confidentialité et à la sécurité de vos informations.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">2. Données collectées</h2>
            <p>Nous collectons les données suivantes lorsque vous remplissez un formulaire de contact ou de devis :</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Niveau d'études et discipline</li>
              <li>Description de votre projet</li>
              <li>Informations relatives à votre entreprise de stage (anonymisées)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">3. Utilisation des données</h2>
            <p>Vos données sont utilisées uniquement pour :</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Répondre à votre demande de devis</li>
              <li>Vous contacter concernant votre projet</li>
              <li>Livrer la prestation commandée</li>
              <li>Vous envoyer des informations relatives à votre commande</li>
              <li>Respecter nos obligations légales et réglementaires</li>
            </ul>
            <p className="mt-2">Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers à des fins commerciales.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">4. Sécurité des données</h2>
            <p>Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données :</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Chiffrement SSL/TLS de toutes les communications</li>
              <li>Serveurs sécurisés avec contrôle d'accès strict</li>
              <li>Anonymisation des données sensibles</li>
              <li>Accords de confidentialité (NDA) avec tous les rédacteurs</li>
              <li>Procédures de sauvegarde et de récupération</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">5. Confidentialité des documents</h2>
            <p>Votre rapport de stage, mémoire ou thèse est traité avec la plus grande confidentialité. Nous signons un NDA avec chaque client. Votre document ne sera jamais revendu, publié, ni utilisé comme exemple. Après livraison et validation, les fichiers de travail sont supprimés de nos serveurs sous 30 jours.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">6. Vos droits (RGPD)</h2>
            <p>Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Droit d'accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement ("droit à l'oubli")</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d'opposition</li>
            </ul>
            <p className="mt-2">Pour exercer ces droits, contactez-nous à : <a href="mailto:redaction@redacteurmemoire.com" className="text-secondary hover:underline">redaction@redacteurmemoire.com</a></p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">7. Cookies</h2>
            <p>Notre site utilise des cookies techniques essentiels au fonctionnement du site (session, formulaires). Nous n'utilisons pas de cookies à des fins de tracking ou de publicité. Vous pouvez configurer votre navigateur pour bloquer les cookies si vous le souhaitez.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">8. Modifications de la politique</h2>
            <p>Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications prendront effet dès leur publication sur le site. Nous vous encourageons à consulter régulièrement cette page.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">9. Contact</h2>
            <p>Pour toute question concernant cette politique de confidentialité ou vos données personnelles :</p>
            <p className="mt-2">Email : <a href="mailto:redaction@redacteurmemoire.com" className="text-secondary hover:underline">redaction@redacteurmemoire.com</a></p>
            <p>Adresse : 10 Rue Penthièvre, 75008 Paris, France</p>
          </section>
        </div>
      </div>
    </div>
  );
}
