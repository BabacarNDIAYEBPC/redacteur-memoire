import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Send, Phone, Mail } from "lucide-react";

const devisSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(6, "Le téléphone est obligatoire"),
  niveau: z.string().min(1, "Sélectionnez un niveau"),
  pages: z.string().optional(),
  delai: z.string().optional(),
  message: z.string().min(10, "Décrivez votre projet en au moins 10 caractères"),
});

type DevisFormValues = z.infer<typeof devisSchema>;

export function Devis() {
  useEffect(() => {
    document.title = "Devis Gratuit — Rédacteur Rapport de Stage";
  }, []);

  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const renderedAtRef = useRef<number>(Date.now());

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DevisFormValues>({
    resolver: zodResolver(devisSchema),
  });

  const onSubmit = async (data: DevisFormValues) => {
    setIsSending(true);
    try {
      const fullData = {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        niveau: data.niveau,
        pages: data.pages || undefined,
        delai: data.delai || undefined,
        message: data.message,
        _hp: honeypot,
        _ts: renderedAtRef.current,
      };
      const res = await fetch("https://www.redacteurmemoire.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullData),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFormSent(true);
      reset();
    } catch (err) {
      console.error("Devis form error:", err);
      alert("Une erreur est survenue. Veuillez réessayer ou nous contacter par WhatsApp.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Demande de devis</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Devis gratuit et personnalisé. Réponse sous 24h.</p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-background rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-lg"
          >
            {formSent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-primary mb-2">Demande envoyée !</h3>
                <p className="text-text-muted mb-6">Nous avons bien reçu votre demande. Vous recevrez une réponse sous 24h.</p>
                <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] text-white font-bold rounded-xl hover:bg-[#22c55e] transition-all">
                  💬 Contacter sur WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Honeypot */}
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: "1px", height: "1px", overflow: "hidden" }}>
                  <label>Site web (ne pas remplir)
                    <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Prénom *</label>
                    <input {...register("firstName")} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.firstName ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary`} placeholder="Jean" />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Nom *</label>
                    <input {...register("lastName")} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.lastName ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary`} placeholder="Dupont" />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Email *</label>
                  <input type="email" {...register("email")} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary`} placeholder="jean@exemple.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Téléphone *</label>
                  <input type="tel" {...register("phone")} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary`} placeholder="+33 06 12 34 56 78" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Niveau d'études *</label>
                    <select {...register("niveau")} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.niveau ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary`}>
                      <option value="">Sélectionnez...</option>
                      <option value="BTS">BTS / BUT</option>
                      <option value="Licence">Licence</option>
                      <option value="Master">Master</option>
                      <option value="Doctorat">Doctorat</option>
                      <option value="MBA">MBA / Executive</option>
                      <option value="Autre">Autre</option>
                    </select>
                    {errors.niveau && <p className="text-red-500 text-xs mt-1">{errors.niveau.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Nombre de pages</label>
                    <input type="number" {...register("pages")} className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary" placeholder="Ex: 40" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Délai souhaité</label>
                  <select {...register("delai")} className="w-full px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-secondary">
                    <option value="">Sélectionnez...</option>
                    <option value="3-5">3-5 jours (Express)</option>
                    <option value="7-10">7-10 jours (Standard)</option>
                    <option value="15+">15 jours ou plus</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">Description du projet *</label>
                  <textarea {...register("message")} rows={5} className={`w-full px-3 py-2.5 rounded-xl bg-white border text-sm ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary resize-none`} placeholder="Décrivez votre stage, votre formation, les contraintes, les délais..." />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button type="submit" disabled={isSending} className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-light transition-all flex items-center justify-center gap-2 disabled:opacity-70">
                  {isSending ? "Envoi en cours..." : <><Send className="w-4 h-4" /> Envoyer ma demande</>}
                </button>

                <p className="text-center text-xs text-text-muted">
                  Vos données sont confidentielles et ne seront jamais partagées.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-text-muted mb-4">Vous préférez nous contacter directement ?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+33661956495" className="inline-flex items-center gap-2 px-6 py-3 bg-primary/5 text-primary font-semibold rounded-xl hover:bg-primary/10 transition-colors">
              <Phone className="w-4 h-4" /> 06 61 95 64 95
            </a>
            <a href="mailto:redaction@redacteurmemoire.com" className="inline-flex items-center gap-2 px-6 py-3 bg-primary/5 text-primary font-semibold rounded-xl hover:bg-primary/10 transition-colors">
              <Mail className="w-4 h-4" /> redaction@redacteurmemoire.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
