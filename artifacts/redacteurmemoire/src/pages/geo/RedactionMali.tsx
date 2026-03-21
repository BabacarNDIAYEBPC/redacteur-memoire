import { GeoTemplate } from "./GeoTemplate";

export function RedactionMali() {
  return (
    <GeoTemplate
      slug="redaction-memoire-mali"
      country="au Mali"
      countryCode="ML"
      flag="🇲🇱"
      metaTitle="Rédaction de Mémoire au Mali | Bamako | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire au Mali : Université de Bamako, USTTB. Licence, Master, BTS, Ingénieur. Experts académiques francophones. Devis gratuit."
      h1="Rédaction de Mémoire au Mali"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants maliens dans la rédaction de leurs <strong>mémoires et travaux de fin d'études</strong>. Bamako, Ségou, Sikasso — nos rédacteurs maîtrisent les normes du système universitaire malien.
          </p>
          <p>
            Le Mali dispose d'universités reconnues comme l'<strong>Université des Sciences, des Techniques et des Technologies de Bamako (USTTB)</strong> et l'<strong>Université des Sciences Juridiques et Politiques de Bamako (USJPB)</strong>. Le système LMD est en vigueur avec des exigences de qualité importantes.
          </p>
          <p>
            Notre équipe d'experts académiques francophones vous aide à produire un mémoire de qualité, structuré et original, qui répondra aux attentes de votre jury de soutenance.
          </p>
        </>
      }
      localInfo={[
        { title: "Universités maliennes", description: "Connaissance des normes de l'USTTB, l'USJPB, la FMPOS et des grandes écoles de Bamako." },
        { title: "Système LMD", description: "Accompagnement pour les Licences, Masters, BTS, Ingénieurs et Doctorats dans le système malien." },
        { title: "Communication WhatsApp", description: "Échanges rapides par WhatsApp. Même fuseau horaire (GMT) pour une communication sans contrainte." },
        { title: "Paiement adapté", description: "Virement bancaire international ou transfert mobile (Orange Money Mali). Tarif en FCFA." },
        { title: "Expertise africaine", description: "Compréhension des réalités et contextes de recherche spécifiques au Mali et à l'Afrique de l'Ouest." },
        { title: "Accompagnement complet", description: "De la problématique à la soutenance : choix du sujet, plan, rédaction, correction, PowerPoint." }
      ]}
      faqs={[
        { question: "Travaillez-vous avec les universités de Bamako ?", answer: "Oui, nous accompagnons des étudiants de l'USTTB, l'USJPB, la FMPOS, l'ENI et de nombreuses écoles supérieures de Bamako. Nous adaptons chaque document aux normes de votre établissement." },
        { question: "Quel est le tarif pour le Mali ?", answer: "Notre tarif est de 30€/page (environ 20 000 FCFA/page). Un acompte de 30% est demandé à la commande. Le paiement peut se faire par virement ou Orange Money." },
        { question: "Combien de temps pour un mémoire ?", answer: "Comptez 2 à 4 semaines pour un mémoire complet de Master. Les rapports de stage et mémoires de BTS peuvent être livrés plus rapidement." },
        { question: "Pouvez-vous m'aider à trouver un sujet ?", answer: "Oui, nous proposons un service d'aide au choix du sujet et à la formulation de la problématique, adapté à votre domaine d'études et au contexte malien." }
      ]}
      universities={["USTTB Bamako", "USJPB Bamako", "FMPOS Bamako", "ENI Bamako", "IPR/IFRA Katibougou", "Université de Ségou", "SUP Management Bamako"]}
      currency="~20 000 FCFA/page"
    />
  );
}
