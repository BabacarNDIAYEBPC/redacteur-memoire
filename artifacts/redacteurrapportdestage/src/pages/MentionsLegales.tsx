import { useEffect } from "react";

export function MentionsLegales() {
  useEffect(() => {
    document.title = "Mentions Légales — Rédacteur Rapport de Stage";
  }, []);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-primary mb-8">Mentions Légales</h1>

        <div className="space-y-8 text-text-muted">
          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Éditeur du site</h2>
            <p><strong>Rédacteur Rapport de Stage</strong></p>
            <p>Division de Rédacteur Mémoire</p>
            <p>10 Rue Penthièvre, 75008 Paris, France</p>
            <p>Téléphone : +33 06 61 95 64 95</p>
            <p>Email : redaction@redacteurmemoire.com</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Directeur de la publication</h2>
            <p>Directeur de la publication : Rédacteur Mémoire</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Hébergement</h2>
            <p>Le site est hébergé par :</p>
            <p>Replit, Inc.</p>
            <p>1770 El Camino Real, San Mateo, CA 94402, USA</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Propriété intellectuelle</h2>
            <p>L'ensemble du contenu de ce site (textes, images, logos, graphismes, vidéos) est la propriété exclusive de Rédacteur Rapport de Stage / Rédacteur Mémoire. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Liens hypertextes</h2>
            <p>Le site peut contenir des liens vers d'autres sites. Rédacteur Rapport de Stage n'est pas responsable du contenu de ces sites externes et ne peut être tenu pour responsable des dommages directs ou indirects résultant de l'accès à ces contenus.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Données personnelles</h2>
            <p>Les informations collectées sur ce site sont traitées conformément à notre Politique de Confidentialité. Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition concernant vos données personnelles. Pour exercer ces droits, contactez-nous à redaction@redacteurmemoire.com.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
