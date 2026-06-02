import { useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, WhatsApp } from "lucide-react";
import { Link } from "wouter";

export function Contact() {
  useEffect(() => {
    document.title = "Contact — Rédacteur Rapport de Stage";
  }, []);

  return (
    <div>
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Contactez-nous</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Disponible du lundi au samedi. Réponse sous 24h.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Cards */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-background rounded-2xl p-8 border border-gray-100">
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Téléphone</h3>
                  <a href="tel:+33661956495" className="text-text-muted hover:text-secondary transition-colors">+33 06 61 95 64 95</a>
                  <p className="text-xs text-text-muted mt-2">Du lundi au samedi, 9h-19h</p>
                </div>

                <div className="bg-background rounded-2xl p-8 border border-gray-100">
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Email</h3>
                  <a href="mailto:redaction@redacteurmemoire.com" className="text-text-muted hover:text-secondary transition-colors break-all">redaction@redacteurmemoire.com</a>
                  <p className="text-xs text-text-muted mt-2">Réponse sous 24h</p>
                </div>

                <div className="bg-background rounded-2xl p-8 border border-gray-100">
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Adresse</h3>
                  <p className="text-text-muted">10 Rue Penthièvre</p>
                  <p className="text-text-muted">75008 Paris, France</p>
                </div>

                <div className="bg-background rounded-2xl p-8 border border-gray-100">
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Horaires</h3>
                  <p className="text-text-muted">Lundi - Vendredi : 9h - 19h</p>
                  <p className="text-text-muted">Samedi : 10h - 15h</p>
                  <p className="text-text-muted">Dimanche : Fermé</p>
                </div>
              </div>

              <div className="bg-background rounded-2xl p-8 border border-gray-100">
                <h3 className="font-display font-bold text-xl text-primary mb-4">WhatsApp</h3>
                <p className="text-text-muted mb-4">Le moyen le plus rapide pour une première prise de contact.</p>
                <a href="https://wa.me/33661956495?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour%20mon%20rapport%20de%20stage" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#22c55e] transition-colors">
                  💬 Ouvrir WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Sidebar - CTA */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-1">
              <div className="bg-primary rounded-2xl p-8 text-white sticky top-24">
                <h3 className="font-display font-bold text-2xl mb-4 text-secondary">Besoin d'un devis ?</h3>
                <p className="text-white/80 text-sm mb-6">Demandez un devis gratuit et personnalisé. Réponse sous 24h.</p>
                <Link href="/devis">
                  <a className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary-light transition-colors w-full justify-center">
                    <Send className="w-4 h-4" />
                    Devis gratuit
                  </a>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
