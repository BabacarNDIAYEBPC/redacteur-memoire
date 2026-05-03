import { Link } from "wouter";
import { useListDevis, useListFactures, useListContracts } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Receipt, FileSignature, Plus, ArrowRight } from "lucide-react";
import { eur, dateFr, STATUS_LABELS } from "@/lib/format";

export function DashboardPage() {
  const devis = useListDevis();
  const factures = useListFactures();
  const contracts = useListContracts();

  const devisCount = devis.data?.length ?? 0;
  const facturesCount = factures.data?.length ?? 0;
  const contractsCount = contracts.data?.length ?? 0;

  const monthRevenue = (factures.data ?? [])
    .filter((f) => {
      const d = new Date(f.createdAt);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, f) => sum + Number(f.totalTtc), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Bonjour Babacar 👋</h1>
        <p className="text-slate-500 mt-1">Voici un aperçu de votre activité.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500 font-medium">Devis</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{devisCount}</p>
            <p className="text-xs text-slate-400 mt-1">au total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500 font-medium">Factures</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{facturesCount}</p>
            <p className="text-xs text-slate-400 mt-1">au total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500 font-medium">Contrats IA</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{contractsCount}</p>
            <p className="text-xs text-slate-400 mt-1">générés</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-sky-600 to-cyan-500 text-white border-0">
          <CardContent className="p-5">
            <p className="text-xs uppercase tracking-wide text-white/70 font-medium">Facturé ce mois</p>
            <p className="mt-2 text-3xl font-bold">{eur(monthRevenue)}</p>
            <p className="text-xs text-white/70 mt-1">TVA non applicable</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <QuickAction href="/devis/nouveau" icon={FileText} title="Nouveau devis" desc="Créer un devis et l'envoyer" color="from-sky-500 to-blue-500" />
        <QuickAction href="/factures/nouveau" icon={Receipt} title="Nouvelle facture" desc="Émettre une facture client" color="from-emerald-500 to-teal-500" />
        <QuickAction href="/contrats/nouveau" icon={FileSignature} title="Rédiger un contrat" desc="Avec l'aide de l'IA" color="from-violet-500 to-fuchsia-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentList
          title="Derniers devis"
          href="/devis"
          icon={FileText}
          rows={(devis.data ?? []).slice(0, 5).map((d) => ({
            id: d.id,
            href: `/devis/${d.id}`,
            primary: d.clientName,
            secondary: `${d.number} · ${dateFr(d.createdAt)}`,
            amount: eur(d.totalTtc),
            status: STATUS_LABELS[d.status] ?? d.status,
          }))}
        />
        <RecentList
          title="Dernières factures"
          href="/factures"
          icon={Receipt}
          rows={(factures.data ?? []).slice(0, 5).map((f) => ({
            id: f.id,
            href: `/factures/${f.id}`,
            primary: f.clientName,
            secondary: `${f.number} · ${dateFr(f.createdAt)}`,
            amount: eur(f.totalTtc),
            status: STATUS_LABELS[f.status] ?? f.status,
          }))}
        />
      </div>
    </div>
  );
}

function QuickAction({ href, icon: Icon, title, desc, color }: { href: string; icon: typeof FileText; title: string; desc: string; color: string }) {
  return (
    <Link href={href}>
      <Card className="cursor-pointer hover:shadow-lg transition group">
        <CardContent className="p-5 flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white`}>
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900">{title}</p>
            <p className="text-xs text-slate-500">{desc}</p>
          </div>
          <Plus className="h-4 w-4 text-slate-400 group-hover:text-sky-600 transition" />
        </CardContent>
      </Card>
    </Link>
  );
}

function RecentList({ title, href, icon: Icon, rows }: { title: string; href: string; icon: typeof FileText; rows: Array<{ id: number; href: string; primary: string; secondary: string; amount: string; status: string }> }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-slate-500" />
            <h3 className="font-semibold text-slate-900">{title}</h3>
          </div>
          <Link href={href}>
            <Button variant="ghost" size="sm" className="text-sky-600 hover:text-sky-700">
              Voir tout <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </Link>
        </div>
        {rows.length === 0 ? (
          <p className="text-sm text-slate-400 py-8 text-center">Aucun document pour l'instant.</p>
        ) : (
          <div className="space-y-2">
            {rows.map((r) => (
              <Link key={r.id} href={r.href}>
                <div className="flex items-center justify-between rounded-lg p-3 hover:bg-slate-50 cursor-pointer">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{r.primary}</p>
                    <p className="text-xs text-slate-500">{r.secondary}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">{r.amount}</p>
                    <p className="text-xs text-slate-500">{r.status}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
