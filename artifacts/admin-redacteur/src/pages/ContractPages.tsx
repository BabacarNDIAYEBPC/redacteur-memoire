import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  useListContracts,
  useListContractTemplates,
  useGenerateContract,
  useGetContract,
  useUpdateContract,
  getListContractsQueryKey,
  getGetContractQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, FileSignature, Loader2, Sparkles, Download, Save, FileText } from "lucide-react";
import { dateFr } from "@/lib/format";

export function ContractsListPage() {
  const { data, isLoading } = useListContracts();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Contrats IA</h1>
          <p className="text-slate-500 mt-1">{data?.length ?? 0} contrat(s) générés</p>
        </div>
        <Link href="/contrats/nouveau">
          <Button className="bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600" data-testid="button-new-contract">
            <Sparkles className="h-4 w-4 mr-1" /> Rédiger un contrat
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12 text-center text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>
          ) : !data?.length ? (
            <div className="p-12 text-center">
              <FileSignature className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucun contrat pour le moment.</p>
              <Link href="/contrats/nouveau"><Button variant="outline" className="mt-4">Rédiger le premier contrat</Button></Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.map((c) => (
                <Link key={c.id} href={`/contrats/${c.id}`}>
                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 cursor-pointer" data-testid={`contract-row-${c.id}`}>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 truncate">{c.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{c.clientName} · {dateFr(c.createdAt)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function ContractNewPage() {
  const [, navigate] = useLocation();
  const qc = useQueryClient();
  const { data: templates } = useListContractTemplates();
  const [templateId, setTemplateId] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");

  const generate = useGenerateContract({
    mutation: {
      onSuccess: async (c) => {
        await qc.invalidateQueries({ queryKey: getListContractsQueryKey() });
        navigate(`/contrats/${c.id}`);
      },
    },
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    generate.mutate({
      data: {
        templateId,
        clientName,
        clientEmail: clientEmail || undefined,
        clientAddress: clientAddress || undefined,
        title: title || undefined,
        prompt,
      },
    });
  }

  const selected = templates?.find((t) => t.id === templateId);

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/contrats"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <h1 className="text-2xl font-bold text-slate-900">Rédiger un contrat avec l'IA</h1>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">1. Modèle</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(templates ?? []).map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setTemplateId(t.id)}
                className={`text-left rounded-xl border p-4 transition ${
                  templateId === t.id
                    ? "border-violet-500 bg-violet-50 ring-2 ring-violet-500/20"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
                data-testid={`template-${t.id}`}
              >
                <FileSignature className={`h-5 w-5 mb-2 ${templateId === t.id ? "text-violet-600" : "text-slate-400"}`} />
                <p className="font-semibold text-slate-900 text-sm">{t.title}</p>
                <p className="text-xs text-slate-500 mt-1">{t.description}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">2. Client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5"><Label htmlFor="cn">Nom complet *</Label><Input id="cn" required value={clientName} onChange={(e) => setClientName(e.target.value)} data-testid="input-client-name" /></div>
            <div className="space-y-1.5"><Label htmlFor="ce">Email</Label><Input id="ce" type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} /></div>
            <div className="space-y-1.5 md:col-span-2"><Label htmlFor="ca">Adresse</Label><Input id="ca" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} /></div>
            <div className="space-y-1.5 md:col-span-2"><Label htmlFor="ti">Titre du contrat (optionnel)</Label><Input id="ti" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={selected?.title} /></div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-3">
          <h3 className="font-semibold text-slate-900">3. Détails à intégrer</h3>
          <p className="text-sm text-slate-500">Décrivez précisément la prestation, les montants, les délais, les conditions particulières… L'IA s'en servira pour personnaliser le contrat.</p>
          <Textarea
            rows={8}
            required
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`Ex: Rédaction d'un mémoire de Master 2 en sciences de gestion (80 pages). Tarif 30 €/page, total 2 400 €. Acompte 30 %. Livraison sous 8 semaines avec 3 livraisons partielles. Confidentialité absolue. Le client est étudiante à HEC Paris.`}
            data-testid="input-prompt"
          />
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-2">
        <Link href="/contrats"><Button type="button" variant="outline">Annuler</Button></Link>
        <Button
          type="submit"
          disabled={generate.isPending || !templateId || !clientName || !prompt}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600"
          data-testid="button-generate"
        >
          {generate.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
          {generate.isPending ? "Génération en cours…" : "Générer le contrat"}
        </Button>
      </div>

      {generate.isPending && (
        <Card className="border-violet-200 bg-violet-50/50">
          <CardContent className="p-5 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-violet-600 mx-auto mb-2" />
            <p className="text-sm text-violet-900 font-medium">L'IA rédige votre contrat…</p>
            <p className="text-xs text-violet-700 mt-1">Quelques secondes, le temps de personnaliser chaque article.</p>
          </CardContent>
        </Card>
      )}
    </form>
  );
}

function renderMarkdown(md: string): { __html: string } {
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let html = "";
  const lines = md.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.startsWith("## ")) html += `<h2 class="text-xl font-bold text-slate-900 mt-6 mb-2 text-center">${escape(line.slice(3))}</h2>`;
    else if (line.startsWith("### ")) html += `<h3 class="text-base font-semibold text-sky-800 mt-4 mb-1">${escape(line.slice(4))}</h3>`;
    else if (line.startsWith("- ") || line.startsWith("* ")) html += `<li class="ml-5 list-disc text-slate-700">${escape(line.slice(2))}</li>`;
    else if (line.length === 0) html += `<div class="h-2"></div>`;
    else html += `<p class="text-slate-700 leading-relaxed">${escape(line).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`;
  }
  return { __html: html };
}

export function ContractDetailPage({ id }: { id: number }) {
  const { data, isLoading } = useGetContract(id);
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState("");
  const update = useUpdateContract({
    mutation: {
      onSuccess: async () => {
        setEditing(false);
        await qc.invalidateQueries({ queryKey: getGetContractQueryKey(id) });
        await qc.invalidateQueries({ queryKey: getListContractsQueryKey() });
      },
    },
  });

  if (isLoading) return <div className="text-center py-12 text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>;
  if (!data) return <div className="text-center py-12 text-slate-500">Contrat introuvable.</div>;

  const pdfUrl = `/api/admin/contracts/${data.id}/pdf`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 flex-wrap">
        <Link href="/contrats"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 truncate">{data.title}</h1>
          <p className="text-slate-500 text-sm">{data.clientName} · {dateFr(data.createdAt)}</p>
        </div>
        <div className="flex gap-2">
          <a href={pdfUrl} target="_blank" rel="noreferrer">
            <Button variant="outline" data-testid="button-pdf"><Download className="h-4 w-4 mr-2" /> PDF</Button>
          </a>
          {editing ? (
            <Button
              onClick={() => update.mutate({ id: data.id, data: { content } })}
              disabled={update.isPending}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-500"
              data-testid="button-save"
            >
              {update.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
              Enregistrer
            </Button>
          ) : (
            <Button variant="outline" onClick={() => { setContent(data.content); setEditing(true); }} data-testid="button-edit">
              <FileText className="h-4 w-4 mr-2" /> Modifier le texte
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardContent className="p-8 max-w-3xl mx-auto">
          {editing ? (
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={28}
              className="font-mono text-sm"
              data-testid="textarea-content"
            />
          ) : (
            <article className="prose prose-slate max-w-none" dangerouslySetInnerHTML={renderMarkdown(data.content)} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
