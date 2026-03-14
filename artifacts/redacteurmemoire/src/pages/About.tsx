import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Award, Target, Users } from "lucide-react";
import { applySEO } from "@/lib/seo";

export function About() {
  applySEO("À Propos - Expert Rédaction Académique France | Rédacteur Mémoire", "Découvrez Rédacteur Mémoire, l'agence experte en accompagnement et rédaction universitaire en France. Notre histoire, nos valeurs et notre équipe.");
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            À <span className="text-secondary italic">Propos</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute inset-0 bg-secondary rounded-3xl translate-x-4 translate-y-4" />
              <img 
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="Portrait - Rédacteur Mémoire" 
                className="relative z-10 rounded-3xl w-full h-auto object-cover shadow-xl border-4 border-white"
              />
              {/* Fallback stock image */}
              {/* portrait professional man suit serious */}
            </motion.div>

            {/* Text Side */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-8"
            >
              <div>
                <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Notre Histoire</h2>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                  L'excellence académique à portée de main.
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Rédacteur Mémoire est né du constat simple que de nombreux étudiants, brillants dans leur domaine de compétence, rencontrent des difficultés face aux exigences rigides de la rédaction académique française.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 text-primary">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-primary mb-2">Expertise Confirmée</h4>
                    <p className="text-muted-foreground">Notre équipe est composée exclusivement de rédacteurs diplômés (Master minimum) issus des meilleures universités francophones.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 text-primary">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-primary mb-2">Méthodologie Rigoureuse</h4>
                    <p className="text-muted-foreground">Nous respectons scrupuleusement les consignes de votre établissement et les normes bibliographiques (APA, Vancouver, etc.).</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 text-primary">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-primary mb-2">Accompagnement Humain</h4>
                    <p className="text-muted-foreground">Au-delà de la rédaction, nous vous offrons un véritable coaching pour vous préparer à la soutenance.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
