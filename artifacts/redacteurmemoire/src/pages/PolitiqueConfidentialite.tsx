import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";

export function PolitiqueConfidentialite() {
  applySEO("Politique de Confidentialité | Rédacteur Mémoire", "Politique de confidentialité et de protection des données personnelles du site redacteurmemoire.com.", "/politique-de-confidentialite");

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-muted-foreground">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">Politique de Confidentialité</h1>
          <p className="text-sm text-muted-foreground mb-8">Dernière mise à jour : 15 mars 2026</p>

          <p>
            PERFORMANCE CONSULTING GROUPE, éditeur du site redacteurmemoire.com, attache une importance fondamentale à la protection de vos données personnelles. Cette politique de confidentialité décrit les données que nous collectons, comment nous les utilisons et les droits dont vous disposez.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">1. Responsable du traitement</h2>
          <p>
            Le responsable du traitement des données personnelles est :<br />
            <strong>PERFORMANCE CONSULTING GROUPE</strong><br />
            Résidence IPANEMA, 3 Avenue de Toulouse, 66140 Canet-en-Roussillon, France<br />
            SIRET : 839 481 234 00019<br />
            Email : <a href="mailto:redaction@redacteurmemoire.com" className="text-secondary hover:underline">redaction@redacteurmemoire.com</a>
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">2. Données collectées</h2>
          <p>Nous collectons les données suivantes dans le cadre de nos services :</p>
          <ul>
            <li><strong>Données d'identification :</strong> nom, prénom</li>
            <li><strong>Données de contact :</strong> adresse email, numéro de téléphone</li>
            <li><strong>Données relatives à la commande :</strong> type de prestation, nombre de pages, niveau d'études, consignes académiques, documents transmis</li>
            <li><strong>Données de navigation :</strong> adresse IP, type de navigateur, pages consultées (cookies techniques uniquement)</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">3. Finalités du traitement</h2>
          <p>Vos données personnelles sont traitées pour les finalités suivantes :</p>
          <ul>
            <li>Traitement de votre demande de devis</li>
            <li>Exécution de la prestation commandée</li>
            <li>Communication relative à votre commande (suivi, livraison, révisions)</li>
            <li>Réponse à vos questions et demandes de support</li>
            <li>Amélioration de nos services et de l'expérience utilisateur</li>
          </ul>
          <p>
            <strong>Nous ne revendons jamais vos données personnelles à des tiers.</strong> Nous n'utilisons pas vos données à des fins de prospection commerciale non sollicitée.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">4. Base légale du traitement</h2>
          <p>
            Le traitement de vos données repose sur :
          </p>
          <ul>
            <li><strong>L'exécution du contrat</strong> (article 6.1.b du RGPD) : nécessaire pour la réalisation de la prestation</li>
            <li><strong>Le consentement</strong> (article 6.1.a du RGPD) : lors de l'envoi du formulaire de contact</li>
            <li><strong>L'intérêt légitime</strong> (article 6.1.f du RGPD) : pour l'amélioration de nos services</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">5. Durée de conservation</h2>
          <ul>
            <li><strong>Données de contact et commande :</strong> 3 ans à compter de la fin de la prestation</li>
            <li><strong>Documents livrés :</strong> supprimés dans un délai de 30 jours après livraison finale</li>
            <li><strong>Données de facturation :</strong> 10 ans conformément aux obligations comptables</li>
            <li><strong>Données de navigation :</strong> 13 mois maximum</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">6. Destinataires des données</h2>
          <p>
            Vos données personnelles sont uniquement accessibles à :
          </p>
          <ul>
            <li>Babacar NDIAYE, responsable de la publication et de la prestation</li>
            <li>Les rédacteurs intervenant sur votre commande (uniquement les informations nécessaires à la réalisation du travail, jamais vos coordonnées personnelles)</li>
          </ul>
          <p>
            Aucun transfert de données en dehors de l'Union Européenne n'est effectué, sauf hébergement technique (Replit, Inc. - États-Unis, conforme aux clauses contractuelles types de la Commission Européenne).
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">7. Sécurité des données</h2>
          <p>
            Nous mettons en place les mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte, altération ou divulgation :
          </p>
          <ul>
            <li>Connexion sécurisée HTTPS (certificat SSL/TLS)</li>
            <li>Headers de sécurité (HSTS, X-Content-Type-Options, X-Frame-Options)</li>
            <li>Aucune donnée bancaire stockée sur nos serveurs</li>
            <li>Accès restreint aux données par authentification</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">8. Vos droits (RGPD)</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez des droits suivants :
          </p>
          <ul>
            <li><strong>Droit d'accès :</strong> obtenir la confirmation que vos données sont traitées et en recevoir une copie</li>
            <li><strong>Droit de rectification :</strong> corriger des données inexactes ou incomplètes</li>
            <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données (« droit à l'oubli »)</li>
            <li><strong>Droit à la limitation :</strong> restreindre le traitement de vos données</li>
            <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
            <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
          </ul>
          <p>
            Pour exercer vos droits, contactez-nous à : <a href="mailto:redaction@redacteurmemoire.com" className="text-secondary hover:underline">redaction@redacteurmemoire.com</a>
          </p>
          <p>
            Nous nous engageons à répondre à votre demande dans un délai maximum de 30 jours.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">9. Cookies</h2>
          <p>
            Le site redacteurmemoire.com utilise uniquement des <strong>cookies techniques strictement nécessaires</strong> au fonctionnement du site. Aucun cookie de traçage publicitaire, de profilage ou de marketing n'est utilisé.
          </p>
          <p>
            Conformément à la directive ePrivacy, ces cookies techniques ne nécessitent pas votre consentement préalable.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">10. Réclamation</h2>
          <p>
            Si vous estimez que le traitement de vos données ne respecte pas la réglementation applicable, vous pouvez introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL) :
          </p>
          <ul className="list-none pl-0">
            <li><strong>CNIL</strong></li>
            <li>3 Place de Fontenoy, TSA 80715</li>
            <li>75334 Paris Cedex 07</li>
            <li>Site web : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">www.cnil.fr</a></li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">11. Modification de la politique</h2>
          <p>
            Nous nous réservons le droit de modifier la présente politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec une date de mise à jour. Nous vous encourageons à consulter régulièrement cette page.
          </p>
        </div>
      </section>
    </Layout>
  );
}
