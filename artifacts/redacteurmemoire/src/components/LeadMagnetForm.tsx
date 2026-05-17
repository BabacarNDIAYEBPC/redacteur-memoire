import { useState } from "react";
import { Download, CheckCircle, Loader2 } from "lucide-react";

const API_BASE = (import.meta as any).env?.VITE_API_URL ?? "/api";

export function LeadMagnetForm() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Email invalide.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const r = await fetch(`${API_BASE}/lead-magnet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, website }),
      });
      if (!r.ok) {
        const data = await r.json().catch(() => ({} as { error?: string }));
        throw new Error(data?.error || "server");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error && err.message !== "server" ? err.message : "Une erreur est survenue. Réessayez ou écrivez-nous sur WhatsApp.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <CheckCircle className="w-9 h-9 text-green-600" />
        </div>
        <h3 className="text-2xl font-display font-bold text-primary mb-2">Vérifie ta boîte mail !</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Le guide <strong>« 50 erreurs à éviter dans son mémoire »</strong> vient d'être envoyé à <strong>{email}</strong>.
          Pense à regarder dans tes spams.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {/* Honeypot anti-spam — invisible aux humains */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] w-0 h-0 opacity-0 pointer-events-none"
      />
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="Prénom"
        className="px-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none text-primary placeholder-gray-400"
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Votre email"
        className="px-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none text-primary placeholder-gray-400"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-secondary text-primary font-bold hover:bg-secondary/90 transition-colors disabled:opacity-60"
      >
        {status === "loading" ? <><Loader2 className="w-5 h-5 animate-spin" /> Envoi en cours…</> : <><Download className="w-5 h-5" /> Recevoir mon guide gratuit (PDF)</>}
      </button>
      {status === "error" && <p className="sm:col-span-2 text-sm text-red-600">{errorMsg}</p>}
      <p className="sm:col-span-2 text-xs text-muted-foreground text-center">100% gratuit · Pas de spam · Désinscription en 1 clic</p>
    </form>
  );
}
