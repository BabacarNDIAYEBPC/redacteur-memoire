import { GeoTemplate } from "./GeoTemplate";

export function RedactionLuxembourg() {
  return (
    <GeoTemplate
      slug="redaction-memoire-luxembourg"
      country="au Luxembourg"
      countryCode="LU"
      flag="🇱🇺"
      metaTitle="Rédaction de Mémoire au Luxembourg | Expert Académique | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire au Luxembourg. Experts des normes de l'Université du Luxembourg. Bachelor, Master, formation continue. Devis gratuit, zéro plagiat."
      h1="Rédaction de Mémoire au Luxembourg"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants du <strong>Grand-Duché de Luxembourg</strong> dans la rédaction de leurs travaux académiques. Notre équipe maîtrise les exigences spécifiques de l'<strong>Université du Luxembourg</strong> et des établissements d'enseignement supérieur luxembourgeois.
          </p>
          <p>
            Le Luxembourg, avec son environnement <strong>multilingue</strong> (français, allemand, luxembourgeois, anglais), exige souvent des travaux académiques intégrant des sources dans plusieurs langues. Nos rédacteurs sont préparés à cette spécificité.
          </p>
          <p>
            Que vous soyez dans le secteur bancaire, la finance, le droit européen ou les sciences sociales — domaines phares du Luxembourg —, nous disposons d'experts qualifiés pour vous accompagner.
          </p>
        </>
      }
      localInfo={[
        { title: "Université du Luxembourg", description: "Connaissance approfondie des normes et exigences de l'Uni.lu, seule université publique du pays." },
        { title: "Contexte multilingue", description: "Rédaction en français avec intégration de sources en anglais, allemand ou luxembourgeois selon les besoins." },
        { title: "Finance et Droit", description: "Expertise pointue dans les domaines clés du Luxembourg : finance, banque, droit européen, audit." },
        { title: "Proximité géographique", description: "Basés en France, à proximité du Luxembourg. Communication facile sans décalage horaire." },
        { title: "Zone euro", description: "Paiement par virement SEPA en euros, sans frais bancaires supplémentaires. Facturation en euros." },
        { title: "Formation continue", description: "Accompagnement des professionnels en formation continue et des cadres en reprise d'études." }
      ]}
      faqs={[
        { question: "Travaillez-vous avec l'Université du Luxembourg ?", answer: "Oui, nous accompagnons régulièrement des étudiants de l'Uni.lu dans différentes facultés : droit, économie, finance, sciences sociales, informatique. Nous respectons les normes de chaque programme." },
        { question: "Pouvez-vous intégrer des sources en anglais ou allemand ?", answer: "Tout à fait. Le contexte multilingue luxembourgeois implique souvent l'utilisation de sources dans plusieurs langues. Nos rédacteurs peuvent intégrer et citer des références en français, anglais et allemand." },
        { question: "Quel est le mode de paiement ?", answer: "Le paiement se fait par virement bancaire SEPA (zone euro). Aucun frais supplémentaire. Tarif : 30€/page avec acompte de 30%." },
        { question: "Accompagnez-vous les professionnels en reprise d'études ?", answer: "Oui, nous avons l'habitude d'accompagner des professionnels luxembourgeois en formation continue, MBA ou Executive Master, qui doivent concilier travail et rédaction de mémoire." }
      ]}
      universities={["Université du Luxembourg", "Luxembourg School of Finance", "Sacred Heart University Luxembourg", "BBI Luxembourg", "LUNEX University", "ISEC Luxembourg"]}
    />
  );
}
