import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Inbox, Loader2, Phone, Mail, FileText, Trash2, ArchiveX, ArrowLeft } from "lucide-react";
import { dateFr } from "@/lib/format";

interface Message {
  id: number;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  wantsCallback: boolean;
  status: "new" | "read" | "converted" | "archived";
  devisId?: number;
  createdAt: string;
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

const statusBadge = (s: Message["status"]) => {
  switch (s) {
    case "new": return <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100">Nouveau</Badge>;
    case "read": return <Badge variant="secondary">Lu</Badge>;
    case "converted": return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Converti en devis</Badge>;
    case "archived": return <Badge variant="outline" className="text-slate-400">Archivé</Badge>;
  }
};

export function MessagesListPage() {
  const [items, setItems] = useState<Message[] | null>(null);
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => { api<Message[]>("/admin/messages").then(setItems).catch(() => setItems([])); }, []);

  const visible = items?.filter((m) => showArchived ? true : m.status !== "archived");
  const newCount = items?.filter((m) => m.status === "new").length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Demandes reçues</h1>
          <p className="text-slate-500 mt-1">{newCount > 0 ? `${newCount} nouveau(x) message(s)` : "Toutes les demandes sont traitées"}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowArchived((v) => !v)}>
          {showArchived ? "Masquer les archivés" : "Afficher les archivés"}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {!items ? (
            <div className="p-12 text-center"><Loader2 className="h-5 w-5 animate-spin mx-auto text-slate-400" /></div>
          ) : visible?.length === 0 ? (
            <div className="p-12 text-center">
              <Inbox className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Aucune demande pour le moment.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {visible!.map((m) => (
                <Link key={m.id} href={`/messages/${m.id}`}>
                  <div className="p-4 hover:bg-slate-50 cursor-pointer" data-testid={`message-row-${m.id}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-900 truncate">{m.name}</p>
                          {statusBadge(m.status)}
                          {m.wantsCallback && <Badge variant="outline" className="text-amber-700 border-amber-300"><Phone className="h-3 w-3 mr-1" />Rappel demandé</Badge>}
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {m.email}{m.phone ? ` · ${m.phone}` : ""}{m.service ? ` · ${m.service}` : ""}
                        </p>
                        <p className="text-sm text-slate-600 mt-2 line-clamp-2">{m.message}</p>
                      </div>
                      <p className="text-xs text-slate-400 whitespace-nowrap">{dateFr(m.createdAt)}</p>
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

export function MessageDetailPage({ id }: { id: number }) {
  const [, navigate] = useLocation();
  const [m, setM] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Message>(`/admin/messages/${id}`)
      .then((row) => {
        setM(row);
        if (row.status === "new") {
          api(`/admin/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status: "read" }) }).catch(() => {});
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function archive() {
    setBusy(true);
    try {
      const updated = await api<Message>(`/admin/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status: "archived" }) });
      setM(updated);
    } finally { setBusy(false); }
  }
  async function remove() {
    if (!confirm("Supprimer définitivement ce message ?")) return;
    setBusy(true);
    try {
      await api(`/admin/messages/${id}`, { method: "DELETE" });
      navigate("/messages");
    } finally { setBusy(false); }
  }

  if (loading) return <div className="text-center py-12 text-slate-400"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>;
  if (!m) return <div className="text-center py-12 text-slate-500">Message introuvable.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/messages"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 truncate">{m.name}</h1>
          <p className="text-slate-500 text-sm">{dateFr(m.createdAt)}</p>
        </div>
        {statusBadge(m.status)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-slate-500 text-xs">Email</p><a href={`mailto:${m.email}`} className="font-medium text-sky-700 hover:underline">{m.email}</a></div>
                {m.phone && <div><p className="text-slate-500 text-xs">Téléphone</p><a href={`tel:${m.phone}`} className="font-medium text-sky-700 hover:underline">{m.phone}</a></div>}
                {m.service && <div><p className="text-slate-500 text-xs">Prestation demandée</p><p className="font-medium">{m.service}</p></div>}
                {m.wantsCallback && <div><p className="text-slate-500 text-xs">Préférence</p><p className="font-medium text-amber-700">Rappel téléphonique demandé</p></div>}
              </div>
              <div className="border-t pt-4">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Message</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{m.message}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-slate-900">Actions</h3>
              {m.status === "converted" && m.devisId ? (
                <Link href={`/devis/${m.devisId}`}>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" /> Voir le devis associé
                  </Button>
                </Link>
              ) : (
                <Link href={`/devis/nouveau?from=${m.id}`}>
                  <Button className="w-full bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600">
                    <FileText className="h-4 w-4 mr-2" /> Créer un devis pour ce client
                  </Button>
                </Link>
              )}
              <a href={`mailto:${m.email}`}>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="h-4 w-4 mr-2" /> Répondre par email
                </Button>
              </a>
              {m.phone && (
                <a href={`tel:${m.phone}`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Phone className="h-4 w-4 mr-2" /> Appeler
                  </Button>
                </a>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              {m.status !== "archived" && (
                <Button variant="ghost" className="w-full justify-start text-slate-600" disabled={busy} onClick={archive}>
                  <ArchiveX className="h-4 w-4 mr-2" /> Archiver
                </Button>
              )}
              <Button variant="ghost" className="w-full justify-start text-rose-600 hover:text-rose-700 hover:bg-rose-50" disabled={busy} onClick={remove}>
                <Trash2 className="h-4 w-4 mr-2" /> Supprimer
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
