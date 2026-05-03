import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";
import { eur } from "@/lib/format";

export interface DocLine {
  description: string;
  quantity: number;
  unitPrice: number;
}

export function DocLineEditor({ lines, onChange }: { lines: DocLine[]; onChange: (lines: DocLine[]) => void }) {
  function update(i: number, patch: Partial<DocLine>) {
    onChange(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  }
  function remove(i: number) {
    onChange(lines.filter((_, idx) => idx !== i));
  }
  function add() {
    onChange([...lines, { description: "", quantity: 1, unitPrice: 0 }]);
  }

  const total = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);

  return (
    <div className="space-y-3">
      <Label>Lignes de prestation</Label>
      <div className="space-y-2">
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-12 gap-2 items-start rounded-lg border border-slate-200 p-3 bg-white">
            <div className="col-span-12 md:col-span-6">
              <Label className="text-xs text-slate-500 mb-1">Description</Label>
              <Input
                value={line.description}
                onChange={(e) => update(i, { description: e.target.value })}
                placeholder="Ex: Rédaction mémoire de Master 2 — chapitre 1"
                data-testid={`line-desc-${i}`}
              />
            </div>
            <div className="col-span-4 md:col-span-2">
              <Label className="text-xs text-slate-500 mb-1">Quantité</Label>
              <Input
                type="number"
                step="0.01"
                min="0.01"
                value={line.quantity}
                onChange={(e) => update(i, { quantity: Number(e.target.value) || 0 })}
                data-testid={`line-qty-${i}`}
              />
            </div>
            <div className="col-span-5 md:col-span-2">
              <Label className="text-xs text-slate-500 mb-1">PU HT (€)</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={line.unitPrice}
                onChange={(e) => update(i, { unitPrice: Number(e.target.value) || 0 })}
                data-testid={`line-price-${i}`}
              />
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col items-end justify-end">
              <Label className="text-xs text-slate-500 mb-1 invisible">x</Label>
              <p className="text-sm font-semibold text-slate-900 h-9 flex items-center">
                {eur(line.quantity * line.unitPrice)}
              </p>
            </div>
            <div className="col-span-1 flex items-end justify-end">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-slate-400 hover:text-red-600"
                onClick={() => remove(i)}
                disabled={lines.length === 1}
                data-testid={`line-remove-${i}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" size="sm" onClick={add} data-testid="line-add">
          <Plus className="h-4 w-4 mr-1" /> Ajouter une ligne
        </Button>
        <p className="text-sm text-slate-700">
          Total HT : <span className="font-bold text-slate-900">{eur(total)}</span>
        </p>
      </div>
    </div>
  );
}
