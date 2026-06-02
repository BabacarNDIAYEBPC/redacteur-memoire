import { useEffect } from "react";

export function CGV() {
  useEffect(() => {
    document.title = "CGV — Rédacteur Rapport de Stage";
  }, []);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-primary mb-8">Conditions Générales de Vente</h1>

        <div className="space-y-8 text-text-muted">
          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">1. Préambule</h2>
            <p>Les présentes conditions générales de vente (CGV) s'appliquent à toutes les prestations de rédaction, correction, structuration et accompagnement méthodologique proposées par Rédacteur Rapport de Stage, division de Rédacteur Mémoire. Toute commande implique l'acceptation sans réserve des présentes conditions.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">2. Objet des prestations</h2>
            <p>Les prestations concernent la rédaction, la correction, la structuration et l'accompagnement méthodologique de rapports de stage, mémoires, thèses et autres documents académiques. Le contenu est fourni à titre de modèle et d'aide à la rédaction. L'étudiant reste seul responsable de la soumission finale de son travail à son établissement.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">3. Devis et commande</h2>
            <p>Chaque prestation fait l'objet d'un devis personnalisé, envoyé par email après analyse de la demande. Le devis précise le prix, les délais, le nombre de pages et les modalités de livraison. La commande est validée par le paiement d'un acompte de 50% du montant total.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">4. Tarifs et paiement</h2>
            <p>Les tarifs sont exprimés en euros et sont fermes pour la durée indiquée sur le devis. Le paiement s'effectue par virement bancaire, carte bancaire sécurisée ou PayPal. Un acompte de 50% est exigé au lancement. Le solde est payable à la livraison du document. Une facture est émise pour chaque prestation.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">5. Délais de livraison</h2>
            <p>Les délais sont indiqués sur le devis et varient selon la complexité du document et le niveau d'études. En cas de retard imputable à Rédacteur Rapport de Stage, une remise de 10% est accordée par jour de retard. Le client est tenu de fournir toutes les informations nécessaires dans les délais convenus pour éviter tout retard.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">6. Confidentialité</h2>
            <p>Un accord de confidentialité (NDA) est signé avec chaque client. Les données personnelles sont anonymisées, les échanges sont chiffrés, et les documents ne sont jamais revendus ni réutilisés. Voir la Politique de Confidentialité pour plus de détails.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">7. Droit de rétractation</h2>
            <p>Conformément à l'article L221-18 du Code de la consommation, le client dispose d'un délai de rétractation de 14 jours à compter de la validation du devis. Toutefois, si la prestation a déjà commencé (livraison d'une partie du document), le droit de rétractation ne s'applique pas et l'acompte est conservé.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">8. Modifications et garanties</h2>
            <p>Deux cycles de modifications sont inclus dans chaque forfait. Les modifications doivent être demandées dans les 7 jours suivant la livraison. Au-delà, des frais de révision supplémentaires peuvent s'appliquer. En cas d'insatisfaction persistante après les modifications, une solution adaptée sera proposée au cas par cas.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">9. Propriété intellectuelle</h2>
            <p>Le document livré est un modèle à usage personnel. Le client en dispose librement mais s'engage à ne pas le revendre, le distribuer ou le publier sous son propre nom sans modifications substantielles. Rédacteur Rapport de Stage conserve les droits de propriété intellectuelle sur la méthodologie et la structure.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">10. Litiges</h2>
            <p>En cas de litige, les parties s'engagent à rechercher une solution amiable. À défaut d'accord, le litige sera porté devant les juridictions compétentes du ressort du siège social de Rédacteur Mémoire (Paris, France).</p>
          </section>
        </div>
      </div>
    </div>
  );
}
