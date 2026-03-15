import { MemoireTemplate } from "./MemoireTemplate";

const services = [
  { title: "Redaction du pitch complet", description: "Ecriture de votre discours de soutenance du debut a la fin : introduction captivante, developpement structure, conclusion marquante. Adapte a la duree imposee." },
  { title: "Structure et plan de presentation", description: "Organisation logique de votre intervention orale : quoi dire, dans quel ordre, comment enchainer les idees pour maintenir l'attention du jury." },
  { title: "Preparation des reponses au jury", description: "Anticipation des questions frequentes du jury et preparation de reponses argumentees. Identification des points faibles de votre memoire et strategies de defense." },
  { title: "Script minute par minute", description: "Decoupage precis de votre intervention : chaque minute est planifiee avec le contenu a couvrir, les transitions et les temps de pause." },
  { title: "Formulations et expressions cles", description: "Redaction de phrases d'accroche, de transitions fluides et de formulations academiques qui donnent de la credibilite a votre discours." },
  { title: "Adaptation au temps imparti", description: "Calibrage precis de votre pitch pour respecter le temps de parole impose (10, 15 ou 20 minutes). Chaque mot compte." },
];

const faqs = [
  { question: "Quelle est la difference entre le pitch et le PowerPoint ?", answer: "Le PowerPoint est le support visuel (les slides). Le pitch est ce que vous dites a l'oral. Les deux sont complementaires. Nous pouvons creer les deux ou l'un des deux selon vos besoins." },
  { question: "Comment vais-je apprendre mon pitch ?", answer: "Nous vous livrons un script structure et naturel, facile a memoriser. Il ne s'agit pas d'apprendre par coeur mais de maitriser les idees cles et les enchainements. Nous incluons des conseils de memorisation." },
  { question: "Pouvez-vous m'aider a anticiper les questions du jury ?", answer: "Oui, c'est inclus dans notre prestation. Nous analysons votre memoire, identifions les points que le jury risque de questionner et preparons des reponses solides et argumentees." },
  { question: "Mon pitch sera-t-il personnalise ?", answer: "Entierement. Nous adaptons le ton, le vocabulaire et le niveau de detail a votre personnalite, votre domaine d'etude et les attentes specifiques de votre etablissement." },
  { question: "Quel est le delai ?", answer: "Comptez 3 a 5 jours pour un pitch complet avec anticipation des questions. En urgence, livraison possible sous 48h." },
  { question: "Quel est le tarif ?", answer: "Un pitch de soutenance complet avec preparation aux questions demarre a 120 euros. Le tarif varie selon la duree et la complexite. Devis gratuit sous 24h." },
];

export function PitchSoutenance() {
  return (
    <MemoireTemplate
      title="Pitch de Soutenance - Redaction Discours Oral Academique | Redacteur Memoire"
      metaDescription="Redaction professionnelle de votre pitch de soutenance. Script structure, preparation aux questions du jury, formulations academiques. Devis gratuit 24h."
      h1="Pitch de Soutenance convaincant"
      type="Soutenance"
      introduction={
        <>
          <p>
            Vous avez passe des semaines a rediger votre memoire. Il reste maintenant l'epreuve la plus stressante : <strong className="text-primary">convaincre le jury a l'oral</strong>. En 10 a 20 minutes, vous devez synthetiser des mois de travail et repondre aux questions avec assurance.
          </p>
          <p>
            Notre equipe redige votre <strong className="text-primary">pitch de soutenance sur mesure</strong> : un discours structure, fluide et percutant qui met en valeur les points forts de votre travail. Chaque phrase est calibree pour maintenir l'attention du jury et demontrer votre maitrise du sujet.
          </p>
          <p>
            Nous preparons egalement les <strong className="text-primary">reponses aux questions probables du jury</strong> en analysant les zones de votre memoire susceptibles d'etre interrogees. Vous arrivez le jour J avec confiance et serenite.
          </p>
        </>
      }
      services={services}
      faqs={faqs}
    />
  );
}
