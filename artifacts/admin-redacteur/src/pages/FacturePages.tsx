import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  useListFactures,
  useCreateFacture,
  useGetFacture,
  useEmailFacture,
  getListFacturesQueryKey,
  getGetFactureQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowLeft, Download, Mail, Receipt, Loader2, CheckCircle2 } from "lucide-react";
import { DocLineEditor, type DocLine } from "@/components/DocLineEditor";
import { eur, dateFr, STATUS_LABELS, statusVariant } from "@/lib/format";

export function FacturesListPage() {
  const { data, isLoading } = useListFactures();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Factures</h1>
          <p className="text-slate-500 mt-1">{data?.length ?? 0} document(s)</p>
        </div>
        <Link href="/factures/nouveau">
          <Button className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600" data-testid="button-new-facture">
            <Plus className="h-4 w-4 mr-1" /> Nouvelle facture
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12 text-center text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>
          ) : !data?.length ? (
            <div className="p-12 text-center">
              <Receipt className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucune facture pour le moment.</p>
              <Link href="/factures/nouveau"><Button variant="outline" className="mt-4">Créer la première facture</Button></Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.map((f) => (
                <Link key={f.id} href={`/factures/${f.id}`}>
                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 cursor-pointer" data-testid={`facture-row-${f.id}`}>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-900 truncate">{f.clientName}</p>
                        <Badge variant={statusVariant(f.status)} className="text-xs">{STATUS_LABELS[f.status] ?? f.status}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{f.number} · {dateFr(f.createdAt)}{f.subject ? ` · ${f.subject}` : ""}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-bold text-slate-900">{eur(f.totalTtc)}</p>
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

export function FactureNewPage() {
  const [, navigate] = useLocation();
  const qc = useQueryClient();
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [subject, setSubject] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [dueDays, setDueDays] = useState(30);
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<DocLine[]>([{ description: "Rédaction mémoire — solde", quantity: 1, unitPrice: 1500 }]);

  const create = useCreateFacture({
    mutation: {
      onSuccess: async (f) => {
        await qc.invalidateQueries({ queryKey: getListFacturesQueryKey() });
        navigate(`/factures/${f.id}`);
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
        paymentMethod: paymentMethod || undefined,
        dueDays,
        notes: notes || undefined,
      },
    });
  }

  const total = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/factures"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <h1 className="text-2xl font-bold text-slate-900">Nouvelle facture</h1>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="fcname">Nom complet *</Label>
              <Input id="fcname" required value={clientName} onChange={(e) => setClientName(e.target.value)} data-testid="input-client-name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fcemail">Email</Label>
              <Input id="fcemail" type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} data-testid="input-client-email" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fcphone">Téléphone</Label>
              <Input id="fcphone" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fcaddr">Adresse</Label>
              <Input id="fcaddr" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="fsubj">Objet</Label>
              <Input id="fsubj" value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card><CardContent className="p-6"><DocLineEditor lines={lines} onChange={setLines} /></CardContent></Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Règlement</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="pm">Mode de règlement</Label>
              <Input id="pm" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} placeholder="Virement bancaire / PayPal / CB" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="due">Échéance (jours)</Label>
              <Input id="due" type="number" min={0} value={dueDays} onChange={(e) => setDueDays(Number(e.target.value) || 30)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="fnotes">Notes</Label>
            <Textarea id="fnotes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <div className="rounded-lg bg-emerald-50 p-3">
            <p className="text-sm text-emerald-900">Total TTC : <span className="font-bold text-lg">{eur(total)}</span></p>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-2">
        <Link href="/factures"><Button type="button" variant="outline">Annuler</Button></Link>
        <Button
          type="submit"
          disabled={create.isPending || !clientName || total <= 0}
          className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600"
          data-testid="button-create-facture"
        >
          {create.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
          Créer la facture
        </Button>
      </div>
    </form>
  );
}

export function FactureDetailPage({ id }: { id: number }) {
  const { data, isLoading } = useGetFacture(id);
  const [emailTo, setEmailTo] = useState("");
  const [emailMsg, setEmailMsg] = useState("");
  const [sent, setSent] = useState(false);
  const qc = useQueryClient();
  const send = useEmailFacture({
    mutation: {
      onSuccess: async () => {
        setSent(true);
        await qc.invalidateQueries({ queryKey: getGetFactureQueryKey(id) });
        await qc.invalidateQueries({ queryKey: getListFacturesQueryKey() });
      },
    },
  });

  if (isLoading) return <div className="text-center py-12 text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>;
  if (!data) return <div className="text-center py-12 text-slate-500">Facture introuvable.</div>;

  const pdfUrl = `/api/admin/factures/${data.id}/pdf`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/factures"><Button type="button" variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 truncate">Facture n° {data.number}</h1>
          <p className="text-slate-500 text-sm">{data.clientName} · {dateFr(data.createdAt)}</p>
        </div>
        <Badge variant={statusVariant(data.status)}>{STATUS_LABELS[data.status] ?? data.status}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-slate-900">Détails</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-slate-500 text-xs">Client</p><p className="font-medium">{data.clientName}</p></div>
                {data.clientEmail && <div><p className="text-slate-500 text-xs">Email</p><p className="font-medium">{data.clientEmail}</p></div>}
                {data.subject && <div><p className="text-slate-500 text-xs">Objet</p><p className="font-medium">{data.subject}</p></div>}
                {data.paymentMethod && <div><p className="text-slate-500 text-xs">Règlement</p><p className="font-medium">{data.paymentMethod}</p></div>}
              </div>
              <div className="border-t pt-4">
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
                <div className="flex justify-between"><span className="text-slate-600">Total TTC</span><span className="font-bold text-lg">{eur(data.totalTtc)}</span></div>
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
                <Button variant="outline" className="w-full justify-start" data-testid="button-pdf"><Download className="h-4 w-4 mr-2" /> Voir / télécharger le PDF</Button>
              </a>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Mail className="h-4 w-4" /> Envoyer au client</h3>
              <div className="space-y-2">
                <Label htmlFor="fto" className="text-xs">Destinataire</Label>
                <Input id="fto" type="email" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} placeholder={data.clientEmail || "email@client.fr"} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fmsg" className="text-xs">Message (optionnel)</Label>
                <Textarea id="fmsg" rows={3} value={emailMsg} onChange={(e) => setEmailMsg(e.target.value)} />
              </div>
              <Button
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500"
                disabled={send.isPending || (!emailTo && !data.clientEmail)}
                onClick={() => send.mutate({ id: data.id, data: { to: emailTo || undefined, message: emailMsg || undefined } })}
                data-testid="button-send-facture"
              >
                {send.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Mail className="h-4 w-4 mr-2" />}
                Envoyer la facture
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
