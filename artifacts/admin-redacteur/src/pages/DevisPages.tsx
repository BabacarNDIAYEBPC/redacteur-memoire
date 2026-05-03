import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  useListDevis,
  useCreateDevis,
  useGetDevis,
  useEmailDevis,
  getListDevisQueryKey,
  getGetDevisQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowLeft, Download, Mail, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { DocLineEditor, type DocLine } from "@/components/DocLineEditor";
import { eur, dateFr, STATUS_LABELS, statusVariant } from "@/lib/format";

export function DevisListPage() {
  const { data, isLoading } = useListDevis();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Devis</h1>
          <p className="text-slate-500 mt-1">{data?.length ?? 0} document(s)</p>
        </div>
        <Link href="/devis/nouveau">
          <Button className="bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600" data-testid="button-new-devis">
            <Plus className="h-4 w-4 mr-1" /> Nouveau devis
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12 text-center text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>
          ) : !data?.length ? (
            <div className="p-12 text-center">
              <FileText className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucun devis pour le moment.</p>
              <Link href="/devis/nouveau">
                <Button variant="outline" className="mt-4">Créer le premier devis</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.map((d) => (
                <Link key={d.id} href={`/devis/${d.id}`}>
                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 cursor-pointer" data-testid={`devis-row-${d.id}`}>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-900 truncate">{d.clientName}</p>
                        <Badge variant={statusVariant(d.status)} className="text-xs">{STATUS_LABELS[d.status] ?? d.status}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{d.number} · {dateFr(d.createdAt)}{d.subject ? ` · ${d.subject}` : ""}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-bold text-slate-900">{eur(d.totalTtc)}</p>
                      <p className="text-xs text-slate-500">Acompte {eur(d.depositAmount)}</p>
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

export function DevisNewPage() {
  const [, navigate] = useLocation();
  const qc = useQueryClient();
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [subject, setSubject] = useState("");
  const [depositPercent, setDepositPercent] = useState(30);
  const [validityDays, setValidityDays] = useState(30);
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<DocLine[]>([{ description: "Rédaction mémoire de Master 2", quantity: 50, unitPrice: 30 }]);
  const [fromMessageId, setFromMessageId] = useState<number | null>(null);

  // Prefill from a contact message: /devis/nouveau?from=<id>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromId = params.get("from");
    if (!fromId || !/^\d+$/.test(fromId)) return;
    const id = Number(fromId);
    fetch(`/api/admin/messages/${id}`, { credentials: "include" })
      .then((r) => r.ok ? r.json() : null)
      .then((m) => {
        if (!m) return;
        setFromMessageId(id);
        setClientName(m.name || "");
        setClientEmail(m.email || "");
        setClientPhone(m.phone || "");
        if (m.service) setSubject(m.service);
        if (m.message) setNotes(`Demande initiale du client :\n\n${m.message}`);
      })
      .catch(() => {});
  }, []);

  const create = useCreateDevis({
    mutation: {
      onSuccess: async (devis) => {
        await qc.invalidateQueries({ queryKey: getListDevisQueryKey() });
        if (fromMessageId) {
          fetch(`/api/admin/messages/${fromMessageId}`, {
            method: "PATCH",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "converted", devisId: devis.id }),
          }).catch(() => {});
        }
        navigate(`/devis/${devis.id}`);
      },
    },
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    create.mutate({
      data: {
        clientName,
        clientEmail: clientEmail || undefined,
        clientPhone: clientPhone || undefined,
        clientAddress: clientAddress || undefined,
        subject: subject || undefined,
        lines,
        depositPercent,
        validityDays,
        notes: notes || undefined,
      },
    });
  }

  const total = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const deposit = (total * depositPercent) / 100;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/devis"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <h1 className="text-2xl font-bold text-slate-900">Nouveau devis</h1>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="cname">Nom complet *</Label>
              <Input id="cname" required value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Marie Dupont" data-testid="input-client-name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cemail">Email</Label>
              <Input id="cemail" type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="marie@exemple.fr" data-testid="input-client-email" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cphone">Téléphone</Label>
              <Input id="cphone" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} placeholder="+33 6 ..." />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="caddr">Adresse</Label>
              <Input id="caddr" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} placeholder="10 rue ..., 75008 Paris" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="subj">Objet</Label>
              <Input id="subj" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Mémoire M2 — Marketing digital" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <DocLineEditor lines={lines} onChange={setLines} />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Conditions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="dep">Acompte (%)</Label>
              <Input id="dep" type="number" min={0} max={100} value={depositPercent} onChange={(e) => setDepositPercent(Number(e.target.value) || 0)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="val">Validité (jours)</Label>
              <Input id="val" type="number" min={1} value={validityDays} onChange={(e) => setValidityDays(Number(e.target.value) || 30)} />
            </div>
            <div className="rounded-lg bg-sky-50 p-3 flex flex-col justify-center">
              <p className="text-xs text-sky-700 font-medium">Récapitulatif</p>
              <p className="text-sm font-bold text-sky-900">Total : {eur(total)}</p>
              <p className="text-xs text-sky-700">Acompte : {eur(deposit)}</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="notes">Notes (optionnel)</Label>
            <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Précisions, conditions particulières…" />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-2">
        <Link href="/devis"><Button type="button" variant="outline">Annuler</Button></Link>
        <Button
          type="submit"
          disabled={create.isPending || !clientName || lines.length === 0 || total <= 0}
          className="bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600"
          data-testid="button-create-devis"
        >
          {create.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
          Créer le devis
        </Button>
      </div>
    </form>
  );
}

export function DevisDetailPage({ id }: { id: number }) {
  const { data, isLoading } = useGetDevis(id);
  const [emailTo, setEmailTo] = useState("");
  const [emailMsg, setEmailMsg] = useState("");
  const [sent, setSent] = useState(false);
  const qc = useQueryClient();
  const send = useEmailDevis({
    mutation: {
      onSuccess: async () => {
        setSent(true);
        await qc.invalidateQueries({ queryKey: getGetDevisQueryKey(id) });
        await qc.invalidateQueries({ queryKey: getListDevisQueryKey() });
      },
    },
  });

  if (isLoading) return <div className="text-center py-12 text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>;
  if (!data) return <div className="text-center py-12 text-slate-500">Devis introuvable.</div>;

  const pdfUrl = `/api/admin/devis/${data.id}/pdf`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/devis"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 truncate">Devis n° {data.number}</h1>
          <p className="text-slate-500 text-sm">{data.clientName} · {dateFr(data.createdAt)}</p>
        </div>
        <Badge variant={statusVariant(data.status)}>{STATUS_LABELS[data.status] ?? data.status}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-slate-900">Détails</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-slate-500 text-xs">Client</p><p className="font-medium">{data.clientName}</p></div>
                {data.clientEmail && <div><p className="text-slate-500 text-xs">Email</p><p className="font-medium">{data.clientEmail}</p></div>}
                {data.clientPhone && <div><p className="text-slate-500 text-xs">Téléphone</p><p className="font-medium">{data.clientPhone}</p></div>}
                {data.subject && <div><p className="text-slate-500 text-xs">Objet</p><p className="font-medium">{data.subject}</p></div>}
              </div>

              <div className="border-t pt-4">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Prestations</p>
                <table className="w-full text-sm">
                  <tbody>
                    {data.lines.map((l, i) => (
                      <tr key={i} className="border-b border-slate-100 last:border-0">
                        <td className="py-2 pr-2">{l.description}</td>
                        <td className="py-2 px-2 text-right text-slate-500">{l.quantity} × {eur(l.unitPrice)}</td>
                        <td className="py-2 pl-2 text-right font-semibold">{eur(l.quantity * l.unitPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t pt-4 space-y-1.5">
                <div className="flex justify-between text-sm"><span className="text-slate-600">Total HT</span><span className="font-semibold">{eur(data.totalHt)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-600">Total TTC</span><span className="font-bold text-lg">{eur(data.totalTtc)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-600">Acompte ({data.depositPercent} %)</span><span className="font-semibold text-sky-700">{eur(data.depositAmount)}</span></div>
              </div>

              {data.notes && (
                <div className="border-t pt-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Notes</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{data.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-slate-900">Actions</h3>
              <a href={pdfUrl} target="_blank" rel="noreferrer">
                <Button variant="outline" className="w-full justify-start" data-testid="button-pdf">
                  <Download className="h-4 w-4 mr-2" /> Voir / télécharger le PDF
                </Button>
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Mail className="h-4 w-4" /> Envoyer au client</h3>
              <div className="space-y-2">
                <Label htmlFor="to" className="text-xs">Destinataire</Label>
                <Input id="to" type="email" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} placeholder={data.clientEmail || "email@client.fr"} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="msg" className="text-xs">Message personnel (optionnel)</Label>
                <Textarea id="msg" rows={3} value={emailMsg} onChange={(e) => setEmailMsg(e.target.value)} placeholder="Bonjour, suite à notre échange…" />
              </div>
              <Button
                className="w-full bg-gradient-to-r from-sky-600 to-cyan-500"
                disabled={send.isPending || (!emailTo && !data.clientEmail)}
                onClick={() => send.mutate({ id: data.id, data: { to: emailTo || undefined, message: emailMsg || undefined } })}
                data-testid="button-send-devis"
              >
                {send.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Mail className="h-4 w-4 mr-2" />}
                Envoyer le devis
              </Button>
              {sent && (
                <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 rounded p-2">
                  <CheckCircle2 className="h-4 w-4" /> Email envoyé !
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
