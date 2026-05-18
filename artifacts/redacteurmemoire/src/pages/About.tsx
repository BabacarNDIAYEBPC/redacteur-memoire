import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Award, Target, Users, GraduationCap, MapPin, Clock, BookOpen, CheckCircle, Linkedin, Star, ExternalLink } from "lucide-react";
import { applySEO } from "@/lib/seo";

export function About() {
  applySEO("À Propos - Babacar NDIAYE, Expert Rédaction Académique | Rédacteur Mémoire", "Découvrez Babacar NDIAYE, rédacteur expert diplômé ESC Clermont-Ferrand, auteur publié aux Éditions universitaires européennes. 4,8/5 sur 152 avis Google.", "/a-propos");
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4"
          >
            Qui suis-<span className="text-secondary italic">je ?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Rédacteur expert, passionné par la réussite académique de chaque étudiant.
          </motion.p>
        </div>
      </section>

      {/* Section Qui suis-je */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Photo + signature */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-secondary rounded-3xl translate-x-4 translate-y-4" />
                <div className="relative z-10 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-primary to-primary/80" style={{minHeight: "400px"}}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/babacar.webp`}
                    alt="Babacar NDIAYE - Rédacteur Mémoire Expert"
                    className="w-full h-full object-cover object-top"
                    style={{minHeight: "400px"}}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="font-display font-bold text-xl">Babacar NDIAYE</p>
                    <p className="text-white/80 text-sm">Rédacteur Expert · Master 2 PGE</p>
                  </div>
                </div>
                <div className="absolute -bottom-5 -right-5 z-20 bg-secondary text-primary font-bold px-4 py-2 rounded-xl shadow-lg text-sm">
                  +8 ans d'expérience
                </div>
              </div>
              <div className="mt-12 flex items-center gap-4">
                <img
                  src={`${import.meta.env.BASE_URL}images/signature.png`}
                  alt="Signature Babacar NDIAYE"
                  className="h-12 opacity-80 brightness-0"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-3 justify-center">
                {[
                  { icon: <MapPin className="w-3.5 h-3.5" />, label: "Canet-en-Roussillon" },
                  { icon: <GraduationCap className="w-3.5 h-3.5" />, label: "Master 2 PGE, ESC Clermont" },
                  { icon: <Clock className="w-3.5 h-3.5" />, label: "Disponible 7j/7" },
                ].map((tag, i) => (
                  <span key={i} className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-primary/5 text-primary rounded-full border border-primary/10">
                    {tag.icon} {tag.label}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Texte / Q&A */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Présentation</p>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
                  Babacar NDIAYE, 36 ans
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Après une classe préparatoire HEC option scientifique, j'ai intégré l'ESC Clermont-Ferrand où je suis diplômé d'un <strong>Master 2 PGE (Programme Grande École)</strong>. Depuis Canet-en-Roussillon, je me charge de la rédaction de votre mémoire dans les moindres détails.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  {
                    q: "Depuis combien de temps exercez-vous ce métier ?",
                    a: "Je fais ce métier de rédacteur depuis bientôt 8 ans, avec plus de 500 travaux réalisés et des centaines d'étudiants accompagnés jusqu'à la soutenance."
                  },
                  {
                    q: "Quels types de mémoires rédigez-vous ?",
                    a: "Je rédige tous types de mémoires : scientifique, universitaire, professionnel. Également des VAE, TFE infirmier, rapports de stage, thèses doctorales tous domaines, devoirs et dissertations pour les étudiants."
                  },
                  {
                    q: "Travaillez-vous sur tous les domaines ?",
                    a: "Je rédige pour tous les domaines : Économie, Finance, Marketing, Commerce, Géopolitique, Géographie, Éducateurs spécialisés, Sociologie, Psychologie, Droit, Sciences."
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-gray-50 rounded-2xl p-5 border border-gray-100"
                  >
                    <p className="font-bold text-primary mb-2 flex items-start gap-2">
                      <span className="text-secondary mt-0.5">❓</span>
                      {item.q}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed pl-6">{item.a}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "+500", label: "Travaux rédigés" },
              { value: "4,8/5", label: "152 avis Google" },
              { value: "16 000", label: "Abonnés YouTube" },
              { value: "< 5%", label: "Taux de plagiat" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-white/70 text-sm uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parcours & Réseaux */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              src={`${import.meta.env.BASE_URL}images/portrait-fondateur.webp`}
              alt="Babacar NDIAYE — Rédacteur académique, auteur publié"
              className="w-full max-w-md mx-auto rounded-3xl shadow-2xl object-cover"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Parcours</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Un parcours académique solide</h2>
              <ul className="space-y-3 mb-6 text-muted-foreground">
                <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" /><span><strong className="text-primary">Classe préparatoire HEC</strong> — option scientifique</span></li>
                <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" /><span><strong className="text-primary">Master 2 PGE</strong> — ESC Clermont-Ferrand</span></li>
                <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" /><span><strong className="text-primary">Auteur publié</strong> — Éditions universitaires européennes</span></li>
                <li className="flex gap-3"><CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" /><span><strong className="text-primary">+8 ans d'expérience</strong> · 500+ étudiants accompagnés</span></li>
              </ul>
              <a
                href="https://www.linkedin.com/in/babacar-ndiaye-m"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0A66C2] text-white font-bold hover:bg-[#004182] transition-colors"
              >
                <Linkedin className="w-5 h-5" /> Voir le parcours complet sur LinkedIn
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ouvrages publiés */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-3">
              <BookOpen className="w-4 h-4" /> Auteur publié
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-3">Deux ouvrages méthodologiques publiés</h2>
            <p className="text-muted-foreground">Éditions universitaires européennes — disponibles chez Cultura, Decitre et LesLibraires.ca</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-secondary transition-all"
            >
              <div className="w-16 h-20 mb-4 rounded-md bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
                <BookOpen className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-display font-bold text-xl text-primary mb-2 leading-snug">Guide du mémoire</h3>
              <p className="text-sm text-muted-foreground mb-1">Méthodologie de la recherche</p>
              <p className="text-xs text-muted-foreground mb-4">ISBN : 9783639547498</p>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-secondary group-hover:gap-2 transition-all">Disponible sur LesLibraires.ca <ExternalLink className="w-3.5 h-3.5" /></span>
            </a>
            <a
              href="https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-secondary transition-all"
            >
              <div className="w-16 h-20 mb-4 rounded-md bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
                <BookOpen className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-display font-bold text-xl text-primary mb-2 leading-snug">Méthodes de recherche scientifique</h3>
              <p className="text-sm text-muted-foreground mb-1">Éditions universitaires européennes</p>
              <p className="text-xs text-muted-foreground mb-4">ISBN : 9783639609172</p>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-secondary group-hover:gap-2 transition-all">Disponible sur Decitre <ExternalLink className="w-3.5 h-3.5" /></span>
            </a>
          </div>
        </div>
      </section>

      {/* Preuves sociales */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl md:text-3xl font-display font-bold text-primary mb-10">Reconnu sur les plateformes de référence</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="https://share.google/z1XTitWV05ptcNxLu" target="_blank" rel="noopener noreferrer"
              className="block p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg border border-gray-100 transition-all text-center">
              <div className="flex justify-center mb-2">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}</div>
              <p className="text-2xl font-display font-bold text-primary">4,8 / 5</p>
              <p className="text-sm text-muted-foreground mt-1">152 avis Google ↗</p>
            </a>
            <a href="https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html" target="_blank" rel="noopener noreferrer"
              className="block p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg border border-gray-100 transition-all text-center">
              <div className="flex justify-center mb-2">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}</div>
              <p className="text-2xl font-display font-bold text-primary">4,9 / 5</p>
              <p className="text-sm text-muted-foreground mt-1">sur Superprof ↗</p>
            </a>
            <a href="https://www.youtube.com/@redacteurmemoire" target="_blank" rel="noopener noreferrer"
              className="block p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg border border-gray-100 transition-all text-center">
              <span className="text-red-600 font-bold text-3xl">▶</span>
              <p className="text-2xl font-display font-bold text-primary mt-1">16 000</p>
              <p className="text-sm text-muted-foreground mt-1">abonnés YouTube ↗</p>
            </a>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Mon engagement envers vous</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Award className="w-8 h-8 text-secondary" />, title: "Expertise Confirmée", desc: "Diplômé d'une Grande École, je maîtrise les normes universitaires françaises." },
              { icon: <Target className="w-8 h-8 text-secondary" />, title: "Méthodologie Rigoureuse", desc: "Respect des consignes et normes bibliographiques (APA, Vancouver, Chicago)." },
              { icon: <Users className="w-8 h-8 text-secondary" />, title: "Accompagnement Humain", desc: "Je vous accompagne jusqu'à la soutenance, pas seulement la rédaction." },
              { icon: <CheckCircle className="w-8 h-8 text-secondary" />, title: "0% de Plagiat", desc: "Chaque document est original et vérifié avec des outils anti-plagiat professionnels." },
            ].map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-4">{val.icon}</div>
                <h4 className="font-display font-bold text-primary mb-2">{val.title}</h4>
                <p className="text-sm text-muted-foreground">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
