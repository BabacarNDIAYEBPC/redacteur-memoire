import { MemoireTemplate } from "./MemoireTemplate";

const services = [
  { title: "Conception du diaporama complet", description: "Creation integrale de votre PowerPoint de soutenance : structure, contenu, design professionnel, animations sobres et coherentes avec votre memoire." },
  { title: "Design et mise en page", description: "Charte graphique universitaire, couleurs harmonisees, typographies lisibles, visuels et schemas integres pour un rendu professionnel et academique." },
  { title: "Synthese du memoire en slides", description: "Extraction des idees cles de votre memoire, hierarchisation des arguments et transformation en slides percutantes pour convaincre le jury." },
  { title: "Slides d'analyse et graphiques", description: "Creation de tableaux, graphiques et schemas pour presenter vos resultats et analyses de maniere visuelle et convaincante." },
  { title: "Notes et script du presentateur", description: "Redaction des notes de presentation pour chaque slide : ce que vous devez dire, les transitions, les points cles a ne pas oublier." },
  { title: "Revision et optimisation", description: "Relecture, correction et amelioration d'un PowerPoint existant : structure, coherence, design, lisibilite et impact visuel." },
];

const faqs = [
  { question: "Combien de slides faut-il pour une soutenance ?", answer: "En general, entre 15 et 25 slides pour une soutenance de 15 a 20 minutes. Nous adaptons le nombre en fonction de la duree imposee par votre etablissement et de la densite de votre travail." },
  { question: "Puis-je vous envoyer mon memoire pour que vous fassiez le PowerPoint ?", answer: "Oui, c'est meme la methode recommandee. Envoyez-nous votre memoire finalize et nous extrayons les points essentiels pour creer un diaporama structure et coherent." },
  { question: "Quel format de fichier recevrai-je ?", answer: "Vous recevez un fichier .pptx modifiable (compatible PowerPoint, Google Slides, Keynote) ainsi qu'une version PDF. Vous pourrez modifier le contenu a votre guise." },
  { question: "Le design sera-t-il professionnel ?", answer: "Absolument. Nos presentations sont sobres, academiques et professionnelles. Pas de fioritures inutiles, mais des slides claires, bien structurees et visuellement impactantes pour le jury." },
  { question: "Quel est le delai de realisation ?", answer: "Comptez 3 a 5 jours ouvrables pour un PowerPoint complet. En urgence, nous pouvons livrer sous 48h avec un supplement. Contactez-nous pour en discuter." },
  { question: "Quel est le tarif ?", answer: "Le tarif depend du nombre de slides et de la complexite. Un PowerPoint de soutenance complet demarre a 150 euros. Contactez-nous pour un devis gratuit et personnalise." },
];

export function PowerpointSoutenance() {
  return (
    <MemoireTemplate
      title="PowerPoint de Soutenance - Creation Diaporama Professionnel | Redacteur Memoire"
      metaDescription="Creation professionnelle de votre PowerPoint de soutenance. Design academique, synthese de memoire en slides percutantes. Devis gratuit 24h."
      h1="PowerPoint de Soutenance professionnel"
      type="Soutenance"
      introduction={
        <>
          <p>
            La presentation orale est un moment decisif de votre parcours academique. Un <strong className="text-primary">PowerPoint de soutenance bien construit</strong> peut transformer une bonne note en une excellente note. Le jury evalue autant la clarte de votre presentation que le contenu de votre memoire.
          </p>
          <p>
            Nous creons des diaporamas de soutenance <strong className="text-primary">professionnels et academiques</strong> qui mettent en valeur votre travail. Chaque slide est pensee pour guider le jury, illustrer vos arguments et renforcer votre credibilite. Design sobre, contenu synthetique, visuels pertinents.
          </p>
          <p>
            Que vous ayez deja redige votre memoire ou que vous soyez en cours de redaction, nous transformons votre travail en une <strong className="text-primary">presentation impactante</strong> qui vous donne confiance le jour J.
          </p>
        </>
      }
      services={services}
      faqs={faqs}
    />
  );
}
