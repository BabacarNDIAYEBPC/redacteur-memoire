import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, FileText, Pen, Shield, Clock, Award, BookOpen, Phone, Mail, Send, GraduationCap } from "lucide-react";

export function Home() {
  useEffect(() => {
    document.title = "Rédacteur Rapport de Stage — Rédaction & Coaching Premium | 06 61 95 64 95";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Rédaction professionnelle de rapports de stage (BTS, Licence, Master, Doctorat). Expertise académique, délais courts, confidentialité garantie.");
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 rounded-full text-secondary text-sm font-semibold mb-6">
                <Award className="w-4 h-4" />
                <span>Expertise académique depuis 2015</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Votre rapport de stage,
                <span className="text-secondary italic"> rédigé par des experts</span>
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
                Rapport de stage BTS, Licence, Master ou Doctorat — confiez la rédaction à des professionnels de l'académique. Confidentialité, délais courts et qualité garantie.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/devis">
                  <a className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors shadow-lg">
                    <Send className="w-5 h-5" />
                    Demander un devis
                  </a>
                </Link>
                <Link href="/services">
                  <a className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                    Voir nos services
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 mt-8 text-sm text-white/60">
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary" /> 100% confidentiel</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary" /> 24h réponse</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary" /> Satisfaction garantie</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center"><GraduationCap className="w-5 h-5 text-secondary" /></div>
                    <div>
                      <p className="text-white font-semibold text-sm">BTS, Licence, Master, Doctorat</p>
                      <p className="text-white/60 text-xs">Tous niveaux d'études</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center"><Clock className="w-5 h-5 text-secondary" /></div>
                    <div>
                      <p className="text-white font-semibold text-sm">Délais de 3 à 10 jours</p>
                      <p className="text-white/60 text-xs">Options express disponibles</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center"><Shield className="w-5 h-5 text-secondary" /></div>
                    <div>
                      <p className="text-white font-semibold text-sm">Confidentialité absolue</p>
                      <p className="text-white/60 text-xs">NDA et anonymat garanti</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center"><Pen className="w-5 h-5 text-secondary" /></div>
                    <div>
                      <p className="text-white font-semibold text-sm">Relecture & corrections</p>
                      <p className="text-white/60 text-xs">Modifications incluses</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">Nos services de rédaction</h2>
            <p className="text-text-muted max-w-2xl mx-auto">Un accompagnement complet pour chaque étape de votre rapport de stage</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FileText, title: "Rédaction complète", desc: "Nous rédigeons votre rapport de stage A à Z, de l'introduction à la conclusion, en respectant les normes académiques." },
              { icon: BookOpen, title: "Structuration", desc: "Élaboration d'un plan logique et cohérent : présentation, missions, analyse et bilan critique." },
              { icon: Pen, title: "Correction & relecture", desc: "Correction orthographique, syntaxique et stylistique. Vérification anti-plagiat." },
              { icon: Clock, title: "Révision urgente", desc: "Délais courts de 3 à 7 jours. Service express pour les deadlines imminentes." },
              { icon: Award, title: "Accompagnement méthodologique", desc: "Conseils sur le plan, la problématique, les entretiens et l'analyse des données." },
              { icon: Shield, title: "Confidentialité", desc: "NDA signé, données anonymisées, paiement sécurisé. Votre secret professionnel est préservé." },
            ].map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-background rounded-2xl p-8 border border-gray-100 hover:border-secondary/30 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-3">{service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">Prêt à déléguer votre rapport de stage ?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">Demandez un devis gratuit et personnalisé. Réponse sous 24h par email ou téléphone.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/devis">
              <a className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors">
                <Send className="w-5 h-5" />
                Devis gratuit
              </a>
            </Link>
            <a href="tel:+33661956495" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
              <Phone className="w-5 h-5" />
              06 61 95 64 95
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">Questions fréquentes</h2>
            <p className="text-text-muted">Tout ce que vous devez savoir avant de commander</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Quels niveaux d'études couvrez-vous ?", a: "Nous rédigeons des rapports de stage pour tous les niveaux : BTS, BUT, Licence, Master, MBA, et Doctorat." },
              { q: "Quel est le délai de livraison ?", a: "Standard : 7-10 jours. Express : 3-5 jours (sujet à disponibilité)." },
              { q: "Mon rapport sera-t-il unique ?", a: "Absolument. Chaque rapport est rédigé sur mesure, vérifié anti-plagiat, et ne sera jamais revendu." },
              { q: "Puis-je demander des modifications ?", a: "Oui, 2 cycles de modifications sont inclus dans tous nos forfaits." },
            ].map((item, i) => (
              <div key={i} className="bg-background rounded-xl p-6 border border-gray-100">
                <h3 className="font-display font-bold text-lg text-primary mb-2">{item.q}</h3>
                <p className="text-text-muted text-sm">{item.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq">
              <a className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-secondary-light transition-colors">
                Voir toutes les questions
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
