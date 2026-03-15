import { MemoireTemplate } from "./MemoireTemplate";

const services = [
  { title: "Simulation de soutenance", description: "Mise en situation reelle avec un expert qui joue le role du jury. Questions, interruptions, gestion du temps : vous etes prepare a tout." },
  { title: "Coaching posture et expression", description: "Travail sur la voix, le debit, le regard, la gestuelle et la posture. Les elements non-verbaux representent plus de 50% de l'impression que vous laissez au jury." },
  { title: "Gestion du stress et du trac", description: "Techniques de respiration, de recentrage et de visualisation pour maitriser votre stress le jour J. Approche pragmatique et adaptee aux etudiants." },
  { title: "Analyse et restructuration du discours", description: "Votre pitch existe deja mais manque d'impact ? Nous le retravaillons ensemble pour le rendre plus clair, plus fluide et plus convaincant." },
  { title: "Preparation aux questions difficiles", description: "Entrainement aux questions destabilisantes : limites de votre travail, choix methodologiques, biais d'analyse. Vous apprenez a repondre avec aplomb." },
  { title: "Seance de coaching personnalisee", description: "Session individuelle en visioconference avec un coach specialise. Retour detaille, axes d'amelioration concrets et plan d'action pour les jours restants." },
];

const faqs = [
  { question: "Comment se deroule une seance de coaching ?", answer: "La seance se fait en visioconference (Zoom, Google Meet ou WhatsApp). Elle dure environ 1 heure. Nous commencons par ecouter votre presentation, puis nous travaillons ensemble sur les points a ameliorer. Vous repartez avec des conseils actionables." },
  { question: "Combien de seances sont necessaires ?", answer: "Une seule seance suffit pour la plupart des etudiants. Si votre soutenance est dans plus d'une semaine, nous recommandons 2 seances : une pour le diagnostic et une pour la validation finale." },
  { question: "Le coaching est-il adapte a mon domaine ?", answer: "Oui. Nos coaches ont l'experience des soutenances dans de nombreux domaines : gestion, droit, sante, sciences humaines, ingenierie, etc. Nous adaptons nos conseils aux codes de votre discipline." },
  { question: "Je suis tres stresse a l'oral, pouvez-vous m'aider ?", answer: "C'est justement notre specialite. Le trac est normal et nous avons les outils pour le transformer en energie positive. Techniques de respiration, preparation mentale et mises en situation repetees font la difference." },
  { question: "Quel est le tarif du coaching ?", answer: "Une seance de coaching individuel demarre a 80 euros. Le pack 2 seances est a 140 euros. Contactez-nous pour un devis adapte a vos besoins." },
  { question: "Puis-je combiner coaching + pitch + PowerPoint ?", answer: "Absolument, c'est meme notre recommandation pour une preparation complete. Nous proposons des packs integres a tarif avantageux. Demandez-nous un devis global." },
];

export function CoachingSoutenance() {
  return (
    <MemoireTemplate
      title="Coaching de Soutenance - Preparation Orale Academique | Redacteur Memoire"
      metaDescription="Coaching personnalise pour votre soutenance. Simulation devant jury, gestion du stress, posture et expression orale. Seances en visioconference. Devis gratuit."
      h1="Coaching de Soutenance personnalise"
      type="Soutenance"
      introduction={
        <>
          <p>
            Rediger un bon memoire ne suffit pas. Le jour de la soutenance, c'est <strong className="text-primary">votre presence et votre assurance</strong> qui font la difference. Le jury evalue votre capacite a defendre votre travail, a argumenter et a garder votre calme sous pression.
          </p>
          <p>
            Notre <strong className="text-primary">coaching de soutenance</strong> vous prepare concretement : simulation d'oral devant un expert qui joue le role du jury, travail sur la voix et la posture, gestion du trac et anticipation des questions destabilisantes.
          </p>
          <p>
            Apres une seance de coaching, nos etudiants rapportent une <strong className="text-primary">reduction significative de leur stress</strong> et une nette amelioration de leur clarte d'expression. Vous arrivez le jour J avec un plan precis et la confiance necessaire pour impressionner le jury.
          </p>
        </>
      }
      services={services}
      faqs={faqs}
    />
  );
}
