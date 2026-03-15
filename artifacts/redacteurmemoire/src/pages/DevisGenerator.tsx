import { useState, useRef, useEffect } from "react";
import { FileText, Download, RefreshCw, CheckCircle, Upload, Image, Wifi, WifiOff, Smartphone } from "lucide-react";
import { SignaturePad } from "@/components/ui/SignaturePad";

const API_BASE = import.meta.env.BASE_URL?.replace(/\/$/, "")
  ? `${window.location.origin}${import.meta.env.BASE_URL?.replace(/\/$/, "")}/api`
  : `${window.location.origin}/api`;

const SERVICES = [
  "Rédaction de mémoire de Master",
  "Rédaction de mémoire de Licence",
  "Rédaction de thèse de Doctorat",
  "Travail de Fin d'Études (TFE) infirmier",
  "Validation des Acquis de l'Expérience (VAE)",
  "Correction et relecture de mémoire",
  "Rédaction de rapport de stage",
  "Accompagnement soutenance",
];

export default function DevisGenerator() {
  const [type, setType] = useState<"devis" | "facture">("devis");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: SERVICES[0],
    description: "",
    pages: "50",
    unitPrice: "30",
    acompte: "",
    notes: "",
    number: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [clientSignature, setClientSignature] = useState<string | null>(null);
  const [companySignature, setCompanySignature] = useState<string | null>(null);
  const [companyStamp, setCompanyStamp] = useState<string | null>(null);
  const sigFileRef = useRef<HTMLInputElement>(null);
  const stampFileRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<"client" | "admin">("client");
  const [waStatus, setWaStatus] = useState<{ connected: boolean; hasQR: boolean; connecting: boolean } | null>(null);
  const [waQR, setWaQR] = useState<string | null>(null);

  useEffect(() => {
    const poll = async () => {
      try {
        const res = await fetch(`${API_BASE}/whatsapp/status`);
        const data = await res.json();
        setWaStatus(data);
        if (!data.connected && data.hasQR) {
          const qrRes = await fetch(`${API_BASE}/whatsapp/qr`);
          const qrData = await qrRes.json();
          setWaQR(qrData.qr || null);
        } else if (data.connected) {
          setWaQR(null);
        }
      } catch {}
    };
    poll();
    const interval = setInterval(poll, 5000);
    return () => clearInterval(interval);
  }, []);

  function loadImage(file: File, setter: (s: string) => void) {
    const reader = new FileReader();
    reader.onload = (e) => { if (e.target?.result) setter(e.target.result as string); };
    reader.readAsDataURL(file);
  }

  const totalHT = Number(form.pages) * Number(form.unitPrice);
  const acompteVal = form.acompte ? Number(form.acompte) : totalHT * 0.3;
  const solde = totalHT - acompteVal;

  function set(key: string, val: string) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function handleGenerate() {
    if (!form.name || !form.email) return;
    setLoading(true);
    setSuccess(false);
    try {
      const body = {
        type,
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        address: form.address || undefined,
        service: form.service,
        description: form.description || undefined,
        pages: Number(form.pages),
        unitPrice: Number(form.unitPrice),
        acompte: form.acompte ? Number(form.acompte) : undefined,
        notes: form.notes || undefined,
        number: form.number || undefined,
        clientSignature: clientSignature || undefined,
        companySignature: companySignature || undefined,
        companyStamp: companyStamp || undefined,
      };

      const res = await fetch(`${API_BASE}/devis`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Erreur serveur");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const docLabel = type === "facture" ? "Facture" : "Devis";
      a.href = url;
      a.download = `${docLabel}-${form.name.replace(/\s+/g, "_")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0f2862]/30 focus:border-[#0f2862] transition bg-white";
  const labelCls = "block text-xs font-semibold text-[#0f2862] mb-1 uppercase tracking-wide";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0f2862] to-[#1a3d8a] rounded-2xl p-8 mb-8 text-white flex items-center gap-5">
          <div className="bg-[#c8a951] rounded-xl p-3">
            <FileText size={28} className="text-white" />
          </div>
          <div>
            <p className="text-[#c8a951] text-xs font-semibold uppercase tracking-widest mb-1">
              Performance Consulting Groupe
            </p>
            <h1 className="text-2xl font-bold">Générateur de Devis & Factures</h1>
            <p className="text-white/60 text-sm mt-1">
              Créez des documents PDF professionnels prêts à envoyer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left — Form */}
          <div className="lg:col-span-2 space-y-5">
            {/* Type Toggle */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className={labelCls}>Type de document</p>
              <div className="flex gap-3">
                {(["devis", "facture"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${
                      type === t
                        ? "bg-[#0f2862] text-white shadow"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {t === "devis" ? "📄 Devis" : "🧾 Facture"}
                  </button>
                ))}
              </div>
            </div>

            {/* Client Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-bold text-[#0f2862] mb-4 flex items-center gap-2">
                <span className="bg-[#0f2862] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">1</span>
                Informations client
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className={labelCls}>Nom complet *</label>
                  <input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Prénom Nom" />
                </div>
                <div>
                  <label className={labelCls}>Email *</label>
                  <input className={inputCls} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="client@email.com" />
                </div>
                <div>
                  <label className={labelCls}>Téléphone</label>
                  <input className={inputCls} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+33 6 00 00 00 00" />
                </div>
                <div className="col-span-2">
                  <label className={labelCls}>Adresse (optionnel)</label>
                  <input className={inputCls} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Rue, code postal, ville" />
                </div>
              </div>
            </div>

            {/* Service */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-bold text-[#0f2862] mb-4 flex items-center gap-2">
                <span className="bg-[#0f2862] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">2</span>
                Prestation
              </p>
              <div className="space-y-3">
                <div>
                  <label className={labelCls}>Type de prestation</label>
                  <select className={inputCls} value={form.service} onChange={(e) => set("service", e.target.value)}>
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Description détaillée</label>
                  <textarea className={`${inputCls} resize-none`} rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Détails du sujet, domaine, spécificités…" />
                </div>
                <div>
                  <label className={labelCls}>Notes / Conditions particulières</label>
                  <input className={inputCls} value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Délai express, domaine spécifique…" />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-bold text-[#0f2862] mb-4 flex items-center gap-2">
                <span className="bg-[#0f2862] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
                Tarification
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Nombre de pages</label>
                  <input className={inputCls} type="number" min="1" value={form.pages} onChange={(e) => set("pages", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Prix / page (€)</label>
                  <input className={inputCls} type="number" step="0.5" min="1" value={form.unitPrice} onChange={(e) => set("unitPrice", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Acompte (€)</label>
                  <input className={inputCls} type="number" step="0.5" value={form.acompte} onChange={(e) => set("acompte", e.target.value)} placeholder={`${(totalHT * 0.3).toFixed(0)} (30%)`} />
                </div>
              </div>
              <div className="mt-2">
                <label className={labelCls}>N° de document (optionnel)</label>
                <input className={inputCls} value={form.number} onChange={(e) => set("number", e.target.value)} placeholder="Auto-généré si vide" />
              </div>
            </div>

            {/* Signature client */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-bold text-[#0f2862] mb-1 flex items-center gap-2">
                <span className="bg-[#0f2862] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">4</span>
                Signature électronique du client
              </p>
              <p className="text-xs text-gray-400 mb-3">Le client dessine sa signature directement sur le document</p>
              <SignaturePad
                onSigned={setClientSignature}
                label="Le client trace sa signature ici"
                height={120}
              />
              {clientSignature && (
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle size={12} /> Signature enregistrée — elle apparaîtra dans le PDF
                </p>
              )}
            </div>

            {/* Admin — tampon & signature prestataire */}
            <div className="bg-[#eff6ff] rounded-xl border border-blue-100 p-5">
              <p className="text-sm font-bold text-[#0f2862] mb-1 flex items-center gap-2">
                ⚙️ Options prestataire (admin)
              </p>
              <p className="text-xs text-gray-500 mb-4">Personnalisez la signature et le tampon qui apparaissent sur le PDF</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Signature prestataire</label>
                  <input ref={sigFileRef} type="file" accept="image/*" className="hidden"
                    onChange={(e) => { if (e.target.files?.[0]) loadImage(e.target.files[0], setCompanySignature); }} />
                  <button type="button" onClick={() => sigFileRef.current?.click()}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed rounded-lg text-sm transition-all ${companySignature ? "border-green-400 bg-green-50 text-green-700" : "border-gray-300 text-gray-500 hover:border-[#0f2862]"}`}>
                    {companySignature ? <><CheckCircle size={14} /> Signature chargée</> : <><Upload size={14} /> Charger une signature</>}
                  </button>
                  {companySignature && (
                    <div className="mt-2 p-2 bg-white border border-gray-100 rounded-lg">
                      <img src={companySignature} alt="Signature" className="h-10 object-contain" />
                    </div>
                  )}
                </div>
                <div>
                  <label className={labelCls}>Tampon / Cachet</label>
                  <input ref={stampFileRef} type="file" accept="image/*" className="hidden"
                    onChange={(e) => { if (e.target.files?.[0]) loadImage(e.target.files[0], setCompanyStamp); }} />
                  <button type="button" onClick={() => stampFileRef.current?.click()}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed rounded-lg text-sm transition-all ${companyStamp ? "border-green-400 bg-green-50 text-green-700" : "border-gray-300 text-gray-500 hover:border-[#0f2862]"}`}>
                    {companyStamp ? <><CheckCircle size={14} /> Tampon chargé</> : <><Image size={14} /> Charger un tampon</>}
                  </button>
                  {companyStamp && (
                    <div className="mt-2 p-2 bg-white border border-gray-100 rounded-lg flex items-center justify-center">
                      <img src={companyStamp} alt="Tampon" className="h-10 object-contain" />
                    </div>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                💡 Par défaut le PDF utilise la signature et le tampon intégrés au serveur. Ces options remplacent les visuels par défaut.
              </p>
            </div>
          </div>

          {/* Right — Preview & Generate */}
          <div className="space-y-4">
            {/* Summary */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-4">
              <p className="text-sm font-bold text-[#0f2862] mb-4">Récapitulatif</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>{form.pages} pages × {form.unitPrice} €</span>
                  <span className="font-semibold">{totalHT.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-gray-500 text-xs">
                  <span>TVA</span>
                  <span>Non applicable</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-[#0f2862]">
                  <span>Total TTC</span>
                  <span>{totalHT.toFixed(2)} €</span>
                </div>
                <div className="border-t pt-2 space-y-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Acompte (30%)</span>
                    <span>{acompteVal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Solde livraison</span>
                    <span>{solde.toFixed(2)} €</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="bg-[#eff6ff] rounded-lg p-3 text-xs text-[#0f2862]">
                  <p className="font-semibold mb-1">📋 Document inclus :</p>
                  <ul className="space-y-0.5 text-gray-600">
                    <li>• Entête PERFORMANCE CONSULTING GROUPE</li>
                    <li>• SIRET · adresse · contact</li>
                    <li>• Détails client & prestation</li>
                    <li>• Signature + cachet officiel</li>
                    <li>• Zone signature client</li>
                  </ul>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading || !form.name || !form.email}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
                    loading || !form.name || !form.email
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-[#0f2862] text-white hover:bg-[#1a3d8a] shadow-md hover:shadow-lg"
                  }`}
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Génération en cours…
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle size={16} />
                      PDF téléchargé !
                    </>
                  ) : (
                    <>
                      <Download size={16} />
                      Générer le {type === "devis" ? "Devis" : "la Facture"} PDF
                    </>
                  )}
                </button>

                {(!form.name || !form.email) && (
                  <p className="text-xs text-center text-gray-400">Remplissez Nom et Email pour continuer</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── WhatsApp Connection Panel ─────────────────────────────── */}
        <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[#25d366] rounded-xl p-2.5">
              <Smartphone size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0f2862]">Connexion WhatsApp</h2>
              <p className="text-xs text-gray-500">Messagerie automatique depuis votre numéro +33 6 61 95 64 95</p>
            </div>
            <div className="ml-auto">
              {waStatus?.connected ? (
                <span className="flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <Wifi size={12} /> Connecté
                </span>
              ) : waStatus?.connecting ? (
                <span className="flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <RefreshCw size={12} className="animate-spin" /> Connexion…
                </span>
              ) : (
                <span className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <WifiOff size={12} /> Déconnecté
                </span>
              )}
            </div>
          </div>

          {waStatus?.connected ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
              <p className="text-2xl mb-2">✅</p>
              <p className="font-semibold text-green-800 text-sm">WhatsApp connecté avec succès !</p>
              <p className="text-green-700 text-xs mt-1">Les messages automatiques aux clients sont actifs. Le chatbot répond aux messages entrants.</p>
            </div>
          ) : waQR ? (
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Ouvrez WhatsApp sur votre téléphone → <strong>Appareils liés</strong> → <strong>Lier un appareil</strong> → scannez ce code :
              </p>
              <div className="inline-block border-4 border-[#25d366] rounded-2xl p-3 bg-white shadow-lg">
                <img src={waQR} alt="QR Code WhatsApp" className="w-56 h-56 object-contain" />
              </div>
              <p className="text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
                <RefreshCw size={10} className="animate-spin" /> Ce QR code se rafraîchit automatiquement toutes les 5 secondes
              </p>
            </div>
          ) : (
            <div className="text-center py-6">
              <RefreshCw size={24} className="animate-spin text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Génération du QR code en cours…</p>
              <p className="text-xs text-gray-400 mt-1">Le serveur démarre WhatsApp, veuillez patienter quelques secondes.</p>
            </div>
          )}

          {!waStatus?.connected && (
            <div className="mt-4 bg-blue-50 rounded-xl p-4 text-xs text-blue-800 space-y-1">
              <p className="font-semibold">Comment connecter :</p>
              <p>1. Ouvrez WhatsApp sur votre téléphone (+33 6 61 95 64 95)</p>
              <p>2. Appuyez sur ⋮ (3 points) → <strong>Appareils liés</strong></p>
              <p>3. Appuyez sur <strong>Lier un appareil</strong></p>
              <p>4. Scannez le QR code ci-dessus</p>
              <p>5. La connexion restera active tant que votre téléphone est connecté à Internet</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
