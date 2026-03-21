import { GeoTemplate } from "./GeoTemplate";

export function RedactionGuinee() {
  return (
    <GeoTemplate
      slug="redaction-memoire-guinee"
      country="en Guinée"
      countryCode="GN"
      flag="🇬🇳"
      metaTitle="Rédaction de Mémoire en Guinée | Conakry | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire en Guinée : Université Gamal Abdel Nasser de Conakry, UGANC. Licence, Master, BTS. Experts académiques. Devis gratuit."
      h1="Rédaction de Mémoire en Guinée"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants guinéens dans la rédaction de leurs <strong>mémoires et travaux de fin d'études</strong>. Conakry, Kankan, Labé — nos rédacteurs comprennent les exigences du système universitaire guinéen.
          </p>
          <p>
            La Guinée dispose d'universités en plein développement avec des exigences croissantes en matière de qualité académique. L'<strong>Université Gamal Abdel Nasser de Conakry (UGANC)</strong> et l'<strong>Université de Kankan</strong> suivent le système LMD avec des normes de rédaction précises.
          </p>
          <p>
            Notre équipe vous aide à surmonter les défis de la rédaction académique et à produire un travail original et rigoureux qui vous permettra de valider votre diplôme avec succès.
          </p>
        </>
      }
      localInfo={[
        { title: "Universités guinéennes", description: "Connaissance des normes de l'UGANC, l'Université de Kankan, l'ISAV et des écoles supérieures de Conakry." },
        { title: "Système LMD", description: "Accompagnement pour tous les niveaux : Licence, Master, BTS, Ingénieur, Doctorat." },
        { title: "Communication directe", description: "Échanges faciles par WhatsApp et email. Même fuseau horaire (GMT) pour une réactivité optimale." },
        { title: "Paiement flexible", description: "Paiement par virement bancaire international ou transfert mobile (Orange Money). Tarif en GNF disponible." },
        { title: "Tous les domaines", description: "Droit, sciences économiques, gestion, médecine, sciences sociales, éducation, agronomie." },
        { title: "Zéro plagiat", description: "Chaque document est original et vérifié par des logiciels anti-plagiat professionnels." }
      ]}
      faqs={[
        { question: "Connaissez-vous les normes de l'UGANC ?", answer: "Oui, nous avons accompagné des étudiants de l'Université Gamal Abdel Nasser de Conakry et d'autres établissements guinéens. Nous respectons les normes de rédaction et de présentation exigées." },
        { question: "Comment payer depuis la Guinée ?", answer: "Le paiement peut se faire par virement bancaire international ou par transfert mobile (Orange Money). Tarif : 30€/page. Acompte de 30% pour démarrer le projet." },
        { question: "Quel est le délai de livraison ?", answer: "Un mémoire complet est livré en 2 à 4 semaines selon la complexité. Service express disponible pour les demandes urgentes." },
        { question: "Rédigez-vous aussi des rapports de stage ?", answer: "Oui, nous rédigeons des rapports de stage, mémoires de BTS, travaux de fin de cycle et tous types de documents académiques requis dans le système guinéen." }
      ]}
      universities={["UGANC Conakry", "Université de Kankan", "Université de Labé", "ISAV Faranah", "Université Kofi Annan", "UGLC-SC Conakry"]}
    />
  );
}
