import { MemoireTemplate } from "./MemoireTemplate";

export function MemoireManagement() {
  const intro = (
    <>
      <p>
        Le mémoire en Management (Master, MBA, Programme Grande École) est l'aboutissement de vos études en école de commerce ou université. Il doit démontrer votre capacité à analyser une problématique d'entreprise complexe, à croiser différentes disciplines (stratégie, RH, finance, marketing) et à proposer des recommandations opérationnelles concrètes.
      </p>
      <p>
        La difficulté majeure de cet exercice réside dans le passage d'une réflexion théorique globale à une application managériale spécifique. Vous devez prouver que vous n'êtes plus un simple étudiant, mais un futur manager capable de prendre des décisions éclairées.
      </p>
      <p>
        Nos rédacteurs, issus des meilleures Business Schools et universités, vous accompagnent dans la rédaction de votre mémoire en management. Ils maîtrisent parfaitement les exigences des jurys : rigueur académique, pertinence de la recherche empirique, et valeur ajoutée des préconisations.
      </p>
      <p>
        Confiez-nous votre projet pour garantir un mémoire de qualité supérieure, structuré et convaincant.
      </p>
    </>
  );

  const services = [
    {
      title: "Définition de la problématique",
      description: "Aide pour trouver un angle d'approche original et pertinent, en lien avec les enjeux managériaux actuels (RSE, transformation digitale...)."
    },
    {
      title: "Revue de littérature",
      description: "Synthèse des grands auteurs en management, stratégie et organisation pour bâtir un socle théorique solide."
    },
    {
      title: "Méthodologie de recherche",
      description: "Accompagnement dans le choix et la mise en œuvre de votre démarche empirique (études de cas, entretiens qualitatifs, enquêtes quantitatives)."
    },
    {
      title: "Rédaction et structuration",
      description: "Prise en charge de la rédaction de votre mémoire, de l'introduction à la conclusion, avec un style professionnel et argumenté."
    },
    {
      title: "Formulation des recommandations",
      description: "Aide à la construction d'un plan d'action managérial concret, réaliste et chiffré, véritable valeur ajoutée de votre travail."
    },
    {
      title: "Relecture et correction",
      description: "Vérification orthographique, syntaxique et stylistique, avec une attention particulière portée au vocabulaire managérial."
    }
  ];

  const faqs = [
    {
      question: "Pouvez-vous m'aider si mon mémoire porte sur un cas d'entreprise très spécifique ?",
      answer: "Oui, nous travaillons fréquemment sur des études de cas intra-entreprise. Vous devrez nous fournir les données de base (anonymisées) et nous nous chargerons de l'analyse et de la mise en perspective théorique."
    },
    {
      question: "Vos rédacteurs connaissent-ils les attentes des grandes écoles de commerce (HEC, ESSEC, ESCP, etc.) ?",
      answer: "Absolument. Plusieurs de nos rédacteurs sont diplômés du top 10 des Business Schools françaises et connaissent parfaitement le niveau d'exigence attendu par ces jurys."
    },
    {
      question: "Mon mémoire doit être rédigé en anglais, est-ce possible ?",
      answer: "Oui, nous proposons un service de rédaction académique en anglais (Master Thesis), réalisé par des rédacteurs bilingues ou natifs maîtrisant le vocabulaire business."
    }
  ];

  return (
    <MemoireTemplate
      title="Mémoire Management - Aide Rédaction Master Management | Rédacteur Mémoire"
      metaDescription="Aide experte pour la rédaction de mémoire en Management et Stratégie (Master, MBA, École de Commerce). Rédacteurs diplômés, qualité garantie."
      h1="Aide à la rédaction de mémoire en"
      type="Management"
      introduction={intro}
      services={services}
      faqs={faqs}
    />
  );
}
