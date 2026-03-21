import { GeoTemplate } from "./GeoTemplate";

export function RedactionCanada() {
  return (
    <GeoTemplate
      slug="redaction-memoire-canada"
      country="au Canada"
      countryCode="CA"
      flag="🇨🇦"
      metaTitle="Rédaction de Mémoire au Canada | Expert Académique Québec | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire au Canada et Québec : Université de Montréal, McGill, Laval, UQAM. Normes canadiennes, APA 7e édition. Devis gratuit."
      h1="Rédaction de Mémoire au Canada"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants francophones du <strong>Canada et du Québec</strong> dans la rédaction de leurs mémoires, thèses et travaux académiques. Montréal, Québec, Ottawa, Gatineau, Sherbrooke — nos rédacteurs connaissent les exigences des universités canadiennes.
          </p>
          <p>
            Le système universitaire canadien a ses propres spécificités : utilisation systématique des <strong>normes APA 7e édition</strong>, processus de soumission via Turnitin pour la vérification anti-plagiat, et exigences élevées en matière de <strong>méthodologie de recherche</strong> (qualitative, quantitative ou mixte).
          </p>
          <p>
            Malgré le décalage horaire, nous assurons un <strong>suivi réactif</strong> grâce à WhatsApp et email. Nos rédacteurs sont habitués à travailler avec des étudiants canadiens et comprennent les particularités du français québécois académique.
          </p>
        </>
      }
      localInfo={[
        { title: "Normes canadiennes", description: "Maîtrise des normes APA 7e édition utilisées dans les universités canadiennes. Vérification anti-plagiat compatible Turnitin." },
        { title: "Universités québécoises", description: "Connaissance des exigences de l'UdeM, McGill, Laval, UQAM, Sherbrooke, Concordia et des cégeps." },
        { title: "Français québécois", description: "Rédaction adaptée au français académique canadien, tout en respectant les normes de rédaction universitaire internationale." },
        { title: "Décalage horaire géré", description: "Communication adaptée au fuseau horaire EST/PST. Réponses par WhatsApp et email dans un délai de 24h maximum." },
        { title: "Paiement international", description: "Paiement par virement bancaire international. Facturation en euros, conversion simple en dollars canadiens." },
        { title: "Tous les cycles", description: "Baccalauréat (licence), maîtrise (master), doctorat (PhD). Travaux de session, essais, mémoires de recherche." }
      ]}
      faqs={[
        { question: "Pouvez-vous rédiger un mémoire pour l'Université de Montréal ?", answer: "Oui, nous connaissons parfaitement les exigences de l'UdeM, que ce soit pour un mémoire de maîtrise ou une thèse de doctorat. Nous respectons les normes APA 7e édition et le format de présentation exigé par chaque département." },
        { question: "Utilisez-vous Turnitin pour la vérification anti-plagiat ?", answer: "Nous utilisons des logiciels anti-plagiat professionnels compatibles avec les standards de Turnitin. Le taux de similarité est garanti inférieur à 5%, conforme aux exigences des universités canadiennes." },
        { question: "Comment se passe le paiement depuis le Canada ?", answer: "Le paiement se fait par virement bancaire international. Notre tarif est de 30€/page (environ 45 CAD/page). Acompte de 30% à la commande, solde à la livraison." },
        { question: "Gérez-vous le décalage horaire ?", answer: "Absolument. Nous sommes habitués à travailler avec des étudiants au Canada. La communication se fait principalement par WhatsApp et email, avec des réponses garanties dans les 24 heures." }
      ]}
      universities={["Université de Montréal", "McGill University", "Université Laval", "UQAM", "Université de Sherbrooke", "Concordia University", "Université d'Ottawa", "HEC Montréal", "Polytechnique Montréal", "UQTR", "Université de Moncton", "TÉLUQ"]}
      currency="~45 CAD/page"
    />
  );
}
