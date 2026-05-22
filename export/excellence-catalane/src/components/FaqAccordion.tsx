import { useState, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string | ReactNode;
}

export default function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-border border border-border rounded-lg overflow-hidden bg-card">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-accent transition-colors"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="font-medium text-foreground">{it.q}</span>
              <ChevronDown
                className={`w-5 h-5 flex-shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                {typeof it.a === "string" ? <p>{it.a}</p> : it.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
