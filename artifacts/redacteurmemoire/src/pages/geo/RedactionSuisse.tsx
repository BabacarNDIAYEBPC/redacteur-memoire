import { GeoTemplate } from "./GeoTemplate";

export function RedactionSuisse() {
  return (
    <GeoTemplate
      slug="redaction-memoire-suisse"
      country="en Suisse"
      countryCode="CH"
      flag="🇨🇭"
      metaTitle="Rédaction de Mémoire en Suisse | Expert Académique Suisse | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire en Suisse romande : Genève, Lausanne, Fribourg, Neuchâtel. Normes UNIGE, UNIL, EPFL, HES-SO. Devis gratuit, zéro plagiat garanti."
      h1="Rédaction de Mémoire en Suisse"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants de <strong>Suisse romande</strong> dans la rédaction de leurs travaux académiques. Genève, Lausanne, Fribourg, Neuchâtel, Sion — nos rédacteurs maîtrisent les normes des universités et HES suisses.
          </p>
          <p>
            Le système universitaire suisse est réputé pour son <strong>excellence et sa rigueur</strong>. Les exigences sont élevées, que ce soit à l'UNIGE, l'UNIL, l'EPFL ou dans les Hautes Écoles Spécialisées (HES-SO). La qualité de la recherche, l'originalité de la démarche et la rigueur méthodologique sont des critères déterminants.
          </p>
          <p>
            Nos experts académiques vous accompagnent pour produire un mémoire qui répond aux <strong>standards d'excellence suisses</strong>, avec un accompagnement personnalisé adapté à votre établissement.
          </p>
        </>
      }
      localInfo={[
        { title: "Normes suisses", description: "Respect des exigences académiques de l'UNIGE, UNIL, EPFL, UniFR, UniNE et des HES-SO. Formats Bachelor et Master." },
        { title: "Excellence académique", description: "Rédacteurs habitués au niveau d'exigence élevé des universités suisses. Méthodologie rigoureuse et analyse approfondie." },
        { title: "HES-SO", description: "Connaissance des travaux de Bachelor et Master des Hautes Écoles Spécialisées de Suisse occidentale." },
        { title: "Multilinguisme", description: "Rédaction en français avec possibilité d'inclure des sources en allemand, anglais ou italien selon votre cursus." },
        { title: "Paiement en CHF", description: "Facturation possible en francs suisses. Paiement par virement bancaire international." },
        { title: "Confidentialité totale", description: "Protection stricte de vos données personnelles et académiques, conformément aux standards suisses de confidentialité." }
      ]}
      faqs={[
        { question: "Connaissez-vous les normes de l'UNIGE et de l'UNIL ?", answer: "Oui, nos rédacteurs sont familiers avec les exigences spécifiques de l'Université de Genève, l'Université de Lausanne, l'EPFL, l'Université de Fribourg et l'Université de Neuchâtel. Chaque document est adapté aux normes de votre faculté." },
        { question: "Pouvez-vous travailler sur des mémoires HES-SO ?", answer: "Absolument. Nous accompagnons régulièrement des étudiants des Hautes Écoles Spécialisées (HES-SO) pour leurs travaux de Bachelor et de Master. Nous connaissons les formats et exigences spécifiques des HES." },
        { question: "Quel est le tarif en francs suisses ?", answer: "Notre tarif est de 30€/page, soit environ 28-30 CHF/page selon le taux de change. Le paiement par virement bancaire international est possible. Acompte de 30% à la commande." },
        { question: "Quel délai pour un mémoire de Master ?", answer: "Comptez en moyenne 3 à 5 semaines pour un mémoire de Master complet. Nous proposons aussi un service express pour les demandes urgentes, avec un supplément." }
      ]}
      universities={["UNIGE Genève", "UNIL Lausanne", "EPFL", "Université de Fribourg", "Université de Neuchâtel", "HES-SO Genève", "HES-SO Valais", "Haute école de gestion de Genève", "EHL Lausanne", "IMD Lausanne", "Université de Berne", "Université de Bâle"]}
      currency="~28-30 CHF/page"
    />
  );
}
