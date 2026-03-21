import { GeoTemplate } from "./GeoTemplate";

export function RedactionCoteIvoire() {
  return (
    <GeoTemplate
      slug="redaction-memoire-cote-ivoire"
      country="en Côte d'Ivoire"
      countryCode="CI"
      flag="🇨🇮"
      metaTitle="Rédaction de Mémoire en Côte d'Ivoire | Abidjan, Yamoussoukro | Rédacteur Mémoire"
      metaDescription="Rédaction de mémoire en Côte d'Ivoire : Abidjan, Yamoussoukro. Normes des universités ivoiriennes. Licence, Master, BTS, Ingénieur. Devis gratuit, prix adapté."
      h1="Rédaction de Mémoire en Côte d'Ivoire"
      introduction={
        <>
          <p>
            Nous accompagnons les étudiants ivoiriens dans la rédaction de leurs <strong>mémoires, rapports de stage et travaux académiques</strong>. Abidjan, Yamoussoukro, Bouaké — nos rédacteurs connaissent les exigences des universités et grandes écoles de Côte d'Ivoire.
          </p>
          <p>
            Le système universitaire ivoirien, qui suit le <strong>schéma LMD</strong> (Licence-Master-Doctorat), exige des travaux de recherche structurés et rigoureux. Les étudiants doivent souvent combiner études, stages et rédaction dans des délais serrés.
          </p>
          <p>
            Nos experts vous accompagnent pour produire un mémoire de qualité qui respecte les <strong>normes de votre établissement</strong>, avec un tarif adapté et un paiement facilité.
          </p>
        </>
      }
      localInfo={[
        { title: "Système LMD ivoirien", description: "Maîtrise du système LMD appliqué en Côte d'Ivoire. Respect des normes académiques des universités ivoiriennes." },
        { title: "Universités d'Abidjan", description: "Connaissance des exigences de l'Université Félix Houphouët-Boigny, l'Université Nangui Abrogoua et des grandes écoles privées." },
        { title: "BTS et Ingénieur", description: "Accompagnement pour les rapports de BTS, mémoires d'ingénieur et travaux de fin de cycle dans les écoles ivoiriennes." },
        { title: "Communication WhatsApp", description: "Échanges faciles et rapides par WhatsApp. Même fuseau horaire (GMT) pour une communication fluide." },
        { title: "Paiement adapté", description: "Solutions de paiement adaptées : transfert mobile (Orange Money, MTN, Wave) ou virement bancaire." },
        { title: "Délais respectés", description: "Livraison dans les délais convenus, même pour les demandes urgentes de fin de semestre." }
      ]}
      faqs={[
        { question: "Travaillez-vous avec les universités ivoiriennes ?", answer: "Oui, nous accompagnons des étudiants de l'Université Félix Houphouët-Boigny (Abidjan), l'INP-HB Yamoussoukro, l'Université Nangui Abrogoua, et de nombreuses grandes écoles privées comme PIGIER, IPAG, LOKO, etc." },
        { question: "Comment payer depuis la Côte d'Ivoire ?", answer: "Nous acceptons les virements bancaires internationaux et pouvons arranger des paiements via transfert mobile. Tarif : 30€/page (environ 20 000 FCFA/page). Acompte de 30% à la commande." },
        { question: "Livrez-vous rapidement ?", answer: "Oui, nous comprenons les contraintes de temps des étudiants ivoiriens. Un mémoire de Master est livré en 2 à 4 semaines. Service express disponible pour les demandes urgentes." },
        { question: "Pouvez-vous rédiger un rapport de stage BTS ?", answer: "Absolument. Nous rédigeons des rapports de stage pour BTS, DUT, Licence professionnelle et tous les niveaux du système LMD ivoirien." }
      ]}
      universities={["Université Félix Houphouët-Boigny", "INP-HB Yamoussoukro", "Université Nangui Abrogoua", "Université Alassane Ouattara", "PIGIER Abidjan", "IPAG Abidjan", "HEC Abidjan", "ESCA Abidjan", "Université Jean Lorougnon Guédé", "INPHB"]}
      currency="~20 000 FCFA/page"
    />
  );
}
