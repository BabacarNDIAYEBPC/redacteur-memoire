import { useEffect } from "react";
import { motion } from "framer-motion";
import { Award, Users, FileText, Shield, Clock, GraduationCap } from "lucide-react";

export function APropos() {
  useEffect(() => {
    document.title = "À Propos — Rédacteur Rapport de Stage";
  }, []);

  const stats = [
    { icon: FileText, value: "2 500+", label: "Rapports rédigés" },
    { icon: Users, value: "98%", label: "Clients satisfaits" },
    { icon: Award, value: "10", label: "Années d'expérience" },
    { icon: GraduationCap, value: "50+", label: "Disciplines couvertes" },
  ];

  return (
    <div>
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">À propos de nous</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Une expertise académique au service de votre réussite</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="font-display text-3xl font-bold text-primary mb-6">Qui sommes-nous ?</h2>
            <p className="text-text-muted leading-relaxed mb-4">
              Rédacteur Rapport de Stage est une division spécialisée du groupe Rédacteur Mémoire, crée en 2015 pour répondre à la demande croissante d'accompagnement dans la rédaction de rapports de stage.
            </p>
            <p className="text-text-muted leading-relaxed mb-4">
              Notre équipe est composée de docteurs, de chercheurs et de professionnels de l'écriture académique, tous rigoureusement sélectionnés pour leur expertise dans leur domaine respectif. Nous couvrons plus de 50 disciplines, du droit à la médecine, en passant par le marketing, la finance et les sciences sociales.
            </p>
            <p className="text-text-muted leading-relaxed">
              Notre mission est simple : transformer votre expérience professionnelle en un document académique de haut niveau, structuré, analytique et conforme aux attentes de votre jury. Nous croyons que chaque étudiant mérite un accompagnement de qualité, dans le respect absolu de la confidentialité.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="font-display text-3xl font-bold text-primary mb-6">Nos valeurs</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-background rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-lg text-primary mb-2">Confidentialité</h3>
                <p className="text-text-muted text-sm">Votre identité, celle de votre entreprise et le contenu de votre rapport sont protégés par un NDA et des protocoles de sécurité stricts.</p>
              </div>
              <div className="bg-background rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-lg text-primary mb-2">Excellence</h3>
                <p className="text-text-muted text-sm">Chaque rapport est relu, vérifié anti-plagiat, et validé par un second rédacteur avant livraison.</p>
              </div>
              <div className="bg-background rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-lg text-primary mb-2">Réactivité</h3>
                <p className="text-text-muted text-sm">Réponse sous 24h, délais courts respectés, suivi personnalisé tout au long du projet.</p>
              </div>
              <div className="bg-background rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center mb-3">
                  <GraduationCap className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-lg text-primary mb-2">Pédagogie</h3>
                <p className="text-text-muted text-sm">Nous expliquons notre méthodologie, vous impliquons dans les choix, et vous livrons un document dont vous pourrez réutiliser la structure.</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl font-bold text-primary mb-6">Chiffres clés</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-primary rounded-xl p-6 text-center text-white">
                  <stat.icon className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <p className="font-display text-3xl font-bold text-secondary mb-1">{stat.value}</p>
                  <p className="text-white/70 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
