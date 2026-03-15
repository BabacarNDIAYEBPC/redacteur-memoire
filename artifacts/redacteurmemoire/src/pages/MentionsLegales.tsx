import { Layout } from "@/components/layout/Layout";
import { applySEO } from "@/lib/seo";

export function MentionsLegales() {
  applySEO("Mentions Légales | Rédacteur Mémoire", "Mentions légales du site redacteurmemoire.com - Performance Consulting Groupe, éditeur et hébergeur du site.", "/mentions-legales");

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-muted-foreground">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">Mentions Légales</h1>
          <p className="text-sm text-muted-foreground mb-8">Dernière mise à jour : 15 mars 2026</p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">1. Éditeur du site</h2>
          <p>Le site <strong>redacteurmemoire.com</strong> est édité par :</p>
          <ul className="list-none space-y-1 pl-0">
            <li><strong>Raison sociale :</strong> PERFORMANCE CONSULTING GROUPE</li>
            <li><strong>Forme juridique :</strong> Entreprise individuelle</li>
            <li><strong>Siège social :</strong> Résidence IPANEMA, 3 Avenue de Toulouse, 66140 Canet-en-Roussillon, France</li>
            <li><strong>SIRET :</strong> 839 481 234 00019</li>
            <li><strong>Responsable de la publication :</strong> Babacar NDIAYE</li>
            <li><strong>Téléphone :</strong> +33 6 61 95 64 95</li>
            <li><strong>Email :</strong> redaction@redacteurmemoire.com</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">2. Hébergement</h2>
          <p>Le site est hébergé par :</p>
          <ul className="list-none space-y-1 pl-0">
            <li><strong>Hébergeur :</strong> Replit, Inc.</li>
            <li><strong>Adresse :</strong> 350 Mission Street, Suite 300, San Francisco, CA 94105, États-Unis</li>
            <li><strong>Site web :</strong> https://replit.com</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">3. Propriété intellectuelle</h2>
          <p>
            L'ensemble du contenu du site redacteurmemoire.com (textes, images, graphismes, logo, icônes, vidéos, mise en page) est protégé par le droit d'auteur et le droit de propriété intellectuelle. Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de ces éléments est strictement interdite sans l'autorisation écrite préalable de PERFORMANCE CONSULTING GROUPE.
          </p>
          <p>
            Le logo, la marque et le nom commercial « Rédacteur Mémoire » sont la propriété exclusive de PERFORMANCE CONSULTING GROUPE.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">4. Limitation de responsabilité</h2>
          <p>
            PERFORMANCE CONSULTING GROUPE s'efforce de fournir sur le site des informations aussi précises que possible. Toutefois, il ne pourra être tenu responsable des omissions, inexactitudes ou carences dans la mise à jour de ces informations.
          </p>
          <p>
            Le site redacteurmemoire.com peut contenir des liens vers d'autres sites. PERFORMANCE CONSULTING GROUPE décline toute responsabilité quant au contenu de ces sites tiers.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">5. Cookies</h2>
          <p>
            Le site redacteurmemoire.com utilise des cookies strictement nécessaires au fonctionnement du site. Aucun cookie de traçage publicitaire n'est utilisé. En naviguant sur ce site, vous acceptez l'utilisation de ces cookies techniques.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">6. Droit applicable</h2>
          <p>
            Les présentes mentions légales sont soumises au droit français. En cas de litige, et après échec de toute tentative de résolution amiable, les tribunaux compétents de Perpignan seront seuls compétents.
          </p>

          <h2 className="text-xl font-bold text-primary mt-10 mb-4">7. Contact</h2>
          <p>
            Pour toute question relative aux mentions légales, vous pouvez nous contacter à l'adresse : <a href="mailto:redaction@redacteurmemoire.com" className="text-secondary hover:underline">redaction@redacteurmemoire.com</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
