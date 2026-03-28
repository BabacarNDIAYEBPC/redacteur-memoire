import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, CheckCircle, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { applySEO } from "@/lib/seo";

const COUNTRIES = [
  { code: "FR", flag: "🇫🇷", name: "France", dial: "+33" },
  { code: "BE", flag: "🇧🇪", name: "Belgique", dial: "+32" },
  { code: "CH", flag: "🇨🇭", name: "Suisse", dial: "+41" },
  { code: "LU", flag: "🇱🇺", name: "Luxembourg", dial: "+352" },
  { code: "MC", flag: "🇲🇨", name: "Monaco", dial: "+377" },
  { code: "CA", flag: "🇨🇦", name: "Canada", dial: "+1" },
  { code: "MA", flag: "🇲🇦", name: "Maroc", dial: "+212" },
  { code: "DZ", flag: "🇩🇿", name: "Algérie", dial: "+213" },
  { code: "TN", flag: "🇹🇳", name: "Tunisie", dial: "+216" },
  { code: "SN", flag: "🇸🇳", name: "Sénégal", dial: "+221" },
  { code: "CI", flag: "🇨🇮", name: "Côte d'Ivoire", dial: "+225" },
  { code: "CM", flag: "🇨🇲", name: "Cameroun", dial: "+237" },
  { code: "MG", flag: "🇲🇬", name: "Madagascar", dial: "+261" },
  { code: "MU", flag: "🇲🇺", name: "Maurice", dial: "+230" },
  { code: "RE", flag: "🇷🇪", name: "La Réunion", dial: "+262" },
  { code: "GP", flag: "🇬🇵", name: "Guadeloupe", dial: "+590" },
  { code: "MQ", flag: "🇲🇶", name: "Martinique", dial: "+596" },
  { code: "GF", flag: "🇬🇫", name: "Guyane", dial: "+594" },
  { code: "GB", flag: "🇬🇧", name: "Royaume-Uni", dial: "+44" },
  { code: "DE", flag: "🇩🇪", name: "Allemagne", dial: "+49" },
  { code: "ES", flag: "🇪🇸", name: "Espagne", dial: "+34" },
  { code: "IT", flag: "🇮🇹", name: "Italie", dial: "+39" },
  { code: "PT", flag: "🇵🇹", name: "Portugal", dial: "+351" },
  { code: "NL", flag: "🇳🇱", name: "Pays-Bas", dial: "+31" },
  { code: "SE", flag: "🇸🇪", name: "Suède", dial: "+46" },
  { code: "NO", flag: "🇳🇴", name: "Norvège", dial: "+47" },
  { code: "DK", flag: "🇩🇰", name: "Danemark", dial: "+45" },
  { code: "FI", flag: "🇫🇮", name: "Finlande", dial: "+358" },
  { code: "PL", flag: "🇵🇱", name: "Pologne", dial: "+48" },
  { code: "RO", flag: "🇷🇴", name: "Roumanie", dial: "+40" },
  { code: "GR", flag: "🇬🇷", name: "Grèce", dial: "+30" },
  { code: "AT", flag: "🇦🇹", name: "Autriche", dial: "+43" },
  { code: "CZ", flag: "🇨🇿", name: "Tchéquie", dial: "+420" },
  { code: "HU", flag: "🇭🇺", name: "Hongrie", dial: "+36" },
  { code: "TR", flag: "🇹🇷", name: "Turquie", dial: "+90" },
  { code: "RU", flag: "🇷🇺", name: "Russie", dial: "+7" },
  { code: "UA", flag: "🇺🇦", name: "Ukraine", dial: "+380" },
  { code: "US", flag: "🇺🇸", name: "États-Unis", dial: "+1" },
  { code: "MX", flag: "🇲🇽", name: "Mexique", dial: "+52" },
  { code: "BR", flag: "🇧🇷", name: "Brésil", dial: "+55" },
  { code: "AR", flag: "🇦🇷", name: "Argentine", dial: "+54" },
  { code: "CO", flag: "🇨🇴", name: "Colombie", dial: "+57" },
  { code: "PE", flag: "🇵🇪", name: "Pérou", dial: "+51" },
  { code: "CL", flag: "🇨🇱", name: "Chili", dial: "+56" },
  { code: "VE", flag: "🇻🇪", name: "Venezuela", dial: "+58" },
  { code: "EG", flag: "🇪🇬", name: "Égypte", dial: "+20" },
  { code: "NG", flag: "🇳🇬", name: "Nigéria", dial: "+234" },
  { code: "GH", flag: "🇬🇭", name: "Ghana", dial: "+233" },
  { code: "KE", flag: "🇰🇪", name: "Kenya", dial: "+254" },
  { code: "ET", flag: "🇪🇹", name: "Éthiopie", dial: "+251" },
  { code: "ZA", flag: "🇿🇦", name: "Afrique du Sud", dial: "+27" },
  { code: "TZ", flag: "🇹🇿", name: "Tanzanie", dial: "+255" },
  { code: "UG", flag: "🇺🇬", name: "Ouganda", dial: "+256" },
  { code: "CD", flag: "🇨🇩", name: "RD Congo", dial: "+243" },
  { code: "CG", flag: "🇨🇬", name: "Congo", dial: "+242" },
  { code: "GA", flag: "🇬🇦", name: "Gabon", dial: "+241" },
  { code: "BF", flag: "🇧🇫", name: "Burkina Faso", dial: "+226" },
  { code: "ML", flag: "🇲🇱", name: "Mali", dial: "+223" },
  { code: "GN", flag: "🇬🇳", name: "Guinée", dial: "+224" },
  { code: "BJ", flag: "🇧🇯", name: "Bénin", dial: "+229" },
  { code: "TG", flag: "🇹🇬", name: "Togo", dial: "+228" },
  { code: "NE", flag: "🇳🇪", name: "Niger", dial: "+227" },
  { code: "TD", flag: "🇹🇩", name: "Tchad", dial: "+235" },
  { code: "MR", flag: "🇲🇷", name: "Mauritanie", dial: "+222" },
  { code: "GM", flag: "🇬🇲", name: "Gambie", dial: "+220" },
  { code: "GW", flag: "🇬🇼", name: "Guinée-Bissau", dial: "+245" },
  { code: "SL", flag: "🇸🇱", name: "Sierra Leone", dial: "+232" },
  { code: "LR", flag: "🇱🇷", name: "Libéria", dial: "+231" },
  { code: "CV", flag: "🇨🇻", name: "Cap-Vert", dial: "+238" },
  { code: "ST", flag: "🇸🇹", name: "São Tomé", dial: "+239" },
  { code: "GQ", flag: "🇬🇶", name: "Guinée Équatoriale", dial: "+240" },
  { code: "CF", flag: "🇨🇫", name: "Centrafrique", dial: "+236" },
  { code: "AO", flag: "🇦🇴", name: "Angola", dial: "+244" },
  { code: "MZ", flag: "🇲🇿", name: "Mozambique", dial: "+258" },
  { code: "ZM", flag: "🇿🇲", name: "Zambie", dial: "+260" },
  { code: "ZW", flag: "🇿🇼", name: "Zimbabwe", dial: "+263" },
  { code: "BW", flag: "🇧🇼", name: "Botswana", dial: "+267" },
  { code: "NA", flag: "🇳🇦", name: "Namibie", dial: "+264" },
  { code: "LS", flag: "🇱🇸", name: "Lesotho", dial: "+266" },
  { code: "SZ", flag: "🇸🇿", name: "Eswatini", dial: "+268" },
  { code: "MWI", flag: "🇲🇼", name: "Malawi", dial: "+265" },
  { code: "RW", flag: "🇷🇼", name: "Rwanda", dial: "+250" },
  { code: "BI", flag: "🇧🇮", name: "Burundi", dial: "+257" },
  { code: "DJ", flag: "🇩🇯", name: "Djibouti", dial: "+253" },
  { code: "SO", flag: "🇸🇴", name: "Somalie", dial: "+252" },
  { code: "ER", flag: "🇪🇷", name: "Érythrée", dial: "+291" },
  { code: "SD", flag: "🇸🇩", name: "Soudan", dial: "+249" },
  { code: "SS", flag: "🇸🇸", name: "Soudan du Sud", dial: "+211" },
  { code: "LY", flag: "🇱🇾", name: "Libye", dial: "+218" },
  { code: "MR2", flag: "🇲🇦", name: "Mauritanie", dial: "+222" },
  { code: "CN", flag: "🇨🇳", name: "Chine", dial: "+86" },
  { code: "JP", flag: "🇯🇵", name: "Japon", dial: "+81" },
  { code: "KR", flag: "🇰🇷", name: "Corée du Sud", dial: "+82" },
  { code: "IN", flag: "🇮🇳", name: "Inde", dial: "+91" },
  { code: "PK", flag: "🇵🇰", name: "Pakistan", dial: "+92" },
  { code: "BD", flag: "🇧🇩", name: "Bangladesh", dial: "+880" },
  { code: "ID", flag: "🇮🇩", name: "Indonésie", dial: "+62" },
  { code: "PH", flag: "🇵🇭", name: "Philippines", dial: "+63" },
  { code: "VN", flag: "🇻🇳", name: "Vietnam", dial: "+84" },
  { code: "TH", flag: "🇹🇭", name: "Thaïlande", dial: "+66" },
  { code: "MY", flag: "🇲🇾", name: "Malaisie", dial: "+60" },
  { code: "SG", flag: "🇸🇬", name: "Singapour", dial: "+65" },
  { code: "AU", flag: "🇦🇺", name: "Australie", dial: "+61" },
  { code: "NZ", flag: "🇳🇿", name: "Nouvelle-Zélande", dial: "+64" },
  { code: "SA", flag: "🇸🇦", name: "Arabie Saoudite", dial: "+966" },
  { code: "AE", flag: "🇦🇪", name: "Émirats Arabes Unis", dial: "+971" },
  { code: "QA", flag: "🇶🇦", name: "Qatar", dial: "+974" },
  { code: "KW", flag: "🇰🇼", name: "Koweït", dial: "+965" },
  { code: "BH", flag: "🇧🇭", name: "Bahreïn", dial: "+973" },
  { code: "OM", flag: "🇴🇲", name: "Oman", dial: "+968" },
  { code: "IL", flag: "🇮🇱", name: "Israël", dial: "+972" },
  { code: "JO", flag: "🇯🇴", name: "Jordanie", dial: "+962" },
  { code: "LB", flag: "🇱🇧", name: "Liban", dial: "+961" },
  { code: "IQ", flag: "🇮🇶", name: "Irak", dial: "+964" },
  { code: "IR", flag: "🇮🇷", name: "Iran", dial: "+98" },
  { code: "AF", flag: "🇦🇫", name: "Afghanistan", dial: "+93" },
  { code: "NP", flag: "🇳🇵", name: "Népal", dial: "+977" },
  { code: "LK", flag: "🇱🇰", name: "Sri Lanka", dial: "+94" },
  { code: "MM", flag: "🇲🇲", name: "Myanmar", dial: "+95" },
  { code: "KH", flag: "🇰🇭", name: "Cambodge", dial: "+855" },
  { code: "LA", flag: "🇱🇦", name: "Laos", dial: "+856" },
  { code: "HT", flag: "🇭🇹", name: "Haïti", dial: "+509" },
  { code: "CU", flag: "🇨🇺", name: "Cuba", dial: "+53" },
  { code: "DO", flag: "🇩🇴", name: "Rép. Dominicaine", dial: "+1809" },
  { code: "JM", flag: "🇯🇲", name: "Jamaïque", dial: "+1876" },
  { code: "TT", flag: "🇹🇹", name: "Trinidad et Tobago", dial: "+1868" },
  { code: "GT", flag: "🇬🇹", name: "Guatemala", dial: "+502" },
  { code: "HN", flag: "🇭🇳", name: "Honduras", dial: "+504" },
  { code: "SV", flag: "🇸🇻", name: "El Salvador", dial: "+503" },
  { code: "NI", flag: "🇳🇮", name: "Nicaragua", dial: "+505" },
  { code: "CR", flag: "🇨🇷", name: "Costa Rica", dial: "+506" },
  { code: "PA", flag: "🇵🇦", name: "Panama", dial: "+507" },
  { code: "EC", flag: "🇪🇨", name: "Équateur", dial: "+593" },
  { code: "BO", flag: "🇧🇴", name: "Bolivie", dial: "+591" },
  { code: "PY", flag: "🇵🇾", name: "Paraguay", dial: "+595" },
  { code: "UY", flag: "🇺🇾", name: "Uruguay", dial: "+598" },
  { code: "GY", flag: "🇬🇾", name: "Guyana", dial: "+592" },
  { code: "SR", flag: "🇸🇷", name: "Suriname", dial: "+597" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
  service: z.string().optional(),
  pages: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  applySEO(
    "Demande de Devis Gratuit - Rédaction Mémoire, Thèse, VAE | Rédacteur Mémoire",
    "Demandez votre devis gratuit pour la rédaction de votre mémoire, thèse ou rapport. Réponse rapide et confidentielle sous 24h. Service disponible en France, Belgique, Suisse, Luxembourg, Canada, USA, Monaco, Guadeloupe, Martinique, Guyane, Côte d'Ivoire, Mali, Guinée.",
    "/contact"
  );
  const { toast } = useToast();
  const [formSent, setFormSent] = useState(false);
  const [wantsCallback, setWantsCallback] = useState(false);
  const [defaultService, setDefaultService] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setShowCountryDropdown(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam) setDefaultService(serviceParam);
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
    if (defaultService) setValue("service", defaultService);
  }, [defaultService, setValue]);

  useEffect(() => {
    setValue("phone", phoneNumber ? `${selectedCountry.dial} ${phoneNumber}` : "");
  }, [phoneNumber, selectedCountry, setValue]);

  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (data: ContactFormValues) => {
    setIsSending(true);
    try {
      const fullData = {
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        subject: data.subject || undefined,
        message: wantsCallback
          ? `[📞 DEMANDE DE RAPPEL TÉLÉPHONIQUE]\n\n${data.message}`
          : data.message,
        service: data.service || undefined,
      };
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullData),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setFormSent(true);
      reset();
      setPhoneNumber("");
    } catch (err) {
      console.error("Contact form error:", err);
      toast({
        title: "Erreur d'envoi",
        description: "Une erreur est survenue. Veuillez réessayer ou nous contacter par WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-12 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4"
          >
            Demande de <span className="text-secondary italic">Devis</span>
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

      {/* Image + Info Banner */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left: Handshake photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="h-full rounded-3xl overflow-hidden shadow-xl relative min-h-[350px]">
                <img
                  src={`${import.meta.env.BASE_URL}images/handshake.png`}
                  alt="Collaboration et confiance - Rédacteur Mémoire"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl font-display font-bold mb-2" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>Une relation de confiance</h3>
                  <p className="text-white text-sm" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.7)" }}>Nous travaillons en totale transparence avec chaque étudiant pour garantir votre réussite.</p>
                </div>
              </div>
            </motion.div>

            {/* Right: Info block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col justify-center"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                Demandez votre devis <span className="text-secondary italic">gratuit</span>
              </h2>
              <p className="text-gray-600 text-base mb-8 leading-relaxed">
                Décrivez votre projet en quelques mots — notre équipe vous répond sous 24h avec une offre personnalisée et sans engagement.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-secondary flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">Devis gratuit et sans engagement</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-secondary flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">100% confidentiel — vos données sont protégées</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-secondary flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">Réponse garantie sous 24h</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-secondary flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">Rédacteurs experts Master & Doctorat</span>
                </div>
              </div>
              <div className="bg-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div className="bg-[#25D366] rounded-xl p-2.5 flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Préférez WhatsApp ?</p>
                  <a href="tel:+33661956495" className="text-lg font-bold text-primary">+33 6 61 95 64 95</a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full" />

                {formSent ? (
                  <div className="text-center py-8 relative z-10">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">Demande envoyée !</h3>
                    <p className="text-muted-foreground mb-4 text-sm">Nous avons bien reçu votre demande. Vous recevrez une confirmation par email dans quelques instants.</p>
                    {wantsCallback && (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-5 text-left">
                        <p className="text-amber-800 font-semibold text-sm flex items-center gap-2">
                          📞 Rappel téléphonique confirmé
                        </p>
                        <p className="text-amber-700 text-xs mt-1">
                          Nous vous rappellerons personnellement dans les 24h au numéro que vous avez fourni.
                          Assurez-vous d'être disponible.
                        </p>
                      </div>
                    )}
                    <a
                      href={`https://wa.me/33661956495`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] text-white font-bold rounded-xl shadow hover:bg-[#22c55e] transition-all mb-4"
                    >
                      <span>💬</span> Contacter sur WhatsApp
                    </a>
                    <br />
                    <button onClick={() => { setFormSent(false); setWantsCallback(false); }} className="text-sm text-muted-foreground hover:text-primary underline mt-2">
                      Envoyer une autre demande
                    </button>
                  </div>
                ) : (
                <>
                <h3 className="text-2xl font-display font-bold text-primary mb-6 relative z-10">
                  Demande de devis
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
                  {/* Nom & Prénom */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Prénom *</label>
                      <input
                        {...register("name")}
                        className={`w-full px-3 py-2.5 rounded-xl bg-gray-50 border text-sm ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all`}
                        placeholder="Jean"
                      />
                      {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Nom *</label>
                      <input
                        className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                        placeholder="Dupont"
                      />
                    </div>
                  </div>

                  {/* Téléphone avec sélecteur de pays */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Téléphone *</label>
                    <div ref={countryDropdownRef} className="relative">
                    <div className="flex rounded-xl border border-gray-200 bg-gray-50 focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 transition-all overflow-hidden">
                      {/* Country Selector */}
                      <button
                        type="button"
                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                        className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-100 border-r border-gray-200 hover:bg-gray-200 transition-colors flex-shrink-0 text-sm font-medium"
                      >
                        <span className="text-lg">{selectedCountry.flag}</span>
                        <span className="text-gray-600">{selectedCountry.dial}</span>
                        <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={e => setPhoneNumber(e.target.value)}
                        className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none"
                        placeholder="06 12 34 56 78"
                      />
                    </div>
                      {/* Dropdown — outside overflow-hidden */}
                      {showCountryDropdown && (
                        <div className="absolute top-full left-0 z-50 mt-1 w-80 bg-white border border-gray-200 rounded-xl shadow-xl">
                          <div className="p-2 border-b border-gray-100">
                            <input
                              type="text"
                              value={countrySearch}
                              onChange={e => setCountrySearch(e.target.value)}
                              placeholder="Rechercher un pays..."
                              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-secondary"
                              autoFocus
                            />
                          </div>
                          <div className="max-h-56 overflow-y-auto">
                            {COUNTRIES.filter(c =>
                              c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                              c.dial.includes(countrySearch)
                            ).map(c => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => { setSelectedCountry(c); setShowCountryDropdown(false); setCountrySearch(""); }}
                                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left text-sm"
                              >
                                <span className="text-lg">{c.flag}</span>
                                <span className="flex-1 font-medium text-gray-700">{c.name}</span>
                                <span className="text-gray-400 text-xs font-mono">{c.dial}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wide">E-mail *</label>
                    <input
                      type="email"
                      {...register("email")}
                      className={`w-full px-3 py-2.5 rounded-xl bg-gray-50 border text-sm ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all`}
                      placeholder="jean@exemple.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                  </div>

                  {/* Type de prestation */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Type de prestation *</label>
                    <select
                      {...register("service")}
                      className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    >
                      <option value="">Sélectionnez...</option>
                      <option value="Rédaction de Mémoire">Rédaction de Mémoire</option>
                      <option value="Aide à la Thèse">Aide à la Thèse</option>
                      <option value="TFE Infirmier">TFE Infirmier</option>
                      <option value="VAE">VAE (Validation des Acquis)</option>
                      <option value="Rapport de Stage">Rapport de Stage</option>
                      <option value="Article Scientifique">Article Scientifique</option>
                      <option value="Correction & Relecture">Correction & Relecture</option>
                      <option value="PowerPoint de Soutenance">PowerPoint de Soutenance</option>
                      <option value="Pitch de Soutenance">Pitch de Soutenance</option>
                      <option value="Coaching de Soutenance">Coaching de Soutenance</option>
                      <option value="Vérification Anti-plagiat">Vérification Anti-plagiat</option>
                      <option value="Reformulation">Reformulation / Paraphrase</option>
                      <option value="Traduction">Traduction Académique</option>
                      <option value="Autre">Autre demande</option>
                    </select>
                  </div>

                  {/* Nombre de pages */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Nombre de pages</label>
                    <input
                      {...register("pages")}
                      type="number"
                      min="1"
                      className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="Ex: 50"
                    />
                  </div>

                  {/* Votre demande */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Votre demande *</label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className={`w-full px-3 py-2.5 rounded-xl bg-gray-50 border text-sm ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none`}
                      placeholder="Décrivez votre projet, délai souhaité, contraintes particulières..."
                    />
                    {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
                  </div>

                  {/* Rappel téléphonique */}
                  <div
                    onClick={() => setWantsCallback(!wantsCallback)}
                    className={`cursor-pointer flex items-start gap-3 p-3 rounded-xl border-2 transition-all ${
                      wantsCallback
                        ? "border-secondary bg-secondary/10"
                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                    }`}
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border-2 transition-all ${
                      wantsCallback ? "bg-secondary border-secondary" : "border-gray-300 bg-white"
                    }`}>
                      {wantsCallback && <span className="text-white text-[10px] font-bold">✓</span>}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">📞 Je souhaite être rappelé(e)</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Nous vous contacterons personnellement dans les 24h pour répondre à toutes vos questions.
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || isSending}
                    className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting || isSending ? "Envoi en cours..." : (
                      <><Send size={16} /> Envoyer ma demande</>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Vos données sont confidentielles et ne seront jamais partagées.
                  </p>
                </form>
                </>
                )}
              </div>
            </motion.div>

            {/* Right: Horaires + Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-6"
            >
              {/* Horaires */}
              <div className="bg-primary text-white p-6 rounded-3xl shadow-lg">
                <div className="flex items-center gap-2 mb-5">
                  <Clock size={20} className="text-secondary" />
                  <h3 className="text-xl font-display font-bold">Horaire</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold text-secondary">Du Lundi au Vendredi :</p>
                    <p className="text-white/80">De 9H à 19H</p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary">Samedi :</p>
                    <p className="text-white/80">De 10H à 15H</p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary">Dimanche :</p>
                    <p className="text-white/50 italic">Fermé</p>
                  </div>
                </div>
              </div>

              {/* Contacts */}
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 space-y-4">
                <h3 className="text-xl font-display font-bold text-primary">Contacts</h3>
                <a href="tel:+33661956495" className="flex items-start gap-3 group">
                  <Phone size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground group-hover:text-secondary transition-colors">+33 06 61 95 64 95</span>
                </a>
                <a href="mailto:redaction@redacteurmemoire.com" className="flex items-start gap-3 group">
                  <Mail size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground group-hover:text-secondary transition-colors break-all">redaction@redacteurmemoire.com</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">10 Rue Penthièvre<br/>Paris 75008</span>
                </div>
                {/* WhatsApp direct */}
                <a
                  href="https://wa.me/33661956495?text=Bonjour%2C%20je%20souhaite%20un%20devis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl text-sm font-bold hover:bg-[#22c55e] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  Contacter sur WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
