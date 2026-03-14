import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSendContactMessage } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { applySEO } from "@/lib/seo";

// Zod schema matching the ContactMessage OpenAPI schema
const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
  service: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  applySEO("Devis Gratuit - Aide Rédaction Académique | Rédacteur Mémoire", "Demandez votre devis gratuit pour la rédaction de votre mémoire, thèse ou rapport. Réponse rapide et confidentielle sous 24h.");
  const { toast } = useToast();
  // We use URLSearchParams to pre-fill the service if passed from another page
  const [defaultService, setDefaultService] = useState("");
  
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam) {
      setDefaultService(serviceParam);
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    if (defaultService) {
      setValue("service", defaultService);
    }
  }, [defaultService, setValue]);

  const contactMutation = useSendContactMessage({
    mutation: {
      onSuccess: () => {
        toast({
          title: "Message envoyé !",
          description: "Nous avons bien reçu votre demande. Nous vous répondrons dans les plus brefs délais.",
          variant: "default",
        });
        reset();
      },
      onError: (error) => {
        console.error("Contact error:", error);
        toast({
          title: "Erreur d'envoi",
          description: "Une erreur est survenue. Veuillez réessayer ou nous contacter directement par email.",
          variant: "destructive",
        });
      }
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    contactMutation.mutate({ data });
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Contactez-<span className="text-secondary italic">Nous</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Devis gratuit et confidentiel. Réponse sous 24h.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-8"
            >
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-display font-bold text-primary mb-8">Informations Directes</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-secondary flex-shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Email</h4>
                      <a href="mailto:redaction@redacteurmemoire.com" className="text-muted-foreground hover:text-secondary transition-colors">
                        redaction@redacteurmemoire.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-[#25D366] flex-shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">WhatsApp / Téléphone</h4>
                      <p className="text-muted-foreground">
                        +33 6 XX XX XX XX
                      </p>
                      <p className="text-xs text-gray-400 mt-1">Lun - Sam, 9h à 19h</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-secondary flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Zone d'intervention</h4>
                      <p className="text-muted-foreground">
                        France entière et pays francophones (100% en ligne)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-0" />
                
                <h3 className="text-2xl font-display font-bold text-primary mb-8 relative z-10">Envoyer un message</h3>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">Nom complet *</label>
                      <input
                        id="name"
                        {...register("name")}
                        className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all`}
                        placeholder="Jean Dupont"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">Email *</label>
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all`}
                        placeholder="jean@exemple.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground">Téléphone</label>
                      <input
                        id="phone"
                        {...register("phone")}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                        placeholder="+33 6 00 00 00 00"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-medium text-foreground">Service souhaité</label>
                      <select
                        id="service"
                        {...register("service")}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all appearance-none"
                      >
                        <option value="">Sélectionnez un service...</option>
                        <option value="Rédaction de Mémoire">Rédaction de Mémoire</option>
                        <option value="Aide à la Thèse">Aide à la Thèse</option>
                        <option value="Correction Simple">Correction Simple</option>
                        <option value="Vérification Anti-plagiat">Vérification Anti-plagiat</option>
                        <option value="Autre">Autre demande</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">Sujet / Domaine d'études</label>
                    <input
                      id="subject"
                      {...register("subject")}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="Ex: Droit des affaires, Marketing digital..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">Détails de votre projet *</label>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none`}
                      placeholder="Décrivez votre besoin (nombre de pages, délai souhaité, contraintes particulières...)"
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || contactMutation.isPending}
                    className="w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting || contactMutation.isPending ? (
                      "Envoi en cours..."
                    ) : (
                      <>Envoyer la demande <Send size={20} /></>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Vos données sont confidentielles et ne seront jamais partagées.
                  </p>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
