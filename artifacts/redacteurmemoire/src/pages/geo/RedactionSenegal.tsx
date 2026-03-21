import { GeoTemplate } from "./GeoTemplate";

export function RedactionSenegal() {
  return (
    <GeoTemplate
      slug="redaction-memoire-senegal"
      country="au Sénégal"
      countryCode="SN"
      flag="🇸🇳"
      metaTitle="Rédaction de Mémoire au Sénégal | Dakar, Saint-Louis | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire au Sénégal : UCAD Dakar, UGB Saint-Louis, ISM. Licence, Master, BTS. Experts académiques francophones. Devis gratuit."
      h1="Rédaction de Mémoire au Sénégal"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants sénégalais dans la rédaction de leurs <strong>mémoires et travaux académiques</strong>. Dakar, Saint-Louis, Thiès, Ziguinchor — nos rédacteurs maîtrisent les exigences des universités sénégalaises.
          </p>
          <p>
            Le Sénégal dispose d'un système universitaire dynamique avec des universités de renom comme l'<strong>UCAD (Université Cheikh Anta Diop)</strong> et l'<strong>UGB (Université Gaston Berger)</strong>. Le système LMD est en vigueur et les exigences de qualité sont élevées.
          </p>
          <p>
            Notre fondateur, <strong>Babacar NDIAYE</strong>, connaît parfaitement le contexte académique sénégalais et francophone africain. Cela nous permet de vous offrir un accompagnement adapté et compréhensif.
          </p>
        </>
      }
      localInfo={[
        { title: "Universités sénégalaises", description: "Connaissance des normes de l'UCAD, l'UGB, l'Université de Thiès, l'ISM et des grandes écoles privées de Dakar." },
        { title: "Système LMD", description: "Maîtrise du système LMD sénégalais. Licence, Master, Doctorat, BTS, Ingénieur." },
        { title: "Expertise locale", description: "Notre fondateur Babacar NDIAYE connaît le contexte académique sénégalais. Accompagnement personnalisé et adapté." },
        { title: "Communication facile", description: "Même langue, même fuseau horaire (GMT). Communication fluide par WhatsApp, email ou appel." },
        { title: "Paiement flexible", description: "Paiement par virement bancaire, Orange Money ou Wave. Tarif adapté en FCFA." },
        { title: "Tous les domaines", description: "Droit, économie, gestion, informatique, sciences sociales, santé, éducation, ingénierie." }
      ]}
      faqs={[
        { question: "Travaillez-vous avec l'UCAD ?", answer: "Oui, nous accompagnons régulièrement des étudiants de l'Université Cheikh Anta Diop de Dakar, dans toutes les facultés : FASEG, FSJP, FLSH, ESP, etc. Nous connaissons les normes et exigences de chaque département." },
        { question: "Comment payer depuis le Sénégal ?", answer: "Nous acceptons les virements bancaires et les transferts par Wave ou Orange Money. Tarif : 30€/page (environ 20 000 FCFA/page). Acompte de 30% pour démarrer." },
        { question: "Quels types de travaux rédigez-vous ?", answer: "Mémoires de Master, rapports de stage, travaux de fin de cycle (TFC), mémoires de BTS, thèses de doctorat, dossiers professionnels et articles de recherche." },
        { question: "Votre fondateur est sénégalais ?", answer: "Oui, Babacar NDIAYE, diplômé de l'ESC Clermont-Ferrand, connaît parfaitement les réalités des étudiants sénégalais et africains. C'est un atout majeur pour comprendre vos besoins." }
      ]}
      universities={["UCAD Dakar", "UGB Saint-Louis", "Université de Thiès", "ISM Dakar", "BEM Dakar", "SUP DE CO Dakar", "ESP Dakar", "IAM Dakar", "Université Amadou Hampâté Bâ", "CESAG"]}
      currency="~20 000 FCFA/page"
    />
  );
}
