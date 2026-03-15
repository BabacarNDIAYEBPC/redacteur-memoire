import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, CheckCircle, Shield, Clock, GraduationCap, ArrowRight, MessageCircle } from "lucide-react";

interface MemoireTemplateProps {
  title: string;
  metaDescription: string;
  h1: string;
  type: string;
  introduction: React.ReactNode;
  services: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export function MemoireTemplate({ title, metaDescription, h1, type, introduction, services, faqs }: MemoireTemplateProps) {
  useEffect(() => {
    document.title = title;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    } else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = metaDescription;
      document.head.appendChild(m);
    }
  }, [title, metaDescription]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <BookOpen className="w-96 h-96 -translate-y-20 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 leading-tight"
          >
            {h1.split(type)[0]} <span className="text-secondary italic">{type}</span> {h1.split(type)[1]}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-white/80 max-w-2xl mx-auto"
          >
            Confiez la rédaction de votre {type.toLowerCase()} à des experts académiques.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 md:mt-8 flex justify-center gap-4"
          >
             <Link 
              href={`/contact?service=Rédaction ${type}`}
              className="px-6 md:px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-base md:text-lg text-center hover:bg-white hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Demander un devis gratuit
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-muted-foreground leading-relaxed">
          {introduction}
        </div>
      </section>

      {/* Nos Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            Nos services pour votre {type}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-16 text-center">
            Pourquoi nous choisir pour votre {type} ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Expertise Spécialisée</h3>
              <p className="text-white/70">Nos rédacteurs sont des experts diplômés dans votre domaine, garantissant un contenu pertinent et de haute qualité académique.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Respect des Délais</h3>
              <p className="text-white/70">Nous nous engageons à livrer votre document dans les temps impartis, même pour des demandes urgentes.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Zéro Plagiat</h3>
              <p className="text-white/70">Chaque rédaction est unique, originale et vérifiée par des logiciels anti-plagiat professionnels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-12 text-center">
            Questions Fréquentes
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-3">
                  <MessageCircle className="text-secondary flex-shrink-0 mt-1" size={20} />
                  {faq.question}
                </h3>
                <p className="text-muted-foreground ml-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 z-0" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Prêt à lancer votre {type} ?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Demandez votre devis gratuit dès aujourd'hui et recevez une proposition personnalisée.
          </p>
          <Link 
            href={`/contact?service=Rédaction ${type}`}
            className="inline-flex px-8 py-4 rounded-xl bg-secondary text-primary font-bold text-lg shadow-lg hover:bg-white transition-all duration-300 hover:-translate-y-1"
          >
            Obtenir un devis immédiat
          </Link>
        </div>
      </section>
    </Layout>
  );
}
