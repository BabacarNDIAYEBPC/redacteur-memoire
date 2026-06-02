import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Send } from "lucide-react";
import { Link } from "wouter";

export function FAQ() {
  useEffect(() => {
    document.title = "FAQ — Rédacteur Rapport de Stage";
  }, []);

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Quels niveaux d'études couvrez-vous ?", a: "Nous rédigeons des rapports de stage pour tous les niveaux : BTS, BUT, Licence (L1, L2, L3), Master (M1, M2), MBA, et Doctorat. Chaque document est adapté aux exigences spécifiques de votre formation et de votre établissement." },
    { q: "Quel est le délai de livraison ?", a: "Standard : 7-10 jours ouvrés. Express : 3-5 jours (sujet à disponibilité). Pour les délais très courts (48h), nous étudions chaque cas au cas par cas." },
    { q: "Mon rapport sera-t-il unique et personnalisé ?", a: "Absolument. Chaque rapport est rédigé sur mesure à partir de vos informations. Nous vérifions chaque document avec un outil anti-plagiat, et nous ne revendons jamais un rapport." },
    { q: "Puis-je demander des modifications après livraison ?", a: "Oui, 2 cycles de modifications sont inclus dans tous nos forfaits. Si vous avez besoin de modifications supplémentaires, nous proposons des options de révision à tarif préférentiel." },
    { q: "Comment garantissez-vous la confidentialité ?", a: "Nous signons un NDA (accord de confidentialité) avec chaque client. Vos données sont anonymisées, nos serveurs sont sécurisés, et vos échanges sont chiffrés. Votre identité et celle de votre entreprise ne sont jamais divulguées." },
    { q: "Quels sont les tarifs ?", a: "Les tarifs varient selon le niveau d'études, le nombre de pages et le délai. À titre indicatif : rédaction complète à partir de 450€, correction à partir de 180€, structuration à partir de 200€. Demandez un devis gratuit pour un prix précis." },
    { q: "Comment se passe le paiement ?", a: "Un acompte de 50% est demandé au lancement du projet. Le solde est payable à la livraison. Paiement par virement bancaire, CB sécurisée, ou PayPal. Facture fournie." },
    { q: "Puis-je vous contacter par WhatsApp ?", a: "Oui, nous sommes joignables sur WhatsApp au 06 61 95 64 95. C'est souvent le moyen le plus rapide pour une première prise de contact." },
    { q: "Que se passe-t-il si je ne suis pas satisfait ?", a: "Si après les 2 cycles de modifications vous n'êtes toujours pas satisfait, nous discutons d'une solution adaptée : révision approfondie, remboursement partiel selon les cas. Votre satisfaction est notre priorité." },
    { q: "Rédigez-vous aussi des mémoires et des thèses ?", a: "Oui. Rédacteur Rapport de Stage fait partie du groupe Rédacteur Mémoire, qui couvre aussi les mémoires, thèses, TFE, VAE, articles scientifiques et powerpoints de soutenance." },
  ];

  return (
    <div>
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Questions fréquentes</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Tout ce que vous devez savoir avant de commander</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-background rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-display font-bold text-primary pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-secondary flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
                </button>
                {openIndex === i && (
                  <div id={`faq-answer-${i}`} className="px-5 pb-5 text-text-muted text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-text-muted mb-4">Vous ne trouvez pas votre réponse ?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors">
              <Send className="w-4 h-4" />
              Contactez-nous
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
